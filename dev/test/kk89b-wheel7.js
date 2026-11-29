/* KK89b WHEEL ≤ 7 (owner OD 29/11 ~20:12Z «Theo cái ý của bạn đi, cứ 7 món người gì đó thì ok»; KK89 audit dev/handover/reports/kk89-wheel-audit.md):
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
  await boot(p,{url:URL});await w(800);
  chk(tag,'BAL.kring.maxWheel = 7 (one number)',await p.evaluate(()=>BAL.kring.maxWheel===7&&typeof kitWheelFits==='function'&&kitWheelFits(7)&&!kitWheelFits(8)&&!kitWheelFits(0)));
  let r=await ringInfo();chk(tag,'P1 crowd ≤ 7 → vòng người',!!r&&r.mode==='person'&&r.n<=7&&r.tabsShown,r);await shot('P1-person');
  /* a crowd of 12: 6 more real consorts stand here */
  const n12=await p.evaluate(()=>{kitRing.close(true);const V=S.visit;const have=new Set(V.people.map(x=>x.ref).filter(Boolean));
   const kh=j95kh(),RP=(S.roster=S.roster||{}).P=S.roster.P||{};/* their day-plan rows put them in the garden too (the place re-reads its people from S.roster), two by two */let lead=null;
   liveRivals(true).filter(v=>v.alive&&!v.out&&!have.has(v)).slice(0,12).forEach((v,j)=>{RP['v'+v.id]=RP['v'+v.id]||[];RP['v'+v.id][kh]=['vuon',j%2?'visit':'stroll',j%2&&lead?'v'+lead.id:null,j%2?'chuyện trò bên cầu':'ngắm hoa bên hồ'];if(!(j%2))lead=v;
    V.people.push(rp(v));S.met=S.met||{};S.met[v.id]=S.met[v.id]||0});
   return V.people.filter(x=>kitRing.ringable(x)).length});
  await w(600);
  const plan=await p.evaluate(()=>kitRing.plan(S.visit.people));
  chk(tag,'crowd of > 7 people seeded',n12>7,n12);chk(tag,'plan(> 7) = vòng nhóm',plan==='group',plan);
  await p.evaluate(()=>kitRing.open({mode:'person'}));await w(2500);
  r=await ringInfo();chk(tag,'P2 crowd > 7 → vòng nhóm (group mode, «Từng người» hidden, each slot ≤ 7, everyone on it)',!!r&&r.mode==='group'&&!r.tabsShown&&r.maxSlot<=7&&r.n===n12,r);await shot('P2-group');
  /* the «Từng người» switch is refused too */
  await p.evaluate(()=>kitRing.setMode('person'));await w(600);r=await ringInfo();chk(tag,'P2 setMode(person) refused',!!r&&r.mode==='group',r&&r.mode);
  /* P3: a stage figure tap in that crowd (real tap on a #tokens figure) → vòng nhóm */
  await p.evaluate(()=>kitRing.close(true));await w(900);
  const tk=await p.evaluate(()=>{const P=curPeople();const t=[...document.querySelectorAll('#tokens .tok[data-p]')].find(t=>{const p=P[+t.dataset.p];return p&&kitRing.ringable(p)&&t.getBoundingClientRect().width>0});if(!t)return null;const r=t.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height*.4,+t.dataset.p]});
  if(tk){await tapXY(tk[0],tk[1]);await w(2500);r=await ringInfo();chk(tag,'P3 stage figure tap in a crowd > 7 → vòng nhóm',!!r&&r.mode==='group',r)}
  else{const ok=await p.evaluate(()=>{const P=curPeople();const i=P.findIndex(x=>kitRing.ringable(x));return kitRing.stageRing(i)});await w(2500);r=await ringInfo();chk(tag,'P3 stage ring (no figure drawn: called) in a crowd > 7 → vòng nhóm',ok&&!!r&&r.mode==='group',r)}
  await shot('P3-stage');
  /* P4: a person-picker frame — 9 people → its own face-card list; 4 people → the ring */
  const picker=async n=>{await reset();await p.evaluate(n=>{const L=liveRivals(true).filter(v=>v.alive);window.__kkOut=L.map(v=>[v,v.out]);L.forEach((v,j)=>{if(j>=n)v.out=true});
    try{tab='act';render();Q.length=0;spyPick()}catch(e){window.__spyErr=String(e)}},n);await w(1800);
   const r=await p.evaluate(()=>{const M=document.getElementById('modal');const P=kitRing.modalPeople&&kitRing.modalPeople();const o={faces:P?P.list.length:0,ring:!!kitRing.cur&&!!kitRing.cur.o.modal,ringN:kitRing.cur?kitRing.cur.list.length:0,listShown:!M.hidden&&!M.classList.contains('kring-held'),err:window.__spyErr||''};
    (window.__kkOut||[]).forEach(([v,o])=>{v.out=o});return o});return r};
  let pk=await picker(99);
  if(pk.faces>7){chk(tag,'P4 spy picker of > 7 people → its face-card list, no ring',!pk.ring&&pk.listShown,pk);await shot('P4-list')}else console.log(tag,'P4 (spy picker has ≤ 7 people here)',JSON.stringify(pk));
  pk=await picker(4);chk(tag,'P4 spy picker of ≤ 7 people → the ring',pk.ring&&pk.ringN<=7,pk);await shot('P4-ring');
  /* ---- items ---- */
  await reset();
  await p.evaluate(()=>{S.rank=Math.max(S.rank,2);S.bac=900;S.used=0;used=0;const v=liveRivals(true).find(v=>v.alive&&!v.out&&v!==S);window.__qv=v.id;S.met=S.met||{};S.met[v.id]=1;
   for(const k of ["tramngoc","vongngoc","sonphan","boodieu","tramphuong","vongvang","ngocboi","tuithom","guong","quatcong"])if(IT[k])S.inv.push({k,from:"me"});
   for(const k of Object.keys(IT).filter(k=>IT[k].kd==="Vải vóc"||IT[k].kd==="Hương liệu").slice(0,6))S.inv.push({k,from:"me"});
   try{const K=DHKEYS();S.dh=S.dh||{};K.slice(0,4).forEach(k=>{S.dh[k]=S.dh[k]||{};S.dh[k].i=0})}catch(e){}try{KMS=S;KMSNAP=kmSnap()}catch(e){}render()});
  const gift=async()=>{await reset();await p.evaluate(()=>{kitRingItem.lastN=null;pushDil(mkP("giftpick",{v:window.__qv}),"Tặng quà");showModal();render()});await w(1800);
   return p.evaluate(()=>{const C=kitRingItem.cur;const M=document.getElementById('modal');return{n:kitRingItem.lastN,ring:!!(C&&document.querySelector('.kri .kri-t')),tiles:C?C.items.length:0,locked:C?C.items.filter(x=>x.lock).length:0,
    grid:!M.hidden&&!M.classList.contains('kri-hide')&&!!M.querySelector('.kipw, .opts .opt')}})};
  let g=await gift();chk(tag,'I1 gift: > 7 giftable → no ring, the kip grid',g.n>7&&!g.ring&&g.grid,g);await shot('I1-gift-grid');
  /* keep only 4 giftable pieces: the rest of her chest goes into a store this test puts back afterwards */
  await p.evaluate(()=>{window.__kkInv=S.inv.slice();const keep=[];let n=0;S.inv=S.inv.filter(e=>{if(!e||e.w||e.h||!IT[e.k])return true;if(n<4){n++;return true}return false});render()});
  g=await gift();chk(tag,'I2 gift: ≤ 7 giftable → the ring of ONLY giftable pieces',g.n>=1&&g.n<=7&&g.ring&&g.tiles===g.n&&g.locked===0,g);await shot('I2-gift-ring');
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
