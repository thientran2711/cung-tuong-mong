/* ================= jcdn: PICTURES FROM CLOUDFLARE (owner 11/15 01:30Z "toàn bộ ảnh đưa lên Cloudflare") — dev/art/CDN.md =================
   Every picture (img/…) lives in the R2 bucket ctm-img, served by the Worker below; nothing under img/ is in git any more.
   IMG_BASE is THE one constant: dev/build/assemble.py reads it from this line and rewrites every "img/…", 'img/…', `img/…`, url(img/…)
   in the game source to IMG_BASE+"img/…" (so source code keeps writing plain "img/x.webp"). Build with CTM_IMG_BASE= (empty) to keep
   relative paths for a local test against pulled pictures (python3 dev/site/cdn_sync.py --pull all).
   At run time this module (first in assemble.py):
   1. manifests: fetch() of a *.json under IMG_BASE has every "img/…" value made absolute (FIGURES*.json, EVENTS.json, MANIFEST.json,
      map-hotspots.json…), so new art + manifest pushed with cdn_sync shows without rebuilding the game (j39 re-reads every 5 min).
   2. a picture that fails: same-origin img/… (old save, missed path) → moved to IMG_BASE; a CDN picture → back-off retries in place until it
      lands (review/fig-never-grey, see below); only a file the CDN says is absent (404/403/410) runs the element's own onerror / is hidden.
   Test hook: window.KCDN {base, rewrites, retries, hidden, gone, pend(), kick()}. */
