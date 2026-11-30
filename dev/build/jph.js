/* ================= jph: PLACEHOLDER PICTURES — KIT §59 (owner 15/11 ~18:45Z, review/placeholder-pics) =================
   Four generic palace still-lifes (gpt-2-6, no people) stand in for every EVENT or ACT that has no picture of its own, so the owner sees at
   a glance "this one still lacks its picture" and reports it:
     ONE SET PER REAL ORIENTATION AND SIZE (owner 7.3, OD:L1343 / L1439; art = Foreman C, K-ICO-2), light + dark, painted at 2x the slot:
       portrait 3:4   img/ph-p-<tone>-{ps,pm,pl}.webp       (PS 84x112 · PM 120x160 · PL 162x216; act / button / person-less frame pictures)
       landscape 2:1  img/ph-l-<tone>-{ls,lm,ll}.webp       (LS 192x96 · LM 300x140 · LL full width; event banners, narrow strips NS/NM crop the same set)
       wide ~4.3:1    img/ph-w-<tone>-ll.webp               (full width x 110-200: the long-story picture on top / NL strip)
       square 1:1     img/ph-s-<tone>-{s56,s64,s72}.webp    (the 56 / 64 / 72 button + skill thumbnails)
     The wraps below hand out the LARGEST file of the orientation; kitPhFit() then picks orientation + size from the slot the picture really sits in.
     (the old 2 + 2 pictures img/ph-event-* / img/ph-act-* are no longer referenced)
   light = normal / positive, dark = negative / scheming: a GLOOMY daytime mood, cold muted, heavy shadow — never night (owner 15/11): kitPhTone(text, hint) below, documented in KIT.md §59.
   Wiring (wraps only, edits nothing):
     · events: the OUTERMOST kitEvArt. A dialog that would show nothing, or only the room she is standing in (j17 evArt, the old generic
       stand-in), now shows the event placeholder. Own pictures (EVENTS.json category, own banner ev-<key>, story beats, festival bands,
       people pictures j24) are never replaced. Shop / pick / gift dialogs keep their own rule (no event picture).
     · acts: kitActArt returns the act placeholder when the act has no own key in ACTS.json or its file is not on the CDN (img/_index.json);
       the act card (kpActArt, kitActCompactOn) then shows it in the normal act-art slot instead of no thumbnail (.kanoart).
     · the week book (Tuần lục) is NOT changed: owner 11/15 "no picture rather than a repeated one" for book lines still holds.
   Dev list: every fallback is recorded once in window.CTM_MISSING_PICS [{kind,id,tone,title}] and logged once (console.info).
   Full static list: node dev/tools/missing_pics.js <build url> → dev/art/MISSING_PICS.md. ===================================== */
const KIT_PH={ev:{light:"img/ph-l-light-ll.webp",dark:"img/ph-l-dark-ll.webp"},act:{light:"img/ph-p-light-pl.webp",dark:"img/ph-p-dark-pl.webp"},
 /* slot width (CSS px) up to which a size is used, per orientation: the sizes of KIT_SIZE.pic (PS/PM/PL, LS/LM/LL, Q56/Q64/Q72) */
 sz:{p:[["ps",102],["pm",141],["pl",1e9]],l:[["ls",246],["lm",400],["ll",1e9]],s:[["s56",60],["s64",68],["s72",1e9]]}};
/* the file for a slot of w x h CSS px: orientation from the real aspect ratio, size from the real width (ONE rule, KIT §59) */
function kitPhPick(w,h,tone){tone=tone==="dark"?"dark":"light";const r=w/h;const o=r<.9?"p":r<=1.15?"s":"l";
 if(o==="l"&&r>3.8&&w>=400)return"img/ph-w-"+tone+"-ll.webp";const L=KIT_PH.sz[o];return"img/ph-"+o+"-"+tone+"-"+(L.find(x=>w<=x[1])||L[L.length-1])[0]+".webp"}
const KIT_PH_RX=/\/ph-(?:[plws]-(?:light|dark)-|act-|event-)/;
window.kitPhIs=src=>KIT_PH_RX.test(String(src||""));
/* tone rule (§59): DARK when the act category is Hại người / Mưu kế, or the event family is rumour / mystery (j68 "rumor","myst"),
   or the id / title / first lines speak of harm, scheming, punishment, rivalry, illness or death (KIT_PH_NEG); else LIGHT */
