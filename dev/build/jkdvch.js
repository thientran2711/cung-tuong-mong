/* ===== KIT §95.3 kitDlgDock · SPEECH-BOX CHOICE SLOT (EV-SPEECH, owner 29/11 ~20:23Z, dev/handover/refs/owner-2911/ipad-event-choice-1..4.jpg) =====
   Owner (verbatim): «Ba cái hình đầu đó đang giới thiệu cái sự kiện đang ổn. Tự nhiên cái hình cuối cái nó hiện ra cái một cái khung để mà chọn ấy, nó bị
   vô duyên á. Tại sao không cho những cái khung chọn này nó nằm trong cái ô hội thoại giữa hai người giống như hình 1, 2, 3 luôn, cho nó cảm giác nó luôn
   tuồn một cái sự kiện.» RULING: an event that opens as a dialogue scene STAYS in that scene: its choices appear INSIDE the same speech box (kit option rows with
   Tốn / Được / Mất / odds word), same backdrop and figures, no jump to a separate frame; the result also plays in the same box.
   ONE part (law 9), used by every dialogue-scene family (jdlgs: j68 · j70 · j71 · j72 · j7 · ky · nr · wc, and every family that hands its scene to the card):
   - kitDlgDock.on(Sc, m): the scene Sc (KIT §93 kitScene, figures + blurred backdrop) stays; the card m (the SAME #modal card: the same kit option rows, the
     same gates and taps, chooseM) is laid INTO the speech box: same place (bottom, centred), same width (BAL.dlgs.<dev>.boxW), the same kpanel frame + head
     (kind seal + title); the card's own picture band and speaker column are not drawn (the backdrop and the figures ARE the picture), its story line stays
     above the options; the box grows upward to BAL.dlgs.dock.maxH of the layer (faces stay in view) and only the option list scrolls (§32.5);
     the options lie in as many equal columns as fit BAL.dlgs.dock.col (law 10: Fold one column, iPad two).
   - the pick: the card leaves (chooseM / ✕ / Đã rõ) → the result card of the pick (KIT §7, #rtoast .karesult) is laid in the same box, waits for a tap
     («Chạm để tiếp ▸», the §95 hint), then the scene closes and the next card (held meanwhile by DLGS.playing) shows. No result card → the scene closes at once.
   - the card turns into a §102 stage (a hand of cards) → the stage is its own scene: the dock lets go.
   Numbers: BAL.dlgs.dock (jbal2.js, law 4). Loaded LAST (after jnolock): its showModal wrapper is the outermost, so every inner redraw keeps the dock. */
