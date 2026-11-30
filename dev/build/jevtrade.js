/* ================= jevtrade: MUA · ĐỔI · BÁN CHỨNG CỨ — the evidence trade, two-way (worker EVID-TRADE, MAIN CHÍNH 213) =================
   Owner 30/11 ~06:35Z (verbatim in the brief): «mấy cái NPC khác nó có trao đổi bằng chứng, dùng bằng chứng mua chuộc, kiểu như bán bằng chứng này nọ,
   bán bằng chứng của người khác chẳng hạn. Mà sao tôi không có cái option này? … đi mua bằng chứng … trao đổi bằng chứng với người khác … dùng bằng
   chứng của mình để đổi lấy bằng chứng của họ, hay dùng bằng chứng của họ để đổi lấy bằng chứng của mình?»
   Before (audit table: dev/handover/reports/evid-trade.md): «Bán cho phe khác» (j78 banphe) and «Uy hiếp đòi bạc» existed for her and NPCs, but
   nobody could BUY or TRADE; an NPC buyer paid nothing (the seller's bạc came from nowhere) and a full buyer let pieces vanish (law 4 / 6c);
   an NPC sold to her without asking her.
   Now (law 1: ONE act for her and every NPC, a = the doer, t = the person she deals WITH = the holder):
     muachung «Mua chứng cứ»  a pays t (BAL price per piece, the same price «Bán cho phe khác» sells at) for the pieces t holds:
                              about a herself first (chuộc lại, then burnt), else about the person a hates most. t may refuse; a refusing
                              holder may sell them to that person instead (law 6a: real risk).
     doichung «Đổi chứng cứ»  a gives t pieces (t's OWN proof first = «dùng bằng chứng của họ», else proof on the one t hates most) and takes
                              t's pieces (about a first, else about the one a hates most), piece for piece. t may refuse; the offer may leak.
     banphe   «Bán cho phe khác» (j78) — the buyer now really pays from her own bạc, takes only what she can hold, and when the buyer is HER, the
                              NPC asks her first (offer card). Every piece moves holder → holder with its charge (law 6c: never vanishes).
   NPCs → her: an NPC who wants to buy / trade with her, or sell her proof, puts the SAME deal to her as a choice card (she is the holder who decides,
   as an NPC holder decides by its odds). NPC ↔ NPC: the same acts, run through runAct (deeds, odds, results, Tai mắt).
   Her card: the two acts sit in the card group «Dùng chứng cứ» and fold into ONE door «Đổi chác chứng cứ» (P15) — law 2: one matter, one flat set,
   nhẹ «Đổi chứng cứ» · vừa «Mua chứng cứ»; «Mặc cả chứng cứ» (P12) gets its tiers too: nhẹ «Bán cho phe khác» · nặng «Uy hiếp đòi bạc».
   Numbers: BAL.evtrade (law 4); price = BAL.eff.j78.bacBanphe (one evidence price). Kit: the card buttons (pbtn rows) and the door choice card. ===== */
BAL.evtrade={
 get price(){return BAL.eff.j78.bacBanphe},/* bạc per piece: ONE evidence price, buying or selling (was the seller's typed 15 × n) */
 buy:{o:45,aff:3,self:2,hate:4,tip:35,oan:6,rel:5},/* odds base, + holder's regard / aff, − her grudge on the buyer when it is proof ON the buyer / self, + holder's grudge on the subject / hate; refusal: tip = chance she sells it to the subject; oan = the subject's grudge on the would-be buyer; rel = buyer ↔ holder after a deal */
 swap:{o:40,aff:4,self:2,hate:3,own:25,leak:30,oan:8,rel:5},/* + own = the holder gets her OWN proof back; leak = chance a refused offer reaches the person the offered proof is about; oan = that person's grudge */
 npc:{p:10,host:20}/* an NPC's turn: chance she trades evidence instead of scheming; host = the least grudge that makes an NPC want proof on someone */
};
const ET={k:["muachung","doichung"]};window.ET=ET;
function etBac(p){return Math.max(0,Math.floor(p===S?S.bac:(p&&p.bac)||0))}
function etAlive(x){return x===S?!S.dead:!!(x&&x.alive&&!x.out)}
/* what holder h holds: [[subject, pieces]] */
function etHeld(h){if(!h)return[];if(h===S)return (rivals||[]).filter(v=>v&&etAlive(v)&&(v.ev||0)>0).map(v=>[v,v.ev]);
 return Object.keys(h.evm||{}).map(k=>[k==="me"?S:RV(+k),h.evm[k]||0])/* evm keys are strings; RV compares ids as numbers */.filter(([x,n])=>x&&x!==h&&n>0&&etAlive(x))}
