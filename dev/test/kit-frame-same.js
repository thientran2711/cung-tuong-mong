/* K-PERF-RECALC: the touched kit frames look the same in two builds, frozen (no timing noise).
   usage: node dev/test/kit-frame-same.js <built root new> <old index.html> --save <save.json> [--dev fold,ipadAir] [--shots dir]
   Per device and build: load the save (seeded, frozen clock, no turn played), then for every main tab (+ each of its kit sub-tabs .ksub / first .kcattabs
   chips) open it, wait, pause every animation at time 0 (sway, glow), screenshot the #panel box and the stage box. PASS = every pair byte-equal. */
const {chromium}=require('playwright');const D=require('./lib/device');const http=require('http'),fs=require('fs'),path=require('path');
const A=process.argv.slice(2);const ROOT=path.resolve(A[0]);const OLD=A[1];const arg=(k,d)=>A.includes(k)?A[A.indexOf(k)+1]:d;
const SAVE=fs.readFileSync(arg('--save'),'utf8'),DEVS=arg('--dev','fold,ipadAir').split(','),SH=arg('--shots','/tmp/kit-frame-same');let VER='old';const TABS=arg('--tabs','act,inv,rel,fac,art,kid,staff').split(',');
const srv=http.createServer((q,r)=>{const p=decodeURIComponent(new URL(q.url,'http://x').pathname);
 if(p==='/'||p==='/index.html'){r.setHeader('Content-Type','text/html; charset=utf-8');return fs.createReadStream(VER==='old'?OLD:path.join(ROOT,'index.html')).pipe(r)}
 const f=path.join(ROOT,p.replace(/^\/+/,''));if(!f.startsWith(ROOT+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end('nf')}fs.createReadStream(f).pipe(r)});
const LOAD=sv=>{let s=987654321;window.__T=1796000000000;Date.now=()=>window.__T;Math.random=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 try{localStorage.setItem('ctm-notes-seen',CTM_NOTES[0].id)}catch(e){}localStorage.setItem(SK(3),sv);const d=loadSlot(3);SLOT=3;document.getElementById('title').hidden=true;deser(d);try{deal()}catch(e){}try{render()}catch(e){}};
const FREEZE=()=>{for(const a of document.getAnimations())try{a.pause();a.currentTime=0}catch(e){}document.querySelectorAll('#rtoast,.kntc,#kupdline').forEach(e=>e.style.visibility='hidden')};
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+srv.address().port+'/';const b=await chromium.launch();fs.mkdirSync(SH,{recursive:true});let bad=0,n=0,errs=0;const out=[];
 for(const dev of DEVS){const shots={old:{},new:{}};
  for(const v of ['old','new']){VER=v;const b=await chromium.launch();const ctx=await D.newDeviceContext(b,dev,{reducedMotion:'reduce'});await ctx.route(u=>!/^http:\/\/127\.0\.0\.1[:/]/.test(u.href)&&/^https?:/.test(u.href),r=>r.abort());
   const p=await ctx.newPage();p.on('pageerror',()=>errs++);const g=await D.openHost(p,url,{timeout:120000});await g.waitForFunction(()=>window.__ctmBuilt===1&&typeof start==='function',null,{timeout:120000});
   await g.evaluate(LOAD,SAVE);await p.waitForTimeout(2500);
   const tabs=await g.evaluate(([process_tabs])=>[...document.querySelectorAll('#tabs [data-tab]')].map(e=>e.dataset.tab).filter((x,i,a)=>x&&x!=='go'&&a.indexOf(x)===i&&(!process_tabs||process_tabs.includes(x))),[TABS]);/* «go» = Sang buổi: not a frame */
   for(const tb of tabs){try{await g.evaluate(x=>{while(Q.length)try{closeModal()}catch(e){Q.shift()}const e=document.querySelector(`[data-tab="${x}"]`);if(e)e.click()},tb);await p.waitForTimeout(1500);
    const subs=await g.evaluate(()=>[...document.querySelectorAll('#panel .ksub [data-ksub],#panel .ksub button')].slice(0,6).map((e,i)=>i));
    for(const si of [-1,...subs]){if(si>=0){await g.evaluate(i=>{const L=[...document.querySelectorAll('#panel .ksub [data-ksub],#panel .ksub button')];if(L[i])L[i].click()},si);await p.waitForTimeout(1200)}
     await g.evaluate(FREEZE);await p.waitForTimeout(150);
     for(const id of ['panel','stage']){const el=await g.$('#'+id);if(!el)continue;const k=`${tb}-${si}-${id}`;const f=path.join(SH,`${dev}-${v}-${k}.png`);try{await el.screenshot({path:f});shots[v][k]=f}catch(e){}}
     await g.evaluate(()=>{for(const a of document.getAnimations())try{a.play()}catch(e){}})}}catch(e){out.push(`${dev} ${v}: stopped at tab ${tb} (${String(e.message).slice(0,60)})`);break}}
   await ctx.close();await b.close()}
  for(const k of Object.keys(shots.old)){if(!shots.new[k]){out.push(`${dev} ${k}: missing in new`);continue}n++;const x=fs.readFileSync(shots.old[k]),y=fs.readFileSync(shots.new[k]);if(!x.equals(y)){bad++;out.push(`${dev} ${k}: DIFFER`)}}}
 await b.close();srv.close();out.forEach(l=>console.log(l));console.log(`KIT-FRAME-SAME ${bad||errs?'FAIL':'PASS'} · ${n} frame pairs · ${bad} differ · page errors ${errs}`);process.exit(bad||errs?1:0)})().catch(e=>{console.error(e);process.exit(2)});
