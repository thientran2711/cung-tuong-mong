/* ================= KIT §6.2n-2 · kitActCols — SHORT ACT LISTS IN TWO COLUMNS (owner OD 01/12 ~22:00Z ruling 2, MAIN 220 order 22:05Z job 3; law 10 «long rows or 2 columns, picked by text»;
   canon overwrite of «one act card per line» in KIT §6.2n / §6.3 / §43 for act lists) =================
   Owner (verbatim): «cái chỗ ở cái ô tư trang á, cái việc á, mình có thể chia làm 2 cột được không? Mấy cái nút này nó cũng nhỏ gọn mà, nó đâu có cần thiết phải chia
   làm thành một cái nút dài làm gì đó, đúng không? Chia làm 2 cột, cái nút 2 cột đi.»
   ONE picker for EVERY list of act cards outside a dialog option list (Tư trang › Việc .kpanec .rbtn, person-card acts .pc .pcb, Giao tình / Hoàng tự / Mệnh truyện act rows .rbtn,
   Hành sự deck .cards, Tài nghệ .kskacts, .kpacts): the list tries TWO columns; it keeps them when EVERY card of the list reads well in a half cell —
   its title stays on ONE line, no text stacks one word per line (kitOptNarrow, KIT §6.2h) and nothing spills out of the card (kitOptCut) — else ONE column of long rows.
   The whole list takes one layout: ONE SET = ONE SIZE (KIT §6.2n) stays — every card of the list the same width and the same height (grid-auto-rows:1fr).
   Dialog option lists (.opts > button.kopt) keep kitOptTier (KIT §6.2h, the same law-10 pick); a hand of cards (.khand, KIT §101) lays itself out.
   Marks the list data-kac="2" | "1"; the CSS below draws «2»; «1» leaves the list exactly as before. Re-picks on width change (ResizeObserver) and after every render /
   normalisation pass (kitActCompactOn hook); a list whose width and texts did not change keeps its pick (no trial reflow, the scroll never jumps).
   Knobs: KIT_ACTCOL. PURE DISPLAY: no numbers of the game. Scan: dev/test/act-cols-scan.js (Fold + iPad, every act list: C1 short list in 1 column · C2 long list squeezed · C3 one set one size). */