/* the room a holder has for more pieces on x (x's real deeds cap it); pieces going back to their own subject are burnt (no cap) */
function etRoom(h,x){return h===x?1e9:evRoom(h,x)}
/* the proof a wants from t: about a herself first (chuộc), else on the person a hates most that a can still hold */
function etWant(a,t){if(!a||!t||a===t)return null;if(evG(t,a)>0)return a;
 const L=etHeld(t).filter(([x])=>x!==a&&x!==t&&etRoom(a,x)>0).map(([x])=>[x,hostility(a,x)]);if(a!==S)for(let i=L.length-1;i>=0;i--)if(L[i][1]<BAL.evtrade.npc.host)L.splice(i,1);
 L.sort((p,q)=>q[1]-p[1]||evG(t,q[0])-evG(t,p[0]));return L.length?L[0][0]:null}
/* the proof a gives t in a trade: t's OWN proof first, else on the one t hates most (never the proof a takes) */
function etGive(a,t,x){if(!a||!t||a===t)return null;if(evG(a,t)>0)return t;
 const L=etHeld(a).filter(([y])=>y!==t&&y!==x&&etRoom(t,y)>0).map(([y])=>[y,hostility(t,y)]).sort((p,q)=>q[1]-p[1]);return L.length?L[0][0]:null}
function etBuyN(a,t,x){if(!x)return 0;const P=BAL.evtrade.price;return Math.max(0,Math.min(evG(t,x),etRoom(a,x),P>0?Math.floor(etBac(a)/P):0))}
function etSwap(a,t){const x=etWant(a,t);const y=x?etGive(a,t,x):null;const n=x&&y?Math.max(0,Math.min(evG(t,x),evG(a,y),etRoom(a,x),etRoom(t,y))):0;return {x,y,n}}
function etBuyO(a,t){const B=BAL.evtrade.buy;const x=etWant(a,t);let b=B.o+aff(t,a)/B.aff;if(x===a)b-=Math.max(0,hostility(t,a))/B.self;else if(x)b+=Math.max(0,hostility(t,x))/B.hate;return odA(a,b)}
function etSwapO(a,t){const B=BAL.evtrade.swap;const {x,y}=etSwap(a,t);let b=B.o+aff(t,a)/B.aff;if(y===t)b+=B.own;else if(y)b+=Math.max(0,hostility(t,y))/B.hate;if(x===a)b-=Math.max(0,hostility(t,a))/B.self;return odA(a,b)}
/* ---------- the ONE move: n pieces on x go from holder f to holder to, charge by charge (law 6c); to === x = handed back to the subject, burnt ---------- */
function etMove(f,to,x,n,how){let moved=0;if(!f||!to||!x||f===to||f===x)return 0;const prev=typeof J78==="object"?J78.ctx:null;
 try{if(to===S&&typeof J78==="object")J78.ctx={how:how||`Mua của ${j78who(f)}`};
  for(let i=0;i<n;i++){if(evG(f,x)<1)break;
   if(to===x){if(evA(f,x,-1)<0)moved++;else break;continue}
   const mf=chSync(f,x),mt=chSync(to,x);const C=Object.keys(mf).filter(c=>(mf[c]||0)>0).sort((p,q)=>(mf[q]||0)-(mf[p]||0));
   const c=C.find(c=>(mt[c]||0)<chCapC(x,c));if(!c)break;const top=C[0];
   if(evA(f,x,-1)>=0)break;/* the seller's piece leaves (her record too: j78 evdSync) */
   if(top!==c){const m2=chStore(f,x);if((m2[c]||0)>0){m2[top]=(m2[top]||0)+1;m2[c]--;if(!m2[c])delete m2[c]}}/* evA took the fullest charge; the piece that moves is c */
   if(to===S)x.ev=(x.ev||0)+1;else{to.evm=to.evm||{};const k=key(x);to.evm[k]=(to.evm[k]||0)+1}
   const st=chStore(to,x);st[c]=(st[c]||0)+1;moved++}
  if(to===S||f===S)try{evdSync()}catch(e){}}
 finally{if(typeof J78==="object")J78.ctx=prev}return moved}