const KIT_PH_NEG=/hạ độc|thuốc độc|độc dược|trúng độc|hãm hại|làm hại|hại người|hại nhỏ|vu oan|vu cáo|vu khống|tố giác|tố cáo|mưu|gian kế|kế hiểm|lén|nghe trộm|rình|dò la|do thám|tai mắt|tung tin|tin đồn|lời đồn|đồn đại|đồn rằng|ly gián|mua chuộc|hối lộ|đút lót|uy hiếp|đe dọa|đe doạ|trộm|lục rương|lục soát|bắt gặp|bị phạt|trách phạt|hình phạt|xử phạt|đánh đòn|quỳ phạt|cấm túc|ghen|tranh sủng|chặn ngự giá|cãi|khiêu khích|mỉa|chèn ép|bắt nạt|oán|báo thù|thù hận|kẻ thù|lãnh cung|giáng chức|giáng phẩm|bị giáng|tội|sảy thai|xạ hương|tráo|trù ẻo|yểm bùa|bùa|ám sát|thích khách|phản bội|mưu phản|tạo phản|bí mật|giấu|cắt xén|ăn bớt|bớt xén|tham ô|mất cắp|ốm|bệnh|cái chết|chết oan|chết thảm|đã chết|bị giết|qua đời|tang lễ|quốc tang|nghi ngờ|vạch mặt|hăm dọa|phóng hỏa|phóng hoả|đốt kho|ép nộp|ép buộc|sỉ nhục|nhục mạ|cướp|giết/i;
const KIT_PH_DARKCAT=/^(hai-nguoi|muu-ke)$/;
function kitPhTone(text,hint){try{hint=hint||{};if(hint.cat&&KIT_PH_DARKCAT.test(hint.cat))return"dark";if(hint.fam&&/^(rumor|myst)$/.test(hint.fam))return"dark";
 return KIT_PH_NEG.test(String(text||""))?"dark":"light"}catch(e){return"light"}}
window.CTM_MISSING_PICS=window.CTM_MISSING_PICS||[];
const KIT_PH_SEEN={};
function kitPhNote(kind,id,tone,title){try{const k=kind+"|"+id;if(KIT_PH_SEEN[k])return;KIT_PH_SEEN[k]=1;const e={kind,id,tone,title:String(title||"").slice(0,80)};CTM_MISSING_PICS.push(e);
 console.info("[CTM missing pic]",kind,id,tone,e.title)}catch(e){}}
