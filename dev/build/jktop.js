/* ===== KIT §107 TOP BAR ALWAYS VISIBLE «THANH TRÊN CÙNG LUÔN HIỆN» (owner OD 30/11 ~06:10Z, MAIN CHÍNH 213 chat, verbatim: «… đúng là cái
   trường hợp cái khung này nó làm ta rất là bực bội, bởi vì ta không có muốn che cái thanh ở trên. Tất cả các cái thông tin của cái thanh ở trên
   cùng là phải lúc nào cũng phải hiện ra.»; laws 9 / 10 / 11; B-KIT-TOPBAR, review/kit-topbar-r1).
   ONE rule for the whole family: the top bar (`#game > header.hud`: name, rank, age, date, Buổi + khắc, Quẻ, Sắc … Sủng, Bạc, Sức, Tâm trạng,
   tuần) is never painted over. Every frame of any size (S / M / L / XL), dialog, modal, scene, plaque or overlay lives in the AREA BELOW the top bar:
   - `--ktb` (on <html>) = the top edge of that area = kscnGeo().t (top bar bottom + 4 px, the same edge the scene layer / stage / room card already
     use, §93.1 / §102); 0 when no top bar is on screen (title screen, before a life, the boot cover) — then nothing moves.
   - every overlay ROOT (KTB.roots) starts at `--ktb` (top), keeps its bottom, and its height is the area (never the full screen);
   - a frame inside `#modal` / `.ov` / `#kpinfo` / `#kpzoom` is capped to that area (max-height 100 % of the root's content box): tall frames
     (L / XL) grow to the area, not past it; their own text area already scrolls inside (§8.1 / §6.2c), the frame itself never scrolls;
   - a motion layer drawn INSIDE a motion scene (`.kmov .kmgloom / .kmalarm / .kmink`) is cut at that scene's own box (clip-path,
     the scene already starts at `--ktb`): its animated stage `.kmst` can hold the layer's position, so moving it again would be wrong;
   - the overlay ✕ (`.kit-x.kxov`, kitOvX: «!» info, picture zoom) sits 8 px under the bar's edge, not at the screen top; the picture zoom
     (`#kpzoom .kpzf`, 3:4) takes its width from the area's height, so the whole picture shows with no cut;
   - the kit game frame (#kg82): when K-BOARD-FIT is in the build (review/kit-ipad-fit-r1: KG82_FIT, its own #ov padding = bar bottom + gap and
     its own board heights from the full screen), #ov keeps its full-screen box (html.ktb-kgfit) and only its veil is cut at the bar edge
     (clip-path) — its geometry is not moved twice, whichever branch lands first;
   - the coach card (jtut place) never sits above that edge (`ktbTop()`: below / above / corner choices start at it);
   - the coach spotlight (#ktut) dims only below the bar, unless its lit target IS in the top bar (tour steps «#menu», «#k3tt», «#kstrow»);
   - while a frame is open the bar stays visible but is not tappable (html.ktb-lock → pointer-events none): the same as before, when the open
     layer lay over it, so no top-bar tap can start a second dialog behind an open one.
   Not moved (full-canvas SCREENS of KIT §0, no top bar of a life on them): the title screen and its menu before a life, the boot cover, the
   new-life roulette, the life-loading screen (`.modal.kload`), the screen-change curtain; effect / tap-catcher layers that draw no frame
   (.fxo, .kfx-fl, #kfxcv, .kfxk-catch, #kxcatch, #kievcatch) and the dev kit sheets (#kitpage, #kszsheet).
   Test: `node dev/test/kit-topbar-scan.js <url|index.html> [shotdir]` (every frame kind × Fold 755x1000 + iPad 1180x820; KMUT=1 → html.ktb-off
   must FAIL). Off switch for that mutation test only: html.ktb-off. */
const KTB={roots:["#modal",".modal:not(.kload)","#kpinfo","#kpzoom",".ov",".kmov",".kmgloom:not(.kmov *)",".kmalarm:not(.kmov *)",".kmink:not(.kmov *)","#kpodov","#krkov",".kidfl","#kdaytc",".dawn",".btr"],
 caps:["#modal>.dlg:not(.kstage)",".ov>.mg","#kpinfo>*","#kpzoom>*"],gap:4/* = kscnGeo's own gap under the bar */};
