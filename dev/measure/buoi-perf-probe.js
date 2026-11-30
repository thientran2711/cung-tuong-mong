/* QUICK CHECK before every push to main (go-live kit, owner OD:L1370 (c)): 5–10 min, bounded. Run by dev/tools/quickcheck.sh (it builds first).
   usage: node dev/tools/quickcheck.js <built site root> <old index.html (the live build)> [--net] [--cpu 4] [--out <dir>]
   Real device profiles (dev/test/lib/device.js), HOST mode (the built index.html exactly as players get it), service worker blocked.
   Steps (each with its own time limit; a step that times out is a FAIL, never a hang; perf is measured on the new AND the live build):
     1. open   — Fold 755x1000: new build reaches the title; 0 page errors (main frame + game frame: onerror + unhandledrejection).
     2. old    — Fold: the LIVE build (old index.html) starts a life, plays 1 buổi, saves sổ 3 the game's own way (ser() into SK(3));
                 the NEW build opens, loads sổ 3 (loadSlot + deser), renders and plays 1 buổi. Same name, 0 page errors.
     3. perf   — iPad 1180x820, CPU slowed (perfgate.json cpu, or --cpu N): per run a new life, the first `tabs` tabs visited twice (click -> 2 frames; per tab the
                 faster visit, then the median over tabs), `renderReps` direct render() calls (the fastest counts), 1 buổi; long tasks (>200 ms) counted with PerformanceObserver. `runs` runs of the NEW and the LIVE
                 build, alternating; cold-start outlier runs dropped; MEDIANS compared. Gated: render ms, tab ms, buổi ms, tasks > 200 ms,
                 worst task — each vs the live median (base + max(addMs, base x ratio)) AND absolute ceilings. All numbers: dev/tools/perfgate.json.
                 Self-test: --inject-render-ms N adds an N ms busy-wait to every render() of the NEW build (must FAIL); --runs N.
   Pictures/sounds from the CDN are NOT fetched (every non-local request is aborted) unless --net: the check is about code, and
   the CDN makes timings noisy. Exit 0 = PASS, 1 = FAIL; last line = one-line summary; JSON details in <out>/quickcheck.json. */
const {chromium}=require('playwright');const D=require('../test/lib/device');const http=require('http'),fs=require('fs'),path=require('path');
const A=process.argv.slice(2);const ROOT=path.resolve(A[0]||'.');const OLD=A[1];const NET=A.includes('--net');const CPU=A.includes('--cpu')?+A[A.indexOf('--cpu')+1]:0;
const OUT=A.includes('--out')?A[A.indexOf('--out')+1]:path.join(ROOT,'.quickcheck');fs.mkdirSync(OUT,{recursive:true});
const T0=Date.now();const R={steps:{},fails:[]};const sl=t=>new Promise(r=>setTimeout(r,t));
const PG=JSON.parse(fs.readFileSync(path.join(__dirname,'../tools/perfgate.json'),'utf8'));const CPUX=CPU||PG.cpu;if(A.includes('--runs'))PG.runs=+A[A.indexOf('--runs')+1];
const med=a=>{a=a.filter(x=>typeof x==='number').sort((x,y)=>x-y);return a.length?(a.length%2?a[(a.length-1)/2]:Math.round((a[a.length/2-1]+a[a.length/2])/2)):0};
const KEYS=['renderMs','tabMs','buoiMs','longTasks200','longTaskMaxMs','openMs','playableMs'];
const brief=x=>{const o={};for(const k of KEYS)o[k]=x[k];return o};
/* drop cold-start outliers (open or playable > outlierX x median of that build's runs), then the median of every metric */
const robust=rs=>{if(!rs.length)return null;const mo=med(rs.map(x=>x.openMs)),mp=med(rs.map(x=>x.playableMs));
 let k=rs.filter(x=>x.openMs<=mo*PG.outlierX&&x.playableMs<=mp*PG.outlierX);if(!k.length)k=rs;const o={runsUsed:k.length,runsDropped:rs.length-k.length};
 for(const m of KEYS)o[m]=med(k.map(x=>x[m]));o.buoiMoved=rs.every(x=>x.buoi&&(x.buoi.moved||x.buoi.dead));o.tabsOk=Math.min(...rs.map(x=>new Set(x.tabs.filter(Boolean).map(t=>t.tab)).size));return o};
