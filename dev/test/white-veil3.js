/* white-veil3 (WHITE-VEIL-3, MAIN 208 law-16 ruling 29/11 ~22:55Z: OD 24/11 ~10:20Z + OD 29/11 ~19:30Z; KIT §97 (a)/(b)).
   Slow line: every picture (CDN /img/) answered 2500 ms late; room prefetch off (KIT_SCRV.pre=0) so each place is cold. Sampler every 20 ms on #kveil.
   P place / life change: the veil may come up (cold room) but each stretch <= BAL.kscrv.place + fade + 300 ms, and while up it is PAINTED
     (computed background-image is the buổi gradient, never the plain --k-card paper) — never white.
   T tab change: no veil at all (0 ms).
   C (WHITE-VEIL-3b, RV-209): 4.5 s after each step no caption host («Đang thỉnh tranh…», jph data-kwaitp / data-kwaitq) is left without a waiting img (stuck caption).
   usage: [SHOTS=<dir>] node dev/test/white-veil3.js [root=repo root] [devices=fold,ipadAir]   Exit 1 on any FAIL. Mutant: root = the site before WHITE-VEIL-3 (no place veil → P «veiled» 0 → FAIL). */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const [,,ROOTA,DEVS='fold,ipadAir']=process.argv;const ROOT=path.resolve(ROOTA||path.join(__dirname,'../..'));
