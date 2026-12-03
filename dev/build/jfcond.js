/* ================= jfcond: KIT_FCOND — condition chip «Tên (bậc) · vì … · còn N tuần» + tap = «Vì sao · Cách chữa» card (KK87, MAIN 202) =================
   Owner 29/11 18:06Z (iPad, makeup screen, red dots on her cheeks): «Mặt bị mụn hay sao á, mà không biết lý do vì đâu, và cách chữa».
   18:08Z: the Hành sự stage figure showed no rash (a vừa rash at stage scale reads as blush) · 18:10Z «Mặt mụn mà sắc vẫn 99?» (HUD Sắc = raw S.sac).
   ONE kit part for every face / body condition that shows on a person (law 9 + 11), the same for her and for every NPC (law 1):
     KIT_FCOND.list(p)   → [{id, n, why, left, sac, cure:[words], card}] for every condition she may SEE on p (the KIT_FACEFX seen rule + j70 hủy dung)
     KIT_FCOND.chip(p,c) → the kit chip (kitChip «r» + data-kcond) · KIT_FCOND.chips(p) → every chip of p (kitChips)
     KIT_FCOND.open(p,id)→ HER condition with a cure card (rash · trúng độc · bệnh · hủy dung): that card (tiers nhẹ · vừa · nặng, law 2);
                           any other (NPC, dấu tát, phạt, lấm bẩn): the kit rule panel «Vì sao · Cách chữa»
     KIT_FCOND.loss(p)   → Sắc lost now by these conditions (the same numbers effSac subtracts) — the HUD Sắc shows S.sac − loss (part B)
   Places: top-bar state chips (hud2 «fc-<id>» → K3_STATE), every person card (KIT_FACEFX pcard hook + j70 scar hook use KIT_FCOND.chip),
   the mirror reveal card (jtoil «Tình trạng» row), the HUD Sắc cell + its tap panel (HXNOW.sac). Numbers: BAL.fcond + each condition's own table. */
