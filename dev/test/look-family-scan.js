/* look-family-scan.js — LOOK-DEDUPE fix (MAIN 209, law 11 whole family): every LOOK-UP panel (kit spec look:1 — the panels she opens herself)
   1) TITLE SOURCE: «Tâm trạng · X» (jevb emoBox, every person key: me / emp / th / every living rival), «Đã biết về X» (j79 kitIntelPanel),
      «Chứng cứ về X» (j79 kitEvidencePanel), «Thỉnh tranh nhân vật» (jload dlPanel): the title in the queue AND on screen (#mt) is never empty,
      never carries «undefined» / «null» / «NaN» / «[object», the name part after «· » / «về » is not blank; the body has text (> 40 chars).
   2) ✕ CLOSE PATH: for the first LD_TAP (default 4) panels of each kind, ONE real tap (dev/test/realtap.js) on its ✕ closes it: Q empty, #modal hidden.
      The tap waits (as a person does) while the dialog shows its picture-wait ring (#modal.klifewait, jload, cap 3 s); a wait over 4 s (cap 3 s + its 80 ms poll + load) FAILs.
   Harness setup as look-dedupe.js (fresh solo life past its selection days, layers cleared, motion queue cleared with the game's own kmReset).
   LD_MUTATE=title makes kitName return undefined (the scan must FAIL). usage: node dev/test/look-family-scan.js [index.html | http URL] */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),http=require('http');