window.etMove=etMove;
function etPay(from,to,g){if(g>0){ap(from,{bac:-g});ap(to,{bac:g})}}
function etW(x,a){return x===a?(a===S?"ngươi":"chính nàng"):j78who(x)}
/* ---------- the acts ---------- */
A("muachung","Mua chứng cứ",{c:{get bac(){const t=typeof J78==="object"&&J78.cardV;if(!t)return 0;const n=etBuyN(S,t,etWant(S,t));return n?-BAL.evtrade.price*n:0}},
 ok:(a,t)=>a!==t&&etBuyN(a,t,etWant(a,t))>0,o:(a,t)=>etBuyO(a,t),
 f:(a,t)=>{const x=etWant(a,t);const n=etBuyN(a,t,x);if(!x||n<1)return"";const P=BAL.evtrade.price,B=BAL.evtrade.buy;
  if(t===S&&a!==S){etAsk({a:a.id,k:"muachung",x:key(x)});return""}/* she is the holder: she decides (choice card) */
  const o=etBuyO(a,t);if(aRoll(o,a)){const m=etMove(t,a,x,n,`Mua của ${j78who(t)}`);if(m<1)return"";etPay(a,t,P*m);relAdd(a,t,B.rel);
   return x===a?`${j78Who(t)} bán lại cho ${j78who(a)} ${m} chứng cứ nàng nắm về ${etW(x,a)}, lấy ${P*m} lượng bạc; chứng cứ ấy bị đốt đi. `
    :`${j78Who(a)} mua của ${j78who(t)} ${m} chứng cứ về ${j78who(x)}, giá ${P*m} lượng bạc. `}
  let r=`${j78Who(t)} không chịu bán chứng cứ về ${etW(x,a)} cho ${j78who(a)}. `;
  if(x!==a&&roll(B.tip)){const k=Math.min(evG(t,x),P>0?Math.floor(etBac(x)/P):0);
   if(x===S){r+=`Nàng còn để lộ cho ngươi biết: ${j78who(a)} đang tìm mua chứng cứ về ngươi. `;try{noteAdd(a.id,`${j78Who(a)} tìm mua chứng cứ về ngươi từ ${j78who(t)}`)}catch(e){}}
   else if(k>0){const m=etMove(t,x,x,k);etPay(x,t,P*m);oanAdd(x,a,B.oan);r+=`Nàng quay sang bán ${m} chứng cứ ấy cho chính ${j78who(x)} lấy ${P*m} lượng; ${j78who(x)} biết ${j78who(a)} định mua: oán ${j78who(a)} +${B.oan}. `}}
  return r}});