const kitPhPlain=s=>String(s||"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();
/* manifests ready? (before they arrive every id looks unmapped: no placeholder, no record) */
function kitPhEvReady(){return typeof EVART!=="undefined"&&!!EVART}
/* cached per KIT_ACTS object (Object.keys of the whole act table ran per act card per DOM change) */
var KPHAR_SRC=null,KPHAR_V=false;
function kitPhActReady(){try{if(typeof KIT_ACTS==="undefined"||!KIT_ACTS)return false;if(KPHAR_SRC!==KIT_ACTS||KPHAR_SRC.acts!==KPHAR_A){KPHAR_SRC=KIT_ACTS;KPHAR_A=KIT_ACTS.acts;KPHAR_V=!!KIT_ACTS.acts&&Object.keys(KIT_ACTS.acts).length>0}return KPHAR_V}catch(e){return false}}
var KPHAR_A=null;
const kitPhOnCdn=src=>{try{if(typeof KIT_CDNHAVE==="undefined"||!KIT_CDNHAVE){/* offline-fast: CDN index not read yet → the offline set (assets.json) decides when known */const h=typeof kitAssetHas==="function"?kitAssetHas(String(src).replace(/^.*?(?=img\/)/,"")):null;return h===null?true:h}return KIT_CDNHAVE.has(String(src).replace(/^.*?(?=img\/)/,""))}catch(e){return true}};
/* ---- events ---- */
function kitPhEvId(m){try{if(typeof kitDlgId==="function"){const i=kitDlgId(m);if(i)return i}}catch(e){}return "title:"+kitPhPlain(m&&m.t)}
function kitPhEvTone(m){let fam="";try{const pid=String(m.pid||"");if(/^e68[A-Za-z]/.test(pid)&&typeof E68I!=="undefined"&&E68I[pid.slice(3)])fam=E68I[pid.slice(3)].fam||""}catch(e){}
 /* id + title + the FIRST sentence only (the rest of the body holds option hints such as "phi tần ghen" that are not the event's tone) */
 const first=(kitPhPlain(m.h).split(kRx("(?<=[.!?…])\\s",""))[0]||"").slice(0,200);const txt=kitPhEvId(m)+" "+kitPhPlain(m.t)+" "+first;return kitPhTone(txt,{fam})}
/* KIT §8.1 (review/kpanel-compact): ONE structural test, never load timing. Only a real EVENT (event id / pid / pp / news / event choice) gets a placeholder picture
   (event banner or option card); a confirm, a picker or a short notice without event identity stays picture-free so it can be compact. */
function kitPhEventLike(m){try{if(!m)return false;if(/\bkptitle\b/.test(String(m.cls||""))||(m.kit&&(m.kit.scene||m.kit.menu)))return false;
 return !!(m.pid||m.pp||m.evId||m.ev||m.act||m.kind==="news"||/^Tin trong cung/.test(String(m.t||""))||(typeof kitIsEventChoice==="function"&&kitIsEventChoice(m))||(m.kit&&(m.kit.kind==="choice"||m.kit.hideOut)))}catch(e){return true}}
window.kitPhEventLike=kitPhEventLike;
function kitPhEvent(m){const tone=kitPhEvTone(m);kitPhNote("event",kitPhEvId(m),tone,kitPhPlain(m.t));return{src:KIT_PH.ev[tone],lab:"",ph:tone}}
(function(){if(typeof kitEvArt!=="function")return;const a0=kitEvArt;kitEvArt=function(m){const r=a0.apply(this,arguments);try{
  if(!m||m.art||m.stArt||!kitPhEvReady())return r;
  /* KIT §8.1 (review/kpanel-compact): a menu panel (title menu, scene menus) never gets an event placeholder: its layout must not depend on when EVART loaded */
  if(/\bkptitle\b/.test(String(m.cls||""))||(m.kit&&(m.kit.scene||m.kit.menu)))return r;
  if(!kitPhEventLike(m))return r;
  if(m.kit&&(m.kit.shop||m.kit.pick||m.kit.look))return r;  /* look-up panels (Tâm trạng / Đã biết / Chứng cứ về X) are not events: their own headArt or nothing (review/mood-dialog) */if(typeof giftIxOf==="function"&&giftIxOf(m)!=null)return r;if(m.pid==="giftin")return r;
  let room="";try{room=typeof evArt==="function"?evArt():""}catch(e){room=""}
  if(r&&r.src&&!(room&&r.src===room)&&r.src!==KIT_PH.act.light&&r.src!==KIT_PH.act.dark)return r;
  return kitPhEvent(m)}catch(e){return r}};window.kitEvArt=kitEvArt})();
/* ---- acts ---- */
(function(){if(typeof kitActArt!=="function")return;const k0=kitActArt;kitActArt=function(name){const r=k0.apply(this,arguments);try{
  if(!r||!kitPhActReady())return r;if(r.src&&!/\/act-cat-/.test(r.src)&&kitPhOnCdn(r.src))return r;
  const tone=kitPhTone(name,{cat:r.cat});r.src=KIT_PH.act[tone];r.ph=tone}catch(e){}return r};window.kitActArt=kitActArt})();
/* the act card: j79 kpActArt draws kitActArt's src (the placeholder above) in the normal art slot; jk4 / jexam no longer drop the slot
   once the manifests are ready (they test kitPhActReady). Here only: mark the card (data-kph, not observed by j63 kaMO) and record it once. */
(function(){if(typeof kpActArt!=="function")return;const p0=kpActArt;kpActArt=function(b){const r=p0.apply(this,arguments);try{
  const im=b&&b.querySelector(':scope > .kaart img[src*="/ph-"]');if(!im){if(b&&b.dataset.kph)delete b.dataset.kph;return r}
  const tone=/\/ph-(?:[plws]-|act-)dark/.test(im.getAttribute("src"))?"dark":"light";if(b.dataset.kph!==tone)b.dataset.kph=tone;
  const kan=b.querySelector(".kan");const name=kan?(typeof kpActName==="function"?kpActName(kan):kitPhPlain(kan.textContent)):"";if(name)kitPhNote("act",name,tone,b.dataset.kart||"")}catch(e){}return r};window.kpActArt=kpActArt})();
/* ---- fit: swap each placeholder for the file that matches its slot (orientation + size, KIT §59) ---- */
function kitPhFit(root){try{(root&&root.querySelectorAll?root:document).querySelectorAll('img[src*="/ph-"]').forEach(im=>{
  const src=im.getAttribute("src")||"";if(!KIT_PH_RX.test(src))return;const tone=/dark/.test(src.replace(/^.*\/ph-/,""))?"dark":"light";
  let r=im.getBoundingClientRect();if(r.width<8||r.height<8){const q=im.parentElement&&im.parentElement.getBoundingClientRect();if(q)r=q}
  if(!r||r.width<8||r.height<8)return;const to=kitPhPick(r.width,r.height,tone);if(src.endsWith(to))return;
  if(!im.dataset.phOrig)im.dataset.phOrig=src;im.onerror=function(){im.onerror=null;im.src=im.dataset.phOrig};im.src=to})}catch(e){}}
window.kitPhFit=kitPhFit;
(function(){let t=0;const later=()=>{clearTimeout(t);t=setTimeout(()=>kitPhFit(document),120)};
 /* a slot that was hidden when drawn (a card on another page, a closed panel) is fitted the moment it gets a box: one IntersectionObserver on the slots */
 let io=null;try{io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)kitPhFit(e.target)})})}catch(e){}
 const once=n=>{if(n.nodeType!==1)return;const L=[];if(n.matches&&n.matches('img[src*="/ph-"]'))L.push(n);if(n.querySelectorAll)n.querySelectorAll('img[src*="/ph-"]').forEach(x=>L.push(x));
  if(!L.length)return;kitPhFit(n);requestAnimationFrame(()=>kitPhFit(n));setTimeout(()=>kitPhFit(n),400);if(io)L.forEach(im=>{if(im.parentElement)io.observe(im.parentElement)})};
 try{new MutationObserver(ms=>{for(const m of ms)m.addedNodes.forEach(once)}).observe(document.documentElement,{childList:true,subtree:true});window.addEventListener("resize",later)}catch(e){}})();
