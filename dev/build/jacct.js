/* ================= jacct: ACCUSE-TIER (owner OD 29/11 ~23:50Z, MAIN CHÍNH 208 chat; brief dev/handover/briefs/d-accuse-tier.md, Foreman D) =================
   OWNER (verbatim): «Coi lại giùm tôi cái bộ chứng cứ coi. Chứng cứ thì tôi có đến 5-6 cái mà sao mỗi lần tố cáo á, nó toàn là bị phạt danh hoặc là phạt đức nhẹ không,
   mà không có thấy bị cấm túc. Có đứa thì bị cấm túc, có đứa thì không, mà cũng không biết được là cái chứng cứ nào là nó sẽ bị giáng cấp hoặc là như thế nào nữa, không hiểu nổi.»
   ONE core = jcharge chTierAt (BAL.charge.more): the weight a charge is punished at = its own weight + one step per «per» pieces beyond the need (max nặng).
   This module only WIRES that core into the roads that sit after jaccw (the warning gate) and jaccp (the plaque data); it computes no number of its own:
   (1) chPunish, outermost: the weight of the case running now (CHX) is passed as an ARGUMENT, so the jaccw gate that holds a penalty on her (and replays it on its day)
       and its warning text carry the same weight the punishment uses — never the bare charge weight. Rule (3): the reasons that lighten / hold it (chLiteWhy) are
       written in her notice as a kit fact row «Giảm / hoãn», and in the result line of the act that brought it.
   (2) ACT accuse (Tố giác, routed to Trình Hoàng hậu by jcharge chTo; her and every NPC, law 1): result line names the weight and the reasons (rule 3); a miss says
       what the accuser loses and why (rule 4, chFailWhy).
   (3) evidenceActs (her evidence panel / act cards, j78 + jaccr): Tố giác / Trình Hoàng hậu / Xử tội Được = «<tên> <phạt>» already reads the proven weight (chWinTxt →
       chPunTxt(t,c,a)); here the line adds «(tội X, mức Y; thêm k chứng cứ thì thành mức Z)»; Uy hiếp / Bán chứng cứ name the charge and its weight the pieces carry.
   Draws nothing; kit rows / lines only (law 9). ============================================================================================================== */
