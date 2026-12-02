/* E2-HOME-GUEST-5 (r5, RV-E2-49 1–2): the ONE-CHOKEPOINT gate test. usage: node dev/test/home-guest-r5-gate.js <index.html> [fold|ipad|both]
   One visitor at her palace = at most ONE visit card per buổi, whatever road made it. Counter (independent of hgCardOf / hgRoads / HG.cm):
   every card that reaches the head of the queue after the full showModal chain (drawn, or waiting for her face in the jdfv scene) and is about the
   visitor — the hg card (__hg) or a card with her kit portrait — counted ONCE per object, per buổi. Each case is built from the game's own roads:
   A  jagent deed visit (S.ag.pend + record row «home, ag_talk, me») → agWatch → jplrule retitles «Người bên cạnh» at birth          (RV-E2-49 1)
   B  her own card (j24 «Có người đến») drawn, then taken out of the queue unanswered by another road, then the gate runs again          (RV-E2-49 2)
   B2 the same while her row still says «home» (her own card came before the gate)                                                          (RV-E2-49 2)
   C2 an hg card of buổi N drawn in buổi N+1 while she is still in her own palace, then she comes at khắc 1                             (RV-E2-49 2)
   C  an hg card queued in buổi N is still in the queue when buổi N+1 starts with her at the door again (endTurn sets S.buoi first)   (RV-E2-49 2)
   D  the jdayq tap park (DQ.park: Q emptied during a tap) while the gate runs, then the park returns                                    (RV-E2-49 2)
   E  the hg card answered (received), then her own visit card arrives in the same buổi                                                  (RV-E2-49 2)
   PASS = 1 card per case per device. */