(function(){try{
const KIT_ACTCOL=window.KIT_ACTCOL=window.KIT_ACTCOL||{on:true,minCell:250/* px: a half cell narrower than this never takes 2 columns */,gap:8,
 sel:".rbtn,.pcb:not(.rows),.cards,.kskacts,.kpacts"};
const vis=e=>!!(e&&e.getClientRects().length);
function kacCards(g){return[...g.children].filter(b=>b.matches&&b.matches("button.ka")&&!b.classList.contains("kopt")&&vis(b))}
function kacHost(g){if(!g||!g.isConnected||!vis(g))return false;if(g.closest(".khand,.kpc-src,.kpk"))return false;/* a hand lays itself out; a person card's rows hidden behind its plaques (stage pop-up) are not on screen */
 if(g.matches(".opts")||g.closest(".opts"))return false;/* dialog options: kitOptTier */return kacCards(g).length>=2}
const lines=e=>{try{const r=document.createRange();r.selectNodeContents(e);const ys=new Set();for(const q of r.getClientRects())if(q.width>1&&q.height>1)ys.add(Math.round(q.top/4));return ys.size||1}catch(x){return 1}};
function kacTitle(b){return b.querySelector(":scope > .kabody .kat .kan, :scope .kat .kan")||b.querySelector(".kan")}
/* does this card read well where it stands (one-line title, no stacked text, nothing cut)? */
function kacFits(b){try{const k=kacTitle(b);if(k&&vis(k)){const P=k.querySelector(".knr")?[...k.querySelectorAll(".knr > *")]:[k];if(P.some(e=>lines(e)>1))return false}
 if(typeof kitOptNarrow==="function"&&kitOptNarrow(b))return false;if(typeof kitOptCut==="function"&&kitOptCut(b))return false;
 const R=b.getBoundingClientRect();for(const e of b.querySelectorAll(":scope > .kabody *, :scope > .kpabox *")){if(!e.getClientRects().length)continue;const r=e.getBoundingClientRect();if(r.width&&r.right>R.right+1)return false}return true}catch(e){return false}}
function kacSig(g,bs){return Math.round(g.clientWidth)+"|"+innerWidth+"x"+innerHeight+"|"+bs.map(b=>b.className.replace(/\bkf\w*\b/g,"")+":"+b.textContent.length).join(",")}
function kitActCols(g){try{if(KIT_ACTCOL.on===false||!kacHost(g)||g.__kacBusy)return g&&g.dataset&&g.dataset.kac;const bs=kacCards(g);const sig=kacSig(g,bs);if(g.dataset.kac&&g.__kacSig===sig)return g.dataset.kac;
 g.__kacBusy=1;const SC=[];for(let e=g;e&&e.nodeType===1;e=e.parentElement)if(e.scrollTop>0)SC.push([e,e.scrollTop]);
 let pick="1";const gw=g.clientWidth;if((gw-KIT_ACTCOL.gap)/2>=KIT_ACTCOL.minCell){g.dataset.kac="2";void g.offsetHeight;if(bs.every(kacFits))pick="2"}
 g.dataset.kac=pick;void g.offsetHeight;g.__kacSig=kacSig(g,kacCards(g));g.__kacBusy=0;
 SC.forEach(([e,t])=>{if(e.isConnected&&e.scrollTop!==t)e.scrollTop=t});
 if(!g.__kacRO&&typeof ResizeObserver==="function"){g.__kacRO=new ResizeObserver(()=>{if(g.__kacBusy||!g.isConnected)return;const w=Math.round(g.clientWidth);if(w!==g.__kacW){g.__kacW=w;clearTimeout(g.__kacT);g.__kacT=setTimeout(()=>kitActCols(g),60)}});g.__kacW=Math.round(g.clientWidth);g.__kacRO.observe(g)}
 return pick}catch(e){g&&(g.__kacBusy=0);console.error("kitActCols",e)}}
function kitActColsAll(root){try{const R=root&&root.querySelectorAll?root:document;const L=new Set();R.querySelectorAll("button.ka").forEach(b=>{const g=b.parentElement;if(g&&g.matches&&g.matches(KIT_ACTCOL.sel))L.add(g)});L.forEach(kitActCols)}catch(e){console.error("kitActColsAll",e)}}
let raf=0;const soon=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;kitActColsAll(document)})};
window.kitActCols=kitActCols;window.kitActColsAll=kitActColsAll;window.kitActColsSoon=soon;
/* runs after every render / panel render / normalisation pass: kitActCompactOn is called by all three (jk4, jtabs) */
if(typeof kitActCompactOn==="function"){const c0=kitActCompactOn;kitActCompactOn=function(){const r=c0.apply(this,arguments);soon();return r};window.kitActCompactOn=kitActCompactOn}
for(const f of ["render","renderPanel","renderStage"]){if(typeof window[f]!=="function")continue;const f0=window[f];const w=function(){const r=f0.apply(this,arguments);soon();return r};window[f]=w;try{if(f==="render")render=w;else if(f==="renderPanel")renderPanel=w;else renderStage=w}catch(e){}}
try{addEventListener("resize",soon)}catch(e){}
/* pictures / fonts settle after the first pass: one late pass */
try{document.addEventListener("load",e=>{const x=e.target;if(x&&x.tagName==="IMG"&&x.closest&&x.closest(".kaart")){const g=x.closest(KIT_ACTCOL.sel);if(g){g.__kacSig="";soon()}}},true)}catch(e){}
const st=document.createElement("style");st.id="kit-act-cols";st.textContent=`
/* KIT §6.2n-2: a short act list = TWO columns, one set one size (id-weighted :is() so no older one-column list rule — jk4 §6.3 / §43, j63 .rbtn, KK56 — can undo it) */
html body :is(#kac-2,[data-kac="2"]){display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-auto-rows:1fr!important;gap:${KIT_ACTCOL.gap}px!important;align-items:stretch!important;flex-direction:row!important}
html body :is(#kac-2,[data-kac="2"])>button.ka{width:auto!important;min-width:0!important;max-width:none!important;margin:0!important;height:auto!important;grid-column:auto!important;box-sizing:border-box}
`;document.head.appendChild(st);
/* kit sample page (law 4 ONE CORE: no typed cost — the sample shows titles only, the layout pick reads titles): a short list (→ 2 columns) and a list with a long act (→ 1 column), through the real act-card path (pbtn → kaNorm → kitActCols) */
try{if(typeof KIT_SAMPLES!=="undefined")KIT_SAMPLES.push({id:"§6.2n-2",title:"kitActCols · danh sách nút hành động ngắn: 2 cột; có nút dài: 1 cột (luật 10)",where:"Tư trang › Việc, thẻ người trong tab, Giao tình / Hoàng tự / Mệnh truyện, Hành sự, Tài nghệ",
 html:()=>{const b=(n,sm)=>typeof pbtn==="function"?pbtn('type="button" class="ka"',n,sm):`<button type="button" class="ka">${n}<small>${sm}</small></button>`;
  return `<div class="kpanec" style="max-width:740px"><div class="rbtn">${b("Soát đồ","")}${b("Mua đồ","")}${b("Sai cung nữ","")}${b("Cất đồ","")}</div></div>`+
   `<div class="kpanec" style="max-width:740px;margin-top:10px"><div class="rbtn">${b("Soát đồ","")}${b("Nhờ thái giám ra ngoài cung mua một món đồ quý hiếm cho ta","")}</div></div>`},
 after:()=>soon()})}catch(e){}
}catch(e){console.error("jkactcol",e)}})();
