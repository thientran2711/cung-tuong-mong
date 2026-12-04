/* ================= jrest: HAI CÁCH NGHỈ — mỗi cách một lựa chọn thật (owner 11/15) =================
   Before: "Nghỉ ngơi dưỡng sức" (1 khắc, Sức +20, "uống thuốc bổ, ngủ sớm") and "Nghỉ ngơi một lát" (1 khắc, Sức +6) cost the same,
   so the second was never worth taking, and the first gave a tonic and a night's sleep for free in any buổi.
   Now each card does what its own text says (numbers: BAL.rest*):
   - Nghỉ ngơi dưỡng sức = uống thuốc bổ, ngủ sớm: chỉ buổi tối; dùng hết số khắc còn lại trong ngày (ít nhất BAL.restDsMinK; buổi tối là buổi cuối
     nên đó là hết buổi tối, j76left); Sức +BAL.restDsSuc; cần một thang thuốc bổ trong rương (dùng thang rẻ nhất) HOẶC Bạc BAL.restDsBac mua thuốc.
   - Nghỉ ngơi một lát = mọi buổi, BAL.restLatK khắc, Sức +BAL.restLatSuc, không tốn gì, và bớt nỗi buồn/lo/giận… BAL.restLatEmo
     (jemo, chỉ khi tâm trạng đang xấu; bình thường hay vui thì không đổi — thẻ nói rõ).
   The cards are refreshed from the live state each time they are drawn or played, so Cần/Tốn/Được always match what happens. */
Object.assign(BAL,{restDsSuc:24,restDsBac:6,restDsMinK:2,restDsBuoi:"Buổi tối",restLatSuc:6,restLatK:1,restLatEmo:8});
const REST_BAD=["buon","gian","so","lo","ghen"];/* FEELINGS-18: every bad kind (BAL.feel.sg < 0) through restBad(k) */
function restBad(k){return typeof feelBad==="function"?feelBad(k):REST_BAD.includes(k)}
/* the cheapest tonic she owns (kind "Thuốc bổ"), or null */
function restTonic(){if(!S||!Array.isArray(S.inv))return null;let best=-1,pr=1e9;
 S.inv.forEach((e,i)=>{const it=e&&IT[e.k];if(it&&it.kd==="Thuốc bổ"&&!e.h&&!e.w&&(it.pr||0)<pr){pr=it.pr||0;best=i}});return best<0?null:{i:best,e:S.inv[best],it:IT[S.inv[best].k]}}
function restDsB(){const i=BUOI.indexOf(BAL.restDsBuoi);return i<0?BUOI.length-1:i}
function restDsK(){return Math.max(BAL.restDsMinK,typeof j76left==="function"?j76left(restDsB(),(S&&(S.buoi||0)===restDsB())?used:0):BAL.time.khac-(typeof used==="number"?used:0))} /* day-khắc audit: the khắc left in the DAY from buổi tối on (j76left), never a typed 4 */
function restDs(a){if(!a||a.rest!=="ds")return a;const T=restTonic(),k=restDsK();a.k=k;a.b=restDsB();a.o=100;a.w={suc:BAL.restDsSuc};a.l={};
 a.c=T?{}:{bac:-BAL.restDsBac};
 const B=BUOI[restDsB()].toLowerCase();a.t=`Uống thuốc bổ, ngủ sớm: ${(S.buoi||0)!==restDsB()?`chỉ ${B}, dùng hết số khắc còn lại trong ngày.`:(typeof j76left==="function"?j76left():BAL.time.khac-used)<BAL.restDsMinK?`cần còn ít nhất ${BAL.restDsMinK} khắc; hết ${B}.`:`dùng hết ${k} khắc còn lại trong ngày, hết ${B}.`}${T?"":" Rương không có thuốc bổ: sai người mua một chén."}`;
 /* ITEM-USE (b) (F-RV7 1/2/3/5): ONE line: Tốn = the tonic (with its unit, so the tier reader keeps it) + the season piece; Thành = the act's own gain
    (a.w) PLUS every piece's gain (the tonic's own IT use, the same BAL source as an NPC's cx:rest — law 1); Kèm = a missing season piece */
 a.restTon="";a.x=iuX(S,"rest",a.w,T?T.i:-1);a.tonIt=iuX.last.length?iuX.last.slice():undefined;
 a.go=()=>{const t=restTonic();if(t&&!(a.c&&a.c.bac)){const k=t.e.k,u=itm(k).use||{};const r=iuUse(S,t.i);log(`Ngươi sắc ${t.it.n} uống rồi ngủ sớm. ${typeof fmt==="function"?fmt(u):""} · rương còn ${iuLeft(S,k)} ${iuUnit(k)}.`.replace(/\s+·/," ·"));void r}
  else log("Ngươi sai người mua chén thuốc bổ, uống rồi ngủ sớm.");
  const s2=typeof iuSpend==="function"?iuSpend(S,"rest",false):"";if(s2)log(s2)};return a}
