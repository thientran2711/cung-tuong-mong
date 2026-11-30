/* ================= jdvh: OLD-SAFARI SCREEN-HEIGHT GUARD (review/result-panel-fit, owner 29/11 ~19:20Z, iPad landscape: the night result card
   «Đêm mặn nồng» — HOÀNG THƯỢNG / KẾT CỤC / NGƯỜI ẤY / ĐƯỢC / KÈM + item rows — cut off by the RIGHT screen edge, title «Đ…») =================
   ROOT: the kit CSS sizes some frames by the `dvh` unit (jne night card picture: width:min(54vw,calc((100dvh - 40px)*1.333)); j93 / j79 / jcui / jk3 /
   jkpc / jpromo / jcoopchat / j53 / jitd / jk2b / jksize frame heights). A browser without `dvh` (iPad Safari before iPadOS 15.4 and some in-app web views) DROPS
   every such declaration: the night card's picture fell back to width:100% of the row and pushed the words column past the right edge; a frame height
   given as --kph:…dvh… became invalid (no height at all).
   ONE fix for the whole family (law 11): when the browser cannot read `dvh`, every game <style> has `dvh` rewritten to `vh` the moment it is added or
   changed. Inside the game frame (rot.js host iframe) vh IS the frame's height (no browser bars inside a frame), so the sizes are the same ones the kit
   chose; a browser that reads `dvh` is not touched at all. Test: dev/test/result-panel-fit.js (NODVH=1 emulates the old browser). */
(function(){try{
const ok=(()=>{try{if(window.__ctmNoDvh)return false;return !!(window.CSS&&CSS.supports&&CSS.supports("height","100dvh"))}catch(e){return false}})();
window.KIT_DVH={ok,fixed:0};if(ok)return;
const RX=/(\d|\))dvh\b/g;
const fix=st=>{try{const t=st.textContent;if(t&&t.indexOf("dvh")>=0){const n=t.replace(RX,(m,a)=>a+"v"+"h");if(n!==t){st.textContent=n;KIT_DVH.fixed++}}}catch(e){}};
const all=()=>document.querySelectorAll("style").forEach(fix);
const mo=new MutationObserver(R=>{for(const r of R){if(r.type==="childList")r.addedNodes.forEach(n=>{if(n.nodeName==="STYLE")fix(n)});
 const p=r.target&&(r.target.nodeName==="STYLE"?r.target:r.target.parentNode);if(p&&p.nodeName==="STYLE")fix(p)}});
const go=()=>{try{mo.observe(document.documentElement,{childList:true,subtree:true,characterData:true})}catch(e){}all()};
if(document.documentElement)go();else document.addEventListener("DOMContentLoaded",go);
document.addEventListener("DOMContentLoaded",all);
}catch(e){console.error("jdvh",e)}})();
