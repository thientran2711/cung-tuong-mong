/* ================= KIT 50.2 · kitPersonDlg — THE person pop-up for hosts OUTSIDE #modal (owner 16/11 07:35Z + 07:37Z, OD:L448 / OD:L963) =================
   Owner: EVERY pop-up where a person appears uses the approved event template — LEFT = the person's FULL-BODY figure (name + rank chip above),
   RIGHT TOP = the event picture (landscape banner), below it the info, bottom = the buttons. The small framed portrait (.kpsubj > .pframe) is not
   allowed for a person pop-up; one event = ONE frame size for all its pages / steps, and every pop-up has the same frame size per viewport.
   #modal dialogs get this template from kitEventStage / kitDpApply (jk4). The tutorial coach (jtut kitCoach), the contextual tips (kitTip) and any
   other overlay that lives OUTSIDE #modal (co-op notices …) build it with this ONE function, so the template, the figure fit and the frame size
   are the same code for all of them. Nobody may write a second copy.
   kitPersonDlg({kind,title,sub,p,fig,name,pic:{src,lab},html,btns:[{k,t,alt}],cls}) -> HTML of
     <div class="dlg kpanel kpdlg"> .kph · .kpdb > (.kpsubj.kes > figure.kesf) + .kpdr > (.kdlgart.kdpban + .kpdt) · .kpopts </div>
   The frame is ALWAYS the one pop-up frame (--kpw x --kph, KIT §8.1), the same as every #modal panel — no per-kind / per-step size (reviewer
   popup-fullbody-r1 #3, OD:L963). kitPersonDlgFit(root) lays the figure (feet on the column floor, head under the chip). */
function kitPersonDlg(o){o=o||{};try{
 const kind=o.kind||"guide";const q=o.p||{};
 /* owner 25/11 ~06:55Z (OD, whole family, law 11): a PERSON (figure + name + «X dặn») only when that person really announces her own business;
    every other frame (mechanics tips, feature intros, system notices, coach hints) passes noPerson:true = the SAME frame (--kpw x --kph), the SAME two columns,
    the left column holds the subject / event picture instead of a figure, no name chip, no «ma ma dặn». One kit part, no per-screen variant. */
 if(o.noPerson){const pic0=o.pic&&o.pic.src?kitSceneArt(o.pic.src,o.pic.lab||"",{shape:"wide",cap:!!o.pic.lab}):"";
  const btns0=(o.btns||[]).map(b=>`<button type="button" class="kbtn${b.alt?" alt":""}" data-ktut="${b.k}">${b.t}</button>`).join("");
  return `<div class="dlg kpanel kesdlg kpdlg kpdnp${o.cls?" "+o.cls:""}" data-kind="${kind}" data-kpd="nop">${kpHeader(kind,o.title||"",o.sub||"")}`+
   `<div class="kpdb"><div class="kpdr">${pic0?`<div class="kdlgart kdpban">${pic0}</div>`:""}<div class="kpdt">${o.html||""}</div></div></div>${btns0?`<div class="kpopts kpdo">${btns0}</div>`:""}</div>`}
 const fig=kitStageFig(q,{src:o.fig,cap:false});
 let nm="";try{nm=o.name||(typeof kitName==="function"&&(q.__kp||q.name!==undefined||q.rank!==undefined)?kitName(q.__kp||q,{cap:true}):"")||""}catch(e){}
 if(!nm&&q.rw)nm=`<b class="kname" style="--rc:${q.col||"#8a7350"}">${q.rw}</b>`;
 const pic=o.pic&&o.pic.src?`<div class="kdlgart kdpban">${kitSceneArt(o.pic.src,o.pic.lab||"",{shape:"wide",cap:!!o.pic.lab})}</div>`:"";
 const btns=(o.btns||[]).map(b=>`<button type="button" class="kbtn${b.alt?" alt":""}" data-ktut="${b.k}">${b.t}</button>`).join("");
 return `<div class="dlg kpanel kesdlg kpdlg${o.cls?" "+o.cls:""}" data-kind="${kind}" data-kpd="std">${kpHeader(kind,o.title||"",o.sub||"")}`+
  `<div class="kpdb"><div class="kpsubj kes kes1">${nm?`<div class="kpsn kpdcap knr">${nm}</div>`:""}<div class="kpdfig">${fig}</div></div>`+
  `<div class="kpdr">${pic}<div class="kpdt">${o.html||""}</div></div></div>${btns?`<div class="kpopts kpdo">${btns}</div>`:""}</div>`}catch(e){console.error("kitPersonDlg",e);return""}}
