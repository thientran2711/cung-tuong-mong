/* prefetch2 (PREFETCH, MAIN 209 brief 30/11 ~00:28Z; extends KIT §97.7 scrvPrefetch). MEASURE: cold walk paint time on her next-walk places.
   Slow line: every CDN picture (workers.dev /img/) answered DELAY ms late (default 700). Fresh browser context per device = empty cache; Math.random seeded = the same life on every build.
   Walk: start at her own palace (home); for each Dư đồ place d (places() + home): idle IDLE ms (she reads the room; idle prefetch runs), goTo(d), measure, then goTo("home"), measure.
   Per walk: paint = ms from goTo until the veil is down AND every visible picture of the view is decoded (no .kscrv-hide / .kscrv-nobg, every visible <img> complete);
             miss = CDN picture requests the walk itself had to start (not warmed before).
   Prints a table + medians. plannedRoomMiss = walks to a place the idle prefetch planned (KIT_SCRV.stat.preL) whose ROOM picture (#scimg) still had to be fetched.
   GATE=1 exits 1 when plannedRoomMiss > 0 (or no planned walk), walk 1 excluded (it starts ~IDLE ms after a new life, while the boot pictures still fill the line; reported as firstWalkRoomMiss). Paint times vary run to run (the game's own timers roll the world): compare misses, not single walks.
   usage: node dev/test/prefetch2.js [root] [devices=fold,ipadAir] [delay=700] [idle=7000]   (root = the site to test, default this checkout) */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const [,,ROOTA,DEVS='fold,ipadAir',DLA='700',IDA='7000']=process.argv;const ROOT=path.resolve(ROOTA||path.join(__dirname,'../..'));const DELAY=+DLA,IDLE=+IDA;