function restLat(a){if(!a||a.rest!=="lat")return a;const e=typeof emoGet==="function"?emoGet(S):{k:"binh",v:0};const bad=restBad(e.k)&&e.v>=15;
 a.k=BAL.restLatK;a.c={};a.o=100;a.w={suc:BAL.restLatSuc};a.l={};
 const tea=typeof iuPick==="function"&&iuOn()?iuPick(S,IU_TEA):-1;/* F-RV7 4: the sentence follows the real tea (or names none) */
 a.t=`Nằm nghỉ trong tẩm cung${tea>=0?`, pha một chén ${iuNm(S.inv[tea].k)}`:""}.${bad?"":` Tâm trạng đang ${typeof mbBand==="function"&&typeof kitMoodVal==="function"?mbBand(kitMoodVal()).name.toLowerCase():"bình thường"}: không đổi.`}`;
 a.x=[typeof iuX==="function"?iuX(S,"lat",a.w,-1):"",bad?`được: bớt ${EMO[e.k]} ${Math.min(BAL.restLatEmo,e.v)} (${e.v} → ${Math.max(0,e.v-BAL.restLatEmo)})`:""].filter(Boolean).join(" · ");/* ITEM-USE (b): the tea it brews; Thành = rest + tea (F-RV7 1) */a.tonIt=typeof iuX==="function"&&iuX.last.length?iuX.last.slice():undefined;
 a.go=()=>{const d=restLatEmo(S);if(d)log(`Nghỉ một lát, lòng nhẹ đi: bớt ${EMO[d[0]]} ${d[1]}.`);const s2=typeof iuSpend==="function"?iuSpend(S,"lat"):"";if(s2)log(s2)};return a}
/* ONE function (her card and an NPC's cx3:restLat, jagacts3): a bad feeling ≥ 15 eases by BAL.restLatEmo; returns [feeling, points eased] */
function restLatEmo(p){try{const m=p.emo;if(m&&restBad(m.k)&&m.v>=15){const v0=m.v;m.v=Math.max(0,m.v-BAL.restLatEmo);if(p===S)emoSync(S);return[m.k,v0-m.v]}}catch(x){}return null}
function restFix(a){return a&&a.rest==="ds"?restDs(a):a&&a.rest==="lat"?restLat(a):a}
/* ---------- ITEM-USE (b) (owner OD 30/11 ~18:50Z «Cái trà này nè, lấy dùng luôn ... sinh động không có nghĩa là tùm lum tùm la» + ruling ~21:15Z (3), both YES):
   the monthly allotment is spent by THESE two cards — NO new button, NO picker (the act takes the piece itself, law 2):
   «Nghỉ ngơi một lát» brews 1 tea (the oldest good tea; musty tea is never brewed for rest); «Nghỉ ngơi dưỡng sức» burns 1 coal in Đông / 1 ice in Hạ
   (SEASON) beside its tonic (restTonic, unchanged). Each piece goes through useItem (j8, the ONE item-use path: its own gain from BAL via
   IT[k].use / heat / cool; a tainted piece hurts as anywhere) → law 4, law 6c. BEFORE: one «tốn: 1 gói Trà … (rương còn N gói)» part per piece +
   «thành: <the piece's gain>»; none → the plain act, and the card says what is missing («kèm: hết trà …»), never blocked. AFTER: the log names
   each piece and what is left. NPCs (law 1): the NPC agents' same acts (jagacts3 cx3:restLat, jagacts cx:rest) call iuSpend on their own chest
   (+ the tonic, which her card buys / takes through restTonic). On/off: BAL.itemUse.on. ---------- */