/* kit sample page */
try{if(typeof KIT_SAMPLES!=="undefined")KIT_SAMPLES.push({id:"§59",title:"Tranh tạm (chưa có tranh riêng): một bộ cho mỗi hướng và cỡ — dọc PS·PM·PL, ngang LS·LM·LL, dài, vuông 56·64·72; sáng · tối",html:()=>{const box=(w,h,tone)=>{const f=kitPhPick(w,h,tone);return `<div style="width:${w}px;max-width:100%;text-align:center"><div style="width:${w}px;height:${h}px;max-width:100%">${kitSceneArt(f,"",{shape:w<h?"tall":"wide",cap:false}).replace('class="ksart','style="height:100%;aspect-ratio:auto" class="ksart')}</div><small>${f.replace(/^img\/ph-|\.webp$/g,"")}</small></div>`};
 return ["light","dark"].map(t=>`<div class="kitpg-row" style="align-items:flex-end;gap:8px;margin-bottom:6px">${[[84,112],[120,160],[162,216],[192,96],[300,140],[56,56],[64,64],[72,72]].map(([w,h])=>box(w,h,t)).join("")}</div><div class="kitpg-row" style="margin-bottom:6px">${box(520,120,t)}</div>`).join("")}})}catch(e){}
window.kitPhTone=kitPhTone;window.KIT_PH=KIT_PH;
/* ================= §59.1 LOADING STATE — a picture that is on its way (owner OD 18/11 ~01:50Z + 02:06Z "phải có một cái dòng chữ ... đang tải hình";
   review/life-preload, kit-keeper delegate of MAIN s41). §59 above = "this has NO picture yet" (still-life); §59.1 = "the picture is coming":
   every <img> slot (portrait chips, figures, frames, event / act picture boxes, Hậu cung rows, servant rows, Dư đồ markers, Luân hồi cards…) whose
   picture has not arrived shows a soft parchment ground that breathes (opacity only; still under reduced motion / Hiệu ứng Gọn) — never the dark
   ground of the slot, never empty — and, when the slot is at least 72 px tall and its box is positioned, the line CTM_WAIT.picWait in the middle.
   ONE rule for the whole game, no per-place code: a MutationObserver (added <img>, changed src) + one capture load/error listener.
   Marks: img[data-kwait="1"|"s"], slot [data-kwaitp="Đang thỉnh tranh…"]. Test: dev/test/life-preload.js (no empty box), kit sample §59.1. ===== */
