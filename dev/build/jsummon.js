/* ================= jsummon: E2-SUMMONS (C play-test 01/12 ★B43 + B40; laws 1, 2, 3, 6b, 11) =================
   ★B43 — every summons / invitation / request / master's order that waits for HER answer (jptime S.ordQ: cnvOrd «Nghe lệnh», err «Việc chủ sai»,
   rcvAsk «ghé chơi / mời sang chơi / kết giao / phe …», rcvHelp «Lời nhờ», rcvJudge, maidAccMe …) lived only as a Tin báo line; at its deadline
   (BAL.ptime.ansK khắc) the LIVE ptOrdTick ran its «Từ chối» with one bare line and no named cost — a play-tester who answers every pop-up never saw
   one of them as a choice → Chủ tin 47 → 25, promotion blocked (B66).
   (1) DELIVERY, inside OD L1916 (FIX r2, FOREMAN E2 ruling on RV-E2-60; law 16): the order still arrives as a NOTICE; at her next act end its answer
       card shows ONCE with the kit ✕ «Để sau» (the notice keeps its answer button until the deadline); unanswered at the deadline = «Từ chối» with
       its cost + ONE line naming the order and the cost; an order whose card cannot be built lapses with one line saying why, nothing charged.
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
window.SM={stat:{shown:0,later:0,late:0,moved:0,fold:0,gm:0,gone:0}};
/* ---- (1) delivery inside OD L1916 (FIX r2, FOREMAN E2 ruling on RV-E2-60 item 1; law 16: her rule kept exactly) ----
   The order still ARRIVES AS A NOTICE (Tin báo + the 信 row, «trả lời trước <hạn>»). At HER NEXT ACT END after it arrives (the first ptTick, which runs
   after spend / nextBuoi = a khắc boundary) its answer card is shown ONCE, with the kit ✕ «Để sau»: ✕ leaves the notice and its answer button in
   Tin báo until the deadline. Unanswered at the deadline = «Từ chối» with its cost (L1916) and ONE line naming the order and the real cost.
   An order whose card cannot be built any more (the person in it is gone, the errand already done or past) never vanishes silently: one line
   names what lapsed and why, and nothing is charged. */
function smSnap(){const b={};try{(typeof RKEYS!=="undefined"?RKEYS:[]).forEach(([k])=>b[k]=S[k]||0);b.tin=S.tin||0;b.rel={};for(const v of rivals||[])if(v&&v.alive)b.rel[v.id]=aff(v,S)}catch(e){}return b}
function smDiff(b){const L=[],N={tin:"Chủ tin"};try{(typeof RKEYS!=="undefined"?RKEYS:[]).forEach(([k,n])=>{N[k]=NAMES&&NAMES[k]||n});for(const k in N){if(k==="rel")continue;const a=b[k],z=S[k]||0;if(a!=null&&a!==z)L.push(`${N[k]} ${a} → ${z}`)}
 for(const v of rivals||[]){const a=b.rel&&b.rel[v.id];if(a==null||v.queen&&b.hh!=null&&b.hh!==(S.hh||0))continue;/* the queen's line is the «Hoàng hậu → ta» row */const z=aff(v,S);if(a!==z)L.push(`${v.name} → ta: thiện cảm ${a} → ${z}`)}}catch(e){}return L.join(", ")}
function smOrdName(o){const t=o&&o.title&&!/^Lệnh của /.test(o.title)?o.title:"";return o&&o.pid==="err"?`việc ${o.byNm} sai${o.pp&&o.pp.n?` (${o.pp.n})`:""}`:ptOrdIs(o)?`lệnh của ${o.byNm}`:`${t?`«${t}» của `:"lời của "}${o.byNm}`}
function smWhy(o){try{if(o.pid==="err"){if(!isSrv()||!srvM())return "ngươi không còn hầu "+o.byNm;const er=S.srv&&S.srv.err;if(!er||!smErrSame(o))return "việc ấy chỉ trong buổi chủ sai, buổi ấy đã qua";if(er.acc)return "ngươi đã nhận làm việc ấy";if(er.none)return "ngươi đã từ chối việc ấy";return "việc ấy đã khác"}
 const by=(rivals||[]).find(v=>v&&v.name===o.byNm);if(by&&(!by.alive||by.out))return `${o.byNm} không còn ở trong cung`;if(o.pid==="cnvOrd"&&!(typeof isSrv==="function"&&isSrv()))return "ngươi không còn là cung nữ hầu chủ";return "người trong việc ấy đã không còn ở đó"}catch(e){return "người trong việc ấy đã khác"}}
