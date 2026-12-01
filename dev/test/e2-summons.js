/* E2-SUMMONS test (C play-test ★B43 + B40; jsummon.js, jrcv rcvResident): usage node dev/test/e2-summons.js [dev/index.html] [WxH]   exit 1 on FAIL
   1 a maid-road life: «Việc chủ sai» (err) and a master's order (cnvOrd) reach their deadline UNANSWERED → the answer card is queued (mustChoose,
     no ✕), Chủ tin unchanged, no «coi như từ chối» line; the order leaves S.ordQ only as that card
   2 every receiver card (every RCVK kind that can be built for her + rcvHelp + cnvOrd + err) folds to ≤ 3 buttons, one per tier 0 · 1 · 2 (ev3Fold),
     every button names a cost or a gain (law 3); its VỪA keeps the hết lòng / qua loa variants (OD L2897)
   3 gate: no «ghé chơi cung» to a maid; no invitation from the palace she lives in (her master) — and the same gate for an NPC palace-mate (law 1)
   4 B40: «Có người đến» replies = ONE talk button + the frame ✕ (Thôi); the visitor is on her stage
   5 tap: answering the queued card runs the answer (Từ chối costs Chủ tin only now, by her tap)
   6 off switch BAL.sm.on=0 = the old deadline (silent «Từ chối») — the mutant must differ */