const D=require(path.join(__dirname,'lib/device'));const BASE='http://ctm.test/';const sleep=t=>new Promise(r=>setTimeout(r,t));
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.css':'text/css'};
const SEED=()=>{let a=20261130;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};/* same life on both builds (tab-perf-ab SEED) */
const med=a=>{const s=[...a].sort((x,y)=>x-y);return s.length?s[s.length>>1]:0};
(async()=>{const b=await chromium.launch();let fail=0;const OUT={};
 for(const dev of DEVS.split(',')){const ctx=await D.newDeviceContext(b,dev,{});await ctx.addInitScript(SEED);
  await ctx.route(BASE+'**',rt=>{let p=decodeURIComponent(new URL(rt.request().url()).pathname);if(p.endsWith('/'))p+='index.html';const f=path.join(ROOT,p.replace(/^\/+/,''));
   if(!fs.existsSync(f)||fs.statSync(f).isDirectory())return rt.fulfill({status:404,body:'nf'});return rt.fulfill({status:200,headers:{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'},body:fs.readFileSync(f)})});
  const L={slow:false,req:[]};await ctx.route(/workers\.dev\/img\//,async rt=>{const u=rt.request().url().replace(/[?#].*$/,'');L.req.push({u,t:Date.now()});if(L.slow)await sleep(DELAY);rt.continue().catch(()=>{})});
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  const g=await D.openDirect(p,BASE);await g.waitForFunction(()=>typeof start==='function'&&window.KLOAD,null,{timeout:90000});
  for(let k=0;k<80;k++){const ph=await g.evaluate(()=>window.KLOAD&&KLOAD.phase);if(ph==='ask')await g.evaluate(()=>{const x=document.querySelector('[data-kl="web"]');x&&x.click()});if(ph&&ph!=='check'&&ph!=='ask')break;await sleep(500)}
  await g.evaluate(()=>{localStorage.clear();SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;Q.length=0;try{showModal()}catch(e){}render()});
  await g.waitForFunction(()=>!document.getElementById('klife')&&!document.querySelector('#kload:not(.out)'),null,{timeout:180000}).catch(()=>{});await sleep(2500);
  L.slow=true;
  const clean=()=>g.evaluate(()=>{try{KMQ.length=0;kmBusy=false;document.querySelectorAll('.kmov').forEach(e=>e.remove())}catch(e){}Q.length=0;try{showModal()}catch(e){}try{used=0}catch(e){}});
  await clean();await g.evaluate(()=>{window.__walkFree=1;goTo('home');window.__walkFree=0;if(typeof scrvPrefetch==='function')scrvPrefetch()/* the life reveal asks for a plan in the real game; start() here is called under the title */});await sleep(IDLE);
  let dests=await g.evaluate(()=>places().map(p=>p.k).filter(k=>k!=='home'));if(process.env.ONLY)dests=dests.filter(k=>process.env.ONLY.split(',').includes(k));
  const walk=async(d)=>{await clean();const seen=new Set(L.req.map(r=>r.u));const n0=L.req.length;
   const planned=await g.evaluate((d)=>{const L=KIT_SCRV.stat.preL;return L?L.includes(d):null},d);const okBefore=await g.evaluate(()=>[...SCRV_OK].map(u=>u.replace(/^.*\/img\//,'')));
   const r=await g.evaluate(async(d)=>{window.j95sEntNeed=()=>false;const t0=performance.now();goTo(d);
    const vis=el=>{const r=el.getBoundingClientRect();return r.width>8&&r.height>8&&r.bottom>0&&r.right>0&&r.top<innerHeight&&r.left<innerWidth};
    for(;;){await new Promise(f=>setTimeout(f,20));const t=performance.now()-t0;const k=document.getElementById('kveil');const up=!!(k&&!k.hidden&&!k.classList.contains('out'));
     const wait=[...document.querySelectorAll('.kscrv-hide,.kscrv-nobg')].filter(vis).length+[...document.querySelectorAll('img')].filter(i=>vis(i)&&!i.closest('#kveil')&&!(i.complete&&i.naturalWidth)&&i.getAttribute('src')).length;
     if((!up&&!wait)||t>15000){let room='';try{room=(getComputedStyle(document.getElementById('scimg')).backgroundImage.match(/img\/([^")]+)/)||[])[1]||''}catch(e){}return{paint:Math.round(t),place:S.place,moved:S.place===d,room,veil:KIT_SCRV.stat.last&&KIT_SCRV.stat.last.ms||0}}}},d);
   const fresh=L.req.slice(n0).filter(x=>!seen.has(x.u)).map(x=>x.u.replace(/^.*\/img\//,''));
   if(process.env.DEBUG)console.log('DBG',d,'room',r.room,'okBefore',okBefore.includes(r.room),'nOK',okBefore.length);return{...r,planned,roomMiss:!!r.room&&fresh.includes(r.room),miss:new Set(fresh).size,missU:[...new Set(fresh)].slice(0,4)}};
  const rows=[];
  for(const d of dests.concat(['home'])){const a=await walk(d);rows.push({to:d,...a});await sleep(IDLE);if(d!=='home'){const h=await walk('home');rows.push({to:'home←'+d,...h});await sleep(IDLE)}}
  const st=await g.evaluate(()=>({pre:KIT_SCRV.stat.pre||0,keep:BAL.kscrv.pre}));
  for(const r of rows)console.log(dev.padEnd(8),r.to.padEnd(10),'paint',String(r.paint).padStart(5),'ms  veil',String(r.veil).padStart(5),'miss',r.miss,'plan',r.planned,'roomMiss',r.roomMiss,'moved',r.moved,r.missU.join(' '));
  const P=rows.map(r=>r.paint),M=rows.map(r=>r.miss);const cold=rows.filter(r=>r.miss>0).length;
  const PL=rows.slice(1).filter(r=>r.planned&&r.moved);/* walk 1 = ~IDLE ms after a NEW LIFE: the boot pictures still fill the line ahead of the queue (known limit, reported as firstWalkRoomMiss) */OUT[dev]={firstWalkRoomMiss:!!(rows[0]&&rows[0].roomMiss),plannedWalks:PL.length,plannedRoomMiss:PL.filter(r=>r.roomMiss).length,plannedCold:PL.filter(r=>r.miss>0).length,movedRoomMiss:rows.filter(r=>r.moved&&r.roomMiss).length,walks:rows.length,median:med(P),max:Math.max(...P),sum:P.reduce((a,b)=>a+b,0),cold,missSum:M.reduce((a,b)=>a+b,0),prefetched:st.pre};
  console.log(JSON.stringify({dev,...OUT[dev]}));
  if(errs.length)console.log('pageerrors',dev,errs.slice(0,4));await ctx.close()}
 await b.close();console.log('SUMMARY',JSON.stringify(OUT));
 if(process.env.GATE){for(const d in OUT)if(!OUT[d].plannedWalks||OUT[d].plannedRoomMiss>0){console.log('FAIL',d,'walks to planned places whose room picture was cold',OUT[d].plannedRoomMiss,'of',OUT[d].plannedWalks);fail++}console.log(fail?`FAIL: ${fail}`:'PASS');process.exit(fail?1:0)}})();