Object.assign(BAL,{itemUse:{on:true}});
const IU_TEA=["trahop","tragoi"];/* good tea only: musty tea (tramoc) is never brewed for rest (it only loses) */
const IU_TONIC=["yensao","nhansam"];
function iuOn(){return !!(BAL.itemUse&&BAL.itemUse.on)}
function iuSeason(){try{return SEASON[S.month-1]}catch(e){return""}}
function iuUnit(k){return (typeof STIP_UNIT==="object"&&STIP_UNIT[k])||"món"}
function iuNm(k){return itm(k).n.replace(/ \(hàng kém\)$/,"")}
function iuLeft(p,k){return typeof invCount==="function"?invCount(p,e=>e&&e.k===k&&!e.h):(p.inv||[]).filter(e=>e&&e.k===k&&!e.h).length}
/* the piece an act takes: keys in preference order; among pieces of a key the OLDEST first (tea ages) */
function iuPick(p,keys){for(const k of keys){let best=-1;(p.inv||[]).forEach((e,i)=>{if(e&&e.k===k&&!e.h&&IT[k]&&(best<0||(e.d||0)<(p.inv[best].d||0)))best=i});if(best>=0)return best}return -1}
/* what each act spends: [{keys, miss}] */
function iuPlan(kind,tonic){if(kind==="lat")return[{keys:IU_TEA,miss:"hết trà: chỉ nằm nghỉ, không có chén trà"}];
 const s=iuSeason(),L=[];if(s==="Đông")L.push({keys:["thanbac","thanden"],miss:"không có than: phòng lạnh, không sưởi"});else if(s==="Hạ")L.push({keys:["bangda","bangvun"],miss:"không có băng: trời oi, không giải nhiệt"});
 if(tonic)L.push({keys:IU_TONIC,miss:""});return L}
function iuGain(k){const u=itm(k).use||{};return Object.keys(u).filter(x=>u[x]).map(x=>`${NAMES[x]||x} ${balSg(u[x])}`).join(", ")}
/* BEFORE: the card line — one «tốn:» part per piece (unit word + name: the tier reader keeps «1 gói …», drops a bare «1 Yến sào»), ONE «thành:»
   part = the act's own gain w + each piece's gain (summed per stat, law 3: the act's Sức never disappears), «kèm:» = a piece she lacks.
   tonicIx = her tonic's index (restDs, restTonic) or -1 */
function iuGainTxt(G){return Object.keys(G).filter(x=>G[x]).map(x=>`${NAMES[x]||x} ${balSg(G[x])}`).join(", ")}
function iuX(p,kind,w,tonicIx){const T=[],G=Object.assign({},w||{}),M=[];const add=k=>{const u=itm(k).use||{};for(const x in u)if(u[x])G[x]=(G[x]||0)+u[x]};
 /* one kit price piece per item «<Tên> -1» (the KIT «Tên N» Tốn form, like «Món trong rương -1»: kept in Tốn by every reader, card and tier popup) */
 if(tonicIx>=0&&p.inv[tonicIx]){const k=p.inv[tonicIx].k;T.push(`${iuNm(k)} -1`);add(k)}
 if(iuOn())for(const P of iuPlan(kind,false)){const i=iuPick(p,P.keys);if(i<0){if(P.miss)M.push(P.miss);continue}const k=p.inv[i].k;T.push(`${iuNm(k)} -1`);add(k)}
 iuX.last=T.map(t=>t.replace(/ -1$/," 1"));/* the same pieces as the kit option field tonIt (door tier rows print them in Tốn: jone tierRows → kitOptFinal / kitHideOut) */
 /* the pieces reach Tốn ONCE: in the door tier popup (ONE on: the two cards live in the «Nghỉ ngơi» door) through tonIt; a loose card (ONE off) through «tốn:» */
 const viaDoor=typeof ONE==="object"&&ONE&&ONE.on;if(T.length)T.splice(0,T.length,viaDoor?"":"tốn: "+T.join(", "));
 /* «thành:» FIRST: the door tier reader (kitLineRange) takes a line's first segment as its lead, so a «tốn:» there was dropped (F-RV7 2) */
 const g=iuGainTxt(G);return [g?"thành: "+g:"",T.filter(Boolean).join(" · "),M.length?"kèm: "+M.join(", "):""].filter(Boolean).join(" · ")}
