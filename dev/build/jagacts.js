/* ================= jagacts: AG-ALL part A — the acts of Hoàng hậu, Thái hậu and the consort acts the loop lacked =================
   Owner OD 17/11 ~13:20Z (L1588) + ~13:55Z: every group of NPCs gets the whole option set the player of that group has; missing acts are
   added without asking. Gap table: dev/handover/reports/ag-all.md §1 (consort), §5 (Thái hậu), §6 (Hoàng hậu). Core: jagday.js.
   Every option = the player's own act (same cost, same odds, same effect) registered with agReg; chosen by the day plan (needs × traits ×
   mindPick); lands through agLand → AGRUN (same pend / ledger / witness path). Numbers: BAL.ag.cx / .hh / .th (jbal2), the player's cards in
   j2 read the same BAL.ag.cx (ONE CORE). The old flat rolls these acts replace are off while the day plan runs (agDOn):
   j8 rivalsTurn HH judge roll(35·mindW) · TH gift roll(8) · HH conf roll(10) · HH reward roll(6); j20 payCuts roll(20), queenRewards;
   j75 monopoly admon roll(30); j14 TH release roll(10); j8 npcMonthly art roll(30) / shop roll(25) / gift roll(15) / ally roll(10) /
   rival gift roll(10); j85 npcStudy roll(40·nết) / charity roll(5).
   ===================================================================================================================== */
function agcU(v,N,o,g,c,tag,l){return agU(v,N,o,{g,l:l||{}},c||{},tag)}
function agcPay(v,c){if(c&&Object.keys(c).length)ap(v,c)}
function agcCan(v,c){if(!c)return true;if(c.bac<0&&(v.bac||0)<-c.bac)return false;if(c.suc<0&&(v.suc||0)+c.suc<=0)return false;return true}
function agcNm(v){return v===S?"ngươi":v==="th"?"Thái hậu":v&&v.queen?"Hoàng hậu "+v.name:v&&v.name||""}
/* ---------------- 1. CONSORT: the deck cards of j2 the loop lacked (the player's cards read the same BAL.ag.cx) ---------------- */
const AGCX={face:{act:"dưỡng nhan",tag:"self",at:v=>palaceOf(v)},arts:{act:"khổ luyện cầm kỳ thi họa",tag:"art",at:v=>palaceOf(v)},
 book:{act:"đọc binh thư, sử sách",tag:"scheme",at:v=>palaceOf(v)},alms:{act:"phát chẩn cho cung nhân",tag:"help",at:v=>palaceOf(v)},
 sutra:{act:"tụng kinh, làm việc thiện",tag:"greet",at:()=>"tn"},maidR:{act:"thưởng cung nữ thân tín",tag:"help",at:v=>palaceOf(v),ok:v=>!!(v.maid&&v.maid.loyal!=null&&v.maid.loyal<BAL.ag.cx.maidR.below)},
 rest:{act:"nghỉ ngơi dưỡng sức",tag:"self",at:v=>palaceOf(v),ok:v=>(v.suc||0)<BAL.ag.goal.rest}};
agReg("consort","cx",(v,N,need)=>{const O=[];const X=BAL.ag.cx;
 for(const k in AGCX){const D=X[k],A=AGCX[k];if(!D)continue;if(A.ok&&!A.ok(v))continue;if(need&&need!=="rest"&&D.need[need]==null)continue;if(need==="rest"&&k!=="rest")continue;if(!agcCan(v,D.c))continue;
  const g=Object.assign({},D.need);const N2=k==="rest"?Object.assign({},N,{rest:N.rest||0}):N;const u=agcU(v,N2,D.o,g,D.c,A.tag);if(u>0)O.push({k:"cx:"+k,t:null,u,tag:A.tag,act:A.act,at:()=>A.at(v)})}
 return O});