const kitDlgDock={cur:null,res:null,_seen:typeof WeakSet==="function"?new WeakSet():null,
 B(){try{return BAL.dlgs.dock||null}catch(e){return null}},
 want(m){const D=this.B();return !!(m&&D&&D.on)},
 seen(m){try{return !!(this._seen&&this._seen.has(m))}catch(e){return false}},
 mark(m){try{if(this._seen&&m&&typeof m==="object")this._seen.add(m)}catch(e){}},
 ip(){return document.documentElement.classList.contains("kv2")},
 /* the speech box rectangle of jdlgs (kitDialogue box: bottom of the layer, centred, boxW wide) as page px */
 geo(Sc){const L=Sc.L,g=L.g,ip=this.ip(),K=BAL.dlgs[ip?"ipad":"fold"],D=this.B(),r=L.getBoundingClientRect(),bw=Math.round(g.w*K.boxW);
  return{l:Math.round(r.left+(g.w-bw)/2),w:bw,b:Math.max(0,Math.round(innerHeight-r.bottom)),h:Math.round(g.H*(ip?D.maxH.ipad:D.maxH.fold)),c:D.col}},
 vars(Sc){const G=this.geo(Sc),s=document.documentElement.style;s.setProperty("--kdvL",G.l+"px");s.setProperty("--kdvW",G.w+"px");s.setProperty("--kdvB",G.b+"px");s.setProperty("--kdvH",G.h+"px");s.setProperty("--kdvC",G.c+"px")},
 rtNow(){const t=document.getElementById("rtoast");return t&&t.classList.contains("on")?t.innerHTML:""},
 on(Sc,m){if(!Sc||!Sc.L||!m)return;this.cur={Sc,m,rt0:this.rtNow()};try{kitScene.light(Sc.L,null)}catch(e){}Sc.L.classList.add("kdv-dock");this.vars(Sc);
  /* the card was drawn (hidden) while the lines played: a list that became a §101 hand / §102 stage then is drawn again as the kit LIST in the box */
  const M=document.getElementById("modal");if(M&&(M.classList.contains("kstg")||M.querySelector("#mb .opts.khand"))){try{showModal()}catch(e){console.error(e)}}this.apply();
  /* the card\'s list is drawn again by other kit passes after the dock laid it (a redraw makes a fresh .opts): lay the new list in the box too (EV-SPEECH-2) */
  try{if(this.mo)this.mo.disconnect();if(M&&typeof MutationObserver==="function"){this.mo=new MutationObserver(()=>{clearTimeout(this._rt);this._rt=setTimeout(()=>{try{const MM=document.getElementById("modal");if(!this.cur||!MM||!MM.classList.contains("kdvin"))return;const g=MM.querySelector("#mb .opts");if(g&&!g.classList.contains("kdv-grid"))this.relay(MM)}catch(e){}},40)});this.mo.observe(M,{childList:true,subtree:true})}}catch(e){}
  /* the game recovers by itself: the scene layer taken off the page by anything else (another scene, a rebuild) while the card is docked → the card lets go
     and stands as its own frame at once (never a box floating over the board with no scene) */
  clearInterval(this.wd);this.wd=setInterval(()=>{const c=this.cur;if(!c){clearInterval(this.wd);return}if(!c.Sc.L.isConnected||kitScene.cur!==c.Sc)this.drop()},300)},
 drop(){const M=document.getElementById("modal");this.cur=null;clearInterval(this.wd);try{if(this.mo)this.mo.disconnect()}catch(e){}if(M){M.classList.remove("kdvin","kdv-cq");const d=M.querySelector(".dlg");if(d)d.classList.remove("kdv-card")}},
 /* re-applied after EVERY showModal (the base draw resets #modal's class) */
 apply(){const c=this.cur,M=document.getElementById("modal");if(!c||!M)return;
  if(!c.Sc.L.isConnected||kitScene.cur!==c.Sc)return this.drop();
  if(!Q.includes(c.m))return this.release();
  /* another card stands in front of ours (a confirm / a sub-card unshifted): it shows as itself over the scene; ours docks again when it is first */
  if(Q[0]!==c.m){M.classList.remove("kdvin");const d0=M.querySelector(".dlg");if(d0)d0.classList.remove("kdv-card");return}
  if(M.classList.contains("kstg")){/* §102 stage: its own scene */this.cur=null;M.classList.remove("kdvin");try{kitScene.close(true)}catch(e){}return}
  M.classList.add("kdvin");const d=M.querySelector(".dlg");if(d)d.classList.add("kdv-card");this.relay(M)},
 /* the box is wider than the frame the card was first laid in: the KIT's own option layout (§31.16 k3OptCols rows / grid by width, §6.2d kitOptTier one tier
    size per list, picked by what the cards say) is asked again for the box width — never a size of its own (law 10) */
 relay(M){const g=M.querySelector("#mb .opts");if(!g)return;const w=g.clientWidth;if(!w){setTimeout(()=>{try{if(this.cur&&g.isConnected)this.relay(M)}catch(e){}},120);return}if(g.__kdvW===w&&g.classList.contains("kdv-grid"))return;g.__kdvW=w;
  try{if(typeof k3OptCols==="function")k3OptCols()}catch(e){}try{if(typeof kitOptTier==="function"){g.__kotSig=null;kitOptTier(g)}}catch(e){}try{if(typeof kitOptPersonEq==="function")kitOptPersonEq(g)}catch(e){}
  try{this.fit(M,g)}catch(e){console.error("kdvfit",e)}
  requestAnimationFrame(()=>{try{if(g.isConnected&&g.clientWidth!==w){g.__kdvW=0;this.relay(M)}}catch(e){}})},
 /* EV-SPEECH-2 (RV-210 FAIL 1, law 2 + law 10): EVERY option of the card (the flat set, ≤ 3 tiers) lies inside the box, no scroll. The list takes the box WIDTH (the old
    narrow right-column width of the card is gone) and is laid in the fewest equal columns that show all rows: start at BAL.dlgs.dock.pref (Fold 1 · iPad 2), step up to
    floor(width / BAL.dlgs.dock.col) columns (a card never narrower than col px), each step asked again of the KIT (§6.2d kitOptTier picks the tier size for the column
    width, §6.2d kitOptPersonEq one height); when even the widest layout still needs a scroll, the rows go compact (picture square + padding of the kit's S tier). */
 fit(M,g){const D=this.B()||{},bs=[...g.querySelectorAll(":scope > button")].filter(b=>b.getClientRects().length||b.offsetParent!==null||!b.hidden);const n=bs.length;if(!n)return;
  const W=g.clientWidth,max=Math.max(1,Math.min(n,3,Math.floor(W/(D.col||330)))),c0=Math.min(max,(this.ip()?(D.pref&&D.pref.ipad)||2:(D.pref&&D.pref.fold)||1));
  const cut=()=>{let t=0;for(const b of g.querySelectorAll(":scope > button"))t+=Math.max(0,b.scrollHeight-b.clientHeight-1);return t},fits=()=>g.scrollHeight<=g.clientHeight+1&&cut()===0;this.unpane(M);g.classList.add("kdv-grid");g.classList.remove("kdv-cp");let used=c0;
  for(let c=c0;c<=max;c++){used=c;g.style.setProperty("--kdvN",c);g.classList.toggle("kdv-multi",c>1);try{g.__kotSig=null;if(typeof kitOptTier==="function")kitOptTier(g);if(typeof kitOptPersonEq==="function")kitOptPersonEq(g)}catch(e){}void g.offsetHeight;if(fits())break}
  /* still scrolls: 2nd step compact rows (picture square scaled), 3rd step the story line one size smaller, 4th step the box may grow to BAL.dlgs.dock.maxH2 (the faces still stay in view) */
  const rt=document.documentElement.style,H=this.cur&&this.geo(this.cur.Sc),H2=D.maxH2&&this.cur?Math.round(this.cur.Sc.L.g.H*(this.ip()?D.maxH2.ipad:D.maxH2.fold)):0;
  M.classList.remove("kdv-cq");rt.setProperty("--kdvH",(H?H.h:0)+"px");
  if(!fits()){g.classList.add("kdv-cp");void g.offsetHeight}
  if(!fits()){M.classList.add("kdv-cq");void g.offsetHeight;/* the room the compact story gave is a thin margin: take the taller box with it, so a late few px change never brings the scroll back */if(H2){rt.setProperty("--kdvH",H2+"px");void g.offsetHeight}}
  if(!fits()&&H2){rt.setProperty("--kdvH",H2+"px");void g.offsetHeight}
  /* last resort: one more column (a card never under BAL.dlgs.dock.colMin px) */
  const cl=Math.max(1,Math.min(n,3,Math.floor(W/(D.colMin||250))));if(!fits()&&cl>used){used=cl;g.style.setProperty("--kdvN",cl);g.classList.add("kdv-multi");try{g.__kotSig=null;if(typeof kitOptTier==="function")kitOptTier(g);if(typeof kitOptPersonEq==="function")kitOptPersonEq(g)}catch(e){}void g.offsetHeight}
  /* still scrolls at the most compact level: take the column count whose list is shortest (a wide row shows long text in fewer lines than a narrow card) */
  if(!fits()){let best=used,bh=g.scrollHeight+cut();for(let c=1;c<=cl;c++){if(c===used)continue;g.style.setProperty("--kdvN",c);g.classList.toggle("kdv-multi",c>1);try{g.__kotSig=null;if(typeof kitOptTier==="function")kitOptTier(g);if(typeof kitOptPersonEq==="function")kitOptPersonEq(g)}catch(e){}void g.offsetHeight;if(g.scrollHeight+cut()<bh){bh=g.scrollHeight+cut();best=c}}
   g.style.setProperty("--kdvN",best);g.classList.toggle("kdv-multi",best>1);try{g.__kotSig=null;if(typeof kitOptTier==="function")kitOptTier(g);if(typeof kitOptPersonEq==="function")kitOptPersonEq(g)}catch(e){}used=best;void g.offsetHeight}
  /* EV-SPEECH-3 (open item b): a LONG story still pushes the rows out. WIDE box (iPad, box ≥ BAL.dlgs.dock.two.minW) → TWO PANES in the same box: the story LEFT,
     the options RIGHT in ONE column (the kit rows asked again of kitOptTier / kitOptPersonEq for that column width, §31.16 / §6.2d), stepping through the same
     compact levels (rows → story one size smaller + taller box); NARROW box (Fold) or still cut → the story clamp «…» (the full text opens in the same box). */
  if(!fits()){used=this.pane(M,g,D,fits,H,H2)||used}
  g.dataset.kdvc=used;
  /* the kit's own late passes (pictures / fonts arriving, kitOptTier's ResizeObserver) can change a row height after this fit: check again twice and step on */
  g.__kdvR=(g.__kdvR|0);if(g.__kdvR<3){g.__kdvR++;setTimeout(()=>{try{if(this.cur&&g.isConnected&&(g.scrollHeight>g.clientHeight+1||[...g.children].some(b=>b.scrollHeight>b.clientHeight+1)))this.fit(M,g)}catch(e){}},g.__kdvR*350)}},
 /* EV-SPEECH-3: the pane / clamp steps (one kit layout step, numbers BAL.dlgs.dock.two / .clamp) */
 story(M){return[...M.querySelectorAll("#mb .kpmain,#mb .spkt,#mb .kpnote")].filter(e=>e.getClientRects().length)},
 unpane(M){M.classList.remove("kdv-2p","kdv-clamp","kdv-full");for(const e of M.querySelectorAll("#mb .kdv-sclip"))e.classList.remove("kdv-sclip"),e.style.removeProperty("--kdvSc");for(const b of M.querySelectorAll("#mb .kdv-more"))b.remove()},
 tier(g){try{g.__kotSig=null;if(typeof kitOptTier==="function")kitOptTier(g);if(typeof kitOptPersonEq==="function")kitOptPersonEq(g)}catch(e){}void g.offsetHeight},
 pane(M,g,D,fits,H,H2){const T=D.two||{},C=D.clamp||{},rt=document.documentElement.style,mb=M.querySelector("#mb"),st=this.story(M);
  const all=()=>fits()&&(!mb||mb.scrollHeight<=mb.clientHeight+1);let used=0;
  if(T.on&&this.ip()&&mb&&st.length&&mb.clientWidth>=(T.minW||700)){
   M.classList.add("kdv-2p");rt.setProperty("--kdv2s",(T.story||1)+"fr");rt.setProperty("--kdv2o",(T.opts||1)+"fr");mb.style.setProperty("--kdv2r",st.length);
   g.style.setProperty("--kdvN",1);g.classList.remove("kdv-multi","kdv-cp");M.classList.remove("kdv-cq");rt.setProperty("--kdvH",(H?H.h:0)+"px");used=1;
   const steps=[()=>{},()=>g.classList.add("kdv-cp"),()=>{M.classList.add("kdv-cq");if(H2)rt.setProperty("--kdvH",H2+"px")}];
   for(const f of steps){f();this.tier(g);if(all())break}}
  if(!all()&&C.on)this.clamp(M,g,mb,C,all);
  return used},
 /* the story clamp: the story keeps its first lines, ends in «…»; the kit button opens the WHOLE text in the same box (the options step aside), again = back */
 clamp(M,g,mb,C,all){const st=this.story(M);if(!st.length||!mb)return;const s=st.reduce((a,b)=>b.offsetHeight>a.offsetHeight?b:a);
  const b=document.createElement("button");b.type="button";b.className="kbtn alt kdv-more";b.textContent="… Đọc trọn lời";s.after(b);void mb.offsetHeight;
  const over=()=>Math.max(0,mb.scrollHeight-mb.clientHeight)+Math.max(0,g.scrollHeight-g.clientHeight)+[...g.children].reduce((t,x)=>t+Math.max(0,x.scrollHeight-x.clientHeight-1),0);
  M.classList.add("kdv-clamp");s.classList.add("kdv-sclip");let h=s.offsetHeight;
  for(let i=0;i<4&&!all();i++){h=Math.max(C.minPx||66,h-over()-2);s.style.setProperty("--kdvSc",h+"px");this.tier(g);if(h<=(C.minPx||66))break}
  b.onclick=e=>{e.stopPropagation();const on=M.classList.toggle("kdv-full");b.textContent=on?"Thu lời lại ▴":"… Đọc trọn lời"}},
 /* the card left: the result (if any) in the same box, then the scene ends */
 release(){const c=this.cur;if(!c)return;this.cur=null;clearInterval(this.wd);try{if(this.mo)this.mo.disconnect()}catch(e){}const M=document.getElementById("modal");if(M){M.classList.remove("kdvin","kdv-cq");const d=M.querySelector(".dlg");if(d)d.classList.remove("kdv-card")}
  if(typeof DLGS==="object")DLGS.playing=true;/* the next card waits under the scene (jdlgs showModal gate) */if(M&&Q.length)M.hidden=true;
  const D=this.B()||{},t0=Date.now(),R={Sc:c.Sc,done:false};this.res=R;
  const look=()=>{if(R.done)return;const t=document.getElementById("rtoast"),now=this.rtNow();
   if(t&&now&&now!==c.rt0&&c.Sc.L.isConnected)return this.resIn(R,t);if(Date.now()-t0>=(D.resWait||0)||!c.Sc.L.isConnected)return this.end(R);setTimeout(look,50)};look()},
 resIn(R,t){R.t=t;clearTimeout(window.__rtT);if(this.B().resMax)window.__rtT=setTimeout(()=>t.classList.remove("on"),this.B().resMax);
  document.body.classList.add("kdvres");if(!t.querySelector(".kdv-next,button")){/* a result card with its own button («Tiếp ▸») needs no second hint */const h=document.createElement("div");h.className="kdv-next";h.textContent="Chạm để tiếp ▸";(t.querySelector(".rt")||t).appendChild(h)}
  R.mo=new MutationObserver(()=>{if(!t.classList.contains("on"))this.end(R)});R.mo.observe(t,{attributes:true,attributeFilter:["class"]});
  /* a tap ANYWHERE (capture: a catcher layer over the scene never eats it) = continue, as in the dialogue; «Xem đủ trong Sổ ghi» keeps its own path */
  R.tap=e=>{if(e&&e.target&&e.target.closest&&e.target.closest(".kalog"))return;t.classList.remove("on")};document.addEventListener("click",R.tap,true);
  /* never held: the layer gone, the card gone or not visible any more (another code path hid it) → the scene ends */
  R.wd=setInterval(()=>{let gone=!R.Sc.L.isConnected||!document.body.contains(t)||!t.classList.contains("on");if(!gone){const cs=getComputedStyle(t);gone=cs.display==="none"||cs.visibility==="hidden"||+cs.opacity<.05&&Date.now()-R.t0>1200}if(gone)this.end(R)},400);R.t0=Date.now()},
 end(R){if(!R||R.done)return;R.done=true;if(this.res===R)this.res=null;try{R.mo&&R.mo.disconnect()}catch(e){}clearInterval(R.wd);try{document.removeEventListener("click",R.tap,true)}catch(e){}
  document.body.classList.remove("kdvres");try{const h=R.t&&R.t.querySelector(".kdv-next");if(h)h.remove()}catch(e){}
  const go=()=>{if(typeof DLGS==="object")DLGS.playing=false;try{if(typeof Q!=="undefined"&&Q.length&&typeof S!=="undefined"&&S&&!S.dead){const M=document.getElementById("modal");if(M&&M.hidden||M&&Q[0]&&M.__m!==Q[0])showModal()}}catch(e){console.error(e)}};
  try{if(kitScene.cur===R.Sc)R.Sc.close(go);else{if(R.Sc.L.isConnected)R.Sc.L.remove();go()}}catch(e){console.error(e);go()}}};
