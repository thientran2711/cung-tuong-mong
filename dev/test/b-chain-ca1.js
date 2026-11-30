/* b-chain CA-B1 (MAIN 217, chain-audit 30/11 §4: «Chọn người theo hầu» opened on EVERY first walk of the day, +2 taps; owner law 2 «NO MULTI-STEP
   CHAINS»): the walk takes the default at once — her thân cận when free — 0 taps; she changes it only on demand (the §42.2 notice chip «… · Đổi người»
   opens the SAME picker in change mode). Feature kept: any number of people, greyed reasons, «Đi một mình», gain/loss lines.
   W1 first walk of the day from her palace: no picker card, she is at the place, S.ent = today's pick = her free thân cận (else the most trusted free one) (auto)
   W2 the notice «entpick» is up with chipGo «Đổi người»; its go opens «Chọn người theo hầu» in change mode («Giữ những người này», no walk)
   W3 change mode: pick «Đi một mình» → S.ent.ids = [] and she does NOT move; the j95 record reason reads her pick
   W4 second walk the same day: no card; next day: the default again (auto)
   TAPS: the walk's extra taps before (LIVE) / after, counted from the cards a walk queues (a card = 2 taps: lift + ✓, kitHand §101).
   usage: node dev/test/b-chain-ca1.js [url]   Exit 1 on any FAIL. */