for(const k in AGCX)agRunReg("cx:"+k,(v,t,p)=>{const D=BAL.ag.cx[k];if(!agcCan(v,D.c))return"";agcPay(v,D.c);if(!agTry(odA(v,D.o)))return `${v.name} ${AGCX[k].act} nhưng chẳng được gì`;
 const w=Object.assign({},D.w);if(w.maid){if(v.maid&&v.maid.loyal!=null)v.maid.loyal=cl(v.maid.loyal+w.maid,0,100);delete w.maid}ap(v,w);/* ITEM-USE (b) law 1: «nghỉ ngơi dưỡng sức» burns her own season coal / ice and takes a tonic, as the player's card does (jrest iuSpend) */if(k==="rest"&&typeof iuSpend==="function"&&!v.coop)iuSpend(v,"rest",true);/* candlelight study (jallot): the same rule as her deck */const L=typeof alLight==="function"?alLight(v,k):0;return `${v.name} ${AGCX[k].act}${L?" dưới ánh nến":""}`});
/* study: Tự học / Học với thầy (the player's lesson; j85 npcStudyDo is the same rule for every NPC) */
agReg("consort","study",(v,N,need)=>{if(need&&need!=="danh"&&need!=="duc")return[];if(typeof npcStudyDo!=="function")return[];const D=BAL.ag.cx.study;if((v.suc||0)<D.suc)return[];
 const u=agcU(v,N,100,need==="duc"?{duc:D.g}:{danh:D.g},{suc:-D.suc},"art");return u>0?[{k:"cx:study",t:null,u,tag:"art",act:"tự học cầm kỳ thi họa, tứ đức",at:()=>palaceOf(v)}]:[]});
agRunReg("cx:study",(v)=>{const D=BAL.ag.cx.study;if((v.suc||0)<D.suc)return"";ap(v,{suc:-D.suc});npcStudyDo(v);return `${v.name} chăm chỉ học tập`});
/* Xin Thái hậu đỡ lời / Xin Hoàng hậu che chở (j2 talkOpts; same odds od(o + regard/div), same gates, same gains) */
agReg("consort","ask",(v,N,need)=>{const O=[];const X=BAL.ag.cx;
 if(!S.thDead&&(v.th||0)>=netTh("th","than")&&(!need||need==="hh"||need==="danh")){const o=odA(v,X.thHelp.o+(v.th||0)/X.thHelp.div);const u=agcU(v,N,o,{hh:X.thHelp.w.hh,danh:X.thHelp.w.danh},{},"greet",{th:X.thHelp.l.th});if(u>0)O.push({k:"cx:thHelp",t:null,u,tag:"greet",act:"xin Thái hậu đỡ lời",at:(kh)=>{const k=agThAt(kh);return k==="tn"?k:null}})}
 let q=null;try{q=queenP()}catch(e){}
 if(q&&q!==v&&!v.queen&&(v.hh||0)>=netTh(q,"than")&&!v.shield&&(!need||need==="safe")){const o=odA(v,X.hhShield.o+(v.hh||0)/X.hhShield.div);const u=agcU(v,N,o,{safe:X.hhShield.g},{},"greet",{hh:X.hhShield.l.hh});if(u>0)O.push({k:"cx:hhShield",t:q,u,tag:"greet",act:"xin Hoàng hậu che chở",at:(kh,vv,t)=>t===S?"home":palaceOf(t)})}
 return O});