(function(){if(typeof KIT_FACEFX!=="object"||!KIT_FACEFX)return;
Object.assign(BAL,{fcond:{xinSuc:6,xinTr:2,trW:4/* weeks of the thái y treatment roads (same as «Mời thái y» s.tr) */,pzW:2/* tuần the thái y poison roads (Mua / Xin thuốc giải độc) take off the poison */,selfSuc:3,selfW:1/* «Tự sắc thuốc giải»: Sức paid, tuần off (or on, when it fails) — F-LAW1-GAPS-B, was typed */,tyBac:30/* «Mời thái y chữa trị» (wound): bạc (was typed 30), her and NPCs */,rashO:35,rashY:15,rashSuc:3,rashTr:2/* F-LAW2-CURE (law 4): «Tự sắc thuốc thảo mộc» (rash) odds = rashO + Y thuật × rashY, Sức paid; rashTr = tuần the rash roads speed up (were typed) */}});/* «Sang Thái y viện xin thuốc» (the matching nặng road of «Mời thái y», law 2): Sức paid, tuần healed sooner */
const FC={};window.KIT_FCOND=FC;
const T=h=>String(h==null?"":h).replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();
const nmOf=p=>{try{return p===S?"ngươi":fxName(p)||"người ấy"}catch(e){return"người ấy"}};
const whoBy=k=>{try{if(!k)return null;if(k==="me")return S;const v=typeof RV==="function"?RV(k):null;return v||null}catch(e){return null}};
const left=u=>Math.max(1,(u|0)-wk());
const SCARHOW={phan:"phấn trộn độc",canh:"bát canh nóng hắt vào mặt",meo:"mèo dữ, ong độc",son:"son phấn hỏng","tai nan":"tai nạn",pox:"đậu mùa để lại"};
/* per condition: name (with its tier word), why (what she can know), weeks left, cure roads in words, her cure card */
const INFO={
 rash:(p,x)=>({n:`Nổi mẩn (${x.name})`,why:p.rash&&p.rash.how?p.rash.how:"không rõ vì đâu",left:x.weeksLeft,
  cure:["Để tự khỏi, hoặc đeo mạng che mặt nếu có trong rương · nhẹ","Tự sắc thuốc thảo mộc · vừa","Thuốc thái y · nặng: mời thái y kê thuốc (bạc), không đủ bạc thì sang Thái y viện xin (Sức)"],card:"rashcard",title:"Nổi mẩn"}),
 doc:(p,z)=>{const known=!!(z.dx||z.ill);return{n:known?"Trúng độc":"Môi tím tái",why:known?(z.how||"trúng độc"):"chưa rõ vì đâu: mời thái y bắt mạch mới biết",left:z.until?left(z.until):null,
  cure:["Nằm nghỉ chờ khỏi · nhẹ","Tự sắc thuốc giải độc · vừa","Giải độc · nặng: mời thái y (bạc), hoặc uống thuốc giải trong rương, hoặc sang Thái y viện xin (Sức)"],card:"pzcard",title:"Trúng độc"}},
 ill:(p,st)=>st.ill?{n:fxIllName(st.ill),why:"lâm bệnh",left:null,cure:["Tĩnh dưỡng · nhẹ","Tự bốc thuốc · nhẹ","Sang Thái y viện xin thuốc · vừa"],card:p===S?"ill":null,title:"Bệnh"}
  :{n:st.weak?"Sắc mặt nhợt nhạt":"Người ốm yếu, xanh xao",why:st.kid?"thân thể còn yếu":"Sức cạn kiệt",left:null,cure:["Nghỉ ngơi cho lại Sức"]},
 tat:(p,z)=>{const by=whoBy(z.by);const sv=(typeof slapSev==="function"?slapSev(p):1)||1;return{n:`Má in dấu tay (${BAL.slap.nm[sv]})`,why:`${by?(by===S?"ngươi":by.name):"có người"} tát${z.why?" ("+z.why+")":""}`,left:left(z.until),
  cure:["Để tự lặn","Đeo mạng che mặt: bớt Sắc mất"]}},
 phat:(p,z)=>({n:`${(typeof PEN_N==="object"&&PEN_N[z.k])||"Bị phạt"} · đi chậm`,why:z.why?z.why:"bị phạt",left:left(z.until),cure:["Để tự lành: đi lại chậm tới khi khỏi"]}),
 lkface:(p,z)=>FC.lk(p,z,"Điểm trang lại (rửa mặt, chải tóc) hoặc chờ sang tuần"),
 lkhair:(p,z)=>FC.lk(p,z,"Điểm trang lại (rửa mặt, chải tóc) hoặc chờ sang tuần"),
 lkcloth:(p,z)=>FC.lk(p,z,"Thay y phục hoặc chờ sang tuần")};
FC.lk=(p,z,c)=>{const w=z.L.map(([id,x])=>x.why).filter(Boolean);return{n:lkChips(z.L),why:w.length?[...new Set(w)].join(", "):"vướng bụi, mưa gió ngoài trời",left:null,cure:[c]}};
FC.INFO=INFO;
/* every condition she may see on p (the registry's own seen + chip gate: a chip that is null stays hidden, e.g. poison on a stranger's face without an eye for it) */
FC.list=function(p){const out=[];p=KIT_FACEFX.person(p)||p;if(!p)return out;
 KIT_FACEFX.each(p,(d,st)=>{try{if(!INFO[d.id]||!KIT_FACEFX.seenOf(d,p,st))return;if(d.chip&&!d.chip(p,st))return;if(d.id==="ill"&&st.ill&&p!==S&&["consort","player"].includes(KIT_FACEFX.kind(p)))return;
  const i=INFO[d.id](p,st);if(!i)return;i.id=d.id;i.sac=d.sac?Math.round(d.sac(p,st)||0):0;out.push(i)}catch(e){}});
 try{if(typeof scarOf==="function"&&p.scar&&(p===S||(typeof knows==="function"&&knows(p)))){const s=scarOf(p);if(s)out.push({id:"scar",n:`Hủy dung (${s.name})`,why:SCARHOW[p.scar.how]||"vết thương trên mặt",left:s.weeksLeft,sac:FC.scarLoss(p,s),
  cure:["Để tự lành, hoặc đeo mạng che mặt nếu có trong rương · nhẹ","Chữa thuốc · vừa: mời thái y (bạc), không đủ bạc thì sang Thái y viện xin (Sức)","Lành không sẹo · nặng: Ngọc dung cao trong rương, hoặc mua (bạc), hoặc xin Thái hậu ban Tuyết liên"],card:"j70scar",title:"Chữa vết thương"})}}catch(e){}
 return out};
/* RV-197c (law 4): the scar's Sắc loss = what effSac takes for it (j70 + jveil veil grades), measured, never a second formula */
FC.scarLoss=function(p,s){try{if(typeof effSac==="function"&&p&&p.scar){const sc=p.scar;let a;try{p.scar=null;a=effSac(p)}finally{p.scar=sc}return Math.max(0,Math.round(a-effSac(p)))}}catch(e){}return s&&s.sacLost||0};
FC.text=c=>`${c.n} · vì ${c.why}${c.left?` · còn ${c.left} tuần`:""}`;
FC.short=c=>`${c.n}${c.left?` · còn ${c.left} tuần`:""}`;
FC.ref=p=>{try{if(p===S)return"me";if((rivals||[]).includes(p))return String(p.id);if(p&&p.sid!=null)return"sv:"+p.sid;return p&&p.name?p.name:""}catch(e){return""}};
FC.chip=function(p,c,short){return kitChip(esc0(short?FC.short(c):FC.text(c))+" ›","r").replace('<span class="kchip r"',`<span class="kchip r kcond" role="button" tabindex="0" data-kcond="${c.id}" data-kcp="${esc0(FC.ref(p))}" title="Chạm để xem vì sao, cách chữa"`)};
function esc0(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}
FC.chips=function(p,short){const L=FC.list(p);return L.length?kitChips(L.map(c=>FC.chip(p,c,short))):""};
FC.loss=function(p){return FC.list(p===undefined?S:p).reduce((s,c)=>s+(c.sac||0),0)};
/* Sắc lost by every condition, including the ones she cannot see on someone else (rules side); for HER = all of hers */
FC.lossAll=function(p){/* RV-197c (law 4): the face conditions with the SAME d.sac jface's effSac subtracts + the scar MEASURED from effSac (FC.scarLoss: j70 + jveil veil grades) — never the fixed 2/3 copy; the veil item's own effect is wear, not a condition */let n=0;try{KIT_FACEFX.each(p,(d,st)=>{if(d.sac)n+=Math.round(d.sac(p,st)||0)})}catch(e){}try{if(p&&p.scar)n+=FC.scarLoss(p,typeof scarOf==="function"?scarOf(p):null)}catch(e){}return n};
/* F-PNUM (B21 / B25, law 3 + law 4 ONE CORE): the Sắc she PLAYS WITH = effSac (j8 base + what she wears − face conditions − scar: the one value every roll reads).
   The HUD, the «gốc» chip, every result card (j19 rkVal / rsnap) and the mirror card read THIS one number, so a worn piece «mặc: Sắc +2» moves the bar
   and a «Vụng về» face's −5 shows on the card that made it. Old saves / no effSac: base − conditions as before. */
FC.wear=function(p){try{const w=typeof wearBonus==="function"?wearBonus(p||S):null;return w?Math.round(w.sac||0):0}catch(e){return 0}};
FC.sacNow=function(p){p=p||S;if(p===S){try{if(typeof effSac==="function"){const v=effSac(p);if(isFinite(v))return Math.max(0,Math.round(v))}}catch(e){}return Math.max(0,(p.sac||0)-FC.lossAll(p))}
 /* another person (F-RV11 #1, law 6 / KK87): what SHE can see of her — base + what she wears − only the conditions that show (FC.loss); a hidden poison
    (no chip) never moves the Sắc shown on that person's card, while effSac (her real Sắc in rolls) still counts it */
 return Math.max(0,Math.round((p.sac||0)+FC.wear(p))-FC.loss(p))};
/* the ONE Sắc text for every place that prints a person's Sắc (law 11 scan dev/test/kk87-fcond-scan.js): «59 · gốc 71» while a condition takes some off.
   For someone else only what she can SEE counts (a hidden poison never shows on their number). */
window.sacShow=function(p){try{p=p||S;const base=Math.round(p.sac||0);const v=FC.sacNow(p);return v<base?`${v} · gốc ${base}`:v/* «gốc N» only when lower (KK87); a worn piece raises the one number */}catch(e){return p&&p.sac}};
/* the tap: her cure card, else the kit rule panel */
FC.open=function(p,id){try{if(!S||S.dead)return;p=KIT_FACEFX.person(p)||p;const c=FC.list(p).find(x=>x.id===id);if(!c)return;
 if(p===S&&c.card){if(c.card==="ill"&&typeof illOpen==="function"){if(illOpen()!==false)return}
  else{const d=typeof mkP==="function"?mkP(c.card,{}):null;if(d){Q.unshift({t:c.title||c.n,h:d.t,opts:d.o,who:d.who||(typeof pMe==="function"?pMe():null),pid:d.pid,pp:d.pp});showModal();return}}}
 const rows=[["Vì sao",c.why,"t"]];if(c.sac)rows.push(["Mất",`Sắc −${c.sac}`,"r"]);if(c.left)rows.push(["Còn",`${c.left} tuần nữa mới khỏi`,"t"]);
 const who=p===S?"Ngươi":(fxName(p)||"Người ấy");
 Q.unshift({t:c.n,h:`<p>${who}: ${c.n.toLowerCase()}.</p>`,kit:{kind:"info",title:c.n,sections:[{h:"Tình trạng",rows},{h:"Cách chữa",rows:c.cure.map(w=>["·",w,"t"])}]}});showModal()}catch(e){console.error("kitCond",e)}};
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-kcond]");if(!b)return;e.stopPropagation();e.preventDefault();
 const r=b.dataset.kcp;const p=r==="me"?S:KIT_FACEFX.person(r);if(p)FC.open(p,b.dataset.kcond)},true);
