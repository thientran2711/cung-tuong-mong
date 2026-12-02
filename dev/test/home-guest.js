/* E2-HOME-GUEST robot (owner OD 30/11 ~18:30Z, MAIN 217 ruling (1)–(4)): on Fold 755x1000 + iPad 1180x820
   1 a consort the day record puts in her palace is ANNOUNCED (card «Có khách tới thăm», arrival line, Nhẹ · Vừa · Nặng) and is NOT on the stage before she answers
   2 Nhẹ «Cáo bệnh, không tiếp» → gone (record + stage), no second card
   3 Vừa «Mời trà, tiếp chuyện» → on the stage + chip «Đang có khách», then gone at the next khắc (or one more khắc with a stated reason on the chip)
   4 a secret act with the guest in the room → the act line names her + odds word before; after: she holds a real piece (evA) and the log names it
   5 she is away → the visitor goes back, no card
   r2 (RV-E2-28 FAIL 1–5):
   6 TEA: with tea in her chest Vừa = «Mời trà, tiếp chuyện», Tốn names the tea, the tap takes exactly 1 tea out of her chest and the result names it;
     no tea → the same button is «Vừa · Tiếp chuyện» (no cost)
   7 the before-tap warning is read from the RENDERED act card (doorOpen on the guest → the modal's buttons), not from a function
   8 MUST-VISIT: the Hoàng hậu's card has no «Cáo bệnh» (Vừa · Nặng only) and says why
   9 SERVANTS (law 11): a visitor's retinue leaves with her when she is at the door / turned away, stays (counted on the chip) when she is received;
     another palace's servant on her own errand is announced (log line) and named on the chip
  10 the result prints the thiện cảm really applied (aff after − before)
  11 law 1: a consort who receives HER at her palace pours 1 tea from her OWN chest (used up, named)
   r4 (RV-E2-42): 14 reads the RENDERED face of the 2nd guest's card (A: 1 Quân Sơn + 1 Long Tĩnh → card 2 names Long Tĩnh and spends it;
     B: 1 Long Tĩnh → card 2 is «Vừa · Tiếp chuyện» and spends nothing); 18 e68 events j95b binds into her palace (gossipTea, clanFather,
     autumnMoon, lotusSeason) = ONE card, answered on the rendered button → received, no «Có khách tới thăm»; 17 the natural run injects own
     cards (e68 home binds + j24 / jagent visit cards) so its own-card half is never empty, and counts doubles over EVERY card of the same
     person in the same buổi (hg card + her portrait visit cards + the cards j95b bound her with, read from J95B.bind, not from hgCardOf)
   usage: node dev/test/home-guest.js [dev/index.html] [shotDir]   exit 1 on FAIL */
