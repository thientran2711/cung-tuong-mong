/* b-chain CA-B4 (MAIN 217, chain-audit 30/11: «Ban cung came back on two mornings of the same run after it was answered»; owner law 2/3,
   whole-group rule 3 «no card comes back after it is answered»). ONE ceremony per tenure as chủ vị (jbancung S.bcTen).
   A  solo life, DAYS days (default 30) of real day turns (endTurn chain via nextBuoi, every card answered with its first open option):
      «Ban cung» shows exactly once; FAMILY: no choice card (same pid / generator + title + arguments) comes back on the SAME day after it was answered.
   B  transient loss: a chủ vị whose ceremony is done loses her palace index (any cause) → palFix re-houses her → a move + log line, NO second card.
   C  co-op guest seat clash: the host's person (v.coop) holds her palace → the guest's person moves → NO second card.
   D  demoted below Tần, raised again → a NEW decree card (a new tenure, legit).
   E  old save (S.bcTen missing, already housed, no ceremony pending) → counted as held; a later re-housing gives no card.
   usage: node dev/test/b-chain-ca4.js [url] (default this worktree's index.html)   DAYS=30   Exit 1 on any FAIL. */
const {chromium}=require('playwright');const path=require('path');
const URL=process.argv[2]||'file://'+path.resolve(__dirname,'../../index.html');const DAYS=+process.env.DAYS||30;
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block'});const p=await ctx.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.setDefaultTimeout(0);
 await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
 await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof bcOdds==='function'&&typeof nfOn==='function',null,{timeout:0});await p.waitForTimeout(2000);
 await p.evaluate(()=>{window.T={seen:new Set(),ans:{},rep:[],bc:0};BAL.visit.cap=0;
  for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}try{localStorage.clear()}catch(e){}SLOT=3;window.__nlInner=1;window.__bot=1;document.getElementById('title').hidden=true;
  T.fresh=()=>{for(let i=0;i<60;i++){start();if(!isSrv()&&!(typeof isKc==="function"&&isKc())&&!(window.cycOn&&cycOn(S)))break}Q.length=0;S.rank=3;S.sung=60};
  T.see=()=>{for(const m of Q)if(m&&m.opts&&m.opts.length&&!T.seen.has(m)){T.seen.add(m);if(m.t==="Ban cung"){T.bc++;(T.bcl=T.bcl||[]).push({wk:wk(),rank:S.rank,ten:JSON.stringify(S.bcTen),pal:S.pal,opts:(m.opts||[]).map(o=>o.n).join("/")})}/* B-RV-8 R21 check 2: each show logged (day, rank, tenure, palace) so a 2nd show says if it is a new tenure (demote → raise = case D, legit) or a repeat */;
    const key=(m.pid||m.rk||'')+'|'+m.t+'|'+JSON.stringify(m.ra||'');if(T.ans[key]===wk())T.rep.push(key.slice(0,100)+' @wk '+wk());T.ans[key]=wk()}};
  T.drain=(max=80)=>{for(let n=0;n<max&&Q.length;n++){T.see();const m=Q[0];const o=m.opts||m.o;
    if(o&&o.length){let i=m.pid==="nfch"?o.findIndex(x=>x.n==="Thôi"):o.findIndex(x=>!x.off&&!/Cáo bệnh|Tiến cử|Thôi/.test(x.n||""));if(i<0)i=0;try{chooseM(i)}catch(e){Q.shift()}if(Q[0]===m)Q.shift()}else Q.shift()}};
  T.endDay=()=>{const d=wk();S.cyb=Object.assign(S.cyb||{},{lie:wk(),rk:wk(),rv:"lui"});let n=0;for(;n<12&&wk()===d;n++){T.drain();S.toMorning=0;used=4;S.buoi=B4L;nextBuoi();T.see()}T.drain();return wk()!==d};
  T.cards=()=>Q.filter(m=>m&&m.t==="Ban cung").length;
  T.turn=()=>{Q.length=0;palFix();palCeremony();const n=T.cards();Q.length=0;return n};
 });
 const res=[];const ok=(c,m)=>{res.push((c?'ok   ':'FAIL ')+m)};
 /* A */
 await p.evaluate(()=>T.fresh());let stuck=0;
 for(let d=0;d<DAYS;d++){const r=await p.evaluate(()=>S.dead||S.out?'stop':T.endDay()?'ok':'stuck');if(r==='stop')break;if(r==='stuck')stuck++;}
 const A=await p.evaluate(()=>({bcl:T.bcl||[],bc:T.bc,rep:T.rep,wk:wk(),pal:S.pal}));
 if(A.bc!==1)console.log('A Ban cung shows',JSON.stringify(A.bcl));ok(A.bc===1,`A ${A.wk} days solo: «Ban cung» shown ${A.bc}× (want 1)`);
 ok(!A.rep.length,`A family: answered choice cards back on the same day: ${A.rep.length}`+(A.rep.length?' '+A.rep.slice(0,4).join(' ; '):''));
 /* B C D E */
 const R=await p.evaluate(()=>{const o={};T.fresh();
  o.first=T.turn();/* the first decree */
  const h=S.pal;S.pal=null;o.B=T.turn();o.Bpal=S.pal!=null;
  /* C: co-op guest seat, the host's person in her palace */
  const W=window.COOPW;const keep={on:W.on,seat:W.seat,ctx:W.ctx};const v=rivals.find(x=>x.alive&&!x.out&&!x.queen);const vk={rank:v.rank,pal:v.pal,coop:v.coop};
  W.on=true;W.seat="b";W.ctx="b";v.coop=1;v.rank=3;v.pal=S.pal;let n=0;try{n=T.turn()}finally{W.on=keep.on;W.seat=keep.seat;W.ctx=keep.ctx;Object.assign(v,vk)}
  o.C=n;o.Cmoved=S.pal!=null&&S.pal!==v.pal;
  /* D */
  S.rank=2;T.turn();o.Dout=S.pal==null;S.rank=3;o.D=T.turn();
  /* E */
  delete S.bcTen;S.palCer=0;palFix();o.E1=S.bcTen;S.pal=null;o.E=T.turn();
  return o});
 ok(R.first===1,`first decree card: ${R.first}`);
 ok(R.B===0&&R.Bpal,`B transient loss → re-housed, «Ban cung» again: ${R.B} (want 0)`);
 ok(R.C===0,`C co-op guest clash → moved, «Ban cung» again: ${R.C} (want 0)`);
 ok(R.Dout&&R.D===1,`D demoted then raised → new decree card: ${R.D} (want 1)`);
 ok(R.E1===1&&R.E===0,`E old save counted as held (bcTen ${R.E1}), re-housing card: ${R.E} (want 0)`);
 ok(!errs.length,'page errors: '+errs.length+(errs.length?' '+errs.slice(0,3).join(' | '):''));
 console.log(res.join('\n'));const f=res.filter(x=>x.startsWith('FAIL')).length;console.log(f?`b-chain-ca4: ${f} FAIL`:'b-chain-ca4: PASS');await b.close();process.exit(f?1:0)})();