document.addEventListener("keydown",e=>{if(e.key!=="Enter"&&e.key!==" ")return;const b=e.target.closest&&e.target.closest("[data-kcond]");if(b){e.preventDefault();b.click()}},true);
/* ---------- place 2 (KK87b, owner 29/11 18:24Z at Thái y viện, tab «Y dược»: «Tới gặp thái y mà không biết tìm mua thuốc chưa dị ứng ở đâu luôn»):
   the physician's own cards carry the cure of every condition she has that a physician cures — the SAME option objects as the chip's cure card
   (mkP(rashcard / pzcard / j70scar).o, law 4: one code path, one number): the physician roads of that card, named for what she buys / asks
   («Mua thuốc trị mẩn · nặng» = the bạc road, «Xin thuốc trị mẩn · nặng» = its matching Sức road, law 2); her illness keeps «Xin chữa bệnh» (P3C.treat).
   The pulse cards («Xin bắt mạch» · «Mời thái y bắt mạch» · «Xin bắt mạch») SAY what they do to a condition: a pulse names a hidden
   poison (jthaiy req → pz.dx) but cures no rash / poison / wound — the card points to the cure card by name. */
const DOCRX=/thái y|Thái y viện|Ngọc dung/;
const DOCN={rash:["thuốc trị mẩn","khỏi mẩn sớm"],doc:["thuốc giải độc","độc mau tan"],scar:["thuốc trị vết thương","vết thương mau lành"]};
FC.docOpts=function(){const A=[];try{if(!S||S.dead)return A;for(const c of FC.list(S)){const N=DOCN[c.id];if(!N||!c.card||c.card==="ill")continue;const d=typeof mkP==="function"?mkP(c.card,{}):null;if(!d||!d.o)continue;
  for(const o of d.o){if(!o||!DOCRX.test(o.n||"")||/trong rương/.test(o.n||""))continue;/* F-LAW2-CURE: the card's ONE tier button runs the road picked now; a chest road is no physician purchase */const tier=((o.n.match(/· (nhẹ|vừa|nặng)/)||[])[1])||"";const pay=o.fx&&o.fx.bac<0;
   const n=/Ngọc dung/.test(o.n)?`Mua thuốc Ngọc dung cao${tier?" · "+tier:""}`:`${pay?"Mua":"Xin"} ${N[0]}${tier?" · "+tier:""}`;
   const a={n,c:Object.assign({},o.fx||{}),o:100,inner:1,dom:"Sức khỏe",fc:c.id,x:`${/Ngọc dung/.test(o.n)?"lành không sẹo":N[1]}: ${o.x||""}`,go:o.go};if(o.off){a.off=o.off;a.lock=true;a.t=o.off.why}if(o.lock){a.lock=true;a.t=o.t||a.t}A.push(a)}}}catch(e){console.error("fc docOpts",e)}const TR=a=>({"nhẹ":0,"vừa":1,"nặng":2})[(a.n.match(/· (nhẹ|vừa|nặng)$/)||[])[1]]||0;return A.sort((a,b)=>a.fc!==b.fc?0:(TR(a)-TR(b))||(/^Mua/.test(b.n)-/^Mua/.test(a.n)))};/* per condition: nhẹ · vừa · nặng (law 2), in a tier Mua (bạc) first, then its matching Xin (Sức) road */
