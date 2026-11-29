/* DAYQ-RING (MAIN 189 RULING 28/11 15:21Z; owner 24/11 ~22:02Z «nothing starts inside an activity», jdayq gate (c) «card held while a person view is open»):
   the FOCUSED people ring (kitRing.cur.sel >= 0, KIT §104 «ONE figure view»; jkring.js wraps dfOpen so a tap on a ringable figure opens the ring, not .kfoc)
   counts as an open person view, exactly like the jdfv view (DF.F + .kfoc). Both views, real taps (touch), Fold 755x1000 + iPad 1180x820, real life at
   Ngự hoa viên with 6 real consorts (dev/test/kit-ring-boot.js):
     D1  jdfv person view (window.__kringOff = 1, dfOpen): a card the GAME posts (no tap) waits hidden; ✕ (.kfoc-x, real tap) → it shows at once.
     R0  ring that only turns (nobody focused) = the place stage: a game card shows at once (not held).
     R1  FOCUSED ring (real tap on the bright front figure): a game card waits hidden (0.4 s, 1.6 s), her plaques stay on screen;
         ✕ (.kring-x, real tap) → focus left → the card shows at once (≤ 1.5 s), unchanged (same object, same title).
     R2  FOCUSED ring + HER act (real tap on a plaque): no card she caused is left hidden (her own dialog / result paints over the ring) — DIALOG-ORDER kept.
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
  const tapXY=async(x,y)=>{await p.touchscreen.tap(x,y)};
  const tapSel=async sel=>{const r=await p.evaluate(sel=>{const e=[...document.querySelectorAll(sel)].find(e=>{const r=e.getBoundingClientRect();return r.width>2&&r.height>2&&getComputedStyle(e).visibility!=='hidden'});if(!e)return null;const r=e.getBoundingClientRect();const x=r.left+r.width/2,y=r.top+r.height/2;const t=document.elementFromPoint(x,y);return{x,y,top:!!t&&(t===e||e.contains(t))}},sel);if(!r)return null;await tapXY(r.x,r.y);return r};
  const st=()=>p.evaluate(()=>{const M=document.getElementById('modal');const hid=Object.getOwnPropertyDescriptor(HTMLElement.prototype,'hidden').get.call(M);const R=kitRing.cur;
   return{q:Q.map(m=>m.t),shown:!hid&&!M.classList.contains('kring-held'),mt:!hid?((M.querySelector('h2,.kit-title')||{}).textContent||'').trim().slice(0,40):'',ring:!!R,sel:R?R.sel:-9,modalRing:!!(R&&R.o&&R.o.modal),
    pk:[...document.querySelectorAll('.kpk .kpk-b')].filter(e=>e.getBoundingClientRect().width>2).length,foc:[...document.querySelectorAll('.kfoc')].filter(e=>!e.hidden&&e.getBoundingClientRect().width>2).length,df:!!(window.DF&&DF.F),act:(()=>{try{const a=dqActEl();return a?(a.id||a.className||a.tagName).toString().slice(0,30):''}catch(e){return 'ERR'}})()}});
  const clean=()=>p.evaluate(()=>{for(let k=0;k<12&&Q.length;k++){const m=Q[0];try{if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(o=>!o.off)));else closeModal()}catch(e){Q.shift()}}Q.length=0;const M=document.getElementById('modal');M.hidden=true;document.querySelectorAll('.kmov').forEach(e=>e.remove());try{KMQ.length=0;kmBusy=false}catch(e){}});
  /* a card the GAME posts by itself (timer context, no tap) */
  const gameCard=t=>p.evaluate(t=>{setTimeout(()=>{Q.push({t,must:1,h:'<p>Có tin từ Nội vụ phủ.</p>',opts:[{n:'Đã rõ',fx:{},x:'',go:()=>{}}]});showModal()},0);return 1},t);
  const front=()=>p.evaluate(()=>{const R=kitRing.cur;if(!R)return null;const s=R.slots[KRING_MATH.front(R.rot,R.slots.length)];const r=s.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height*.45}});
  const reopen=async()=>{await p.evaluate(()=>{try{kitRing.close(true)}catch(e){}});await clean();await sleep(400);
   await p.evaluate(()=>{const P=curPeople();const i=P.findIndex(x=>kitRing.ringable(x));kitRing.open({mode:'person',people:P})});await p.waitForFunction(()=>kitRing.cur&&kitRing.cur.slots.length,null,{timeout:30000});await sleep(1200)};
  const focus=async()=>{for(let k=0;k<3;k++){const f=await front();if(f)await tapXY(f.x,f.y);await sleep(1800);const s=await st();if(s.sel>=0&&s.pk)return s}return st()};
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
  {await reopen();let s=await focus();if(!(s.sel>=0&&s.pk)){ok(false,`${wh} R2 focus (${JSON.stringify(s)})`)}else{
    const n0=await p.evaluate(()=>Q.length);const pk=await p.evaluate(()=>[...document.querySelectorAll('.kpk .kpk-b')].filter(e=>e.getBoundingClientRect().width>2).map(e=>e.textContent.trim().replace(/\s+/g,' ').slice(0,30)));
    await tapSel('.kpk .kpk-b');await sleep(500);/* a confirm step of the plaque (kitPick «thẻ gỗ»: second tap / «Được») */await tapSel('.kpk-conf .khok');
    let hiddenMine=0,last;for(let k=0;k<6;k++){await sleep(500);last=await st();if(last.q.length&&!last.shown)hiddenMine++;else hiddenMine=0}
    ok(hiddenMine<3,`${wh} R2 her act («${pk[0]}») inside the focused ring: nothing she caused is left hidden (${JSON.stringify(last)})`)}
   await clean();await p.evaluate(()=>{try{kitRing.close(true)}catch(e){}});await sleep(500)}
  /* ---------- R3 the ring that is a card's face (o.modal) ---------- */
  {await clean();await p.evaluate(()=>{try{tab='act';render();spyPick()}catch(e){window.__spyErr=String(e)}});await sleep(1800);let s=await st();
   if(!s.modalRing){ok(true,`${wh} R3 n/a (no person-pick ring here: ${JSON.stringify(s)})`)}else{const f=await front();if(f)await tapXY(f.x,f.y);await sleep(1800);s=await st();
    ok(s.modalRing&&s.act==='',`${wh} R3 a card-face ring (o.modal) focused is that card, not a person view (act «${s.act}», ${JSON.stringify(s)})`)}
   await p.evaluate(()=>{try{kitRing.close(true)}catch(e){}});await clean()}
  ok(!errs.length,`${wh} 0 page errors ${JSON.stringify(errs.slice(0,3))}`);
  await ctx.close()}
 console.log(fail?`dayq-ring: FAIL ${fail}${KMUT?' (KMUT)':''}`:`dayq-ring: PASS ${rows.length}${KMUT?' (KMUT — expected FAIL!)':''}`);await b.close();process.exit(fail?1:0)})();