agRunReg("cx:thHelp",(v)=>{const X=BAL.ag.cx.thHelp,o=odA(v,X.o+(v.th||0)/X.div);if(agTry(o)){ap(v,X.w);return `Thái hậu đỡ lời cho ${v.name}`}if(agSoft(o))return agSoftTxt(v);ap(v,X.l);return `${v.name} xin Thái hậu đỡ lời, Thái hậu không vui`});
agRunReg("cx:hhShield",(v,q)=>{const X=BAL.ag.cx.hhShield,o=odA(v,X.o+(v.hh||0)/X.div);if(agTry(o)){ap(v,X.w);v.shield=X.sh;return `${agcNm(q)} nhận che chở cho ${v.name}`}if(agSoft(o))return agSoftTxt(v);ap(v,X.l);return `${v.name} xin ${agcNm(q)} che chở nhưng bị từ chối`});
/* Mua ở Nội vụ phủ (the shop: buy, same price) and Tặng quà (giveTo, the player's gift rule) */
agReg("consort","shop",(v,N,need)=>{if(need&&need!=="sung"&&need!=="ally"&&need!=="th")return[];const O=[];const X=BAL.ag.cx;
 if(!v.inv.some(e=>e&&!e.h&&IT[e.k]&&itm(e.k).gv&&!e.t)){const L=(S.shop||[]).filter(k=>IT[k]&&itm(k).gv&&!itm(k).il&&(v.bac||0)>=itm(k).pr+X.buy.keep);
  if(L.length){/* G3: the finest gift she can afford and still keep her reserve (price = worth to the one she courts), near-best */const k=npwPick(L,x=>itm(x).pr);const u=agcU(v,N,100,{sung:X.buy.g,ally:X.buy.g,th:X.buy.g},{bac:-itm(k).pr},"shop");if(u>0)O.push({k:"cx:buy",t:null,u,tag:"shop",act:"mua đồ ở Nội vụ phủ",at:()=>"nvp",it:k})}}
 const i=v.inv.findIndex(e=>e&&!e.h&&IT[e.k]&&itm(e.k).gv&&!e.t);
 if(i>=0){const T=[];if(!need||need==="sung")T.push(["emp",N.sung||0,"sung"]);if(!S.thDead&&(!need||need==="th"))T.push(["th",N.th||0,"th"]);
  for(const [t,w,n] of T){const u=agcU(v,N,100,{[n]:X.gift.g},{},"help");if(u>0)O.push({k:"cx:gift",t:t==="emp"?S.emp:"th",u,tag:"help",act:t==="emp"?"dâng quà lên Hoàng thượng":"dâng quà lên Thái hậu",at:(kh)=>t==="emp"?agEmpAt(kh):agThAt(kh),gt:t})}
  if(!need||need==="ally"){const fr=others(v).filter(t=>t&&t!==v&&(t===S||t.alive)&&aff(v,t)>=netTh(v,"than"));if(fr.length){const t=mindPickBy(fr,x=>BAL.mind.pick.ag.base+aff(v,x),v);const u=agcU(v,N,100,{ally:X.gift.g},{},"help");if(t&&u>0)O.push({k:"cx:gift",t,u,tag:"help",act:"đem quà sang tặng",at:(kh,vv,tt)=>tt===S?"home":agAt(tt,kh)})}}}
 return O});
agRunReg("cx:buy",(v)=>{const L=(S.shop||[]).filter(k=>IT[k]&&itm(k).gv&&!itm(k).il&&(v.bac||0)>=itm(k).pr+BAL.ag.cx.buy.keep);if(!L.length)return"";const k=npwPick(L,x=>itm(x).pr);return buy(v,k)?`${v.name} mua ${itm(k).n} ở Nội vụ phủ`:""});
agRunReg("cx:gift",(v,t)=>{/* law 1 (review/law1-gifts): the piece is chosen by what she knows of t (jmind giftPickIx: no known dislike, a known like first) */const i=!t?-1:typeof giftPickIx==="function"?giftPickIx(v,t===S.emp?"emp":t):v.inv.findIndex(e=>e&&!e.h&&IT[e.k]&&itm(e.k).gv&&!e.t);if(i<0||!t)return"";const r=giveTo(v,t===S.emp?"emp":t,i);return r?String(r).replace(/\.\s*$/,""):""});
/* Kết giao (ACT.ally: the player's act, its cost and odds) */
agReg("consort","ally",(v,N,need)=>{if(need&&need!=="ally")return[];if(!ACT.ally||(v.bac||0)<BAL.ag.cx.ally.bac)return[];const fr=others(v).filter(t=>t&&t!==v&&(t===S||t.alive)&&rel(v,t)>=netTh(v,"quen"));if(!fr.length)return[];
 const t=mindPickBy(fr,x=>BAL.mind.pick.ag.base+Math.max(0,rel(v,x)),v);if(!t)return[];const o=ACT.ally.o?ACT.ally.o(v,t):100;const u=agcU(v,N,o||100,{ally:BAL.ag.cx.ally.g},{bac:-BAL.ag.cx.ally.bac},"help");
 return u>0?[{k:"cx:ally",t,u,tag:"help",act:"sang kết giao",at:(kh,vv,tt)=>tt===S?"home":agAt(tt,kh)}]:[]});
agRunReg("cx:ally",(v,t)=>{if(!t||(v.bac||0)<BAL.ag.cx.ally.bac)return"";return String(ACT.ally.f(v,t)||"").replace(/\.\s*$/,"")});