window.kitDlgDock=kitDlgDock;
/* a docked card keeps the kit option LIST (§6.2): the box IS its scene, so it never turns into a §101 hand / §102 stage (that stage would replace the scene: the jump the owner ruled out) */
(function(){if(typeof kitHandWants!=="function")return;const w0=kitHandWants;kitHandWants=function(g){try{const c=kitDlgDock.cur;if(c&&typeof Q!=="undefined"&&Q[0]===c.m&&g&&g.closest&&g.closest("#modal"))return false}catch(e){}return w0.apply(this,arguments)};window.kitHandWants=kitHandWants})();
(function(){if(typeof showModal!=="function")return;const s0=showModal;showModal=function(){/* the card left BEFORE this draw: hold the next card (DLGS.playing) while the result plays in the box */
  try{const c=kitDlgDock.cur;if(c&&!Q.includes(c.m))kitDlgDock.release()}catch(e){console.error("kdvch",e)}
  const r=s0.apply(this,arguments);try{if(kitDlgDock.cur)kitDlgDock.apply()}catch(e){console.error("kdvch",e)}return r};window.showModal=showModal;
 /* a card closed without the showModal path (closeModal of a lone notice calls it; this covers a direct Q.shift + render) */
 if(typeof render==="function"){const r0=render;render=function(){const x=r0.apply(this,arguments);try{const c=kitDlgDock.cur;if(c&&!Q.includes(c.m))kitDlgDock.release()}catch(e){}return x};window.render=render}
 /* the layout follows a resize / rotation (the scene layer re-measures on open only: keep the box on the layer's own rect) */
 addEventListener("resize",()=>{try{const c=kitDlgDock.cur;if(c)kitDlgDock.vars(c.Sc)}catch(e){}})})();
