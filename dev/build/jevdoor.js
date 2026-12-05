/* ================= jevdoor: ONE door «Chứng cứ» (worker D-EVID-DOOR, Foreman D; MAIN 214 orders 06:26Z / 06:45Z / 06:49Z) =================
   Owner (OD 30/11 ~07:20Z, verbatim): «Tôi nghĩ là cái nút giao dịch chứng cứ là mình nó có thể chia ra mua bán hoặc là trao đổi … chia làm 3 cái nút khác thì ok …
   đừng có chia nó sâu hơn nữa, chia ở tầng thứ 2 là đã đủ rồi» + ~08:05Z RULED «(1) … door Chứng cứ (Giao dịch L2 Mua/Bán/Đổi · Uy hiếp · Tố giác)».
   FINAL SHAPE (law 2: one matter = one flat set of ≤ 3 tier rows; depth ≤ 2):
     L1  Nhẹ «Giao dịch» → L2 «Mua» (Mua chứng cứ jevtrade + Mua lại jdback = buy back proof on herself first) · «Bán» (Bán cho phe khác j78) · «Đổi» (Đổi chứng cứ
         jevtrade + Đổi chác jdback)   ·   Vừa «Uy hiếp» (Uy hiếp đòi bạc j78)   ·   Nặng «Tố giác» (Tố giác / Trình Hoàng hậu j8 / j78, Tố tội thật j30, Tố xa xỉ / vượt phẩm).
   The old doors «Mặc cả chứng cứ» (P12), «Đổi chác chứng cứ» (P15 jevtrade) and «Đòi lại chứng cứ» (P15 jdback) fold into this one (row P11, key kept: two-way
   tables read it). «Sai người lấy trộm / đốt» (jdback dbtrom) is a theft, not a trade: it joins «Lấy của» (P10) at Nặng.
   ONE BUTTON, MANY REAL RESULTS (law 2, OD L2732/L2733 + L2897): merged buttons KEEP every member — a row runs the member that suits her best NOW (enabled first,
   then the best odds, ACT[k].o), so the variants still happen (her own proof first, a debt pledged, a bribe …). Members are not rewritten: each runs its own
   road, price, roll, result line (law 3/4). NPCs use the same ACT keys (law 1): their deeds read their tier from this row (DOOR.ofKey → P11.tiers).
   Kit (law 9): the ONE door engine rows (DOOR.rowsJ2 → PEND «door» / DOOR.card, KIT §7.1 tier in the title); nothing drawn here. ======================== */