const fail=(step,m)=>{R.fails.push(step+': '+m);console.log('FAIL '+step+': '+m)};
const log=(...a)=>console.log(((Date.now()-T0)/1000).toFixed(0).padStart(4)+'s',...a);
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.webp':'image/webp','.png':'image/png','.mp3':'audio/mpeg','.css':'text/css'};
/* one origin, two builds: GET /__ver/old|new switches which index.html "/" serves (same origin = same localStorage, like a real deploy) */
let VER='new';const INJ=A.includes('--inject-render-ms')?+A[A.indexOf('--inject-render-ms')+1]:0;
let NEWHTML=null;if(INJ){NEWHTML=fs.readFileSync(path.join(ROOT,'index.html'),'utf8');const k='function render(){if(!S)return;';if(!NEWHTML.includes(k))throw new Error('inject: render() not found');
 NEWHTML=NEWHTML.replace(k,k+'{const __t=performance.now();while(performance.now()-__t<'+INJ+'){}}');console.log('SELF-TEST: +'+INJ+' ms busy-wait injected into every render() of the NEW build')}
function serve(){return new Promise(res=>{const s=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);
  if(p.startsWith('/__ver/')){VER=p.slice(7);r.end(VER);return}
  if(p==='/'||p==='/index.html'){r.setHeader('Content-Type',TYPES['.html']);r.setHeader('Cache-Control','no-store');if(VER!=='old'&&NEWHTML)return r.end(NEWHTML);return fs.createReadStream(VER==='old'?OLD:path.join(ROOT,'index.html')).pipe(r)}
  const f=path.join(ROOT,p.replace(/^\/+/,''));if(!f.startsWith(ROOT+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end('nf')}
  r.setHeader('Content-Type',TYPES[path.extname(f)]||'application/octet-stream');r.setHeader('Cache-Control','no-store');fs.createReadStream(f).pipe(r)});
 s.listen(0,'127.0.0.1',()=>res({url:'http://127.0.0.1:'+s.address().port+'/',close:()=>s.close()}))})}
const within=(ms,p,what)=>Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(new Error(what+' took > '+ms/1000+' s')),ms))]);
/* in-page helpers (run inside the game frame) */
/* reroll = a NEW pending life: without clearing ctm-nextlife (j52 NL_KEY) start() re-rolls the SAME stored life, so a first life that is a
   cung nữ looped 40 identical start() calls in one task (27–33 s 'long task', seen on new AND live; fix oi-perf 11/17, same idiom as origin-intros/flow.js) */