const {chromium}=require('playwright');const path=require('path');const [,,U0,SHOT]=process.argv;
const URL='file://'+path.resolve(U0||'dev/index.html');
(async()=>{const b=await chromium.launch();let bad=0;
 for(const [W,H,dev] of [[755,1000,'fold'],[1180,820,'ipad']]){
  const p=await b.newPage({viewport:{width:W,height:H}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
  /* r4 (RV-E2-42 R b): with a SHOT dir the pictures load (CDN) so the shots show the real card; without, they are skipped for speed */
  if(!SHOT)await p.route(/\.(webp|png|jpg|mp3|ogg|mp4|webm)$/,r=>r.abort());else await p.route(/\.(mp3|ogg|mp4|webm)$/,r=>r.abort());await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);
  await p.evaluate(()=>{window.__bot=1;localStorage.clear();document.getElementById('title').hidden=true;window.__nlInner=1;for(let k=0;k<400;k++){start();if(!isSrv()&&!S.out)break}});
  for(let i=0;i<30;i++){const gone=await p.evaluate(()=>{const r=document.getElementById('kmrew');if(r)r.remove();const bt=[...document.querySelectorAll('button')].find(x=>/Vào cung ngay/.test(x.textContent||'')&&x.offsetParent);if(bt)bt.click();return !/Sửa soạn nhập cung/.test(document.body.innerText)});if(gone)break;await p.waitForTimeout(300)}
  const prep=async()=>p.evaluate(()=>{Q.length=0;S.hg=null;try{closeModal()}catch(e){}S.place="home";used=0;try{j95sync()}catch(e){}Q.length=0;try{closeModal()}catch(e){}S.hg=null/* r5: the robot's own Q wipe is not a game road: a fresh buổi state after it (a wiped card = a visit over, by the one-card rule) */});
  /* bring visitor #n to her palace the way the record does (all 4 khắc, «visit») */
  const bring=async(n,act)=>p.evaluate(([n,act])=>{const L=liveRivals(true).filter(v=>v!==S&&!sameHouse(S,v)&&!v.queen&&v.alive&&!v.out);const v=L[n%L.length];
   const R=S.roster;for(let i=0;i<4;i++)R.P["v"+v.id][i]=["home",act||"visit","me","sang thăm cung ngươi"];j95sync();return v.id},[n,act||null]);
  /* the REAL tap: the card for `who` (visitor id, or any when null) is brought to the front and drawn, then the rendered button whose text matches is clicked */
  /* r4: a card may open behind a dialogue scene (jdlgs dlgsPlay, with pictures on): the scene is played out first, like a player watching it */
  const tap=async(who,re)=>{let r=await tap0(who,re);for(let n=0;n<20&&r==='hidden';n++){await p.evaluate(()=>{try{if(window.DLGS&&DLGS.playing&&kitScene.cur)kitScene.cur.L.remove()}catch(e){}});await p.waitForTimeout(300);r=await tap0(who,re)}return r};
  const tap0=async(who,re)=>{const i=await p.evaluate(([who,src])=>{const R=new RegExp(src);if(who!=null){const qi=Q.findIndex(m=>m&&(m.__hg===who||(m.who&&Array.isArray(m.who.w)&&m.who.w[1]===who)));if(qi>0)Q.unshift(Q.splice(qi,1)[0])}
    showModal();const M=document.getElementById('modal');if(M.hidden)return 'hidden';const B=[...M.querySelectorAll('.opt[data-m]')].filter(b=>b.offsetParent&&!b.disabled);const b=B.find(x=>R.test(x.innerText.replace(/\s+/g,' ')));
    return b?+b.dataset.m:'no button /'+src+'/ in: '+B.map(x=>x.innerText.replace(/\s+/g,' ').slice(0,40)).join(' | ')},[who,re.source]);
   if(typeof i!=='number')return i;await p.evaluate(i=>document.querySelector(`#modal .opt[data-m="${i}"]`).click(),i)/* the rendered button's own click (its handler, its option) */;await p.waitForTimeout(250);return 'ok'};
  const closeAll=async()=>p.evaluate(()=>{for(let k=0;k<12&&Q.length;k++){try{closeModal()}catch(e){Q.shift()}}});
  /* r5 (RV-E2-49 R b): a shot shows what its line claims — the person panel left open by an earlier step is closed, and the pictures in view
     (the card's portrait / the stage figures) are loaded before the shot */
  const shotReady=async(modal,chip)=>{await p.evaluate(chip=>{try{popIdx=null;popMsg="";renderStage()}catch(e){}/* the guest line lives in the kit notice box («!»): opened for the shots that claim it */if(chip)try{kitNoticeOpen("hg:guest")}catch(e){}},!!chip);
   for(let i=0;i<25;i++){const ok=await p.evaluate(modal=>{const sel=modal?'#modal img':'img';const L=[...document.querySelectorAll(sel)].filter(x=>x.offsetParent&&x.getBoundingClientRect().width>40&&!x.closest('#modal[hidden]'));
     return L.length>0&&L.every(x=>x.complete&&x.naturalWidth>0)},modal);if(ok)break;await p.waitForTimeout(300)}};
  const cards=async id=>p.evaluate(id=>{showModal();return Q.filter(m=>m&&(m.__hg===id||(m.who&&Array.isArray(m.who.w)&&m.who.w[0]==='r'&&m.who.w[1]===id))).map(m=>m.t+' ('+(m.opts||[]).map(o=>o.n).join(' | ')+')')},id);
  const teaOnly=async(live,stk)=>p.evaluate(([live,stk])=>{S.inv=(S.inv||[]).filter(e=>!(e&&IT[e.k]&&IT[e.k].kd==='Trà'));S.invS=(S.invS||[]).filter(e=>!(e&&IT[e.k]&&IT[e.k].kd==='Trà'));
   for(let i=0;i<live;i++)S.inv.push({k:'tragoi',from:'noivu'});if(stk)S.invS.push({k:'tragoi',from:'noivu',n:stk});return invCount(S,e=>IT[e.k]&&IT[e.k].kd==='Trà')},[live,stk]);
  const lastLog=async re=>p.evaluate(src=>{const R=new RegExp(src);return (S.logs||[]).slice(0,10).map(x=>String(x).replace(/<[^>]+>/g,'')).find(x=>R.test(x))||''},re.source);
  await prep();
  const r=[];const ck=(ok,msg)=>{r.push((ok?'ok  ':'FAIL')+' '+dev+' '+msg);if(!ok)bad++};
  /* 1 + 2 */
  let id=await bring(0);await p.waitForTimeout(300);
  let s=await p.evaluate(id=>{const v=RV(id);const m=Q[0];const M=document.getElementById('modal');return{t:document.getElementById('mt').textContent,n:[...M.querySelectorAll('.opt[data-m]')].map(b=>b.innerText.replace(/\s+/g,' ').trim()),h:document.getElementById('mb').innerText.replace(/\s+/g,' '),shown:!!M&&!M.hidden,stage:homePeople().some(x=>x.ref===v)}},id);
  ck(s.t==='Có khách tới thăm'&&s.shown,`card shown «${s.t}» visible=${s.shown}: ${s.h.slice(0,120)}`);
  ck(s.n.length===3&&/(^|\s)Nhẹ · /.test(s.n[0])&&/(^|\s)Vừa · /.test(s.n[1])&&/(^|\s)Nặng · /.test(s.n[2]),'one set Nhẹ · Vừa · Nặng (rendered): '+s.n.map(x=>x.slice(0,30)).join(' | '));
  ck(!s.stage,'not on the stage before she answers');
  if(SHOT){await shotReady(true);await p.screenshot({path:`${SHOT}/${dev}-1-card.png`})};
  let t=await tap(id,/^Nhẹ/);
  s=await p.evaluate(id=>{const v=RV(id);j95sync();const kh=j95kh();return{row:S.roster.P["v"+v.id][kh][0],stage:homePeople().some(x=>x.ref===v),q:Q.filter(m=>m&&m.__hg===id).length,st:S.hg.st[v.id]}},id);
  ck(t==='ok'&&s.row!=='home'&&!s.stage&&s.q===0,`Nhẹ (tap ${t}): gone (row ${s.row}, stage ${s.stage}, cards ${s.q}, st ${s.st})`);
  /* 3 + 6 tea + 10 printed = applied */
  await prep();await teaOnly(1,0);id=await bring(1);await p.waitForTimeout(200);
  s=await p.evaluate(id=>{const v=RV(id);S.bac=Math.max(S.bac,100);window.__a0=aff(v,S);window.__t0=invCount(S,e=>e.k==='tragoi');const m=Q.find(x=>x&&x.__hg===id);const o=m&&m.opts.find(o=>/^Vừa/.test(o.n));return{n:o?o.n:'',x:o?o.x:''}},id);
  t=await tap(id,/^Vừa/);await closeAll();
  const sV=await p.evaluate(id=>{const v=RV(id);window.__a1=aff(v,S);j95sync();render();return 1},id);await p.waitForTimeout(1200);
  let s2=await p.evaluate(id=>{const v=RV(id);return{stage:homePeople().some(x=>x.ref===v),chip:[...document.querySelectorAll('span,div')].some(e=>e.offsetParent&&e.children.length<3&&e.textContent.includes('Đang có khách: ')&&e.textContent.includes(v.name)),chipTxt:HG.chip+' / '+v.name,t1:invCount(S,e=>e.k==='tragoi'),t0:window.__t0,real:window.__a1-window.__a0}},id);
  let lg=await lastLog(/Ngươi pha/);let m=lg.match(/Thiện cảm ([+-]?\d+)/);
  ck(t==='ok'&&s2.stage,`Vừa (tap ${t}): guest on the stage`);
  ck(/^Vừa · Mời trà, tiếp chuyện$/.test(s.n)&&/tốn: 1 gói Trà Long Tĩnh/.test(s.x),`tea before: «${s.n}» ${s.x.slice(0,60)}`);
  ck(s2.t1===s2.t0-1&&/Trà Long Tĩnh/.test(lg),`tea spent: chest ${s2.t0}→${s2.t1}, named «${lg.slice(0,90)}»`);
  ck(m&&+m[1]===s2.real,`result prints the real thiện cảm: printed ${m&&m[1]}, applied ${s2.real}`);ck(s2.chip,'chip «Đang có khách» on screen: '+s2.chipTxt);
  if(SHOT){await shotReady(false,true);await p.screenshot({path:`${SHOT}/${dev}-2-guest.png`})};
  /* 4: secret act with the guest in the room — the warning read from the RENDERED act card (her person card → door → option buttons) */
  s=await p.evaluate(id=>{const v=RV(id);BAL.hg.wit.base=300;Q.length=0;try{closeModal()}catch(e){}render();const P=curPeople();const gp=P.find(x=>x.ref===v);let txt='',door='';
   try{const D=DOOR.T.find(r=>r.acts&&r.acts.a&&r.acts.a.includes('rumor'))||DOOR.T.find(r=>r.acts&&r.acts.a&&r.acts.a.includes('spy'));door=D?D.k:'';popIdx=P.indexOf(gp);doorOpen(gp,D.k);if(document.getElementById('modal').hidden)showModal()}catch(e){txt='ERR '+e.message}
   const M=document.getElementById('modal');const B=[...M.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.innerText.replace(/\s+/g,' '));txt=txt||B.find(x=>x.includes('đang ở đây có thể trông thấy'))||B.join(' | ').slice(0,200);
   Q.length=0;try{closeModal()}catch(e){}
   const t=liveRivals(true).find(x=>x!==S&&x!==v&&!sameHouse(S,x)&&x.alive&&!x.out);
   const e0=evG(v,S),w0=(S.wrongs||[]).length;let n=0;for(;n<12&&(S.wrongs||[]).length===w0;n++){used=0;try{runAct(S,t,"rumor")}catch(e){}}
   return{line:txt,door,deed:(S.wrongs||[]).length>w0,e0,e1:evG(v,S),saw:JSON.stringify(S.wsee||{}).includes("v"+v.id),nm:v.name,lg:(S.logs||[]).slice(0,30).some(x=>String(x).includes(v.name+" đang ngồi trong phòng, đã trông thấy")),miss:(S.logs||[]).slice(0,30).some(x=>String(x).includes(v.name+" ngồi ngay đó mà không hay biết gì"))}},id);
  const wi=s.line.indexOf('đang ở đây có thể trông thấy');
  ck(/đang ở đây có thể trông thấy \((Mong manh|Hiểm|Khó lường|Tùy duyên|Có cơ|Vững|Rất vững)\)/.test(s.line),`before the tap (rendered act card, door ${s.door}): `+s.line.slice(Math.max(0,wi-60),wi+45));
  ck(s.deed&&(s.lg&&s.saw||!s.lg&&s.miss)/* odds are capped (BAL.odds.hi): seen → witness + named; missed → named «không hay biết» */,`after: deed ${s.deed}, witness ${s.saw}, named seen ${s.lg} / missed ${s.miss}, pieces ${s.e0}→${s.e1}`);
  /* 5 (dò la heard): the printed thiện cảm = the applied one (RV-E2-34 5) */
  s=await p.evaluate(id=>{const v=RV(id);if(!hgIsGuest(v))return{skip:1};const a0=aff(v,S);used=0;const T=liveRivals(true).filter(x=>x!==S&&x!==v&&!sameHouse(S,x)&&x.alive&&!x.out);let lg='',miss='';
   for(const t of T){for(const k of ['spy','spyk']){used=0;try{runAct(S,t,k)}catch(e){}const L=(S.logs||[]).slice(0,8).map(x=>String(x).replace(/<[^>]+>/g,''));lg=L.find(x=>x.includes(v.name+' đang ngồi đó, nghe được'))||'';miss=L.find(x=>x.includes(v.name+' ngồi đó nhưng không nghe ra'))||'';if(lg||miss)break}if(lg||miss)break}
   const m=lg.match(/Thiện cảm ([+-]?\d+|không đổi)/);return{lg,miss,printed:m?(m[1]==='không đổi'?0:+m[1]):null,real:aff(v,S)-a0}},id);
  ck(s.skip||(s.lg&&s.printed===s.real)||(!s.lg&&s.miss&&s.real===0),`dò la heard prints the applied thiện cảm: ${JSON.stringify(s).slice(0,160)}`);
  /* 3b: next khắc the received guest leaves (or stays one khắc with a stated reason) */
  s=await p.evaluate(id=>{const v=RV(id);const out=[];for(let k=1;k<=3;k++){used=k;j95sync();const r=S.roster.P["v"+v.id][j95kh()];out.push(r[0]+":"+r[1])}return{out,ling:S.hg.ling[v.id]||''}},id);
  const leftAt=s.out.findIndex(x=>!/^home/.test(x));ck(leftAt===0||(leftAt===1&&s.ling),`Vừa then leaves: ${s.out.join(' ')}${s.ling?' (reason: '+s.ling+')':''}`);
  /* 5: away */
  await prep();await p.evaluate(()=>{S.place="nhv"});id=await bring(2);
  s=await p.evaluate(id=>{const v=RV(id);return{qt:Q.map(m=>m&&m.t).join('/'),q:Q.length,row:S.roster.P["v"+v.id][j95kh()][0],st:S.hg.st[v.id]}},id);
  ck(s.q===0&&s.row!=='home'&&s.st==='out',`away: no card, goes back (row ${s.row}, st ${s.st}, cards ${s.q}: ${s.qt})`);
  /* 6b: no tea → plain «Tiếp chuyện» */
  await prep();await teaOnly(0,0);id=await bring(3);
  s=await p.evaluate(()=>{const m=Q.find(x=>x&&x.t==='Có khách tới thăm');return m?m.opts.map(o=>o.n+' {'+JSON.stringify(o.fx)+'}'):[]});
  ck(s.some(x=>/^Vừa · Tiếp chuyện \{\{\}\}$/.test(x)),'no tea: '+s.join(' | '));
  /* 14 (r4): two guests — the 2nd card's RENDERED Vừa face is built at its draw from the chest at that moment, and the tap spends what it names */
  const face=async id=>p.evaluate(id=>{const qi=Q.findIndex(m=>m&&m.__hg===id);if(qi<0)return'none';if(qi>0)Q.unshift(Q.splice(qi,1)[0]);showModal();const M=document.getElementById('modal');
   const b=[...M.querySelectorAll('.opt[data-m]')].filter(x=>x.offsetParent).find(x=>/Vừa/.test(x.innerText));return b?b.innerText.replace(/\s+/g,' ').trim():'no Vừa button'},id);
  const teaSet=async(h,g)=>p.evaluate(([h,g])=>{S.inv=(S.inv||[]).filter(e=>!(e&&IT[e.k]&&IT[e.k].kd==='Trà'));S.invS=(S.invS||[]).filter(e=>!(e&&IT[e.k]&&IT[e.k].kd==='Trà'));
   for(let i=0;i<h;i++)S.inv.push({k:'trahop',from:'noivu'});for(let i=0;i<g;i++)S.inv.push({k:'tragoi',from:'noivu'});return 1},[h,g]);
  const cnt=async()=>p.evaluate(()=>({h:invCount(S,e=>e.k==='trahop'),g:invCount(S,e=>e.k==='tragoi')}));
  /* A: 1 Quân Sơn + 1 Long Tĩnh */
  await prep();await teaSet(1,1);let idA1=await bring(4),idA2=await bring(5);
  let f1=await face(idA1);t=await tap(idA1,/Vừa/);let cA=await cnt();let f2=await face(idA2);const aA=await p.evaluate(id=>aff(RV(id),S),idA2);
  if(SHOT){await shotReady(true);await p.screenshot({path:`${SHOT}/${dev}-4-guest2-face.png`})};
  t+='/'+(await tap(idA2,/Vừa/));let cA2=await cnt();let nmA=await p.evaluate(id=>RV(id).name,idA2);
  lg=await lastLog(new RegExp('mời '+nmA.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')));m=lg.match(/Thiện cảm ([+-]?\d+)/);const rA=await p.evaluate(([id,a])=>aff(RV(id),S)-a,[idA2,aA]);
  ck(t==='ok/ok'&&/Quân Sơn/.test(f1)&&cA.h===0&&cA.g===1&&/Long Tĩnh/.test(f2)&&!/Quân Sơn/.test(f2)&&cA2.h===0&&cA2.g===0&&/Long Tĩnh/.test(lg)&&m&&+m[1]===rA,
   `two guests A (1 Quân Sơn + 1 Long Tĩnh): card 1 face «${f1.slice(0,70)}» → chest QS ${cA.h} LT ${cA.g}; card 2 RENDERED face «${f2.slice(0,70)}» → spent LT (QS ${cA2.h} LT ${cA2.g}), log «${lg.slice(0,80)}» printed ${m&&m[1]} applied ${rA}`);
  await closeAll();
  /* B: 1 Long Tĩnh only */
  await prep();await teaSet(0,1);idA1=await bring(4);idA2=await bring(5);
  f1=await face(idA1);t=await tap(idA1,/Vừa/);cA=await cnt();f2=await face(idA2);const aB=await p.evaluate(id=>aff(RV(id),S),idA2);t+='/'+(await tap(idA2,/Vừa/));cA2=await cnt();
  nmA=await p.evaluate(id=>RV(id).name,idA2);lg=await lastLog(new RegExp('mời '+nmA.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')));m=lg.match(/Thiện cảm ([+-]?\d+)/);const rB=await p.evaluate(([id,a])=>aff(RV(id),S)-a,[idA2,aB]);
  ck(t==='ok/ok'&&/Long Tĩnh/.test(f1)&&cA.g===0&&/Vừa · Tiếp chuyện/.test(f2)&&!/Trà|trà Long|Tốn 1/.test(f2)&&cA2.g===0&&!/dùng hết 1/.test(lg)&&m&&+m[1]===rB,
   `two guests B (1 Long Tĩnh): card 1 «${f1.slice(0,60)}» → LT ${cA.g}; card 2 RENDERED face «${f2.slice(0,70)}» → nothing spent (LT ${cA2.g}), log «${lg.slice(0,80)}» printed ${m&&m[1]} applied ${rB}`);
  await closeAll();
  /* 15: stacked chest — 2 live + 3 stacked = 5; after one tea «rương còn 4»; a tea only in the stack is brought out and poured */
  await prep();let n0=await teaOnly(2,3);id=await bring(6);t=await tap(id,/^Vừa/);
  s=await p.evaluate(()=>invCount(S,e=>IT[e.k]&&IT[e.k].kd==='Trà'));lg=await lastLog(/Ngươi pha/);
  ck(t==='ok'&&n0===5&&s===4&&/rương còn 4 món trà/.test(lg),`stacked chest: ${n0}→${s}, «${lg.slice(-80)}»`);await closeAll();
  await prep();n0=await teaOnly(0,2);id=await bring(7);s=await p.evaluate(id=>{const m=Q.find(x=>x&&x.__hg===id);return m?(m.opts.find(o=>/^Vừa/.test(o.n))||{}).n:''},id);t=await tap(id,/^Vừa/);
  s2=await p.evaluate(()=>invCount(S,e=>IT[e.k]&&IT[e.k].kd==='Trà'));lg=await lastLog(/Ngươi pha/);
  ck(t==='ok'&&/Mời trà/.test(s)&&n0===2&&s2===1&&/rương còn 1 món trà/.test(lg),`stack-only chest pours: «${s}» ${n0}→${s2}, «${lg.slice(-60)}»`);await closeAll();
  /* 8: must-visit — the Hoàng hậu (hg card) */
  await prep();s=await p.evaluate(()=>{const q=liveRivals(true).find(v=>v.queen&&v!==S&&v.alive&&!sameHouse(S,v));if(!q)return{none:1};const R=S.roster;for(let i=0;i<4;i++)R.P["v"+q.id][i]=["home","visit","me","sang thăm cung ngươi"];j95sync();
   const m=Q.find(x=>x&&x.__hg===q.id);return{n:m?m.opts.map(o=>o.n):[],h:String(m&&m.h||'').replace(/<[^>]+>/g,' ')}});
  ck(s.none||(s.n.length===2&&!s.n.some(x=>/Cáo bệnh/.test(x))&&/Không thể cáo bệnh/.test(s.h)),`must-visit Hoàng hậu: ${s.none?'no queen this life':s.n.join(' | ')+' — '+s.h.slice(-70)}`);
  /* 12 + 13: ONE VISIT = ONE CARD — the visitor's own cards (real generators) at her palace */
  const own=async(kind,n,queen)=>p.evaluate(([kind,n,queen])=>{const L=liveRivals(true).filter(v=>v!==S&&!sameHouse(S,v)&&v.alive&&!v.out&&(queen?v.queen:!v.queen));const v=L[n%Math.max(1,L.length)];if(!v)return{none:1};
   const R=S.roster,kh=j95kh();let c=null;
   if(kind==='agSeek'){for(let i=0;i<4;i++)R.P["v"+v.id][i]=["home","ag_talk","me",""];const pl={id:"v"+v.id,vid:v.id,k:"talk",act:"trò chuyện với",pl:"home",kh,k1:kh,t:"me",key:R.key,why:""};c=agSeekCard(pl,v);Q.push(c);j95sync()}
   else if(kind==='apSorry'){for(let i=0;i<4;i++)R.P["v"+v.id][i]=["home","visit","me","sang thăm cung ngươi"];j95sync()/* the gate queues its card first … */;c=AP_MK.apSorry({who:v});Q.push(c)/* … then her own card comes: the hg card must go */}
   else if(kind==='gm'){const G=L.slice(n%Math.max(1,L.length)).concat(L);let w=null;for(const x of G){c=gmCard(x);if(c){w=x;break}}if(!w)return{none:1};for(let i=0;i<4;i++)R.P["v"+w.id][i]=["home","visit","me","sang thăm cung ngươi"];
    j95sync()/* the gate queues its card first … */;Q.push(c)/* … then AG-MEET's card for the same person: the hg card must go */;showModal();return{id:w.id,nm:w.name,q:Q.map(m=>m.t)}}
   showModal();return{id:v.id,nm:v.name,q:Q.map(m=>m.t)}},[kind,n,!!queen]);
  /* 12b: the daily cap (jevc) / j68 cadence may HOLD her own card for a later day: the gate then announces her once with its own card — still ONE */
  await prep();await p.evaluate(()=>{S.evc={d:wk(),n:{visit:99,harm:99,ky:99,opt:99}}});s=await own('apSorry',11,false);
  if(!s.none){await p.evaluate(()=>{j95sync()});const c=await cards(s.id);const inR=await p.evaluate(id=>homePeople().some(x=>x.ref===RV(id)),s.id);ck(c.length<=1&&(c.length===1||!inR),`own card held by the day cap (queue after draw ${s.q.join('/')||'—'}): ${c.length} card ${c.join(' ; ').slice(0,80)}, in the room ${inR} (held = her visit is put off, she is not in the room unannounced)`);await closeAll()}
  await p.evaluate(()=>{window.__e68off=1;window.__evc0=BAL.evc.on;BAL.evc.on=0})/* the cadence gates are off for 12–13 (tested in 12b; the natural run 17 keeps them on) */;
  for(const [kind,n,re] of [['agSeek',8,/^Không tiếp/],['apSorry',9,/^Lạnh lùng/],['gm',10,/./]]){await prep();const o=await own(kind,n,false);if(o.none){ck(true,kind+': no visitor');continue}
   const c1=await cards(o.id);t=await tap(o.id,re);await p.evaluate(()=>{j95sync()});const c2=await cards(o.id);
   s=await p.evaluate(([id,kind])=>{const v=RV(id);const kh=j95kh();return{row:S.roster.P["v"+v.id][kh][0],stage:homePeople().some(x=>x.ref===v),chip:HG.chip.includes(v.name),st:S.hg.st[v.id],ling:S.hg.ling[v.id]||''}},[o.id,kind]);
   const okOne=c1.length===1&&c2.length===0;const okGo=kind==='agSeek'?(s.st==='out'&&s.row!=='home'&&!s.stage&&!s.chip):(s.st==='in');
   ck(t==='ok'&&okOne&&okGo,`own card ${kind} (queue ${o.q.join('/')}): cards before ${c1.length} [${c1.join(' ; ').slice(0,120)}] after ${c2.length}; tap ${t}; st ${s.st} row ${s.row} stage ${s.stage} chip ${s.chip}`);await closeAll()}
  await prep();s=await own('agSeek',0,true);
  if(s.none)ck(true,'queen own card: no queen this life');else{const c=await cards(s.id);ck(c.length===1&&!/Không tiếp/.test(c[0])&&/Tiếp chuyện/.test(c[0]),`queen own card (agSeek, queue ${s.q.join('/')}): ${c.join(' ; ')}`);await closeAll()}
  await p.evaluate(()=>{window.__e68off=0;BAL.evc.on=window.__evc0});
  /* 9: servants — a visitor's retinue, then a servant on her own errand */
  await prep();s=await p.evaluate(()=>{const free=x=>x&&x.sid!=null&&!(J95.px||{})['s'+x.sid];const L=liveRivals(true).filter(v=>v!==S&&!sameHouse(S,v)&&!v.queen&&v.alive&&!v.out&&(v.staff||[]).some(free));const v=L[0];if(!v)return{none:1};const sv=v.staff.find(free);const R=S.roster,sid="s"+sv.sid;
   for(let i=0;i<4;i++){R.P["v"+v.id][i]=["home","visit","me","sang thăm cung ngươi"];R.P[sid][i]=["home","go","v"+v.id,v.name+" sang thăm, chọn người theo hầu · đang trên đường"]}j95sync();
   return{id:v.id,sid,atDoor:R.P[sid][j95kh()][0]}});
  if(!s.none){t=await tap(s.id,/^Vừa/);await closeAll();
   s2=await p.evaluate(([vid,sid])=>{const R=S.roster;j95sync();render();const inRoom=R.P[sid][j95kh()][0];const chip=hgPresent().join(', ');const L=liveRivals(true).filter(v=>v!==S&&!sameHouse(S,v)&&!v.queen&&v.alive&&!v.out);
    const w=L.find(x=>x.id!==vid&&(x.staff||[]).some(y=>y&&y.sid!=null));let er=null;if(w){const s2=w.staff.find(y=>y&&y.sid!=null),id2="s"+s2.sid;const kh=j95kh();for(let k=kh;k<4;k++)R.P[id2][k]=["home","go",null,"hết phiên, sang thăm bạn thân"];j95sync();
     er={sv:S.hg.sv[id2],row:R.P[id2][kh][0],log:(S.logs||[]).slice(0,6).some(x=>String(x).includes('tới cung ngươi')&&String(x).includes('sang thăm bạn thân')),chip:hgPresent().join(', ').includes(s2.name)}}return{inRoom,chip,er}},[s.id,s.sid]);
   ck(t==='ok'&&s.atDoor!=='home'&&s2.inRoom==='home'&&/cùng \d+ người hầu/.test(s2.chip),`retinue: at the door ${s.atDoor} · received ${s2.inRoom} · chip «${s2.chip}»`);
   ck(!s2.er||(s2.er.row==='home'&&s2.er.log&&s2.er.chip),`errand servant announced + on the chip: ${JSON.stringify(s2.er)}`);
   if(SHOT){await shotReady(false,true);await p.screenshot({path:`${SHOT}/${dev}-3-retinue-chip.png`})}}else ck(true,'retinue: no visitor with free staff');
  /* 11 law 1: a consort who receives HER pours from her OWN chest — she stands in the host's palace first */
  const host=async(queen)=>p.evaluate(queen=>{const v=liveRivals(true).find(x=>x!==S&&!sameHouse(S,x)&&x.alive&&!x.out&&!x.confined&&!x.queen);if(!v)return{none:1};
   if(queen){S.rank=7;v.rel=netTh(v,"ghet")-5/* she hates her (aff(v,S) = v.rel) */}else if(aff(v,S)<=netTh(v,"ghet"))v.rel=0;
   v.inv=(v.inv||[]).filter(e=>!(e&&IT[e.k]&&IT[e.k].kd==='Trà'));v.invS=(v.invS||[]).filter(e=>!(e&&IT[e.k]&&IT[e.k].kd==='Trà'));v.inv.push({k:'trahop',from:'noivu'});
   const k=palaceOf(v);const R=S.roster;for(let i=0;i<4;i++)R.P["v"+v.id][i]=[k,"rest",null,"ở cung mình"];S.place=k;S.hg=null;if(S.visit){delete S.visit.tk;S.visit.msg=""}j95sync();
   S.confined=0;used=0;Q.length=0;popIdx=null;try{visitPal(v.id)}catch(e){return{err:e.message}}const n=invCount(v,e=>e.k==='trahop');renderStage();
   const lg=(S.logs||[]).slice(0,5).map(x=>String(x).replace(/<[^>]+>/g,'')).find(x=>x.includes('mời ngươi (trà trong rương của nàng'))||'';return{here:S.place===k,pop:popIdx,n,lg,msg:String(S.visit&&S.visit.msg||'').replace(/<[^>]+>/g,''),hate:aff(v,S)<=netTh(v,"ghet")}},queen);
  s=await host(false);ck(s.none||(s.here&&s.pop!=null&&s.n===0&&/Trà Quân Sơn ngân châm/.test(s.lg)),`host pours her own tea: ${JSON.stringify(s).slice(0,220)}`);
  /* 16 law 1: SHE is the Hoàng hậu, the host hates her → received coldly, never «cáo bệnh», no tea */
  s=await host(true);ck(s.none||(s.here&&s.hate&&s.pop!=null&&s.n===1&&!/cáo bệnh không tiếp/.test(s.msg)&&/không dám cáo bệnh/.test(s.msg)),`she is Hoàng hậu at a hating host: ${JSON.stringify(s).slice(0,220)}`);
  /* 18 (r4, RV-E2-42 1): e68 events that j95b binds into her palace (gossipTea «Chuyện trong cung», clanFather «Tin triều đình», autumnMoon /
     lotusSeason «Thời tiết») — the event card IS the announcement: ONE card for the visitor, answered on the rendered button → received, no hg card */
  const dlgWait=async()=>{for(let i=0;i<30;i++){const h=await p.evaluate(()=>{const M=document.getElementById('modal');if(!M.hidden||!Q.length)return false;try{if(window.DLGS&&DLGS.playing&&kitScene.cur)kitScene.cur.L.remove()}catch(e){}return true});if(!h)return;await p.waitForTimeout(250)}};
  {let seen=0,dbl=0;const ex=[];
   for(const ev of ['gossipTea','clanFather','autumnMoon','lotusSeason'])for(let k=0;k<12;k++){await prep();
    let o=await p.evaluate(([ev,k])=>{const L=liveRivals(true).filter(v=>v!==S&&!sameHouse(S,v)&&v.alive&&!v.out&&!v.queen);if(!L.length)return{none:1};
      used=Math.min(used,1);const kh=j95kh();for(const v of L)for(let i=0;i<4;i++)S.roster.P["v"+v.id][i]=[palaceOf(v),"rest",null,"ở cung mình"];j95sync();
      const b0=J95B.bind.length;let ok=false;try{ok=e68Test(ev)}catch(e){}if(!ok)return{none:1};
      const bd=J95B.bind.slice(b0).filter(x=>x.k==="home"&&x.id[0]==="v").map(x=>+x.id.slice(1)).filter(id=>RV(id)&&!sameHouse(S,RV(id)));return bd.length?{id:bd[0],t:Q[0]&&Q[0].t}:{none:1}},[ev,k]);
    if(o.none)continue;await dlgWait();
    const c1=await p.evaluate(id=>Q.filter(m=>m&&(m.__hg===id||(m.who&&Array.isArray(m.who.w)&&m.who.w[0]==='r'&&m.who.w[1]===id)||(m.pid&&J95B.bind.some(x=>x.src===m.pid&&x.id==='v'+id&&x.k==='home')))).map(m=>m.t),o.id);
    if(SHOT&&!seen){await shotReady(true);await p.screenshot({path:`${SHOT}/${dev}-5-e68-card.png`})};
    t=await tap(null,/./);await closeAll();
    s=await p.evaluate(id=>{const v=RV(id);j95sync();const kh=j95kh();return{st:S.hg.st[id],row:S.roster.P["v"+id][kh][0],stage:homePeople().some(x=>x.ref===v),chip:HG.chip.includes(v.name),hg:Q.filter(m=>m&&m.__hg===id).length,nm:v.name}},o.id);
    if(SHOT&&!seen&&s.stage){await shotReady(false,true);await p.screenshot({path:`${SHOT}/${dev}-6-e68-received.png`})};
    seen++;const bad1=c1.length!==1||s.hg>0||!(s.st==='in'||s.st==='out');if(bad1){dbl++;ex.push(ev+':'+c1.join('+')+' st '+s.st+' hg '+s.hg)}
    ck(!bad1,`e68 ${ev} bound ${s.nm}: cards before the answer ${c1.length} «${c1.join(' + ')}», tap ${t} → st ${s.st}, row ${s.row}, on stage ${s.stage}, chip ${s.chip}, hg cards after ${s.hg}`);if(seen>=8)break}
   ck(seen>=4,`e68 home binds driven: ${seen} (≥4)`)}
  /* 17 (r4): natural run — 200 steps at home with the cadence gates ON; every ~12 steps an own card is forced (an e68 home bind or a j24 / jagent
     visit card) so the own-card half is never empty (≥4 required). Doubles counted over EVERY card drawn for the same person in the same buổi:
     the hg card, any card with her kit portrait that is a visit card, and every card j95b bound her home with (J95B.bind src = its pid) —
     read from the record, not from hgCardOf */
  await p.evaluate(()=>{window.__e68off=0;if(window.__evc0!=null)BAL.evc.on=window.__evc0});
  s=await p.evaluate(async()=>{S.rank=Math.min(S.rank,3);S.hg=null;Q.length=0;try{closeModal()}catch(e){}S.place="home";
   const st={draws:0,dbl:0,ex:[],hg:0,own:0,ownW:0,steps:0,un:0,unx:[],forced:0,other:0,otx:[]};const seen={};/* key|vid → set of cards drawn */
   const ids=m=>{const L=new Set();if(m.__hg!=null)L.add(m.__hg);try{if(m.pid)for(const x of J95B.bind)if(x.src===m.pid&&x.k==="home"&&x.key===j95key()&&x.id[0]==="v")L.add(+x.id.slice(1))}catch(e){}
     const w=m.who;if(w&&Array.isArray(w.w)&&w.w[0]==="r"){if((typeof evcKind==="function"&&evcKind(m)==="visit")||/^Người bên cạnh/.test(String(m.t||""))||m.plDup)L.add(w.w[1])/* r5 (RV-E2-49 R a): «Người bên cạnh» = a visit card retitled by jplrule: counted */;else if(m.__hg==null){st.other++;if(st.otx.length<6&&!st.otx.includes(m.t))st.otx.push(m.t)}}return[...L]};
   const sm=showModal;showModal=function(){const r=sm.apply(this,arguments);try{const m=Q[0],M=document.getElementById('modal');if(m&&!M.hasAttribute('hidden')){st.draws++;/* r5: painted, not the jspread JS-only view */if(m.__hg!=null)st.hg++;else if(hgRoads(m).length){st.own++;if(m.__hgW)st.ownW++}
      for(const id of ids(m)){const v=RV(id);if(!v||sameHouse(S,v))continue;const k=j95key()+"|"+id;const C=seen[k]=seen[k]||[];if(!C.includes(m)){C.push(m);if(C.length===2){st.dbl++;if(st.ex.length<4)st.ex.push(v.name+': '+C.map(x=>x.t).join(' + '))}}}}}catch(e){}return r};
   const force=i=>{/* a NEW visitor only (nobody already announced / at her palace this buổi: a forced 2nd card for one visit would be the robot's own double) */const kh0=j95kh();const L=liveRivals(true).filter(v=>v!==S&&!sameHouse(S,v)&&v.alive&&!v.out&&!v.confined&&!(S.hg&&S.hg.key===j95key()&&S.hg.st[v.id]!=null)&&!(S.roster.P['v'+v.id]&&S.roster.P['v'+v.id].some(r=>r&&r[0]==='home')));if(!L.length)return;const v=L[i%L.length];const R=S.roster,kh=j95kh();
    try{if(i%3===0){const E=['gossipTea','clanFather','autumnMoon','lotusSeason','kindVisit','borrowDress'];if(e68Test(E[(i/3|0)%E.length]))st.forced++}
     else if(i%3===1){for(let q=0;q<4;q++)R.P["v"+v.id][q]=["home","visit","me","sang thăm cung ngươi"];j95sync();const c=AP_MK.apSorry({who:v});if(c){Q.push(c);st.forced++}}
     else{for(let q=0;q<4;q++)R.P["v"+v.id][q]=["home","ag_talk","me",""];const pl={id:"v"+v.id,vid:v.id,k:"talk",act:"trò chuyện với",pl:"home",kh,k1:kh,t:"me",key:R.key,why:""};const c=agSeekCard(pl,v);if(c){Q.push(c);j95sync();st.forced++}}}catch(e){}};
   for(let i=0;i<200&&!S.dead;i++){st.steps++;if(S.place!=="home"&&!S.confined&&!S.out){try{goTo("home")}catch(e){}}
    if(i%12===5&&S.place==="home")force(i/12|0);
    for(let k=0;k<8&&Q.length&&!S.dead;k++){showModal();const M=document.getElementById('modal');for(let w=0;w<20&&M.hidden&&window.DLGS&&DLGS.playing;w++){try{if(kitScene.cur)kitScene.cur.L.remove()}catch(e){}await new Promise(r=>setTimeout(r,200))}
     const B=[...M.querySelectorAll('.opt[data-m]')].filter(b=>b.offsetParent&&!b.disabled);if(B.length)B[Math.floor(Math.random()*B.length)].click();else{try{closeModal()}catch(e){Q.shift()}}}
    try{const ov=document.getElementById('ov');if(ov&&!ov.hidden)ov.hidden=true}catch(e){}S.mg=null;
    if(used<3&&Math.random()<.7){try{if(can(1))spend(1);j95sync()}catch(e){}}else{try{nextBuoi()}catch(e){}}if(Q.length)showModal();
    try{if(S.place==="home"&&hgOn()){const kh=j95kh();for(const x of homePeople()){const v=x&&x.ref;if(!v||v===S||!rivals.includes(v)||sameHouse(S,v))continue;const stx=S.hg&&S.hg.st[v.id];if(stx==="in"||Q.some(m=>m&&(m.__hg===v.id||hgCardOf(m,v))))continue;st.un++;if(st.unx.length<4)st.unx.push(v.name+':'+stx+':'+String(S.roster.P['v'+v.id][kh]))}}}catch(e){}}
   showModal=sm;return st});
  ck(s.dbl===0&&s.un===0&&s.own>=4,`natural ${s.steps} steps at home: draws ${s.draws}, hg cards ${s.hg}, own cards ${s.own} (wrapped ${s.ownW}, forced ${s.forced}; need ≥4), double ${s.dbl} ${s.ex.join(' / ')}, unannounced on her stage ${s.un} ${s.unx.join(' / ')}; other portrait cards (not visits, not counted) ${s.other} ${s.otx.join(' | ')}`);
  if(errs.length){ck(false,'page errors '+errs.slice(0,3).join(' / '))}
  console.log(r.join('\n'));await p.close()}
 console.log(bad?'FAIL '+bad:'PASS');await b.close();process.exit(bad?1:0)})();