function kitPersonDlgFit(root){try{const R=root||document;R.querySelectorAll(".kpdlg .kpsubj.kes").forEach(col=>{
 const box=col.querySelector(".kpdfig"),f=col.querySelector(".kesf"),im=f&&f.querySelector(".kesimg");if(!box||!im)return;
 const src=im.getAttribute("src");const again=()=>requestAnimationFrame(()=>typeof kszKeep3==="function"?kszKeep3(R===document?(document.querySelector("#modal .dlg")||document.body):R,()=>kitPersonDlgFit(R)):kitPersonDlgFit(R));
 /* KIT 56.15 (owner OD 18/11 ~21:20Z (1), via MAIN): the person dialog follows the SAME figure standard as the option frames: the crowned Hoàng hậu stands from just under the name tag to the bottom of the column at the standard body (KIT_SIZE.fig.L3.h + the crown room), and when the text is short the FRAME height follows that figure height (no empty band under her feet); the default pop-up height (--kph) is only the cap. --kph is set on the dialog itself, once per viewport. */
 try{const dlg=col.closest(".kpdlg"),db=col.closest(".kpdb"),key=innerWidth+"x"+innerHeight;if(dlg&&db&&dlg.__hFit!==key){dlg.__hFit=key;dlg.style.removeProperty("--kph");kitPersonDlgBtnRoom(dlg);const cap=dlg.offsetHeight,chrome=dlg.offsetHeight-db.clientHeight,tg=col.querySelector(".kpsn"),G=(typeof KIT_DP_GAP!=="undefined"&&KIT_DP_GAP.min)||14,std=(typeof KIT_SIZE==="object"&&KIT_SIZE.fig&&KIT_SIZE.fig.L3&&KIT_SIZE.fig.L3.h)||351,cr=(typeof BAL==="object"&&BAL.bookFrame&&BAL.bookFrame.cRef)||.131,colNeed=(tg?tg.offsetHeight:0)+2*G+std*(1+cr)+4,dr=db.querySelector(".kpdr"),cs=getComputedStyle(db),textNeed=dr?(()=>{const o=dr.style.alignSelf,o2=dr.style.height;dr.style.alignSelf="start";dr.style.height="auto";const h=dr.offsetHeight;dr.style.alignSelf=o;dr.style.height=o2;return h})()+parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom):0,want=Math.round(chrome+Math.max(colNeed,textNeed));if(cap>0&&want>0&&want<cap-1){dlg.style.setProperty("--kph",want+"px");again();return}}}catch(e){}
 if(!im.complete&&!im.dataset.kpdl){im.dataset.kpdl=1;im.addEventListener("load",again,{once:true})}
 const b=(src?kitFigBody(src,again):null)||(typeof kitFigWaitBody==="function"&&kitFigWaitBody(im,again));if(!b)return;
 const kfr=parseFloat(im.style.getPropertyValue("--kfr"))||1;const rel=Math.min(1,kfr*(KIT_FIG.man||1));
 /* KIT 32.2b EQUAL GAPS (owner 16/11 s21): frame line above = the header rule (.kph bottom), frame line below = the bottom of the figure area (.kpdb,
    the button band starts there); gap above the name chip = gap under the feet = KIT_DP_GAP (≥ 5 % of that height, ≥ 14 px) */
 let fl=null;try{const dl=col.closest(".kpdlg"),db=col.closest(".kpdb"),ph=dl&&dl.querySelector(":scope > .kph");if(dl&&db&&typeof KIT_DP_GAP!=="undefined"){
  const lt=ph?ph.getBoundingClientRect().bottom:dl.getBoundingClientRect().top,lb=db.getBoundingClientRect().bottom;const G=Math.max(KIT_DP_GAP.min,KIT_DP_GAP.pct*(lb-lt));
  col.style.paddingTop="0px";const pt=Math.max(0,G-(col.getBoundingClientRect().top-lt));col.style.paddingTop=pt.toFixed(1)+"px";fl={lb,G}}}catch(e){}
 const H=box.clientHeight,W=box.clientWidth;if(H<60||W<40)return;
 const ar=im.naturalWidth&&im.naturalHeight?im.naturalWidth/im.naturalHeight:(b.ar||.45);
 const Hf=fl?Math.max(40,Math.min(H,fl.lb-Math.min(fl.G,(typeof KIT_SIZE==="object"&&KIT_SIZE.edge)||12)-box.getBoundingClientRect().top)/* KIT 56.15: the feet stand at most KIT_SIZE.edge (12 px) above the column's bottom line, whatever 5 % of the column height is */):H;/* feet one gap above the lower line */
 const span=Math.max(.2,b.b-b.t);let ih=(Hf-4)*rel/(1+((typeof BAL==="object"&&BAL.bookFrame&&BAL.bookFrame.cRef)||.131))/Math.max(.2,b.b-kitFigTop(b)),iw=ih*ar;/* KIT 56.4: the ONE body = the column height / (1 + the tallest Hoàng hậu crown); never sized by this person's own crown *//* review/fig-headtop: body = head top .. feet at the kit ratio; the crown never leaves the column *//* the painted body (head-top .. feet) fills the column between the gaps; KIT 56.4 (owner 18/11 ~07:50Z): a wide hem / sleeve is NOT cut, it spreads right under the text (drawn on top) */
 /* KIT 56.14 → §84.0 (owner OD 01/12 ~22:00Z (5)): the person column = kitFigColW(body) (one ratio for every frame), as far as the text column keeps its kit minimum; --kpdcw is set, then the figure is laid again */
 try{const dbE=col.closest(".kpdb");if(dbE&&(dbE.__cwTry||0)<3&&typeof kitFigColW==="function"){/* KIT §84.0 ONE FRAME LAYOUT (owner OD 01/12 ~22:00Z (5), Lời dặn wide empty column; overwrites 56.14 figWideRef widening): the column = kitFigColW(body), the one kit ratio; the text column takes the rest */const mr=(typeof KIT_SIZE==="object"&&KIT_SIZE.v3&&KIT_SIZE.v3.narrow.minRight)||274,tg=col.querySelector(".kpsn"),bodyPx=ih*(b.b-kitFigTop(b)),cs=getComputedStyle(dbE),inner=dbE.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),gap=parseFloat(cs.columnGap)||12,cur=col.getBoundingClientRect().width,want=Math.round(Math.min(Math.max(kitFigColW(bodyPx),tg?Math.min(tg.scrollWidth,cur):0),inner-gap-mr));if(want>40&&Math.abs(want-cur)>1){dbE.__cwTry=(dbE.__cwTry||0)+1;dbE.style.setProperty("--kpdcw",want+"px");again();return}}}catch(e){}
 const fx=kitFullFigX(b,iw,W,(box.getBoundingClientRect().left-(col.closest(".kpdlg")||col).getBoundingClientRect().left-((typeof KIT_SIZE==="object"&&KIT_SIZE.edge)||12)),W);
 f.style.cssText="position:absolute;left:0;top:0;width:100%;height:100%;margin:0";
 const wr=f.querySelector(".kesfi");if(wr)wr.style.cssText=`position:absolute;left:${fx.toFixed(1)}px;top:${(Hf-ih*b.b).toFixed(1)}px;width:${iw.toFixed(1)}px;height:${ih.toFixed(1)}px;margin:0;max-width:none`;
 im.style.cssText=`width:${iw.toFixed(1)}px;height:${ih.toFixed(1)}px;max-width:none;max-height:none`;
 /* KIT 32.2e K-COACH-BAND (MAIN-AUDIT-1 (C), Foreman B ruling (a)): the name tag sits just above THIS figure's painted top (crown / hair), not at the column top:
    a person without the tallest crown left the crown room (cRef x body) + the gap empty between the tag and her head (Fold coach 46–61 px). Only the tag moves
    (transform: no layout change): the ONE body, the feet line, the column and the frame size stay. offsetTop ignores the transform → no reset read. */
 const tg=col.querySelector(":scope>.kpsn");if(tg){const tc=(typeof KIT_SIZE==="object"&&KIT_SIZE.tagCrown)||8,dy=Math.max(0,box.offsetTop+Hf-ih*(b.b-b.t)-tc-(tg.offsetTop+tg.offsetHeight));tg.style.transform=dy>.5?`translateY(${dy.toFixed(1)}px)`:""}
 col.dataset.kpdfit="1"});kitPersonDlgPicSoon()}catch(e){console.error("kitPersonDlgFit",e)}}