(function(){if(typeof chTierAt!=="function"||typeof ACT!=="object")return;const ACCT=window.ACCT={last:""};
const T=h=>String(h==null?"":h).replace(/<[^>]+>/g,"").trim();
let WHY=null;/* {t, x, L}: the reasons of the penalty falling now (her notice row reads it) */
let LAST=null;/* the last penalty brought through chPunish: {t, c, x, L} (the act's result line reads it) */
/* (1) the weight as an argument + the reasons */
(function(){const c0=chPunish;chPunish=function(t,c,why,by,x){const A=Array.prototype.slice.call(arguments);if(!t||!c)return c0.apply(this,A);
 while(A.length<5)A.push(undefined);if(A[4]==null)A[4]=chXNow(t,c);
 const L=chLiteWhy(t,A[4]),seat=chSeatLoss(t,A[4])/* read before it falls */;const pw=WHY;WHY={t,x:A[4],L,seat};LAST={t,c,x:A[4],L,seat};
 try{const r=c0.apply(this,A);if(t!==S&&(L.length||seat))try{log(`${NMc(t)}: ${L.concat(seat?[seat]:[]).join("; ")}.`)}catch(e){}return r}finally{WHY=pw}}})();
(function(){if(typeof punRows!=="function")return;const r0=punRows;punRows=function(o){const R=r0.apply(this,arguments);try{if(WHY&&WHY.t===S){if(WHY.L.length)R.push(["Giảm / hoãn",punEsc(WHY.L.join("; "))]);if(WHY.seat)R.push(["Ghế Hoàng hậu",punEsc(WHY.seat)])}}catch(e){}return R}})();
/* the result words of a punishment: «Tội X (mức): <tên> <phạt> — <giảm / hoãn>; mất ghế Hoàng hậu» */
function resTxt(t,c,X,pre){return `${pre}: ${NM(t)} ${chPunTxt(t,c,null,X.x)}${X.L.length?` — ${X.L.join("; ")}`:""}${X.seat?`; ${X.seat}`:""}. `}
/* rule (4) family (rv r1 F2): EVERY failed accusation (Tố giác road, Trình Hoàng hậu «Bác chứng cứ» of an NPC queen or her own card) is marked by the one miss cost (chFailAp) */
let FAILED=null;
/* rv r2-1 (law 3): the explanation is its OWN log line, written after the act's own line (microtask: doAct logs its result first), so the act line keeps its true
   stat suffix / place (the log annotator) and the result card parses only the act's own words. her cases only (she is the accuser or the accused). ACCT.last = the words (tests). */
function note(a,t,txt){if(!txt)return;ACCT.last=txt;if(a!==S&&t!==S)return;Promise.resolve().then(()=>{try{log(txt)}catch(e){}})}(function(){if(typeof chFailAp!=="function")return;const f0=chFailAp;chFailAp=function(a){FAILED={a};return f0.apply(this,arguments)}})();
/* the phản tọa that fell (rule 4 reads it) */
let BACK=null;(function(){const b0=chBack;chBack=function(a,t,c,n){BACK={a,t,c,x:chXNow(t,c)};return b0.apply(this,arguments)}})();
/* rv r4 WHOLE FAMILY (law 3/4, one core): a miss line names what REALLY changed — ONE measured before/after of the act, never per-road typed numbers.
   msOf = the accuser's Đức / Danh / Bạc / Sủng / Thái hậu, rank, cấm túc, lãnh cung, held penalty, the pieces on t, and the regard («quý») / grudge («oán»)
   of every person in the case toward the accuser; msItems = the moved ones, signed; PN = the punishments that fell on the accuser inside the act (their reasons,
   e.g. «tố hụt Hoàng hậu, phạm thượng»), BACK = the phản tọa; ROLL = the act's own roll (first aRoll of the accuser inside it). */
let PN=null,ROLL=null;
(function(){const p0=punish;punish=function(p,why){try{const P=typeof p==="string"?S:p,W=typeof p==="string"?p:why;if(PN&&P===PN.a&&W&&!/phản tọa/.test(String(W))&&!PN.L.includes(String(W)))PN.L.push(String(W))}catch(e){}return p0.apply(this,arguments)}})();
(function(){if(typeof aRoll!=="function")return;const r0=aRoll;aRoll=function(o,a){const z=r0.apply(this,arguments);if(ROLL&&!ROLL.done&&a===ROLL.a){ROLL.done=1;ROLL.ok=!!z}return z}})();
const rn=v=>Math.round(+v||0);
function msOf(a,P,t){const me=a===S;const o={duc:rn(me?S.duc:a.duc),danh:rn(me?S.danh:a.danh),bac:rn(me?S.bac:a.bac),sung:rn(me?S.sung:a.sung),th:me?rn(S.th):0,
 rank:rkOf(a),conf:rn(a.confined),out:!!a.out,def:!!a.punDefer,ev:0,R:[]};try{if(t&&t!==a)o.ev=rn(evG(a,t))}catch(e){}
 for(const p of P||[]){if(!p||p===a||o.R.some(r=>r.p===p))continue;let f=0,n=0;try{f=rn(aff(p,a))}catch(e){}try{n=rn(oan(p,a))}catch(e){}o.R.push({p,f,n})}return o}
function msItems(a,s0,s1,t,k){const W=a===S?"ngươi":a.name,L=[],d=x=>s1[x]-s0[x];
 for(const [x,n] of [["duc","Đức"],["danh","Danh"],["bac","Bạc"],["sung","Sủng"]])if(d(x))L.push(`${n} ${balSg(d(x))}`);
 if(d("th"))L.push(`Thái hậu quý ${W} ${balSg(d("th"))}`);
 if(s1.rank<s0.rank)L.push(`bị giáng xuống ${rkName(a)}`);if(s1.out&&!s0.out)L.push("bị đày vào lãnh cung");if(s1.conf>s0.conf)L.push(`bị cấm túc ${s1.conf} tháng`);
 if(s1.def&&!s0.def)L.push("hình phạt hoãn đến sau khi sinh");
 for(const r of s1.R){const r0=s0.R.find(z=>z.p===r.p);if(!r0)continue;const P=r.p===S?"ngươi":r.p.queen?"Hoàng hậu":NM(r.p);
  if(r.f!==r0.f)L.push(`${P} quý ${W} ${balSg(r.f-r0.f)}`);if(r.n!==r0.n)L.push(`${P} oán ${W} ${balSg(r.n-r0.n)}`)}
 if(s0.ev>s1.ev)L.push(k==="trinhhh"?`${s0.ev-s1.ev} chứng cứ đã trình bị hủy`:`${s0.ev-s1.ev} chứng cứ về ${t===S?"ngươi":NM(t)} bị hủy`);
 return L}
/* the one miss line: «<pre> — [<tên>] mất: <measured items>. Bị phạt: <reasons>. Vì sao: <người xét> <verb> (khả năng …).» */
function missTxt(pre,a,L,B,J,verb,o){const C=(B&&B.L||[]).slice();if(B&&B.back)C.push(`phản tọa tội ${punTierN(B.back)}`);
 return `${pre} — ${a===S?"Mất":`${a.name} mất`}: ${L.length?L.join(", "):"không mất gì thêm"}${C.length?`. Bị phạt: ${C.join("; ")}`:""}. Vì sao: ${J} ${verb}${o!=null?` (khả năng ${word(oddsCl(o)).toLowerCase()})`:""}.`}
/* (2) the accuse family: result words. ROAD = per road: the miss label, the listener, the verb, the charge read for the win line */
/* rv r1 F2: her tap on the evidence card runs ACT.trinhhh itself when a Hoàng hậu sits (data-kevact), the NPC road runs ACT.accuse → chTo → trinhhh:
   both carry the same result words; DEP keeps it to the outermost call (one line, never twice) */
let DEP=0;
const ROAD={accuse:{pre:"Tố hụt",verb:"không tin lời tố"},trinhhh:{pre:"Tố hụt",verb:"không tin lời tố"},tocao:{pre:"Tố hụt",verb:"không tin lời tố"},expose:{pre:"Tố hụt",verb:"không tin lời tố"},
 trinhth:{pre:"Trình hụt",verb:"không tin lời trình"},uyhiep:{pre:"Uy hiếp hụt",verb:"không sợ, không chịu đưa bạc"}};
function wrapRes(K){const A=ACT[K];if(!A)return;const f0=A.f;
 A.f=function(a,t){if(DEP||!a||!t)return f0.apply(this,arguments);let c=null,o=null,k=K,J="";
  try{k=K==="accuse"&&typeof chTo==="function"?chTo(a,t):K;c=K==="tocao"?chTocao(a,t):K==="expose"?"tt":K==="accuse"||K==="trinhhh"?chReady(a,t):null;
   const Ao=(k==="trinhhh"&&ACT.trinhhh?ACT.trinhhh:A).o;o=typeof Ao==="function"?Ao(a,t):null;
   J=k==="trinhhh"?"Hoàng hậu":K==="trinhth"?"Thái hậu":K==="uyhiep"?(t===S?"ngươi":NM(t)):judgeName(t)}catch(e){}
  const q=typeof queenP==="function"?queenP():null,P=[t,q],s0=msOf(a,P,t);
  DEP++;const pl=LAST,pb=BACK,pf=FAILED,pn=PN,pr=ROLL;LAST=null;BACK=null;FAILED=null;PN={a,L:[]};ROLL={a};let r,N,RL;
  try{r=f0.apply(this,arguments)}catch(e){LAST=pl;BACK=pb;FAILED=pf;throw e}finally{DEP--;N=PN;RL=ROLL;PN=pn;ROLL=pr}
  try{if(typeof r!=="string"||!r)return r;const fell=!!(BACK&&BACK.a===a&&BACK.t===t);
   const miss=fell||(FAILED&&FAILED.a===a)||(RL&&RL.done&&!RL.ok);
   if(miss){/* every miss, with or without a ready charge (the bare j8 road adds «phạm thượng» on a Hoàng hậu: PN names it) */note(a,t,missTxt(ROAD[K].pre,a,msItems(a,s0,msOf(a,P,t),t,k),{L:N.L,back:fell?BACK.x:null},J,ROAD[k]?ROAD[k].verb:ROAD[K].verb,o))}
   else if(!miss&&c&&LAST&&LAST.t===t&&LAST.c===c){note(a,t,resTxt(t,c,LAST,`Tội ${chName(c).toLowerCase()} (${punTierN(LAST.x)})`))}}catch(e){console.error("acct accuse",e)}
  return r}}
for(const K of Object.keys(ROAD))wrapRes(K);
/* Hoàng hậu «Xử tội» (hers and an NPC queen's): the same result words */
(function(){if(typeof judge!=="function")return;const j0=judge;judge=function(q,p){const pl=LAST;LAST=null;let r;try{r=j0.apply(this,arguments)}catch(e){LAST=pl;throw e}
 try{if(typeof r==="string"&&r&&LAST&&LAST.t===p)note(q,p,resTxt(p,LAST.c,LAST,`Mức ${punTierN(LAST.x)}`))}catch(e){}return r}})();
/* her own card as the Hoàng hậu (jrcv «Trình chứng cứ» from an NPC): «Bác chứng cứ» says what the accuser loses and why (law 1, the same measured words) */
(function(){if(typeof RCVJ!=="object"||!RCVJ.trinhhh)return;const o0=RCVJ.trinhhh.opts;RCVJ.trinhhh.opts=function(a,t,q){const O=o0.apply(this,arguments);try{if(q!==S)return O/* an NPC queen: the Tố giác result line (above) says it, with the odds */;for(const o of O){if(o.id!=="no")continue;const g0=o.go;
 o.go=function(){const pf=FAILED,pn=PN;FAILED=null;PN={a,L:[]};const P=[t,q],s0=msOf(a,P,t);let r,N;try{r=g0.apply(this,arguments)}finally{N=PN;PN=pn}
  try{if(typeof r==="string"&&FAILED&&FAILED.a===a)note(a,S,missTxt("Tố hụt",a,msItems(a,s0,msOf(a,P,t),t,"trinhhh"),{L:N.L},q===S?"ngươi":"Hoàng hậu","không tin lời tố",null))}catch(e){}FAILED=pf;return r}}}catch(e){}return O}})();
/* (3) her act lines: the weight the pieces carry and the next step */
function upTxt(p,c){const mo=chMore(S,p,c);return mo?`; thêm ${mo.k} chứng cứ thì thành mức ${punTierN(mo.x)}`:""}
function lineOf(a){return [a.odds,a.cost&&a.cost.length?"tốn: "+a.cost.join(", "):"",a.gain&&a.gain.length?"thành: "+a.gain.join(" · "):"",a.odds&&a.fail&&a.fail.length?"hỏng: "+a.fail.join(" · "):"",a.risk&&a.risk.length?"kèm: "+a.risk.join(" · "):""].filter(Boolean).join(" · ")}
(function(){if(typeof evidenceActs!=="function")return;const e0=evidenceActs;evidenceActs=function(p){const R=e0.apply(this,arguments);try{if(!p||p===S)return R;
 for(const a of R){let c=null;
  if(["accuse","trinhhh","judge"].includes(a.k)){c=chReady(S,p);if(!c||!a.gain||!a.gain.length)continue;
   a.gain=[a.gain[0]+` (tội ${chName(c).toLowerCase()}, mức ${punTierN(chTierBy(S,p,c))}${upTxt(p,c)})`].concat(a.gain.slice(1));
   if(a.k==="accuse"&&a.fail)a.fail=a.fail.map(f=>/^Danh /.test(T(f))&&typeof chFailTxt==="function"?chFailTxt():f)/* law 3: the miss = the ONE cost (chFailFx: Đức + Danh) */}
  else if(a.k==="uyhiep"||a.k==="banphe"){c=chReady(S,p)||chChase(S,p);if(!c)continue;const x=chTierBy(S,p,c);
   const cw=`tội ${chName(c).toLowerCase()}, mức ${punTierN(x)}`;
   if(a.k==="uyhiep")a.gain=(a.gain||[]).concat([`<span class="g">nàng chịu chi vì sợ ${cw} (${chPenShort(p,c,S)})</span>`])/* its own item, marked as gain (jaccr / j15 convention: the kit reads «bị …» as a loss) */;
   else a.cost=(a.cost||[]).map(g=>/^Chứng cứ -\d+/.test(T(g))?T(g).replace(/\(dùng hết\)/,"").trim()+` (${cw})`:g)/* the Tốn row: what the pieces sold are worth */}
  else continue;a.line=lineOf(a)}}catch(e){console.error("acct acts",e)}return R}})();
ACCT.upTxt=upTxt;
})();