/* Vẽ chân dung tặng Thái hậu (j2: Họa ≥ 3, the same cost / odds / gain) and Nhún nhường (j9: before someone who resents her) */
agReg("consort","more",(v,N,need)=>{const O=[];const X=BAL.ag.cx;
 if(!S.thDead&&(v.arts&&v.arts.hoa||0)>=X.portrait.hoa&&(!need||need==="th")&&agcCan(v,X.portrait.c)){let aw=0;try{aw=artW2(v,"hoa")}catch(e){}const o=odA(v,X.portrait.o+aw*X.portrait.k);
  const u=agcU(v,N,o,{th:X.portrait.w.th},X.portrait.c,"art",{th:-X.portrait.l.th});if(u>0)O.push({k:"cx:portrait",t:null,u,tag:"art",act:"vẽ chân dung dâng Thái hậu",at:kh=>{const k=agThAt(kh);return k==="tn"?k:null}})}
 if((!need||need==="safe")&&(v.danh||0)>=-X.humble.c.danh){const L=others(v).filter(t=>t&&t!==v&&(t===S||t.alive)&&oan(t,v)>=netTh(t,"oan")&&netForgive(t,v)/* jmend: a deep grudge takes the costly roads, a refused bow is not chosen */);if(L.length){const t=mindPickBy(L,x=>BAL.mind.pick.ag.base+oan(x,v),v);
  const u=agcU(v,N,100,{safe:X.humble.g},X.humble.c,"help");if(t&&u>0)O.push({k:"cx:humble",t,u,tag:"help",act:"sang nhún nhường",at:(kh,vv,tt)=>tt===S?"home":agAt(tt,kh)})}}
 return O});
agRunReg("cx:portrait",(v)=>{const X=BAL.ag.cx.portrait;if(!agcCan(v,X.c))return"";let aw=0;try{aw=artW2(v,"hoa")}catch(e){}const o=odA(v,X.o+aw*X.k);const ok=agTry(o);if(!ok&&agSoft(o))return agSoftTxt(v,"",X.c);/* soft: rolled before paying, only its Sức share (j63 oddsSoftCost) */agcPay(v,X.c);if(ok){ap(v,X.w);return `${v.name} vẽ chân dung dâng Thái hậu, Thái hậu rất vui`}ap(v,X.l);return `${v.name} vẽ chân dung dâng Thái hậu, Thái hậu chê không giống`});
agRunReg("cx:humble",(v,t)=>{const X=BAL.ag.cx.humble;if(!t)return"";if(!netForgive(t,v))return netRefused(v,t,"nhún nhường trước");ap(v,X.c);/* jmend: refused = not paid */oanAdd(t,v,-X.oanDown);affAdd(t,v,X.aff);return `${v.name} nhún nhường trước ${agcNm(t)}`});
/* ---------------- 2. HOÀNG HẬU: the player-as-Empress buttons (empAct: Xử tội / Tịch thu / Ban thưởng / Ân xá / Khất bổng lộc) ---------------- */
/* ONE function for her and the NPC Empress (empAct calls it for the player) */
function hhAct(a,v,k){const me=a===S;const nm=me?"Ngươi":`Hoàng hậu ${a.name}`;
 if(k==="cutpay"){relAdd(a,v,-BAL.ag.hh.cutRel);if(cutPayOn(v,1,a)===undefined)return ""/* row 12 r4 (rv r3 FAIL 2): held + warned by the gate (jaccw) */;if(v===S)log(`<span class="r">Hoàng hậu ${a.name} sai Nội vụ phủ khất bổng lộc của ngươi tháng tới.</span>`);return `${nm} sai Nội vụ phủ khất bổng lộc của ${NM(v)} tháng tới`}
 if(k==="judge"){if(!chOK(a,v))return"";return String(judge(a,v)).trim()}
 if(k==="conf"){const n=confJewel(a,v)/* row 12 r4: ONE core (jpun; jaccw gate holds + warns it on her); the piece to the Nội vụ phủ store */;if(!n)return"";return `${nm} tịch thu ${n} của ${NM(v)}`}
 if(k==="reward"){if((a.bac||0)<-BAL.tw.reward.bac)return"";if(me)apply(BAL.tw.reward);else ap(a,BAL.tw.reward);relAdd(a,v,BAL.tw.g.reward[0]);spAdd(v,"hh",BAL.tw.g.reward[1]);ap(v,{danh:BAL.tw.g.reward[2]});return `${nm} ban thưởng cho ${NM(v)}`}
 if(k==="pardon"){if(!v.confined&&!v.out)return"";if(v!==S&&v.out&&!coldStayOk(v))return"";if(v===S){try{if(S.out)restore(false,`Hoàng hậu ${a.name} ân xá vì ${punAllyWhy(a,S)}`);else S.confined=0}catch(e){S.out=false;S.confined=0;forgetSafe(S)}}else{if(v.out)coldFree(v);v.confined=0}relAdd(a,v,BAL.ag.hh.pardonRel);if(me)apply({duc:BAL.ag.hh.pardonDuc});else ap(a,{duc:BAL.ag.hh.pardonDuc});return `${nm} ân xá cho ${NM(v)}`}
 return""}