(function(){try{const R=KTB.roots.map(s=>`html.ktb-on:not(.ktb-off) body ${s}`).join(",");
 const C=KTB.caps.map(s=>`html.ktb-on:not(.ktb-off) body ${s}`).join(",");
 const st=document.createElement("style");st.id="kit-topbar";st.textContent=`
${R}{top:var(--ktb,0px)!important;bottom:0!important;height:auto!important;max-height:none!important;min-height:0!important}
${C}{max-height:100%!important}
html.ktb-on:not(.ktb-off) body #ktut .ktut-dim{top:var(--ktb,0px)!important}
html.ktb-on:not(.ktb-off) body #ktut:not(.ktb-in) .ktut-hole{clip-path:inset(calc(-1 * var(--ktbh,0px)) -5000px -5000px -5000px)}
html.ktb-on:not(.ktb-off) body .kmov:has(>.kmst>:is(.kmgloom,.kmalarm,.kmink)){clip-path:inset(0)}
html.ktb-on.ktb-kgfit:not(.ktb-off) body #ov#ov:has(>#kg82){top:0!important;clip-path:inset(var(--ktb,0px) 0 0 0)}
html.ktb-on:not(.ktb-off) body .kit-x.kxov{top:calc(var(--ktb,0px) + 8px)!important}
html.ktb-on:not(.ktb-off) body #kpzoom .kpzf{width:min(78vw,calc((100*var(--kvh,1vh) - var(--ktb,0px) - 32px) * 3 / 4),506px)!important}
html.ktb-on.ktb-lock:not(.ktb-off) body #game>header.hud{pointer-events:none!important}`;document.head.appendChild(st)}catch(e){}})();
function ktbHud(){const h=document.querySelector("#game>header.hud");if(!h||!h.getClientRects().length)return null;const t=document.getElementById("title");if(t&&!t.hidden&&t.getClientRects().length)return null;
 const r=h.getBoundingClientRect();return r.height>8&&r.bottom>0?h:null}
function ktbOpen(){for(const s of KTB.roots){for(const e of document.querySelectorAll(s)){if(e.hidden||!e.getClientRects().length)continue;const cs=getComputedStyle(e);if(cs.display==="none"||cs.visibility==="hidden"||+cs.opacity===0&&cs.pointerEvents==="none")continue;return true}}
 const t=document.getElementById("ktut");return !!(t&&!t.hidden&&t.childElementCount)}
let KTB_LAST="";
/* the area's top edge in px (0 = no top bar on screen): for placement code that computes its own top (the coach card, jtut place) */
function ktbTop(){const v=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--ktb"));return document.documentElement.classList.contains("ktb-on")&&!document.documentElement.classList.contains("ktb-off")&&v>0?v:0}
function ktbSync(){try{const D=document.documentElement,h=ktbHud();let t=0;if(h){try{t=typeof kscnGeo==="function"?kscnGeo().t:0}catch(e){t=0}if(!(t>0))t=Math.round(h.getBoundingClientRect().bottom+KTB.gap)}
 const on=t>0,lock=on&&ktbOpen();const sig=t+"|"+lock;if(sig!==KTB_LAST){KTB_LAST=sig;D.style.setProperty("--ktb",t+"px");D.classList.toggle("ktb-on",on);D.classList.toggle("ktb-lock",lock)}
 D.classList.toggle("ktb-kgfit",typeof KG82_FIT!=="undefined")
 ktbTut(t)}catch(e){}}
/* coach spotlight: the hole's dim shadow is cut at the bar edge (--ktbh = hole top − bar area top); a hole inside the bar (a tour step that lights a
   top-bar part) keeps its full dim so the lit part stays the bright one */
function ktbTut(t){const R=document.getElementById("ktut");if(!R||R.hidden)return;const hole=R.querySelector(".ktut-hole");if(!hole||hole.hidden)return;const q=hole.getBoundingClientRect();
 const inBar=t>0&&q.height>0&&q.top<t;R.classList.toggle("ktb-in",inBar||!(t>0));hole.style.setProperty("--ktbh",Math.max(0,Math.round(q.top-t))+"px")}
(function(){let raf=0;const kick=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;ktbSync()})};
 const boot=()=>{try{ktbSync();if(typeof ResizeObserver==="function"){const ro=new ResizeObserver(kick);const h=document.querySelector("#game>header.hud");if(h)ro.observe(h);ro.observe(document.documentElement)}
  /* a frame opens / closes: overlay roots are body children, #modal / #title / .ov / #ktut toggle [hidden], the coach hole moves by its style */
  const mo=new MutationObserver(kick);mo.observe(document.body,{childList:true});
  for(const id of ["modal","title","ov","ktut"]){const e=document.getElementById(id);if(e)mo.observe(e,{attributes:true,attributeFilter:["hidden","class","style"],childList:id!=="modal"&&id!=="title",subtree:id==="ktut"})}
  addEventListener("resize",kick);setInterval(ktbSync,1000)/* safety net: a root shown by a class flip on a node we do not observe */}catch(e){}};
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot()})();
