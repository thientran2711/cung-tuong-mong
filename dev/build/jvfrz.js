/* ================= jvfrz: KIT §106 kitCover — WHILE A VEIL COVERS THE STAGE, THE GAME UNDER IT HOLDS STILL (review/veil-freeze) =================
   Owner 29/11 18:01Z (iPad 1180x820, «Đêm mặn nồng» over Hành sự): «Vô màn này, mấy cái nút ở tab hành sự đang màu xám ở dưới cứ nháy nháy».
   Cause: under every veil the game kept living — the figure idle sway (kidl), the mood seals (kemoIdle, lean clone kemo-big), the «ta ở đây» mark (kmmBob)
   and two placement loops (jfigseal kitFigSeal + jmark kitMeMark) re-measured the swaying figures and rewrote style + data-* many times a second
   (each loop woke the other through its MutationObserver) → the dimmed game under the card repainted every frame.
   ONE rule for every veil type (LAW 11): scene / result card, reward box, death ink (.kmov), dialog / card hand / info panel (#modal), mini-game (#ov),
   screen veil (#kveil), day card / Tuần lục book (#kdaytc, #dawn), place ring (.kscn.kring), title, roulette … — no list to keep: the veil is FOUND by a hit test.
     kitCover()          → the element that covers the stage now (a body child other than #game that owns ≥ 5 of 9 points of #game), or null.
     kitUnderCover(el)   → true when a veil covers the stage and el is UNDER it: inside a part of #game the veil covers (#game>.kcov-u), not inside the veil. A stage seal's lean clone (kemo-big, z 9990)
                           ends at once (jemoseal kesBlocked) — a dialog seal's lean inside the veil goes on.
     kitCoverOn(fn,once) → fn() runs each time the veil goes away (placement loops re-place their marks then); once = only the next time.
     html.kcov + .kcov-u → every CSS animation in a covered part of the game is PAUSED (only its animated hosts .kcov-a restyle, §106.4) (animation-play-state; the frame she sees stays exactly as it was — no look change),
                           the Pixi stage ticker stops (its canvas stays visible), the placement loops skip the covered figures.
   The check runs on a body child change / a veil child's hidden·class·style change (rAF), plus a 700 ms safety tick. ===== */
window.KIT_COVER=window.KIT_COVER||{need:5,tick:700,off:250};
let KCOV_EL=null;const KCOV_ON=[];const KCOV_SEEN=new WeakSet();
function kitCover(){return KCOV_EL}/* while the "gone" is being confirmed (KIT_COVER.off) the old veil still counts */
function kitUnderCover(el){try{const c=kitCover();if(!c||!el)return false;if(el.nodeType!==1)el=el.parentElement;if(!el||c.contains(el))return false;return !!(el.closest&&el.closest("#game>.kcov-u"))}catch(e){return false}}
/* which parts of the game the veil covers: each direct child of #game (HUD, stage, tab page, tab bar, the seals hosted there) by its own hit points;
   a part the veil leaves in view (the tab bar under a place ring) stays alive */
function kcovMark(c){const g=document.getElementById("game");if(!g)return;for(const ch of g.children){let u=false;if(c){const r=ch.getBoundingClientRect();u=true;/* a part not in view (0 size, off screen: the hidden page of the one-page layout) holds still too */if(r.width>=1&&r.height>=1){
  const pts=r.width<60||r.height<60?[[.5,.5]]:[[.5,.5],[.25,.3],[.75,.3],[.25,.7],[.75,.7]];let n=0,m=0;for(const [fx,fy] of pts){const x=r.left+r.width*fx,y=r.top+r.height*fy;if(x<0||y<0||x>=innerWidth||y>=innerHeight)continue;m++;const e=document.elementFromPoint(x,y);if(e&&c.contains(e))n++}if(m)u=n*2>m}}
 const first=u&&!ch.classList.contains("kcov-u");if(ch.classList.contains("kcov-u")!==u)ch.classList.toggle("kcov-u",u);kcovAnim(ch,u&&!!c,first)}}