const AGHH={judge:{act:"định tội theo chứng cứ",n:"spite"},conf:{act:"tịch thu trang sức",n:"spite"},reward:{act:"ban thưởng",n:"ally"},pardon:{act:"ân xá",n:"ally"},cutpay:{act:"khất bổng lộc",n:"spite"}};
/* the gate of each of her buttons (the player-as-Empress sees the same: empAct below) — ONE list read by her options and by her duty need */
const AGHHG={judge:(q,p)=>!p.out&&chOK(q,p)&&rel(q,p)<0,conf:(q,p)=>!p.out&&(p.hh||0)<=netThK(q,"ghet","deep")&&p.inv.some(e=>(IT[e.k]||{}).kd==="Trang sức"&&!e.h),
 reward:(q,p)=>!p.out&&(p.hh||0)>=netTh(q,"than2")&&(q.bac||0)>=-BAL.tw.reward.bac,cutpay:(q,p)=>!p.out&&rel(q,p)<=netTh(q,"ghet")&&!p.cutPay,
 pardon:(q,p)=>(p.confined||p.out)&&aff(q,p)>=netTh(q,"than")};
/* AG-ALL r1 F5: the Empress's DUTY need "order" (keeping the inner palace in order): grows with the cases her buttons can act on now
   (min(1, cases / BAL.ag.hh.orderN) × orderW); every Empress act also serves it. Before, her acts served only spite / ally, which a seated
   Empress with friends rarely needs → ~0 acts per 60 days. */
function agHhCases(q){let n=0;for(const p of consorts()){if(p===q||(p!==S&&!p.alive))continue;for(const k in AGHHG)try{if(AGHHG[k](q,p))n++}catch(e){}}
 try{const f=favNow();if(f&&f.p!==q&&TW.admon&&TW.admon.req(q,f.p))n++}catch(e){}return n}
agRegNeeds("hh",q=>{const N=agNeedsC(q);if(q===S||!q.queen)return N;const H=BAL.ag.hh;N.order=Math.min(1,agHhCases(q)/H.orderN)*H.orderW;return N});
agReg("hh","acts",(q,N,need)=>{if(q===S||!q.queen)return[];const H=BAL.ag.hh;const O=[];const road=(BAL.ag.road[agOrg(q)]||BAL.ag.road._);
 for(const p of consorts()){if(p===q||(p!==S&&!p.alive))continue;const sp=agSpite(q,p),fr=Math.max(0,aff(q,p));
  const N2=Object.assign({},N,{spite:agSpN(sp)*road.spite,ally:Math.max(N.ally||0,cl(fr/100,0,1)*road.ally)});
  const add=(k,ok,g,c)=>{if(!ok||(need&&need!=="order"&&need!==AGHH[k].n&&!(need==="duc"&&k==="pardon")))return;g=Object.assign({order:H.g[k]},g);const u=agcU(q,N2,100,g,c||{},k==="reward"||k==="pardon"?"help":"punish");if(u>0)O.push({k:"hh:"+k,t:p,u,tag:"punish",act:AGHH[k].act,at:()=>palaceOf(q)})};
  const G=k=>{try{return AGHHG[k](q,p)}catch(e){return false}};
  add("judge",G("judge"),{spite:H.g.judge,safe:H.g.judge});add("conf",G("conf"),{spite:H.g.conf});
  add("reward",G("reward"),{ally:H.g.reward},{bac:BAL.tw.reward.bac});add("cutpay",G("cutpay"),{spite:H.g.cutpay});
  add("pardon",G("pardon"),{ally:H.g.pardon,duc:H.g.pardon})}
 /* Khuyên Hoàng thượng mưa móc đều khắp (TW admon: her act when one consort holds his nights) */
 try{const f=favNow();if(f&&f.p!==q&&TW.admon&&TW.admon.req(q,f.p)&&(!need||need==="sung"||need==="order")){const u=agcU(q,N,100,{sung:H.g.admon,order:H.g.admon},{},"greet");if(u>0)O.push({k:"admon",t:f.p,u,tag:"greet",act:"khuyên Hoàng thượng mưa móc đều khắp",at:kh=>agEmpAt(kh)})}}catch(e){}
 return O});
