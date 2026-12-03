/* RING-YIELD family scan (B-QC-2 QC FAIL 02/12 on review/kit-ring-all 343fba4a: on Fold the place ring band (div.kring-band) covered every mini-game ✕ →
   dev/test/next-dead.js FIX-6 = 54 DEAD taps; law 11 whole family, law 12 Fold 755x1000 + iPad 1180x820).
   Rule under test: the people ring never stands over ANY modal / overlay layer — while one is on screen the ring yields (not drawn, takes no tap).
   With a place ring up (kit-ring-boot fixture: Thái y viện, 6 consorts), on each device:
   (M) every mini-game kind (MG table, openMG — the real #ov layer): every visible tap target in #ov is the top element at its centre;
   (D) a real event frame in #modal (Q + showModal) and a kit notice panel: same check;
   (L) every other modal layer kind of the yield list (KRING_OVER: #kpodov, #kmrew, .kroul-ov, #dawn, .kfoc, #kload, #ktut .ktut-card …) as a
       shown test layer with one button at its own centre (below the ring's z): the button must be the top element;
   then each layer closes and the ring must be back (drawn, takes taps).
   A tap target COVERED = elementFromPoint(centre) is inside the ring layer (.kscn.kring). Exit 0 = 0 covered and the ring back after every case.
   usage: node dev/test/kring-over-scan.js <url|index.html>   SIZES=755x1000,1180x820  MG=k1,k2 (subset) */