(function(){const st=document.createElement("style");st.id="kit-ph-wait";st.textContent=`
img[data-kwait]{background:radial-gradient(ellipse at 50% 42%,#fbf4e4 0,#f3e7cf 55%,#eadbbd 100%);animation:kphBreath calc(1.6s*var(--pace,1)) ease-in-out infinite}
img[data-kwait="s"],img[data-kwait="fs"],img[data-kwait="ms"],img[data-kwait="es"],img[data-kwait="pfs"],img[data-kwait="pms"]{animation:none}
/* KK45 (MAIN 162 20:30Z SIDEQ-TRIM: a KNOWN person showed the STRANGER silhouette 0.6–0.9 s while her figure loaded): a figure on its way waits as a NEUTRAL soft parchment glow in the body box — never the unknown-fig silhouette (that picture means «Người lạ»; real strangers keep it as their own src) — and the real figure fades in (kphIn) */
img[data-kwait^="f"],img[data-kwait^="m"],img[data-kwait^="e"]{background:radial-gradient(ellipse 40% 48% at 50% 56%,#f3e7cf 0,rgba(234,219,189,.75) 55%,rgba(234,219,189,0) 100%);opacity:.55}
img[data-kwait^="f"]{aspect-ratio:730/1350}img[data-kwait^="m"]{aspect-ratio:616/1350}img[data-kwait^="e"]{aspect-ratio:549/1350}
/* a PORTRAIT on its way (por-*) waits on the same parchment ground, BREATHING even in small slots (so it reads «loading», not an empty frame — entry-blank-r3 item 6) — never the stranger portrait unknown-f|m (KK45, same order as the figures above) */
img[data-kwait^="p"]{background:radial-gradient(ellipse at 50% 42%,#fbf4e4 0,#f3e7cf 55%,#eadbbd 100%);animation:kphBreath calc(1.6s*var(--pace,1)) ease-in-out infinite!important}
/* a stand-in that must keep a silhouette's box for layout (j79 kpIdFig while FIGURES.json loads) hides its picture and shows the same neutral ground */
img.kphsil{object-position:-99999px 0;background:radial-gradient(ellipse 40% 48% at 50% 56%,#f3e7cf 0,rgba(234,219,189,.75) 55%,rgba(234,219,189,0) 100%);animation:kphBreathF calc(1.6s*var(--pace,1)) ease-in-out infinite}
@keyframes kphIn{from{opacity:0}}img.kphin{animation:kphIn calc(.28s*var(--pace,1)) ease-out}
@media (prefers-reduced-motion:reduce){img.kphin,img[data-kwait^="p"]{animation:none!important}}
@keyframes kphBreathF{50%{opacity:.3}}
img[data-kwait="f"],img[data-kwait="m"],img[data-kwait="e"]{animation-name:kphBreathF}
@keyframes kphBreath{50%{opacity:.62}}
[data-kwaitp]::after{content:attr(data-kwaitp);position:absolute;left:4px;right:4px;top:50%;transform:translateY(-50%);text-align:center;font:600 .72rem/1.25 var(--display,serif);color:#8a6a40;letter-spacing:.02em;pointer-events:none;z-index:2;text-shadow:0 1px 0 #fff8}
/* entry-blank-r3: a slot whose box already draws its own ::after (act-card art frames: corners / pins) gets the line as one small child instead (same look), so the frame keeps its own decoration */
.kwaitl{position:absolute;left:4px;right:4px;top:50%;transform:translateY(-50%);text-align:center;font:600 .72rem/1.25 var(--display,serif);color:#8a6a40;letter-spacing:.02em;pointer-events:none;z-index:4;text-shadow:0 1px 0 #fff8}
`;document.head.appendChild(st)})();
const KPHW_TXT=()=>(typeof CTM_WAIT!=="undefined"&&CTM_WAIT.picWait)||"Đang thỉnh tranh…";
/* WHITE-VEIL-3b (RV-209, owner-visible: «Đang thỉnh tranh…» stuck on the room me-mark after its picture loaded): a caption host (data-kwaitp / data-kwaitq) loses its caption
   as soon as NO img child of it is still waiting — also when the waiting img was replaced by a new, already-loaded one (re-render) or removed. Whole family: every host. */
function kitPhHostClear(p){try{if(!p||!(p.hasAttribute("data-kwaitp")||p.hasAttribute("data-kwaitq")))return;if(p.querySelector(":scope>img[data-kwait]"))return;
 p.removeAttribute("data-kwaitp");if(p.hasAttribute("data-kwaitq")){p.removeAttribute("data-kwaitq");p.querySelectorAll(":scope>.kwaitl").forEach(x=>x.remove())}}catch(e){}}
window.kitPhHostClear=kitPhHostClear;
setInterval(()=>{try{if(document.hidden)return;document.querySelectorAll("[data-kwaitp],[data-kwaitq]").forEach(kitPhHostClear)}catch(e){}},1500);/* the sweep: a host whose waiting img left without a load / error event */
function kitPhWaitClear(im){try{if(!im.hasAttribute("data-kwait")){kitPhHostClear(im.parentElement);return}if(im.classList.contains("kscrv-hide"))return;/* WHITE-VEIL: loaded but not decoded yet → keep the ground; jscrv clears it when the picture shows */const fg=/^[fmp]/.test(im.getAttribute("data-kwait")||"");im.removeAttribute("data-kwait");if(fg&&im.naturalWidth){im.classList.add("kphin");setTimeout(()=>im.classList.remove("kphin"),400)}/* KK45: a person picture fades in over its neutral ground */const p=im.parentElement;if(p&&p.hasAttribute("data-kwaitp")&&!p.querySelector(":scope>img[data-kwait]"))p.removeAttribute("data-kwaitp");
 if(p&&p.hasAttribute("data-kwaitq")&&!p.querySelector(":scope>img[data-kwait]")){p.removeAttribute("data-kwaitq");p.querySelectorAll(":scope>.kwaitl").forEach(x=>x.remove())}}catch(e){}}