/* KIT 32.2f K-PDLG-BTNROOM (B-RV-15 ticket: Fold coach «Chơi thế nào · trang 3/4» text ran under «Bỏ qua lời dặn / Tiếp»; law 10 + law 11 every .kpdlg):
   the button row floats in the right column's bottom corner (absolute, KIT 56.15), so the text column keeps free room under its text = from the row's TOP
   to the column's bottom + the column's own gap. Measured from where the row really stands (was row height + 10 typed, which ignored the frame's bottom
   padding: Fold .kv1 2 px vs the row 10 px up → 4 px of text under the row; iPad 4 px gap only). Row and column both hang from the frame bottom → no loop. */
function kitPersonDlgBtnRoom(dlg){try{const ko=dlg.querySelector(":scope>.kpopts"),dr=dlg.querySelector(".kpdr");if(!ko||!dr||getComputedStyle(ko).position!=="absolute"){dlg.style.setProperty("--kpbh","0px");return}
 if(!ko.getClientRects().length||!dr.getClientRects().length){dlg.__hFit=null;return}/* not laid out (hidden tip): measure again on the next fit */
 const g=parseFloat(getComputedStyle(dr).rowGap)||8;dlg.style.setProperty("--kpbh",Math.max(0,Math.ceil(dr.getBoundingClientRect().bottom-ko.getBoundingClientRect().top+g))+"px")}catch(e){}}