/* KIT §106.4 (K-PERF-RECALC #1): the pause reaches ONLY the elements that animate. The old rule paused «.kcov-u *, *::before, *::after» — every
   element and pseudo element of the covered part (≈ 23k matches) was restyled at each veil on / off (iPad ≈ 110 ms a buổi, CPU 4x traced).
   Now each covered part's CSS animations (getAnimations, pseudo elements included) mark their host .kcov-a; the rule pauses .kcov-a and its
   ::before / ::after — the same animations, paused the same way (animation-play-state, the frame she sees stays), nothing else restyles.
   One that starts while covered is caught by animationstart (and by the next check) and set back to its first frame (time 0): the old rule held
   an animation born under the veil at time 0, so a looping one (a name glow, a sway) keeps the same phase after the veil as before. The marks go when the part is uncovered. No getAnimations
   (old browsers) → html.kcov-all keeps the old whole-part rule. */
const KCOV_ANIM=typeof Element!=="undefined"&&typeof Element.prototype.getAnimations==="function"&&typeof CSSAnimation!=="undefined";
function kcovAnim(ch,on,first){if(!KCOV_ANIM)return;try{if(on){const born=[];for(const a of ch.getAnimations({subtree:true})){if(!(a instanceof CSSAnimation))continue;const t=a.effect&&a.effect.target;if(t&&t.classList&&!t.classList.contains("kcov-a")){if(!first)born.push(t);t.classList.add("kcov-a")}}
  /* the part was already covered: an unmarked animation was born under the veil → its first frame, as the old rule held it */
  if(born.length)for(const a of ch.getAnimations({subtree:true}))if(a instanceof CSSAnimation&&a.effect&&born.includes(a.effect.target))try{a.currentTime=0}catch(e){}}
 else{if(ch.classList.contains("kcov-a"))ch.classList.remove("kcov-a");ch.querySelectorAll(".kcov-a").forEach(e=>e.classList.remove("kcov-a"))}}catch(e){}}
if(KCOV_ANIM)document.addEventListener("animationstart",e=>{try{if(!KCOV_EL)return;const t=e.target;if(!t||!t.classList||t.classList.contains("kcov-a"))return;const u=t.closest&&t.closest("#game>.kcov-u");if(!u)return;t.classList.add("kcov-a");
 for(const a of t.getAnimations({subtree:true}))if(a instanceof CSSAnimation&&a.effect&&a.effect.target===t)try{a.currentTime=0}catch(x){}}catch(x){}},true);
else document.documentElement.classList.add("kcov-all");
function kitCoverOn(fn,once){if(typeof fn==="function")KCOV_ON.push(once?{fn,once:1}:fn)}
function kcovFind(){const g=document.getElementById("game");if(!g||!g.isConnected)return null;const r=g.getBoundingClientRect();
 const L=Math.max(0,r.left),T=Math.max(0,r.top),R=Math.min(innerWidth,r.right),B=Math.min(innerHeight,r.bottom);if(R-L<40||B-T<40)return null;
 const cnt=new Map();for(const fx of [.2,.5,.8])for(const fy of [.25,.5,.75]){const e=document.elementFromPoint(L+(R-L)*fx,T+(B-T)*fy);if(!e||e===document.body||e===document.documentElement)continue;
  let top=e;while(top.parentElement&&top.parentElement!==document.body)top=top.parentElement;if(top===g||top.parentElement!==document.body)continue;cnt.set(top,(cnt.get(top)||0)+1)}
 let best=null,bn=0;cnt.forEach((v,k)=>{if(v>bn){bn=v;best=k}});return bn>=KIT_COVER.need?best:null}
