/* ================= jsummon: E2-SUMMONS (C play-test 01/12 ★B43 + B40; laws 1, 2, 3, 6b, 11) =================
   ★B43 — every summons / invitation / request / master's order that waits for HER answer (jptime S.ordQ: cnvOrd «Nghe lệnh», err «Việc chủ sai»,
   rcvAsk «ghé chơi / mời sang chơi / kết giao / phe …», rcvHelp «Lời nhờ», rcvJudge, maidAccMe …) used to live only as a Tin báo line; after
   BAL.ptime.ansK khắc (2) ptOrdTick ran its «Từ chối» silently («… quá hạn không đáp: coi như từ chối», Chủ tin −10/−15 for a master's order).
   A play-tester who answers every pop-up never saw one of them as a choice → Chủ tin 47 → 25, promotion blocked (B66).
   (1) DELIVERY: an order whose deadline comes is NOT counted against her: its answer card is queued as a pop-up (must choose, no ✕) at that moment,
       built the same way the notice's «Nghe lệnh / Xem lời nhờ» opens it (jptime ptOrdMk). A refusal only ever comes from HER tap.
   (2) ONE FLAT SET (law 2): the receiver answers (OD L1876 4 slots: hết lòng · qua loa · từ chối · mách lẻo / phá ngầm) fold into ≤ 3 tier buttons
       NHẸ = từ chối · VỪA = nhận lời (hết lòng, or qua loa when she cannot pay its Sức: the variant runs, its name is logged — OD L2897) · NẶNG = mách lẻo.
       The fold is the EV-CHOICE3 engine (jev3 ev3Tier), keyed by the slot tag `rs` the receiver cards carry (jrcv PEND.rcvAsk / rcvHelp, j42 cnvPend,
       jptime ptErrCard). NPC receivers keep rcvPick over the SAME slots (law 1: the yes variant they pick is theirs).
   (3) gate (jrcv rcvResident): no «ghé chơi cung» to a maid, no invitation to the palace she lives in (her and NPC receivers alike).
   B40 — «Có người đến» (jgreet gmReplies): Hỏi han / Khen tài nghệ / Chia sẻ bí mật = the same result kind (thiện cảm +) → ONE button
       (its variant chosen at the tap: the surest gain, then no risk, rotating among equals so the result reads differently); «Khéo cáo lui» (no effect,
       law 3) leaves: the frame ✕ closes the card. The visitor stands on her stage while the card is up (law 6b): she is put in the place's people like a visitor.
   BAL.sm.on = the switch (scan mutant). Numbers: none typed here (law 4) — every cost / odds is the option's own. ================================ */
BAL.sm={on:true};
function smOn(){return !!(BAL.sm&&BAL.sm.on)}
window.SM={stat:{due:0,fold:0,gm:0,gone:0}};
/* ---- (1) delivery at the deadline ---- */
function smDue(o){ptOrdDrop(o);PT.landing=1;let d=null;try{if(o.pid==="err"){d=ptErrCard();if(d)Q.push({t:"Việc chủ sai",who:d.who,h:d.t,opts:d.o,mustChoose:1,pid:"err"})}
  else{PT.opening=o;try{d=ptOrdMk(o)}finally{PT.opening=null}if(d){pushDil(d,o.title);const m=Q.find(x=>x&&x.h===d.t&&x.opts===d.o);if(m)m.mustChoose=1}}}
 catch(e){console.error("jsummon due",e)}finally{PT.landing=0}
 if(d){SM.stat.due++;try{log(`<span class="kpt">${ptOrdIs(o)?`${o.byNm} cho gọi ngươi`:`${o.byNm} sai người sang`}: đến lúc phải trả lời.</span>`)}catch(e){}}
 else{SM.stat.gone++}/* the matter is gone (the person in it died / left): no refusal, no line */
 try{ptIcon()}catch(e){}return !!d}
(function(){if(typeof ptOrdTick!=="function"||typeof ptOrdMk!=="function")return;const t0=ptOrdTick;
 ptOrdTick=function(){try{if(smOn()&&S&&!S.dead&&Array.isArray(S.ordQ)&&S.ordQ.length){const now=ptNow();for(const o of S.ordQ.slice())if(now>=o.due)smDue(o)}}catch(e){console.error("jsummon tick",e)}
  return t0.apply(this,arguments)}})();
/* ---- (2) the receiver answers as ONE flat set ---- */
/* two slot-1 answers are NOT the «qua loa» of slot 0 (keep every feature, law 2): «Hẹn để sau» (fac cards) = not now, the same result kind as
   «Từ chối» → its NHẸ variant (picked when she likes the asker: keeps the friend warm; else «Từ chối» with its Danh); «Nhường bề trên» (a duel from a
   higher one) = its own act → NHẸ Từ chối · VỪA Nhường bề trên · NẶNG Nhận lời thách đấu */