FC.pulseNote=function(){try{if(!S)return"";const L=FC.list(S).filter(c=>DOCN[c.id]);const P=[];
 if(S.pz&&S.pz.until>wk()&&!S.pz.dx)P.push("nhận ra ngươi trúng độc");
 const no=L.map(c=>c.id==="rash"?"mẩn":c.id==="doc"?"độc":"vết thương");if(no.length)P.push(`không chữa ${[...new Set(no)].join(", ")}: xem thẻ «${L.map(c=>"Mua/Xin "+DOCN[c.id][0]).join("», «")}»`);
 return P.join(" · ")}catch(e){return""}};
const PULSE=/^(Xin bắt mạch|Mời thái y bắt mạch)$/;
const pulseX=a=>{if(!a||!PULSE.test(a.n||"")||a.__fcp)return a;const t=FC.pulseNote();return t?Object.assign({},a,{x:`${a.x||""} · kèm: ${t}`,__fcp:1}):a};
if(typeof talkOpts==="function"){const t0=talkOpts;talkOpts=function(p){const A=t0.apply(this,arguments);try{if(p&&p.kind==="ty"&&Array.isArray(A)&&S&&!S.out){const D=FC.docOpts();const r=A.map(pulseX);r.unshift(...D);return r}}catch(e){console.error("fc talk",e)}return A};window.talkOpts=talkOpts}
if(typeof illCards==="function"){const i0=illCards;illCards=function(){const A=i0.apply(this,arguments);try{return Array.isArray(A)?A.map(pulseX):A}catch(e){return A}};window.illCards=illCards}
/* ---------- place 1: top-bar state chips (hud2 «fc-<id>», shown by k3Stage through K3_STATE; tap → k3Explain → this button) ---------- */
const IDS=["rash","doc","tat","phat","scar","lkface","lkhair","lkcloth","ill"];
try{for(const id of IDS)if(!K3_STATE.includes("fc-"+id))K3_STATE.push("fc-"+id)}catch(e){}
if(typeof renderHud2==="function"){const r0=renderHud2;renderHud2=function(){const r=r0.apply(this,arguments);try{const el=$("hud2");if(!el||!S)return r;el.querySelectorAll('.hc[data-hx^="fc-"]').forEach(x=>x.remove());
  for(const c of FC.list(S)){if(c.id==="ill"&&el.querySelector('.hc[data-hx="ill"]'))continue;/* her illness already has its HUD chip (opens the illness card) */
   el.insertAdjacentHTML("beforeend",`<button class="hc hot" data-hx="fc-${c.id}" data-kcond="${c.id}" data-kcp="me">${esc0(c.n.replace(/\s*\(.*\)$/,""))}${c.left?` <b>${c.left} tuần</b>`:""}</button>`)/* top bar: short (name · weeks); the tier, the why and the cure are one tap away */}}catch(e){console.error("fc hud",e)}return r}}
