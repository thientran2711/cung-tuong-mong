/* kring-fix (K-RING ROOT CAUSE, E2-COOP-4 for E2-KIT-3; tickets K-RING-DLG-DETACH + K-RING-ENC, dev/kit/KIT_REQUESTS.md): in-process KIT-LEVEL repro, Fold 755x1000.
   Forced state = lib/kring-setup.js (place ring, a rival focused, the ring's own view DF.F = ring adapter). Must FAIL on LIVE e0932001, PASS after the kit fix.
   K1 (DLG-DETACH cause 1, jkitsel kitScene.open → kitScene.close(true)): a kitScene opened while the place ring holds her person removes the ring's layer
      (.kscn.kring) — the ring must not stay «current» detached: kitRing.cur is null, or its layer is still in the page.
   K2 (DLG-DETACH cause 2, jkring dfHasFig wrapper + adapter el): with a detached ring, the jdfv encounter must not play into it (DF.F ≠ a detached ring adapter
      after showModal; dqEncGhost must not be true for a card the game keeps re-seating there).
   K3 (DLG-DETACH, what she meets): her card whose side-line dialogue plays over the ring — after the dialogue (scene taps) her card is ON SCREEN
      (a say box / plaque / ✓ / card button / focus line is the top element somewhere) within 20 s.
   K4 («Sang buổi» dead, SANGBUOI-HELD family): in that state «Sang buổi» is never ENABLED while her card waits unseen (render's rule: disabled while Q
      has cards) — an enabled button that does nothing is the fault.
   K5 (ENC cause, jdayq dqPull): her person's own card playing IN the focused ring (Q[0].dfSeen, DF.encM, DF.F = ring adapter) is not pulled by an
      unrelated page change (a node added to <body>: the dqPull MutationObserver) — DAYQ's own rule PLAYSTOP-DAYQ (1) (dqActBlocks) says it plays in the ring.
   usage: node dev/test/kring-fix.js [outdir] */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const {serve,BASE}=require('./coop-serve.js');const {bootLife}=require('./lib/boot-life.js');const {forced}=require('./lib/kring-setup.js');
const OUT=path.resolve(process.argv[2]||path.join(__dirname,'../../.tmp/kring-fix'));fs.mkdirSync(OUT,{recursive:true});
const res=[];const ok=(c,m,x)=>{res.push([!!c,m]);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x):''))};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const ST=()=>{const R=kitRing.cur;return {cur:!!R,con:!!(R&&R.L&&R.L.isConnected),kon:document.body.classList.contains('kring-on'),Q:Q.map(m=>m.pid||m.t),dfSeen:!!(Q[0]&&Q[0].dfSeen),
 ringF:!!(R&&typeof DF==='object'&&DF.F&&DF.F===R.F),encM:!!(typeof DF==='object'&&DF.encM&&DF.encM===Q[0]),ghost:typeof dqEncGhost==='function'?dqEncGhost():null,next:{dis:$('next').disabled,t:$('next').textContent},dlg:typeof DLGS!=='undefined'&&!!DLGS.playing}};
const ONTOP=()=>{const sels=['.kring-say','.kpk-gob','.kpk-b','.kfoc-next','.kfoc-b','#modal button'];for(const sel of sels)for(const e of document.querySelectorAll(sel)){const r=e.getBoundingClientRect();if(!r.width||!r.height)continue;
 for(const [fx,fy] of [[.5,.5],[.3,.5],[.7,.5]]){const h=document.elementFromPoint(r.x+r.width*fx,r.y+r.height*fy);if(h&&(h===e||e.contains(h)))return sel+':'+e.textContent.trim().slice(0,16)}}return null};