const {chromium}=require('./lib/dlgs-off').pw('off');const path=require('path');const U0=process.argv[2]||'dev/index.html';const URL=/^(https?|file):/.test(U0)?U0:'file://'+path.resolve(U0);
const [W,H]=(process.argv[3]||'755x1000').split('x').map(Number);
const res=[];const ok=(c,m,x)=>{res.push(!!c);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x).slice(0,600):''))};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:W,height:H}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(/\.(webp|png|jpg|mp3|ogg|mp4|webm)$/,r=>r.abort());
 await p.addInitScript(()=>addEventListener('DOMContentLoaded',()=>{try{BAL.stp.on=0;BAL.evc.on=0}catch(e){}}));
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.__ctmBuilt===1||typeof start==="function",null,{timeout:90000}).catch(()=>{});
 const r=await p.evaluate(()=>{const o={};try{
  localStorage.clear();document.getElementById('title').hidden=true;for(let k=0;k<60;k++){window.__nlInner=1;start();window.__nlInner=0;if(isSrv())break}if(!isSrv()){try{srvInit();deal()}catch(e){}}
  o.srv=isSrv();if(!o.srv)return o;Q.length=0;S.mg=0;const m=srvM();o.m=m&&m.name;
  const card=()=>Q[Q.length-1];const fold=c=>{ev3Fold(c);return c.opts.map(x=>({n:String(x.n).replace(/<[^>]*>/g,""),t:x.tier,x:String(x.x||"").replace(/<[^>]*>/g,""),fx:x.fx}))};
  const L0=()=>(S.logs||[]).length;const logSince=n=>(S.logs||[]).slice(n).map(x=>String(x&&x.h||x).replace(/<[^>]*>/g,"")).join(" | ");
  /* 1 err at its deadline */
  S.srv.err={b:bid(),k:"vuon",n:"Ra Ngự hoa viên hái hoa cắm bình"};S.ordQ=[];ptErrFrame();const tin0=S.tin;let l0=L0();
  o.e1={q:S.ordQ.length};S.ordQ[0].due=ptNow();Q.length=0;ptTick();const c1=card();
  o.e1.left=S.ordQ.length;o.e1.card=!!c1&&c1.t;o.e1.must=!!(c1&&c1.mustChoose);o.e1.dt=S.tin-tin0;o.e1.log=logSince(l0);o.e1.opts=c1?fold(c1):null;o.e1.cx=c1?kitCancelIx(c1):null;
  /* 5 tap Từ chối on it: the cost now, by her tap */if(c1){const t1=S.tin;const z=c1.opts.find(x=>/Từ chối/.test(x.n));Q.length=0;if(z){if(z.fx&&Object.keys(z.fx).length)apply(z.fx);z.go()}o.e1.tap=S.tin-t1}/* the dialog runner applies fx, then go */
  /* cnvOrd */const t=liveRivals(true).find(v=>v!==m&&v.alive&&!v.out);Q.length=0;S.ordQ=[];
  if(t){window.__j95boff=1;const dd=mkP("cnvOrd",{k:"spy",t:t.id});window.__j95boff=0;pushDil(dd,"Lệnh của "+m.name);o.c1={q:S.ordQ.length,pop:Q.length};const tin1=S.tin;l0=L0();S.ordQ[0].due=ptNow();ptTick();const c=card();
   o.c1.left=S.ordQ.length;o.c1.must=!!(c&&c.mustChoose);o.c1.dt=S.tin-tin1;o.c1.log=logSince(l0);o.c1.opts=c?fold(c):null}
  /* 2 every receiver card: the RCVK kinds that build for her (asker = a consort of another palace, x by kind), rcvHelp */
  const as=liveRivals(true).filter(v=>v.alive&&!v.out&&v!==m&&!rcvResident(S,v));o.kinds={};
  const X={mediate:()=>{const f=liveRivals(true).find(v=>v!==as[0]&&v.alive);return f?key(f):null},facJoin:()=>null,blockf:()=>null};
  for(const k of Object.keys(RCVK)){const a=as[0];if(!a)break;let d=null;try{window.__j95boff=1;d=PEND.rcvAsk({k,a:key(a),x:X[k]?X[k]():null})}catch(e){o.kinds[k]={err:String(e).slice(0,80)};continue}finally{window.__j95boff=0}
   if(!d){o.kinds[k]=null;continue}const c={t:"t",h:d.t,opts:d.o,pid:"rcvAsk"};const raw=d.o.length;const f=fold(c);o.kinds[k]={raw,n:f.length,tiers:f.map(x=>x.t),names:f.map(x=>x.n),must:!!c.mustChoose,law3:f.every(x=>x.x.trim()||Object.keys(x.fx||{}).length)}}
  {const d=PEND.rcvHelp({a:as[0].id});if(d){const c={t:"t",h:d.t,opts:d.o,pid:"rcvHelp"};const raw=d.o.length;const f=fold(c);o.kinds.rcvHelp={raw,n:f.length,tiers:f.map(x=>x.t),names:f.map(x=>x.n),must:!!c.mustChoose}}}
  /* 3 gate */o.g={callMaid:rcvAsk("call",as[0],S),invMaster:rcvAsk("invite",m,S),q:S.ordQ.length};
  const mate=liveRivals(true).find(v=>v.alive&&!v.out&&liveRivals(true).some(w=>w!==v&&w.alive&&!w.out&&sameHouse(v,w)));
  if(mate){const w=liveRivals(true).find(x=>x!==mate&&x.alive&&!x.out&&sameHouse(mate,x));o.g.npcMate=[RCVK.invite.ok(mate,w),RCVK.call.ok(mate,w)]}
  o.g.invOther=RCVK.invite.ok(as[0],S);
  /* 6 off switch: the old silent refusal */BAL.sm.on=false;S.srv.err={b:bid(),k:"vuon",n:"Ra Ngự hoa viên hái hoa cắm bình"};S.ordQ=[];Q.length=0;ptErrFrame();const tin2=S.tin;if(S.ordQ[0])S.ordQ[0].due=ptNow();ptTick();o.off={left:S.ordQ.length,dt:S.tin-tin2,pop:Q.length};BAL.sm.on=true;
  /* 4 B40 the visit replies */const v=as.find(x=>k61Named(x))||as[0];if(v){const R=gmReplies(v,null);o.gm={names:R.map(x=>String(x.n)),tiers:R.map(x=>x.tier)};const mm={t:"Có người đến",h:"x",opts:R};o.gm.cx=kitCancelIx(mm)}
 }catch(e){o.err=e.stack}return o});
 console.log(JSON.stringify(r).slice(0,3000));
 ok(r.srv,'a maid-road life',{m:r.m,err:r.err});
 ok(r.e1&&r.e1.q===1&&r.e1.left===0&&r.e1.card&&r.e1.must&&r.e1.dt===0&&!/coi như từ chối|thoái thác/.test(r.e1.log),'1 «Việc chủ sai» at its deadline: the card is queued (must choose), Chủ tin unchanged, no silent refusal',r.e1);
 ok(r.e1&&r.e1.opts&&r.e1.opts.length===2&&r.e1.opts[0].t===0&&/Từ chối/.test(r.e1.opts[0].n)&&r.e1.opts[1].t===1&&r.e1.cx===-1,'1 its set: NHẸ Từ chối · VỪA Giúp (hết lòng / qua loa) — no ✕',r.e1&&r.e1.opts);
 ok(r.e1&&r.e1.tap<0,'5 Từ chối costs Chủ tin only by her tap',r.e1&&r.e1.tap);
 ok(r.c1&&r.c1.q===1&&r.c1.pop===0&&r.c1.left===0&&r.c1.must&&r.c1.dt===0&&!/coi như từ chối/.test(r.c1.log),'1 master\'s order: a notice first, at its deadline the card (must choose), Chủ tin unchanged',r.c1);
 ok(r.c1&&r.c1.opts&&r.c1.opts.length===3&&r.c1.opts.map(x=>x.t).join()==="0,1,2"&&/Từ chối/.test(r.c1.opts[0].n)&&/Giúp hết lòng/.test(r.c1.opts[1].n)&&/Mách lẻo/.test(r.c1.opts[2].n),'2 master\'s order: 4 answers → NHẸ Từ chối · VỪA Giúp hết lòng · NẶNG Mách lẻo',r.c1&&r.c1.opts);
 const K=Object.entries(r.kinds||{}).filter(([k,v])=>v&&!v.err);const bad=K.filter(([k,v])=>!(v.n<=3&&new Set(v.tiers).size===v.n&&v.tiers.every(t=>t===0||t===1||t===2)&&v.must&&(v.law3!==false)));
 ok(K.length>=5&&!bad.length,`2 every receiver card she can get (${K.length} kinds) folds to ≤ 3, one per tier, must choose, law 3 face`,{bad,all:K.map(([k,v])=>k+":"+v.raw+"→"+v.n)});
 ok(r.g&&r.g.callMaid===""&&r.g.invMaster===""&&r.g.q===0&&r.g.invOther===true,'3 no «ghé chơi cung» to a maid, no invitation from her own palace; others still invite her',r.g);
 ok(!r.g||!r.g.npcMate||(r.g.npcMate[0]===false&&r.g.npcMate[1]===false),'3 law 1: an NPC palace-mate is never invited / visited in her own palace',r.g&&r.g.npcMate);
 ok(r.gm&&r.gm.names.filter(n=>/^(Hỏi han sức khỏe|Khen tài nghệ nàng|Chia sẻ bí mật)$/.test(n)).length<=1&&r.gm.names.length<=2&&!r.gm.names.includes("Khéo cáo lui"),'4 B40 «Có người đến»: one talk button, no «Khéo cáo lui» (the frame ✕ closes)',r.gm);
 ok(r.off&&r.off.left===0&&r.off.dt<0&&r.off.pop===0,'6 mutant BAL.sm.on=0 = the old silent refusal (the check sees the difference)',r.off);
 ok(!errs.length,'no page errors',errs.slice(0,3));
 await b.close();const f=res.filter(x=>!x).length;console.log(f?`FAIL ${f}`:'ALL PASS');process.exit(f?1:0)})();