A("doichung","Đổi chứng cứ",{c:{},
 ok:(a,t)=>a!==t&&etSwap(a,t).n>0,o:(a,t)=>etSwapO(a,t),
 f:(a,t)=>{const {x,y,n}=etSwap(a,t);if(n<1)return"";const B=BAL.evtrade.swap;
  if(t===S&&a!==S){etAsk({a:a.id,k:"doichung",x:key(x),y:key(y)});return""}
  const o=etSwapO(a,t);if(aRoll(o,a)){const g=etMove(a,t,y,n,`Đổi với ${j78who(a)}`);const m=g>0?etMove(t,a,x,g,`Đổi với ${j78who(t)}`):0;
   relAdd(a,t,B.rel);
   return `${j78Who(a)} đổi chứng cứ với ${j78who(t)}: đưa ${g} chứng cứ về ${etW(y,t)}${y===t?" (nàng đốt đi)":""}, lấy ${m} chứng cứ về ${etW(x,a)}${x===a?" (đốt đi)":""}. `}
  let r=`${j78Who(t)} không chịu đổi chứng cứ với ${j78who(a)}. `;
  if(y!==t&&roll(B.leak)){if(y===S)r+=`Chuyện đến tai ngươi: ${j78who(a)} đem chứng cứ về ngươi ra đổi chác. `;else{oanAdd(y,a,B.oan);r+=`Chuyện đến tai ${j78who(y)}: ${j78who(a)} đem chứng cứ về nàng ra đổi chác, oán ${j78who(a)} +${B.oan}. `}}
  return r}});
/* «Bán cho phe khác» (j78): a buyer who can pay and hold; she pays; pieces move; when the buyer is her, the NPC asks her first */
j78buyer=function(a,t){const P=BAL.evtrade.price;const L=others(t).filter(x=>x!==a&&(x===S||x.alive&&!x.out)&&(!facOf(t)||facOf(x)!==facOf(t))&&etBac(x)>=P&&etRoom(x,t)>0);if(!L.length)return null;
 return L.map(x=>[x,hostility(x,t)]).sort((p,q)=>q[1]-p[1])[0][0]};
function etSellN(a,t,b){if(!b)return 0;const P=BAL.evtrade.price;return Math.max(0,Math.min(evG(a,t),etRoom(b,t),P>0?Math.floor(etBac(b)/P):0))}
ACT.banphe.f=(a,t)=>{const b=j78buyer(a,t);const n=etSellN(a,t,b);if(!b||n<1)return"";const P=BAL.evtrade.price;
 if(b===S&&a!==S){etAsk({a:a.id,k:"banphe",x:key(t)});return""}
 const m=etMove(a,b,t,n,`Mua của ${j78who(a)}`);if(m<1)return"";etPay(b,a,P*m);relAdd(a,b,BAL.eff.j78.f_6);oanAdd(t,a,BAL.eff.j78.f_7);
 return `${j78Who(a)} bán ${m} chứng cứ về ${j78who(t)} cho ${j78who(b)} lấy ${P*m} lượng bạc. `};
/* the card lines read the real count the buyer can pay / hold (j78out / evidenceActs used the whole count) */
(function(){const o0=j78out;j78out=function(k,a,t){if(k!=="banphe")return o0.apply(this,arguments);const b=t&&j78buyer(a,t);const n=t?etSellN(a,t,b):0;const W=t?j78who(t):"nàng";
 return[`Bạc +${BAL.evtrade.price*n} · ${b?j78who(b):"người mua"} ${pvQuy(b||null,BAL.eff.j78.f_6,"thiện cảm")} · ${b?j78who(b):"người mua"} nắm ${n>0?n+" ":""}chứng cứ về ${W} · kèm: ${pvOan(t,BAL.eff.j78.f_7,`${W} oán ngươi`)}`,""]}})();
(function(){const e0=evidenceActs;evidenceActs=function(p){const R=e0.apply(this,arguments);try{const a=R.find(x=>x.k==="banphe");if(a&&p){const b=j78buyer(S,p);const n=etSellN(S,p,b);
  a.cost=a.cost.map(c=>/^Chứng cứ -/.test(c)?`Chứng cứ -${n}`:c);a.gain=[`Bạc +${BAL.evtrade.price*n}`].concat(b?[`${j78who(b)} ${pvQuy(b,BAL.eff.j78.f_6,"thiện cảm")}`,`${j78who(b)} nắm ${n} chứng cứ về ${j78who(p)}`]:[]);
  if(!a.why&&b&&etBac(b)<BAL.evtrade.price)a.why="người mua không đủ bạc";
  a.line=[a.odds,a.cost.length?"tốn: "+a.cost.join(", "):"",a.gain.length?"thành: "+a.gain.join(" · "):"",a.risk&&a.risk.length?"kèm: "+a.risk.join(" · "):""].filter(Boolean).join(" · ")}}catch(e){}return R}})();
