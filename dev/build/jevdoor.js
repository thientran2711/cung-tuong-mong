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
 const x=[lo!=null?`tốn: ${lo===hi?lo:`${lo}–${hi}`} khắc`:"",g||`thành: ${R.map(r=>r.n).join(" · ")} chứng cứ`].filter(Boolean).join(" · ");
 const row={n:`${EV.N.gd} · nhẹ`,x,go:()=>{DOOR.card(`${EV.N.gd} chứng cứ`,`${title||P11.h} ${R.map(r=>r.n).join(" · ")}`,R)}};
 if(!on.length)row.off={why:(R[0].off&&R[0].off.why)||"chưa làm được"};return row}
EV.l1=function(M,v,title){const out=[];const gd=evGd(M,v,title);if(gd)out.push(gd);
 const u=evPick(M,EV.uh,v);if(u)out.push(evRow(u,EV.N.uh,"vừa"));const t=evPick(M,EV.to,v);if(t)out.push(evRow(t,EV.N.to,"nặng"));return out};
EV.l2=evL2;EV.pick=evPick;
const R0=DOOR.rowsJ2;DOOR.rowsJ2=function(r,M,v){if(!r||r.k!=="P11")return R0.apply(this,arguments);try{return EV.l1(M||[],v)}catch(e){console.error("evdoor",e);return R0.apply(this,arguments)}};
/* the Chứng cứ panel (j79 kitEvidencePanel «Dùng chứng cứ»): the same three rows (law 11: one shape wherever the door shows) — evidenceActs rows → members */
EV.panelRows=function(v,E){const M=(E||[]).map(a=>({id:"a:"+a.k,n:a.n||(ACT[a.k]?ACT[a.k].n:a.k),x:a.line||"",off:!!a.why,why:a.why||"",go:()=>{try{if(a.go)a.go();else evidenceDo(v.id,a.k)}catch(e){console.error("evdoor panel",e)}}}));
 const used=new Set([].concat(EV.L2.mua,EV.L2.ban,EV.L2.doi,EV.uh,EV.to));return {rows:EV.l1(M,v,"Dùng chứng cứ về nàng:"),rest:M.filter(m=>!used.has(m.id))}};
/* the panel's members (law 11: the same door everywhere): evidenceActs (j78: Tố giác / Trình, Uy hiếp, Bán …) + Mua / Đổi chứng cứ (jevtrade) + Mua lại / Đổi chác
   (jdback, proof on HER) — each with its own kit line (odds word · tốn · thành · hỏng, the act's own BAL numbers); the theft (dbtrom) stays in jdback's own section */
function evLine(k,v){const A=ACT[k];if(!A)return null;const p0=typeof J78==="object"?J78.cardV:null;try{if(typeof J78==="object")J78.cardV=v;
 let ok=true;try{ok=!A.ok||A.ok(S,v)}catch(e){ok=false}const o=typeof A.o==="function"?A.o(S,v):null;const w=o!=null&&typeof word==="function"&&typeof oddsCl==="function"?word(oddsCl(o)):"";
 const kh=typeof hkK==="function"?hkK(k):1;const c=typeof fmt==="function"?fmt(A.c||{}):"";const line=actLineRaw(k,w,[`${kh} khắc`,c].filter(Boolean).join(", "));
 return {k,n:A.n,line,why:ok?"":"nàng không có thứ ngươi cần lúc này"}}catch(e){console.error("evdoor line",k,e);return null}finally{if(typeof J78==="object")J78.cardV=p0}}
EV.line=evLine;
if(typeof evidenceOf==="function"){const e0=evidenceOf;evidenceOf=function(p){const E=e0.apply(this,arguments);try{if(E&&p&&p!==S){E.acts=E.acts||[];const have=new Set(E.acts.map(a=>a.k));
  for(const k of ["muachung","doichung"])if(!have.has(k)){const L=evLine(k,p);if(L&&!L.why)E.acts.push(L)}
  for(const a of (E.back||[]))if(a&&(a.k==="dbmua"||a.k==="dbdoi")&&!have.has(a.k))E.acts.push(Object.assign({},a,{n:ACT[a.k]?ACT[a.k].n:a.n}));
  E.back=(E.back||[]).filter(a=>a&&a.k==="dbtrom")}}catch(e){console.error("evdoor ev",e)}return E}}
}catch(e){console.error("jevdoor",e)}})();