/* ---------- part B: the HUD Sắc = what she plays with now (S.sac − conditions), the reason on tap (HXNOW.sac) ---------- */
function fcSac(){try{const c=$("hud-sac");if(c&&typeof kitStatSet==="function"&&S&&!S.dead){const L=FC.lossAll(S),v=FC.sacNow(S);
 const W=FC.wear(S);kitStatSet(c,v,{title:L||W?`Sắc ${v} (gốc ${S.sac}${W?`, đồ đang mặc +${W}`:""}${L?", "+FC.list(S).filter(x=>x.sac).map(x=>`${x.n.toLowerCase()} −${x.sac}`).join(", "):""}) · chạm để xem đủ`:`Sắc ${v} · chạm để xem đủ`});c.classList.toggle("kfcdown",v<Math.round(S.sac||0))}}catch(e){}}
FC.hudSac=fcSac;/* jk3 k3Hud (module scope) writes S.sac on every render / renderHUD / renderHud2: this runs right after each of them */
for(const f of ["render","renderHUD","renderHud2"])try{const f0=window[f];if(typeof f0==="function")window[f]=function(){const r=f0.apply(this,arguments);fcSac();return r}}catch(e){}
try{if(typeof HXNOW==="object"){const h0=HXNOW.sac;HXNOW.sac=function(){const R=(h0?h0.apply(this,arguments):null)||[];if(!S)return R;const L=FC.list(S).filter(x=>x.sac),W=FC.wear(S);if(!L.length&&!FC.lossAll(S)&&!W)return R;
  const rows=[["Sắc gốc",`${S.sac}`,"t"]];if(W)rows.push(["Đồ đang mặc",`Sắc +${W}`,"g"]);for(const c of L)rows.push([c.n,`Sắc −${c.sac} · còn ${c.left||"?"} tuần`,"r"]);rows.push(["Sắc lúc này",`${FC.sacNow(S)}`,"t"]);return R.concat(rows)}}}catch(e){}