/* her card lines (law 3: before the tap, what she pays, gets, may lose — real names and numbers) */
function etOut(k,t){const W=t?j78who(t):"nàng";if(!t)return["",""];
 if(k==="muachung"){const x=etWant(S,t);const n=etBuyN(S,t,x);const B=BAL.evtrade.buy;
  return[x===S?`lấy lại ${n} chứng cứ về ngươi, đốt đi · ${W} ${pvQuy(t,B.rel,"thiện cảm")}`:`nắm ${n} chứng cứ về ${x?j78who(x):"người ngươi ghét"} · ${W} ${pvQuy(t,B.rel,"thiện cảm")}`,
   x&&x!==S?`${W} không bán · có khi nàng bán cho ${j78who(x)} · ${pvOan(x,B.oan,`${j78who(x)} oán ngươi`)}`:`${W} không bán`]}
 if(k==="doichung"){const {x,y,n}=etSwap(S,t);const B=BAL.evtrade.swap;
  return[(x===S?`lấy lại ${n} chứng cứ về ngươi, đốt đi`:`nắm ${n} chứng cứ về ${x?j78who(x):"người ngươi ghét"}`)+` · ${W} ${pvQuy(t,B.rel,"thiện cảm")}`,
   y&&y!==t?`${W} không đổi · có khi lộ ra · ${pvOan(y,B.oan,`${j78who(y)} oán ngươi`)}`:`${W} không đổi`]}
 return["",""]}
for(const k of ET.k){try{Object.defineProperty(AOUT,k,{configurable:true,enumerable:true,get(){return etOut(k,typeof J78==="object"&&J78.cardV)}})}catch(e){}}
/* the evidence she gives in a trade is on the Tốn row (as j78 prints «Chứng cứ -n» for its acts) */
(function(){const a0=actLineRaw;actLineRaw=function(k,w,c){const v=typeof J78==="object"&&J78.cardV;
 if(v&&k==="doichung"){const {y,n}=etSwap(S,v);if(n>0&&y)c=[c,`Chứng cứ -${n}`].filter(Boolean).join(", ")/* «Chứng cứ -n» = the form the kit reads as a price (a «Chứng cứ về X -n» piece was read as a gain); WHOSE proof she gives is named in the result */}return a0.call(this,k,w,c)}})();
/* the real reason a greyed act shows */
function etWhy(k,t){if(!t)return"";if(!t.alive)return"nàng đã khuất";if(t.out)return"nàng ở lãnh cung";const P=BAL.evtrade.price;
 if(k==="muachung"){const x=etWant(S,t);if(!x)return etHeld(t).length?"nàng chỉ nắm chứng cứ ngươi không giữ thêm được":"nàng không nắm chứng cứ nào để bán";if(etBac(S)<P)return `không đủ bạc (cần ${P} lượng một chứng cứ)`;return""}
 if(k==="doichung"){const x=etWant(S,t);if(!x)return etHeld(t).length?"nàng chỉ nắm chứng cứ ngươi không giữ thêm được":"nàng không nắm chứng cứ nào để đổi";if(!etGive(S,t,x))return"ngươi không có chứng cứ nào nàng muốn";return""}
 return""}