/* r2 (B-QC-5 perf): the fit's figure retries call it many times a frame → ONE pass per frame over the open person dialogs */
let kpdPicQ=0;function kitPersonDlgPicSoon(){if(kpdPicQ)return;kpdPicQ=requestAnimationFrame(()=>{kpdPicQ=0;kitPersonDlgPic(document)})}
/* KIT 32.2d K-PDLG-PIC (law 10 «a big scene picture only when the content fits without scrolling»; B-RV-11 FYI 02/12: «Lời dặn tân thủ» iPad 4/8 + Fold 3/14 coach cards
   showed the 139 px scene picture while the text .kpdt scrolled; law 11: EVERY kit person dialog .kpdlg — the tutorial coach cards and the tips, with or without the person).
   The same ladder as the v3 frames (56.32b text first): the text reads unscrolled with the picture at full height → keep; else the picture at its kit minimum (--kpdpmin, the
   floor of its own clamp) → keep if the text now fits; else the picture is out (.kpdnopic), the text takes its room. Measured from the full picture on every fit (a later card
   with a short text gets its picture back). Runs at the end of kitPersonDlgFit (every caller, resize, late picture / figure loads). */
function kitPersonDlgPic(R){try{R=R||document;const L=[...(R.matches&&R.matches(".kpdlg")?[R]:[]),...R.querySelectorAll(".kpdlg")];
 L.forEach(d=>{const t=d.querySelector(".kpdr>.kpdt"),pb=d.querySelector(".kpdr>.kdlgart.kdpban");if(!t||!pb){if(d.__kpdK){d.__kpdK="";d.classList.remove("kpdpicmin","kpdnopic")}return}
  /* r2 (B-QC-5 perf): kitPersonDlgFit re-runs on every figure retry / late load; the ladder (class writes + up to 3 layout reads) runs only when what it depends on changed:
     viewport, the text box width, the frame cap --kph, the text, the scene picture loaded, the picture step it left. Same key → read-only, no style write. */
  const im=pb.querySelector("img"),key=[innerWidth,innerHeight,t.clientWidth,d.style.getPropertyValue("--kph"),t.textContent.length,t.textContent.slice(0,48),im&&im.naturalWidth?1:0].join("|");
  const st=d.classList.contains("kpdnopic")?2:d.classList.contains("kpdpicmin")?1:0;if(d.__kpdK===key+"|"+st)return;
  if(st)d.classList.remove("kpdpicmin","kpdnopic");const ov=()=>t.scrollHeight>t.clientHeight+2;let n=0;
  if(ov()){d.classList.add("kpdpicmin");n=1;if(ov()){d.classList.remove("kpdpicmin");d.classList.add("kpdnopic");n=2}}d.__kpdK=[innerWidth,innerHeight,t.clientWidth,d.style.getPropertyValue("--kph"),t.textContent.length,t.textContent.slice(0,48),im&&im.naturalWidth?1:0].join("|")+"|"+n})}catch(e){console.error("kitPersonDlgPic",e)}}