async function page(b){const ctx=await b.newContext({viewport:{width:755,height:1000},hasTouch:true,isMobile:true,reducedMotion:'reduce'});await serve(ctx);const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(BASE,{waitUntil:'domcontentloaded'});await p.waitForTimeout(3000);return {ctx,p,errs}}
(async()=>{const b=await chromium.launch();
 /* K1 + K2: the ring with her person focused (no card), then a kitScene opens over it */
 {const {ctx,p}=await page(b);const set=await forced(p,bootLife,[true,null,true]);
  if(!set||set.id==null)ok(false,'K1 setup (ring + person focused)',set);else{
   const r=await p.evaluate(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));const b0={cur:!!kitRing.cur,con:kitRing.cur.L.isConnected};kitScene.open({});await sl(400);
    const R=kitRing.cur;const a={cur:!!R,con:!!(R&&R.L.isConnected),kon:document.body.classList.contains('kring-on'),dfRing:!!(R&&DF.F&&DF.F===R.F),hasFig:R&&R.who?dfHasFig(R.who.i):null};
    try{kitScene.close(true)}catch(e){}return {b0,a}});
   ok(!r.a.cur||r.a.con,`K1 a kitScene opened over the place ring (${set.place}, ${set.who}) leaves no DETACHED current ring`,r);
   ok(!(r.a.cur&&!r.a.con&&(r.a.dfRing||r.a.hasFig)),'K2 a detached ring is not still the encounter view (DF.F = its adapter / jkring dfHasFig claims her figure)',r.a)}
  await ctx.close()}
 /* K6 (RV-E2-94 F1, handle-closers: jselxsc / jsrvsp / jkitsel:206/214): a scene handle X opened first, the place ring opened over it, then the OWNER calls X.close() (a stale handle):
    the ring is not detached (kitRing.cur null, or its layer is still in the page) and the stale close never removes the CURRENT scene */
 {const {ctx,p}=await page(b);const set=await forced(p,bootLife,[true,null,true]);
  if(!set||set.id==null)ok(false,'K6 setup (ring + person focused)',set);else{
   const r=await p.evaluate(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));try{kitRing.close()}catch(e){}await sl(600);const X=kitScene.open({});await sl(300);let opened=false;try{await kitRing.open({mode:KIT_RING.mode0||'person'});opened=!!kitRing.cur}catch(e){}await sl(900);
    const R=kitRing.cur,b0={cur:!!R,con:!!(R&&R.L.isConnected),kon:document.body.classList.contains('kring-on'),scn:!!kitScene.cur};X.close();await sl(500);
    const R2=kitRing.cur;const a={cur:!!R2,con:!!(R2&&R2.L.isConnected),kon:document.body.classList.contains('kring-on'),scn:!!kitScene.cur};try{kitRing.close()}catch(e){}try{kitScene.close(true)}catch(e){}return {opened,b0,a}});
   if(!r.opened)ok(false,'K6 setup: the ring opens over the scene',r);else ok(!r.a.cur||r.a.con,`K6 a stale scene handle X.close() after the ring opened over it leaves no DETACHED ring (${set.place})`,r)}
  await ctx.close()}
 /* K3 + K4: her card whose dialogue plays over the ring (case A) */
 {const {ctx,p,errs}=await page(b);const set=await forced(p,bootLife,[false,false]);
  if(!set||set.id==null)ok(false,'K3 setup',set);else{
   for(let k=0;k<30;k++){const st=await p.evaluate(ST);if(!st.dlg)break;await p.evaluate(()=>{const L=document.querySelector('body.kscn-on .kscn:not(.kring)');if(L)L.click()});await sleep(700)}
   let seen=null;const t0=Date.now();while(Date.now()-t0<20000&&!seen){seen=await p.evaluate(ONTOP);if(!seen)await sleep(500)}
   const st=await p.evaluate(ST);try{await p.screenshot({path:`${OUT}/K3.png`})}catch(e){}
   ok(!!seen||!st.Q.includes('j7c'),`K3 after her dialogue over the ring (${set.place}) her card is on screen`,{seen,st});
   /* K4: the game's next render (every turn / tap renders) — render() sets «Sang buổi».disabled (Q has her card) and the SANGBUOI-HELD net (jdayq: a queue nobody
      paints → dqPaintQ → showModal → dqEncGhost → dqUnseat) must bring her card ON SCREEN; on LIVE dqUnseat keeps the ring adapter (kitRing.cur.F) and jdfv
      replays the card into the detached ring again: «Sang buổi» greyed, nothing on screen = stuck (the forced push makes no render, so the button LOOKED enabled
      in RV-E2-94's real-tap run — nextBuoi then returns at once on Q.length: the dead taps) */
   await p.evaluate(()=>{try{render()}catch(e){}});let seen4=null;const t1=Date.now();while(Date.now()-t1<8000&&!seen4){seen4=await p.evaluate(ONTOP);if(!seen4)await sleep(400)}
   const st4=await p.evaluate(ST);ok(!!seen4||!st4.Q.includes('j7c'),'K4 after a render (SANGBUOI-HELD net) her waiting card is on screen — never «Sang buổi» greyed with nothing to tap',{seen4,st4})}
  await ctx.close()}
 /* K5: her person's own card playing in the ring, then an unrelated <body> child */
 {const {ctx,p}=await page(b);const set=await forced(p,bootLife,[true,false]);
  if(!set||set.id==null)ok(false,'K5 setup',set);else{
   let st=null;for(let k=0;k<20;k++){st=await p.evaluate(ST);if(st.dfSeen&&st.ringF&&st.encM)break;await sleep(300)}
   if(!(st.dfSeen&&st.ringF&&st.encM))ok(false,'K5 setup: her card playing in the ring',st);else{
    await p.evaluate(()=>{const d=document.createElement('div');d.id='kring-fix-probe';document.body.appendChild(d);setTimeout(()=>d.remove(),50)});await sleep(1200);
    const a=await p.evaluate(ST);ok(a.dfSeen&&a.ringF&&a.encM,`K5 her person's card playing in the ring (${set.place}) is not pulled by an unrelated <body> change (dqPull)`,{before:st,after:a})}}
  await ctx.close()}
 const f=res.filter(r=>!r[0]).length;console.log(f?`FAIL ${f}`:`ALL PASS (${res.length})`);await b.close();process.exit(f?1:0)
})().catch(e=>{console.error(e);process.exit(2)});
