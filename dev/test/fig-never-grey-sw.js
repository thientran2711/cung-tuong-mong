/* dev/test/fig-never-grey-sw.js — review/fig-never-grey (owner 29/11 ~16:45Z: «tôi tải xong hết rồi mà tại sao vô gan vẫn bị ... người chơi là phải bấm thế này bấm thế nọ»).
   «Tải hết» DONE must stay done with ZERO taps across a later build, on the built site + the real sw.js (offline-all.js harness: fake 40-file manifest, local CDN):
     keep     a new build changes 2 files; while their new copies cannot come, sw.js prune KEEPS the old copies (it used to delete them at activate)
     offline  offline, those 2 paths answer from the OLD copy (200, old bytes) — a picture of the same person, never nothing
     auto     line back: the 2 new copies download BY THEMSELVES (no tap, ctm-offall stays done) and the old keys are pruned on the next worker start
     verify   a file the known list says is here but the cache lost is found by the once-per-build check and fetched again (no tap)
   usage: node dev/test/fig-never-grey-sw.js [outdir]   (needs the built root: bash dev/site/build_site.sh). MUTATE: run against the old sw.js/jload → FAIL. */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const D=require('./lib/device');
const OUT=path.resolve(process.argv[2]||path.join(require('os').tmpdir(),'fig-never-grey-sw'));process.argv[2]=OUT;
const H=require('./offline-all.js');const ROOT=path.join(OUT,'_root');
let fails=0;const ok=(c,m,x)=>{console.log((c?'PASS ':'FAIL ')+m+(x!==undefined?' · '+JSON.stringify(x).slice(0,400):''));if(!c)fails++};
const up=async p=>{const t0=Date.now();while(Date.now()-t0<120000){try{const g=D.gameFrame(p);if(await g.evaluate(()=>!!window.CTM_OFFLINE&&!!window.__kbootDone&&!!navigator.serviceWorker.controller))return g}catch(e){}await H.sleep(300)}throw new Error('no game')};
const swv=g=>g.evaluate(()=>new Promise(r=>{const c=navigator.serviceWorker.controller;if(!c)return r('');navigator.serviceWorker.addEventListener('message',function f(e){if(e.data&&e.data.ctm==='v'){navigator.serviceWorker.removeEventListener('message',f);r(e.data.v)}});c.postMessage({ctm:'v'});setTimeout(()=>r(''),1500)})).catch(()=>'');
const keys=g=>g.evaluate(async()=>{const c=await caches.open('ctm-assets');return (await c.keys()).map(r=>decodeURIComponent(new URL(r.url).pathname.slice(1))+new URL(r.url).search).filter(k=>k.startsWith('img/t/'))});
(async()=>{H.mkRoot();const srv=await H.server();const b=await chromium.launch();
 try{
  const ctx=await D.newDeviceContext(b,'fold',{serviceWorkers:'allow'});await ctx.addInitScript(()=>{try{localStorage.setItem('ctm-ios-browser','1')}catch(e){}});
  const p=await ctx.newPage();await require('./lib/veil').guard(p);p.setDefaultTimeout(120000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,140)));
  await p.goto(srv.url+'?khost=1',{waitUntil:'commit'});let g=await up(p);
  await g.evaluate(()=>CTM_OFFLINE.start());let s=await H.until(g,x=>x.st==='done',60000);ok(s.st==='done'&&s.files===40,'v1: «Tải hết» done (40 files)',s);
  const v1=JSON.parse(JSON.stringify(srv.man));const CH={'img/t/lazy-3.webp':'chg3lazy00000000','img/t/fig-1.webp':'chg1fig000000000'};
  const v2={v:'v2',files:v1.files.map(f=>CH[f[0]]?[f[0],CH[f[0]],f[2]+1,f[3]]:f)};
  /* a new build: new manifest + new sw.js bytes; the new copies hang (a weak line) */
  const vA=await swv(g);srv.man=v2;srv.delay=600000;{const f=path.join(ROOT,'sw.js');fs.writeFileSync(f,fs.readFileSync(f,'utf8').replace(/const V='([^']*)'/,"const V='$1v2'"))}
  await p.reload({waitUntil:'commit'});g=await up(p);
  let vB='';const t0=Date.now();while(Date.now()-t0<60000){try{await g.evaluate(()=>navigator.serviceWorker.getRegistration().then(r=>r&&r.update()))}catch(e){}vB=await swv(g);if(vB&&vB!==vA)break;await H.sleep(1000);try{g=D.gameFrame(p)}catch(e){}}
  ok(vB&&vB!==vA,'the new build\'s worker took over',[vA,vB]);
  await H.sleep(20000);/* PRUNE_WAIT 15 s after activate */
  let k=await keys(g);ok(k.includes('img/t/lazy-3.webp?h='+v1.files.find(f=>f[0]==='img/t/lazy-3.webp')[1])&&k.includes('img/t/fig-1.webp?h='+v1.files.find(f=>f[0]==='img/t/fig-1.webp')[1]),'keep: the old copies of the 2 changed files are KEPT while their new copies are not in',k.filter(x=>/lazy-3|fig-1/.test(x)));
  await ctx.setOffline(true);
  const r=await g.evaluate(async P=>{const out=[];for(const [f,n] of P){try{const x=await fetch(f);const b=(await x.arrayBuffer()).byteLength;out.push([f,x.status,b===n])}catch(e){out.push([f,'err',false])}}return out},Object.keys(CH).map(f=>[f,v1.files.find(x=>x[0]===f)[2]]));
  ok(r.every(x=>x[1]===200&&x[2]),'offline: the 2 changed paths answer from the OLD copy (200, old bytes)',r);
  await ctx.setOffline(false);srv.delay=0;srv.hits.clear();
  await p.reload({waitUntil:'commit'});g=await up(p);
  const t1=Date.now();let k2=[];while(Date.now()-t1<60000){k2=await keys(g);if(Object.entries(CH).every(([f,h])=>k2.includes(f+'?h='+h)))break;await H.sleep(500)}
  ok(Object.entries(CH).every(([f,h])=>k2.includes(f+'?h='+h)),'auto: the 2 new copies downloaded BY THEMSELVES after the new build (0 taps)',k2.filter(x=>/lazy-3|fig-1/.test(x)));
  ok([...srv.hits.keys()].every(x=>CH[x]),'auto: only the changed files were fetched',[...srv.hits.keys()]);
  s=await H.until(g,x=>x.st==='done',30000);ok(s.st==='done'&&JSON.parse(s.ls).done==='v2','auto: «Tải hết» is done again for the new build',s);
  /* verify: the cache loses a file the known list holds */
  await g.evaluate(async()=>{const c=await caches.open('ctm-assets');for(const r of await c.keys())if(/img\/t\/lazy-5\.webp/.test(r.url))await c.delete(r);const o=JSON.parse(localStorage.getItem('ctm-offall')||'{}');delete o.ver;localStorage.setItem('ctm-offall',JSON.stringify(o))});
  srv.hits.clear();await p.reload({waitUntil:'commit'});g=await up(p);
  const t2=Date.now();let k3=[];while(Date.now()-t2<90000){k3=await keys(g);if(k3.some(x=>x.startsWith('img/t/lazy-5.webp?h=')))break;await H.sleep(500)}
  ok(k3.some(x=>x.startsWith('img/t/lazy-5.webp?h=')),'verify: a file lost from the cache is found and fetched again (0 taps)',[...srv.hits.keys()]);
  ok(!errs.length,'no page errors',errs.slice(0,3));
 }catch(e){console.log('FAIL exception',e.message);fails++}
 await b.close();srv.close();console.log(fails?'FIG-NEVER-GREY-SW FAIL '+fails:'FIG-NEVER-GREY-SW PASS');process.exit(fails?1:0)})();