const {chromium}=require('playwright');const path=require('path');const [,,U0,DV]=process.argv;
const DEVS=(DV&&DV!=='both')?[DV]:['fold','ipad'];
(async()=>{const b=await chromium.launch();let bad=0;const out=[];
 for(const dev of DEVS){const p=await b.newPage({viewport:dev==='ipad'?{width:1180,height:820}:{width:755,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  await p.route(/\.(webp|png|jpg|mp3|ogg|mp4|webm)$/,r=>r.abort());await p.goto('file://'+path.resolve(U0),{waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);
  await p.evaluate(()=>{window.__bot=1;localStorage.clear();document.getElementById('title').hidden=true;window.__nlInner=1;for(let k=0;k<400;k++){start();if(!isSrv()&&!S.out)break}});
  for(let i=0;i<30;i++){const gone=await p.evaluate(()=>{const r=document.getElementById('kmrew');if(r)r.remove();const bt=[...document.querySelectorAll('button')].find(x=>/Vào cung ngay/.test(x.textContent||'')&&x.offsetParent);if(bt)bt.click();return !/Sửa soạn nhập cung/.test(document.body.innerText)});if(gone)break;await p.waitForTimeout(300)}
  await p.evaluate(()=>{try{BAL.df.faceWaitMs=150}catch(e){}window.__e68off=1;try{BAL.evc.on=0}catch(e){}
   const C=window.__G={seen:{}};const por=m=>{try{if(m.__hg!=null)return m.__hg;const w=m.who;return w&&Array.isArray(w.w)&&w.w[0]==='r'?w.w[1]:null}catch(e){return null}};
   const sm=showModal;showModal=function(){const r=sm.apply(this,arguments);try{const m=Q[0];if(m&&C.v!=null&&por(m)===C.v){const L=C.seen[j95key()]=C.seen[j95key()]||[];if(!L.includes(m))L.push(m)}}catch(e){}return r};window.showModal=showModal;
   window.__clr=()=>{for(let k=0;k<20&&Q.length;k++){try{closeModal()}catch(e){Q.shift()}}Q.length=0;try{closeModal()}catch(e){}};
   window.__fresh=n=>{__clr();if(S.place!=='home')try{goTo('home')}catch(e){}S.place='home';S.hg=null;used=0;try{j95sync()}catch(e){}__clr();S.hg=null;
    const L=liveRivals(true).filter(v=>v!==S&&!sameHouse(S,v)&&!v.queen&&v.alive&&!v.out&&!v.confined);const v=L[n%L.length];
    for(const x of L)for(let q=0;q<4;q++)S.roster.P['v'+x.id][q]=[palaceOf(x),'rest',null,'ở cung mình'];C.v=v.id;C.seen={};return v};
   window.__home=(v,act,t)=>{const R=S.roster;for(let q=j95kh();q<4;q++)R.P['v'+v.id][q]=['home',act||'visit',t===undefined?'me':t,'sang thăm cung ngươi']};
   window.__tap=async()=>{showModal();for(let w=0;w<30;w++){const M=document.getElementById('modal');if(!M.hidden)break;await new Promise(r=>setTimeout(r,100));showModal()}
    const M=document.getElementById('modal');if(M.hidden)return'hidden';const B=[...M.querySelectorAll('.opt[data-m]')].filter(x=>x.offsetParent&&!x.disabled);
    const vb=B.find(x=>/Vừa|Tiếp|Mời/.test(x.innerText))||B[0];if(!vb){try{closeModal()}catch(e){}return'closed'}vb.click();await new Promise(r=>setTimeout(r,80));return'tap'};
   window.__n=()=>{let n=0;for(const k in C.seen)n+=C.seen[k].length;return n};
   window.__list=()=>Object.entries(C.seen).map(([k,L])=>k+': '+L.map(m=>'«'+m.t+'»'+(m.__hg!=null?'(hg)':'')).join(' + ')).join(' / ')});
  const run=async(nm,fn,n)=>{const r=await p.evaluate(fn,n);const ok=r.n===1;if(!ok)bad++;out.push(`${ok?'ok  ':'FAIL'} ${dev} ${nm}: ${r.v} — visit cards ${r.n} ${r.l}${r.x?' · '+r.x:''}`)};
  for(let n=0;n<3;n++){
   await run('A jagent deed visit («Người bên cạnh» road)',async n=>{const v=__fresh(n);const R=S.roster,kh=j95kh();
    (S.ag=S.ag||{}).pend=S.ag.pend||[];S.ag.pend.push({key:R.key,id:'v'+v.id,vid:v.id,k:'talk',kd:'',t:'me',kh,k1:kh,pl:'home',act:'trò chuyện với',why:'muốn trò chuyện'});__home(v,'ag_talk');
    j95sync();await new Promise(r=>setTimeout(r,60));showModal();await __tap();j95sync();showModal();await __tap();return{v:v.name,n:__n(),l:__list()}},n);
   await run('B own card drawn, then taken out unanswered',async n=>{const v=__fresh(n);__home(v);j95sync();__clr();S.hg=null;__home(v);j95sync();
    const c=AP_MK.apSorry({who:v});Q.unshift(c);showModal();await new Promise(r=>setTimeout(r,300));showModal();
    const i=Q.indexOf(c);if(i>=0)Q.splice(i,1);try{const M=document.getElementById('modal');M.hidden=true}catch(e){}/* another road took it */
    j95sync();showModal();await __tap();j95sync();showModal();return{v:v.name,n:__n(),l:__list(),x:'st '+(S.hg&&S.hg.st[v.id])}},n);
   await run('B2 own card up while she sits at home, taken out unanswered',async n=>{const v=__fresh(n);__home(v);const c=AP_MK.apSorry({who:v});Q.unshift(c);j95sync();
    showModal();await new Promise(r=>setTimeout(r,300));showModal();const i=Q.indexOf(c);if(i>=0)Q.splice(i,1);try{document.getElementById('modal').hidden=true}catch(e){}/* another road took it */
    j95sync();showModal();await __tap();j95sync();showModal();await __tap();return{v:v.name,n:__n(),l:__list(),x:'st '+(S.hg&&S.hg.st[v.id])}},n);
   /* r6 (RV-E2-57 §7 C2 setup race): the NPC day plan (jagent / jagday) rewrote the visitor's khắc-1 row before she could come («ag_cx3:staffHoi»,
      «go v7») → no card due, a random miss. The case pins her row: the NPC planner is off for this case only (window.__agOff, jagent agLive) and
      her own pending deeds are cleared, so the row the case writes is the row the gate reads. */
   await run('C2 hg card of buổi N drawn in buổi N+1 before she comes again',async n=>{window.__agOff=1;try{const v=__fresh(n);try{S.ag.pend=(S.ag.pend||[]).filter(p=>p&&p.vid!==v.id)}catch(e){}__home(v);j95sync();if(!Q.some(m=>m&&m.__hg===v.id))return{v:v.name,n:-1,l:'no hg card made'};
    const b0=S.buoi||0;S.buoi=(b0+1)%4;used=0;try{placeWhere()}catch(e){}const R=S.roster;R.P['v'+v.id][0]=[palaceOf(v),'rest',null,'ở cung mình'];for(let q=1;q<4;q++)R.P['v'+v.id][q]=['home','visit','me','sang thăm cung ngươi'];
    j95sync();showModal();await __tap();used=1;j95sync();for(let k=0;k<8&&Q.length;k++){showModal();await __tap();j95sync()}return{v:v.name,n:__n(),l:__list()}}finally{window.__agOff=0}},n);
   await run('C hg card carried into the next buổi',async n=>{const v=__fresh(n);__home(v);j95sync();const hg=Q.find(m=>m&&m.__hg===v.id);
    if(!hg)return{v:v.name,n:-1,l:'no hg card made'};const b0=S.buoi||0;S.buoi=(b0+1)%4;used=0;try{placeWhere()}catch(e){}try{j95sync()}catch(e){}__home(v);j95sync();
    showModal();await __tap();j95sync();showModal();await __tap();j95sync();showModal();return{v:v.name,n:__n(),l:__list()}},n);
   await run('D tap park while the gate runs',async n=>{const v=__fresh(n);__home(v);j95sync();if(!Q.some(m=>m&&m.__hg===v.id))return{v:v.name,n:-1,l:'no hg card made'};
    DQ.park=Q.slice();Q.length=0;j95sync();dqUnpark();showModal();await __tap();j95sync();showModal();return{v:v.name,n:__n(),l:__list()}},n);
   await run('E hg answered, then her own card in the same buổi',async n=>{const v=__fresh(n);__home(v);j95sync();showModal();await __tap();
    const c=AP_MK.apSorry({who:v});if(c)Q.push(c);j95sync();showModal();await __tap();showModal();return{v:v.name,n:__n(),l:__list(),x:'st '+(S.hg&&S.hg.st[v.id])}},n)}
  if(errs.length){bad++;out.push(`FAIL ${dev} page errors: ${errs.slice(0,3).join(' / ')}`)}
  await p.close()}
 console.log(out.join('\n'));console.log(bad?'FAIL '+bad:'PASS');await b.close();process.exit(bad?1:0)})();
