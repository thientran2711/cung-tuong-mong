/* DAYQ-RING (MAIN 189 RULING 28/11 15:21Z; owner 24/11 ~22:02Z «nothing starts inside an activity», jdayq gate (c) «card held while a person view is open»):
   the FOCUSED people ring (kitRing.cur.sel >= 0, KIT §104 «ONE figure view»; jkring.js wraps dfOpen so a tap on a ringable figure opens the ring, not .kfoc)
   counts as an open person view, exactly like the jdfv view (DF.F + .kfoc). Both views, real taps (touch), Fold 755x1000 + iPad 1180x820, real life at
   Ngự hoa viên with 6 real consorts (dev/test/kit-ring-boot.js):
     D1  jdfv person view (window.__kringOff = 1, dfOpen): a card the GAME posts (no tap) waits hidden; ✕ (.kfoc-x, real tap) → it shows at once.
     R0  ring that only turns (nobody focused) = the place stage: a game card shows at once (not held).
     R1  FOCUSED ring (real tap on the bright front figure): a game card waits hidden (0.4 s, 1.6 s), her plaques stay on screen;
         ✕ (.kring-x, real tap) → focus left → the card shows at once (≤ 1.5 s), unchanged (same object, same title).
     R2  FOCUSED ring + HER act («Trò chuyện» when offered, 2 rounds, real taps): no card she caused is left hidden (her act's reaction / khắc cards paint over the
         ring — DIALOG-ORDER kept) and her plaques always come back (never a focused figure with no plaques, no speech and a hidden card: RV-193 F1).
     R3  a ring that is the face of a card (o.modal, «Sai đi dò la» person pick) is that card: never counted as a view (the card is not hidden by gate (c)).
   KMUT=1 → the fix is taken out at runtime (window.dqRingEl = () => null, i.e. LIVE's gate (c)) → R1 FAILS (card painted over the focused ring).
   usage: node dev/test/dayq-ring.js <url of dev/index.html or index.html> [sizes e.g. 755x1000,1180x820] */