const NEWLIFE=()=>{try{localStorage.removeItem('hclh-opt')}catch(e){}SLOT=3;document.getElementById('title').hidden=true;for(let i=0;i<40;i++){if(i)try{store.set(NL_KEY,null)}catch(e){}start();if(!(S.origin&&S.origin.k==='cnv')&&!(window.isSrv&&isSrv()))break}
 ['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});return S.name};
/* SELSCENE-12: ONE card per poll (was up to 8 in one evaluate = one JS task): a tú nữ's 3 days put several heavy cards (contest, entry) into that one
   task — longTaskMaxMs 13.5 s under the 4× throttle, while the slowest single card is ~0.9 s unthrottled (~3.6 s throttled); a player answers one card per
   task. Same driver for the new and the live build. */
const SETTLE=()=>{try{for(let j=0;j<1&&Q.length&&!S.dead;j++){const m=Q[0];if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()}}catch(e){try{Q.shift()}catch(x){}}
 const n=document.getElementById('next');return !!n&&!n.disabled&&!Q.length&&!S.dead};
/* MAIN 121 (24/11 ~09:42Z, review/selection-scene): a new tú nữ life plays her 3 selection days (option 0 driver, no game bypass); a life that ENDS at
   the selection (ban hoa, owner rule: the life ends) can never settle → reroll a new life, same idiom as the cung nữ reroll above; counted, capped. */
const BANHOA=()=>!!(S&&S.dead&&S.fate==='Bị ban hoa, xuất cung');
/* SELSCENE-20 (26/11): cap 5 → 20. Probe 3f5ace79 vs bb308363, same option-0 driver, 24 lives each: ban hoa 10/24 (10 of 17 day lives) vs 14/24
   (14 of 20) — not higher on the new build, ~3 of 5 day lives on both = the owner's rule (BAL.selx.yard: 12 girls, top 4 kept) for an average girl; jdayq r4 changes nothing there. At p≈0.6–0.7 a cap of 5 ends one
   settle in 6 ban hoa ~5–12 % of the time (5+ settles per run ⇒ ~1 run in 3 FAILed on luck); 20 ⇒ <0.1 % per settle. */
const SELX_REROLL_MAX=20;let selxRerolls=0;
/* SELSCENE-12: SETTLE_MS = the bot playing a tú nữ's whole 3 days (option-0 driver) under the perf CPU throttle: 15–35 s unthrottled on this box (ea3cf4ac and this branch alike) ×4 cpu ⇒ up to ~140 s; 60 s failed whenever a tú nữ life came up. Only this wait; the gated perf numbers are unchanged. */
const SETTLE_MS=180e3;
async function settleNew(g,what){for(let k=0;;k++){await within(SETTLE_MS,g.waitForFunction('('+SETTLE.toString()+')()||('+BANHOA.toString()+')()',null,{polling:150,timeout:SETTLE_MS}),what);/* timeout = the within() limit (Playwright's default 30 s fired first: a tú nữ's 3 days under the perf CPU throttle) */
  if(!await g.evaluate(BANHOA))return;if(k>=SELX_REROLL_MAX)throw new Error(what+': '+(k+1)+' new lives in a row ended at the selection (ban hoa) — reroll cap '+SELX_REROLL_MAX+' reached');
  selxRerolls++;console.log('  selection: life ended in ban hoa → reroll '+(k+1)+'/'+SELX_REROLL_MAX);
  /* SELSCENE-20: the long tasks of a life that ended in ban hoa are not the measured life's: the perf observer (window.__lt) is emptied at each
     reroll, so a day life is judged on ITS 3 days + play only (perfgate dayLife 72 = one life's days). Before: 6 rerolls ⇒ 73–75 tasks, 0 ⇒ 33–39. */
  await g.evaluate(()=>{if(window.__lt)window.__lt.length=0});await g.evaluate(NEWLIFE)}}
const BUOI=async(mode)=>{let slept=0,cards=0;const sl=t=>{slept+=t;return new Promise(r=>setTimeout(r,t))};
 /* sangbuoi-held r3: buoiMs = the game's work, not this tool's pacing: the sleeps it asks for (40 ms per card it closes, 200 ms per look) are taken out
    (a sleep stretched by a long task still counts — only the asked-for time is removed). The fixed tap runs the whole wrapped turn, which queues the
    cards LIVE's bare tap skipped (agents, events, «Trong cung vừa qua» …): at 40 ms each the tool's own pacing alone made the gap. cards = closed after the turn. */

 /* sangbuoi-held r3: finish what the new life left on screen (#ov intro, roulette / podium, a queued scene) BEFORE the clock starts — LIVE's bare tap
    turned the buổi UNDER that screen (~160 ms) while the fixed tap holds it (flight rule) and waited ~1.2 s here: buoiMs timed the screen, not the turn
    (probe: live auto-advance 1206 ms = new tap 1489 ms, held 4/4; live tap 163 ms, held 0/4). Untimed, both builds then time the same turn. */
 const pend=()=>{const ov=document.getElementById('ov');return (ov&&!ov.hidden&&!S.mg)||!!document.querySelector('[id^="kroul"],.kroul-ov,#kpodov,.kmov:not(.km-out)')||(typeof KMQ!=='undefined'&&KMQ.length)||Q.length};
 for(let i=0;i<30&&pend()&&!S.dead;i++){const ov=document.getElementById('ov');if(ov&&!ov.hidden&&!S.mg)ov.hidden=true;document.querySelectorAll('[id^="kroul"],.kroul-ov,#kpodov').forEach(e=>e.remove());try{kmPump()}catch(e){}
  const kb=[...document.querySelectorAll('.kmov:not(.km-out) button,#kmrew button,#kpodov button')].find(b=>b.getClientRects().length&&!b.disabled)||document.querySelector('.kmov:not(.km-out)');if(kb)kb.click();
  for(let j=0;j<12&&Q.length&&!S.dead;j++){const m=Q[0];try{if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()}catch(e){Q.shift()}await sl(40)}await sl(250)}
 const k0=JSON.stringify([S.turn,S.buoi,S.month,S.year]);slept=0;const t0=performance.now();const TR=[];window.__loafOn=1;window.__rc={n:0,by:{}};if(!window.__rcw){window.__rcw=1;const r0=window.render;window.render=function(){const st=(new Error().stack||'').split('\n').slice(2,5).map(x=>x.trim().replace(/^at /,'').replace(/ \(.*/,'')).join('<');window.__rc.n++;window.__rc.by[st]=(window.__rc.by[st]||0)+1;const a=performance.now();try{return r0.apply(this,arguments)}finally{window.__rc.ms=(window.__rc.ms||0)+performance.now()-a}}}window.__loaf=[];const tq=(w,f)=>{const a=performance.now();let r;try{r=f()}catch(e){r='ERR '+e.message}TR.push({w,at:Math.round(a-t0),ms:Math.round(performance.now()-a)});return r};const qd=()=>{const m=Q[0];return m?String(m.pid||m.id||'')+'|'+String(m.t||m.title||'').replace(/<[^>]+>/g,'').slice(0,40)+'|o'+((m.opts||[]).length):''};
 for(let i=0;i<40;i++){for(let j=0;j<12&&Q.length&&!S.dead;j++){const m=Q[0];try{if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()}catch(e){Q.shift()}await sl(40)}
  const n=document.getElementById('next');if(n&&!n.disabled){tq('nextBuoi',()=>{if(mode==='global')nextBuoi();else n.click()});TR.push({w:'Q after turn',q:Q.map(m=>String(m.pid||'')+'|'+String(m.t||'').replace(/<[^>]+>/g,'').slice(0,30))});await sl(300);break}await sl(200)}
 /* sangbuoi-held r2: «Sang buổi» runs the full wrapped turn, so a tap while the old buổi's big moment is pending (a mini-game screen #ov still open,
    a motion scene queued) is HELD until it is done (jdayq flight rule) — finish what is on screen like a player, the held turn then runs */
 for(let i=0;i<60&&JSON.stringify([S.turn,S.buoi,S.month,S.year])===k0&&!S.dead;i++){const ov=document.getElementById('ov');if(ov&&!ov.hidden&&!S.mg)ov.hidden=true;
  /* the roulette / podium screens are removed here as NEWLIFE does (a later one may open with the first buổi) */document.querySelectorAll('[id^="kroul"],.kroul-ov,#kpodov').forEach(e=>e.remove());try{kmPump()}catch(e){}
  const kb=[...document.querySelectorAll('.kmov:not(.km-out) button,#kmrew button,#kpodov button')].find(b=>b.getClientRects().length&&!b.disabled)||document.querySelector('.kmov:not(.km-out)');if(kb)kb.click();
  for(let j=0;j<12&&Q.length&&!S.dead;j++){const m=Q[0];try{if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()}catch(e){Q.shift()}await sl(40)}await sl(200)}
 TR.push({w:'advanced',at:Math.round(performance.now()-t0),slept});for(let j=0;j<40&&Q.length&&!S.dead;j++){cards++;const m=Q[0];const d=qd();const a=performance.now();try{if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()}catch(e){Q.shift()}TR.push({w:'card '+d,at:Math.round(a-t0),ms:Math.round(performance.now()-a)});const b=performance.now();await sl(40);TR.push({w:'gap',ms:Math.round(performance.now()-b-40)})}
 window.__loafOn=0;return {rc:window.__rc,tr:TR,loaf:window.__loaf.slice(),ms:Math.round(performance.now()-t0-slept),wall:Math.round(performance.now()-t0),slept,cards,moved:JSON.stringify([S.turn,S.buoi,S.month,S.year])!==k0,dead:!!S.dead}};
async function page(b,dev){const ctx=await D.newDeviceContext(b,dev,{deviceScaleFactor:1,reducedMotion:'reduce'});
 await ctx.addInitScript(()=>{window.COOP_URL='http://127.0.0.1:9/';window.__loaf=[];try{new PerformanceObserver(l=>{for(const e of l.getEntries())if(e.duration>150)window.__loaf.push({d:Math.round(e.duration),bl:Math.round(e.blockingDuration||0),s:(e.scripts||[]).map(s=>({d:Math.round(s.duration),fn:s.sourceFunctionName||'',inv:String(s.invoker||'').slice(0,50),pos:s.sourceCharPosition})).sort((a,b)=>b.d-a.d).slice(0,3)})}).observe({type:'long-animation-frame',buffered:false})}catch(e){}window.__qcErr=[];addEventListener('error',e=>{try{window.__qcErr.push(String(e.message||e.error))}catch(x){}});
  addEventListener('unhandledrejection',e=>{try{const r=e.reason;const m=String(r&&r.message||r);if(!/Failed to fetch|NetworkError|net::|Load failed|aborted/i.test(m))window.__qcErr.push('unhandled: '+m)}catch(x){}})});
 if(!NET)await ctx.route(u=>!/^http:\/\/127\.0\.0\.1[:/]/.test(u.href)&&/^https?:/.test(u.href),r=>r.abort());
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));return {ctx,p,errs}}
async function open(p,url){const g=await D.openHost(p,url,{timeout:120000});await g.waitForFunction(()=>typeof start==='function'&&document.getElementById('title'),null,{timeout:120000});
  return g}
const errsOf=async(g,errs)=>errs.concat(await g.evaluate(()=>window.__qcErr||[]).catch(()=>[]));
(async()=>{const srv=await serve();const b=await chromium.launch();
/* 1. open */
 if(!process.env.ONLYPERF)try{const t=Date.now();const {ctx,p,errs}=await page(b,'fold');const g=await within(150e3,open(p,srv.url),'open');const ms=Date.now()-t;await sl(2500);
  const e=await errsOf(g,errs);R.steps.open={ms,errors:e.slice(0,5)};log('open',ms+' ms',e.length+' errors');if(e.length)fail('open',e.length+' page errors: '+e[0]);await ctx.close()}catch(e){fail('open',e.message)}
 /* 2. old save -> new build */
 if(!process.env.ONLYPERF&&OLD&&fs.existsSync(OLD))try{const t=Date.now();const {ctx,p,errs}=await page(b,'fold');
  await fetch(srv.url+'__ver/old');let g=await within(150e3,open(p,srv.url),'old build open');
  const name0=await g.evaluate(NEWLIFE);/* LC20 qc-daylife: a tú nữ life plays her 3 selection days first (or ends in ban hoa) — the same settleNew as perf (SETTLE_MS, ban hoa reroll); the bare waitForFunction had Playwright's 30 s default and FAILED «Timeout 30000ms» on LIVE-vs-LIVE */await settleNew(g,'old build first turn');const name=await g.evaluate(()=>S.name)||name0;
  const b1=await within(60e3,g.evaluate(BUOI),'old build buổi');
  const saved=await g.evaluate(()=>{try{localStorage.setItem(SK(3),JSON.stringify(ser()));return {ok:true,name:S.name}}catch(e){return {ok:false,err:e.message}}});
  const oldErr=await errsOf(g,errs);errs.length=0;
  await fetch(srv.url+'__ver/new');g=await within(150e3,open(p,srv.url),'new build open (old save)');await g.waitForFunction(()=>window.__ctmBuilt===1,null,{timeout:60000});/* real condition (game script ran to its end), was a 1.5 s timer before loadSlot (review r1) */
  const ld=await g.evaluate(()=>{try{const d=loadSlot(3);if(!d)return{ok:false,err:'NO SAVE'};SLOT=3;document.getElementById('title').hidden=true;deser(d);try{deal()}catch(e){}
   ['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});render();return{ok:true,name:S.name}}catch(e){return{ok:false,err:e.message}}});
  let b2=null;if(ld.ok){await within(SETTLE_MS,g.waitForFunction(SETTLE,null,{polling:150,timeout:SETTLE_MS}),'old save first turn');b2=await within(60e3,g.evaluate(BUOI),'old save buổi')}
  const e=await errsOf(g,errs);R.steps.old={ms:Date.now()-t,name,oldBuoi:b1,saved,load:ld,newBuoi:b2,oldBuildErrors:oldErr.slice(0,3),errors:e.slice(0,5)};
  log('old save',JSON.stringify({load:ld,buoi:b2&&b2.moved,errors:e.length}));
  if(!ld.ok)fail('old',ld.err);else if(ld.name!==saved.name)fail('old','name changed '+saved.name+' -> '+ld.name);
  if(b2&&!b2.moved&&!b2.dead)fail('old','buổi did not advance after loading the old save');if(e.length)fail('old',e.length+' page errors: '+e[0]);await ctx.close()}catch(e){fail('old',e.message)}
 else{R.steps.old={skipped:'no old index.html'};log('old save: SKIPPED (no live build given)')}
 /* 3. perf gate: thresholds in dev/tools/perfgate.json (one place). runs alternate new/live; medians; cold-start outliers dropped */
 async function perf(ver){await fetch(srv.url+'__ver/'+ver);const {ctx,p,errs}=await page(b,'ipadAir');try{const t0=Date.now();const g=await within(150e3,open(p,srv.url),ver+' perf open');const openMs=Date.now()-t0;
  if(CPUX>1){try{const cdp=await ctx.newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate:CPUX})}catch(e){}}  /* phone-like CPU (perf.js uses 4x too) */
  await g.evaluate(()=>{window.__lt=[];try{new PerformanceObserver(l=>{for(const e of l.getEntries())window.__lt.push(Math.round(e.duration))}).observe({type:'longtask',buffered:false})}catch(e){}});
  if(process.env.RSCAN)await g.evaluate((rf)=>{window.__RFULL=rf;Error.stackTraceLimit=40;const W=window.__rs={fr:0,log:[]};const tick=()=>{W.fr++;requestAnimationFrame(tick)};requestAnimationFrame(tick);
    const r0=window.render;window.render=function(){const a=performance.now();try{return r0.apply(this,arguments)}finally{const st=(new Error().stack||'').split('\n').slice(2,+(window.__RFULL||6)).map(x=>x.trim().replace(/^at /,'').replace(/\(?http[^)]*index.html:/,'@').replace(/\)$/,'')).join(' < ');W.log.push([W.fr,Math.round(performance.now()-a),st,typeof Q!=='undefined'?Q.length:0])}}},+(process.env.RFULL||6));
  const t1=Date.now();await g.evaluate(NEWLIFE);await settleNew(g,'first turn');const playable=Date.now()-t1;
  const tabs=[];for(let i=0;i<2*PG.tabs;i++){const r=await g.evaluate(async i=>{const ts=[...document.querySelectorAll('#tabs [data-tab]')].filter(x=>x.getClientRects().length);const t=ts[(i+1)%ts.length];if(!t)return null;
    const t0=performance.now();t.click();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return {tab:t.dataset.tab,ms:Math.round(performance.now()-t0)}},i%PG.tabs);tabs.push(r);await sl(250)}
  /* tab ms = median over the tabs of each tab's faster of its 2 visits (noise on a shared box only ever adds time) */
  const per={};for(const t of tabs.filter(Boolean))per[t.tab]=Math.min(per[t.tab]??1e9,t.ms);
  await g.evaluate(()=>{const t=document.querySelector('#tabs [data-tab="act"]');if(t)t.click()});await sl(300);
  /* sangbuoi-held r3: perf times the SAME entry on both builds = the global (outermost, wrapped) nextBuoi — what the fixed «Sang buổi» tap runs (j6.js)
   and what auto-advance runs on both; LIVE's tap entered the bare j9 only (1/45 wrappers, the bug fixed here), so tap-vs-tap compared two code paths.
   The old-save step below still uses the REAL tap. */
  let cdpP=null;if(process.env.PROF){cdpP=await ctx.newCDPSession(p.frames().length>1?p:p);await cdpP.send('Profiler.enable');await cdpP.send('Profiler.setSamplingInterval',{interval:500});await cdpP.send('Profiler.start')}
  if(process.env.RSCAN)await g.evaluate(()=>{window.__rs.mark=window.__rs.log.length});
  const cdpM=await ctx.newCDPSession(p);await cdpM.send('Performance.enable');const gm=async()=>{const {metrics}=await cdpM.send('Performance.getMetrics');const o={};for(const m of metrics)o[m.name]=m.value;return o};const m0=await gm();
  const bu=await within(60e3,g.evaluate(BUOI,'global'),'buổi');await sl(500);
  {const m1=await gm();bu.met={};for(const k of ['LayoutCount','RecalcStyleCount','LayoutDuration','RecalcStyleDuration','ScriptDuration','TaskDuration'])bu.met[k]=/Duration/.test(k)?Math.round((m1[k]-m0[k])*1000):m1[k]-m0[k]}
  if(cdpP){const {profile:P}=await cdpP.send('Profiler.stop');fs.writeFileSync(path.join(OUT,'buoi-'+ver+'-'+Date.now()+'.cpuprofile'),JSON.stringify(P));const by=new Map(P.nodes.map(n=>[n.id,n]));const par=new Map();for(const n of P.nodes)for(const c of(n.children||[]))par.set(c,n.id);
   const dt=P.timeDeltas;const self=new Map(),incl=new Map();const key=n=>(n.callFrame.functionName||'(anon)')+'@'+n.callFrame.lineNumber+':'+n.callFrame.columnNumber;
   for(let i=0;i<P.samples.length;i++){const d=(dt[i+1]||0)/1000;let id=P.samples[i];const n=by.get(id);const k=key(n);self.set(k,(self.get(k)||0)+d);const seen=new Set();while(id!=null){const m=by.get(id);const kk=key(m);if(!seen.has(kk)){seen.add(kk);incl.set(kk,(incl.get(kk)||0)+d)}id=par.get(id)}}
   const top=(m,n)=>[...m].sort((a,b)=>b[1]-a[1]).slice(0,n).map(([k,v])=>k+' '+Math.round(v));fs.appendFileSync(path.join(OUT,'prof.jsonl'),JSON.stringify({ver,ms:bu.ms,cards:bu.cards,self:top(self,40),incl:top(incl,80)})+'\n')}
  const lt=await g.evaluate(()=>window.__lt.slice());
  if(process.env.RSCAN){const L=await g.evaluate(()=>({log:window.__rs.log,mark:window.__rs.mark}));const agg=(arr)=>{const o={};let w=0,wm=0,n=0,nm=0;for(let i=0;i<arr.length;i++){n++;nm+=arr[i][1];const wasted=i+1<arr.length&&arr[i+1][0]===arr[i][0];if(wasted){w++;wm+=arr[i][1];o[arr[i][2]]=(o[arr[i][2]]||0)+1}}return {n,ms:nm,wasted:w,wastedMs:wm,by:o}};
   fs.appendFileSync(path.join(OUT,'rscan.jsonl'),JSON.stringify({ver,life:agg(L.log.slice(0,L.mark)),buoi:agg(L.log.slice(L.mark)),buoiLog:L.log.slice(L.mark)})+'\n')}
  if(process.env.CARDPROBE){const cdp2=await ctx.newCDPSession(p);await cdp2.send('Profiler.enable');await cdp2.send('Profiler.setSamplingInterval',{interval:500});
   for(const kind of ['info','opt2']){for(let rep=0;rep<3;rep++){
    await g.evaluate(k=>{window.__ltc=[];try{window.__pc&&window.__pc.disconnect()}catch(e){}window.__pc=new PerformanceObserver(l=>{for(const e of l.getEntries())window.__ltc.push(Math.round(e.duration))});window.__pc.observe({type:'longtask'});
      if(k==='info')Q.push({t:'Tin trong cung buổi này',kind:'news',h:'<p>probe</p>'});else Q.push({t:'Có người bán tin',h:'<p>probe</p>',opts:[{n:'Mua tin',x:'probe',go:()=>{}},{n:'Thôi',x:'probe'}]});showModal()},kind);await sl(800);
    await cdp2.send('Profiler.start');
    const r=await g.evaluate(async k=>{window.__ltc=[];const a=performance.now();if(k==='info')closeModal();else chooseM(0);const sync=performance.now()-a;await new Promise(r=>setTimeout(r,1500));let i=0;while(Q.length&&i++<5){closeModal();await new Promise(r=>setTimeout(r,800))}return {sync:Math.round(sync),lt:window.__ltc.slice()}},kind);
    const {profile:P}=await cdp2.send('Profiler.stop');if(rep===1)fs.writeFileSync(path.join(OUT,'prof-'+ver+'-'+kind+'.cpuprofile'),JSON.stringify(P));const by=new Map(P.nodes.map(n=>[n.id,n]));const par=new Map();for(const n of P.nodes)for(const c of(n.children||[]))par.set(c,n.id);const incl=new Map(),self=new Map();const key=n=>(n.callFrame.functionName||'(anon)')+'@'+n.callFrame.lineNumber+':'+n.callFrame.columnNumber;
    for(let i=0;i<P.samples.length;i++){const d=(P.timeDeltas[i+1]||0)/1000;let id=P.samples[i];const k0=key(by.get(id));self.set(k0,(self.get(k0)||0)+d);const seen=new Set();while(id!=null){const kk=key(by.get(id));if(!seen.has(kk)){seen.add(kk);incl.set(kk,(incl.get(kk)||0)+d)}id=par.get(id)}}
    const top=(m,n)=>[...m].sort((a,b)=>b[1]-a[1]).slice(0,n).map(([k,v])=>k+' '+Math.round(v));
    fs.appendFileSync(path.join(OUT,'card.jsonl'),JSON.stringify({ver,kind,rep,r,self:top(self,30),incl:top(incl,70)})+'\n');log('CARD',ver,kind,rep,JSON.stringify(r))}}}
  {const info=await g.evaluate(()=>({turn:S.turn,buoi:S.buoi,selx2:!!S.selx2,origin:S.origin&&S.origin.k,rank:S.rank}));fs.appendFileSync(path.join(OUT,'trace.jsonl'),JSON.stringify({ver,info,ms:bu.ms,cards:bu.cards,met:bu.met,rc:bu.rc,wall:bu.wall,slept:bu.slept,playable,lt200:lt.filter(x=>x>200).length,ltmax:lt.length?Math.max(...lt):0,tr:bu.tr,loaf:bu.loaf})+'\n');log('TRACE',ver,'buoi',bu.ms,'cards',bu.cards,'met',JSON.stringify(bu.met),'lt200',lt.filter(x=>x>200).length,JSON.stringify(bu.tr.filter(x=>x.ms>100||x.q)))}
  const day=!!(PG.dayLife&&await g.evaluate(f=>{try{return !!eval(f)}catch(e){return false}},PG.dayLife.flag));   /* MAIN 130: tú nữ selection-days life → its own long-task basis (perfgate.json dayLife) */   /* long tasks counted up to here: the render() repeats below are not part of play */
  const rend=await g.evaluate(async n=>{const o=[];for(let i=0;i<n;i++){const t0=performance.now();render();o.push(Math.round(performance.now()-t0));await new Promise(r=>setTimeout(r,60))}return o},PG.renderReps);
  const e=await errsOf(g,errs);
  return {day,openMs,playableMs:playable,tabs,tabMs:med(Object.values(per)),render:rend,renderMs:Math.min(...rend),buoi:bu,buoiMs:bu.ms,longTasks200:lt.filter(x=>x>200).length,longTaskMaxMs:lt.length?Math.max(...lt):0,longTasks50:lt.length,errors:e.slice(0,5)}}finally{await ctx.close()}}
 try{const NR=[],OR=[];const haveOld=OLD&&fs.existsSync(OLD);
  for(let i=0;i<PG.runs;i++){NR.push(await perf('new'));if(haveOld)OR.push(await perf('old').catch(e=>({err:e.message})))}
  /* MAIN 130: day lives (tú nữ 3 selection days) are judged alone vs perfgate.json dayLife ceilings; the medians / live comparison use the NON-day runs (all runs when every run is a day life) */
  const dayR=NR.filter(x=>x.day),nonR=NR.filter(x=>!x.day);if(dayR.length)log('perf day lives',dayR.length+'/'+NR.length,'tasks>200',JSON.stringify(dayR.map(x=>x.longTasks200)));
  for(const x of dayR)for(const [k,c] of Object.entries((PG.dayLife||{}).ceilings||{}))if(x[k]>c)fail('perf',`day life ${k} ${x[k]} > day ceiling ${c}`);
  /* LC20 qc-daylife (26/11): since SELSCENE landed the LIVE build has day lives too (often only day lives) → the old «live non-day only» baseline
     was null and QC failed on LIVE-vs-LIVE. Compare like with like: non-day vs non-day when both builds have one; else day vs day (same metrics,
     longTasks200 included, day ceiling 72 still per run above); else whatever each build has, with the day-only keys skipped (classes differ). */
  const LV=OR.filter(x=>!x.err),lvN=LV.filter(x=>!x.day),lvD=LV.filter(x=>x.day);let N,O=null,cls,dayOnly;
  if(nonR.length&&lvN.length){N=robust(nonR);O=robust(lvN);cls='non-day vs non-day';dayOnly=false}
  else if(dayR.length&&lvD.length){N=robust(dayR);O=robust(lvD);cls='day vs day';dayOnly=true}
  else{N=robust(nonR.length?nonR:NR);O=haveOld?robust(LV):null;cls='mixed (day-only keys skipped)';dayOnly=!nonR.length}
  if(haveOld)log('perf compare',cls);R.steps.perfCompare=cls;const skipDC=cls!=='non-day vs non-day'&&cls!=='day vs day';R.steps.perf=N;R.steps.perfLive=O;R.steps.perfRuns={new:NR.map(brief),live:OR.map(x=>x.err?{err:x.err}:brief(x))};
  log('perf new  runs',JSON.stringify(R.steps.perfRuns.new));if(haveOld)log('perf live runs',JSON.stringify(R.steps.perfRuns.live));
  log('perf new  median',JSON.stringify(brief(N)));if(O)log('perf live median',JSON.stringify(brief(O)));
  const C=PG.ceilings,DC=(PG.dayLife||{}).ceilings||{};for(const k of Object.keys(C))if(!(dayOnly&&k in DC)&&N[k]>C[k])fail('perf',`${k} ${N[k]} > ceiling ${C[k]}`);
  if(haveOld&&!O)fail('perf','the live build could not be measured ('+(OR[0]&&OR[0].err)+')');
  if(O)for(const [k,g] of Object.entries(PG.gate)){if(skipDC&&k in DC)continue;const add=g.addMs??g.add;const lim=O[k]+Math.max(add,O[k]*g.ratio);if(N[k]>lim)fail('perf',`${k} ${N[k]} vs live ${O[k]} (limit ${Math.round(lim)})`)}
  if(!N.buoiMoved)fail('perf','buổi did not advance');if(N.tabsOk<3)fail('perf','fewer than 3 tabs to change');
  const pe=NR.flatMap(x=>x.errors||[]);if(pe.length)fail('perf',pe.length+' page errors: '+pe[0])}catch(e){fail('perf',e.message)}
 await b.close();srv.close();R.totalMs=Date.now()-T0;R.pass=!R.fails.length;fs.writeFileSync(path.join(OUT,'quickcheck.json'),JSON.stringify(R,null,1));
 const o=R.steps.open||{},pf=R.steps.perf||{};
 const pl=R.steps.perfLive||{};console.log(`QUICKCHECK ${R.pass?'PASS':'FAIL'} · ${Math.round(R.totalMs/1000)} s · open ${o.ms||'-'} ms · old save ${R.steps.old&&R.steps.old.load?(R.steps.old.load.ok?'ok':'FAIL'):(R.steps.old&&R.steps.old.skipped?'skipped':'FAIL')} · perf (median of ${PG.runs}, new/live): render ${pf.renderMs??'-'}/${pl.renderMs??'-'} ms, tab ${pf.tabMs??'-'}/${pl.tabMs??'-'} ms, buổi ${pf.buoiMs??'-'}/${pl.buoiMs??'-'} ms, tasks>200ms ${pf.longTasks200??'-'}/${pl.longTasks200??'-'}${R.fails.length?' · '+R.fails.join(' | '):''}`);
 console.log('selection rerolls (ban hoa → new life, cap '+SELX_REROLL_MAX+' per new life): '+selxRerolls);
 process.exit(R.pass?0:1)})().catch(e=>{console.error(e);console.log('QUICKCHECK FAIL · crashed: '+e.message);process.exit(1)});
