/* E2-SUMMONS test (C play-test ★B43 + B40; jsummon.js, jrcv rcvResident): usage node dev/test/e2-summons.js [dev/index.html] [WxH]   exit 1 on FAIL
   1 (FIX r2, OD L1916 kept) a maid-road life: «Việc chủ sai» (err) and a master's order (cnvOrd) arrive as a NOTICE; at her next act end the answer
     card shows ONCE with the kit ✕ «Để sau» (the notice keeps its answer button); at the deadline, unanswered = Từ chối with its cost + ONE line naming
     the order and the cost; an order whose card cannot be built lapses with one line (why), nothing charged
   2 every receiver card (every RCVK kind that can be built for her + rcvHelp + cnvOrd + err) folds to ≤ 3 buttons, one per tier 0 · 1 · 2 (ev3Fold),
     every button names a cost or a gain (law 3); its VỪA keeps the hết lòng / qua loa variants (OD L2897)
   3 gate: no «ghé chơi cung» to a maid; no invitation from the palace she lives in (her master) — and the same gate for an NPC palace-mate (law 1)
   4 B40: «Có người đến» replies = ONE fixed button «Hầu chuyện» + the frame ✕; the result names the variant
   5 tap: answering the once-card runs the answer and the order is answered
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
  const L0=()=>S.logSeq||0;/* S.logs is newest first (j1 log unshift) */const logSince=n=>(S.logs||[]).slice(0,Math.max(0,(S.logSeq||0)-n)).map(x=>String(x&&x.h||x).replace(/<[^>]*>/g,"")).join(" | ");
  /* 1 err (FIX r2, OD L1916 kept): the notice first; at her next act end the card ONCE with ✕ «Để sau»; ✕ keeps the notice; at the deadline Từ chối + cost + ONE line */
  const later=c=>{const i=kitCancelIx(c);if(i>=0){Q.splice(Q.indexOf(c),1);const z=c.opts[i];if(z&&z.go)z.go()}return i};
  const tap=(c,re)=>{Q.splice(Q.indexOf(c),1);const z=c.opts.find(x=>re.test(String(x.n)));if(z){if(z.fx&&Object.keys(z.fx).length)apply(z.fx);if(z.go)z.go()}return !!z};
  const mine=o=>Q.filter(x=>x&&x.smOrd===o.id);
  S.srv.err={b:bid(),k:"vuon",n:"Ra Ngự hoa viên hái hoa cắm bình"};S.ordQ=[];Q.length=0;ptErrFrame();const tin0=S.tin;let l0=L0();const oe=S.ordQ[0];
  o.e1={q:S.ordQ.length,pop0:Q.length};ptTick();const c1=card();
  o.e1.card=!!c1&&c1.t;o.e1.tag=!!c1&&c1.smOrd===oe.id;o.e1.must=!!(c1&&c1.mustChoose);o.e1.left=S.ordQ.length;o.e1.opts=c1?fold(c1):null;o.e1.cx=c1?kitCancelIx(c1):null;o.e1.h=c1?String(c1.h).replace(/<[^>]*>/g,""):"";
  o.e1.later=c1?later(c1):-1;o.e1.leftAfterLater=S.ordQ.length;o.e1.notice=typeof kitNoticeList==="function"?null:null;
  ptTick();o.e1.again=mine(oe).length;/* shown once only */
  o.e1.panel=(()=>{try{const sp=ptPanel();return {facts:sp.facts.join(" | "),btn:(sp.opts||[]).map(x=>x.n+" ~ "+String(x.x||"")).join(" | ")}}catch(e){return String(e)}})();
  oe.due=ptNow();l0=L0();ptTick();o.e1.leftLate=S.ordQ.length;o.e1.dt=S.tin-tin0;o.e1.log=logSince(l0);o.e1.pop=mine(oe).length;
  /* 5 tap Từ chối on the once-card: the cost now, by her tap; the order is answered */
  S.srv.err={b:bid(),k:"vuon",n:"Mang canh sang Thượng thiện giám"};S.ordQ=[];Q.length=0;ptErrFrame();ptTick();{const c=card();const t1=S.tin;o.e5={card:!!c,tap:c?tap(c,/Từ chối/):false};o.e5.dt=S.tin-t1;o.e5.left=S.ordQ.length}
  /* 3 gone: the errand is past (S.srv.err cleared) → one line, nothing charged */
  S.srv.err={b:bid(),k:"vuon",n:"Mang kinh sang Phật đường"};S.ordQ=[];Q.length=0;ptErrFrame();const og=S.ordQ[0];S.srv.err=null;{const t1=S.tin;l0=L0();ptTick();o.g3={left:S.ordQ.length,dt:S.tin-t1,log:logSince(l0),pop:Q.length,gone:SM.stat.gone}}
  /* cnvOrd */const t=liveRivals(true).find(v=>v!==m&&v.alive&&!v.out);Q.length=0;S.ordQ=[];
  if(t){window.__j95boff=1;const dd=mkP("cnvOrd",{k:"spy",t:t.id});window.__j95boff=0;pushDil(dd,"Lệnh của "+m.name);o.c1={q:S.ordQ.length,pop:Q.length};const oc=S.ordQ[0];const tin1=S.tin;ptTick();const c=card();
   o.c1.tag=!!c&&!!oc&&c.smOrd===oc.id;o.c1.must=!!(c&&c.mustChoose);o.c1.opts=c?fold(c):null;o.c1.cx=c?kitCancelIx(c):null;o.c1.leftShown=S.ordQ.length;if(c)later(c);
   if(oc){oc.due=ptNow();l0=L0();ptTick();o.c1.left=S.ordQ.length;o.c1.dt=S.tin-tin1;o.c1.log=logSince(l0)}}
  /* 2 every receiver card: the RCVK kinds that build for her (asker = a consort of another palace, x by kind), rcvHelp */
  const as=liveRivals(true).filter(v=>v.alive&&!v.out&&v!==m&&!rcvResident(S,v));o.kinds={};
  const X={mediate:()=>{const f=liveRivals(true).find(v=>v!==as[0]&&v.alive);return f?key(f):null},facJoin:()=>null,blockf:()=>null};
  for(const k of Object.keys(RCVK)){const a=as[0];if(!a)break;let d=null;try{window.__j95boff=1;d=PEND.rcvAsk({k,a:key(a),x:X[k]?X[k]():null})}catch(e){o.kinds[k]={err:String(e).slice(0,80)};continue}finally{window.__j95boff=0}
   if(!d){o.kinds[k]=null;continue}const c={t:"t",h:d.t,opts:d.o,pid:"rcvAsk"};const raw=d.o.length;const f=fold(c);o.kinds[k]={raw,n:f.length,tiers:f.map(x=>x.t),names:f.map(x=>x.n),law3:f.every(x=>x.x.trim()||Object.keys(x.fx||{}).length)}}
  /* law 11: RCVK.witBribe (jcover, her witness bribe; buildable only after she saw a deed) — its slots, folded the same way */try{const W=RCVK.witBribe.opts(as[0],S).map(x=>({n:x.n,fx:x.fx,x:x.x,rs:x.i}));const c={t:"t",h:"x",opts:W,pid:"rcvAsk"};const f=fold(c);o.wit={tiers:f.map(x=>x.t),names:f.map(x=>x.n)}}catch(e){o.wit={err:String(e).slice(0,100)}}
  {const d=PEND.rcvHelp({a:as[0].id});if(d){const c={t:"t",h:d.t,opts:d.o,pid:"rcvHelp"};const raw=d.o.length;const f=fold(c);o.kinds.rcvHelp={raw,n:f.length,tiers:f.map(x=>x.t),names:f.map(x=>x.n)}}}
  /* 3 gate */o.g={callMaid:rcvAsk("call",as[0],S),invMaster:rcvAsk("invite",m,S),q:S.ordQ.length};
  const mate=liveRivals(true).find(v=>v.alive&&!v.out&&liveRivals(true).some(w=>w!==v&&w.alive&&!w.out&&sameHouse(v,w)));
  if(mate){const w=liveRivals(true).find(x=>x!==mate&&x.alive&&!x.out&&sameHouse(mate,x));o.g.npcMate=[RCVK.invite.ok(mate,w),RCVK.call.ok(mate,w)]}
  o.g.invOther=RCVK.invite.ok(as[0],S);
  /* 6 off switch: the old silent refusal */BAL.sm.on=false;S.srv.err={b:bid(),k:"vuon",n:"Ra Ngự hoa viên hái hoa cắm bình"};S.ordQ=[];Q.length=0;ptErrFrame();const tin2=S.tin;if(S.ordQ[0])S.ordQ[0].due=ptNow();ptTick();o.off={left:S.ordQ.length,dt:S.tin-tin2,pop:Q.length};BAL.sm.on=true;
  /* 4 B40 the visit replies */let v=as.find(x=>k61Named(x))||as[0];if(v&&!k61Named(v))try{k61Meet(v,"see",2)}catch(e){}/* the named case (a stranger gets «Lặng lẽ đáp lễ», another matter) */if(v){const R=gmReplies(v,null);o.gm={names:R.map(x=>String(x.n)),tiers:R.map(x=>x.tier),xs:R.map(x=>String(x.x||"").slice(0,80))};const mm={t:"Có người đến",h:"x",opts:R};o.gm.cx=kitCancelIx(mm);const hc=R.find(x=>x.n==="Hầu chuyện");if(hc){o.gm.var=hc.smVar;const n0=L0();try{if(hc.fx&&Object.keys(hc.fx).length)apply(hc.fx);hc.go&&hc.go()}catch(e){o.gm.goErr=String(e)}o.gm.res=logSince(n0)}}
 }catch(e){o.err=e.stack}return o});
 console.log(JSON.stringify(r).slice(0,3000));
 ok(r.srv,'a maid-road life',{m:r.m,err:r.err});
 ok(r.e1&&r.e1.q===1&&r.e1.pop0===0&&r.e1.card&&r.e1.tag&&!r.e1.must&&r.e1.left===1,'1 «Việc chủ sai»: a notice first; at her next act end its card shows (not forced) and the order stays',r.e1);
 ok(r.e1&&r.e1.opts&&r.e1.opts.filter(x=>x.n!=="Để sau").length===2&&r.e1.opts[0].t===0&&/Từ chối/.test(r.e1.opts[0].n)&&r.e1.opts[1].t===1&&r.e1.cx>=0,'1 its set: NHẸ Từ chối · VỪA Giúp (hết lòng / qua loa) + the kit ✕ «Để sau»',r.e1&&r.e1.opts);
 ok(r.e1&&/Trả lời trước .+; để quá hạn là coi như Từ chối \(.*Chủ tin/.test(r.e1.h),'1 law 3: the card says the deadline and the cost of letting it lapse',r.e1&&r.e1.h);
 ok(r.e1&&r.e1.later>=0&&r.e1.leftAfterLater===1&&r.e1.again===0,'1 ✕ «Để sau»: the notice stays (answer button in Tin báo), the card is shown ONCE',r.e1);
 ok(r.e1&&/Nghe lệnh/.test(r.e1.panel.btn)&&/quá hạn coi như Từ chối \(.*Chủ tin/.test(r.e1.panel.facts),'2 law 3: the 信 panel keeps the answer button and says «quá hạn coi như Từ chối (cost)»',r.e1&&r.e1.panel);
 ok(r.e1&&r.e1.leftLate===0&&r.e1.dt<0&&r.e1.pop===0&&/Quá hạn không đáp việc .+ sai \(Ra Ngự hoa viên.*\): coi như Từ chối — Chủ tin \d+ → \d+/.test(r.e1.log)&&(r.e1.log.match(/Quá hạn/g)||[]).length===1,'1 the deadline: Từ chối with its cost + ONE line naming the order and the cost (L1916)',r.e1);
 ok(r.e5&&r.e5.card&&r.e5.tap&&r.e5.dt<0&&r.e5.left===0,'5 tapping Từ chối on the once-card answers the order (cost by her tap)',r.e5);
 ok(r.g3&&r.g3.left===0&&r.g3.dt===0&&r.g3.pop===0&&/không còn nữa: việc ấy chỉ trong buổi chủ sai, buổi ấy đã qua\. Không tính là từ chối/.test(r.g3.log),'3 an order whose card cannot be built: one line names what lapsed and why, nothing charged',r.g3);
 ok(r.c1&&r.c1.q===1&&r.c1.pop===0&&r.c1.tag&&!r.c1.must&&r.c1.cx>=0&&r.c1.leftShown===1&&r.c1.left===0&&r.c1.dt<0&&/Quá hạn không đáp lệnh của .+: coi như Từ chối — .*Chủ tin/.test(r.c1.log),'1 master\'s order: notice → once-card with ✕ → deadline Từ chối + cost line',r.c1);
 ok(r.c1&&r.c1.opts&&r.c1.opts.filter(x=>x.n!=="Để sau").length===3&&r.c1.opts.filter(x=>x.n!=="Để sau").map(x=>x.t).join()==="0,1,2"&&/Từ chối/.test(r.c1.opts[0].n)&&/Giúp hết lòng/.test(r.c1.opts[1].n)&&/Mách lẻo/.test(r.c1.opts[2].n),'2 master\'s order: 4 answers → NHẸ Từ chối · VỪA Giúp hết lòng · NẶNG Mách lẻo',r.c1&&r.c1.opts);
 const K=Object.entries(r.kinds||{}).filter(([k,v])=>v&&!v.err);const bad=K.filter(([k,v])=>!(v.n<=3&&new Set(v.tiers).size===v.n&&v.tiers.every(t=>t===0||t===1||t===2)&&(v.law3!==false)));
 ok(K.length>=5&&!bad.length,`2 every receiver card she can get (${K.length} kinds) folds to ≤ 3, one per tier, law 3 face`,{bad,all:K.map(([k,v])=>k+":"+v.raw+"→"+v.n)});
 ok(r.wit&&String(r.wit.tiers)==="0,1"&&/Từ chối/.test(r.wit.names[0]),'2 law 11: «Lời mua chuộc» (witBribe) folds too: NHẸ Từ chối · VỪA Nhận bạc',r.wit);
 ok(r.g&&r.g.callMaid===""&&r.g.invMaster===""&&r.g.q===0&&r.g.invOther===true,'3 no «ghé chơi cung» to a maid, no invitation from her own palace; others still invite her',r.g);
 ok(!r.g||!r.g.npcMate||(r.g.npcMate[0]===false&&r.g.npcMate[1]===false),'3 law 1: an NPC palace-mate is never invited / visited in her own palace',r.g&&r.g.npcMate);
 ok(r.gm&&r.gm.names.filter(n=>n==="Hầu chuyện").length===1&&!r.gm.names.some(n=>/^(Hỏi han sức khỏe|Khen tài nghệ nàng|Chia sẻ bí mật)/.test(n))&&r.gm.names.length<=2&&!r.gm.names.includes("Khéo cáo lui")&&r.gm.var,'4 B40 «Có người đến»: ONE fixed button «Hầu chuyện» (variant on its face), no «Khéo cáo lui»',r.gm);
 ok(r.gm&&r.gm.res&&r.gm.res.includes(r.gm.var+':'),'4 law 2/3: the result names the variant that ran',r.gm&&r.gm.res);
 ok(r.off&&r.off.left===0&&r.off.dt<0&&r.off.pop===0,'6 mutant BAL.sm.on=0 = the old silent refusal (the check sees the difference)',r.off);
 ok(!errs.length,'no page errors',errs.slice(0,3));
 await b.close();const f=res.filter(x=>!x).length;console.log(f?`FAIL ${f}`:'ALL PASS');process.exit(f?1:0)})();