let KPHW_Q=[],KPHW_T=0;
/* the kit silhouette for a full-body cut-out that is still loading: "m" (men: Emperor, eunuch, official, physician…) | "f" | "" (not a figure). ONE rule: the picture slot (here) and the stage layout (j59 wait) read it. */
function kitPhFigG(s){/* WHITE-VEIL-2: the §59.1 silhouette itself (unknown-fig-f|m|e|k) still on its way waits as a figure too, never as a paper box with a line */const u=/\/unknown-fig-([fmek])\./.exec(s||"");if(u)return u[1]==="k"?"f":u[1];return/\/fig-/.test(s)?(/\/fig-(eun|ksp|thaigiam)/.test(s)?"e":/\/fig-(emp|off|man|men|ty|phys|prince|vuong|guard|king)/.test(s)?"m":"f"):""}
window.kitPhFigG=kitPhFigG;
/* entry-blank-r3: the kit portrait silhouette for a portrait still loading: "m" (men, boys) | "f" | "" (not a portrait) */
function kitPhPorG(s){return/\/por-/.test(s)?(/\/por-(emperor|eunuch|man|men|official|physician|steward|tutor|kid-m)/.test(s)?"m":"f"):""}
window.kitPhPorG=kitPhPorG;
function kitPhWaitMark(im){try{if(!im||im.tagName!=="IMG"||im.hasAttribute("data-kph-sample"))return;const s=im.getAttribute("src");
 if(!s||/^(data|blob):/.test(s)||(im.complete&&im.naturalWidth)){kitPhWaitClear(im);return}if(im.complete)return;/* failed: jcdn retries or hides it */
 const still=typeof reducedMotion==="function"&&reducedMotion();
 /* a full-body cut-out (fig-*) waits as the kit's faint unknown silhouette (j59 / j61 unknown-fig-f|m), never as a paper box; no line */
 const fm=kitPhFigG(s);
 const pg=fm?"":kitPhPorG(s);
 im.setAttribute("data-kwait",fm?fm+(still?"s":""):pg?"p"+pg+(still?"s":""):still?"s":"1");if(fm)return;KPHW_Q.push(im);
 if(!KPHW_T)KPHW_T=requestAnimationFrame(()=>{KPHW_T=0;const L=KPHW_Q;KPHW_Q=[];/* the line: one layout read per frame for the whole batch */
  /* one line per picture area: a slot whose centre lies inside an area that already carries the line (layered art bands) gets none */
  const has=[...document.querySelectorAll("[data-kwaitp],[data-kwaitq]")].map(e=>e.getBoundingClientRect());
  /* BUOI-PERF step 2 (law 11, read-after-own-write family): every box / style this batch needs is read FIRST, in one layout (the marks below only add an
     absolutely placed ::after / span inside a positioned host: no measured box moves), then the marks are written — was one forced style + layout per picture */
  const M=new Map();for(const x of L){const p=x.parentElement;if(!p||M.has(x))continue;try{const r=x.getBoundingClientRect();let ps="",own="",pr=null;if(r.width&&r.height&&r.height>=72&&r.width>=64){ps=getComputedStyle(p).position;if(ps!=="static"){own=getComputedStyle(p,"::after").content;pr=p.getBoundingClientRect()}}M.set(x,{r,ps,own,pr})}catch(e){}}
  for(const x of L){if(!x.hasAttribute("data-kwait"))continue;const p=x.parentElement;if(!p||p.hasAttribute("data-kwaitp")||p.hasAttribute("data-kwaitq"))continue;const G=M.get(x);if(!G)continue;const r=G.r;
   /* entry-blank-r3: a slot not laid out yet when it was marked (a tab / card drawn hidden, opened later) is looked at again (≤ 20 × 0.5 s) instead of never getting its line */
   if(!r.width||!r.height){if(window.kitUnderCover&&kitUnderCover(x)){if(!x.__kcovW){x.__kcovW=1;kitCoverOn(()=>{x.__kcovW=0;if(x.isConnected&&x.hasAttribute("data-kwait")){x.removeAttribute("data-kwait");kitPhWaitMark(x)}},true)}continue}/* KIT §106 (review/veil-freeze): no retry under a veil; it retries once the veil goes */const n=+(x.dataset.kwr||0);if(n<20){x.dataset.kwr=n+1;setTimeout(()=>{if(x.isConnected&&x.hasAttribute("data-kwait")){x.removeAttribute("data-kwait");kitPhWaitMark(x)}},500)}continue}
   if(r.height<72||r.width<64||G.ps==="static")continue;const cx=r.left+r.width/2,cy=r.top+r.height/2;
   if(has.some(q=>cx>=q.left&&cx<=q.right&&cy>=q.top&&cy<=q.bottom))continue;
   {const own=G.own;if(own&&own!=="none"&&own!=="normal"){const sp=document.createElement("span");sp.className="kwaitl";sp.textContent=KPHW_TXT();p.appendChild(sp);p.setAttribute("data-kwaitq","1");has.push(G.pr);continue}}
   p.setAttribute("data-kwaitp",KPHW_TXT());has.push(G.pr)}
  /* test hook (dev/test/buoi-batch-same.js): the boxes read first must equal the boxes after the marks (else the old read-after-write order would decide otherwise) */
  if(window.__kbpChk)for(const [x,G] of M){const k=(r,q)=>!!r===!!q&&(!r||["left","top","width","height"].every(n=>Math.abs(r[n]-q[n])<.01));const st=window.__kbpChk.jph=window.__kbpChk.jph||{n:0,bad:0};st.n++;try{if(!k(G.r,x.getBoundingClientRect())||(G.pr&&!k(G.pr,x.parentElement.getBoundingClientRect()))){st.bad++;(st.ex=st.ex||[]).push(x.outerHTML.slice(0,120))}}catch(e){}}})}catch(e){}}