let KCOV_OFF=0;
function kcovCheck(sure){if(document.hidden)return;let c=null;try{c=kcovFind()}catch(e){c=null}
 /* ON at once; OFF only when the stage stayed uncovered KIT_COVER.off ms (one veil hands over to the next — day card → book, card → reward — without the game waking for a frame) */
 if(c){clearTimeout(KCOV_OFF);KCOV_OFF=0}else if(KCOV_EL&&!sure){if(!KCOV_OFF)KCOV_OFF=setTimeout(()=>{KCOV_OFF=0;kcovCheck(true)},KIT_COVER.off);return}
 const was=KCOV_EL;KCOV_EL=c;
 try{[...document.body.children].forEach(ch=>{if(ch.nodeType===1&&ch.id!=="game"&&!KCOV_SEEN.has(ch)){KCOV_SEEN.add(ch);kcovMO.observe(ch,{attributes:true,attributeFilter:["hidden","class","style"]})}})}catch(e){}
 if(c)kcovMark(c);if(!!was===!!c)return;if(!c)kcovMark(null);document.documentElement.classList.toggle("kcov",!!c);try{if(typeof kitStagePause==="function")kitStagePause()}catch(e){}
 if(!c){const L=KCOV_ON.slice();for(let i=KCOV_ON.length-1;i>=0;i--)if(KCOV_ON[i].once)KCOV_ON.splice(i,1);L.forEach(f=>{try{(f.fn||f)()}catch(e){console.error("kitCoverOn",e)}})}}
let kcovQ=0;function kcovKick(){if(!kcovQ)kcovQ=requestAnimationFrame(()=>{kcovQ=0;kcovCheck()})}
const kcovMO=new MutationObserver(kcovKick);
(function(){const go=()=>{if(!document.body)return setTimeout(go,50);try{new MutationObserver(kcovKick).observe(document.body,{childList:true})}catch(e){}kcovCheck();setInterval(kcovCheck,KIT_COVER.tick)};go()})();
addEventListener("resize",kcovKick);document.addEventListener("visibilitychange",kcovKick);
/* KIT §106.2 WRITE ONLY ON CHANGE (the placement loops: jfigseal kitFigSeal, jmark kitMeMark). An equal write is still a DOM mutation, and
   el.style.cssText!==css was ALWAYS true (the browser reads cssText back as «left: 12.3px; …», never the «left:12.3px;…» that was written), so every pass
   rewrote the style; each loop's MutationObserver then woke the other one = a loop at frame rate (≈ 24 writes / s on her iPad). */
function kitSetCss(el,css){if(!el)return false;if(el.__kcss===css&&el.getAttribute("style")===el.__ksty)return false;el.style.cssText=css;el.__kcss=css;el.__ksty=el.getAttribute("style");return true}
function kitSetData(el,o){if(!el)return;for(const k in o){const v=String(o[k]);if(el.dataset[k]!==v)el.dataset[k]=v}}
/* KIT §106.3 STILL BOX: a stage figure carries an idle sway (jfocus kidl: rotate ±.35°, breath scale, a 2 px turn). Marks measured off its MOVING box
   (getBoundingClientRect includes the sway) stepped after it 0.1–4 px at random moments = a rewrite each time something woke the loop. The marks (mood seal,
   her mark, speech bubbles) are placed from the figure's RESTING box: its layout box (offsets inside its offsetParent, scaled like the parent's box). */
function kitStillRect(el){const r=el.getBoundingClientRect();try{if(!el.classList||!el.classList.contains("kidl"))return r;const op=el.offsetParent;if(!op||!op.offsetWidth||!op.offsetHeight)return r;
 const pr=op.getBoundingClientRect(),sx=pr.width/op.offsetWidth,sy=pr.height/op.offsetHeight;const left=pr.left+(op.clientLeft+el.offsetLeft-op.scrollLeft)*sx,top=pr.top+(op.clientTop+el.offsetTop-op.scrollTop)*sy,width=el.offsetWidth*sx,height=el.offsetHeight*sy;
 return{left,top,width,height,right:left+width,bottom:top+height,x:left,y:top}}catch(e){return r}}