const {keepNotesSeen}=require('./lib/notes-seen');const RT=require('./realtap.js');
const GAME=process.argv[2]||path.join(__dirname,'../../index.html');const DEVS={fold:[755,1000],ipad:[1180,820]};const NTAP=+(process.env.LD_TAP||4);
function serve(file){const root=path.dirname(path.resolve(file)),idx=path.basename(file);const T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.css':'text/css'};
 return new Promise(res=>{const sv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/')u='/'+idx;const f=path.join(root,u);if(!f.startsWith(root)){r.writeHead(403);return r.end()}fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});r.end(d)})});sv.listen(0,'127.0.0.1',()=>{sv.unref();res('http://127.0.0.1:'+sv.address().port+'/'+idx)})})}
let fails=0;const ok=(c,msg)=>{console.log((c?'PASS ':'FAIL ')+msg);if(!c)fails++};
const BAD=/undefined|null|NaN|\[object/;
(async()=>{const URL=/^https?:/.test(GAME)?GAME:await serve(GAME);const b=await chromium.launch();
 for(const dev of ['fold','ipad']){const [w,h]=DEVS[dev];const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:dev==='fold',serviceWorkers:'block'});await keepNotesSeen(ctx);
  const p=await ctx.newPage();await p.route(/\.(mp3|ogg|m4a|mp4|webm|wav)(\?|$)/,r=>r.abort());const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto(URL,{waitUntil:'domcontentloaded',timeout:180000});await p.waitForFunction(()=>typeof start==='function'&&typeof showTitle==='function',null,{timeout:180000});await p.waitForTimeout(1500);
  /* harness setup only: a fresh solo life past its selection, on its home screen */
  await p.evaluate(()=>{try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;try{REC.tour='done';REC.asked=1;saveRec()}catch(e){}
   for(let i=0;i<60;i++){try{nlNew()}catch(e){}start();if(!isSrv())break}
   try{if(typeof nlAccept==='function')nlAccept(false)}catch(e){}try{if(S.selx2&&S.selx2.days){S.selx2.days=0;S.selx2.done=1}}catch(e){}try{S.tutTour=1;coachOff&&coachOff()}catch(e){}});
  const clear=()=>p.evaluate(()=>{document.querySelectorAll('#kload,#kroul,#kroulw,#klife,.kroul,#dawn').forEach(e=>e.remove());try{kmReset()}catch(e){}Q.length=0;document.getElementById('modal').hidden=true;render()});
  for(let i=0;i<6;i++){await p.waitForTimeout(700);await clear()}
  /* B-HC-RING-4 (G4 92b flake): a late life-start card can still come after these clean-ups → wait for a QUIET page (nothing queued, no stage, dialog hidden) 1.5 s in a row, cap 15 s */
  {let quiet=0;const T0=Date.now();while(Date.now()-T0<15000&&quiet<1500){await p.waitForTimeout(250);const busy=await p.evaluate(()=>Q.length>0||!document.getElementById('modal').hidden||!!document.querySelector('.kmov,#kmrew'));if(busy){quiet=0;await clear()}else quiet+=250}}
  if(process.env.LD_MUTATE==='title')await p.evaluate(()=>{kitName=()=>undefined});
  /* every look-up opener, as {kind, key, label}; openers are the game's own functions (the seal / chip taps call exactly these) */
  const list=await p.evaluate(()=>{const L=[['mood','me'],['mood','emp'],['mood','th']];for(const v of rivals.filter(x=>x.alive&&x.id!=null))L.push(['mood',String(v.id)],['intel',String(v.id)],['evid',String(v.id)]);if(typeof dlPanel==='function')L.push(['dl','']);return L});
  const seen={};const rows=[];let retries=0;
  for(const [kind,key] of list){
   /* harness setup only: a card of the life that a slow page queues late (the «Tiền truyện» origin story, a reward stage) is cleared and the panel opened again (≤ 3 times, counted) */
   let st=null;for(let k=0;k<3;k++){await clear();
    st=await p.evaluate(([kind,key])=>{const v=key&&rivals.find(x=>String(x.id)===key);
     try{if(kind==='mood')emoBox(key);else if(kind==='intel')kitIntelPanel(v);else if(kind==='evid')kitEvidencePanel(v);else if(kind==='dl')kitModal(dlPanel())}catch(e){return{err:String(e)}}
     if(!Q.length)return{none:1};if(document.getElementById('modal').hidden)showModal();const m=Q[0];
     return{t:m.t,n:Q.length,look:!!(m.kit&&(m.kit.look||m.kit.view)),body:((document.querySelector('#modal .dlg')||{}).innerText||'').replace(/\s+/g,' ').length}},[kind,key]);
    if(process.env.LD_MUTATE==='lag'&&st&&!st.err&&!st.none)await p.evaluate(()=>{/* proof of the root: a slow portrait — the dialog waits (klifewait) and is DRAWN AGAIN when the picture is in (jload), so a ✕ found before the wait is gone */const M=document.getElementById('modal');M.classList.add('klifewait');setTimeout(()=>{try{showModal()}catch(e){}M.classList.remove('klifewait')},1500)});
    /* B-HC-RING-4 ROOT (G4 92b «Tâm trạng · Ngươi» ✕ «tap false» / title «Tiền truyện …»): while the picture-wait ring is up the dialog still holds the OLD card's DOM and is re-drawn
       when the subject's portrait is in — the screen title and the ✕ are read only AFTER that wait (a person sees the panel only then) */
    if(st&&!st.err&&!st.none){const w0=Date.now();await p.waitForFunction(()=>!document.getElementById('modal').classList.contains('klifewait'),null,{timeout:5000,polling:50}).catch(()=>{});st.wait=Date.now()-w0;Object.assign(st,await p.evaluate(()=>({mt:(document.getElementById('mt')||{}).textContent||'',vt:Q[0]&&window.VP&&VP.fix?VP.fix(Q[0].t):''})))/* vt = the title as the screen wording pass writes it («Ngươi» → «Ta») */}
    await p.waitForTimeout(250);const late=await p.evaluate(t=>Q.length!==1||Q[0].t!==t||!!document.querySelector('.kmov,#kmrew'),st&&st.t);
    if(st.err||st.none||!late)break;retries++}
   if(st.none){rows.push({kind,key,skip:'no panel (opener refused: unknown person / nothing to show)'});continue}
   const t=String(st.t==null?'undefined':st.t),name=(t.split(/ · | về /)[1]||(kind==='dl'?t:'')).trim();
   const TN=x=>String(x||'').replace(/\s*\?{3}/g,'').replace(/\s+/g,' ').trim();/* the screen draws an unknown name «???» as its kit chip, and names her «Ta» (VP): same title */
   const good=!st.err&&t.trim()&&!BAD.test(t)&&[t,st.vt].some(x=>x&&TN(st.mt)===TN(x))&&name&&st.body>40&&st.look;/* the title ON SCREEN is the panel's own */
   const row={kind,key,t,mt:st.mt,body:st.body,look:st.look,err:st.err||''};
   if((seen[kind]=(seen[kind]||0)+1)<=NTAP&&good){
    /* a person waits while the dialog shows the picture-wait ring (jload lDlgWait: #modal.klifewait, the subject's portrait still loading, capped at 3 s): the ✕ is tapped when the dialog is visible */
    const w0=Date.now();await p.waitForFunction(()=>!document.getElementById('modal').classList.contains('klifewait'),null,{timeout:5000,polling:50}).catch(()=>{});row.wait=Math.max(st.wait||0,Date.now()-w0);
    /* the ✕ is found AFTER the wait (the re-drawn dialog's own ✕, never the replaced one) */const rt=RT.make(p,{dev,log:x=>{if(x.k!=='tap')console.log('  realtap',dev,t,JSON.stringify(x).slice(0,700))}});const x=await p.evaluateHandle(()=>[...document.querySelectorAll('#modal button.kit-x,#modal #mclose')].find(b=>b.getBoundingClientRect().width>3)||null);
    const tap=await rt.tap(x,{label:'✕',screen:t});await p.waitForTimeout(500);const after=await p.evaluate(t=>({q:Q.filter(m=>m.t===t).length,hid:document.getElementById('modal').hidden||(Q[0]&&Q[0].t!==t)}),t);/* q = copies of THIS panel left */
    row.x={tap,q:after.q,hid:after.hid};row.ok=good&&tap&&after.q===0&&after.hid&&row.wait<4000}else row.ok=good;
   rows.push(row)}
  const bad=rows.filter(r=>!r.skip&&!r.ok);const by={};for(const r of rows)if(!r.skip){by[r.kind]=by[r.kind]||{n:0,x:0,bad:0};by[r.kind].n++;if(r.x)by[r.kind].x++;if(!r.ok)by[r.kind].bad++}
  console.log(`  ${dev} table`,JSON.stringify(by),'skipped',rows.filter(r=>r.skip).length,'harness re-opens',retries,'max picture-wait ms',Math.max(0,...rows.map(r=>r.wait||0)));
  ok(bad.length===0&&rows.some(r=>!r.skip),`${dev}: every look-up panel title / body sound + one real ✕ tap closes it (${rows.filter(r=>!r.skip).length} panels) ${JSON.stringify(bad.slice(0,4))}`);
  ok(errs.length===0,`${dev}: no page errors ${JSON.stringify(errs.slice(0,3))}`);
  await ctx.close()}
 await b.close();console.log(fails?`LOOK-FAMILY FAIL ${fails}`:'LOOK-FAMILY PASS');process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(2)});
