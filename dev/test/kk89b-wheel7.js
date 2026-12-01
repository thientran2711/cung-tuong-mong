/* KK89b WHEEL CAP (owner OD 29/11 ~20:12Z «Theo cái ý của bạn đi, cứ 7 món người gì đó thì ok» + CANON OVERWRITE ~20:13Z: cap per device, Fold 7 · iPad 12; KK89 audit dev/handover/reports/kk89-wheel-audit.md):
   a ring only for a FILTERED set of 1…BAL.kring.maxWheel choices; more = the old grid / list; a crowded place > maxWheel people = vòng nhóm.
   Checks (Fold 755x1000 + iPad 1180x820, real taps where the place has a tap):
   P1 crowd of ≤ 7 → vòng người (person mode, «Từng người · Từng nhóm» tabs);  P2 crowd of > 7 → vòng nhóm (group mode, «Từng người» hidden, every slot ≤ 7, all people on it);
   P3 a stage figure tap in that crowd → vòng nhóm at her group;  P4 a person-picker frame with > 7 people → its face-card list, no ring; ≤ 7 → the ring;
   I1 gift picker: > 7 giftable → no ring, the kip grid;  I2 gift picker ≤ 7 giftable → the ring lists ONLY giftable pieces (no lock);
   I3 Nội vụ phủ (Mua + Bán) → the kit shop list, no ring;  I4 toilette chest tile tap → no ring (inline strip);  I5 Danh hiệu «Đeo «…»» → no ring (title's own panel).
   usage: node dev/test/kk89b-wheel7.js <url> <outdir> [WxH,WxH]   Exit 1 on any failed check. */