for(const k in AGHH)agRunReg("hh:"+k,(q,t)=>{if(!q||!q.queen||!t)return"";return hhAct(q,t,k)});
/* the player-as-Empress buttons call the same function */
(function(){const e0=empAct;empAct=function(i,k){const v=rivals[i];if(!v||S.rank<7||!(typeof agCanDay==="function"?agCanDay(BAL.ag.hh.kh):can(BAL.ag.hh.kh))||S.dead||Q.length||!AGHH[k])return e0.apply(this,arguments);
 if(k==="judge"&&!chOK(S,v))return;if(k==="conf"&&v.inv.findIndex(e=>(IT[e.k]||{}).kd==="Trang sức"&&!e.h)<0)return;if(k==="reward"&&S.bac<-BAL.tw.reward.bac)return;if(k==="pardon"&&!v.confined&&!v.out)return;
 const r=hhAct(S,v,k);if(!r)return;spend(BAL.ag.hh.kh);log(r+".");render()}})();

/* ---------------- 3. THÁI HẬU: her acts (gift, admonish, release from lãnh cung) chosen by her needs ---------------- */
agRegNeeds("th",()=>{const T=BAL.ag.th;let fav=null;try{fav=favNow()}catch(e){}let q=null;try{q=queenP()}catch(e){}
 const C=consorts().filter(p=>p===S||p.alive);const fond=C.filter(p=>(p.th||0)>=netTh("th","than")&&!(p.thGiftWk!=null&&wk()-p.thGiftWk<T.giftCd)).length;
 const mercy=C.some(p=>p.out&&(p.th||0)>=netTh("th","than2"));
 return{order:fav&&!(q&&q!==S&&q!==fav.p)?T.w.order:0,fond:fond?T.w.fond:0,mercy:mercy?T.w.mercy:0}});
agReg("th","acts",(th,N,need)=>{const T=BAL.ag.th;const O=[];const u=(n)=>(N[n]||0)*T.g[n];
 if((!need||need==="fond")&&N.fond){const L=consorts().filter(p=>(p===S||p.alive)&&!p.out&&(p.th||0)>=netTh("th","than")&&!(p.thGiftWk!=null&&wk()-p.thGiftWk<T.giftCd));
  const t=L.length?mindPickBy(L,x=>BAL.mind.pick.ag.base+(x.th||0),null):null;if(t)O.push({k:"th:gift",t,u:u("fond"),tag:"help",act:"ban thưởng",at:()=>"tn"})}
 if((!need||need==="order")&&N.order){const f=favNow();if(f&&!(f.p.admonWk!=null&&wk()-f.p.admonWk<BAL.tw.g.admonCd))O.push({k:"th:admon",t:f.p,u:u("order"),tag:"greet",act:"khuyên Hoàng thượng mưa móc đều khắp",at:kh=>agEmpAt(kh)||"dtd"})}
 if((!need||need==="mercy")&&N.mercy){const L=consorts().filter(p=>p.out&&(p.th||0)>=netTh("th","than2")&&(p===S||p.alive));/* G3: mercy goes to the one she regards most (Thái hậu favour), near-best */const t=npwPick(L,x=>1+Math.max(0,x.th||0));if(t)O.push({k:"th:release",t,u:u("mercy"),tag:"help",act:"mở lòng từ bi, tha khỏi lãnh cung",at:()=>"tn"})}
 return O});