function smGone(o){ptOrdDrop(o);smUnq(o);SM.stat.gone++;try{log(`<span class="kpt">${smOrdName(o).replace(/^./,c=>c.toUpperCase())} không còn nữa: ${smWhy(o)}. Không tính là từ chối, không mất gì.</span>`)}catch(e){}try{ptIcon()}catch(e){}}
/* «Việc chủ sai» is one errand per buổi (j42 srvErr: a new buổi = a new errand or none): the order is for ITS errand only — never a later one she never saw */
function smErrSame(o){const er=S&&S.srv&&S.srv.err;return !!er&&(!o.pp||o.pp.b==null||er.b===o.pp.b)}
function smErrCard(o){return smErrSame(o)?ptErrCard():null}
/* the card still waiting in the queue (shown once, not reached yet) leaves with its order */
function smUnq(o){try{for(let i=Q.length-1;i>=1;i--)if(Q[i]&&Q[i].smOrd===o.id)Q.splice(i,1)}catch(e){}}
/* build the answer card ONCE (the same build as the notice's «Nghe lệnh / Xem lời nhờ», jptime ptOrdOpen) WITHOUT dropping the order: every answer
   drops it when tapped; the no-effect «Để sau» is the kit ✕ (j3 kitCancelIx) and keeps it */
function smShow(o){let d=null;PT.landing=1;try{if(o.pid==="err")d=smErrCard(o);else{PT.opening=o;try{d=ptOrdMk(o)}finally{PT.opening=null}}}catch(e){console.error("jsummon card",e);d=null}finally{PT.landing=0}
 if(!d||!Array.isArray(d.o)||!d.o.length)return null;
 d.o=d.o.map(c=>{if(!c)return c;const g=c.go;return Object.assign({},c,{go:function(){ptOrdDrop(o);smUnq(o);try{ptIcon()}catch(e){}return g?g.apply(this,arguments):undefined}})});
 d.o.push({n:"Để sau",fx:{},go:()=>{SM.stat.later++}});
 let it=null;PT.landing=1;try{if(o.pid==="err"){it={t:"Việc chủ sai",who:d.who,h:d.t,opts:d.o,pid:"err"};Q.push(it)}else{pushDil(d,o.title);it=Q.find(x=>x&&x.opts===d.o)||null}}finally{PT.landing=0}
 if(it){it.smOrd=o.id;it.h=String(it.h||"")+`<p class="past">Trả lời trước ${ptWhen(o.due)}; để quá hạn là coi như Từ chối${smLateCost(o,d)?` (${smLateCost(o,d)})`:""}.</p>`}return it}
/* the cost of the deadline's «Từ chối», in the words its card row shows (j17 dilLine): one source for the card, the notice and the panel */
function smLateCost(o,d){try{d=d||(o.pid==="err"?smErrCard(o):ptOrdCard(o));const op=d&&d.o&&d.o.find(x=>x&&x.n==="Từ chối");if(!op)return "";const N={tin:"Chủ tin"};try{(typeof RKEYS!=="undefined"?RKEYS:[]).forEach(([k,n])=>{N[k]=NAMES&&NAMES[k]||n})}catch(e){}
 const cl=t=>String(t==null?"":t).replace(/<[^>]*>/g,"").replace(/\s+/g," ").trim();const P=Object.entries(op.fx||{}).filter(([k,v])=>v&&typeof v==="number").map(([k,v])=>`${N[k]||(NAMES&&NAMES[k])||k} ${v>0?"+":""}${v}`);
 const x=cl(op.x).replace(/^(kèm|mất|hỏng):\s*/i,"");if(x&&!/^không tốn/.test(x)){if(/được:|mất:/.test(x))return x;P.push(x)}return P.join("; ")}/* an x that already says được / mất is the whole row (it names the fx) */catch(e){return ""}}
