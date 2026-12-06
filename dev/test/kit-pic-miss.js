/* kit-pic-miss.js — MAIN 226 (b) / FOREMAN E2 c8 (r12 round 13): a scene picture that FAILS to load (CDN miss / 404) never leaves a BLANK box: the kit art frame (.ksart) of a Việc / Mệnh truyện / event modal
   shows its kit placeholder label plate (.ksart-ph, kitSceneArt onerror removes the <img> and keeps the label) — and the no-figure rule (kit-scene-nofig) is keyed on the picture still being THERE
   (loading or loaded): with the img gone the figure column comes back with the person. Fixture: every scene picture request (CDN /img/ except figures + ph-) is aborted by the network layer = a real CDN miss; the kit onerror then removes the <img>.
   Hosts: PEND evpick / j7c / night1 / giftpick / vlget, Fold 755x1000 + iPad 1180x820.
   usage: node dev/test/kit-pic-miss.js <index.html>   exit 1 on a FAIL (BLANKBOX=1 hides every placeholder after the error = the negative probe, must FAIL) */
const {chromium}=require('./lib/dlgs-off').pw('off');const fs=require('fs');const PO=require('./lib/pend-open');const SRC=process.argv[2];const IDS=['evpick','j7c','night1','giftpick','vlget'];
(async()=>{const b=await chromium.launch();const html=fs.readFileSync(SRC);let bad=0;
for(const [W,H] of [[755,1000],[1180,820]]){const dev=W<H?'fold':'ipad';const ctx=await b.newContext({viewport:{width:W,height:H},serviceWorkers:'block',isMobile:W<1100,hasTouch:true});
 await ctx.route('http://ctm.test/**',r=>/\/index\.html([?#].*)?$/.test(r.request().url())?r.fulfill({status:200,body:html,contentType:'text/html; charset=utf-8'}):r.continue().catch(()=>r.fulfill({status:404,body:''})));
 /* the CDN MISS: every scene picture request fails (network abort); person figures + kit placeholders (ph-) still load */
 await ctx.route(/workers\.dev\/img\//,r=>/\/fig-|unknown-fig|\/ph-/.test(r.request().url())?r.continue():r.abort());
 const p=await ctx.newPage();await p.goto('http://ctm.test/index.html',{waitUntil:'domcontentloaded'});
 await p.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function'&&window.__ctmBuilt===1,null,{timeout:120000});
 await p.evaluate(()=>{window.__bot=1;try{localStorage.clear()}catch(e){}document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;Q.length=0;document.getElementById('modal').hidden=true});await p.waitForTimeout(4000);
 for(const id of IDS){const OPEN=id=>{const v=(typeof liveRivals==='function'?liveRivals(true):[])[0];const iix=S.inv?S.inv.findIndex(e=>e&&e.k==='tramngoc'):-1;for(const pp of [{v:v&&v.id,ix:iix},{ix:iix},{v:v&&v.id},{}]){let d=null;try{d=PEND[id](Object.assign({},pp))}catch(e){d=null}if(!d||!(d.o||d.t))continue;try{Q.length=0;pushDil(mkP(id,pp),id);showModal();if(Q.length)return true}catch(e){}}return false};
  await p.evaluate(()=>{Q.length=0;document.getElementById('modal').hidden=true});await p.waitForTimeout(400);
  const r=await PO.openShown(p,OPEN,id);if(r!=='shown'){console.log(dev,id,'skip ('+r+')');continue}await p.waitForTimeout(1800);
  const R=await p.evaluate(async(blank)=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));const m=document.querySelector('#modal .dlg');const arts=()=>[...m.querySelectorAll('.kdlgart .ksart,.k3ev .ksart,.kpiart .ksart,.k3mpic .ksart')];const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).display!=='none';
   const figs=()=>[...m.querySelectorAll('.kpsubj.kes img,.kszfig img')].filter(vis).length;const n0=arts().length,f0=figs();
   await sl(4500);
   if(blank)arts().forEach(a=>a.querySelectorAll('.ksart-ph').forEach(x=>x.style.display='none'));
   await sl(300);const A=arts().map(a=>{const r=a.getBoundingClientRect(),i=a.querySelector('img'),ph=a.querySelector('.ksart-ph');return{w:Math.round(r.width),h:Math.round(r.height),img:!!i,failed:!!(i&&i.complete&&!i.naturalWidth),ph:vis(ph)&&(ph.textContent||'').trim().length>0}});
   return{n0,f0,f1:figs(),A}},!!process.env.BLANKBOX);
  const e=[];/* no art frame left after the miss = the kit dropped it (no blank box) and the person column must be back (figure or name) */if(!R.n0&&!R.f1)e.push('picture gone AND no figure: nothing but text');for(const a of R.A)if(a.w>20&&a.h>20&&(!a.img||a.failed)&&!a.ph)e.push(`BLANK BOX ${a.w}x${a.h}: picture failed${a.img?' (img kept)':''}, no placeholder label`);
  console.log(dev,id.padEnd(10),JSON.stringify(R),e.length?'FAIL '+e.join(' · '):'ok');bad+=e.length}
 await ctx.close()}
await b.close();console.log(bad?'FAIL':'ALL PASS');process.exit(bad?1:0)})();