window.kitPhWaitMark=kitPhWaitMark;
/* KP16 (review/kit-modal-spin, life-preload part b; KIT §59.2) kitSpin(o) = the ONE small loading spinner: a gold ring on the parchment hair-line, turns at the game pace; still (a gentle breath) under reduced motion / «Hiệu ứng: Gọn».
   kitSpin({s:true}) = 18 px for a button / chip, default 28 px; o.label = the spoken label (CTM_WAIT.spin). The dialog wait of the life gate (#modal.klifewait, jload.js) draws the SAME ring with a pseudo-element: one look. */
function kitSpin(o){o=o||{};let st=false;try{st=typeof kfStill==="function"&&kfStill()}catch(e){}const lab=String(o.label||(window.CTM_WAIT&&CTM_WAIT.spin)||"Đang chờ…").replace(/"/g,"&quot;");return `<i class="kspin${o.s?" kspin-s":""}${st?" kspin-still":""}${o.cls?" "+o.cls:""}" role="status" aria-label="${lab}"></i>`}
window.kitSpin=kitSpin;
/* KK29 (KIT §59.3) kitWaitCue(label) = the ONE wait cue for a scene that holds the screen while a picture loads (the encounter scene waiting for the visitor's face, jdfv): a small pill (kitSpin + CTM_WAIT.picWait) on the stage, returns the function that removes it. Never a silent frozen screen. */
function kitWaitCue(label){try{document.querySelectorAll(".kwcue").forEach(e=>e.remove());const d=document.createElement("div");d.className="kwcue";d.setAttribute("role","status");d.innerHTML=kitSpin({s:true,label:label||(window.CTM_WAIT&&CTM_WAIT.picWait)})+`<span>${label||(window.CTM_WAIT&&CTM_WAIT.picWait)||"Đang chờ…"}</span>`;document.body.appendChild(d);return()=>{try{d.remove()}catch(e){}}}catch(e){return()=>{}}}
window.kitWaitCue=kitWaitCue;
(function(){const st=document.createElement("style");st.id="kit-spin";st.textContent=`
.kwcue{position:fixed;left:50%;top:42%;transform:translateX(-50%);z-index:60;display:flex;align-items:center;gap:8px;padding:8px 14px;border-radius:999px;background:var(--k-card,#fffaf0);border:1px solid var(--k-hair,#e6d3ac);box-shadow:0 4px 14px rgba(60,30,10,.25);font:600 .82rem var(--k-font,inherit);color:var(--k-ink,#5a3a1a);pointer-events:none}
.kspin{display:inline-block;flex:none;width:28px;height:28px;box-sizing:border-box;border-radius:50%;border:3px solid var(--k-hair,#e6d3ac);border-top-color:var(--gold,#8f5f0c);animation:kspin calc(.9s*var(--pace,1)) linear infinite;vertical-align:middle}
.kspin.kspin-s{width:18px;height:18px;border-width:2px}
@keyframes kspin{to{transform:rotate(360deg)}}
@keyframes kspinb{50%{opacity:.35}}
.kspin.kspin-still{animation:kspinb 1.6s ease-in-out infinite;border-top-color:var(--k-hair,#e6d3ac);border-right-color:var(--gold,#8f5f0c)}
@media(prefers-reduced-motion:reduce){.kspin,#modal.klifewait::after{animation:kspinb 1.6s ease-in-out infinite}}`;document.head.appendChild(st)})();
document.addEventListener("load",e=>{if(e.target&&e.target.tagName==="IMG")kitPhWaitClear(e.target)},true);
document.addEventListener("error",e=>{if(e.target&&e.target.tagName==="IMG")kitPhWaitClear(e.target)},true);
/* review life-preload-fu r2v: kitFigHD (jfighd) gives a figure srcset/sizes; the browser may then drop the picture it was loading/showing and fetch the
   HD twin (currentSrc empty, naturalWidth 0) — on a slow line the slot stood EMPTY with no §59.1 mark (Fold 1.5 Mbps, 6 of 9 runs, ~10 s). A srcset/sizes
   change re-checks the slot (next frame + 300 ms, when the new request has started): nothing drawn → the §59.1 mark; an older picture still drawn → no mark. */
function kitPhSetChk(im){const c=()=>{try{if(im.isConnected&&!im.hasAttribute("data-kwait")&&!im.complete&&!im.naturalWidth)kitPhWaitMark(im)}catch(e){}};requestAnimationFrame(c);setTimeout(c,300)}
(function(){const one=n=>{if(n.nodeType!==1)return;if(n.tagName==="IMG")kitPhWaitMark(n);else if(n.firstElementChild)n.querySelectorAll("img").forEach(kitPhWaitMark)};
 try{new MutationObserver(ms=>{for(const m of ms){if(m.type==="attributes"){if(m.attributeName==="src")kitPhWaitMark(m.target);else if(m.target.tagName==="IMG")kitPhSetChk(m.target)}else m.addedNodes.forEach(one)}}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["src","srcset","sizes"]});
  document.querySelectorAll("img").forEach(kitPhWaitMark)}catch(e){}})();
try{if(typeof KIT_SAMPLES!=="undefined")KIT_SAMPLES.push({id:"§59.2",title:"kitSpin · vòng chờ nhỏ",where:"chỗ nào cần dấu hiệu chờ ngắn: nút, chip, ô; hộp thoại chờ tranh (≤ 3 s) vẽ cùng một vòng",html:()=>{try{return `<div style="display:flex;gap:14px;align-items:center">${kitSpin()}${kitSpin({s:true})}<span>vòng 28 px · vòng 18 px</span></div>`}catch(e){return ""}}})}catch(e){}
try{if(typeof KIT_SAMPLES!=="undefined")KIT_SAMPLES.push({id:"§59.1",title:"Tranh đang về (đang thỉnh): nền giấy dịu thở nhẹ + dòng chữ ở ô từ 72 px; ô nhỏ chỉ có nền; chân dung đang về hiện bóng người mờ của kit",html:()=>{
 const box=(w,h,mv)=>`<div style="position:relative;width:${w}px;height:${h}px;border-radius:6px;overflow:hidden;border:1px solid var(--line)"${h>=72?` data-kwaitp="${KPHW_TXT()}"`:""}><img data-kph-sample data-kwait="${mv}" alt="" style="width:100%;height:100%;display:block"></div>`;
 return `<div class="kitpg-row" style="align-items:flex-end;gap:8px">${[[44,44],[84,112],[120,160],[162,216],[300,140]].map(([w,h])=>box(w,h,"1")).join("")}${box(120,160,"s")}${box(44,58,"pf")}${box(44,58,"pm")}${box(120,160,"pf")}</div>`}})}catch(e){}

/* KK45 FIGURE WARM-UP (MAIN 162 20:30Z): the people a dialog will show are fetched when the card is QUEUED, not when it paints — kitModal (spec.subject /
   spec.who / spec.stage) and every card waiting in Q (m.subject / m.who / m.stage / m.faces) warm their figure (kitFigOf) and portrait (porOf) into the
   browser cache, so a known person's figure is usually there before her dialog shows; the §59.1 neutral ground above covers the rest. One set, capped. */
const KWARM=new Set();
function kitWarmFig(p){try{if(!p||typeof p!=="object"||p.__pet)return;const L=[p.__fig||(typeof kitFigOf==="function"?kitFigOf(p):"")];try{if(!p.__fig&&typeof porOf==="function")L.push(porOf(p,""))}catch(e){}
 for(const u of L){if(!u||typeof u!=="string"||/unknown-|^(data|blob):/.test(u)||KWARM.has(u))continue;if(KWARM.size>400)KWARM.clear();KWARM.add(u);const im=new Image();im.decoding="async";im.src=u}}catch(e){}}
function kitWarmCard(m){try{if(!m||m.__kw)return;m.__kw=1;kitWarmFig(m.subject);kitWarmFig(m.who);(Array.isArray(m.stage)?m.stage:[]).forEach(kitWarmFig);(Array.isArray(m.faces)?m.faces:[]).forEach(f=>kitWarmFig(f&&f[0]))}catch(e){}}
window.kitWarmFig=kitWarmFig;window.kitWarmCard=kitWarmCard;window.KWARM=KWARM;
(function(){if(typeof kitModal==="function"){const k0=kitModal;kitModal=function(spec){try{if(spec){kitWarmFig(spec.subject);kitWarmFig(spec.who);(Array.isArray(spec.stage)?spec.stage:[]).forEach(kitWarmFig)}}catch(e){}return k0.apply(this,arguments)};window.kitModal=kitModal}
 if(typeof showModal==="function"){const s0=showModal;showModal=function(){try{if(typeof Q!=="undefined")for(let i=0;i<Q.length&&i<6;i++)kitWarmCard(Q[i])}catch(e){}return s0.apply(this,arguments)}}})();