(function(){try{if(typeof DOOR!=="object"||!DOOR||!DOOR.byK)return;
const EV={L2:{mua:["a:muachung","a:dbmua"],ban:["a:banphe"],doi:["a:doichung","a:dbdoi"]},uh:["a:uyhiep"],to:["a:accuse","a:trinhhh","a:tocao","a:xx","a:vp"],
 N:{gd:"Giao dịch",mua:"Mua",ban:"Bán",doi:"Đổi",uh:"Uy hiếp",to:"Tố giác"}};window.EVDOOR=EV;
const P11=DOOR.byK("P11");if(!P11)return;
/* fold the old evidence doors into P11 (canon overwrite: no second door for the same matter) */
const gone=["P12","P15"];const keepA=new Set(P11.acts.a||[]);
for(const k of gone){const r=DOOR.byK(k);if(r&&r.acts&&r.acts.a)for(const x of r.acts.a)if(x!=="dbtrom")keepA.add(x)}
for(const x of ["uyhiep","banphe","muachung","doichung","dbmua","dbdoi"])keepA.add(x);
DOOR.T=DOOR.T.filter(r=>!gone.includes(r.k));
Object.assign(P11,{n:"Chứng cứ",rep:"Tố giác",h:"Dùng chứng cứ đang nắm:",kinds:["rival","hh","chest","card"],acts:Object.assign({},P11.acts,{a:[...keepA]})});
P11.tiers=Object.assign({},P11.tiers||{});for(const id of [].concat(EV.L2.mua,EV.L2.ban,EV.L2.doi))P11.tiers[id]="nhẹ";for(const id of EV.uh)P11.tiers[id]="vừa";for(const id of EV.to)P11.tiers[id]="nặng";
const P10=DOOR.byK("P10");if(P10&&P10.acts){P10.acts.a=(P10.acts.a||[]).concat((P10.acts.a||[]).includes("dbtrom")?[]:["dbtrom"]);P10.tiers=Object.assign({},P10.tiers||{},{"a:dbtrom":"nặng"})}
DOOR.names=new Set(DOOR.T.map(r=>r.n));
if(typeof ONE==="object"&&ONE&&ONE.M){ONE.M.P11={mode:"keep"};delete ONE.M.P12;delete ONE.M.P15}
/* two-way (law 1): an NPC deed reads its tier from the row it sits in — read here every time (another module may rebuild a row's tiers) */
EV.tiers=Object.assign({},P11.tiers,{"a:dbtrom":"nặng"});
{const o0=DOOR.ofId;DOOR.ofId=function(id){const m=o0.apply(this,arguments);try{if(m&&EV.tiers[id]&&(m.r.k==="P11"||id==="a:dbtrom"))m.tier=EV.tiers[id]}catch(e){}return m}}
/* the member that suits her best now: enabled first, then the best odds (her odds of that act on v), then the listed order */
function evOdds(m,v){try{const k=String(m.id||"").slice(2);const A=typeof ACT==="object"&&ACT[k];return A&&typeof A.o==="function"&&v?(+A.o(S,v)||0):0}catch(e){return 0}}
function evPick(M,ids,v){const L=M.filter(m=>ids.includes(m.id));if(!L.length)return null;const on=L.filter(m=>!m.off);const P=on.length?on:L;
 return P.map((m,j)=>({m,j,o:evOdds(m,v)})).sort((a,b)=>(b.o-a.o)||(ids.indexOf(a.m.id)-ids.indexOf(b.m.id))||(a.j-b.j))[0].m}
function evRow(m,n,t){const row={n:t?`${n} · ${t}`:n,x:m.x||"",go:m.go};if(m.hint)row.hint=m.hint;if(m.c)Object.defineProperty(row,"__c",{value:m.c,enumerable:false});if(m.off)row.off={why:m.why||"chưa làm được"};return row}
/* level 2 «Giao dịch»: Mua · Bán · Đổi (each one picked member), and the level-1 row that opens it (its line = the gains of the three, law 3) */
function evL2(M,v){const R=[];for(const g of ["mua","ban","doi"]){const m=evPick(M,EV.L2[g],v);if(m)R.push(evRow(m,EV.N[g]))}return R}
function evGd(M,v,title){const R=evL2(M,v);if(!R.length)return null;const on=R.filter(r=>!r.off);
 let g="";try{g=typeof doorGain==="function"?doorGain(R.filter(r=>!r.off).map(r=>r.x)):""}catch(e){}
 const K=on.map(r=>{const m=/(\d+)\s*khắc/.exec(String(r.x||""));return m?+m[1]:null}).filter(n=>n!=null);const lo=K.length?Math.min(...K):null,hi=K.length?Math.max(...K):null;
 const x=[lo!=null?`tốn: ${lo===hi?lo:`${lo}–${hi}`} khắc`:"",g||`thành: ${R.map(r=>r.n.toLowerCase()).join(" / ")} chứng cứ`/* one piece (« · » split it and the kit cut it to two) */].filter(Boolean).join(" · ");
 const row={n:`${EV.N.gd} · nhẹ`,x,go:()=>{DOOR.card(`${EV.N.gd} chứng cứ`,`${title||P11.h} ${R.map(r=>r.n).join(" · ")}`,R)}};
 if(!on.length)row.off={why:(R[0].off&&R[0].off.why)||"chưa làm được"};return row}
EV.l1=function(M,v,title){const out=[];const gd=evGd(M,v,title);if(gd)out.push(gd);
 const u=evPick(M,EV.uh,v);if(u)out.push(evRow(u,EV.N.uh,"vừa"));const t=evPick(M,EV.to,v);if(t)out.push(evRow(t,EV.N.to,"nặng"));return out};
EV.l2=evL2;EV.pick=evPick;
const R0=DOOR.rowsJ2;DOOR.rowsJ2=function(r,M,v){if(!r||r.k!=="P11")return R0.apply(this,arguments);try{return EV.l1(M||[],v)}catch(e){console.error("evdoor",e);return R0.apply(this,arguments)}};
/* the Chứng cứ panel (j79 kitEvidencePanel «Dùng chứng cứ»): the same three rows (law 11: one shape wherever the door shows) — evidenceActs rows → members */
EV.panelRows=function(v,E){const M=(E||[]).map(a=>({id:"a:"+a.k,n:a.n||(ACT[a.k]?ACT[a.k].n:a.k),x:a.line||"",off:!!a.why,why:a.why||"",go:()=>{try{if(a.go)a.go();else evidenceDo(v.id,a.k)}catch(e){console.error("evdoor panel",e)}}}));
 const used=new Set([].concat(EV.L2.mua,EV.L2.ban,EV.L2.doi,EV.uh,EV.to));return {rows:EV.l1(M,v,"Dùng chứng cứ về nàng:"),rest:M.filter(m=>!used.has(m.id))}};
/* RV-221 #4 (law 3 / 11, one core): the Hành sự / card line of «Tố giác» says the SAME Thành as the plaque and the panel — the accused's real punishment (jcharge
   chWinTxt), marked as her gain — never «Thành: Không được gì thêm» with the punishment pushed under Kèm */
for(const k of ["accuse","trinhhh"]){try{const d=Object.getOwnPropertyDescriptor(AOUT,k);if(!d)continue;const base=()=>d.get?d.get.call(AOUT):d.value;
 Object.defineProperty(AOUT,k,{configurable:true,enumerable:true,get(){const B=base();try{const t=typeof J78==="object"&&J78.cardV;const w=t&&typeof chWinTxt==="function"?chWinTxt(k==="trinhhh"?"trinhhh":"accuse",S,t):null;
  if(w&&Array.isArray(B))return [`<span class="g">${w}</span>`,B[1]]}catch(e){}return B}})}catch(e){console.error("evdoor aout",k,e)}}
/* the panel's members (law 11: the same door everywhere): evidenceActs (j78: Tố giác / Trình, Uy hiếp, Bán …) + Mua / Đổi chứng cứ (jevtrade) + Mua lại / Đổi chác
   (jdback, proof on HER) — each with its own kit line (odds word · tốn · thành · hỏng, the act's own BAL numbers); the theft (dbtrom) stays in jdback's own section */
function evLine(k,v){const A=ACT[k];if(!A)return null;const p0=typeof J78==="object"?J78.cardV:null;try{if(typeof J78==="object")J78.cardV=v;
 let ok=true;try{ok=!A.ok||A.ok(S,v)}catch(e){ok=false}const o=typeof A.o==="function"?A.o(S,v):null;const w=o!=null&&typeof word==="function"&&typeof oddsCl==="function"?word(oddsCl(o)):"";
 const kh=typeof harmK==="function"?harmK(v,k):BAL.time.cost.harm;const c=typeof fmt==="function"?fmt(A.c||{}):"";const line=actLineRaw(k,w,[`${kh} khắc`,c].filter(Boolean).join(", "));
 return {k,n:A.n,line,why:ok?"":"nàng không có thứ ngươi cần lúc này"}}catch(e){console.error("evdoor line",k,e);return null}finally{if(typeof J78==="object")J78.cardV=p0}}
EV.line=evLine;
if(typeof evidenceOf==="function"){const e0=evidenceOf;evidenceOf=function(p){const E=e0.apply(this,arguments);try{if(E&&p&&p!==S){E.acts=E.acts||[];const have=new Set(E.acts.map(a=>a.k));
  for(const k of ["muachung","doichung"])if(!have.has(k)){const L=evLine(k,p);if(L&&!L.why)E.acts.push(L)}
  for(const a of (E.back||[]))if(a&&(a.k==="dbmua"||a.k==="dbdoi")&&!have.has(a.k))E.acts.push(Object.assign({},a,{n:ACT[a.k]?ACT[a.k].n:a.n}));
  E.back=(E.back||[]).filter(a=>a&&a.k==="dbtrom")}}catch(e){console.error("evdoor ev",e)}return E}}
}catch(e){console.error("jevdoor",e)}})();
/* ================= ONE-BUTTON «VU OAN» / «MINH OAN» (owner OD 30/11 ~08:00Z 213-clock, verbatim in OD L2935; RULED ~08:05Z L2936) =================
   «Giống như cái vấn đề mà tìm chứng cứ này, chỉ đơn giản là dò la, sau đó đem chứng cứ về. Thì cái vô quan giá họa này nó cũng phải tương tự như vậy» → ONE button
   «Vu oan» on the target's card → ONE level Nhẹ · Vừa · Nặng (which pool she pins, law 2). One tap → the result card names what was done, picked from the tier's
   REAL outcomes (law 6a/6b/6c): «cài» = one of the doer's own real items is slipped into the target's chest (owned, traceable: e.gh = the framer); «thư» = a letter
   in the target's hand written by the framer's people; «mua» (Vừa / Nặng) = one of the doer's real servants is bought to swear she saw it (a real witness).
   The planted deed sits in the target's ledger (marked pl = the framer), so its pieces count in the target's pool like true ones (OD L2934) and the framer
   holds them. Risk shown before: bị lộ → the framer gets «Vu oan giá họa» (Vừa; the caught() road: the target holds proof on her). Defence = ONE button «Minh oan»
   for the accused (one tap: tìm ra đồ bị cài / người khai nhận bị mua … or it fails — and it always fails on TRUE evidence, law 6a); found → the planted deed
   and its pieces / witnesses are gone everywhere, the item goes back to its owner, and the framer now carries a Vừa «Vu oan giá họa» with those pieces in the
   accused's hand. Law 1: the same three acts and Minh oan for every NPC (mind bands j24, an NPC framed defends at once with BAL.vuoan.mo.npc). Numbers: BAL.vuoan. */
