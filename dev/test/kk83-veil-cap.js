/* kk83-veil-cap (HAU-CUNG3 PLAYSTOP 28/11 22:01Z: #kveil «Đang bày tranh…» > 20 s, no button, iPad real-tap life, CDN stalled; KIT §97 jscrv).
   The picture CDN HANGS (requests never answered). Checks, Fold 755x1000 + iPad 1180x820:
     T1 veil cap: 5 place changes; while veiled, game code changes the view every CHURN ms (tab render = what a timer-pushed event / motion stage does);
        the longest veil stretch (episodes < 1 s apart merged) must be <= cap + fade + 1000 ms (the old code restarted the cap on each change: veil up forever).
     T2 scene: kitScene.open + Sc.fig(her figure) must settle within 500 ms (WHITE-VEIL-2: the figure stands at once on its kit ground) (img.decode() of a hung picture never settles).
   usage: node dev/test/kk83-veil-cap.js [root=repo root] [devices=fold,ipadAir] [churn=3000]   (ROOT = a built site: index.html at its root)
   Mutant proof: run it with root = a copy of the pre-fix site (origin/main 7bf48fc5) → T1 + T2 FAIL. Exit 1 on any FAIL. */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const [,,ROOTA,DEVS='fold,ipadAir',CHURN='3000']=process.argv;const ROOT=path.resolve(ROOTA||path.join(__dirname,'../..'));
const D=require(path.join(__dirname,'lib/device'));const BASE='http://ctm.test/';const sleep=t=>new Promise(r=>setTimeout(r,t));
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.css':'text/css'};
(async()=>{const b=await chromium.launch();let fail=0;const rows=[];
 for(const dev of DEVS.split(',')){const ctx=await D.newDeviceContext(b,dev,{});
  await ctx.route(BASE+'**',rt=>{let p=decodeURIComponent(new URL(rt.request().url()).pathname);if(p.endsWith('/'))p+='index.html';const f=path.join(ROOT,p.replace(/^\/+/,''));
   if(!fs.existsSync(f)||fs.statSync(f).isDirectory())return rt.fulfill({status:404,body:'nf'});return rt.fulfill({status:200,headers:{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'},body:fs.readFileSync(f)})});
  const L={hang:false};await ctx.route(/workers\.dev\/(img|audio)\//,rt=>{if(!L.hang)return rt.continue().catch(()=>rt.abort().catch(()=>{}));/* hang: never answered */});
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  const g=await D.openDirect(p,BASE);await g.waitForFunction(()=>typeof start==='function'&&window.KLOAD,null,{timeout:90000});
  for(let k=0;k<80;k++){const ph=await g.evaluate(()=>window.KLOAD&&KLOAD.phase);if(ph==='ask')await g.evaluate(()=>{const x=document.querySelector('[data-kl="web"]');x&&x.click()});if(ph&&ph!=='check'&&ph!=='ask')break;await sleep(500)}
  await g.evaluate(()=>{localStorage.clear();SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;Q.length=0;try{showModal()}catch(e){}render()});
  await g.waitForFunction(()=>!document.getElementById('klife')&&!document.querySelector('#kload:not(.out)'),null,{timeout:180000}).catch(()=>{});await sleep(2500);
  const lim=await g.evaluate(()=>KIT_SCRV.cap+KIT_SCRV.fade+1000);L.hang=true;
  /* in-page sampler: longest continuous veil episode */
  await g.evaluate(()=>{const R=window.__K83={max:0,cur:0,t:0,off:0};setInterval(()=>{const k=document.getElementById('kveil');const up=!!(k&&!k.hidden&&!k.classList.contains('out'));const n=performance.now();
   /* one STRETCH = veil episodes less than 1 s apart (a button shown for < 1 s between two veils is no way out) */
   if(up){if(!R.t||(R.off&&n-R.off>=1000)){if(!R.t||n-R.off>=1000)R.t=n}R.off=0;R.cur=n-R.t;if(R.cur>R.max)R.max=R.cur}else{if(R.t&&!R.off)R.off=n;if(R.off&&n-R.off>=1000){R.t=0;R.cur=0}}},100)});
  for(const d of ['tyv','nvp','tn','vuon','kn']){await g.evaluate(()=>{try{KMQ.length=0;kmBusy=false;document.querySelectorAll('.kmov').forEach(e=>e.remove())}catch(e){}Q.length=0;try{showModal()}catch(e){}});
   await g.evaluate(d=>{window.j95sEntNeed=()=>false;goTo(d)},d).catch(()=>{});const t0=Date.now();let last=0;
   for(;;){await sleep(200);const s=await g.evaluate(()=>window.__K83.cur).catch(()=>0);
    if(s>0&&Date.now()-last>+CHURN){last=Date.now();await g.evaluate(()=>{tab=tab==='act'?'go':'act';render()}).catch(()=>{})}
    if(!s&&Date.now()-t0>1500)break;if(Date.now()-t0>lim+15000)break}}
  const mx=Math.round(await g.evaluate(()=>window.__K83.max));const r1={dev,test:'T1 veil cap under churn',maxVeilMs:mx,limit:lim,ok:mx<=lim};rows.push(r1);if(!r1.ok)fail++;console.log(JSON.stringify(r1));
  /* T2: a scene whose figure picture hangs */
  const r2=await g.evaluate(async lim=>{try{const Sc=kitScene.open({bg:''});const t0=performance.now();const src=(typeof figFor==='function'?figFor(curPeople()[0]&&curPeople()[0].ref||curPeople()[0]):'')||(IMG_BASE+'img/kk83-hang-test.webp');
    const f=await Promise.race([Sc.fig(src+'?kk83='+Date.now(),{cx:200,top:0,fh:300}).then(()=>'done'),new Promise(r=>setTimeout(()=>r('stuck'),lim+3000))]);const ms=Math.round(performance.now()-t0);try{kitScene.close(true)}catch(e){}
    return {ms,f}}catch(e){return {err:e.message}}},lim+500);
  const r2r={dev,test:'T2 scene figure settles',...r2,limit:500,ok:r2.f==='done'&&r2.ms<=500/* WHITE-VEIL-2 (KIT §97.4): the scene never waits for its figure (was cap + 500) */};rows.push(r2r);if(!r2r.ok)fail++;console.log(JSON.stringify(r2r));
  if(errs.length)console.log('pageerrors',dev,errs.slice(0,4));await ctx.close()}
 await b.close();console.log(fail?`FAIL: ${fail}`:'PASS: every veil / scene released at its cap with the picture CDN hung');process.exit(fail?1:0)})();
