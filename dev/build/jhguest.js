/* ================= jhguest (TEA HELPER ONLY on review/e2-ht-seeks): the ONE tea spend of HOME-GUEST (review/e2-home-guest cd9078e0,
   E2-HOME-GUEST-2), copied BYTE-IDENTICAL by order of FOREMAN E2 c4 (30/11 ~20:39Z: «reuse hgTeaUse byte-identical, same name/file/signature»).
   Used by HT-SEEKS «Hầu trà» (jhtseek). When HOME-GUEST lands, its full jhguest.js REPLACES this file (the lines below are inside it, unchanged):
   take theirs — never two tea helpers (law 11 / 14). ===================================================================================== */
/* TEA (OD 30/11 ~18:50Z, law 6c): the best tea p can pour for a guest (never Trà mốc), its index in p.inv */
const HG_TEA=["trahop","tragoi"];
function hgTeaIx(p){try{const L=(p&&p.inv)||[];for(const k of HG_TEA){const i=L.findIndex(e=>e&&e.k===k&&!e.h&&(typeof dcFree!=="function"||dcFree(e)));if(i>=0)return i}}catch(e){}return -1}
function hgTeaK(p){const i=hgTeaIx(p);return i>=0?p.inv[i].k:null}
function hgTeaVal(k){try{return (IT[k]&&IT[k].host)|0}catch(e){return 0}}
function hgTeaLeft(p){try{return (p.inv||[]).filter(e=>e&&IT[e.k]&&IT[e.k].kd==="Trà"&&!e.h).length}catch(e){return 0}}
/* the one spend: 1 tea out of p's chest (used up — it is gone for good, named in the log by the caller) */
function hgTeaUse(p){const i=hgTeaIx(p);if(i<0)return null;const k=p.inv[i].k;p.inv.splice(i,1);return k}
function hgTeaNm(k){try{return stipNm(k,1)}catch(e){return "1 gói trà"}}