/* the deadline: «Từ chối» with its cost (L1916) + ONE line naming the order and what it cost */
/* the deadline of a «Việc chủ sai» whose buổi has turned (j42 put the next buổi's errand in S.srv.err): the errand she let lapse is still THE one
   she was shown — its card is rebuilt from the order's own copy (o.pp.er) so «Từ chối» charges ITS row, never a later errand's */
function smErrOld(o){const e=o.pp&&o.pp.er;if(!e||!S.srv||!isSrv()||!srvM())return null;const cur=S.srv.err;S.srv.err=Object.assign({},e,{acc:0,none:0,pop:1});try{return ptErrCard()}catch(x){return null}finally{S.srv.err=cur}}
function smLate(o){ptOrdDrop(o);smUnq(o);let d=null;try{d=o.pid==="err"?(smErrCard(o)||smErrOld(o)):ptOrdCard(o)}catch(e){}const op=d&&d.o&&d.o.find(x=>x&&x.n==="Từ chối");if(!op){smGone(o);return}
 const b=smSnap();PT.landing=1;PT.late=1;try{SP_FXGOT=null;if(op.fx&&Object.keys(op.fx).length)SP_FXGOT={fx:op.fx,got:spGot(op.fx)};/* D-RESULT-MEASURE-2: apply(op.fx) as before, landed change kept */if(o.pid==="err"){/* its go is only «er.none + Ngươi thoái thác …»: the ONE line below says it */if(smErrSame(o)&&S.srv.err)S.srv.err.none=1}else if(op.go)op.go()}catch(e){console.error("jsummon late",e)}finally{PT.landing=0;PT.late=0}
 const c=smDiff(b);SM.stat.late++;PT.stat.ordLate=(PT.stat.ordLate||0)+1;
 try{log(`<span class="r kpt">Quá hạn không đáp ${smOrdName(o)}: coi như Từ chối — ${c||"không mất gì thêm"}.</span>`)}catch(e){}try{ptIcon()}catch(e){}}
(function(){if(typeof ptOrdTick!=="function"||typeof ptOrdMk!=="function")return;const t0=ptOrdTick;
 ptOrdTick=function(){try{if(smOn()&&S&&!S.dead&&Array.isArray(S.ordQ)&&S.ordQ.length){const now=ptNow();
   for(const o of S.ordQ.slice()){if(!S.ordQ.includes(o))continue;
    if(now>=o.due&&o.smSeen){smLate(o);continue}
    if(!o.smSeen){o.smSeen=1;/* an order that came and reached its deadline inside one act (a «Sang buổi» jump): she sees it once first — the deadline moves to the next khắc */
     if(now>=o.due){o.due=now+BAL.ptime.seeK/* law 4: one BAL value */;SM.stat.moved++;try{ptOrdNote(o)}catch(e){}}
     if(smShow(o))SM.stat.shown++;else smGone(o)}}}}catch(e){console.error("jsummon tick",e)}
  return t0.apply(this,arguments)}})();