const boot=require('./kit-ring-boot');const {chromium}=require('playwright');const fs=require('fs');
const [,,URL,DIR,SIZES]=process.argv;fs.mkdirSync(DIR,{recursive:true});
const VPS=(SIZES||'755x1000,1180x820').split(',').map(s=>s.split('x').map(Number));
const FAIL=[];const chk=(tag,n,ok,d)=>{console.log(`${tag} ${ok?'ok  ':'FAIL'} ${n}${d!==undefined?' '+JSON.stringify(d):''}`);if(!ok)FAIL.push(tag+' '+n)};
(async()=>{const b=await chromium.launch();
 for(const [W,H] of VPS){const tag=`${W}x${H}`;const errs=[];
  const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,serviceWorkers:'block'});
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.setDefaultTimeout(120000);
  const w=ms=>p.waitForTimeout(ms);
  const shot=n=>p.screenshot({path:`${DIR}/${tag}-${n}.jpg`,type:'jpeg',quality:60});
  const tapXY=(x,y)=>p.mouse.click(x,y);
  const at=s=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]},s);
  const tapIn=async s=>{const c=await at(s);if(!c)return false;await tapXY(c[0],c[1]);return true};
  const ringInfo=()=>p.evaluate(()=>{const R=kitRing.cur;if(!R)return null;const tb=R.tabs;return{mode:R.mode,n:R.list.length,slots:R.slots.length,maxSlot:Math.max(0,...R.slots.map(s=>s.__g.members.length)),
   tabsShown:!!tb&&getComputedStyle(tb).display!=='none',max:BAL.kring.maxWheel}});
  const iring=()=>p.evaluate(()=>!!(kitRingItem.cur&&document.querySelector('.kri .kri-t')));
  const reset=async()=>{await p.evaluate(()=>{try{kitRing.close(true)}catch(e){}try{kitRingItem.close(true)}catch(e){}Q.length=0;try{S.evc=null;EVCW.length=0}catch(e){}const m=document.getElementById('modal');m.hidden=true;m.classList.remove('kri-hide','kring-held');
   const k=document.getElementById('kg82');if(k){k.hidden=true;k.classList.remove('kri-hide')}document.querySelectorAll('#kdaytc,#klife,#kmrew,.kroul,#kroulw').forEach(e=>e.remove());const t=document.getElementById('rtoast');if(t)t.classList.remove('on');render()});await w(700)};
  /* ---- people: the RING-BUILD boot = Ngự hoa viên with 6 consorts in 3 real groups → the crowd ring opens by itself ---- */
  await boot(p,{url:URL,hold:1});/* HARNESS hold: the boot crowd stays the fixture's 6 (+ the stage people) while P1 counts it */await w(800);
  /* owner CANON OVERWRITE 29/11 ~20:13Z: the cap depends on the device — Fold / portrait (kv1) 7, iPad landscape (kv2) 12 */
  const cap=await p.evaluate(()=>({kv:document.documentElement.classList.contains('kv2')?'kv2':'kv1',max:kitWheelMax(),T:BAL.kring.maxWheel,min:BAL.kring.minWheel}));
  const want=cap.kv==='kv2'?12:7;
  chk(tag,`BAL.kring.maxWheel = {kv1:7, kv2:12} → this device ${cap.kv} cap ${want}`,cap.T&&cap.T.kv1===7&&cap.T.kv2===12&&cap.max===want&&await p.evaluate(m=>kitWheelFits(m)&&!kitWheelFits(m+1)&&!kitWheelFits(0),want),cap);
  /* FIXTURE (keeper B-KIT-ROWS-15 01/12 ~23:16Z): P1 needs a crowd ≤ the device cap. The boot place now holds more people of rank than the Fold cap on LIVE (8 > 7 at Thái y viện),
     so the people of rank over the cap leave by their day-plan rows (S.roster → home) and she walks in again (the game's own goTo); the premise is ASSERTED, a broken premise = FAIL */
  const pre=await p.evaluate(want=>{try{kitRing.close(true)}catch(e){}const k=S.place,kh=j95kh(),RP=(S.roster=S.roster||{}).P=S.roster.P||{};
   const rk=S.visit.people.filter(x=>kitRing.ringable(x));rk.slice(Math.max(0,want-2)).forEach(x=>{const v=x.ref;if(v&&v.id!=null&&RP['v'+v.id]&&RP['v'+v.id][kh])RP['v'+v.id][kh]=['home','stay',null,'']});
   window.__walkFree=1;used=0;Q.length=0;S.place='home';S.visit={k:'home',people:homePeople(),talked:false,tk:{}};window.__accStay=1;goTo(k);delete window.__accStay;Q.length=0;
   const m=document.getElementById('modal');if(m)m.hidden=true;return {place:k,before:rk.length,after:S.visit.people.filter(x=>kitRing.ringable(x)).length}},want);
  await p.waitForFunction(()=>kitRing.cur&&kitRing.cur.slots.length,null,{timeout:20000}).catch(()=>{});await w(900);
  chk(tag,`P1 premise: crowd of people of rank ≤ cap ${want} at the boot place`,pre.after>=2&&pre.after<=want,pre);
  let r=await ringInfo();chk(tag,'P1 crowd ≤ cap → vòng người',!!r&&r.mode==='person'&&r.n<=want&&r.tabsShown,r);await shot('P1-person');
  /* a crowd bigger than the iPad cap: a palace intake of 10 new consorts (the game's own newRival + drawFace, as j27 does), all in the garden, in threes */
  /* HARNESS (HC-RING r3, 30/11): the NPC day world keeps living — a queued agent job (jagent agLater «sync» → agSyncNow → j95sync → j95stage) re-reads the
     place's people from S.roster a tick after the seed and dropped the intake (iPad 3/6 FAIL on act-card3 2d41e801 WITHOUT jhcring = a harness race, not a game bug).
     The fixture holds the agent world still (window.__agOff = jagent's own measuring switch), flushes the queued jobs, then places the intake (twice: before and after the flush). */
  const n12=await p.evaluate(()=>{kitRing.close(true);window.__agOff=1;const flush=()=>{try{for(let k=0;k<4&&typeof AGL!=='undefined'&&AGL.L&&AGL.L.length;k++)agLaterRun()}catch(e){}};flush();
   for(let i=0;i<10;i++){const v=newRival(0);try{Object.assign(v,drawFace())}catch(e){}rivals.push(v)}try{palFix()}catch(e){}
   const place=()=>{const V=S.visit;const have=new Set(V.people.map(x=>x.ref).filter(Boolean));
   const kh=j95kh(),RP=(S.roster=S.roster||{}).P=S.roster.P||{};/* their day-plan rows put them in the garden too (the place re-reads its people from S.roster), two by two */let lead=null;
   liveRivals(true).filter(v=>v.alive&&!v.out&&!have.has(v)&&v!==S).slice(0,12).forEach((v,j)=>{const l=j%3;RP['v'+v.id]=RP['v'+v.id]||[];RP['v'+v.id][kh]=[S.place/* the boot place (was 'vuon' when the boot stood in the garden; NHV-FIX moved it) */,l?'visit':'stroll',l&&lead?'v'+lead.id:null,l?'chuyện trò bên cầu':'ngắm hoa bên hồ'];if(!l)lead=v;
    V.people.push(rp(v));S.met=S.met||{};S.met[v.id]=S.met[v.id]||0});
   /* everyone of rank here stands in groups of four (lead + three by her), so the groups fit the Fold cap too (> 7 groups = no ring, by the rule) */
   const all=V.people.filter(x=>kitRing.ringable(x)&&x.ref&&x.ref.id!=null);let ld=null;all.forEach((x,j)=>{const id='v'+x.ref.id;RP[id]=RP[id]||[];const l=j%4;RP[id][kh]=[S.place,l?'visit':'stroll',l&&ld?'v'+ld.ref.id:null,l?'chuyện trò bên cầu':'ngắm hoa bên hồ'];if(!l)ld=x})};
   place();flush();place();return S.visit.people.filter(x=>kitRing.ringable(x)).length});
  await w(600);
  const plan=await p.evaluate(()=>kitRing.plan(S.visit.people));
  chk(tag,`crowd of > ${want} people seeded`,n12>want,n12);chk(tag,'plan(> cap) = vòng nhóm',plan==='group',plan);
  await p.evaluate(()=>kitRing.open({mode:'person'}));await w(2500);
  r=await ringInfo();chk(tag,'P2 crowd > cap → vòng nhóm (group mode, «Từng người» hidden, each slot ≤ cap, groups ≤ cap, everyone on it)',!!r&&r.mode==='group'&&!r.tabsShown&&r.maxSlot<=want&&r.slots<=want&&r.n===n12,r);await shot('P2-group');
  /* act-card3 (RV-208 FAIL 3): every group slot, turned to the front, keeps its figures' name plates inside the layer (Fold slot of 7 ran off both edges) */
  {const out=[];const ns=(await ringInfo()).slots;for(let k=0;k<ns;k++){await p.evaluate(k=>kitRing.turnTo(k),k);await w(900);
    out.push(await p.evaluate(()=>{const R=kitRing.cur;const s=R.slots[kitRing.front()];if(!s)return null;const W=R.L.getBoundingClientRect();const T=[...s.querySelectorAll(':scope>.kring-tg')].map(e=>e.getBoundingClientRect());
     return {m:s.__g.members.length,off:T.filter(r=>r.left<W.left-1||r.right>W.right+1).length}}))}
   chk(tag,'P2b every group slot in front: its name plates inside the layer (no plate off an edge)',out.every(x=>x&&x.off===0),out)}
  /* the «Từng người» switch is refused too */
  await p.evaluate(()=>kitRing.setMode('person'));await w(600);r=await ringInfo();chk(tag,'P2 setMode(person) refused',!!r&&r.mode==='group',r&&r.mode);
  /* P3: a stage figure tap in that crowd (real tap on a #tokens figure) → vòng nhóm */
  await p.evaluate(()=>kitRing.close(true));await w(900);
  const tk=await p.evaluate(()=>{const P=curPeople();const t=[...document.querySelectorAll('#tokens .tok[data-p]')].find(t=>{const p=P[+t.dataset.p];return p&&kitRing.ringable(p)&&t.getBoundingClientRect().width>0});if(!t)return null;const r=t.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height*.4,+t.dataset.p]});
  if(tk){await tapXY(tk[0],tk[1]);await w(2500);r=await ringInfo();chk(tag,'P3 stage figure tap in a crowd > cap → vòng nhóm',!!r&&r.mode==='group',r)}
  else{const ok=await p.evaluate(()=>{const P=curPeople();const i=P.findIndex(x=>kitRing.ringable(x));return kitRing.stageRing(i)});await w(2500);r=await ringInfo();chk(tag,'P3 stage ring (no figure drawn: called) in a crowd > 7 → vòng nhóm',ok&&!!r&&r.mode==='group',r)}
  await shot('P3-stage');
  await p.evaluate(()=>{delete window.__agOff});/* the agent world lives again (HARNESS hold above ends with the crowd checks) */
  /* P5 (RING-ALL, owner OD 01/12 ~20:55Z, CANON OVERWRITE of the audit row 11 «1–2 people → no ring»; BAL.kring.minWheel 1): a stage tap where only 2 people of rank stand → the ring (vòng người) */
  const p5=await p.evaluate(()=>{kitRing.close(true);const V=S.visit,keep=V.people;const two=keep.filter(x=>kitRing.ringable(x)).slice(0,2);V.people=two;let ok=null;
   try{ok=kitRing.stageRing(0)}finally{V.people=keep}return{min:BAL.kring.minWheel,n:two.length,ring:ok}});
  chk(tag,'P5 stage tap with 2 people (minWheel 1) → the ring',p5.min===1&&p5.n===2&&p5.ring===true,p5);await w(600);try{await p.evaluate(()=>kitRing.close(true))}catch(e){}
  /* P4: a person-picker frame — 9 people → its own face-card list; 4 people → the ring */
  const picker=async n=>{await reset();await p.evaluate(n=>{const L=liveRivals(true).filter(v=>v.alive);window.__kkOut=L.map(v=>[v,v.out]);L.forEach((v,j)=>{if(j>=n)v.out=true});
    try{tab='act';render();Q.length=0;spyPick()}catch(e){window.__spyErr=String(e)}},n);await w(1800);
   const r=await p.evaluate(()=>{const M=document.getElementById('modal');const P=kitRing.modalPeople&&kitRing.modalPeople();const o={faces:P?P.list.length:0,ring:!!kitRing.cur&&!!kitRing.cur.o.modal,ringN:kitRing.cur?kitRing.cur.list.length:0,listShown:!M.hidden&&!M.classList.contains('kring-held'),err:window.__spyErr||''};
    (window.__kkOut||[]).forEach(([v,o])=>{v.out=o});return o});return r};
  let pk=await picker(99);
  if(pk.faces>7){chk(tag,'P4 spy picker of > cap people → its face-card list, no ring',pk.faces>want&&!pk.ring&&pk.listShown,pk);await shot('P4-list')}else console.log(tag,'P4 (spy picker has ≤ 7 people here)',JSON.stringify(pk));
  pk=await picker(4);chk(tag,'P4 spy picker of ≤ cap people → the ring',pk.ring&&pk.ringN<=want,pk);await shot('P4-ring');
  /* ---- items ---- */
  await reset();
  await p.evaluate(()=>{S.rank=Math.max(S.rank,2);S.bac=900;S.used=0;used=0;const v=liveRivals(true).find(v=>v.alive&&!v.out&&v!==S);window.__qv=v.id;S.met=S.met||{};S.met[v.id]=1;
   for(const k of ["tramngoc","vongngoc","sonphan","boodieu","tramphuong","vongvang","ngocboi","tuithom","guong","quatcong"])if(IT[k])S.inv.push({k,from:"me"});
   for(const k of Object.keys(IT).filter(k=>IT[k].kd==="Vải vóc"||IT[k].kd==="Hương liệu").slice(0,6))S.inv.push({k,from:"me"});
   try{const K=DHKEYS();S.dh=S.dh||{};K.slice(0,4).forEach(k=>{S.dh[k]=S.dh[k]||{};S.dh[k].i=0})}catch(e){}try{KMS=S;KMSNAP=kmSnap()}catch(e){}render()});
  const gift=async()=>{await reset();await p.evaluate(()=>{kitRingItem.lastN=null;pushDil(mkP("giftpick",{v:window.__qv}),"Tặng quà");showModal();render()});await w(1800);
   return p.evaluate(()=>{const C=kitRingItem.cur;const M=document.getElementById('modal');return{n:kitRingItem.lastN,ring:!!(C&&document.querySelector('.kri .kri-t')),tiles:C?C.items.length:0,locked:C?C.items.filter(x=>x.lock).length:0,
    grid:!M.hidden&&!M.classList.contains('kri-hide')&&!!M.querySelector('.kipw, .opts .opt')}})};
  let g=await gift();chk(tag,'I1 gift: > cap giftable → no ring, the kip grid',g.n>want&&!g.ring&&g.grid,g);await shot('I1-gift-grid');
  /* keep only 4 giftable pieces: the rest of her chest goes into a store this test puts back afterwards */
  await p.evaluate(()=>{window.__kkInv=S.inv.slice();const keep=[];let n=0;S.inv=S.inv.filter(e=>{if(!e||e.w||e.h||!IT[e.k])return true;if(n<4){n++;return true}return false});render()});
  g=await gift();chk(tag,'I2 gift: ≤ cap giftable → the ring of ONLY giftable pieces',g.n>=1&&g.n<=want&&g.ring&&g.tiles===g.n&&g.locked===0,g);await shot('I2-gift-ring');
  await p.evaluate(()=>{S.inv=window.__kkInv;render()});
  await reset();await p.evaluate(()=>{kitShopNvp();render()});await w(1500);
  const sh=await p.evaluate(()=>{const M=document.getElementById('modal');return{ring:!!kitRingItem.cur,shop:!M.hidden&&!!M.querySelector('.kshop, .kinvg, [data-kshk], .opts')}});
  chk(tag,'I3 Nội vụ phủ (Mua + Bán) → kit shop list, no ring',!sh.ring&&sh.shop,sh);await shot('I3-shop');
  await reset();await p.evaluate(()=>{toilOpen()});await w(1500);
  if(!await p.evaluate(()=>!!document.querySelector('#kg82 [data-kinvkey="toil"][data-kinvi]')))await p.evaluate(()=>{try{toilDressUI()}catch(e){}});await w(1000);
  const tt=await tapIn('#kg82 [data-kinvkey="toil"][data-kinvi]');await w(1200);
  chk(tag,'I4 toilette chest tile tap → no ring',tt&&!(await iring()),{tapped:tt});await shot('I4-toil');
  await reset();await p.evaluate(()=>{dhPanel()});await w(1200);
  const dh=await p.evaluate(()=>{const b=[...document.querySelectorAll('#modal .opt[data-m]')].find(b=>/^(Đeo|Đổi phần thưởng) «/.test((Q[0]&&Q[0].opts[+b.dataset.m]||{}).n||''));if(!b)return null;b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]});
  if(dh){await tapXY(dh[0],dh[1]);await w(1200);chk(tag,'I5 Danh hiệu «Đeo «…»» → no ring',!(await iring()))}else{const g=await p.evaluate(()=>typeof kriDhOpen==='undefined'&&typeof kriToilOpen==='undefined');chk(tag,'I5 (no title to wear drawn) titles / toilette ring adapters gone',g)}
  await shot('I5-titles');
  chk(tag,'0 page errors',!errs.length,errs.slice(0,3));await ctx.close()}
 await b.close();console.log(FAIL.length?`FAIL ${FAIL.length}: ${FAIL.join(' | ')}`:'PASS');process.exit(FAIL.length?1:0)})();