require('./lib/bigpage');const {chromium}=require('./lib/dlgs-off').pw('off');const boot=require('./kit-ring-boot.js');const path=require('path'),http=require('http'),fs=require('fs');
function serve(file){const root=path.dirname(path.resolve(file)),idx=path.basename(file);const T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json'};
 return new Promise(res=>{const sv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/')u='/'+idx;const f=path.join(root,u);if(!f.startsWith(root)){r.writeHead(403);return r.end()}fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});r.end(d)})});sv.listen(0,'127.0.0.1',()=>{sv.unref();res('http://127.0.0.1:'+sv.address().port+'/'+idx)})})}
(async()=>{const arg=process.argv[2]||'index.html';const URL=/^https?:/.test(arg)?arg:await serve(arg);const b=await chromium.launch();let covered=0,lost=0,cases=0;const rows=[];
for(const wh of (process.env.SIZES||'755x1000,1180x820').split(',')){const [W,H]=wh.split('x').map(Number);
 const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block'});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await boot(p,{url:URL,hold:1});
 /* the place ring up (arrival ring of the fixture place; opened by the kit's own arrive() if the arrival frames held it) */
 const ringUp=async()=>{for(let i=0;i<40;i++){const u=await p.evaluate(()=>{try{if(Q.length){Q.length=0;document.getElementById('modal').hidden=true;render()}if(!kitRing.cur)kitRing.arrive()}catch(e){}const R=kitRing.cur;return !!(R&&R.L.classList.contains('kring-live'))});if(u)return true;await p.waitForTimeout(250)}return false};
 if(!(await ringUp())){console.log(wh,'SKIP: no place ring opened');rows.push([wh,'(no ring)','SKIP']);await ctx.close();continue}
 /* tap targets of a layer: visible buttons; COVERED when the top element at the centre is inside the ring layer */
 const check=sel=>p.evaluate(sel=>{const L=kitRing.cur&&kitRing.cur.L;const out={n:0,cov:[],other:0};for(const lay of document.querySelectorAll(sel)){
   for(const e of lay.querySelectorAll('button,[role=button],.kbtn,.kit-x')){const r=e.getBoundingClientRect();const cs=getComputedStyle(e);if(r.width<3||r.height<3||cs.visibility==='hidden'||cs.display==='none'||r.bottom<=0||r.top>=innerHeight||r.right<=0||r.left>=innerWidth)continue;
    out.n++;const t=document.elementFromPoint(Math.min(innerWidth-1,Math.max(0,r.left+r.width/2)),Math.min(innerHeight-1,Math.max(0,r.top+r.height/2)));if(t&&L&&L.contains(t))out.cov.push(((e.textContent||e.getAttribute('aria-label')||'').trim().slice(0,18))+' ← '+(t.className||t.tagName))}}return out},sel);
 const back=()=>p.evaluate(()=>{const R=kitRing.cur;if(!R)return 'closed';const cs=getComputedStyle(R.L);return R.L.classList.contains('kring-yield')||cs.visibility==='hidden'?'yield':'back'});
 const put=async(kind,name,c)=>{await p.waitForTimeout(400);const bk=await back();cases++;covered+=c.cov.length;if(bk!=='back')lost++;rows.push([wh,kind,name,c.n,c.cov.length,bk]);
  console.log(`${wh} ${c.cov.length?'COVER':'ok   '} ${kind} ${name}: targets ${c.n}, covered ${c.cov.length}${c.cov.length?' ['+c.cov.slice(0,3).join(' | ')+']':''}; after close ring ${bk}`)};
 /* (M) every mini-game kind */
 const MGK=await p.evaluate(()=>Object.keys(MG));const only=process.env.MG?process.env.MG.split(','):null;
 for(const k of MGK){if(only&&!only.includes(k))continue;
  const ok=await p.evaluate(k=>{try{openMG(k,1,()=>{});return !document.getElementById('ov').hidden}catch(e){return 'err '+String(e).slice(0,60)}},k);
  if(ok!==true){rows.push([wh,'mg',k,0,0,'SKIP '+ok]);console.log(wh,'SKIP mg',k,ok);await p.evaluate(()=>{try{document.getElementById('ov').hidden=true;mgDone=true}catch(e){}});continue}
  await p.waitForTimeout(600);const c=await check('#ov');
  await p.evaluate(()=>{try{if(typeof closeMG==='function')closeMG();}catch(e){}const o=document.getElementById('ov');o.hidden=true;try{mgDone=true;S.mg=null}catch(e){}});await ringUp();await put('mg',k,c)}
 /* (D) a real event frame (#modal) and a kit notice panel */
 await p.evaluate(()=>{Q.push({t:'Thử khung',h:'Một khung sự việc.',opts:[{l:'Tiếp',go:()=>{}},{l:'Lui',go:()=>{}}]});showModal()});await p.waitForTimeout(600);
 {const c=await check('#modal');await p.evaluate(()=>{Q.length=0;document.getElementById('modal').hidden=true;render()});await ringUp();await put('dialog','#modal event frame',c)}
 /* (L) every other layer kind of the yield list, as a shown test layer (z 40: under the ring's own z) */
 const LAYERS=await p.evaluate(()=>String(window.KRING_OVER||'#kpodov,#kmrew,.kroul-ov,#dawn,.kfoc,#kload,#ktut .ktut-card').split(',').filter(s=>!/^#(ov|title)$/.test(s)));
 for(const sel of LAYERS){const made=await p.evaluate(sel=>{const m=sel.match(/^(?:(#[\w-]+)\s+)?([#.])([\w-]+)(?::not\(\.([\w-]+)\))?$/)||sel.match(/^\[id\^="([\w-]+)"\]$/);if(!m)return null;
   const mk=(id,cls)=>{const d=document.createElement('div');if(id)d.id=id;if(cls)d.className=cls;d.dataset.kot=1;d.style.cssText='position:fixed;inset:0;z-index:40;display:flex;align-items:center;justify-content:center;background:#2a1a1299';['display','visibility','opacity'].forEach((k,i)=>d.style.setProperty(k,['flex','visible','1'][i],'important'));return d};
   let host=document.body,lay;if(m.length===2||sel.startsWith('[id^=')){lay=mk(m[1]+'test',null)}else{if(m[1]){host=document.querySelector(m[1])||(()=>{const h=mk(m[1].slice(1),null);h.style.background='none';document.body.appendChild(h);return h})()}lay=m[2]==='#'?mk(m[3],null):mk(null,m[3])}
   const bt=document.createElement('button');bt.type='button';bt.className='kbtn';bt.textContent='Thử nút';lay.appendChild(bt);host.appendChild(lay);return true},sel);
  if(!made){rows.push([wh,'layer',sel,0,0,'SKIP']);continue}await p.waitForTimeout(500);
  const c=await check('[data-kot]:not(:has([data-kot]))');await p.evaluate(()=>document.querySelectorAll('[data-kot]').forEach(e=>e.remove()));await put('layer',sel,c)}
 if(errs.length)console.log(wh,'page errors',errs.slice(0,3));await ctx.close()}
await b.close();console.log(`\nRING-YIELD scan: cases ${cases}, covered tap targets ${covered}, ring not back after close ${lost}`);process.exit(covered||lost?1:0)})();