const {chromium}=require('playwright');const path=require('path');
const URL=process.argv[2]||'file://'+path.resolve(__dirname,'../../index.html');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block'});const p=await ctx.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.setDefaultTimeout(0);
 await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
 await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof j95sEntAsk==='function'&&typeof nfOn==='function',null,{timeout:0});await p.waitForTimeout(2000);
 const R=await p.evaluate(()=>{const o={};BAL.visit.cap=0;for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}try{localStorage.clear()}catch(e){}SLOT=3;window.__nlInner=1;document.getElementById('title').hidden=true;
  for(let i=0;i<60;i++){start();if(!isSrv()&&!(typeof isKc==="function"&&isKc())&&!(window.cycOn&&cycOn(S)))break}Q.length=0;quiet=false;S.rank=3;palFix();Q.length=0;S.palCer=0;
  const drain=()=>{for(let n=0;n<40&&Q.length;n++){const m=Q[0];if(m.opts&&m.opts.length){const i=m.opts.findIndex(x=>!x.off);try{chooseM(i<0?0:i)}catch(e){Q.shift()}if(Q[0]===m)Q.shift()}else Q.shift()}};
  const endDay=()=>{const d=wk();S.cyb=Object.assign(S.cyb||{},{lie:wk(),rk:wk(),rv:"lui"});for(let n=0;n<12&&wk()===d;n++){window.__bot=1;drain();S.toMorning=0;used=4;S.buoi=B4L;nextBuoi()}drain();window.__bot=0};
  endDay();S.buoi=0;used=0;S.place="home";Q.length=0;
  const places=Object.keys(MAPH.places).filter(k=>k!=="home"&&k!=="kn"&&k!=="dtd"&&(typeof accessOf!=="function"||(accessOf(S,k)||{ok:true}).ok));o.places=places.length;
  const k=places[0];o.k=k;const mine=j95sMine();o.mine=mine.map(x=>x.name+(x.close?"*":"")+(x.free?"":"(busy)"));o.closeFree=mine.filter(x=>x.close&&x.free).map(x=>x.id);if(!o.closeFree.length){const F=mine.filter(x=>x.free).sort((a,b)=>(b.s.loyal||0)-(a.s.loyal||0));if(F.length)o.closeFree=[F[0].id]}
  o.need=j95sEntNeed(k);try{goTo(k)}catch(e){o.err=e.message}
  o.cards=Q.map(m=>m&&m.t);o.picker=Q.filter(m=>m&&m.pid==="entpick").length;o.at=S.place;o.ent=S.ent&&{ids:S.ent.ids,auto:!!S.ent.auto};
  const N=typeof kitNoticeList==="function"?kitNoticeList().find(x=>x.id==="entpick"):null;o.note=N?{line:N.line,go:typeof N.go==="function",chipGo:!!N.chipGo,goLabel:N.goLabel}:null;
  /* W2 / W3 */
  if(o.picker){/* LIVE: the walk stopped on the card — count its taps, then answer «Lên đường» as the audit bot did */const m=Q[0];o.liveOpts=m.opts.map(x=>x.n);const g=m.opts.findIndex(x=>x.entGo);chooseM(g>=0?g:0);drain();o.atAfterLive=S.place}
  else if(N&&N.go){Q.length=0;N.go();const m=Q[0];o.chg=m&&{t:m.t,pid:m.pid,opts:m.opts.map(x=>x.n)};const at0=S.place;
   if(m){const i=m.opts.findIndex(x=>x.n==="Đi một mình");chooseM(i)}o.chgIds=S.ent&&S.ent.ids;o.stayed=S.place===at0;o.chgNote=(kitNoticeList().find(x=>x.id==="entpick")||{}).line}
  drain();
  /* W4: second walk same day, then next day */
  S.place="home";Q.length=0;const k2=places[1]||k;try{goTo(k2)}catch(e){}o.second=Q.filter(m=>m&&m.pid==="entpick").length;drain();
  endDay();S.buoi=0;used=0;S.place="home";Q.length=0;try{goTo(k)}catch(e){}o.next=Q.filter(m=>m&&m.pid==="entpick").length;o.nextEnt=S.ent&&{ids:S.ent.ids,auto:!!S.ent.auto};drain();
  return o});
 const res=[];const ok=(c,m)=>res.push((c?'ok   ':'FAIL ')+m);
 console.log(JSON.stringify(R));
 const taps=R.picker?2:0;
 ok(R.need,'the walk is a first departure of the day (the old picker gate holds)');
 ok(!R.picker&&R.at===R.k,`W1 no picker card on the walk, she is at ${R.k}: cards ${JSON.stringify(R.cards)}`);
 ok(R.ent&&R.ent.auto&&JSON.stringify(R.ent.ids)===JSON.stringify(R.closeFree),`W1 today's pick = her free thân cận (else the most trusted free one) ${JSON.stringify(R.closeFree)}: ${JSON.stringify(R.ent)}`);
 ok(R.note&&R.note.chipGo&&R.note.go&&R.note.goLabel==="Đổi người",`W2 notice chip «${R.note&&R.note.line} · ${R.note&&R.note.goLabel}»`);
 ok(R.chg&&R.chg.pid==="entpick"&&R.chg.opts.includes("Giữ những người này")&&R.chg.opts.includes("Đi một mình"),`W2 on demand: the same picker, change mode ${JSON.stringify(R.chg&&R.chg.opts)}`);
 ok(R.chgIds&&R.chgIds.length===0&&R.stayed,`W3 «Đi một mình» on demand: ids ${JSON.stringify(R.chgIds)}, no walk ${R.stayed} · chip «${R.chgNote}»`);
 ok(!R.second&&!R.next&&R.nextEnt&&R.nextEnt.auto,`W4 second walk ${R.second} cards, next day ${R.next} cards, default again ${JSON.stringify(R.nextEnt)}`);
 ok(!errs.length,'page errors: '+errs.length+(errs.length?' '+errs.slice(0,3).join(' | '):''));
 console.log(`TAPS walk extra: ${R.picker?`LIVE ${taps} (+ card «Chọn người theo hầu» ${JSON.stringify(R.liveOpts)})`:`0 (no card)`}`);
 console.log(res.join('\n'));const f=res.filter(x=>x.startsWith('FAIL')).length;console.log(f?`b-chain-ca1: ${f} FAIL`:'b-chain-ca1: PASS');await b.close();process.exit(f?1:0)})();