window.kitPersonDlg=kitPersonDlg;window.kitPersonDlgFit=kitPersonDlgFit;window.kitPersonDlgPic=kitPersonDlgPic;
(function(){let t=0;addEventListener("resize",()=>{clearTimeout(t);t=setTimeout(()=>kitPersonDlgFit(),140)})})();
(function(){const st=document.createElement("style");st.id="kit-pdlg";st.textContent=`
html body .dlg.kpanel.kpdlg{box-sizing:border-box;width:var(--kpw);min-width:0;max-width:var(--kpw);height:var(--kph);min-height:var(--kph);max-height:var(--kph);display:flex;flex-direction:column;overflow:hidden;margin:0}
.kpdlg>.kph{flex:none}
.kpdlg>.kpdb{flex:1 1 auto;min-height:0;display:grid;grid-template-columns:var(--kpdcw,clamp(110px,38%,248px)) minmax(0,1fr);gap:12px;padding:8px 14px 4px}
.kpdlg .kpsubj.kes{position:relative;z-index:0;display:flex;flex-direction:column;align-items:center;min-height:0;min-width:0;overflow:visible}
.kpdlg .kpdcap{flex:none;margin:0 0 2px;text-align:center;max-width:100%}
.kpdlg .kpdfig{position:relative;flex:1 1 auto;min-height:0;width:100%;overflow:visible}
.kpdlg .kpdfig .kesf{margin:0}
.kpdlg .kpdfig .kesfi{display:block}
.kpdlg .kpdfig .kesimg{display:block;filter:url(#kfa) var(--klf,brightness(1)) var(--kst,) drop-shadow(0 6px 8px #3a201033)}
.kpdlg .kpdfig .kesf>.kpsn{display:none}
.kpdlg .kpdr{position:relative;z-index:1;min-width:0;min-height:0;display:flex;flex-direction:column;gap:8px}/* KIT 56.4: text drawn ON TOP of the figure */
.kpdlg .kdpban{flex:none;margin:0;padding:0}
.kpdlg{--kpdpmin:84px;--kpdpmax:150px}/* KIT 32.2d size table: the scene picture's two ends (keeper 20 nit) */
.kpdlg .kdpban>.ksart{width:100%;height:clamp(var(--kpdpmin),calc(17*var(--kvh,1dvh)),var(--kpdpmax));aspect-ratio:auto}
.kpdlg.kpdpicmin .kdpban>.ksart{height:var(--kpdpmin)}/* KIT 32.2d: text scrolled under the full picture */
.kpdlg.kpdnopic .kpdr>.kdlgart.kdpban{display:none}/* KIT 32.2d: still scrolls at the minimum: the picture is out */
.kpdlg .kdpban>.ksart img:not(.ksart-mark){width:100%;height:100%;object-fit:cover}
.kpdlg .kpdt{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;font-size:.9rem;line-height:1.45;color:var(--ink)}
.kpdlg .kpdt p{margin:0 0 6px}
.kpdlg .kpdt .kb{margin:4px 0 2px}
.kpdlg .kpdt .ktut-do{color:var(--gold);font-weight:600}
/* KIT 56.15: the buttons sit at the bottom of the RIGHT column only (over its free corner), so the figure column runs from the name tag to the frame's bottom edge; the right column keeps --kpbh free under its text */
.kpdlg{position:relative}.kpdlg>.kpdb{padding-bottom:12px}.kpdlg .kpdr{padding-bottom:var(--kpbh,0px)}
.kpdlg>.kpopts{position:absolute;z-index:2;right:14px;bottom:12px;left:auto;display:flex;justify-content:flex-end;flex-wrap:wrap;gap:8px;padding:0;margin:0;min-height:0;max-width:calc(100% - var(--kpdcw,38%) - 40px)}
.kpdlg>.kpopts .kbtn{min-height:40px;padding:6px 16px;font-size:.86rem}
/* no-person variant = KIT §8.1 compact: same width, frame height = its content (picture + text + button, no void), capped at --kph (law 10) */
html body .dlg.kpanel.kpdlg.kpdnp{height:auto;min-height:0;max-height:var(--kph)}
.kpdlg.kpdnp>.kpdb{flex:0 1 auto;grid-template-columns:minmax(0,1fr);padding-bottom:4px}.kpdlg.kpdnp>.kpopts{position:static;max-width:none;padding:0 14px 12px;justify-content:flex-end}.kpdlg.kpdnp .kpdr{padding-bottom:0}.kpdlg.kpdnp .kdpban>.ksart{height:clamp(120px,calc(24*var(--kvh,1dvh)),230px)}
/* kv3:.kv1 */:where(.kv1) .kpdlg>.kpdb{grid-template-columns:var(--kpdcw,clamp(84px,32%,140px)) minmax(0,1fr);gap:9px;padding:8px 10px 2px}:where(.kv1) .kpdlg .kpdt{font-size:.84rem}:where(.kv1) .kpdlg>.kpopts{right:10px;bottom:10px}
`;document.head.appendChild(st)})();
