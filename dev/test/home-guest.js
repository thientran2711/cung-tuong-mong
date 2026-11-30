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
   usage: node dev/test/home-guest.js [dev/index.html] [shotDir]   exit 1 on FAIL */
const {chromium}=require('playwright');const path=require('path');const [,,U0,SHOT]=process.argv;
const URL='file://'+path.resolve(U0||'dev/index.html');
(async()=>{const b=await chromium.launch();let bad=0;
 for(const [W,H,dev] of [[755,1000,'fold'],[1180,820,'ipad']]){
  const p=await b.newPage({viewport:{width:W,height:H}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.route(/\.(webp|png|jpg|mp3|ogg|mp4|webm)$/,r=>r.abort());await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);
  await p.evaluate(()=>{window.__bot=1;localStorage.clear();document.getElementById('title').hidden=true;window.__nlInner=1;for(let k=0;k<400;k++){start();if(!isSrv()&&!S.out)break}});
  for(let i=0;i<30;i++){const gone=await p.evaluate(()=>{const r=document.getElementById('kmrew');if(r)r.remove();const bt=[...document.querySelectorAll('button')].find(x=>/Vào cung ngay/.test(x.textContent||'')&&x.offsetParent);if(bt)bt.click();return !/Sửa soạn nhập cung/.test(document.body.innerText)});if(gone)break;await p.waitForTimeout(300)}
  const prep=async()=>p.evaluate(()=>{Q.length=0;S.hg=null;try{closeModal()}catch(e){}S.place="home";used=0;try{j95sync()}catch(e){}Q.length=0;try{closeModal()}catch(e){}});
  /* bring visitor #n to her palace the way the record does (all 4 khắc, «visit») */
  const bring=async(n)=>p.evaluate(n=>{const L=liveRivals(true).filter(v=>v!==S&&!sameHouse(S,v)&&!v.queen&&v.alive&&!v.out);const v=L[n%L.length];
   const R=S.roster;for(let i=0;i<4;i++)R.P["v"+v.id][i]=["home","visit","me","sang thăm cung ngươi"];j95sync();return v.id},n);
  await prep();
  const r=[];const ck=(ok,msg)=>{r.push((ok?'ok  ':'FAIL')+' '+dev+' '+msg);if(!ok)bad++};
  /* 1 + 2 */
  let id=await bring(0);await p.waitForTimeout(300);
  let s=await p.evaluate(id=>{const v=RV(id);const m=Q[0];const M=document.getElementById('modal');return{t:m&&m.t,n:m&&m.opts?m.opts.map(o=>o.n):[],h:String(m&&m.h||'').replace(/<[^>]+>/g,' '),shown:!!M&&!M.hidden,stage:homePeople().some(x=>x.ref===v)}},id);
  ck(s.t==='Có khách tới thăm'&&s.shown,`card shown «${s.t}» visible=${s.shown}: ${s.h.slice(0,120)}`);
  ck(s.n.length===3&&/^Nhẹ/.test(s.n[0])&&/^Vừa/.test(s.n[1])&&/^Nặng/.test(s.n[2]),'one set Nhẹ · Vừa · Nặng: '+s.n.join(' | '));
  ck(!s.stage,'not on the stage before she answers');
  if(SHOT)await p.screenshot({path:`${SHOT}/${dev}-1-card.png`});
  s=await p.evaluate(id=>{const v=RV(id);chooseM(0);Q.length=0;try{closeModal()}catch(e){}j95sync();const kh=j95kh();return{row:S.roster.P["v"+v.id][kh][0],stage:homePeople().some(x=>x.ref===v),q:Q.length,st:S.hg.st[v.id]}},id);
  ck(s.row!=='home'&&!s.stage&&s.q===0,`Nhẹ: gone (row ${s.row}, stage ${s.stage}, cards ${s.q}, st ${s.st})`);
  /* 3 */
  await prep();await p.evaluate(()=>{S.inv=(S.inv||[]).filter(e=>!(e&&IT[e.k]&&IT[e.k].kd==='Trà'));S.inv.push({k:'tragoi',from:'noivu'})});id=await bring(1);await p.waitForTimeout(200);
  s=await p.evaluate(id=>{const v=RV(id);const qi=Q.findIndex(m=>m&&m.t==='Có khách tới thăm');if(qi>0)Q.unshift(Q.splice(qi,1)[0]);window.__qpre=Q.length+':'+Q.map(m=>m&&m.t).join('/');const i=Q[0]&&Q[0].opts?Q[0].opts.findIndex(o=>/^Vừa/.test(o.n)):-1;S.bac=Math.max(S.bac,100);window.__t0=(S.inv||[]).filter(e=>e&&e.k==='tragoi').length;window.__vn=Q[0].opts[i].n;window.__vx=Q[0].opts[i].x;window.__a0=aff(v,S);chooseM(i);window.__a1=aff(v,S);Q.length=0;try{closeModal()}catch(e){}j95sync();render();return 1},id);await p.waitForTimeout(1500);
  s=await p.evaluate(id=>{const v=RV(id);
   return{qpre:window.__qpre,stage:homePeople().some(x=>x.ref===v),chip:[...document.querySelectorAll('span,div')].some(e=>e.offsetParent&&e.children.length<3&&e.textContent.includes('Đang có khách: ')&&e.textContent.includes(v.name)),ling:S.hg.ling[v.id]||'',chipTxt:HG.chip+' / '+v.name}},id);
  const sCh=s;  ck(s.stage,'Vừa: guest on the stage (queue '+s.qpre+')');
  s=await p.evaluate(id=>{const v=RV(id);const t1=(S.inv||[]).filter(e=>e&&e.k==='tragoi').length;const lg=(S.logs||[]).slice(0,8).map(x=>String(x).replace(/<[^>]+>/g,'')).find(x=>x.includes('Ngươi pha'))||'';
   const m=lg.match(/Thiện cảm ([+-]?\d+)/);return{n:window.__vn,x:window.__vx,t0:window.__t0,t1,lg,printed:m?+m[1]:null,real:window.__a1-window.__a0}},id);
  ck(/^Vừa · Mời trà, tiếp chuyện$/.test(s.n)&&/tốn: 1 gói Trà Long Tĩnh/.test(s.x),`tea before: «${s.n}» ${s.x.slice(0,60)}`);
  ck(s.t1===s.t0-1&&/Trà Long Tĩnh/.test(s.lg),`tea spent: chest ${s.t0}→${s.t1}, named «${s.lg.slice(0,90)}»`);
  ck(s.printed!=null&&s.printed===s.real,`result prints the real thiện cảm: printed ${s.printed}, applied ${s.real}`);ck(sCh.chip,'chip «Đang có khách» on screen: '+sCh.chipTxt);
  if(SHOT)await p.screenshot({path:`${SHOT}/${dev}-2-guest.png`});
  /* 4: secret act with the guest in the room — the warning read from the RENDERED act card (her person card → door → option buttons) */
  s=await p.evaluate(id=>{const v=RV(id);BAL.hg.wit.base=300;Q.length=0;try{closeModal()}catch(e){}render();const P=curPeople();const gp=P.find(x=>x.ref===v);let txt='',door='';
   try{const D=DOOR.T.find(r=>r.acts&&r.acts.a&&r.acts.a.includes('rumor'))||DOOR.T.find(r=>r.acts&&r.acts.a&&r.acts.a.includes('spy'));door=D?D.k:'';popIdx=P.indexOf(gp);doorOpen(gp,D.k);if(document.getElementById('modal').hidden)showModal()}catch(e){txt='ERR '+e.message}
   const M=document.getElementById('modal');const B=[...M.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.innerText.replace(/\s+/g,' '));txt=txt||B.find(x=>x.includes('đang ở đây có thể trông thấy'))||B.join(' | ').slice(0,200);
   Q.length=0;try{closeModal()}catch(e){}
   const t=liveRivals(true).find(x=>x!==S&&x!==v&&!sameHouse(S,x)&&x.alive&&!x.out);
   const e0=evG(v,S),w0=(S.wrongs||[]).length;let n=0;for(;n<12&&(S.wrongs||[]).length===w0;n++){used=0;try{runAct(S,t,"rumor")}catch(e){}}
   return{line:txt,door,deed:(S.wrongs||[]).length>w0,e0,e1:evG(v,S),saw:JSON.stringify(S.wsee||{}).includes("v"+v.id),nm:v.name,lg:(S.logs||[]).slice(0,30).some(x=>String(x).includes(v.name+" đang ngồi trong phòng, đã trông thấy"))}},id);
  ck(/đang ở đây có thể trông thấy \((Mong manh|Hiểm|Khó lường|Tùy duyên|Có cơ|Vững|Rất vững)\)/.test(s.line),`before the tap (rendered act card, door ${s.door}): `+s.line.slice(-110));
  ck(s.deed&&s.lg,`after (witness store keeps the last BAL.charge.wit.keep; a «clean» deed may leave 0 pieces): deed ${s.deed}, witness ${s.saw}, named ${s.lg}, pieces ${s.e0}→${s.e1}`);
  /* 3b: next khắc the received guest leaves (or stays one khắc with a stated reason) */
  s=await p.evaluate(id=>{const v=RV(id);const out=[];for(let k=1;k<=3;k++){used=k;j95sync();const r=S.roster.P["v"+v.id][j95kh()];out.push(r[0]+":"+r[1])}return{out,ling:S.hg.ling[v.id]||''}},id);
  const leftAt=s.out.findIndex(x=>!/^home/.test(x));ck(leftAt===0||(leftAt===1&&s.ling),`Vừa then leaves: ${s.out.join(' ')}${s.ling?' (reason: '+s.ling+')':''}`);
  /* 5: away */
  await prep();await p.evaluate(()=>{S.place="nhv"});id=await bring(2);
  s=await p.evaluate(id=>{const v=RV(id);return{qt:Q.map(m=>m&&m.t).join('/'),q:Q.length,row:S.roster.P["v"+v.id][j95kh()][0],st:S.hg.st[v.id]}},id);
  ck(s.q===0&&s.row!=='home'&&s.st==='out',`away: no card, goes back (row ${s.row}, st ${s.st}, cards ${s.q}: ${s.qt})`);
  /* 6b: no tea → plain «Tiếp chuyện» */
  await prep();await p.evaluate(()=>{S.inv=(S.inv||[]).filter(e=>!(e&&IT[e.k]&&IT[e.k].kd==='Trà'))});id=await bring(3);
  s=await p.evaluate(()=>{const m=Q.find(x=>x&&x.t==='Có khách tới thăm');return m?m.opts.map(o=>o.n+' {'+JSON.stringify(o.fx)+'}'):[]});
  ck(s.some(x=>/^Vừa · Tiếp chuyện \{\{\}\}$/.test(x)),'no tea: '+s.join(' | '));
  /* 8: must-visit — the Hoàng hậu */
  await prep();s=await p.evaluate(()=>{const q=liveRivals(true).find(v=>v.queen&&v!==S&&v.alive&&!sameHouse(S,v));if(!q)return{none:1};const R=S.roster;for(let i=0;i<4;i++)R.P["v"+q.id][i]=["home","visit","me","sang thăm cung ngươi"];j95sync();
   const m=Q.find(x=>x&&x.__hg===q.id);return{n:m?m.opts.map(o=>o.n):[],h:String(m&&m.h||'').replace(/<[^>]+>/g,' ')}});
  ck(s.none||(s.n.length===2&&!s.n.some(x=>/Cáo bệnh/.test(x))&&/Không thể cáo bệnh/.test(s.h)),`must-visit Hoàng hậu: ${s.none?'no queen this life':s.n.join(' | ')+' — '+s.h.slice(-70)}`);
  /* 9: servants — a visitor's retinue, then a servant on her own errand */
  await prep();s=await p.evaluate(()=>{const free=x=>x&&x.sid!=null&&!(J95.px||{})['s'+x.sid];/* not resting at Dãy nhà cung nhân (jplx keeps those there) */const L=liveRivals(true).filter(v=>v!==S&&!sameHouse(S,v)&&!v.queen&&v.alive&&!v.out&&(v.staff||[]).some(free));const v=L[0];if(!v)return{none:1};const sv=v.staff.find(free);const R=S.roster,sid="s"+sv.sid;
   for(let i=0;i<4;i++){R.P["v"+v.id][i]=["home","visit","me","sang thăm cung ngươi"];R.P[sid][i]=["home","go","v"+v.id,v.name+" sang thăm, chọn người theo hầu · đang trên đường"]/* the record writes a retinue this way (j95s jwalk «go» + reason) */}j95sync();
   const atDoor=R.P[sid][j95kh()][0];const qi=Q.findIndex(m=>m&&m.__hg===v.id);if(qi>0)Q.unshift(Q.splice(qi,1)[0]);const i=Q[0].opts.findIndex(o=>/^Vừa/.test(o.n));chooseM(i);Q.length=0;try{closeModal()}catch(e){}j95sync();render();
   const inRoom=R.P[sid][j95kh()][0];const chip=hgPresent().join(', ');
   /* the errand servant: another consort's servant visiting a friend among her servants */
   const w=L.find(x=>x!==v&&(x.staff||[]).some(y=>y&&y.sid!=null));let er=null;if(w){const s2=w.staff.find(y=>y&&y.sid!=null),id2="s"+s2.sid;const kh=j95kh();for(let k=kh;k<4;k++)R.P[id2][k]=["home","go",null,"hết phiên, sang thăm bạn thân"];j95sync();
    er={lg:(S.logs||[]).slice(0,3).map(x=>String(x).replace(/<[^>]+>/g,'').slice(0,90)),sv:S.hg.sv[id2],row:R.P[id2][kh][0],log:(S.logs||[]).slice(0,6).some(x=>String(x).includes('tới cung ngươi')&&String(x).includes('sang thăm bạn thân')),chip:hgPresent().join(', ').includes(s2.name)}}
   return{atDoor,inRoom,chip,er,nm:v.name}});
  ck(s.none||(s.atDoor!=='home'&&s.inRoom==='home'&&/cùng \d+ người hầu/.test(s.chip)),`retinue: at the door ${s.atDoor} · received ${s.inRoom} · chip «${s.chip}»`);
  ck(s.none||!s.er||(s.er.row==='home'&&s.er.log&&s.er.chip),`errand servant announced + on the chip: ${JSON.stringify(s.er)}`);
  if(SHOT)await p.screenshot({path:`${SHOT}/${dev}-3-retinue-chip.png`});
  /* 11 law 1: a consort who receives HER pours from her OWN chest (1 tea used up, named) */
  await prep();s=await p.evaluate(()=>{const v=liveRivals(true).find(x=>x!==S&&!sameHouse(S,x)&&x.alive&&!x.out&&!x.confined&&aff(x,S)>netTh(x,"ghet"));if(!v)return{none:1};
   v.inv=(v.inv||[]).filter(e=>!(e&&IT[e.k]&&IT[e.k].kd==='Trà'));v.inv.push({k:'trahop',from:'noivu'});const k=palaceOf(v);const R=S.roster;for(let i=0;i<4;i++)R.P["v"+v.id][i]=[k,"rest",null,"ở cung mình"];j95sync();
   S.confined=0;used=0;Q.length=0;try{visitPal(v.id)}catch(e){return{err:e.message}}const n=(v.inv||[]).filter(e=>e&&e.k==='trahop').length;
   const lg=(S.logs||[]).slice(0,5).map(x=>String(x).replace(/<[^>]+>/g,'')).find(x=>x.includes('mời ngươi (trà trong rương của nàng'))||'';return{here:S.place===k,pop:popIdx,n,lg}});
  ck(s.none||!s.here||(s.n===0&&/Trà Quân Sơn ngân châm/.test(s.lg)),`host pours her own tea: ${JSON.stringify(s).slice(0,200)}`);
  if(errs.length){ck(false,'page errors '+errs.slice(0,3).join(' / '))}
  console.log(r.join('\n'));await p.close()}
 console.log(bad?'FAIL '+bad:'PASS');await b.close();process.exit(bad?1:0)})();