/* kept for the scan / old callers: the item parts only */
function iuLine(p,kind,tonic){return iuX(p,kind,{},-1)}
/* the consumable branch of useItem (j8) for these pieces: useItem refuses a piece that is also a gift (it.gv: Trà Quân Sơn, yến…), which an act
   that brews / burns it must still spend — same gain (IT[k].use, BAL), same taint hurt (taintHit), the piece is used up (ilDur) */
function iuUse(p,i){const e=p.inv[i],it=e&&IT[e.k];if(!it||e.h)return"";p.inv.splice(i,1);const u=itm(e.k).use||{};const r6k=["sung","danh","duc","tamco","sac","tai"].filter(k=>(u)&&(u)[k]),r6b=r6k.map(k=>+p[k]||0);if(Object.keys(u).length)ap(p,u);const r6t=typeof fmt==="function"?[spGotSay(Object.fromEntries(r6k.map((k,i)=>[k,Math.round((+p[k]||0)-r6b[i])])),p),fmt(Object.fromEntries(Object.entries((u)||{}).filter(([k])=>!r6k.includes(k))))].filter(Boolean).join(" · "):"";if(e.t&&typeof taintHit==="function")taintHit(p,e,true);
 return `${typeof NMc==="function"?NMc(p):p.name} dùng ${it.n}. ${r6t}`}
/* AFTER: spend through useItem (j8) and name it; returns the text (her: logged; NPC: appended to the agent's line) */
function iuSpend(p,kind,tonic){if(!iuOn()||!p||p.dead)return"";const out=[];for(const P of iuPlan(kind,tonic)){const i=iuPick(p,P.keys);if(i<0)continue;const k=p.inv[i].k;
  const r=iuUse(p,i);if(!r)continue;out.push(`${r.replace(/\s+$/,"")} · rương còn ${iuLeft(p,k)} ${iuUnit(k)}`)}return out.join(" ")}
/* mark the two cards wherever they are dealt */
(function(){const p0=pool;pool=function(){const A=p0.apply(this,arguments);try{for(const a of A)if(a&&a.n==="Nghỉ ngơi dưỡng sức"){a.rest="ds";restDs(a)}}catch(e){}return A}})();
(function(){const s0=j76stand;j76stand=function(){const A=s0.apply(this,arguments);try{for(const a of A)if(a&&a.n==="Nghỉ ngơi một lát"){a.rest="lat";restLat(a)}}catch(e){}return A}})();
/* refresh from the live state on every draw and before playing */
(function(){const ch=cardH;cardH=function(a){try{restFix(a)}catch(e){}const h=ch.apply(this,arguments);return h}})();
/* ITEM-USE (b) (F-RV7): the tier popup reads the cards straight from the deck — refresh them from the live chest on every render */
(function(){const r0=render;render=function(){try{if(Array.isArray(deck))deck.forEach(restFix)}catch(e){}return r0.apply(this,arguments)}})();
(function(){const a0=act;act=function(i){try{if(Array.isArray(deck))restFix(deck[i])}catch(e){}return a0.apply(this,arguments)}})();