(function(){try{const st=document.createElement("style");st.id="kit-dvch";const X="html body #modal#modal#modal#modal#modal.kdvin";st.textContent=`
${X}{z-index:${(typeof KIT_SCN==="object"?KIT_SCN.z:57)+2}!important;background:transparent!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;pointer-events:none!important;animation:none!important}
${X}::before,${X}::after{display:none!important}
${X}>.dlg.kdv-card{pointer-events:auto;position:fixed!important;left:var(--kdvL)!important;width:var(--kdvW)!important;right:auto!important;top:auto!important;bottom:var(--kdvB)!important;
 max-width:none!important;min-width:0!important;max-height:var(--kdvH)!important;height:auto!important;min-height:0!important;margin:0!important;transform:none!important;translate:none!important;
 display:flex!important;flex-direction:column!important;overflow:hidden!important;box-shadow:0 6px 22px rgba(0,0,0,.38)!important;animation:none!important;--dart:none!important}
${X}>.dlg.kdv-card>.kph{flex:0 0 auto!important}
${X}>.dlg.kdv-card>#mb{flex:1 1 auto!important;min-height:0!important;height:auto!important;max-height:none!important;display:flex!important;flex-direction:column!important;gap:8px!important;
 padding:8px 12px 12px!important;margin:0!important;overflow:hidden!important;grid-template-columns:none!important;grid-template-areas:none!important;position:relative!important}
${X}>.dlg.kdv-card>#mb .kdlgart,${X}>.dlg.kdv-card>#mb .k3ev,${X}>.dlg.kdv-card>#mb .k3mpic,${X}>.dlg.kdv-card>#mb .kpsubj,${X}>.dlg.kdv-card>#mb .k3mpor,
${X}>.dlg.kdv-card>#mb .kesov,${X}>.dlg.kdv-card>#mb .kesband,${X}>.dlg.kdv-card>#mb .spk>.pframe,${X}>.dlg.kdv-card>#mb .spk>.pfwrap,${X}>.dlg.kdv-card>#mb .kscue{display:none!important}
${X}>.dlg.kdv-card>#mb .kpb,${X}>.dlg.kdv-card>#mb .k3body,${X}>.dlg.kdv-card>#mb .k3right,${X}>.dlg.kdv-card>#mb .spk{display:contents!important}
${X}>.dlg.kdv-card>#mb .kpmain,${X}>.dlg.kdv-card>#mb .spkt,${X}>.dlg.kdv-card>#mb .kpnote{flex:0 0 auto!important;position:static!important;width:auto!important;max-width:none!important;max-height:none!important;height:auto!important;margin:0!important;overflow:visible!important}
${X}>.dlg.kdv-card>#mb .kpmain .kft,${X}>.dlg.kdv-card>#mb .spkt p{font-size:1.02rem;line-height:1.5}
${X}>.dlg.kdv-card>#mb>.opts,${X}>.dlg.kdv-card>#mb .opts{flex:1 1 auto!important;min-height:0!important;max-height:none!important;height:auto!important;position:static!important;width:auto!important;margin:0!important;
 overflow-y:auto!important;overscroll-behavior:contain;align-content:start!important;padding:0 2px 2px!important}
${X}>.dlg.kdv-card>#mb .opts.kdv-grid{display:grid!important;grid-template-columns:repeat(var(--kdvN,1),minmax(0,1fr))!important;grid-auto-rows:auto!important;width:100%!important;max-width:none!important;align-self:stretch!important;gap:8px!important}
${X}>.dlg.kdv-card>#mb .opts.kdv-grid>button.ka{grid-column:auto!important;width:auto!important;max-width:none!important;min-width:0!important;margin:0!important}
${X}>.dlg.kdv-card>#mb .opts.kdv-cp>button.ka{min-height:0!important}
${X}>.dlg.kdv-card>#mb .opts.kdv-cp>button.ka>.kaart{transform:scale(.8);transform-origin:left center;margin:-8px 0!important}
${X}.kdv-cq>.dlg.kdv-card>#mb{gap:4px!important;padding:6px 12px 10px!important}
${X}.kdv-cq>.dlg.kdv-card>#mb .opts.kdv-grid{gap:4px!important;padding:0 2px!important}
${X}.kdv-cq>.dlg.kdv-card>#mb .opts.kdv-grid>button.ka{padding-top:3px!important;padding-bottom:3px!important}
${X}.kdv-cq>.dlg.kdv-card>#mb .opts.kdv-cp>button.ka>.kaart{display:none!important}/* last resort: the card keeps its title + Tốn / Được / Mất rows + odds word, the small picture square steps out */
${X}.kdv-cq>.dlg.kdv-card>#mb .kpmain .kft,${X}.kdv-cq>.dlg.kdv-card>#mb .spkt p{font-size:.86rem!important;line-height:1.28!important}
${X}.kdv-cq>.dlg.kdv-card>.kph{padding-top:3px!important;padding-bottom:3px!important;min-height:0!important;--kphs:.8}
${X}.kdv-cq>.dlg.kdv-card>.kph *{line-height:1.1!important}
${X}.kdv-cq>.dlg.kdv-card>.kph .kseal,${X}.kdv-cq>.dlg.kdv-card>.kph .kti{transform:none!important}
${X}>.dlg.kdv-card>#mr{flex:0 0 auto!important}
${X}.kdv-2p>.dlg.kdv-card>#mb{display:grid!important;grid-template-columns:var(--kdv2s,1fr) var(--kdv2o,1fr)!important;grid-template-rows:repeat(var(--kdv2r,1),auto) minmax(0,1fr)!important;column-gap:14px!important;row-gap:6px!important;align-items:start!important}
${X}.kdv-2p>.dlg.kdv-card>#mb .kpmain,${X}.kdv-2p>.dlg.kdv-card>#mb .spkt,${X}.kdv-2p>.dlg.kdv-card>#mb .kpnote,${X}.kdv-2p>.dlg.kdv-card>#mb .kdv-more{grid-column:1!important;min-width:0!important}
${X}.kdv-2p>.dlg.kdv-card>#mb .opts{grid-column:2!important;grid-row:1 / -1!important;align-self:stretch!important;max-height:100%!important}
${X}.kdv-clamp>.dlg.kdv-card>#mb .kdv-sclip{max-height:var(--kdvSc)!important;overflow:hidden!important;-webkit-mask-image:linear-gradient(#000 calc(100% - 1.6em),transparent);mask-image:linear-gradient(#000 calc(100% - 1.6em),transparent)}
${X}>.dlg.kdv-card>#mb .kdv-more{flex:0 0 auto!important;align-self:flex-end!important;justify-self:end!important;width:auto!important;min-width:0!important;max-width:none!important;margin:0!important;padding:2px 12px!important;min-height:0!important;font-size:.82rem!important;line-height:1.3!important}
${X}.kdv-full>.dlg.kdv-card>#mb{overflow-y:auto!important;overscroll-behavior:contain;display:flex!important}
${X}.kdv-full>.dlg.kdv-card>#mb .opts{display:none!important}
${X}.kdv-full>.dlg.kdv-card>#mb .kdv-sclip{max-height:none!important;-webkit-mask-image:none;mask-image:none}
.kscn.kdv-dock{cursor:default}
body.kdvres #rtoast.rtoast.on{position:fixed!important;left:var(--kdvL)!important;width:var(--kdvW)!important;max-width:none!important;min-width:0!important;right:auto!important;top:auto!important;bottom:var(--kdvB)!important;
 transform:none!important;translate:none!important;margin:0!important;box-sizing:border-box;z-index:${(typeof KIT_SCN==="object"?KIT_SCN.z:57)+3}!important;max-height:var(--kdvH)!important;overflow-y:auto!important;box-shadow:0 6px 22px rgba(0,0,0,.38)!important;cursor:pointer}
/* §95.5 PERSON SPEAKS (jdh kitDhSpeaks): the speaker's tag once, with the portrait; its plate inside the column; no fitting scene → no strip */
html body #modal .dlg.kspk .k3mpor>.kt3,html body #modal .dlg.kspk .k3mpor>.kt3 .kdh,html body #modal .dlg.kspk .kpsubj .kt3,html body #modal .dlg.kspk .kpsubj .kt3 .kdh{max-width:100%!important;box-sizing:border-box}
html body #modal .dlg.kspk.kspk-nopic .k3ev,html body #modal .dlg.kspk.kspk-nopic .k3mpic{display:none!important}
body.kdvres #rtoast .kdv-next{align-self:flex-end;font-size:.78rem;opacity:.85;color:var(--gold,#8f5f0c);margin-top:2px}
`;document.head.appendChild(st)}catch(e){}})();
try{if(typeof KIT_SAMPLES!=="undefined")KIT_SAMPLES.push({id:"§95.3",title:"kitDlgDock · ô chọn trong khung thoại (cảnh thoại → lựa chọn và kết quả ngay trong khung, cùng nền, cùng người)",where:"mọi sự kiện mở bằng cảnh thoại (việc nhờ, chuyện bên lề hội, mưu hại, kỳ ngộ, đường đời…)",
 html:()=>`<div class="kitpg-row"><button type="button" class="kbtn alt" data-kdvch="1"${typeof S!=="undefined"&&S&&typeof liveRivals==="function"?"":" disabled"}>Mở cảnh: thoại rồi chọn trong khung</button></div>`})}catch(e){}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#kitpage [data-kdvch]");if(!b)return;e.stopPropagation();e.preventDefault();try{const pg=document.getElementById("kitpage");const v=liveRivals(true).find(x=>x.alive&&!x.out);if(!v)return;
 const d=dlgsResolve({L:"B",R:"me",lines:[{who:"nar",text:"Bên bàn hội, tiếng khen vang lên liên tiếp."},{who:"B",text:"Muội hôm nay đẹp quá, ai cũng khen."},{who:"me",text:"Khen nhiều quá thành lạ. Hỏi thẳng một câu xem sao."}]},
  {who:r=>r==="B"?dlgsPer(v,v.name):null,txt:t=>t,at:null});if(!d){return}if(pg)pg.hidden=true;
 Q.unshift({t:"Trang mẫu · Chuyện bên lề hội",who:typeof pOf==="function"?pOf(v):null,h:"<p>Cung nhân xúm lại khen ta tới tấp; ai cũng cười tươi.</p>",dlg:d,onClose:()=>{if(pg)pg.hidden=false},
  opts:[{n:"Hỏi thẳng chuyện gì họ giấu",fx:{tam:1},go:()=>{if(pg)setTimeout(()=>pg.hidden=false,0)}},{n:"Nhận lời khen, mỉm cười",fx:{duc:1},go:()=>{if(pg)setTimeout(()=>pg.hidden=false,0)}}]});showModal()}catch(x){console.error("kdvch sample",x)}},true);