const SM_SOFT=/^Hẹn để sau$/,SM_OWN=/^Nhường bề trên$/;
function smFold(O){O=O.filter(Boolean);const nm=c=>ev3Pl(c.n);let N0=O.filter(c=>c.rs===2),Y=O.filter(c=>c.rs===0||c.rs===1),K=O.filter(c=>c.rs===3);const rest=O.filter(c=>c.rs==null);
 const soft=Y.filter(c=>c.rs===1&&SM_SOFT.test(nm(c))),own=Y.filter(c=>c.rs===1&&SM_OWN.test(nm(c)));Y=Y.filter(c=>!soft.includes(c)&&!own.includes(c));N0=N0.concat(soft);
 const asker=()=>{try{const it=Q.find(m=>m&&m.opts===O)||null;const w=it&&it.who&&it.who.w;return w&&w[0]==="r"?RV(w[1]):null}catch(e){return null}};
 const R=[];if(N0.length)R.push(ev3Tier(null,0,N0,L=>{const sf=L.find(c=>SM_SOFT.test(nm(c))),no=L.find(c=>c.rs===2);if(!sf)return no;const a=asker();return a&&aff(S,a)>0&&ev3Can(sf)?sf:no||sf}));
 if(own.length)R.push(ev3Tier(null,1,own));
 if(Y.length)R.push(ev3Tier(null,own.length?2:1,Y,L=>{const f=L.find(c=>c.rs===0);return f&&ev3Can(f)?f:L.find(c=>c.rs===1)||f}));
 if(K.length)R.push(ev3Tier(null,2,K));SM.stat.fold++;return R.filter(Boolean).concat(rest)}
(function(){if(typeof ev3Hand!=="function")return;const h0=ev3Hand;
 ev3Hand=function(m,O){try{if(smOn()&&Array.isArray(O)&&O.some(c=>c&&c.rs!=null)){if(m)m.mustChoose=1/* her answer is due: no ✕ that drops it unanswered */;return smFold(O)}}catch(e){console.error("jsummon fold",e)}
  return h0.apply(this,arguments)}})();
/* (3b) the same family (law 11): a consort «sang cung ngươi thăm hỏi» (j21 placeWhere → NPW callMe) never calls on a MAID — she has no palace of her own */
(function(){try{const R=typeof NPW!=="undefined"&&NPW.reg&&NPW.reg.callMe;if(!R||typeof R.who!=="function")return;const w0=R.who;
 R.who=function(){if(smOn()&&typeof isSrv==="function"&&isSrv())return[];return w0.apply(this,arguments)}}catch(e){console.error("jsummon callMe",e)}})();
/* ---- B40: «Có người đến» replies ---- */
const SM_TALK=/^(Hỏi han sức khỏe|Khen tài nghệ nàng|Chia sẻ bí mật)$/;
function smTalkPick(L){const od=c=>ev3Od(c),best=Math.max(...L.map(od));let E=L.filter(c=>od(c)>=best);const safe=E.filter(c=>!c.risk&&!/nắm thóp/.test(String(c.x||"")));if(safe.length)E=safe;
 return E[((S&&S.logSeq)||0)%E.length]}
(function(){if(typeof gmReplies!=="function")return;const r0=gmReplies;
 gmReplies=function(v,G){const R=r0.apply(this,arguments);try{if(!smOn()||!Array.isArray(R))return R;const T=R.filter(c=>c&&SM_TALK.test(ev3Pl(c.n)));let out=R;
  if(T.length>=2){const i=R.indexOf(T[0]);out=R.filter(c=>!T.includes(c));out.splice(i,0,ev3Tier(null,0,T,smTalkPick))}
  out=out.filter(c=>!(c&&ev3Pl(c.n)==="Khéo cáo lui"&&!(c.fx&&Object.keys(c.fx).length)))/* no effect (law 3): the frame ✕ closes the card (panel and focus scene both draw it) */;SM.stat.gm++;return out}catch(e){console.error("jsummon gm",e);return R}}})();
/* B40 law 6b: the visitor of a «Có người đến» card stands on HER stage (the place's people) while the card is up — the agents' meeting finds both
   at one place, but her stage list (S.visit.people) may not hold the visitor (the maid road: she stands in her mistress's palace) */
function smVisitorIn(m){try{if(!smOn()||!m||m.t!=="Có người đến"||!m.who||!m.who.w||m.who.w[0]!=="r"||!S||!S.visit||!Array.isArray(S.visit.people))return false;
 const v=RV(m.who.w[1]);if(!v||!v.alive||v.out)return false;/* the place record first (the stage is redrawn from it: j95 / placeWhere), then her stage list */try{if(S.where&&S.place){S.where[v.id]=S.place;if(typeof seeLoc==="function")seeLoc(v,S.place)}}catch(e){}if(S.visit.people.some(p=>p&&p.ref===v))return false;const m0=typeof isSrv==="function"&&isSrv()?srvM():null;/* first in the list: she stands beside her, never paged away behind «+N» · the maid road draws people as «srv» rows (j42 srvVisitOf / j95srvStage): the same row shape */
 S.visit.people.unshift(m0!==null&&typeof isSrv==="function"&&isSrv()?{kind:"srv",sk:v.queen?"hh":v===m0?"mis":"rv",ref:v,name:(v.queen?"Hoàng hậu ":"")+v.name,ini:v.name.split(" ").pop()[0],col:RCOL[rkOf(v)],info:`${rkName(v)}${v===m0?" · chủ nhân của ngươi":""} · ${netTxt(v)}`}:rp(v));try{if(typeof renderStage==="function")renderStage()}catch(e){}return true}catch(e){console.error("jsummon visitor",e);return false}}
(function(){if(typeof showModal!=="function")return;const s0=showModal;showModal=function(){try{if(Q[0])smVisitorIn(Q[0])}catch(e){}return s0.apply(this,arguments)};window.showModal=showModal})();
Object.assign(window,{smOn,smDue,smFold,smTalkPick,smVisitorIn});