const IMG_BASE="https://ctm-img.victoria-tntt.workers.dev/";
const IMG_U=p=>typeof p==="string"&&/^(\.\/)?img\//.test(p)?IMG_BASE+p.replace(/^\.\//,""):p;
(function(){
const K=window.KCDN={base:IMG_BASE,rewrites:0,retries:0,hidden:0,mretries:0,mfail:0,m1fail:0};
window.IMG_BASE=IMG_BASE;window.IMG_U=IMG_U;
/* 1. manifests — THE one loader of every img/*.json (FIGURES*, ACTS, INFO, TN, EVENTS, *-fit, hotspots…). review/coop-fig-retry: a weak line made the
   first read fail (offline blip, 5xx, 429, cut-off body = bad JSON) and the callers (j28 one-shot, j39, jht, jkc, jkcg, j73, jfigx…) just swallowed it,
   so the full-body figures stayed blank until the next 5-min re-read. Now a failed / non-ok / unparsable read is retried here, MRETRY back-off waits
   (1 s, 2.5 s, 6 s = bounded, ~9.5 s at most); 404 / 403 / 410 = the file is really absent (optional manifests) = no retry; browser offline (navigator.onLine false) = no retry (nothing can arrive; the service-worker cache path stays). The caller's own .then
   runs once, after the good answer, so it re-draws exactly as on a good line. No second copy of this anywhere. Test hook: KCDN.mretries / mfail. m1fail = a FIGURES*.json first read that failed (j52 nlFigsReady stops holding the new-life card for it: retries run in the background, figures fill in later). */
const MRETRY=[1000,2500,6000],NORETRY={404:1,403:1,410:1};
const F=window.fetch&&window.fetch.bind(window);
const wrap=(r,t)=>new Response(IMG_BASE?t.replace(/"(\.\/)?img\//g,'"'+IMG_BASE+"img/"):t,{status:r.status,statusText:r.statusText,headers:r.headers});
if(F)window.fetch=function(u,o){const s=typeof u==="string"?u:(u&&u.url)||"";
 const abs=s&&/^(\.\/)?img\/[^?]*\.json(\?|$)/.test(s)?IMG_BASE+s.replace(/^\.\//,""):s;
 if(!abs.startsWith(IMG_BASE)||!/\.json(\?|$)/.test(abs)||(!IMG_BASE&&!/^(\.\/)?img\//.test(s))||(o&&o.method&&String(o.method).toUpperCase()!=="GET"))return F(u,o);
 const go=n=>{const again=(r,t,err)=>{if(n===0&&/\/FIGURES[^\/]*\.json/.test(abs))K.m1fail++;if(n<MRETRY.length&&navigator.onLine!==false&&!(r&&r.ok===false&&NORETRY[r.status])){K.mretries++;return new Promise(ok=>setTimeout(ok,MRETRY[n])).then(()=>go(n+1))}
   K.mfail++;if(r)return t!=null?wrap(r,t):r;throw err};
  return F(abs===s?u:abs,o).then(r=>{if(!r.ok)return again(r);return r.text().then(t=>{try{JSON.parse(t)}catch(e){return again(r,t)}return wrap(r,t)},e=>again(null,null,e))},e=>again(null,null,e))};
 return go(0)};
if(!IMG_BASE)return;
/* 2. failed pictures — review/fig-never-grey (owner 29/11 ~16:45Z, angry: «tôi tải xong hết rồi mà tại sao vô gan vẫn bị ... phải giải quyết triệt để»):
   ONE retry then giving up made a known person's figure fall to the element's onerror (j39 / j28: the <img> is removed → j59fill stands the grey
   silhouette there with her real name) and every other CDN picture hidden for good, until the screen was rebuilt. Now, for EVERY CDN picture
   (figures, portraits, banners, scenes, kit art): back-off retries in place (RETRY 1.5 s, 4 s, 10 s, 30 s, then every 30 s, never giving up while
   the element is on the page); from the 2nd failure a probe (fetch, CORS) asks why: 404 / 403 / 410 = the file really is absent → the element's own
   onerror runs at once (or, none, it stays hidden) exactly as before; anything else (no line, 5xx, cut) = keep retrying. A picture without its own
   onerror is hidden (visibility) while it waits — no broken icon — and shown again when it lands. Every waiting picture is retried at once when the
   line comes back ('online') and when the game returns to the foreground (visibilitychange). The player never has to do anything.
   Test hook: KCDN.retries / hidden / gone / pend() / kick(). Test: dev/test/fig-never-grey.js. */
const SAME=location.origin+location.pathname.replace(/[^/]*$/,"");
const RETRY=[1500,4000,10000,30000],GONE={404:1,403:1,410:1},PEND=new Set();
K.gone=0;K.pend=()=>[...PEND].filter(e=>e.isConnected).length;
const baseOf=s=>s.replace(/([?&])r=\d+(&|$)/,(m,a,b)=>b?a:"").replace(/[?&]$/,"");
const again=el=>{if(el.__cdnT){clearTimeout(el.__cdnT);el.__cdnT=0}if(!el.isConnected&&!el.__cdnDet){PEND.delete(el);return}/* taken off the page: nobody waits for it */const b=el.__cdnBase;if(!b)return;
 const cur=el.getAttribute("src")||"";if(cur&&baseOf(IMG_U(cur))!==b&&baseOf(el.currentSrc||el.src||"")!==b){PEND.delete(el);el.__cdnTry=0;return}/* the game moved this element to another picture meanwhile */
 K.retries++;el.src=b+(b.includes("?")?"&":"?")+"r="+el.__cdnTry};
const GONEAT=new Map();K.isGone=u=>{const t=GONEAT.get(baseOf(IMG_U(String(u||""))));return !!t&&Date.now()-t<60000};/* j59 asks before re-asking a figure */
const giveUp=el=>{PEND.delete(el);K.gone++;el.__cdnGone=1;GONEAT.set(el.__cdnBase,Date.now());if(el.__cdnHid){el.__cdnHid=0;el.style.visibility=""}
 if(typeof el.onerror==="function"){try{el.onerror(new Event("error"))}catch(x){}}else if(el.hasAttribute("onerror")){try{(new Function("event",el.getAttribute("onerror"))).call(el,new Event("error"))}catch(x){}}
 else{K.hidden++;el.style.visibility="hidden"}};
const F0=F||window.fetch;
const probe=b=>F0(b,{mode:"cors",credentials:"omit",cache:"no-cache"}).then(r=>{try{if(r.body)r.body.cancel()}catch(x){}return r.status},()=>0);
document.addEventListener("error",e=>{const el=e.target;if(!el||el.tagName!=="IMG")return;const s=el.currentSrc||el.src||"";
 if(s.startsWith(SAME+"img/")){e.stopImmediatePropagation();K.rewrites++;el.src=IMG_BASE+s.slice(SAME.length);return}
 if(!s.startsWith(IMG_BASE))return;
 const b=baseOf(s);if(el.__cdnBase!==b){el.__cdnBase=b;el.__cdnTry=0;el.__cdnGone=0}
 if(el.__cdnGone)return;/* known absent: the element's own handler (it already ran once) */
 e.stopImmediatePropagation();const n=el.__cdnTry=(el.__cdnTry||0)+1;if(n===1)el.__cdnDet=!el.isConnected;
 /* a detached preload (new Image(): life gate, portrait / silhouette probes) waits on its own onerror: the four back-off steps, then it runs */
 if(el.__cdnDet&&n>RETRY.length){giveUp(el);return}
 if(!el.__cdnDet)PEND.add(el);
 if(!el.onerror&&!el.hasAttribute("onerror")&&!el.__cdnHid&&el.style.visibility!=="hidden"){el.__cdnHid=1;el.style.visibility="hidden"}
 const wait=RETRY[Math.min(n-1,RETRY.length-1)];
 const go=()=>{el.__cdnT=setTimeout(()=>again(el),wait)};
 if(n<2){go();return}
 probe(b).then(st=>{if(GONE[st]){giveUp(el);return}if(st>=200&&st<300&&n<3){again(el);return}go()})},true);
document.addEventListener("load",e=>{const el=e.target;if(!el||el.tagName!=="IMG"||!el.__cdnBase)return;PEND.delete(el);if(el.__cdnT){clearTimeout(el.__cdnT);el.__cdnT=0}el.__cdnTry=0;if(el.__cdnHid){el.__cdnHid=0;el.style.visibility=""}},true);
const kick=()=>{PEND.forEach(el=>{if(!el.isConnected){PEND.delete(el);return}if(el.__cdnT)again(el)})};K.kick=kick;
addEventListener("online",kick);document.addEventListener("visibilitychange",()=>{if(!document.hidden)kick()});
/* the line came back without an 'online' event (a weak 5G cell, a captive Wi-Fi): while pictures wait, ONE of them is probed every 5 s (never offline,
   never in the background); it answers → every waiting picture is asked again at once (no 30 s wait), and any CDN picture landing does the same */
let lineT=0;const lineOk=()=>{const t=Date.now();if(t-lineT<2000)return;lineT=t;kick()};
document.addEventListener("load",e=>{const el=e.target;if(PEND.size&&el&&el.tagName==="IMG"&&(el.currentSrc||el.src||"").startsWith(IMG_BASE))lineOk()},true);
let probing=false;setInterval(()=>{if(probing||!PEND.size||document.hidden||navigator.onLine===false)return;let el=null;for(const x of PEND){if(!x.isConnected){PEND.delete(x);continue}if(x.__cdnT){el=x;break}}if(!el)return;
 probing=true;probe(el.__cdnBase).then(st=>{probing=false;if(st>=200&&st<300)lineOk();else if(GONE[st]&&el.__cdnT){clearTimeout(el.__cdnT);el.__cdnT=0;giveUp(el)}},()=>{probing=false})},5000);
/* 3. CSS BACKGROUND PICTURES — review/room-bg (owner 29/11 ~19:23Z, iPad: «Cái bàn này là nó mất cái nền phòng nãy giờ chưa thấy sửa lại luôn.»):
   part 2 only sees <img>. The room backdrop (#scimg, renderStage is its only writer) and every other picture painted as a CSS background-image
   (kit backdrops .kbg, scene / event / veil pictures, map tiles…) had NO retry: one failed load on a weak line left the element empty for the rest of
   the session (the stage then shows its own plain kit stripes), and renderStage writing the SAME url again never asks the browser again.
   Now: every on-screen CDN background url is checked by ONE detached probe Image of the same url (it shares the browser's own request, so it fails
   when the CSS load failed); a failed url is probed again on the same back-off (RETRY), at once on 'online' / foreground / any picture landing; when
   it lands, every element showing that url is re-painted in place (its background-image is set to none and back inside one task — no flash, no new
   url string, so every reader of #scimg sees the same value). 404 / 403 / 410 = the file is really absent → the url is listed in KCDN.bgGone
   (ART REQUEST) and the stage room falls back to the stand-in room painting (SCIMG home / rv stand-in), never the stripes.
   Cheap: inline-style elements every 3 s, a full computed-style sweep every 15 s, both skipped in the background. Test: dev/test/room-bg.js.
   Test hook: KCDN.bg() (url → state), KCDN.bgRetries, KCDN.bgRepaints, KCDN.bgGone, KCDN.bgScan(). */

const BG=new Map();K.bgRetries=0;K.bgRepaints=0;K.bgGone=[];
const urlsOf=v=>{const o=[];if(!v||v.indexOf("url(")<0)return o;const re=/url\(\s*["']?([^"')]+)["']?\s*\)/g;let m;while((m=re.exec(v)))o.push(m[1]);return o};
const bgAbs=u=>{const a=IMG_U(u);return a.startsWith(SAME+"img/")?IMG_BASE+a.slice(SAME.length):a};
/* re-paint in place: none → the same value, inside one task (style is recomputed twice, nothing is painted in between) — the browser asks for the url again
   and now finds the picture the probe brought into its cache */
const repaint=s=>{s.els.forEach(e=>{if(!e.isConnected){s.els.delete(e);return}const had=e.style.backgroundImage;e.style.backgroundImage="none";void getComputedStyle(e).backgroundImage;
 if(had)e.style.backgroundImage=had;else e.style.removeProperty("background-image");void getComputedStyle(e).backgroundImage;K.bgRepaints++})};
/* a room painting the CDN says is absent: the stand-in room of that stage (the same stand-ins jres uses when a room has no painting) under it */
const BGFALL=u=>{try{if(typeof SCIMG!=="object")return"";const f=/\/img\/([^/?]+)\.webp/.exec(u);if(!f)return"";for(const k in SCIMG)if(SCIMG[k]===f[1]){const st={home:"tam-cung-dem",rv:"phi-tan-cung"}[k];if(st&&st!==f[1])return IMG_BASE+"img/"+st+".webp"}}catch(x){}return""};
const bgGoneNow=(u,s)=>{if(s.gone)return;s.gone=1;K.bgGone.push(u);const fb=BGFALL(u);if(!fb)return;s.els.forEach(e=>{if(e.id==="scimg"&&e.isConnected&&urlsOf(e.style.backgroundImage).length===1)e.style.backgroundImage=`url("${u}"), url("${fb}")`})};
const bgTry=u=>{const s=BG.get(u);if(!s||s.busy)return;s.busy=1;s.n++;if(s.n>1)K.bgRetries++;const im=new Image();im.decoding="async";
 im.onload=()=>{s.busy=0;s.ok=1;s.bad=0;repaint(s)/* also the first time: the CSS load may have failed before this probe asked */};
 im.onerror=()=>{s.busy=0;s.bad=1;s.ok=0;s.at=Date.now()+RETRY[Math.min(s.n-1,RETRY.length-1)];if(s.n>=2)probe(u).then(st=>{if(GONE[st])bgGoneNow(u,s)})};
 im.src=u};
const bgSeen=(u,e)=>{u=bgAbs(u);if(!u.startsWith(IMG_BASE)||!/\.(webp|jpe?g|png)(\?|$)/.test(u))return;let s=BG.get(u);
 if(!s){s={n:0,ok:0,bad:0,at:0,busy:0,gone:0,els:new Set([e])};BG.set(u,s);bgTry(u);return}
 if(!s.els.has(e)){s.els.add(e);if(s.ok&&!s.busy){const im=new Image();im.src=u;if(!(im.complete&&im.naturalWidth))bgTry(u)}/* a new place for a known picture: not in the cache any more → ask again (repaints when it lands) */}
 if(s.bad&&!s.gone&&Date.now()>=s.at)bgTry(u)};
let bgN=0;const bgScan=full=>{try{if(document.hidden||!document.body)return;const L=full?document.body.getElementsByTagName("*"):document.querySelectorAll('[style*="url("]');
 for(const e of L){let v="";try{v=full?getComputedStyle(e).backgroundImage:e.style.backgroundImage}catch(x){continue}if(v&&v!=="none")urlsOf(v).forEach(u=>bgSeen(u,e))}}catch(x){}};
K.bgScan=()=>bgScan(true);K.bg=()=>{const o={};BG.forEach((s,u)=>{o[u.split("/img/")[1]]=s.gone?"gone":s.ok?"ok":s.bad?"bad":"wait"});return o};
const bgKick=()=>{BG.forEach((s,u)=>{if(s.bad&&!s.gone){s.at=0;bgTry(u)}})};
setInterval(()=>bgScan(!(bgN++%5)),3000);addEventListener("online",bgKick);document.addEventListener("visibilitychange",()=>{if(!document.hidden){bgKick();bgScan(true)}});
document.addEventListener("load",e=>{const el=e.target;if(el&&el.tagName==="IMG"&&(el.currentSrc||el.src||"").startsWith(IMG_BASE)){let b=0;BG.forEach(s=>{if(s.bad&&!s.gone)b=1});if(b){const t=Date.now();if(t-(bgKick.t||0)>2000){bgKick.t=t;bgKick()}}}},true);
})();