const D=require(path.join(__dirname,'lib/device'));const BASE='http://ctm.test/';const sleep=t=>new Promise(r=>setTimeout(r,t));
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.css':'text/css'};
(async()=>{const b=await chromium.launch();let fail=0;const ok=r=>{console.log(JSON.stringify(r));if(!r.ok)fail++};
 for(const dev of DEVS.split(',')){const ctx=await D.newDeviceContext(b,dev,{});
  await ctx.route(BASE+'**',rt=>{let p=decodeURIComponent(new URL(rt.request().url()).pathname);if(p.endsWith('/'))p+='index.html';const f=path.join(ROOT,p.replace(/^\/+/,''));
   if(!fs.existsSync(f)||fs.statSync(f).isDirectory())return rt.fulfill({status:404,body:'nf'});return rt.fulfill({status:200,headers:{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'},body:fs.readFileSync(f)})});
  const L={slow:false};await ctx.route(/workers\.dev\/img\//,async rt=>{if(L.slow)await sleep(2500);rt.continue().catch(()=>{})});
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  const g=await D.openDirect(p,BASE);await g.waitForFunction(()=>typeof start==='function'&&window.KLOAD,null,{timeout:90000});
  for(let k=0;k<80;k++){const ph=await g.evaluate(()=>window.KLOAD&&KLOAD.phase);if(ph==='ask')await g.evaluate(()=>{const x=document.querySelector('[data-kl="web"]');x&&x.click()});if(ph&&ph!=='check'&&ph!=='ask')break;await sleep(500)}
  await g.evaluate(()=>{localStorage.clear();SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;Q.length=0;try{showModal()}catch(e){}render()});
  await g.waitForFunction(()=>!document.getElementById('klife')&&!document.querySelector('#kload:not(.out)'),null,{timeout:180000}).catch(()=>{});await sleep(2500);
  const lim=await g.evaluate(()=>{KIT_SCRV.pre=0;return (BAL.kscrv.place||0)+KIT_SCRV.fade+300});L.slow=true;
  await g.evaluate(()=>{const R=window.__W3={eps:[],cur:null,white:0,painted:0};setInterval(()=>{const k=document.getElementById('kveil');const up=!!(k&&!k.hidden&&!k.classList.contains('out'));const n=performance.now();
   if(up){if(!R.cur)R.cur={t:n,w:(document.querySelector('#kveil .kscrv-l')||{}).textContent||''};const bg=getComputedStyle(k).backgroundImage;if(/gradient/.test(bg))R.painted++;else R.white++;R.cur.ms=n-R.cur.t}
   else if(R.cur){R.eps.push(R.cur);R.cur=null}},20)});
  const run=async(name,fn)=>{await g.evaluate(()=>{window.__W3.eps=[];window.__W3.white=0;window.__W3.painted=0;try{KMQ.length=0;kmBusy=false;document.querySelectorAll('.kmov').forEach(e=>e.remove())}catch(e){}Q.length=0;try{showModal()}catch(e){}});
   await g.evaluate(fn).catch(()=>{});if(process.env.SHOTS){await sleep(300);await p.screenshot({path:path.join(process.env.SHOTS,dev+'-'+name+'-'+Date.now()%100000+'-300.png')});await sleep(1300);await p.screenshot({path:path.join(process.env.SHOTS,dev+'-'+name+'-'+Date.now()%100000+'-1600.png')});await sleep(2900)}else await sleep(4500);return g.evaluate(()=>{const R=window.__W3;const E=R.eps.concat(R.cur?[R.cur]:[]);const stuck=[...document.querySelectorAll('[data-kwaitp],[data-kwaitq]')].filter(h=>!h.querySelector(':scope>img[data-kwait]')).map(h=>(h.className||h.tagName)+'').slice(0,4);return{n:E.length,max:Math.round(Math.max(0,...E.map(e=>e.ms||0))),white:R.white,painted:R.painted,word:E.map(e=>e.w).filter(Boolean)[0]||'',stuck}})};
  let veiled=0;
  for(const d of ['tyv','nvp','vuon','tn']){const r=await run('place',new Function(`window.j95sEntNeed=()=>false;goTo(${JSON.stringify(d)})`));if(r.n)veiled++;
   ok({dev,test:'P place '+d,...r,limit:lim,ok:r.max<=lim&&r.white===0&&!r.stuck.length})}
  ok({dev,test:'P at least one cold place change was veiled (painted)',veiled,ok:veiled>0});
  for(const t of ['go','act','go']){const r=await run('tab',new Function(`tab=${JSON.stringify(t)};render()`));ok({dev,test:'T tab '+t,...r,ok:r.n===0&&!r.stuck.length})}
  /* C2 the RV-209 mechanism: a caption host marked for a waiting img, then the slot re-rendered with an already-loaded img (no load event for the waiting one) */
  const c2=await g.evaluate(async()=>{const h=document.createElement('span');h.style.cssText='position:fixed;left:10px;top:200px;width:120px;height:120px;display:block;z-index:5';document.body.appendChild(h);
   const done=document.querySelector('#tokens img.figimg');const okSrc=done&&done.complete&&done.naturalWidth?done.src:'';
   const w=new Image();w.src=IMG_BASE+'img/kit/me-mark-4.webp?wv3b='+Date.now();w.style.cssText='width:120px;height:120px';h.appendChild(w);if(typeof kitPhWaitMark==='function')kitPhWaitMark(w);
   await new Promise(r=>setTimeout(r,300));const marked=h.hasAttribute('data-kwaitp')||h.hasAttribute('data-kwaitq');
   h.innerHTML='';const n=new Image();n.src=okSrc;n.style.cssText='width:120px;height:120px';h.appendChild(n);if(typeof kitPhWaitMark==='function')kitPhWaitMark(n);
   await new Promise(r=>setTimeout(r,2200));const stuck=h.hasAttribute('data-kwaitp')||h.hasAttribute('data-kwaitq');h.remove();return{marked,okSrc:!!okSrc,stuck}});
  ok({dev,test:'C2 caption host cleared after its waiting img is replaced by a loaded one',...c2,ok:!c2.marked||(c2.okSrc&&!c2.stuck)});
  if(errs.length)console.log('pageerrors',dev,errs.slice(0,4));await ctx.close()}
 await b.close();console.log(fail?`FAIL: ${fail}`:'PASS: place / life change = short painted veil (<= BAL.kscrv.place), never white; tab change = no veil');process.exit(fail?1:0)})();