for(const k of ET.k){try{Object.defineProperty(ACT[k],"x",{configurable:true,get(){const v=typeof J78==="object"&&J78.cardV;return (v&&etWhy(k,v))||"chưa có chứng cứ để đổi chác"}})}catch(e){}}
if(typeof LACK==="object")Object.assign(LACK,{muachung:t=>etWhy("muachung",t),doichung:t=>etWhy("doichung",t)});
Object.assign(ACTDOM,{muachung:"Mưu kế",doichung:"Mưu kế"});
/* done in person or by letter, never by a servant who can be caught (j78 rule for every evidence trade) */
for(const k of ET.k){if(!J78NOSEND.includes(k))J78NOSEND.push(k);if(typeof ACT_NOSEND==="object"&&!ACT_NOSEND.includes(k))ACT_NOSEND.push(k)}
/* her card: the same group as the other evidence uses */
(function(){const g=RVGRP.find(x=>x[0]==="Dùng chứng cứ");if(g)for(const k of ET.k)if(!g[1].includes(k))g[1].push(k)})();
/* ---------- NPC → her: the holder decides (choice card, saveable PEND) ---------- */
/* the deal is read in full before she answers (law 3: Tốn / Được named on each row): the rows layout of jht (HTFULL: showOut + optLayout rows) */
if(typeof HTFULL==="object"&&!HTFULL.includes("etOffer"))HTFULL.push("etOffer");
function etAsk(pp){try{if(S.dead)return;const d=mkP("etOffer",pp);if(d){pushDil(d,"Đổi chác chứng cứ")}}catch(e){console.error("evtrade ask",e)}}
PEND.etOffer=pp=>{const v=RV(pp.a);if(!S||S.dead||!v||!etAlive(v))return null;const x=byKey(pp.x);if(!x)return null;const P=BAL.evtrade.price;const V=j78Who(v);
 if(pp.k==="muachung"){/* she sells to v the pieces she holds on x */const n=Math.min(evG(S,x),etRoom(v,x),P>0?Math.floor(etBac(v)/P):0);if(n<1)return null;const B=BAL.evtrade.buy;
  return{who:pv(v),t:`<p>${V} sai người đến ngỏ ý mua ${n} chứng cứ ngươi nắm về ${x===v?"chính nàng":j78who(x)}, trả ${P*n} lượng bạc.</p>`,o:[
   {n:"Bán cho nàng",fx:{},x:`tốn: Chứng cứ -${n} · thành: Bạc +${P*n} · ${V} ${pvQuy(v,B.rel,"thiện cảm")}`+(x!==v?` · ${V} nắm ${n} chứng cứ về ${j78who(x)}`:""),
    go:()=>{const m=etMove(S,v,x,n);etPay(v,S,P*m);relAdd(S,v,B.rel);log(`Ngươi bán ${m} chứng cứ về ${x===v?"nàng":j78who(x)} cho ${j78who(v)}, được ${P*m} lượng bạc.`)}},
   {n:"Không bán",fx:{},x:`giữ ${n} chứng cứ về ${x===v?"nàng":j78who(x)}`,go:()=>{log(`Ngươi không bán chứng cứ cho ${j78who(v)}.`)}}]}}
 if(pp.k==="doichung"){/* v gives her pieces on y (her own = «về ngươi», burnt) and takes hers on x */const y=byKey(pp.y);if(!y)return null;
  const n=Math.min(evG(S,x),evG(v,y),etRoom(v,x),etRoom(S,y));if(n<1)return null;const B=BAL.evtrade.swap;const X=x===v?"nàng":j78who(x),Y=y===S?"ngươi":j78who(y);
  return{who:pv(v),t:`<p>${V} ngỏ ý đổi: nàng đưa ngươi ${n} chứng cứ về ${Y}, lấy ${n} chứng cứ ngươi nắm về ${x===v?"chính nàng":X}.</p>`,o:[
   {n:"Đổi",fx:{},x:`tốn: Chứng cứ -${n} · thành: ${y===S?`lấy lại ${n} chứng cứ về ngươi, đốt đi`:`nắm ${n} chứng cứ về ${Y}`} · ${V} ${pvQuy(v,B.rel,"thiện cảm")}`,
    go:()=>{const g=etMove(S,v,x,n);const m=g>0?etMove(v,S,y,g,`Đổi với ${j78who(v)}`):0;relAdd(S,v,B.rel);log(`Ngươi đổi chứng cứ với ${j78who(v)}: đưa ${g} chứng cứ về ${X}, ${y===S?`lấy lại ${m} chứng cứ về ngươi (đốt đi)`:`lấy ${m} chứng cứ về ${Y}`}.`)}},
   {n:"Không đổi",fx:{},x:`giữ ${n} chứng cứ về ${X}`,go:()=>{log(`Ngươi không đổi chứng cứ với ${j78who(v)}.`)}}]}}
 if(pp.k==="banphe"){/* v sells her the pieces v holds on x */const n=Math.min(evG(v,x),etRoom(S,x),P>0?Math.floor(etBac(S)/P):0);if(n<1)return null;
  return{who:pv(v),t:`<p>${V} sai người đến ngỏ ý bán cho ngươi ${n} chứng cứ về ${j78who(x)}, giá ${P*n} lượng bạc.</p>`,o:[
   {n:"Mua",fx:{},ton:{bac:-P*n},x:`tốn: Bạc -${P*n} · thành: nắm ${n} chứng cứ về ${j78who(x)} · ${V} ${pvQuy(v,BAL.eff.j78.f_6,"thiện cảm")}`,
    go:()=>{const m=etMove(v,S,x,n,`Mua của ${j78who(v)}`);etPay(S,v,P*m);relAdd(v,S,BAL.eff.j78.f_6);oanAdd(x,v,BAL.eff.j78.f_7);log(`Ngươi mua của ${j78who(v)} ${m} chứng cứ về ${j78who(x)}, giá ${P*m} lượng bạc.`)}},
   {n:"Không mua",fx:{},x:`giữ ${P*n} lượng bạc`,go:()=>{log(`Ngươi không mua chứng cứ của ${j78who(v)}.`)}}]}}
 return null};