/* the notice's own «Nghe lệnh / Xem lời nhờ» (jptime ptOrdOpen) answers it: the once-card still waiting leaves; a card that cannot be built says why */
(function(){if(typeof ptOrdOpen!=="function")return;const p0=ptOrdOpen;ptOrdOpen=function(o){try{if(smOn()&&o){smUnq(o);let ok=true;try{ok=!!(o.pid==="err"?smErrCard(o):ptOrdCard(o))}catch(e){ok=false}if(!ok){smGone(o);try{render()}catch(e){}return}}}catch(e){console.error("jsummon open",e)}return p0.apply(this,arguments)}})();
/* «Việc chủ sai» answered from her Phận sự row (jptime E2-SIMPLIFY-B: the row IS «Giúp hết lòng»): the notice is answered too */
(function(){if(typeof ptErrGo!=="function")return;const g0=ptErrGo;ptErrGo=function(){const r=g0.apply(this,arguments);try{if(smOn()&&S&&S.srv&&S.srv.err&&S.srv.err.acc&&Array.isArray(S.ordQ))for(const o of S.ordQ.filter(x=>x&&x.pid==="err")){ptOrdDrop(o);smUnq(o)}ptIcon()}catch(e){}return r}})();
(function(){if(typeof ptErrFrame!=="function")return;const f0=ptErrFrame;ptErrFrame=function(){const r=f0.apply(this,arguments);try{if(r&&S.srv&&S.srv.err&&Array.isArray(S.ordQ)){const o=S.ordQ.filter(x=>x&&x.pid==="err").pop();if(o){const e=S.srv.err;o.pp=o.pp||{};o.pp.n=e.n;o.pp.b=e.b;o.pp.er={b:e.b,k:e.k,n:e.n,v:e.v!=null?e.v:null}}}}catch(e){}return r}})();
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
 ev3Hand=function(m,O){try{if(smOn()&&Array.isArray(O)&&O.some(c=>c&&c.rs!=null))return smFold(O)/* FIX r2: no forced card — the once-card keeps its ✕ «Để sau» */}catch(e){console.error("jsummon fold",e)}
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
  if(T.length>=2){const i=R.indexOf(T[0]);out=R.filter(c=>!T.includes(c));out.splice(i,0,smTalkTier(T))}
  out=out.filter(c=>!(c&&ev3Pl(c.n)==="Khéo cáo lui"&&!(c.fx&&Object.keys(c.fx).length)))/* no effect (law 3): the frame ✕ closes the card (panel and focus scene both draw it) */;SM.stat.gm++;return out}catch(e){console.error("jsummon gm",e);return R}}})();
/* RV-E2-60 item 4 (law 2: «Tâng bốc / Nói thật lòng / Hầu chuyện → ONE button «Hầu chuyện»»): ONE fixed name; the face names the variant that will
   run (ev3Tier x) and the variant's own result line names it after the tap (L2897) */
const SM_TALK_N="Hầu chuyện";
function smTalkTier(T){const o=ev3Tier(SM_TALK_N,0,T,smTalkPick);if(!o)return o;const v=T.find(c=>ev3Pl(c.n)===String(o.x||"").split(" · ")[0])||T.find(c=>c.go===o.go)||null;o.smVar=v?ev3Pl(v.n):"";return o}/* the variant's own result line names it («Hỏi han sức khỏe: <nàng> cảm động …») + ev3 «Ngươi liệu theo cách: …» */
/* B40 law 6b: the visitor of a «Có người đến» card stands on HER stage (the place's people) while the card is up — the agents' meeting finds both
   at one place, but her stage list (S.visit.people) may not hold the visitor (the maid road: she stands in her mistress's palace) */
function smVisitorIn(m){try{if(!smOn()||!m||m.t!=="Có người đến"||!m.who||!m.who.w||m.who.w[0]!=="r"||!S||!S.visit||!Array.isArray(S.visit.people))return false;
 const v=RV(m.who.w[1]);if(!v||!v.alive||v.out)return false;/* the place record first (the stage is redrawn from it: j95 / placeWhere), then her stage list */try{if(S.where&&S.place){S.where[v.id]=S.place;if(typeof seeLoc==="function")seeLoc(v,S.place)}}catch(e){}if(S.visit.people.some(p=>p&&p.ref===v))return false;const m0=typeof isSrv==="function"&&isSrv()?srvM():null;/* first in the list: she stands beside her, never paged away behind «+N» · the maid road draws people as «srv» rows (j42 srvVisitOf / j95srvStage): the same row shape */
 S.visit.people.unshift(m0!==null&&typeof isSrv==="function"&&isSrv()?{kind:"srv",sk:v.queen?"hh":v===m0?"mis":"rv",ref:v,name:(v.queen?"Hoàng hậu ":"")+v.name,ini:v.name.split(" ").pop()[0],col:RCOL[rkOf(v)],info:`${rkName(v)}${v===m0?" · chủ nhân của ngươi":""} · ${netTxt(v)}`}:rp(v));try{if(typeof renderStage==="function")renderStage()}catch(e){}return true}catch(e){console.error("jsummon visitor",e);return false}}
(function(){if(typeof showModal!=="function")return;const s0=showModal;showModal=function(){try{if(Q[0])smVisitorIn(Q[0])}catch(e){}return s0.apply(this,arguments)};window.showModal=showModal})();
Object.assign(window,{smOn,smShow,smLate,smGone,smLateCost,smFold,smTalkPick,smVisitorIn});