const {chromium}=require('playwright');const boot=require('./kit-ring-boot.js');
const URL=process.argv[2];const SIZES=(process.argv[3]||process.env.SIZES||'755x1000,1180x820').split(',');const KMUT=process.env.KMUT==='1';
let fail=0;const rows=[];const ok=(c,m)=>{rows.push((c?'PASS ':'FAIL ')+m);console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const sleep=t=>new Promise(r=>setTimeout(r,t));
(async()=>{const b=await chromium.launch();
 for(const wh of SIZES){const [W,H]=wh.split('x').map(Number);
  const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block'});
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));await p.route(/\.(mp3|ogg|m4a|mp4|webm|wav)(\?|$)/i,r=>r.abort());
  await boot(p,{url:URL});
  if(KMUT)await p.evaluate(()=>{window.dqRingEl=()=>null});
  await p.evaluate(()=>{window.__dqrV={v:S.visit,place:S.place,people:(S.visit&&S.visit.people||[]).slice()}});
  const tapXY=async(x,y)=>{await p.touchscreen.tap(x,y)};
  const tapSel=async sel=>{const r=await p.evaluate(sel=>{const e=[...document.querySelectorAll(sel)].find(e=>{const r=e.getBoundingClientRect();return r.width>2&&r.height>2&&getComputedStyle(e).visibility!=='hidden'});if(!e)return null;const r=e.getBoundingClientRect();const x=r.left+r.width/2,y=r.top+r.height/2;const t=document.elementFromPoint(x,y);return{x,y,top:!!t&&(t===e||e.contains(t))}},sel);if(!r)return null;await tapXY(r.x,r.y);return r};
  const st=()=>p.evaluate(()=>{const M=document.getElementById('modal');const hid=Object.getOwnPropertyDescriptor(HTMLElement.prototype,'hidden').get.call(M);const R=kitRing.cur;
   const enc=!!(window.DF&&DF.F&&Q[0]&&DF.encM===Q[0])/* the card is PLAYING as the in-view speech (jdfv encounter route, centre card hidden on purpose — as dayq-hold __T.card) */;
   return{q:Q.map(m=>m.t),shown:(!hid&&!M.classList.contains('kring-held'))||enc,enc,mt:!hid?((M.querySelector('h2,.kit-title')||{}).textContent||'').trim().slice(0,40):'',ring:!!R,sel:R?R.sel:-9,who:!!(R&&R.who),busy:R?R.busy:0,saying:R?R.saying:0,modalRing:!!(R&&R.o&&R.o.modal),
    pk:[...document.querySelectorAll('.kpk .kpk-b')].filter(e=>e.getBoundingClientRect().width>2).length,foc:[...document.querySelectorAll('.kfoc')].filter(e=>!e.hidden&&e.getBoundingClientRect().width>2).length,df:!!(window.DF&&DF.F),act:(()=>{try{const a=dqActEl();return a?(a.id||a.className||a.tagName).toString().slice(0,30):''}catch(e){return 'ERR'}})()}});
  const clean=()=>p.evaluate(()=>{for(let k=0;k<12&&Q.length;k++){const m=Q[0];try{if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(o=>!o.off)));else closeModal()}catch(e){Q.shift()}}Q.length=0;const M=document.getElementById('modal');M.hidden=true;document.querySelectorAll('.kmov').forEach(e=>e.remove());try{KMQ.length=0;kmBusy=false}catch(e){}/* a kit info tip (kpPop #kpop) a test tap on a locked option left open */const kp=document.getElementById('kpop');if(kp){kp.hidden=true;kp.classList.remove('on')}});
  /* a card the GAME posts by itself (timer context, no tap) */
  const gameCard=t=>p.evaluate(t=>{setTimeout(()=>{Q.push({t,must:1,h:'<p>Có tin từ Nội vụ phủ.</p>',opts:[{n:'Đã rõ',fx:{},x:'',go:()=>{}}]});showModal()},0);return 1},t);
  const front=()=>p.evaluate(()=>{const R=kitRing.cur;if(!R)return null;const s=R.slots[KRING_MATH.front(R.rot,R.slots.length)];const r=s.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height*.45}});
  const reopen=async()=>{await p.evaluate(()=>{try{kitRing.close(true)}catch(e){}try{used=0}catch(e){}/* fixture: an act / card that ended the garden visit (left the place, buổi turned) — back to the same garden visit the boot made */try{if(window.__dqrV&&(S.visit!==window.__dqrV.v||S.place!==window.__dqrV.place)){S.place=window.__dqrV.place;S.visit=window.__dqrV.v;tab='act';render()}if(S.visit&&curPeople().filter(x=>kitRing.ringable(x)).length<3){S.visit.people=window.__dqrV.people.slice();render()}}catch(e){}/* the NPC day plan moved the people on as khắc passed: the boot's 6 consorts stand here again *//* a fresh khắc budget: her act never ends the buổi here (that unfocuses the ring by itself) */});await clean();await sleep(400);
   await p.evaluate(()=>{const P=curPeople();const i=P.findIndex(x=>kitRing.ringable(x));kitRing.open({mode:'person',people:P})});
   /* harness: a ring whose figures did not load in time (kitRing.open → null) is opened again (RV-193 / r2 saw boot-side timeouts) */
   for(let k=0;k<3;k++){const ok1=await p.waitForFunction(()=>kitRing.cur&&kitRing.cur.slots.length,null,{timeout:20000}).then(()=>true,()=>false);if(ok1)break;await p.evaluate(()=>{try{kitRing.close(true)}catch(e){}kitRing.open({mode:'person',people:curPeople()})})}await sleep(1200)};
  const focus=async()=>{for(let k=0;k<5;k++){/* the ring at rest (a tap on a turning ring turns it) */await p.waitForFunction(()=>{const R=kitRing.cur;return !R||(!R.busy&&Math.abs(R.rot-Math.round(R.rot))<.02&&Math.abs(R.v||0)<.001)},null,{timeout:5000}).catch(()=>{});const f=await front();if(f)await tapXY(f.x,f.y);await sleep(1800);const s=await st();if(s.sel>=0&&s.pk)return s}return st()};
  /* ---------- D1 jdfv person view ---------- */
  {await p.evaluate(()=>{try{kitRing.close(true)}catch(e){}window.__kringOff=1});await clean();await sleep(500);
   let who='';for(let k=0;k<10&&!who;k++){who=await p.evaluate(()=>{try{render()}catch(e){}const P=curPeople();for(let i=0;i<P.length;i++)if(dfHasFig(i)){dfOpen(i);return P[i].name}return ''});if(!who)await sleep(1000)}await sleep(2400);
   let s=await st();if(!who||!s.foc){ok(false,`${wh} D1 jdfv person view opened (${who} ${JSON.stringify(s)})`)}else{
    await gameCard('DQR-D1');const seen=[];for(const t of [400,1200]){await sleep(t);seen.push(await st())}
    ok(seen.every(x=>!x.shown&&x.q.includes('DQR-D1')),`${wh} D1 jdfv view (${who}): game card waits hidden while the view is open (${JSON.stringify(seen.map(x=>[x.shown,x.q.length,x.act]))})`);
    await tapSel('.kfoc .kfoc-x');await sleep(1500);s=await st();ok(s.shown&&s.mt.includes('DQR-D1')||s.shown&&s.q[0]==='DQR-D1',`${wh} D1 ✕ → the card shows at once (${JSON.stringify(s)})`)}
   await clean();await p.evaluate(()=>{try{const x=document.querySelector('.kfoc .kfoc-x');x&&x.click()}catch(e){}delete window.__kringOff});await sleep(600)}
  /* ---------- R0 ring that only turns ---------- */
  {await reopen();let s=await st();ok(s.ring&&s.sel<0,`${wh} R0 ring open, nobody focused (${JSON.stringify(s)})`);
   await gameCard('DQR-R0');await sleep(1200);s=await st();ok(s.shown&&s.q[0]==='DQR-R0',`${wh} R0 ring that only turns = place stage: the game card shows at once (${JSON.stringify(s)})`);await clean();await sleep(400)}
  /* ---------- R1 focused ring ---------- */
  {await reopen();let s=await focus();ok(s.sel>=0&&s.pk>0,`${wh} R1 real tap on the bright figure → focused, plaques down (${JSON.stringify(s)})`);
   await sleep(2200)/* past BAL.dayq.mineLook of the focus tap */;await gameCard('DQR-R1');const seen=[];for(const t of [400,1200]){await sleep(t);seen.push(await st())}
   ok(seen.every(x=>!x.shown&&x.q.includes('DQR-R1')&&x.sel>=0),`${wh} R1 FOCUSED ring = open person view: the game card waits hidden (${JSON.stringify(seen.map(x=>[x.shown,x.q.length,x.sel,x.act]))})`);
   ok(seen[seen.length-1].pk>0,`${wh} R1 her plaques stay on screen while the card waits (pk ${seen[seen.length-1].pk})`);
   const x=await tapSel('.kring-x button,.kring-x .kit-x');await sleep(1500);s=await st();
   ok(!!x&&s.sel<0&&s.shown&&s.q[0]==='DQR-R1',`${wh} R1 ✕ (real tap) leaves the focus → the card shows at once, unchanged (${JSON.stringify(s)})`);await clean();await sleep(400)}
  /* ---------- R2 her own act inside the focused ring ---------- */
  /* r2 (RV-193 F1): «Trò chuyện» when offered (the act RV caught), 2 rounds; every 0.5 s for 8 s after «Chọn»: FAIL if a card stays hidden while the
     focused ring has NO plaques and NO speech for ≥ 5 samples (BAL.dayq.ringBack + one watch tick fit in 4) (the «big figure, no plaques» state), or a card she caused (queued after her tap) stays hidden ≥ 3 samples, or the
     round ends with the ring focused, no plaques, no speech, no card on screen */
  {await reopen();let s=await focus();if(!(s.sel>=0&&s.pk)){ok(false,`${wh} R2 focus (${JSON.stringify(s)})`)}else for(let round=1;round<=2;round++){
    if(round>1){await reopen();s=await focus()}if(!s.pk){for(let k=0;k<8&&!s.pk;k++){await sleep(500);s=await st()}}
    const pk=await p.evaluate(()=>{const B=[...document.querySelectorAll('.kpk .kpk-b')].filter(e=>e.getBoundingClientRect().width>2&&!e.disabled&&!e.classList.contains('off'));const i=Math.max(0,B.findIndex(e=>/Trò chuyện/.test(e.textContent)));const e=B[i];if(!e)return null;e.dataset.dqrPick='1';return e.textContent.trim().replace(/\s+/g,' ').slice(0,30)});
    if(!pk){ok(false,`${wh} R2.${round} no plaque to tap (${JSON.stringify(s)} place ${JSON.stringify(await p.evaluate(()=>({place:S.place,visit:!!S.visit,ppl:curPeople().length,ring:curPeople().filter(x=>kitRing.ringable(x)).length,buoi:S.buoi,used,tab})))})`);break}
    await p.evaluate(()=>{Q.forEach(m=>{m.__dqrPre=1})})/* cards already waiting before her tap: game cards (they may wait behind the focus) */;
    await tapSel('.kpk .kpk-b[data-dqr-pick="1"]');await sleep(500);await tapSel('.kpk-conf .khok');
    let hid=0,bare=0,worst=0,worstB=0,last;const seen=[];for(let k=0;k<16;k++){await sleep(500);last=await st();const say=await p.evaluate(()=>!!document.querySelector('.kring-say'));
     const hidden=last.q.length&&!last.shown,mineHid=hidden&&await p.evaluate(()=>Q.some(m=>!m.__dqrPre));hid=mineHid?hid+1:0;bare=hidden&&last.sel>=0&&!last.pk&&!say?bare+1:0;worst=Math.max(worst,hid);worstB=Math.max(worstB,bare);seen.push([hidden?1:0,last.pk,say?1:0,last.q.length])
     if(last.shown){await clean();await sleep(300)}}
    const say=await p.evaluate(()=>!!document.querySelector('.kring-say'));const stuck=last.sel>=0&&!last.pk&&!say&&!last.shown;
    ok(worst<3&&worstB<5&&!stuck,`${wh} R2.${round} her act («${pk}») in the focused ring: nothing she caused hidden, plaques always come back (hid ${worst}, bare ${worstB}, stuck ${stuck}; ${JSON.stringify(seen)}${worst>=3||stuck?' DIAG '+JSON.stringify(await p.evaluate(()=>{const R=kitRing.cur;let a='';try{a=String((dqActEl()||{}).className||'')}catch(e){a='E'}return{q0:Q[0]&&Q[0].t,act:a,mine:!!(DQ.mine&&DQ.mine===Q[0]),pre:!!(DQ.preQ&&DQ.preQ.has(Q[0])),rm:(()=>{try{return dqRingMine()}catch(e){return 'E'}})(),actOn:R&&R.actOn,age:R&&R.actT?Date.now()-R.actT:-1,dawn:(()=>{try{return dqDawn()}catch(e){return 'E'}})(),km:typeof kmBusy!=='undefined'?kmBusy:'',st:DQ.stat,enc:!!DF.encM,dfF:!!DF.F,mg:!!S.mg}})):''})`)}
   await clean();await p.evaluate(()=>{try{kitRing.close(true)}catch(e){}});await sleep(500)}
  /* ---------- R4 (r2, RV-193 F1 (a)): her plaques ALWAYS come back — focused, plaques gone (nothing on screen) → back within BAL.dayq.ringBack ---------- */
  {await reopen();let s=await focus();if(!(s.sel>=0&&s.pk)){ok(false,`${wh} R4 focus (${JSON.stringify(s)} at ${JSON.stringify(await p.evaluate(()=>{const R=kitRing.cur;if(!R)return 'no ring';const s=R.slots[KRING_MATH.front(R.rot,R.slots.length)];const r=s.getBoundingClientRect();const x=r.left+r.width/2,y=r.top+r.height*.45;const t=document.elementFromPoint(x,y);return {n:R.slots.length,rot:R.rot,r:[r.left,r.top,r.width,r.height].map(Math.round),hit:(()=>{const a=[];for(let e=t;e&&e!==document.body&&a.length<8;e=e.parentElement)a.push(e.tagName+"#"+e.id+"."+String(e.className).slice(0,25));return a.join(" < ")})(),list:R.list.length}}))})`)}else{
    const rb=await p.evaluate(()=>{const R=kitRing.cur;try{R.pk.destroy()}catch(e){}R.pk=null;return BAL.dayq.ringBack});await sleep(rb+1300);s=await st();
    ok(s.sel>=0&&s.pk>0,`${wh} R4 plaques gone with nothing on screen → back within ${rb}+ ms (${JSON.stringify(s)})`);
    /* and with a game card held behind the focus: plaques back too, the card still waits */
    await gameCard('DQR-R4');await sleep(600);await p.evaluate(()=>{const R=kitRing.cur;try{R.pk.destroy()}catch(e){}R.pk=null});await sleep(rb+1300);s=await st();
    ok(s.sel>=0&&s.pk>0&&!s.shown&&s.q.includes('DQR-R4'),`${wh} R4 a game card held behind the focus: plaques come back, the card waits (${JSON.stringify(s)})`)}
   await clean();await p.evaluate(()=>{try{kitRing.close(true)}catch(e){}});await sleep(500)}
  /* ---------- R3 the ring that is a card's face (o.modal) ---------- */
  {await clean();await p.evaluate(()=>{try{tab='act';render();spyPick()}catch(e){window.__spyErr=String(e)}});await sleep(1800);let s=await st();
   if(!s.modalRing){ok(true,`${wh} R3 n/a (no person-pick ring here: ${JSON.stringify(s)})`)}else{const f=await front();if(f)await tapXY(f.x,f.y);await sleep(1800);s=await st();
    ok(s.modalRing&&s.act==='',`${wh} R3 a card-face ring (o.modal) focused is that card, not a person view (act «${s.act}», ${JSON.stringify(s)})`)}
   await p.evaluate(()=>{try{kitRing.close(true)}catch(e){}});await clean()}
  ok(!errs.length,`${wh} 0 page errors ${JSON.stringify(errs.slice(0,3))}`);
  await ctx.close()}
 console.log(fail?`dayq-ring: FAIL ${fail}${KMUT?' (KMUT)':''}`:`dayq-ring: PASS ${rows.length}${KMUT?' (KMUT — expected FAIL!)':''}`);await b.close();process.exit(fail?1:0)})();