(function(){const st=document.createElement("style");st.id="kfcond";st.textContent=`.kchip.kcond{cursor:pointer}#hud-sac.kfcdown .kstv{text-decoration:underline dotted var(--bad,#c23b22);text-underline-offset:3px}`;document.head.appendChild(st)})();
})();
/* kit sample page §28.8f: the chip for every condition kind (sample data, the real kit function) */
try{if(Array.isArray(window.KIT_SAMPLES))KIT_SAMPLES.push({id:"§28.8f",title:"KIT_FCOND · chip tình trạng «Tên (bậc) · vì … · còn N tuần ›» (chạm = vì sao · cách chữa)",
 html:()=>{const L=[{id:"rash",n:"Nổi mẩn (vừa)",why:"phấn hoa xuân",left:2},{id:"doc",n:"Môi tím tái",why:"chưa rõ vì đâu: mời thái y bắt mạch mới biết",left:3},{id:"tat",n:"Má in dấu tay (nhẹ)",why:"Hoàng hậu tát (vô lễ)",left:2},{id:"scar",n:"Hủy dung (vừa)",why:"bát canh nóng hắt vào mặt",left:8},{id:"lkface",n:"Bụi bám đầy mặt",why:"gió bụi ngoài vườn"}];
  return kitChips(L.map(c=>KIT_FCOND.chip(S||{},c).replace(/data-kcond="[^"]*"/,'data-kcs="1"')))+kitRows([["Sắc",`${typeof S==="object"&&S?"59 · gốc 71":"59 · gốc 71"}`,"t"]])}})}catch(e){}