/* ---------- NPC ↔ NPC / NPC → her: an NPC's turn may go to an evidence trade (law 1: the same two acts she has) ---------- */
function etNpcPick(v){if(!v||v===S||!etAlive(v)||v.coop)return null;const H=[S].concat(liveRivals(true)).filter(h=>h&&h!==v&&etAlive(h)&&(typeof npcKnows!=="function"||npcKnows(v,h)));/* law 6b: she deals only with someone she knows (runAct j61 gate) */const O=[];
 for(const h of H){for(const k of ET.k){let ok=false;try{ok=ACT[k].ok(v,h)}catch(e){}if(!ok)continue;const x=etWant(v,h);O.push([h,k,(x===v?3:1)*(k==="doichung"?2:1)])}}
 if(!O.length)return null;const w=O.reduce((s,o)=>s+o[2],0);let r=Math.random()*w;for(const o of O){if((r-=o[2])<=0)return o}return O[O.length-1]}
(function(){const n0=npcAct;npcAct=function(v,t){try{if(v&&v!==S&&!v.coop&&!v.plan&&roll(BAL.evtrade.npc.p)){const o=etNpcPick(v);
   if(o){const [h,k]=o;const r=runAct(v,h,k);if(h===S||t===S)return r;if(r&&roll(BAL.odb.j8.rbSeenNPC+eyes(S)*6))log(`Tai mắt thấy: ${r}`);return ""}}}catch(e){console.error("evtrade npc",e)}
 return n0.apply(this,arguments)}})();
/* ---------- the door (law 2): ONE matter «Đổi chác chứng cứ» = nhẹ Đổi · vừa Mua; «Mặc cả chứng cứ» tiers nhẹ Bán · nặng Uy hiếp ---------- */
(function(){if(typeof DOOR!=="object"||!DOOR||!DOOR.add)return;
 DOOR.add({k:"P15",n:"Đổi chác chứng cứ",cat:"muu-ke",kinds:["rival","hh","chest","card"],rep:"Mua chứng cứ",h:"Đổi chứng cứ, hay bỏ bạc mua chứng cứ nàng đang nắm.",re:/^$/,
  acts:{a:["doichung","muachung"]},tiers:{"a:doichung":"nhẹ","a:muachung":"vừa"}});
 const p12=DOOR.byK("P12");if(p12)p12.tiers=Object.assign({},p12.tiers||{},{"a:banphe":"nhẹ","a:uyhiep":"nặng"});
 DOOR.names=new Set(DOOR.T.map(r=>r.n));
 if(typeof ONE==="object"&&ONE&&ONE.M)ONE.M.P15={mode:"keep"};/* she picks what to do with the proof (as P12) */
})();