window.kitStillRect=kitStillRect;window.kitSetCss=kitSetCss;window.kitSetData=kitSetData;
window.kitCover=kitCover;window.kitUnderCover=kitUnderCover;window.kitCoverOn=kitCoverOn;window.kitCoverCheck=kcovCheck;
/* the placement loops (mood seals jfigseal, her mark + speech bubbles jmark) re-place when the veil goes away (they skipped the covered stage meanwhile) */
kitCoverOn(()=>{try{if(typeof kfsSched==="function")kfsSched()}catch(e){}try{if(typeof kmmSched==="function")kmmSched()}catch(e){}try{if(typeof kitSayAll==="function")kitSayAll()}catch(e){}});
/* KIT §106.5 BODY STATE (K-PERF-RECALC #4): the overlay rules that read «body:has(<overlay>) …» (seals hidden under a scene / roulette, the
   dialog hidden under the ink, the toast hidden under the Tuần lục dawn, one overlay at a time under an item reveal, the stage rail hidden
   under a dialog / mini-game) made EVERY insertion anywhere re-test body:has and restyle their subjects (iPad ≈ 30–60 ms a buổi).
   Now ONE watcher sets body.kbh-<k> while document.body.querySelector(<same selector>) finds something; the rules key on the class
   (same specificity: the class repeated, :not(#kbh-x) for an id). It re-tests only when a change touches an overlay (an added / removed
   node holding one, a class / hidden change on one), synchronously before the frame (MutationObserver), so the screen is the same. */
window.KIT_BODYHAS=window.KIT_BODYHAS||{mov:".kmov,.krbox",full:".kmov.km-full .kfull",neday:".dawn.kne-day.on",inkov:".kmov.km-inkov:not(.km-out)",endrev:".kmov.km-endrev:not(.km-out)",
 bkdawn:"#dawn.kbkdawn:not([hidden])",fgain:".kfgain",modal:"#modal:not([hidden])",ov:"#ov:not([hidden])"};
const KBH_KEY=".kmov,.krbox,.kfull,.dawn,#dawn,.kfgain,#modal,#ov",KBH_OLD=/(^|\s)(kmov|krbox|kfull|dawn|kfgain)(\s|$)/;
function kitBodyHas(){const b=document.body;if(!b)return;for(const k in KIT_BODYHAS){let on=false;try{on=!!b.querySelector(KIT_BODYHAS[k])}catch(e){}const c="kbh-"+k;if(b.classList.contains(c)!==on)b.classList.toggle(c,on)}}
function kbhNode(n){return n&&n.nodeType===1&&(n.matches(KBH_KEY)||!!n.querySelector(KBH_KEY))}
function kbhMO(ms){for(const m of ms){if(m.type==="childList"){for(const n of m.addedNodes)if(kbhNode(n))return kitBodyHas();for(const n of m.removedNodes)if(kbhNode(n))return kitBodyHas()}
 else{const t=m.target;if(t===document.body)continue;if(t.matches(KBH_KEY)||(m.oldValue&&KBH_OLD.test(m.oldValue)))return kitBodyHas()}}}
window.kitBodyHas=kitBodyHas;
(function(){const go=()=>{if(!document.body)return setTimeout(go,30);try{new MutationObserver(kbhMO).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["class","hidden"],attributeOldValue:true})}catch(e){}kitBodyHas()};go()})();
(function(){const st=document.createElement("style");st.id="kcov-css";st.textContent=`
html.kcov #game>.kcov-u.kcov-a,html.kcov #game>.kcov-u.kcov-a::before,html.kcov #game>.kcov-u.kcov-a::after,html.kcov #game>.kcov-u .kcov-a,html.kcov #game>.kcov-u .kcov-a::before,html.kcov #game>.kcov-u .kcov-a::after{animation-play-state:paused!important}
html.kcov.kcov-all #game>.kcov-u,html.kcov.kcov-all #game>.kcov-u *,html.kcov.kcov-all #game>.kcov-u *::before,html.kcov.kcov-all #game>.kcov-u *::after{animation-play-state:paused!important}
`;document.head.appendChild(st)})();