agRunReg("th:gift",(th,p)=>{if(!p||S.thDead)return"";/* G3: what the favoured one does not have yet */const k=npwPick(BAL.ag.th.items,x=>100/(1+invCount(p,e=>e&&e.k===x))/* inv-stack: stacked ones count */);invAdd(p,{k,from:"th"});try{if(typeof giftTaste==="function")giftTaste("th",p,{k})}catch(e){}p.thGiftWk=wk();
 if(p===S)Q.push({t:"Thái hậu ban thưởng",who:pTH(),h:`<p>Đức Thọ cung sai người mang đến <b>${itm(k).n}</b>.</p><p class="past">${itm(k).d}</p>`});return `Thái hậu ban ${itm(k).n} cho ${NM(p)}`});
agRunReg("th:admon",(th,p)=>{if(!p||S.thDead)return"";const me=p===S;const b=p.sung;ap(p,{sung:-BAL.tw.g.admon});p.admonWk=wk();
 const t=`Thái hậu khuyên Hoàng thượng “mưa móc đều khắp”, đừng chỉ sủng ${me?"ngươi":p.name}. ${b!==p.sung?`Sủng của ${me?"ta":p.name} ${b} → ${p.sung}.`:""}`;if(me)Q.push({t:"Mưa móc đều khắp",who:pTH(),h:`<p>${t}</p>`});return t.trim()});
agRunReg("th:release",(th,p)=>{if(!p||!p.out||S.thDead)return"";if(p===S){restore(false,"Thái hậu mở lòng từ bi");return S.out?"Thái hậu mở lòng từ bi; ngươi chờ đủ ngày rồi ra lãnh cung":"Thái hậu mở lòng từ bi, tha ngươi khỏi lãnh cung"}if(!coldStayOk(p))return"";coldFree(p);p.confined=0;return `Thái hậu mở lòng từ bi, tha ${p.name} khỏi lãnh cung`});
/* ledger labels of the new deeds (dev table, tai mắt lines) */
try{for(const k in AGCX)ACT95["ag_cx:"+k]=AGCX[k].act;Object.assign(ACT95,{"ag_cx:study":"tự học","ag_cx:thHelp":"xin Thái hậu đỡ lời","ag_cx:hhShield":"xin Hoàng hậu che chở",
 "ag_cx:buy":"mua đồ ở Nội vụ phủ","ag_cx:gift":"đem quà đi tặng","ag_cx:ally":"sang kết giao","ag_cx:portrait":"vẽ chân dung dâng Thái hậu","ag_cx:humble":"sang nhún nhường","ag_admon":"khuyên Hoàng thượng mưa móc đều khắp","ag_th:gift":"ban thưởng","ag_th:admon":"khuyên Hoàng thượng","ag_th:release":"xét tha người ở lãnh cung"});
 for(const k in AGHH)ACT95["ag_hh:"+k]=AGHH[k].act}catch(e){}
/* ---------------- 4. THE EMPEROR's day: he calls someone to play đàn / cờ / du hồ with him (was jts weekly roll 14 × mood) ---------------- */
agRegNeeds("emp",()=>{const E=BAL.ag.emp2;let m=1;try{m=tsMoodW()}catch(e){}let busy="";try{busy=empBusy()}catch(e){}return{company:E.company*m*(busy?E.busyF:1),rest:busy?E.rest:0}});
agReg("emp","summon",(E,N,need)=>{if(need&&need!=="company")return[];if(S.dead||(typeof isSrv==="function"&&isSrv()))return[];const b=AG.cB!=null?AG.cB:agDayB();if(!BAL.ag.emp2.buoi.includes(j95c(b)))return[];
 const C=consorts().filter(p=>(p===S?!S.out&&!S.confined&&!(S.preg>=pregTermM()-1):p.alive!==false&&!p.out&&!p.confined&&!(p.preg>=pregTermM()-1)));if(!C.length)return[];
 const t=mindPickBy(C,x=>tsSummonW(x),E);if(!t)return[];return[{k:"emp:summon",t,u:N.company||0,tag:"social",act:"triệu người hầu đàn, đánh cờ",at:()=>"dtd"}]});
agRunReg("emp:summon",(E,t)=>{if(!t||S.dead)return"";if(t===S){if(S.out||S.confined)return"";tsSummonGo(S);return""}if(!t.alive||t.out||t.confined)return"";tsSummonGo(t);return""});
window.hhAct=hhAct;