(function(){try{if(typeof ACT!=="object"||typeof A!=="function")return;
/* BAL.vuoan lives in jbal2.js beside BAL.charge (law 4 one core, E2-EVID-DOOR-2) */
const VB=()=>BAL.vuoan,TI=k=>VB().k.indexOf(k);
const nmOf=(p)=>p===S?"ngươi":(typeof j78who==="function"?j78who(p):p.name);
const voKh=(p,k)=>typeof harmK==="function"?harmK(p,k):BAL.time.cost.harm;/* the khắc the act really spends (doAct / evidenceDo read harmK) */
/* law 6c (RV-E2-11 #4): the forged letter is a REAL object — written by the framer's people, it lies in the target's chest (e.gh / e.by = the framer, e.pl),
   a palace search can find it (il, traced by e.by: j8 search), Minh oan finds and burns it; it can never be sold or given (keep) */
try{IT.thumao=IT.thumao||{n:"Thư mạo bút tích",kd:"Thư từ",d:"Thư giả bút tích người khác, lén nhét vào cung để vu oan · bị khám ra là có tội",pr:0,il:1,keep:1,tg:[]};
 if(typeof ITIMG==="object"&&ITIMG.thunha&&!ITIMG.thumao)ITIMG.thumao=ITIMG.thunha}catch(e){}
function voItem(a){return (a.inv||[]).findIndex(e=>e&&!e.h&&!e.t&&!e.gh&&IT[e.k]&&itm(e.k).il&&e.k!=="thumao")}/* a real forbidden item of her own (law 6c: owned, moved, traceable) */
function voSrv(a){return ((a===S?S.staff:a&&a.staff)||[]).filter(s=>s&&s.sid!=null&&!s.out&&!s.dead)}
/* the tier's real outcomes the doer CAN do now (law 6: only what really exists) */
function voWays(a,i){const W=[];if(voItem(a)>=0)W.push("cai");W.push("thu");if(i>0&&voSrv(a).length)W.push("mua");return W}
function voOdds(a,t,i){const tc=x=>(x===S?S.tamco:x&&x.tamco)||0;return odA(a,VB().o[i]+(tc(a)-tc(t))/VB().tcD)}
function voWhy(a,t,i){if(!t||a===t)return"không tự vu chính mình";if(VB().bac[i]&&(a===S?S.bac:a.bac||0)<VB().bac[i])return"không đủ bạc";if(i>0&&!voSrv(a).length)return"cần một người hầu để mua lời khai";return""}
/* law 1 (RV-E2-11 #1): the tier a doer may use on t = her harm band toward t (j24 bandVT: nhỏ → Nhẹ, nặng → Vừa, sát hại → Nặng), falling to a lower tier she can pay */
function voTierFor(a,t){if(!a||!t||a===t)return -1;let b=1;try{if(typeof bandVT==="function")b=bandVT(a,t)}catch(e){}let i=Math.max(0,Math.min(VB().k.length-1,(b|0)-VB().bandOff));
 for(;i>=0;i--)if(!voWhy(a,t,i))return i;return -1}
/* D-FOCUS-GM-4 (law 3 «face = tap», OD L2677; RV-E2-11 #1 family): the vo* act her old «Vu oan» road REALLY runs (runAct VO_OLD → this key), so its face reads it:
   voKeyFor = the key; voFace = that tier's own line (Tốn = khắc + the act's Đức / Bạc exact, Được / Mất = AOUT of the tier, odds word); voRange = the P16 face
   over the tiers she can open now (K-TIER-RANGE kitLineRange, like a TIER door face) */
function voKeyFor(a,t){const i=voTierFor(a,t);return i<0?"":VB().k[i]}
function voOpt(t,k){const A=ACT[k];return {n:"Vu oan",k,vk:k,act:1,o:A.o?actOdds(S,t,k):100,x:A.x||"",tonX:(fmt(A.c)||"").split(" · ").join(", ")}}
function voRange(t){try{const K=VB().k.filter(k=>ACT[k]&&ACT[k].ok(S,t));if(!K.length||typeof kitLineRange!=="function")return"";const shut=VB().k.filter(k=>!K.includes(k)).map(k=>(DOOR.byK("P16")||{tiers:{}}).tiers["a:"+k]).filter(Boolean);
 return kitLineRange(K.map(k=>optLine(voOpt(t,k))),{sure:1,note:shut.length?`${shut.join(", ")} chưa làm được`:""})}catch(e){console.error("vo range",e);return""}}
window.voKeyFor=voKeyFor;window.voOpt=voOpt;window.voRange=voRange;
/* one tap's REAL result (no roll): one outcome of the tier's pool, the planted deed + pieces (+ bought witnesses) — the caller rolled already */
function voHit(a,t,i){const B=VB(),P=B.P[i];const W=voWays(a,i);const w=W[Math.floor(Math.random()*W.length)];let what="",item=null;
 if(w==="cai"){const ix=voItem(a);const e=a.inv.splice(ix,1)[0];e.pby=e.by;e.gh=key(a);e.by=key(a);e.pl=1;t.inv=t.inv||[];t.inv.push(e);item=e.k;what=`lén cài ${(itm(e.k)||{}).n||"món đồ"} của mình vào rương ${nmOf(t)}`}
 else if(w==="thu"){const e={k:"thumao",gh:key(a),by:key(a),pl:1};t.inv=t.inv||[];t.inv.push(e);item="thumao";what=`sai người viết ${IT.thumao.n.toLowerCase()} ${nmOf(t)}, nhét vào rương ${t===S?"ngươi":"nàng"}`/* RV-E2-18 #3: her as the target reads «ngươi» (VANPHONG) */}
 const d=deedAdd(t,B.dk[i],null,B.n[i],`bị vu: ${w==="cai"?"đồ cấm trong rương":w==="thu"?"thư từ mạo bút tích":"tang vật"}`);if(d){d.pl=key(a);d.w=Math.max(d.w||0,B.n[i])}try{CHM.clear()}catch(e){}
 const h0=chHave(a,t,P);let n=0;for(let q=0;q<4&&n<B.n[i];q++){evA(a,t,B.n[i]-n,P);const n2=chHave(a,t,P)-h0;if(n2<=n)break;n=n2}/* the planted pieces are all pieces: a find that went to a witness (chWitGo) is topped up, measured on the store */const ids=[];if(B.wit[i]){const L=voSrv(a).slice(0,B.wit[i]);for(const s of L){const id="s"+s.sid;chSawAdd(t,P,id);ids.push(id)}const Wm=chWitS(a,t);Wm[P]=(Wm[P]||[]).concat(ids.filter(x=>!(Wm[P]||[]).includes(x)));
  if(!L.length){}else if(w==="mua"||!what)what=`bỏ bạc mua ${L.map(s=>s.name).join(", ")} khai đã thấy ${nmOf(t)} làm việc ấy`;else what+=`; bỏ bạc mua ${L.map(s=>s.name).join(", ")} làm chứng`}
 t.voL=(t.voL||[]).concat([{by:key(a),p:P,dk:B.dk[i],at:wk(),ids,item,n}]).slice(-B.keep);
 if(t!==S&&a===S)try{log(`Vu oan thành: ngươi ${what}. Ngươi nắm thêm ${n} chứng cứ ${chTW(P)} về ${nmOf(t)}${ids.length?` và ${ids.length} nhân chứng`:""}.`)}catch(e){}
 if(t!==S&&roll(VB().mo.npc))try{voMinh(t,a)}catch(e){console.error("vo npc minh",e)}
 return `${NMc(a)} ${what}: ${n} chứng cứ ${chTW(P)} về ${NM(t)}${ids.length?` · ${ids.length} nhân chứng`:""}. `}
function voDo(a,t,i){const B=VB();ap(a,{duc:B.duc[i]});if(B.bac[i])ap(a,{bac:-B.bac[i]});a.schemes=(a.schemes||0)+1;
 const c=caught(a,t,false,`vu oan ${NM(t)}`);if(c){try{deedAdd(a,"frame",t,null,`vu oan ${nmOf(t)}`)}catch(e){}return `${c}${NMc(a)} bị lộ: mang tội vu oan giá họa (tội vừa). `}
 if(!aRoll(voOdds(a,t,i),a))return `${NMc(a)} bày kế vu oan ${NM(t)} nhưng chưa thành; chưa ai hay biết. `;
 return voHit(a,t,i)}
for(let i=0;i<3;i++){const k=VB().k[i];
 A(k,"Vu oan",{c:{get duc(){return VB().duc[i]},get bac(){return VB().bac[i]?-VB().bac[i]:0}},ok:(a,t)=>!voWhy(a,t,i),o:(a,t)=>voOdds(a,t,i),
  get x(){return `cài đồ / thư mạo bút tích${i?" / mua người khai":""}`},
  f:(a,t)=>voDo(a,t,i)})}
/* MINH OAN: the accused a clears the newest plant on her (by holder t or anyone): real evidence never clears (law 6a) */
function voMinhO(a,fr){const tc=x=>(x===S?S.tamco:x&&x.tamco)||0;return odA(a,VB().mo.o+(tc(a)-tc(fr))/VB().mo.tcD)}
function voMinh(a,hint){const L=(a.voL||[]).filter(r=>r&&byKey(r.by));if(!L.length)return `Chứng cứ về ${NM(a)} là thật; không có gì để minh oan. `;
 const r=(hint&&L.slice().reverse().find(x=>x.by===key(hint)))||L[L.length-1];const fr=byKey(r.by);if(!aRoll(voMinhO(a,fr),a))return `${NMc(a)} xin minh oan nhưng chưa tìm ra đồ bị cài, thư giả hay người khai gian. `;
 a.wrongs=(a.wrongs||[]).filter(d=>!(d&&d.pl===r.by&&d.k===r.dk));a.dw=(a.wrongs||[]).reduce((s,d)=>s+(d.w||0),0);try{CHM.clear()}catch(e){}
 let burnt=0;for(const h of [S].concat(rivals||[])){if(!h||h===a)continue;const m=chSync(h,a);const have=m[r.p]||0;if(have>0){const cap=chCapC(a,r.p);const x=h===fr?Math.min(have,r.n||0):Math.max(0,have-cap)/* the framer's own planted pieces go; anyone else keeps only what real deeds still carry */;if(x>0)burnt-=evA(h,a,-x,r.p)}
  const Wm=chWitS(h,a);if(Wm[r.p])Wm[r.p]=Wm[r.p].filter(id=>!r.ids.includes(id))}
 if(a.wsee&&a.wsee[r.p])a.wsee[r.p]=a.wsee[r.p].filter(id=>!r.ids.includes(id));
 let back="",found=r.ids.length?"người khai bị mua":"tang vật";if(r.item){const ix=(a.inv||[]).findIndex(e=>e&&e.gh===r.by&&e.pl&&e.k===r.item);
  if(r.item==="thumao"){found=IT.thumao.n.toLowerCase();if(ix>=0){a.inv.splice(ix,1);back=` · ${found} bị đốt trước mặt Cung Chính ti`}}/* the letter is evidence of the framing: burnt, never handed back */
  else{found="đồ bị cài";if(ix>=0){const e=a.inv.splice(ix,1)[0];delete e.pl;delete e.gh;if(e.pby)e.by=e.pby;else delete e.by;delete e.pby;fr.inv=fr.inv||[];fr.inv.push(e);back=` · ${(itm(e.k)||{}).n||"món đồ"} trả về ${nmOf(fr)}`}}}
 a.voL=(a.voL||[]).filter(x=>x!==r);try{deedAdd(fr,"frame",a,null,`vu oan ${nmOf(a)}`)}catch(e){}try{CHM.clear()}catch(e){}const g=evA(a,fr,r.n||VB().mo.nDef,"vua");relAdd(a,fr,VB().mo.rel);
 return `${NMc(a)} minh oan được: tìm ra ${found} — ${burnt} chứng cứ gian bị hủy${back}. ${NMc(fr)} mang tội vu oan giá họa (tội vừa); ${NM(a)} nắm ${g} chứng cứ về ${fr===S?"ngươi":"nàng"}. `}
A("minhoan","Minh oan",{c:{},ok:(a,t)=>a===S?(S.voL||[]).length>0||evG(t,S)>0:(a.voL||[]).length>0,o:(a,t)=>{const L=(a.voL||[]);const fr=L.length?byKey(L[L.length-1].by):t;return voMinhO(a,fr||t)},
 get x(){return "thành: chứng cứ vu oan bị hủy, kẻ vu oan mang tội vu oan giá họa (tội vừa) · hỏng: chứng cứ thật thì không minh oan được"},f:(a,t)=>voMinh(a,t)});
window.voMinh=voMinh;window.voDo=voDo;window.voHit=voHit;window.voTierFor=voTierFor;
/* law 3 (RV-E2-11 #3): the card's Thành / Hỏng rows (AOUT, the act line every card reads); the pieces + bought witnesses she gains ARE the gain → marked as gain
   (the j15 / ACT-MOVE-6 «<span class="g">» convention), never «Thành: Không được gì thêm» with the pieces pushed under Kèm (same fix as AOUT.accuse, RV-221 #4) */
try{for(let i=0;i<3;i++)AOUT[VB().k[i]]=[`<span class="g">nắm thêm ${VB().n[i]} chứng cứ về nàng (mức ${VB().T[i]})${VB().wit[i]?` và ${VB().wit[i]} nhân chứng mua được`:""}</span>`/* E2-EVID-DOOR-4 (RV-E2-23 #1, law 3): the kit face reads «nắm (thêm) N chứng cứ về nàng» in its own words (jk2b kitHintPhrase «sw»); «tội» in the clause made the kit colour it a LOSS and drop it (THÀNH «chẳng được gì»); ONE piece, no « · » inside the gain span (jaudit tin() splices at the first «·») */,"lộ: ngươi mang tội vu oan giá họa (tội vừa), nàng nắm chứng cứ về ngươi"];
 AOUT.minhoan=[`<span class="g">chứng cứ vu oan bị hủy, kẻ vu oan mang tội vu oan giá họa (tội vừa)</span>`,"chưa tìm ra (chứng cứ thật thì không minh oan được)"]}catch(e){}
/* the ONE door row «Vu oan» (TIER: Nhẹ · Vừa · Nặng); the old multi-step framing roads hide behind it (law 2: no chain); kframe (con nàng) stays in «Hại hoàng tự» */
try{if(DOOR.add&&!DOOR.byK("P16")){DOOR.add({k:"P16",n:"Vu oan",cat:"hai-nguoi",kinds:["rival","hh","card"],rep:"Vu oan",h:"Chọn mức vu oan nàng.",re:/^$/,acts:{a:VB().k.slice()},
  tiers:{"a:vonhe":"nhẹ","a:vovua":"vừa","a:vonang":"nặng"}});DOOR.names=new Set(DOOR.T.map(r=>r.n));if(typeof ONE==="object"&&ONE.M)ONE.M.P16={mode:"tier"}}
 const P8=DOOR.byK("P8");if(P8)P8.hide=[...new Set((P8.hide||[]).concat(["a:frame","a:plant","a:giahoa"]))];}catch(e){console.error("vuoan door",e)}
/* ---- LAW 1 + LAW 2 (RV-E2-11 #1): the old framing roads frame / plant / giahoa are RETIRED for everyone — NPCs frame through the same three vo* acts ----
   (a) scheme bands + groups: the old keys leave every BANDS / RVGRP list; vonhe / vovua / vonang join bands nhỏ / nặng / sát hại and group «Hại nặng»
   (b) mind menus (j40 / jtruth frameW / j92 giahoa): an old key becomes the vo* act of the doer's band toward the target (weights add up)
   (c) runAct(a,t,frame|plant|giahoa) (npcFrame, any old caller) and wdFrame (jwd92b monthly giá họa) → the vo* act of the doer's band
   (d) HER old roads (doAct plant / frame / giahoa; the chest at her palace) open the «Vu oan» door P16 (one level, one tap) */
const VO_OLD=["frame","plant","giahoa"];window.VO_OLD=VO_OLD;
/* the NPC motive gate (j95 H95: no grudge / envy → no harm act) reads the vo* acts like the old roads it replaces */
try{if(typeof H95==="object"&&H95)for(const k of VB().k)H95.add(k)}catch(e){}
try{for(const G of RVGRP)G[1]=G[1].filter(k=>!VO_OLD.includes(k));const G=RVGRP.find(g=>g[0]==="Hại nặng");if(G)for(const k of VB().k)if(!G[1].includes(k))G[1].push(k)}catch(e){}
/* E2-EVID-DOOR-3 (RV-E2-18 #1, law 1): the old keys leave BANDS, but each band remembers them (VO_BAND) — the mind menu below lets the inner layers
   (j40 base add("frame") / add("plant"), j92 giahoa, jtruth frameW) see them while they run, then maps them to the vo* act of the doer's band: an NPC with a
   strong grudge frames at Vừa / Nặng again, never only at Nhẹ */
const VO_BAND=[];window.VO_BAND=VO_BAND;
try{BANDS.forEach((b,i)=>{VO_BAND[i]=b[2].filter(k=>VO_OLD.includes(k));b[2]=b[2].filter(k=>!VO_OLD.includes(k))});for(const [band,k] of [[1,"vonhe"],[2,"vovua"],[3,"vonang"]]){const b=BANDS[band];if(b&&!b[2].includes(k))b[2].push(k)}}catch(e){}
if(typeof mindMenu==="function"){const m0=mindMenu;mindMenu=function(v,t){let O;const add=[];try{BANDS.forEach((b,i)=>{for(const k of (VO_BAND[i]||[]))if(!b[2].includes(k)){b[2].push(k);add.push([b,k])}})}catch(e){}
  try{O=m0.apply(this,arguments)}finally{for(const [b,k] of add){const j=b[2].lastIndexOf(k);if(j>=0)b[2].splice(j,1)}}try{if(window.__voRaw/* test hook: the menu the old roads would give (LIVE parity check) */||!Array.isArray(O)||!O.some(x=>x&&VO_OLD.includes(x[0])))return O;const R=[];
  for(const x of O){if(!x||!VO_OLD.includes(x[0])){R.push(x);continue}const i=voTierFor(v,t);if(i<0)continue;const k=VB().k[i];const y=R.find(z=>z[0]===k);if(y)y[1]+=x[1];else R.push([k,x[1]])}return R}catch(e){return O}}}
{const ra0=runAct;runAct=function(a,t,k){if(VO_OLD.includes(k)&&a&&t){const i=voTierFor(a,t);if(i<0)return"";return ra0.call(this,a,t,VB().k[i])}return ra0.apply(this,arguments)}}
if(typeof wdFrame==="function"){wdFrame=function(a,t){const i=voTierFor(a,t);return i<0?"":voDo(a,t,i)}}
if(typeof doAct==="function"){const d0=doAct;doAct=function(i,k){if(VO_OLD.includes(k)){const v=rivals[i];if(v&&v.alive&&!v.out&&typeof doorOpen==="function"){doorOpen(v,"P16");try{render()}catch(e){}return}}return d0.apply(this,arguments)}}
/* ---- RV-E2-18 #2 (law 2 «no multi-step chains», OD L2935): HER old multi-week framing chain is closed everywhere ----
   (e) j70: OWN70 loses frame / plant / giahoa (j70Wants → false: no «Bày mưu» card for them); start70(v, old key) — the threat card «Lời cảnh báo» row
       and any other caller — opens the ONE «Vu oan» door P16 instead (one level Nhẹ · Vừa · Nặng, one tap, the tier's result pool); the row itself
       reads «Vu oan nàng trước» (j70 thrOpts70)
   (f) jsgame: the scheme mini-game no longer sits on the old keys (a data-a="frame" act card falls through to doAct → P16)
   (g) law 1 + law 11 (the family of tables keyed by the old act): her defence orders (j70 ORD70 canh / giuchung), the BIG / rash / crime / caught /
       dirty / emotion / route / memory tables read vo* like the old «frame» they replace — run after the whole script (some tables load later) */
function voDoorCard(v){try{const i=rivals.indexOf(v);if(i<0||!v.alive||v.out)return null;const d=mkP("door",{r:i,k:"P16"});if(!d)return null;
 return{t:(DOOR.byK("P16")||{}).n||"Vu oan",h:d.t,opts:d.o,who:d.who,pid:d.pid,pp:d.pp}}catch(e){console.error("vo door card",e);return null}}
window.voDoorCard=voDoorCard;
try{if(typeof OWN70==="object")for(const k of VO_OLD)delete OWN70[k]}catch(e){}
if(typeof start70==="function"){const s0=start70;start70=function(v,k){if(VO_OLD.includes(k)){const c=voDoorCard(v);return c||{t:"Vu oan",h:"<p>Lúc này chưa vu oan nàng được.</p>",opts:[{n:"Thôi"}]}}return s0.apply(this,arguments)}}
try{if(typeof SG==="object"&&SG&&SG.K)for(const k of VO_OLD)delete SG.K[k]}catch(e){}
function voAlias(){const V=VB().k;const T=[];
 for(const n of ["BIG","CRIME","ACAUGHT","DIRTY","EMO_HARM","RT_HARM"]){try{const L=eval(n);if(Array.isArray(L)&&L.includes("frame")){for(const k of V)if(!L.includes(k))L.push(k);T.push(n)}}catch(e){}}
 for(const n of ["MIND_MENU"]){try{const O=window[n];if(O&&typeof O==="object"&&O.frame!=null){for(const k of V)if(O[k]==null)O[k]=O.frame;T.push(n)}}catch(e){}}
 try{for(const o of ["canh","giuchung"])if(ORD70[o]&&Array.isArray(ORD70[o].acts)){for(const k of V)if(!ORD70[o].acts.includes(k))ORD70[o].acts.push(k);T.push("ORD70."+o)}}catch(e){}
 window.VO_ALIAS=T;return T}
window.voAlias=voAlias;setTimeout(voAlias,0);
/* Minh oan for HER: in the panel of a person holding evidence on her (jdback's section), one button */
if(typeof evidenceOf==="function"){const e0=evidenceOf;evidenceOf=function(p){const E=e0.apply(this,arguments);try{if(E&&p&&p!==S&&(S.voL||[]).length){const A0=ACT.minhoan;
  E.back=(E.back||[]).concat([{k:"minhoan",n:"Minh oan",why:"",line:`${word(oddsCl(A0.o(S,p)))} · tốn: ${voKh(p,"minhoan")} khắc · thành: <span class="g">chứng cứ vu oan về ngươi bị hủy, kẻ vu oan mang tội vu oan giá họa (tội vừa)</span> · hỏng: chưa tìm ra`}])}}catch(e){console.error("minh panel",e)}return E}}
}catch(e){console.error("jevdoor vuoan",e)}})();
