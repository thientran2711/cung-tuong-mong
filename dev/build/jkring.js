/* ================= jkring: kitRing «VÒNG NGƯỜI · VÒNG NHÓM» — the people / group RING of a place (KIT §104; RING-BUILD under KK44; owner OD 26/11 ~18:55Z + ~19:00Z)
   OWNER (26/11 ~18:55Z, verbatim excerpt): «… cái vòng người, đúng nghĩa là cái vòng người giống như là cái vòng [bảo vật] … xoay vòng tới ai thì người đó sáng, người đó là cái trung tâm …
   những người còn lại là tối … bấm chọn vô người đó thì người đó phải to hơn … phóng to nguyên thân … dịch qua một bên trái … vẫn là to … bên phải là sẽ thả xuống mấy cái nút giao tiếp …
   Mình chỉ cần một người đứng ở đó lúc đó là được rồi. 2 người xuất hiện chỉ khi nào mà đó là cuộc hội thoại giữa 2 người … còn một nhóm người thì sao?»
   ONE ring = the «Vòng bảo vật» ring maths (motion-design-4 mẫu 2: angle per slot, depth scale, front = bright, swipe with inertia, ‹ ›, tap a side slot = turn to it), two slot kinds:
     PERSON slot = one full-body figure (kit figure painting, kit name tag under the feet);  GROUP slot = the members of one real group standing together (master in front, the others
     beside/behind her), its activity line (the NPC day plan's own words, S.roster) over their heads.
   Front slot BRIGHT, the others DIM (a pre-filtered copy cross-fades in: opacity only, never an animated filter; BAL.kdim numbers). Tap the bright slot = FOCUS: it grows to a big full body
   and slides LEFT (still the centre), the others go; the interaction plaques DROP on the RIGHT = kitPick «thẻ gỗ treo» (§98, the ONE person picker). Person acts = the game's own (dfData /
   dfRun, the same buttons as the pop-up card → the game's own result card). Group plaques = «Đứng nghe» (the group's talk as kit result rows) + one «Nói với …» per member: that member
   STEPS OUT of the group (the others dim) and her own acts drop. Only the person she talks to stands on the scene — HER figure never walks in (her figure = two-person dialogue only, §102).
   No dotted oval, no frame, no panel (OD 24/11 ~08:55Z / ~15:30Z). Motion = transform + opacity only (60 fps at CPU 4x, dev/test/kit-ring.js perf).
   API: kitRing.open({people, idx:[curPeople index], mode:"person"|"group", bg}) → R ; kitRing.close() ; kitRing.cur ; R.turnBy(d) ; R.turnTo(i) ; R.focus() ; R.back() ; R.setMode(m)
   Wiring (RING-ALL, owner OD 01/12 ~20:55Z): EVERY place visit with ≥ BAL.kring.minRing (1) people of rank (not chests) opens the ring over the place stage — by the walk (goTo) or any other entry (lãnh cung, a summons, a servant-life walk: the visit watcher); ✕ = back to the place stage. Off under robots (window.__bot). */
(function(){try{
const KIT_RING=window.KIT_RING=window.KIT_RING||{wire:true,/* RING-ALL: the people count that opens a ring is BAL.kring.minRing / minWheel (law 4), not a kit knob */
 fh:{kv1:.60,kv2:.70}/* front figure height / layer height */,fhF:{kv1:.90,kv2:.95}/* focus figure height */,fx:{kv1:.30,kv2:.27}/* focus centre x / width */,
 rx:{kv1:.36,kv2:.33},ry:{kv1:.10,kv2:.11},floor:.955,tagPad:4 /* KK84: a name tag's bottom stays ≥ this many px above the ring layer bottom (tab bar) */,/* slot sizes + dim = the 3 tiers KRING_MATH.tier (BAL.kring) */
 grpFh:1/* group lead = the stage size too (owner 20:27Z); members beside her ×.9 depth */,stdR:{kv1:.747,kv2:.725}/* LIVE stage figure image px / stage px (fallback) */,grpGap:.22/* member spacing / member height (members overlap: one cluster) */,grpW:{kv1:.56,kv2:.50}/* focused group max width / layer width */,
 focusMs:560,arrow:{kv1:42,kv2:46}};
const kv=()=>document.documentElement.classList.contains("kv2")?"kv2":"kv1";
const calm=()=>{try{return typeof kscnCalm==="function"&&kscnCalm()}catch(e){return false}};
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const E="cubic-bezier(.2,.75,.25,1)";
/* §104.1 KRING_MATH — the ONE ring maths of the whole ring kit (vòng người · vòng nhóm · vòng bảo vật): same semantics as MOTION-BUILD's KRI_MATH (jkring-item.js reads
   window.KRING_MATH when present). N > seats: one seat spacing (2π/seats), only the seats around the front show (a scrolling ring of many). */
const KB=()=>BAL.kring||{};
/* WHEEL CAP (owner OD 29/11 ~20:12Z, KK89 audit): the ONE check every ring caller asks before it opens a ring — n choices (already filtered to what she can choose here)
   fit a wheel when 1 ≤ n ≤ BAL.kring.maxWheel; otherwise the caller keeps its old grid / list (a crowded place: vòng nhóm). Shared by jkring-item.js and the Hậu cung ring. */
const kitWheelMax=window.kitWheelMax=()=>{const m=KB().maxWheel;return m&&typeof m==="object"?m[kv()]:m};/* owner 20:13Z: the cap of THIS device class (kv1 portrait 7 · kv2 iPad 12) */
const kitWheelFits=window.kitWheelFits=n=>{const m=kitWheelMax();return m>0&&n>=1&&n<=m};
const KRING_MATH=window.KRING_MATH=window.KRING_MATH||{get seats(){return KB().seats||12},get decay(){return KB().decay||.93},get stop(){return KB().stop||.0012},get snapMs(){return KB().snapMs||200},get stepMs(){return KB().stepMs||280},
 slot(i,rot,N){let a=((i-rot)%N+N)%N;if(a>N/2)a-=N;const n=Math.max(3,Math.min(N,this.seats)),th=a*2*Math.PI/n,c=Math.cos(th),s=Math.sin(th),k=(1+c)/2;return{a,c,s,k,hide:Math.abs(a)>n/2-.5}},
 /* §104.1 the 3 SIZE TIERS (owner 21:45Z; BAL.kring szL/szM/szS · dimL/dimM/dimS · near): seat distance |a| → {sc, dim, t} (t 0 = L, 1 = M, 2 = S); at rest every slot is exactly one tier */
 tier(a){const B=KB(),d=Math.abs(a),nr=Math.max(1,B.near||1),L=B.szL||1,M=B.szM||.66,S=B.szS||.46,dL=B.dimL||0,dM=B.dimM!=null?B.dimM:.45,dS=B.dimS!=null?B.dimS:1;
  const t=d<=1?d:d<=nr?1:d<=nr+1?1+(d-nr):2,mix=(x,y,z)=>t<=1?x+(y-x)*t:y+(z-y)*(t-1);return{t,sc:mix(L,M,S),dim:mix(dL,dM,dS)}},
 front(rot,N){return((Math.round(rot)%N)+N)%N},
 short(i,rot,N){let d=((i-rot)%N+N)%N;if(d>N/2)d-=N;return d},
};
let CUR=null;
/* RING-YIELD: the modal layers the ring never stands over (the same «screen holder» list as jdayq dqActEl / dqMgFree, + #dawn); #modal keeps its own lift over the ring (z 280, above) */
const KRING_OVER=window.KRING_OVER='#ov,.kfoc,#title,#kload,#kpodov,#kmrew,.kmov:not(.km-out),.kroul-ov,[id^="kroul"],#ktut .ktut-card,#dawn';
function overOn(R){try{for(const e of document.querySelectorAll(KRING_OVER)){if(R&&R.L.contains(e))continue;if(typeof dqShown==="function"?dqShown(e):(!e.hidden&&e.getClientRects().length))return e}}catch(e){}return null}
function yieldOv(R){if(!R||CUR!==R)return;const on=!!overOn(R);if(on!==!!R.yld){R.yld=on;R.L.classList.toggle("kring-yield",on)}}
/* ---------- CSS (kit part; tokens from the kit: --kpk-* wood, kscn-tag) ---------- */
function css(){if(document.getElementById("k-ring"))return;const s=document.createElement("style");s.id="k-ring";s.textContent=`
.kscn.kring .kscn-bg{filter:none!important}.kscn.kring .kscn-veil{opacity:0!important}
.kring-band{position:absolute;inset:0;z-index:5;touch-action:none}
/* §104.1c: a ring layer that is not on screen (opening fade at opacity 0, a build that never finished) takes no tap: the band wakes when the layer is shown (kring-live) */
.kscn.kring:not(.kring-live),.kscn.kring:not(.kring-live) *{pointer-events:none!important}
/* RING-BUILD-4 (MAIN LOOK FAIL 26/11): every figure lives in ONE layer UNDER every tap target (✕ ‹ › tabs 60, plaques .kpk 30, bubble 270) — a figure is never drawn over a button */
.kring-wrap{position:absolute;inset:0;z-index:10;pointer-events:none;will-change:transform}
.kring-s{position:absolute;left:0;top:0;transform-origin:50% 100%;will-change:transform;pointer-events:none;z-index:10}
.kring-halo{position:absolute;pointer-events:none;z-index:0;opacity:0;will-change:opacity;background:radial-gradient(ellipse 50% 50% at 50% 55%,rgba(255,228,160,.85),rgba(255,228,160,.4) 50%,rgba(255,228,160,0) 72%)}
.kring-m{position:absolute;z-index:1;bottom:0;transform-origin:50% 100%}
.kring-m img{position:absolute;inset:0;width:100%;height:100%;display:block;user-select:none;-webkit-user-drag:none}
.kring-m img.kring-dim{will-change:opacity}
.kring-tg{position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap;transition:opacity .22s;z-index:3}
.kring-tg .kscn-tag{position:static;display:inline-block}
.kring-s:not(.kring-front) .kring-tg,.kring-s:not(.kring-front) .kring-act{opacity:0}
.kring-act{position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap;transition:opacity .22s;z-index:3}
.kring-act .kscn-tag{position:static;display:inline-block;font-style:italic}
/* RING-YIELD (B-QC-2 FAIL 02/12: the band covered every mini-game ✕ on Fold): while ANY modal layer (KRING_OVER) is on screen the ring layer yields — not drawn, takes no tap; it comes back when the layer closes */
.kscn.kring.kring-yield,.kscn.kring.kring-yield *{visibility:hidden!important;pointer-events:none!important}
body.kring-on #rtoast{z-index:290!important}body.kring-on #modal:not([hidden]){z-index:280!important}
.kring-ui{position:absolute;z-index:60}
/* §104.7 K-RING-INFO: the LEFT info pane of a focused person (kit panel; kitRing.open({info})) — under the ✕ ‹ › tabs (60), over the figure layer (10) */
.kring-info.dlg{position:absolute;z-index:58;margin:0;max-width:none;display:flex;flex-direction:column;min-height:0;padding:10px 12px 12px;box-sizing:border-box;will-change:transform,opacity}
.kring-info .kring-ib{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column;gap:6px}
.kring-info .kpbars{display:flex;flex-direction:column;gap:3px}.kring-info .kpbars>*{display:flex;flex-wrap:wrap;align-items:center;gap:2px 4px}
.kring-tabs{position:absolute;z-index:60;left:50%;top:8px;transform:translateX(-50%);display:flex;gap:4px;margin:0}
.kring-x{position:absolute;z-index:61;top:8px;right:8px}
.kring-tt{position:absolute;z-index:60;left:12px;right:60px;top:10px;display:flex;flex-direction:column;align-items:flex-start;pointer-events:none}
.kring-tt .kptitle{font-family:var(--display);font-size:1.12rem;color:#fff6e4;text-shadow:0 1px 3px #0009;line-height:1.2}.kring-tt small{color:#f2e3c6;font-size:.8rem;text-shadow:0 1px 2px #0008}
body.kring-on #modal.kring-held{visibility:hidden!important}
.kring-say{position:absolute;z-index:270;padding:10px 16px 12px;border-radius:16px;background:#fffaf0f0;border:1px solid #b8901f88;box-shadow:0 3px 12px rgba(0,0,0,.22);font-size:1rem;line-height:1.45;color:#3a2a18;cursor:pointer}
.kring-say .kring-sw{display:block;font-size:.85rem;color:#8a5a14;margin-bottom:2px}.kring-say .kring-more{position:absolute;right:10px;bottom:4px;font-style:normal;color:#b8901f}
.kring-ftg{position:absolute;z-index:260;transform:translateX(-50%);white-space:nowrap;pointer-events:none}
.kring-ftg .kscn-tag{position:static;display:inline-block}
`;document.head.appendChild(s)}
/* ---------- people + real groups ---------- */
function rid(p){try{if(p&&p.ref&&p.ref.id!=null)return "v"+p.ref.id;if(p&&p.kind==="emp")return "emp"}catch(e){}return null}
function rost(p){try{const id=rid(p),R=S&&S.roster;if(!id||!R||!R.P||!R.P[id]||typeof j95kh!=="function")return null;return R.P[id][j95kh()]||null}catch(e){return null}}
/* a GROUP = the people here linked by the day plan (roster «with» = another person here); a person with no link is a group of one. Line = the plan's own words. */
function groupsOf(list){const id2=new Map();list.forEach((x,i)=>{const id=rid(x.p);if(id)id2.set(id,i)});const par=list.map((_,i)=>i);const f=i=>par[i]===i?i:(par[i]=f(par[i]));
 list.forEach((x,i)=>{const e=rost(x.p);x.why=e&&e[3]||"";x.with=e&&e[2]!=null?String(e[2]):"";const w=x.with&&(id2.has(x.with)?x.with:id2.has("v"+x.with)?"v"+x.with:"");if(w){const j=id2.get(w);par[f(i)]=f(j);x.lead=j}});
 const G=new Map();list.forEach((x,i)=>{const r=f(i);if(!G.has(r))G.set(r,[]);G.get(r).push(x)});
 return [...G.values()].map(m=>{const lead=m.find(x=>x.lead==null)||m[0];const ms=[lead,...m.filter(x=>x!==lead)];
  const line=lead.why||ms.map(x=>x.why).find(Boolean)||(ms.length>1?"Đang chuyện trò":"Đang dạo vườn");return {members:ms,line}})
  /* WHEEL CAP: one group slot never holds more than BAL.kring.maxWheel people (its plaques = «Đứng nghe» + one «Nói với …» each) — a bigger real group stands as several slots, same line */
  .flatMap(g=>{const m=kitWheelMax();if(!(m>0)||g.members.length<=m)return[g];const out=[];for(let k=0;k<g.members.length;k+=m)out.push({members:g.members.slice(k,k+m),line:g.line});return out})}
/* WHEEL CAP plan of a crowd (owner OD 29/11 ~20:12Z): ≤ maxWheel people → vòng người; more → vòng nhóm when the groups fit a wheel; else no ring (the place stage / old list stays) */
function ringPlan(people){try{const L=(people||[]).filter(ringable).map(p=>({p}));if(kitWheelFits(L.length))return "person";return kitWheelFits(groupsOf(L).length)?"group":null}catch(e){return null}}
/* who stands in the ring: the people of rank (consorts, Hoàng hậu, Hoàng thượng, Thái hậu, court officers) — never servants beside consorts (owner OD 24/11 ~07:58Z «không muốn là cung nữ và phi tần đứng chung một vòng»), never a chest */
const KR_KINDS=["rival","hh","emp","th","ty","ksp","lc","man","official"];
function ringable(p){return !!p&&p.kind!=="chest"&&(KR_KINDS.includes(p.kind)||!!p.ref)}
/* ---------- picture loading (figure painting + painted bbox) ---------- */
/* WHITE-VEIL-2 (KIT §97.4, owner 29/11 «màn hình trắng»): the ring NEVER waits for its pictures. A member not loaded yet stands AT ONCE with the KIT §59.1 silhouette
   ratio of its kind (kitFigLate) on its kit ground and fades in when decoded; when its real ratio + painted box land the ring re-lays (R.dirty → watch → relay).
   A picture jcdn gave up on stands as the §59.1 silhouette (unknown-fig-f|m|e, as j59 does on the place stage) — never a hole, never left out. */
function loadFig(p){let src="";try{const q=p&&p.ref||p;src=typeof kitFigOf==="function"?kitFigOf(q):figFor(q)}catch(e){}if(!src)return null;
 const im=new Image();im.crossOrigin="anonymous";im.alt="";im.src=src;const f={src,ob:{l:0,r:1,t:0,b:1},ar:730/1350,late:0};
 const G=typeof kitFigLate==="function"?kitFigLate(im,g=>{f.ob=g.ob;f.ar=g.ar;f.late=0;if(CUR)CUR.dirty=1},()=>{let k="f";try{k=(typeof kitPhFigG==="function"&&kitPhFigG(src))||"f"}catch(e){}
   const u=`img/kit/unknown-fig-${k}.webp`;if(f.src===u)return;f.src=u;f.late=1;im.src=u;if(CUR)CUR.dirty=1}):{ar:im.naturalWidth?im.naturalWidth/Math.max(1,im.naturalHeight):730/1350,ob:{l:0,r:1,t:0,b:1},ok:!!im.naturalWidth};
 f.ob=G.ob;f.ar=G.ar;f.late=G.ok?0:1;f.probe=im;return f}
/* re-lay the ring once a late picture has landed (same rotation; never while busy / focused — the watch tries again) */
function relay(R){if(CUR!==R||R.busy||R.sel>=0||raf)return;R.dirty=0;const rot=R.rot,at=R.o.at;R.o.at=null;build(R);R.o.at=at;R.rot=rot;place(R);arrows(R);yieldCard(R)}
function memberEl(x,fh){const d=document.createElement("div");d.className="kring-m";const fw=fh*x.f.ar;d.style.cssText=`width:${fw}px;height:${fh}px`;
 const s=esc(x.f.src);d.innerHTML=`<img src="${s}" alt=""><img class="kring-dim" src="${s}" alt="" style="filter:brightness(${(BAL.kring||BAL.kdim).dimB||BAL.kdim.b}) saturate(${(BAL.kring||BAL.kdim).dimS||BAL.kdim.s})">`;x.el=d;x.dim=d.querySelector(".kring-dim");if(x.f.late&&typeof kitFigLate==="function")d.querySelectorAll("img").forEach(i=>kitFigLate(i));x.fw=fw;x.fh=fh;return d}
function tagEl(p,cls,fix){const t=document.createElement("div");t.className=cls;try{t.innerHTML=kitNameTagBox(p.ref||p,fix?{fix:1}:{})}catch(e){t.innerHTML=`<span class="kscn-tag">${esc(p.name)}</span>`}return t}
/* ---------- build a slot ---------- */
/* OWNER 26/11 ~20:27Z «kích thước lúc trong vòng quay không to như ban đầu»: the FRONT figure = the LIVE stage figure size, px for px. Read from the place stage under the ring
   (a visible woman figure: its image px, absolute); no stage → layer px × KIT_RING.stdR (measured LIVE: Fold 541/724, iPad 436/601). Per person × KIT_FIG.fac (men ×1.07, children by age). */
function stdImgR(){try{const st=document.getElementById("stage");if(st&&st.offsetHeight){const im=[...st.querySelectorAll(".tok.fig .figimg.j59sz,.tok.fig img.j59sz")].find(i=>i.getClientRects().length&&/fig-consort-|fig-maid-/.test(i.src||""));
 if(im){const f=KIT_FIG.fac(im.src,20)||1;return im.getBoundingClientRect().height/f}}}catch(e){}return null}
function figH(R,x){let f=1;try{const q=x.p&&x.p.ref||x.p;f=KIT_FIG.fac(x.f.src,q&&typeof q.age==="number"?q.age:20)||1}catch(e){}return Math.round(R.stdPx*f)}
function buildSlot(R,g,fh0){const s=document.createElement("div");s.className="kring-s";const M=g.members;fh0=figH(R,M[0]);
 if(M.length===1){const x=M[0];const d=memberEl(x,fh0);d.style.left="0px";s.appendChild(d);const W=x.fw;s.style.width=W+"px";s.style.height=fh0+"px";
  s.__cx=(x.f.ob.l+x.f.ob.r)/2*W;s.__feet=x.f.ob.b*fh0;s.__top=x.f.ob.t*fh0;x.dx=0;
  const t=tagEl(x.p,"kring-tg",1);t.style.top=(s.__feet+2)+"px";t.style.left=s.__cx+"px";s.appendChild(t)}
 else{/* the lead in front, the others beside / behind her by turns (smaller, a little higher = depth on the floor) */
  const fh=fh0*KIT_RING.grpFh;const els=[];let minL=0,maxR=0;M.forEach((x,k)=>{const side=k===0?0:(k%2?-1:1)*Math.ceil(k/2),dep=k===0?1:.9;const h=(k===0?fh:figH(R,x)*KIT_RING.grpFh)*dep;const d=memberEl(x,h);
   const pc=(x.f.ob.l+x.f.ob.r)/2*x.fw;const cx=side*fh*KIT_RING.grpGap;x.cx=cx;x.left=cx-pc;x.lift=k===0?0:fh*.03;d.style.zIndex=k===0?"3":"2";
   minL=Math.min(minL,x.left+x.f.ob.l*x.fw);maxR=Math.max(maxR,x.left+x.f.ob.r*x.fw);els.push(d)});
  const W=maxR-minL;M.forEach((x,k)=>{x.left-=minL;x.el.style.left=x.left+"px";x.el.style.transform=x.lift?`translateY(${-x.lift}px)`:"";s.appendChild(x.el)});
  const lead=M[0];s.style.width=W+"px";s.style.height=fh0+"px";M.forEach(x=>{x.el.style.top=(fh0-x.fh)+"px";x.el.style.bottom="auto"});
  s.__cx=W/2;s.__feet=fh0-fh*(1-lead.f.ob.b);s.__top=Math.min(...M.map(x=>fh0-x.fh+x.f.ob.t*x.fh-(x.lift||0)));
  const a=document.createElement("div");a.className="kring-act";a.innerHTML=`<span class="kscn-tag">${esc(g.line)}</span>`;a.style.left=(W/2)+"px";a.style.top=Math.max(-30,s.__top-30)+"px";s.appendChild(a);
  /* OWNER 26/11 ~21:45Z (WIDER): the joined names label ran on under the figures → a named group (picker: its name) keeps ONE label; otherwise ONE FIXED-SIZE kit name plate
     (kitNameTagBox fix, KIT §93.5a) under EACH member's feet */
  if(g.gi!=null&&R.o.groups&&R.o.groups[g.gi].name){const t=document.createElement("div");t.className="kring-tg";t.innerHTML=`<span class="kscn-tag">${esc(R.o.groups[g.gi].name)}</span>`;t.style.top=(s.__feet+2)+"px";t.style.left=(W/2)+"px";s.appendChild(t)}
  else M.forEach(x=>{const t=tagEl(x.p,"kring-tg",1);t.style.left=(x.left+(x.f.ob.l+x.f.ob.r)/2*x.fw)+"px";t.style.top=(fh0-x.fh+x.f.ob.b*x.fh-(x.lift||0)+2)+"px";s.appendChild(t)})}
 /* the warm light behind the slot in front (static gradient, opacity only) */const h=document.createElement("div");h.className="kring-halo";const W0=parseFloat(s.style.width);h.style.cssText=`left:${-W0*.25}px;top:${s.__top-fh0*.04}px;width:${W0*1.5}px;height:${(s.__feet-s.__top)*1.08}px`;s.insertBefore(h,s.firstChild);s.__halo=h;
 s.__g=g;return s}
/* ---------- ring maths (the vòng bảo vật maths: angle per slot, depth scale, dim, z) ---------- */
function geo(R){const m=kv(),K=KIT_RING,L=R.L,w=L.g.w,H=L.g.H;return {w,H,cx:w/2,floor:H*K.floor,Rx:w*K.rx[m],Ry:H*K.ry[m]}}
function place(R){const N=R.slots.length,g=geo(R);R.slots.forEach((s,i)=>{const q=KRING_MATH.slot(i,R.rot,N),a=q.a,c=q.c,sn=q.s,k=q.k;s.style.visibility=q.hide?"hidden":"";
  const T=KRING_MATH.tier(N>1?a:0)/* one seat = the L tier (BAL.kring szL / dimL) */,y=g.floor-g.Ry*(1-c);let x=g.cx+g.Rx*sn;
  /* RING-BUILD-6: a wide slot (a group cluster at M / L size) stays between the ‹ › arrows (overlap gate: no figure over a tap target) *//* act-card3 (RV-208 FAIL 3, Fold vòng nhóm of 7: plates off both edges): a group cluster + its name plates WIDER than the room between the ‹ › arrows shrinks to that room (one rule, every ring, every device; the plates never leave the layer) */let sc=T.sc;if(!q.hide&&s.__g&&s.__g.members.length>1){const P=s.__px||(s.__px=paintX(s)),aw=(KIT_RING.arrow[kv()]||44)+12,tw=s.__tw||(s.__tw=Math.max(0,...[...s.querySelectorAll(":scope>.kring-tg")].map(e=>e.offsetWidth||0))),room=g.w-2*aw,wid=(P.r-P.l)+tw;if(wid>0&&wid*sc>room)sc=room/wid}
  if(N>1&&!q.hide){const P=s.__px||(s.__px=paintX(s)),aw=(KIT_RING.arrow[kv()]||44)+12,l=x+(P.l-s.__cx)*sc,r=x+(P.r-s.__cx)*sc;if(r-l<g.w-2*aw){if(l<aw)x+=aw-l;else if(r>g.w-aw)x-=r-(g.w-aw)}}
  s.style.transform=`translate(${(x-s.__cx).toFixed(1)}px,${(y-s.__feet).toFixed(1)}px) scale(${sc.toFixed(3)})`;s.style.zIndex=String(Math.round(100+c*50));
  const st=N>1?Math.abs(a):0,d=T.dim;s.__halo&&(s.__halo.style.opacity=Math.max(0,1-st*1.6).toFixed(3));s.__g.members.forEach(x=>{x.dim.style.opacity=d.toFixed(3)});s.classList.toggle("kring-front",Math.abs(a)<.5);/* the name tag under the feet never leaves the layer: near the bottom edge it rides up over the lower legs */const tgs=s.__tg||(s.__tg=[...s.querySelectorAll(":scope>.kring-tg")]);if(tgs.length){/* KK84 K-RING-PLATE (OWNER 29/11 ~17:48Z «Lỗi tên dưới chân kìa»): the tag's REAL height (title plate + rank + name), measured once (offsetHeight, unscaled), never a guessed 44 / 50 px */tgs.forEach(tg=>{const h=tg.__h||(tg.__h=tg.offsetHeight)||0;/* RV-202 nit: read once, cached (0 = not laid out yet → read again next frame) */const over=y+((parseFloat(tg.style.top)||0)+h-s.__feet)*sc+KIT_RING.tagPad-g.H;tg.style.transform=over>0?`translate(-50%,${(-over/sc).toFixed(1)}px)`:"translateX(-50%)"})}s.__x=x;s.__y=y;s.__sc=sc})}
let raf=0;function loop(fn){cancelAnimationFrame(raf);let lt=performance.now();const f=now=>{const dt=Math.min(48,now-lt);lt=now;if(fn(dt)!==false)raf=requestAnimationFrame(f);else raf=0};raf=requestAnimationFrame(f)}
function stepPx(R){const g=geo(R);return Math.max(60,g.Rx*2*Math.PI/Math.max(3,R.slots.length)*.7)}
function tween(R,to,ms){const from=R.rot,t0=performance.now();if(calm())ms=1;return new Promise(res=>loop(()=>{const k=Math.min(1,(performance.now()-t0)/ms),e=1-Math.pow(1-k,3);R.rot=from+(to-from)*e;place(R);if(k>=1){yieldCard(R);res();return false}}))}
function fling(R,v){R.v=v;if(calm())return snap(R);return new Promise(res=>loop(dt=>{R.rot+=R.v*dt;R.v*=Math.pow(KRING_MATH.decay,dt/16.67);place(R);if(Math.abs(R.v)<KRING_MATH.stop){snap(R).then(res);return false}}))}
const snap=R=>tween(R,Math.round(R.rot),KRING_MATH.snapMs);
const front=R=>KRING_MATH.front(R.rot,R.slots.length);
/* ---------- open ---------- */
async function open(o){o=o||{};close(true);css();const m=kv();
 if(o.groups){o.people=[];o.gi=[];o.groups.forEach((G,gi)=>(G.people||[]).forEach(p=>{o.people.push(p);o.gi.push(gi)}));o.mode="group";o.acts=o.acts||(()=>[])}
 const ppl=(o.people||(typeof curPeople==="function"?curPeople():[])).map((p,i)=>({p,i:o.idx?o.idx[i]:i,gi:o.gi?o.gi[i]:-1})).filter(x=>x.p&&(o.acts||ringable(x.p)));if(!ppl.length)return null;
 if(!o.acts&&!o.groups){const pl=ringPlan(ppl.map(x=>x.p));if(!pl)return null;if(pl==="group"){o.mode="group";o.noPerson=1}}
 else if(o.acts&&!o.groups&&!kitWheelFits(ppl.length))return null;/* WHEEL CAP: a picker ring of more than maxWheel people never opens (its caller keeps the old list) */
 const figs=ppl.map(x=>loadFig(x.p));const list=ppl.filter((x,k)=>{x.f=figs[k];return !!x.f});if(!list.length)return null;
 const Sc=kitScene.open({bg:ringBg(o),onGone:()=>{if(CUR&&CUR.Sc===Sc)close(true)}/* KSCN-OWNER: another scene took the layer → the ring ends (body.kring-on off: its kring-held card shows) */});const L=Sc.L;L.classList.add("kring");document.body.classList.add("kring-on");L.style.opacity="0";
 const R={Sc,L,list,rot:0,v:0,mode:o.mode||"person",slots:[],sel:-1,busy:0,pk:null,o};CUR=R;
 const band=document.createElement("div");band.className="kring-band";L.appendChild(band);R.band=band;const wrap=document.createElement("div");wrap.className="kring-wrap";L.appendChild(wrap);R.W=wrap;
 /* top: kit tabs «Từng người · Từng nhóm» + ✕ */
 const tabs=document.createElement("div");tabs.className="pctabs kring-tabs";tabs.innerHTML=[["person","Từng người"],["group","Từng nhóm"]].map(([k,n])=>`<button type="button" class="pct" data-kr="${k}">${n}</button>`).join("");
 tabs.addEventListener("click",e=>{const b=e.target.closest("[data-kr]");if(b&&!R.busy)setMode(R,b.dataset.kr)});L.appendChild(tabs);R.tabs=tabs;
 /* WHEEL CAP: a crowd of more than maxWheel people is vòng nhóm only — no «Từng người» ring of them all */if(o.noPerson)tabs.style.display="none";
 /* a PICKER ring (o.acts: the caller's own choices): its kit title on top; the caller's own tabs (o.tabs = [{label,on,fn}]) replace «Từng người · Từng nhóm» */
 /* §104.7b the caller's own tabs (o.tabs = [{label,on,fn,bg}]) replace «Từng người · Từng nhóm» in EVERY mode (Hậu cung group tabs Chí tôn · Phi tần · Cung nhân …); a tab's bg = its own scene */
 if(o.tabs&&o.tabs.length&&!o.acts){tabs.innerHTML=o.tabs.map((t,k)=>`<button type="button" class="pct${t.on?" on":""}" data-kt="${k}">${esc(t.label)}</button>`).join("");tabs.onclick=e=>{e.stopPropagation();const b=e.target.closest("[data-kt]");if(b&&!R.busy){const t=o.tabs[+b.dataset.kt];if(t.on)return;close(true);t.fn()}}}
 if(o.acts){if(o.tabs&&o.tabs.length){tabs.innerHTML=o.tabs.map((t,k)=>`<button type="button" class="pct${t.on?" on":""}" data-kt="${k}">${esc(t.label)}</button>`).join("");tabs.onclick=e=>{const b=e.target.closest("[data-kt]");if(b&&!R.busy){const t=o.tabs[+b.dataset.kt];close(true);t.fn()}}}else tabs.style.display="none";
  if(o.title){const tt=document.createElement("div");tt.className="kring-tt";tt.innerHTML=`<span class="kptitle">${esc(o.title)}</span>`+(o.sub?`<small>${esc(o.sub)}</small>`:"");L.appendChild(tt);if(o.tabs&&o.tabs.length)tt.style.top="52px"}}
 const xw=document.createElement("div");xw.className="kring-x";xw.innerHTML=typeof kitXHTML==="function"?kitXHTML("","Lui"):`<button type="button" class="kit-x" aria-label="Lui">✕</button>`;xw.firstElementChild.addEventListener("click",e=>{e.stopPropagation();if(R.busy)return;if(R.sel>=0)return back(R);close();if(o.onClose)try{o.onClose()}catch(x){console.error(x)}});L.appendChild(xw);R.x=xw;
 const mk=(txt,fn)=>{const b=document.createElement("button");b.type="button";b.className="kbtn kring-ui kring-ar";b.textContent=txt;const a=KIT_RING.arrow[m];b.style.cssText+=`width:${a}px;min-height:${a}px;padding:0;font-size:1.4rem`;b.addEventListener("click",e=>{e.stopPropagation();if(!R.busy&&R.sel<0)turnBy(R,txt==="‹"?-1:1)});L.appendChild(b);return b};
 R.arL=mk("‹");R.arR=mk("›");R.ct=0;R.watch=setInterval(()=>watch(R),250);
 /* RING-YIELD: a layer shown / hidden anywhere → re-check at once (a tap never lands on the band over a mini-game ✕); the 250 ms watch re-checks too */
 try{let q=0;R.mo=new MutationObserver(()=>{if(q)return;q=1;requestAnimationFrame(()=>{q=0;yieldOv(R)})});R.mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["hidden","class"]})}catch(e){}yieldOv(R);
 /* drag / swipe with inertia; a tap: front slot = focus, a side slot = turn to it */
 let x0=0,last=0,lt=0,drag=0,moved=0;band.addEventListener("pointerdown",e=>{if(R.busy||R.sel>=0)return;if(overOn(R)){yieldOv(R);return}drag=1;moved=0;x0=last=e.clientX;lt=performance.now();R.v=0;cancelAnimationFrame(raf);try{band.setPointerCapture(e.pointerId)}catch(_){}});
 band.addEventListener("pointermove",e=>{if(!drag)return;const now=performance.now(),dx=e.clientX-last;if(Math.abs(e.clientX-x0)>6)moved=1;if(!moved)return;R.rot-=dx/stepPx(R);R.v=-(dx/stepPx(R))/Math.max(1,now-lt);last=e.clientX;lt=now;place(R)});
 const up=e=>{if(!drag)return;drag=0;if(!moved){tapAt(R,e.clientX,e.clientY);return}fling(R,R.v)};band.addEventListener("pointerup",up);band.addEventListener("pointercancel",up);
 await build(R);await new Promise(r=>requestAnimationFrame(r));
 if(calm()){L.style.opacity="1";L.classList.add("kring-live")}else{{const live=()=>{L.style.opacity="1";L.classList.add("kring-live")};L.animate([{opacity:0},{opacity:1}],{duration:320,easing:"ease-out",fill:"both"}).onfinish=live;setTimeout(live,700)/* RV-175 nit: a fade that never finishes (tab hidden, animation cancelled) can never leave the ring + ✕ inert */}
  R.slots.forEach((s,i)=>{const fin=s.style.transform;s.animate([{transform:`translate(${geo(R).cx-s.__cx}px,${geo(R).floor-geo(R).Ry*2-s.__feet}px) scale(.3)`,opacity:0},{transform:fin,opacity:1}],{duration:520,delay:120+i*50,easing:"cubic-bezier(.2,1.1,.4,1)"})})}
 return R}
async function build(R){R.slots.forEach(s=>s.remove());R.slots=[];const m=kv(),g0=R.L.g;if(R.stdPx==null)R.stdPx=stdImgR()||g0.H*KIT_RING.stdR[m];R.stdR=R.stdPx/g0.H;const fh0=Math.round(R.stdPx);
 const groups=R.o.groups?R.o.groups.map((G,gi)=>({gi,members:R.list.filter(x=>x.gi===gi),line:G.line||G.name||""})).filter(g=>g.members.length):R.mode==="group"?groupsOf(R.list):R.list.map(x=>({members:[x],line:""}));
 R.groups=groups;R.slots=groups.map(g=>{const s=buildSlot(R,g,fh0);R.W.appendChild(s);/* KIT §93.5a: one plate height per row (KK49), measured once the slot is in the page */try{kitNameTagFit(s)}catch(e){}return s});R.rot=0;
 if(R.o.at!=null){const k=R.o.groups?groups.findIndex(g=>g.gi===R.o.at):R.mode==="group"?groups.findIndex(g=>g.members.some(x=>x.i===R.o.at)):R.list.findIndex(x=>x.i===R.o.at);if(k>=0)R.rot=k}place(R);
 if(!R.o.acts)R.tabs.querySelectorAll(".pct").forEach(b=>b.classList.toggle("on",b.dataset.kr===R.mode));
 arrows(R);yieldCard(R)}
function arrows(R){const m=kv(),g=geo(R),a=KIT_RING.arrow[m],fy=g.floor-g.H*(R.stdR||KIT_RING.stdR[m])*.45;R.arL.style.left="6px";R.arR.style.left=(g.w-a-6)+"px";R.arL.style.top=R.arR.style.top=fy+"px";
 [R.arL,R.arR].forEach(b=>b.style.visibility=R.slots.length>1?"":"hidden")}
async function setMode(R,m){if(m===R.mode||(m==="person"&&R.o.noPerson))return;R.busy=1;try{if(R.sel>=0)await back(R,true);const out=R.slots.map(s=>s.animate([{opacity:1},{opacity:0}],{duration:calm()?1:180,fill:"both"}).finished);await Promise.all(out);R.mode=m;await build(R);
 if(!calm())R.slots.forEach((s,i)=>s.animate([{opacity:0,transform:s.style.transform+" scale(.85)"},{opacity:1,transform:s.style.transform}],{duration:300,delay:i*40,easing:E}))}finally{R.busy=0}}
function slotAt(R,x,y){const hit=document.elementsFromPoint(x,y).map(e=>e.closest&&e.closest(".kring-s")).filter(Boolean);if(hit.length)return hit.sort((a,b)=>+b.style.zIndex-+a.style.zIndex)[0];
 /* slots have no pointer events: hit-test the painted boxes in z order */let best=null;R.slots.forEach(s=>{const r=s.getBoundingClientRect();if(x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom&&(!best||+s.style.zIndex>+best.style.zIndex))best=s});return best}
function tapAt(R,x,y){const s=slotAt(R,x,y);if(!s)return tapUnder(R,x,y);const i=R.slots.indexOf(s);if(i===front(R)&&Math.abs(R.rot-Math.round(R.rot))<.02)return focus(R);turnTo(R,i)}
/* KIT §104.1c (K-RING-ALL b, KK59; RV-163J G4 q-softlock + RV-172 nhv family): the band NEVER eats a tap. A tap that hits no ring slot goes to what lies under the ring layer:
   a stage figure (#tokens .tok[data-p]) whose person stands in the ring = that slot turns to the front and focuses (one figure view); any other stage target (a figure not in the ring,
   a plaque, a button) gets the tap itself. Nothing under the finger = nothing happens (empty ground). */
function tapUnder(R,x,y){try{const L=R.L;const el=document.elementsFromPoint(x,y).find(e=>e!==L&&!L.contains(e)&&e!==document.documentElement&&e!==document.body&&!(e.id==="stage"));if(!el)return;
 const tok=el.closest&&el.closest("#tokens .tok[data-p]");
 if(tok){const pi=+tok.dataset.p,k=R.slots.findIndex(s=>s.__g&&s.__g.members.some(m=>m.i===pi));
  if(k>=0){if(R.busy||R.sel>=0)return;return turnTo(R,k).then(()=>{if(CUR===R&&R.sel<0&&front(R)===k)return focus(R)})}}
 const t=(el.closest&&el.closest("button,a,[data-p],.tok,.kpk,[role=button]"))||el;if(typeof t.click==="function")t.click()}catch(e){console.error("kitRing tapUnder",e)}}
function turnBy(R,d){return tween(R,Math.round(R.rot)+d,KRING_MATH.stepMs)}
function turnTo(R,i){const N=R.slots.length;const d=KRING_MATH.short(i,R.rot,N);return tween(R,R.rot+d,Math.min(700,KRING_MATH.stepMs+Math.abs(d)*90))}
/* ---------- focus: the front slot grows to a big full body, slides LEFT; plaques drop on the RIGHT ---------- */
function anim(el,to,ms){const from=el.style.transform||"none";el.style.transform=to;if(calm())return Promise.resolve();return el.animate([{transform:from},{transform:to}],{duration:ms,easing:E}).finished.catch(()=>{})}
async function focus(R){if(R.busy||R.sel>=0||CUR!==R)return;/* a late focus (timer, await) on a ring already closed never opens its board */R.busy=1;try{const i=front(R);R.sel=i;const s=R.slots[i],m=kv(),g=geo(R),K=KIT_RING;
 R.slots.forEach((o,k)=>{if(k===i)return;o.animate([{opacity:1},{opacity:0}],{duration:calm()?1:260,fill:"both"})});
 [R.arL,R.arR,R.tabs].forEach(b=>b.animate([{opacity:1},{opacity:0}],{duration:calm()?1:200,fill:"both"}));
 s.__g.members.forEach(x=>{x.dim.style.opacity="0"});s.classList.remove("kring-front");
 const grp=s.__g.members.length>1;R.nPk=pkCount(R,s);R.infoOn=!!R.o.info&&!grp&&!R.o.groups;if(R.infoOn)infoPane(R,s.__g.members[0]);const FG=focusGeo(R,s),sc=FG.sc,cx=FG.cx,feet=FG.feet;
 R.fT=`translate(${(cx-s.__cx).toFixed(1)}px,${(feet-s.__feet).toFixed(1)}px) scale(${sc.toFixed(3)})`;R.fSc=sc;R.fCx=cx;R.fFeet=feet;s.style.zIndex="200";
 await anim(s,R.fT,K.focusMs);yieldCard(R);
 if(R.o.groups)return groupChoose(R,s);if(grp)return groupPick(R);return personPick(R,s.__g.members[0])}finally{R.busy=0}}
/* RING-BUILD-4 focus geometry (owner 26/11 ~20:30Z «Vòng người che nút chọn … mất cả đầu ở trên»; MAIN LOOK FAIL: the figure over the plaques' left column):
   the big figure keeps KIT_RING.fhF; the plaque band (KIT_PLAQUE one plaque width + post) must fit on its RIGHT inside the layer → slide the figure LEFT first (never past the
   layer edge), shrink ONLY when sliding is not enough; the head is never above the layer top. Group = the whole cluster (every member). */
function paintX(s){let l=1e9,r=-1e9;s.__g.members.forEach(x=>{const L0=x.left||0;l=Math.min(l,L0+x.f.ob.l*x.fw);r=Math.max(r,L0+x.f.ob.r*x.fw)});return{l,r}}
/* KK47 §98.1 wiring: the band hangs from the ONE fixed post (kitPick.postBox). RING-BUILD-7 (MAIN LOOK: the Fold group cluster was tiny beside a 1-column board): the figure
   yields to the board THIS focus really opens — R.nPk plaques (pkCount): a person = her acts (the largest tab);
   a group = «Đứng nghe» + one «Nói với …» per member; a group-picker slot = its choices. A member who steps out re-yields to her own board (reyield, awaited); a later bigger board (talk answers) re-yields as it opens (pickOpen, grow only). Owner 22:43Z: > 7 is
   allowed (no paging) → postBox lays the extra columns leftward; the yield follows whatever box it returns. */
function plaqueNeed(m,R,n){try{if(R&&R.L&&kitPick.postBox){const B=kitPick.postBox(R.L,n||R.nPk||7);/* KK51 §98.1: ✓/✕ stand ON the lifted plaque → x0 is the board's real left edge, no extra room */return Math.round(B.W-B.x0+10)}}catch(e){}const K=window.KIT_PLAQUE||{};return ((K.w&&K.w[m])||170)+(K.post||8)+30}
function maxActs(G){return Math.max(0,...(G||[]).map(g=>g&&g.acts?g.acts.length:1))}
function personN(R,x){let n=0;try{if(R.o.acts){const A=R.o.acts(x)||[];n=A.length&&A[0].acts?maxActs(A):A.length}else n=maxActs(acts(R,x))}catch(e){}return Math.max(1,n)}
function pkCount(R,s){const M=s.__g.members;try{if(R.o.groups){const A=R.o.gacts?R.o.gacts(s.__g.gi)||[]:[];return Math.max(1,A.length&&A[0].acts?maxActs(A):A.length)}}catch(e){return 7}return M.length>1?1+M.length:personN(R,M[0])}
async function reyield(R,n,force){const s=R.slots[R.sel];if(!s||(n===R.nPk&&!force))return;const B0=plaqueNeed(kv(),R,R.nPk),B1=plaqueNeed(kv(),R,n);R.nPk=n;if(Math.abs(B0-B1)<2&&!force)return;
 const FG=focusGeo(R,s);R.fSc=FG.sc;R.fCx=FG.cx;R.fFeet=FG.feet;R.fT=`translate(${(FG.cx-s.__cx).toFixed(1)}px,${(FG.feet-s.__feet).toFixed(1)}px) scale(${FG.sc.toFixed(3)})`;await anim(s,R.fT,360)}
function focusGeo(R,s){const m=kv(),g=geo(R),K=KIT_RING,grp=s.__g.members.length>1,fwS=s.offsetWidth,edge=8,need=plaqueNeed(m,R),P=paintX(s),hh=s.__feet-s.__top;
 let sc=(g.H*K.fhF[m])/hh;if(grp)sc=Math.min(sc,g.w*K.grpW[m]/fwS);let cx=g.w*(grp?K.fx[m]+.03:K.fx[m]);const feet=g.H*.995;
 /* §104.7 K-RING-INFO: with the LEFT info pane the figure stands in the room BETWEEN the pane and the board (panel | figure | board), centred there; it shrinks only when that room is too narrow (Fold) — never under the pane (§104.5) */
 const IB=R.infoOn?infoBox(R):null,lb=IB?IB.x+IB.w+IB.gap:edge;
 const right=()=>cx+(P.r-s.__cx)*sc,left=()=>cx+(P.l-s.__cx)*sc;
 /* two fits, the bigger figure wins (Fold call, law 10 frame → layout): BESIDE = in the column between pane and board (iPad); UNDER = the figure stands under the pane's
    real bottom, in the whole room left of the board (Fold portrait: the pane is short, the figure keeps more height). Never any overlap with the pane either way. */
 if(IB){const Pw=Math.max(1,P.r-P.l),up0=grp?1.08:1,ph=R.info?R.info.offsetHeight:IB.h,pBot=IB.y+ph+IB.gap;R.infoH=ph;
  const scA=Math.max(.3,Math.min(sc,(g.w-need-lb)/Pw)),scB=Math.min(sc,(feet-pBot)/(hh*up0),(g.w-need-edge)/Pw);
  if(scB>scA){sc=scB;cx=edge+Math.max(0,(g.w-need-edge-Pw*sc)/2)+(s.__cx-P.l)*sc}else{sc=scA;cx=lb+Math.max(0,(g.w-need-lb-Pw*sc)/2)+(s.__cx-P.l)*sc}
  R.infoFit=scB>scA?"under":"beside";return{sc,cx,feet}}
 let over=right()+need-g.w;
 if(over>0){cx-=Math.min(over,Math.max(0,left()-lb));over=right()+need-g.w}
 if(over>0){sc=Math.max(.3,(g.w-need-lb)/Math.max(1,P.r-P.l));cx=lb+(s.__cx-P.l)*sc}
 /* a group member who steps out grows ×1.06 from her feet: the head line keeps that room */const up=grp?1.08:1;if(feet-hh*sc*up<4)sc=(feet-4)/(hh*up);return{sc,cx,feet}}
/* every ring picker opens through here: with TWO plaque columns the left column's ✓ / ✕ sits on its outer (left) side = toward the figure → the band moves right by that room */
function pickOpen(R,o){if(CUR!==R)return null;/* RING-ALL (keeper B-KIT-ROWS-15 fix b, law 11): a board asked for by a ring that is already closed (late focus / reyield after a tab change) never opens — it was left live over the stage (body.kpk-open hid #kshR: Fold «Chí tôn / Cung nhân» buttons covered) */try{const n=o.groups?maxActs(o.groups):(o.acts||[]).length;if(R.sel>=0&&n&&plaqueNeed(kv(),R,n)>plaqueNeed(kv(),R,R.nPk)+2)reyield(R,n)}catch(e){console.error("kitRing reyield",e)}let P=kitPick.open(o);try{const G=P&&P.G,A=o.anchor;if(G&&!G.fixed&&A&&G.cols===2&&G.side==="r"){const cw=((typeof KIT_HAND!=="undefined"&&KIT_HAND.confPx)||44)*2+6+12,fr=A.x+A.w;if(G.x0-cw<fr){P.destroy();P=kitPick.open(Object.assign({},o,{anchor:Object.assign({},A,{w:A.w+(fr-(G.x0-cw))})}))}}}catch(e){console.error("kitRing pick",e)}return P}
/* the union box of every member of the focused slot (layer px): the plaques and the bubble go to the right of the WHOLE cluster, never over a member */
function unionBox(R){const M=R.slots[R.sel].__g.members.map(y=>boxOf(R,y));const x0=Math.min(...M.map(b=>b.x)),y0=Math.min(...M.map(b=>b.y));return{x:x0,y:y0,w:Math.max(...M.map(b=>b.x+b.w))-x0,h:Math.max(...M.map(b=>b.y+b.h))-y0}}
/* §104.3 group PICKER mode (open({groups:[{name,line,people}], gacts(gi)→acts|groups, onGroupPick(gi,id)})): the focused group's plaques = the caller's choices for that group */
function groupChoose(R,s){closePk(R);const gi=s.__g.gi,M=s.__g.members;let A=[];try{A=R.o.gacts?R.o.gacts(gi)||[]:[]}catch(e){console.error(e)}
 const b=M.map(x=>boxOf(R,x)).reduce((u,q)=>u?{x:Math.min(u.x,q.x),y:Math.min(u.y,q.y),w:Math.max(u.x+u.w,q.x+q.w)-Math.min(u.x,q.x),h:Math.max(u.y+u.h,q.y+q.h)-Math.min(u.y,q.y)}:q,null);
 R.repick=()=>groupChoose(R,s);R.pk=pickOpen(R,Object.assign({host:R.L,anchor:b,side:"r",dismiss:false,noLap:true},A.length&&A[0].acts?{groups:A}:{acts:A},{onPick:id=>{const fn=R.o.onGroupPick;close(true);if(fn)try{fn(gi,id)}catch(e){console.error("kitRing gpick",e)}}}));return R.pk}
/* the painted box of one member of the focused slot, in layer px */
function boxOf(R,x){/* RING-BUILD-4: the painted box as it IS on screen (a stepping-out member's neighbours draw back ±12 % — the old maths missed that and the plaques landed on them) */
 try{const r=x.el.getBoundingClientRect(),o=x.f.ob;if(r.width>1&&r.height>1){const a=unyield(R,r.left,r.top),b=unyield(R,r.right,r.bottom),W=b.x-a.x,H=b.y-a.y;return {x:a.x+o.l*W,y:a.y+o.t*H,w:(o.r-o.l)*W,h:(o.b-o.t)*H}}}catch(e){}return boxOf0(R,x)}
/* a screen point → layer px WITHOUT the figure layer's card yield (slide / shrink while a result card shows): plaques, tags and the bubble keep the full-size room, which holds the yielded figure */
function unyield(R,px,py){const L=R.L.getBoundingClientRect();let x=px-L.left,y=py-L.top;try{const c=getComputedStyle(R.W);if(c.transform&&c.transform!=="none"){const m=new DOMMatrix(c.transform),og=c.transformOrigin.split(" ").map(parseFloat),ox=og[0]||0,oy=og[1]||0;const q=m.inverse().transformPoint(new DOMPoint(x-ox,y-oy));x=q.x+ox;y=q.y+oy}}catch(e){}return{x,y}}
function boxOf0(R,x){const s=R.slots[R.sel],sc=R.fSc,ox=R.fCx-s.__cx*sc,oy=R.fFeet-s.__feet*sc;const left=(x.left||0),top=x.el.offsetTop-(x.lift||0);
 return {x:ox+(left+x.f.ob.l*x.fw)*sc,y:oy+(top+x.f.ob.t*x.fh)*sc,w:(x.f.ob.r-x.f.ob.l)*x.fw*sc,h:(x.f.ob.b-x.f.ob.t)*x.fh*sc}}
function closePk(R){if(R.pk){try{R.pk.destroy()}catch(e){}R.pk=null}if(R.ftg){R.ftg.remove();R.ftg=null}}
function focusTag(R,x){if(R.ftg)R.ftg.remove();const b=boxOf(R,x);const t=tagEl(x.p,"kring-ftg",1);t.style.left=(b.x+b.w/2)+"px";t.style.top=(b.y+b.h+2)+"px";R.W.appendChild(t);try{kitNameTagFit(t)}catch(e){}
 /* KK84 K-RING-PLATE: the big figure's feet reach the floor → the tag rides up over the lower legs by its REAL height (measured), whole inside the layer, never over a face */{const h=t.offsetHeight||40;if(b.y+b.h+2+h+KIT_RING.tagPad>R.L.g.H)t.style.top=Math.max(b.y+b.h*.6,R.L.g.H-h-KIT_RING.tagPad)+"px"}try{if(typeof kitTagKeepIn==="function"){const sg=document.getElementById("stage");kitTagKeepIn(t,(sg&&sg.contains(R.W)?sg:R.W).getBoundingClientRect())}}catch(e){}R.ftg=t;if(!calm())t.animate([{opacity:0},{opacity:1}],{duration:220,fill:"both"})}
/* §104.7 K-RING-INFO (owner OD 29/11 ~20:05Z «thông tin … nằm ở khung bên trái»; HC-RING KIT REQUEST): kitRing.open({info:(p,i)=>Node|html}) — a focused PERSON
   (a person slot, or a group member who steps out) shows the caller's info in ONE kit panel (.dlg.kpanel.kring-info) docked LEFT: x = KIT_SIZE.edge, width KIT_SIZE.pane.w[kv],
   top under the ring's title / tabs, bottom one edge above the layer floor, the body scrolls inside (never cut). The figure stands between the pane and the board (focusGeo);
   the board stays RIGHT. Re-drawn on every personPick (after an act the numbers are the new ones). Gone on back / close / the group board. */
function infoBox(R){const m=kv(),Z=(typeof KIT_SIZE==="object"&&KIT_SIZE.pane)||{w:{kv1:200,kv2:300},maxR:.4,gap:10},e=(typeof KIT_SIZE==="object"&&KIT_SIZE.edge)||12,L=R.L.getBoundingClientRect();
 let top=e;[R.tabs,R.L.querySelector(".kring-tt")].forEach(n=>{if(!n||getComputedStyle(n).display==="none")return;const r=n.getBoundingClientRect();if(r.height>1)top=Math.max(top,r.bottom-L.top+6)});
 const w=Math.min(Z.w[m]||Z.w.kv1,Math.round(R.L.g.w*(Z.maxR||.4)));return{x:e,y:Math.round(top),w,h:Math.max(80,Math.round(R.L.g.H-top-e)),gap:Z.gap||10}}
function infoPane(R,x){if(!R.o.info||!R.infoOn){infoDrop(R);return}let c=null;try{c=R.o.info(x.p,x.i)}catch(e){console.error("kitRing info",e)}if(c==null||c===""){infoDrop(R);return}
 const B=infoBox(R);let p=R.info;const fresh=!p;if(!p){p=document.createElement("div");p.className="dlg kpanel kring-info";p.setAttribute("data-kring-info","");R.L.appendChild(p);R.info=p}
 p.style.cssText=`left:${B.x}px;top:${B.y}px;width:${B.w}px;max-height:${B.h}px`;const sc=p.querySelector(".kring-ib"),st=sc?sc.scrollTop:0;
 const b=document.createElement("div");b.className="kring-ib";if(typeof c==="string")b.innerHTML=c;else b.appendChild(c);p.replaceChildren(b);if(!fresh)b.scrollTop=st;
 p.onpointerdown=e=>e.stopPropagation();if(fresh&&!calm())p.animate([{opacity:0,transform:"translateX(-16px)"},{opacity:1,transform:"none"}],{duration:260,easing:E})}
function infoDrop(R){if(R&&R.info){R.info.remove();R.info=null}}
function ringBg(o){try{const t=o.tabs&&o.tabs.find(t=>t.on&&t.bg);const b=o.bg||(t&&t.bg);return typeof b==="function"?b():b}catch(e){return o.bg}}
function acts(R,x){let G=[];try{G=dfData(x.i)||[]}catch(e){}return G.filter(g=>g.acts&&g.acts.length).map(g=>({k:g.k,n:g.n,acts:g.acts}))}
/* the person she talks to = the game's OWN focus-view flow (jdfv: DF.p / DF.F, dfTap → dfRun → dfAfter; an event frame about this person (Q, e.g. «Trò chuyện» topics)
   plays in the same focus: its lines in the kit speech bubble, its answers as thẻ gỗ on the right). The ring is that view's FIGURE + PICKER (adapter F below);
   the old kitFocus figure view is not opened while the ring holds the person (ONE figure on the scene). On-figure mini-games: F.play → null = the plain result (game layer later, KK44). */
function personPick(R,x,G){closePk(R);R.who=x;infoPane(R,x);if(R.info&&R.infoH!=null&&Math.abs(R.info.offsetHeight-R.infoH)>2){const n=R.nPk;R.infoH=R.info.offsetHeight;reyield(R,n,true).then(()=>{if(CUR===R&&R.who===x&&R.sel>=0)focusTag(R,x)})}focusTag(R,x);
 if(R.o.acts){let A=[];try{A=R.o.acts(x)||[]}catch(e){console.error("kitRing acts",e)}const others=R.slots[R.sel].__g.members.filter(y=>y!==x).map(y=>boxOf(R,y));
  R.repick=()=>personPick(R,x);R.pk=pickOpen(R,Object.assign({host:R.L,anchor:unionBox(R),avoid:others,side:"r",dismiss:false,noLap:true},A.length&&A[0].acts?{groups:A}:{acts:A},{onPick:id=>{const fn=R.o.onPick;close(true);if(fn)try{fn(x.i,id,x.p)}catch(e){console.error("kitRing pick",e)}}}));return R.pk}
 try{if(typeof DF==="object"&&DF){if(!R.tk||DF.F!==R.F){const tk={};R.tk=tk;DF.tk=tk}DF.p=x.p;DF.i=x.i;popIdx=x.i;DF.F=R.F=adapter(R,x)}}catch(e){console.error("kitRing DF",e)}
 G=G||acts(R,x);const others=R.slots[R.sel].__g.members.filter(y=>y!==x).map(y=>boxOf(R,y));
 if(!G.length){try{kitResultCard({title:x.p.name,ok:null/* nothing was tried: KẾT QUẢ, never a THÀNH stamp (KIT §7.1; RV-206) */,rows:[{k:"note",label:"",items:["Lúc này không có việc gì để làm với người này."]}]})}catch(e){}return}
 R.repick=()=>personPick(R,x);R.pk=pickOpen(R,{host:R.L,anchor:unionBox(R),avoid:others,side:"r",noLap:true,groups:G.map(g=>({k:g.k,n:g.n,acts:g.acts})),dismiss:false,onPick:(id,a)=>runAct(R,x,id,a)});return R.pk}
function showQ(){try{if(typeof Q!=="undefined"&&Q.length&&document.getElementById("modal").hidden){if(typeof render==="function")render();if(Q.length&&document.getElementById("modal").hidden&&typeof showModal==="function")showModal()}}catch(e){console.error("kitRing frame",e)}}
async function runAct(R,x,id,a){closePk(R);R.last=a&&a.n;try{if(typeof dfTap==="function"&&DF.F===R.F)dfTap(id);else dfRun(x.i,id)}catch(e){console.error("kitRing act",e)}
 /* an event frame the act queued (Q): show it now (the place stage under the ring would have shown it on its next render) */await wait(60);showQ();
 const again=()=>{if(CUR!==R||R.sel<0||R.who!==x)return;if(R.saying||R.pk)return;if(typeof Q!=="undefined"&&Q.length&&!heldBy(R)||!document.getElementById("modal").hidden){showQ();setTimeout(again,400);return}personPick(R,x)};setTimeout(again,700)}
/* DAYQ-RING: a card the GAME posted while she stands in the focused ring waits behind it (jdayq gate (c), the ring = the ONE person view): her plaques come
   back (she acts on, or ✕ leaves the focus and the card shows) — never a big figure with no plaques until the card she cannot see is answered */
function heldBy(R){try{return typeof dqRingEl==="function"&&dqRingEl()===R.L&&document.getElementById("modal").hidden}catch(e){return false}}
/* the light speech bubble beside the big figure (kit speech look of §102.2 .ksay: soft paper, thin gold edge; no panel) */
function sayBox(R,x){let b=R.say;if(!b){b=document.createElement("div");b.className="kring-say";R.L.appendChild(b);R.say=b}const m=kv(),B=R.sel>=0?unionBox(R):boxOf(R,x),W=R.L.g.w,H=R.L.g.H;
 /* RING-BUILD-4: the bubble starts right of her painted box (never over her face / body); only a too-narrow room falls back to the old overlap */
 const wMax=Math.min(W*(m==="kv2"?.40:.46),460),l0=B.x+B.w+14,room=W-12-l0;let left,w;if(room>=Math.min(wMax,220)){left=l0;w=Math.min(wMax,room)}else{w=wMax;left=Math.min(W-12-w,B.x+B.w*.72)}
 b.style.cssText=`left:${Math.max(8,left)}px;top:${Math.round(H*(m==="kv2"?.12:.10))}px;width:${w}px`;return b}
function adapter(R,x){const F={get el(){return R.L},get figEl(){return x.el&&x.el.querySelector("img")},figRect(){const b=boxOf(R,x),r=R.L.getBoundingClientRect();return new DOMRect(r.left+b.x,r.top+b.y,b.w,b.h)},
 playing:false,play(){return null},intro(){return false},endPlay(){},hud(){},
 say(lines,o){o=o||{};closePk(R);const L=(lines||[]).filter(l=>l&&l.text);if(!L.length){o.onDone&&o.onDone();return}R.saying=1;const b=sayBox(R,x);let k=0;
  const show=()=>{const l=L[k];b.innerHTML=`${l.who?`<b class="kring-sw">${esc(l.who)}</b>`:""}<span class="kring-st"></span><i class="kring-more">${k<L.length-1?"▸":"✓"}</i>`;const st=b.querySelector(".kring-st");
   R.tl=typeof kitTypeLine==="function"?kitTypeLine(st,l.text):(st.textContent=l.text,{done:true,finish(){}});if(!calm())b.animate([{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"none"}],{duration:200,fill:"both"})};
  const next=e=>{if(e){e.stopPropagation();e.preventDefault()}if(R.tl&&!R.tl.done){R.tl.finish();return}k++;if(k<L.length){show();return}R.L.removeEventListener("pointerup",next,true);R.saying=0;b.remove();R.say=null;o.onDone&&o.onDone()};
  R.L.addEventListener("pointerup",next,true);show()},
 choices(list,cb){closePk(R);R.repick=()=>F.choices(list,cb);R.pk=pickOpen(R,{host:R.L,anchor:unionBox(R),side:"r",noLap:true,acts:(list||[]).map(a=>({id:a.id,n:a.n,pic:a.pic||"",word:a.word||"",ton:a.ton||"",off:!!a.off,why:a.why||"",src:a.src,line:a.line,duoc:a.duoc,mat:a.mat,proof:a.proof,tag:a.tag||"",info:a.info})),dismiss:false,onPick:id=>{closePk(R);cb&&cb(id);setTimeout(()=>{showQ()},60)}})},
 setGroups(G){if(CUR!==R||R.sel<0||R.who!==x||R.saying)return;if(typeof Q!=="undefined"&&Q.length&&!heldBy(R))return;personPick(R,x,(G||[]).filter(g=>g.acts&&g.acts.length))},
 react(o){try{const ln=o&&o.line;if(!ln)return;const b=sayBox(R,x);b.innerHTML=`<span class="kring-st">${esc(ln)}</span>`;if(!calm())b.animate([{opacity:0},{opacity:1,offset:.1},{opacity:1,offset:.85},{opacity:0}],{duration:2600,fill:"both"}).onfinish=()=>{if(R.say===b&&!R.saying){b.remove();R.say=null}}}catch(e){}},
 open(){},close(){if(CUR===R&&R.sel>=0)back(R)},destroy(){closePk(R)}};return F}
function dfLeave(R){try{if(typeof DF==="object"&&DF&&R.F&&DF.F===R.F){const tk=R.tk;R.F=null;R.tk=null;if(typeof dfClosed==="function")dfClosed(tk)}}catch(e){}if(R.say){R.say.remove();R.say=null}R.saying=0}
/* group focus: «Đứng nghe» + «Nói với …» per member */
function groupPick(R){closePk(R);dfLeave(R);R.who=null;infoDrop(R);const s=R.slots[R.sel],M=s.__g.members;if(R.nPk!==1+M.length){reyield(R,1+M.length).then(()=>{if(CUR===R&&R.sel>=0&&!R.who)groupPick(R)});return}const face=p=>{try{const f=kitFace(p.ref||p);return f&&f.src||""}catch(e){return""}};
 const nm=p=>{const q=p.ref||p;try{return typeof kitIsKnown==="function"&&!kitIsKnown(q)&&typeof kitUnkName==="function"?kitUnkName(q):(q.name||p.name)}catch(e){return p.name}};
 const list=[{id:"listen",n:"Đứng nghe",pic:typeof kitActArt==="function"&&(kitActArt("Nghe ngóng")||{}).src||"",word:"",ton:""},...M.map((x,k)=>({id:"m"+k,n:"Nói với "+nm(x.p),pic:face(x.p),word:"",ton:""}))];
 const a=M.map(x=>boxOf(R,x));const all={x:Math.min(...a.map(b=>b.x)),y:Math.min(...a.map(b=>b.y)),w:0,h:0};all.w=Math.max(...a.map(b=>b.x+b.w))-all.x;all.h=Math.max(...a.map(b=>b.y+b.h))-all.y;
 R.repick=()=>groupPick(R);R.pk=pickOpen(R,{host:R.L,anchor:all,side:"r",noLap:true,acts:list,dismiss:false,onPick:id=>{if(id==="listen")return listen(R);stepOut(R,M[+id.slice(1)])}});return R.pk}
function listen(R){const s=R.slots[R.sel],M=s.__g.members;const nm=p=>{const q=p.ref||p;try{return typeof kitIsKnown==="function"&&!kitIsKnown(q)&&typeof kitUnkName==="function"?kitUnkName(q):(q.name||p.name)}catch(e){return p.name}};
 try{kitResultCard({title:s.__g.line,ok:true,rows:[{k:"note",label:"Nghe được",items:M.slice(0,3).map(x=>`${esc(nm(x.p))}: ${esc(x.why||"đứng cùng nhóm")}`).concat(M.length>3?[`và ${M.length-3} người nữa đứng nghe cùng`]:[])}]})}catch(e){console.error(e)}/* a fresh picker (the chosen plaque goes back to the rail) */setTimeout(()=>{if(CUR===R&&R.sel>=0&&!R.who)groupPick(R)},250)}
/* a member STEPS OUT of the group toward her: she comes forward, the others dim and draw back */
async function stepOut(R,x){if(R.busy)return;R.busy=1;try{closePk(R);const s=R.slots[R.sel],M=s.__g.members;
 const ps=[];M.forEach(y=>{if(y===x)return;const t=(y.lift?`translateY(${-y.lift}px) `:"")+`translateX(${(y.cx<x.cx?-1:1)*y.fw*.12}px) scale(.94)`;ps.push(anim(y.el,t,420));if(!calm())y.dim.animate([{opacity:0},{opacity:1}],{duration:420,fill:"forwards"}).onfinish=()=>{y.dim.style.opacity="1"};else y.dim.style.opacity="1"});
 x.el.style.zIndex="9";ps.push(anim(x.el,`scale(1.06)`,460));/* the plaques are placed on the cluster as it ENDS (every member's move done) */await Promise.all(ps);/* §104.7: the member who steps out gets the LEFT info pane → the cluster re-yields into the room between pane and board */const io=!!R.o.info&&!R.o.groups;R.infoOn=io;if(io)infoPane(R,x);await reyield(R,personN(R,x),io);
 /* boxOf reads the member box unscaled: correct for the step-out scale */personPickScaled(R,x,1.06);R.repick=()=>personPickScaled(R,x,1.06)}finally{R.busy=0}}
function personPickScaled(R,x,k){const fw=x.fw,fh=x.fh,l=x.left,lf=x.lift||0;x.left=l-(fw*(k-1))/2;x.lift=lf+fh*(k-1);x.fw=fw*k;x.fh=fh*k;try{personPick(R,x)}finally{x.left=l;x.fw=fw;x.fh=fh;x.lift=lf}}
/* RING-BUILD-4 WATCH (one 250 ms check while the ring is open):
   (a) LAYER REFIT — the kit scene layer is sized once at open from kscnGeo() (HUD bottom → bottom bar top); when the bottom bar grows (a 3-line «Sang buổi» label after an act)
       or the HUD / window changes, the layer took the old height and covered the bottom buttons (owner 20:30Z «Vòng người che nút chọn ở dưới»). Same kit geometry, re-applied;
       ring / focus / plaques / bubble follow. (KIT REQUEST to KK45: kitScene.refit for every scene — the ring does it for its own layer until then.)
   (b) RESULT CARD — while the kit result card (#rtoast.on) is over a figure, the figures SLIDE aside (smallest shift clear of the card and of every tap target), else SHRINK
       (scaled from their head line until the feet clear the card top); back to full size when the card goes. Never over the card, never over a button. */
function geoSig(){try{const g=kscnGeo();return [g.t,g.H,g.L,g.R,g.w].join(",")}catch(e){return ""}}
function cardBox(){const t=document.getElementById("rtoast");if(!t||!t.classList.contains("on"))return null;try{const c=getComputedStyle(t);if(c.display==="none"||c.visibility==="hidden"||+c.opacity<.05)return null}catch(e){return null}const r=t.getBoundingClientRect();return r.width>4&&r.height>4?r:null}
function watch(R){if(CUR!==R){clearInterval(R.watch);return}try{yieldOv(R);if(R.dirty)relay(R);const gs=geoSig();if(gs&&gs!==R.gsig){const first=R.gsig==null;R.gsig=gs;if(!first)refit(R)}
 const c=cardBox(),cs=c?[c.left,c.top,c.width,c.height].map(Math.round).join(","):"";if((cs!==R.csig||(cs&&++R.ct%4===0))&&!R.busy&&!raf){R.csig=cs;yieldCard(R)}}catch(e){console.error("kitRing watch",e)}}
function refit(R){if(CUR!==R||typeof kscnGeo!=="function")return;const g=kscnGeo(),L=R.L;L.style.left=g.L+"px";L.style.right=g.R+"px";L.style.top=g.t+"px";L.style.height=g.H+"px";L.g=g;
 if(R.sel<0){place(R)}else{const s=R.slots[R.sel];s.getAnimations().forEach(a=>{if(a.effect&&a.effect.getKeyframes().some(k=>k.transform))a.cancel()});const FG=focusGeo(R,s);R.fSc=FG.sc;R.fCx=FG.cx;R.fFeet=FG.feet;
  R.fT=`translate(${(FG.cx-s.__cx).toFixed(1)}px,${(FG.feet-s.__feet).toFixed(1)}px) scale(${FG.sc.toFixed(3)})`;s.style.transform=R.fT;
  if(R.pk&&R.repick)R.repick();else if(R.ftg&&R.who)focusTag(R,R.who);if(R.say&&R.who)sayBox(R,R.who)}
 arrows(R);R.csig=null}
function yieldCard(R){if(CUR!==R||!R.W)return;const W=R.W;W.getAnimations().forEach(a=>a.cancel());const prev=W.style.transform,po=W.style.transformOrigin;W.style.transform="";W.style.transformOrigin="";let to="",org="";
 try{const c=cardBox();if(c){const L=R.L.getBoundingClientRect();const vis=e=>{for(let n=e;n&&n!==R.L;n=n.parentElement){const k=getComputedStyle(n);if(k.visibility==="hidden"||k.display==="none"||+k.opacity<.05)return false}return true};
  const F=[];R.slots.forEach(s=>{if(!vis(s))return;s.__g.members.forEach(x=>{if(!vis(x.el))return;const r=x.el.getBoundingClientRect(),o=x.f.ob;F.push({x:r.left+o.l*r.width,y:r.top+o.t*r.height,w:(o.r-o.l)*r.width,h:(o.b-o.t)*r.height})})});
  const hit=(a,b)=>Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)>.5&&Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y)>.5;const C={x:c.left-6,y:c.top-6,w:c.width+12,h:c.height+12};
  if(F.length&&F.some(f=>hit(f,C))){const T=[C];R.L.querySelectorAll(".kring-x button,.kring-ar,.kring-tabs .pct,.kpk .kpk-b,.kpk .kpk-tabs .pct,.kring-say,.kring-info").forEach(e=>{if(!vis(e))return;const r=e.getBoundingClientRect();if(r.width>4)T.push({x:r.left,y:r.top,w:r.width,h:r.height})});
   const ux0=Math.min(...F.map(f=>f.x)),ux1=Math.max(...F.map(f=>f.x+f.w)),uy0=Math.min(...F.map(f=>f.y)),uy1=Math.max(...F.map(f=>f.y+f.h));
   const ok=G=>G.every(f=>f.x>=L.left+2&&f.x+f.w<=L.right-2&&T.every(t=>!hit(f,t)));
   const sh=[C.x+C.w-ux0,-(ux1-C.x)].filter(d=>R.sel<0||d<0).sort((a,b)=>Math.abs(a)-Math.abs(b)).find(d=>ok(F.map(f=>Object.assign({},f,{x:f.x+d}))));
   if(sh!=null)to=`translateX(${sh.toFixed(1)}px)`;
   else{const k=Math.max(.4,Math.min(1,(C.y-2-uy0)/Math.max(1,uy1-uy0))),ox=(ux0+ux1)/2;to=`scale(${k.toFixed(3)})`;org=`${(ox-L.left).toFixed(1)}px ${(uy0-L.top).toFixed(1)}px`}}}}catch(e){console.error("kitRing card",e)}
 W.style.transformOrigin=org||po||"";W.style.transform=to;if(to!==prev&&!calm())W.animate([{transform:prev||"none",transformOrigin:po||org||"50% 0"},{transform:to||"none",transformOrigin:org||po||"50% 0"}],{duration:260,easing:E});if(!to)W.style.transformOrigin=""}
/* back to the ring */
async function back(R,quick){closePk(R);dfLeave(R);infoDrop(R);R.infoOn=false;const i=R.sel;if(i<0)return;R.busy=1;try{const s=R.slots[i];R.sel=-1;
 R.repick=null;s.__g.members.forEach(y=>{y.el.getAnimations().forEach(a=>a.cancel());y.dim.getAnimations().forEach(a=>a.cancel());y.el.style.transform=y.lift?`translateY(${-y.lift}px)`:"";y.el.style.zIndex=""});
 R.slots.forEach(o=>o.getAnimations().forEach(a=>a.cancel()));[R.arL,R.arR,R.tabs].forEach(b=>b.getAnimations().forEach(a=>a.cancel()));
 const from=s.style.transform;place(R);const to=s.style.transform;if(!quick&&!calm()){s.animate([{transform:from},{transform:to}],{duration:420,easing:E});R.slots.forEach((o,k)=>{if(k!==i)o.animate([{opacity:0},{opacity:1}],{duration:320,delay:120,fill:"backwards"})})}yieldCard(R)}finally{R.busy=0}}
function close(now){const R=CUR;if(!R)return;CUR=null;clearInterval(R.watch);if(R.mo)try{R.mo.disconnect()}catch(e){}infoDrop(R);document.body.classList.remove("kring-on");cancelAnimationFrame(raf);closePk(R);dfLeave(R);try{if(kitScene.cur&&kitScene.cur.L===R.L)kitScene.close(!!now);else R.L.remove()}catch(e){try{R.L.remove()}catch(_){}}}
const kitRing=window.kitRing={open,close,groupsOf,get cur(){return CUR},
 /* §104.7c swap the scene picture in place (C's painted backdrop arrives, a season / time change) */setBg:u=>{try{const b=CUR&&CUR.L.querySelector(".kscn-bg");if(b&&u)b.style.backgroundImage=`url('${String(u).replace(/'/g,"%27")}')`}catch(e){}},infoBox:()=>CUR&&CUR.info?CUR.info.getBoundingClientRect():null,
 turnBy:d=>CUR&&turnBy(CUR,d),turnTo:i=>CUR&&turnTo(CUR,i),focus:()=>CUR&&focus(CUR),back:()=>CUR&&back(CUR),setMode:m=>CUR&&setMode(CUR,m),pick:i=>{const P=CUR&&CUR.pk;return P},
 front:()=>CUR?front(CUR):-1};
/* ---------- wiring (prototype): a crowded place visit opens the ring over the place stage ---------- */
function wants(){try{if(!KIT_RING.wire||window.__bot||window.__kringOff||!S||S.dead||(typeof Q!=="undefined"&&Q.length))return false;if(window.NHV&&NHV.owns&&NHV.owns())return false;/* the garden area scene shows its own people (jnhv) */const V=S.visit;if(!V||(V.k==="home"&&!homeGuests(V).length))return false;/* her room: only when a GUEST of rank is there (MAIN 220, 01/12 ~23:50Z) */
 return V.people.filter(ringable).length>=Math.max(1,KB().minRing|0)&&!!ringPlan(V.people)&&(typeof tab==="undefined"||tab==="act")}catch(e){return false}}
kitRing.wants=wants;kitRing.plan=ringPlan;
/* the person held by the ring IS on the scene: the game's encounter flow (jdfv showModal) plays her event frames in the ring focus even when her stage token is folded («+N») under the ring */
if(typeof dfHasFig==="function"){const h0=dfHasFig;dfHasFig=window.dfHasFig=function(i){try{if(CUR&&CUR.sel>=0&&CUR.who&&CUR.who.i===i&&CUR.F&&DF.F===CUR.F)return true}catch(e){}return h0.apply(this,arguments)}}
/* ONE arrival rule (RING-ALL): a NEW visit (S.visit object) opens the ring once, when its arrival frames (Q / #modal) are done; ✕ keeps the place stage for that visit (no re-open).
   Fed by goTo (the walk) and by every stage render (entries that do not walk: lãnh cung coldVisit, a summons, the servant life srvVisitOf, a co-op rejoin). */
let AUTO=null;
/* HER ROOM WITH A GUEST (MAIN 220 answer 01/12 ~23:50Z on the B-RING-1 law-16 question «her room with a guest → ring»): the people of rank in her room who are not
   her household (her children stand there every day) = guests; a guest arriving (or her coming home to one) opens the ring once per guest set; her own room stage stays under it */
const GUEST_K=["rival","hh","emp","th","man","lc","fallen"];/* who comes as a GUEST: consorts, the Hoàng hậu, the Emperor, the Thái hậu, a man; her household (children, her servants, the teaching mama / officials who serve her room) is not */
function homeGuests(V){try{return (V&&V.people||[]).filter(p=>ringable(p)&&(GUEST_K.includes(p.kind)||(p.ref&&typeof rivals!=="undefined"&&rivals.includes(p.ref))))}catch(e){return[]}}
function arriveKey(V){if(V.k!=="home")return V;const g=homeGuests(V);if(!g.length)return null;return "home:"+g.map(p=>p.ref&&p.ref.id!=null?p.ref.id:p.name).sort().join(",")}
let AUTOK=null;
function arrive(){try{const V=S&&S.visit;if(!V||kitRing.cur)return;const key=arriveKey(V);if(key==null||(AUTO===V&&AUTOK===key))return;AUTO=V;AUTOK=key;let n=0;const tick=()=>{if(S.visit!==V||kitRing.cur||++n>240)return;/* a walk encounter / place event (Q) first: the ring opens when its frame is done */if(wants()&&document.getElementById("modal").hidden)open({mode:KIT_RING.mode0||"person",arrive:1}).then(R=>{/* she left Hành sự while the ring was building (a tab tap): the arrival ring never stands over another tab */try{if(R&&CUR===R&&typeof tab!=="undefined"&&tab!=="act")close(true)}catch(e){}});else setTimeout(tick,250)};setTimeout(tick,60)}catch(e){console.error("kitRing wire",e)}}
kitRing.arrive=arrive;
if(typeof goTo==="function"){const g0=goTo;goTo=window.goTo=function(k){const r=g0.apply(this,arguments);try{arrive()}catch(e){console.error("kitRing wire",e)}return r}}
/* the place ring (arrival / stage tap) belongs to Hành sự: any render on another tab closes it (it never stands over Hậu cung, Dư đồ …), and the arrival rule may open it
   again when she comes back to Hành sự (AUTO cleared) */
if(typeof render==="function"){const r0=render;render=window.render=function(){const r=r0.apply(this,arguments);try{if(CUR&&CUR.o&&CUR.o.arrive&&typeof tab!=="undefined"&&tab!=="act"){close(true);AUTO=null;AUTOK=null}}catch(e){}return r}}
if(typeof renderStage==="function"){const rs0=renderStage;renderStage=window.renderStage=function(){const r=rs0.apply(this,arguments);try{if(KIT_RING.wire&&!window.__bot&&!window.__kringOff&&!window.__kringArriveOff&&S&&S.visit&&(S.visit!==AUTO||(S.visit.k==="home"&&arriveKey(S.visit)!==AUTOK)))setTimeout(arrive,0)}catch(e){}return r}}

/* ---------- §104.2 wiring A: EVERY person-picker frame (a #modal option list where every card is a person: plant a servant, probe, evidence, item target, gift receiver,
   offer, spy, hire, close maid, scold, runner …) → vòng người. The frame stays the game's own (its buttons run the pick); the ring is its face: front-tap → big figure LEFT,
   «Chọn» drops RIGHT (a locked card = its kit «why»); the frame's own tabs ride on the ring; ✕ = the frame's own back. ---------- */
if(typeof kitOptAvatar==="function"){const oa=kitOptAvatar;kitOptAvatar=window.kitOptAvatar=function(b,f,who){try{if(b&&who&&typeof who==="object")b.__kwho=who}catch(e){}return oa.apply(this,arguments)}}
function txt(el){return el?String(el.textContent||"").replace(/\s+/g," ").trim():""}
function modalPeople(){const M=document.getElementById("modal");if(!M||M.hidden)return null;const g=M.querySelector(".opts");if(!g||g.closest(".pc,.kpdlg"))return null;
 const k=[...g.children].filter(b=>b.tagName==="BUTTON"&&b.getClientRects().length);const fc=b=>b.matches("button.ka.kopt")&&!b.classList.contains("kcard")&&(/^face/.test(b.dataset.kopic||"")||!!b.querySelector(".kopface"));
 /* one plain card beside the people (a «back» card, or a free «thôi» card) = the ring's ✕ */const aside=k.filter(b=>!fc(b));if(aside.length>1)return null;const nb=k.filter(fc);if(nb.length<2)return null;const out=[];
 for(const b of nb){
  let who=b.__kwho||null;if(!who)try{const kan=b.querySelector(".kan"),pp=kitOptPic(typeof kpActName==="function"&&kan?kpActName(kan):txt(kan),b);who=pp&&pp.who}catch(e){}
  if(!who||typeof who!=="object")return null;out.push({b,who})}
 return {M,g,list:out,back:aside[0]||null}}
/* WHISPER-TGT (law 9 / 11, every person-picker frame): a NIGHT frame (cls «night»: the pillow talk) keeps its own night picture
   (kitEvBanner, the same picture the frame shows) — the bedchamber, not the place by day, and «Chọn» carries the card's own odds word (the first ladder word KIT_ODDS in its line; none = no chip) */
function ringNightBg(M){try{const m=typeof Q!=="undefined"&&Q[0];if(m&&m.cls==="night"&&typeof kitEvBanner==="function"){const e=kitEvBanner(m);if(e&&e.src)return e.src}}catch(e){}return undefined}
/* the «Chọn» plaque picture (law 11, every person-picker ring; before: the empty .kfoc-ph square): the frame's own act picture (Q item `rpic`, e.g.
   night2 whisper → act-thi-tham-noi-xau-h) → the frame's event picture when it is on the CDN → that person's own portrait. Never empty. */
function ringPic(who){try{const m=typeof Q!=="undefined"&&Q[0]||{};if(m.rpic)return m.rpic;
  if(typeof kitEvBanner==="function"){const e=kitEvBanner(m);if(e&&e.src&&(typeof kitOptOnCdn!=="function"||kitOptOnCdn(e.src)))return e.src}
  const f=who&&(typeof pv==="function"&&who.name&&!("fond" in who)?pv(who):typeof kitFace==="function"?kitFace(who):null);return f&&f.src||""}catch(e){return""}}
/* KIT §98.1 ACT CARD (KK93 review/kit-act-card): the plaque's ROW SOURCE = its card button (src) + the raw option line it was built from (line) */
function ringLine(b){try{const m=typeof Q!=="undefined"&&Q[0];const o=m&&m.opts&&b&&b.dataset&&b.dataset.m!=null?m.opts[+b.dataset.m]:null;return o&&typeof o.x==="string"?o.x:""}catch(e){return""}}
function ringWord(b,sub){try{if(typeof KIT_ODDS==="undefined")return"";const s=txt(b.querySelector(".kodm"))+" "+(sub||"");let at=-1,w="";for(const k of KIT_ODDS){const i=s.indexOf(k);if(i>=0&&(at<0||i<at||(i===at&&k.length>w.length))){at=i;w=k}}return w}catch(e){return""}}
function modalRing(){try{if(!KIT_RING.wire||window.__bot||window.__kringOff||(CUR&&CUR.o.modal))return;const P=modalPeople();if(!P||!kitWheelFits(P.list.length))return;/* WHEEL CAP: more people → the frame's own face-card list */const M=P.M;
 const m=typeof Q!=="undefined"&&Q[0]||{};const title=txt(M.querySelector(".kptitle,h2,h3"))||String(m.title||"").replace(/<[^>]*>/g,"");
 const lead=txt(M.querySelector(".mtx,.mbody>p,p"));const tabs=[...M.querySelectorAll(".pctabs .pct")].map(t=>({label:txt(t),on:t.classList.contains("on"),fn:()=>{M.classList.remove("kring-held");t.click();setTimeout(modalRing,150)}}));
 M.classList.add("kring-held");
 open({people:P.list.map(x=>({ref:x.who,name:x.who.name,kind:"pick"})),title,sub:lead.length>90?lead.slice(0,88)+"…":lead,tabs,modal:1,bg:ringNightBg(M),
  acts:x=>{const b=P.list[x.i].b;const sub=txt(b.querySelector(".kad,.kas,.kasub,small"));return [{id:"go",n:"Chọn",word:ringWord(b,sub),pic:ringPic(P.list[x.i].who),src:b,line:ringLine(b),ton:"",off:!!b.disabled,why:b.disabled?(b.title||sub):"",info:sub}]},
  onPick:i=>{M.classList.remove("kring-held");P.list[i].b.click()},
  onClose:()=>{M.classList.remove("kring-held");const x=P.back||M.querySelector(".kit-x,.mx");if(x)x.click()}}).then(R=>{if(!R)M.classList.remove("kring-held")})}catch(e){console.error("kitRing modal",e);try{document.getElementById("modal").classList.remove("kring-held")}catch(_){}}}
/* the frame is watched, not wrapped (showModal is re-wrapped at run time by later layers): any change of #modal → one check on the next frames */
{let tq=0;const chk=()=>{tq=0;try{const M=document.getElementById("modal");if(CUR&&CUR.o.modal&&(!M||M.hidden||!M.classList.contains("kring-held")))close(true);if(M&&!M.hidden&&!M.classList.contains("kring-held"))modalRing()}catch(e){}};
 const watch=()=>{const M=document.getElementById("modal");if(!M)return setTimeout(watch,500);new MutationObserver(()=>{if(!tq)tq=requestAnimationFrame(()=>requestAnimationFrame(chk))}).observe(M,{attributes:true,attributeFilter:["hidden"],childList:true,subtree:true})};watch()}
kitRing.modalPeople=modalPeople;kitRing.ringable=ringable;
/* ---------- §104.2 wiring B REMOVED (KK85, owner 29/11 ~17:50Z on Hậu cung › Phi tần «‹ tên · i/n ›»: «cái danh sách hồi xưa đâu, danh sách hồi xưa xem còn dễ hơn á»):
   every face strip pager() is the old kit LIST again (j15 .pstrip: all faces in one row, tap a face = her card); no strip → ring button. Rings stay for pickers / stage / groups. ---------- */
/* ---------- §104.2 wiring C: the place stage — a tapped stage figure / rail person opens the ring at that person (any count; the old token pop-up card does not open) ---------- */
function stageRing(idx){try{const P=typeof curPeople==="function"?curPeople():[];const p=P[idx];if(!p||!ringable(p))return false;const pl=ringPlan(P);if(!pl||P.filter(ringable).length<(KB().minWheel||0))return false;/* WHEEL CAP: too many people and groups → the old figure view; RING-ALL: BAL.kring.minWheel = 1 → a tap on ANY person of rank rings (owner OD 01/12 ~20:55Z) */
 open({mode:pl,people:P,at:idx,arrive:1}).then(R=>{if(R&&R.list.length&&pl==="person")setTimeout(()=>{if(CUR===R&&R.sel<0&&front(R)===R.list.findIndex(x=>x.i===idx))focus(R)},700)});return true}catch(e){return false}}
kitRing.stageRing=stageRing;
/* the stage figure tap enters jdfv's focus view (dfOpen): with the ring wired, the ring holds her instead (ONE figure view) */
if(typeof dfOpen==="function"){const do0=dfOpen;dfOpen=window.dfOpen=function(i){try{if(KIT_RING.wire&&!window.__bot&&!window.__kringOff&&!CUR&&S&&S.visit&&typeof i==="number"&&stageRing(i))return}catch(e){}return do0.apply(this,arguments)}}
/* ---------- §104.2 wiring D: Việc nhờ strips (q72 «Đang làm / Đã qua») — the requester as a person object (a record with no living person = a face stand-in: silhouette figure) ---------- */
window.q72Pp=function(a){try{if(!a)return{name:"?"};if(a.o&&typeof a.o==="object")return a.o;if(a.o==="th"||a.k==="th")return{kind:"th"};if(a.k==="emp")return S.emp;
 const v=(rivals||[]).find(x=>x.name===a.n);if(v)return v;return{name:a.n||a.pn||"?",f:a.f}}catch(e){return{name:"?"}}};
/* ---------- §104.2 wirings E · F · G REMOVED (KK85-2, MAIN 202 applying KK85 wider recs on the owner 29/11 ~17:50Z words «cái danh sách hồi xưa đâu, danh sách hồi xưa xem còn dễ hơn á»):
   the Ân oán person slot (relPopOpen dialog + its face strip), the stage group buttons «Chí tôn / Cung nhân» (#kgfdrop list, #kshR court rows) and the Phe phái face-button
   lists («Lập phe cùng … / Mời … / Gạch tên … / Hợp mưu …», the faction rows «Xin vào phe · Ly gián») are their own kit LISTS again — no «… · N ›» ring opener hides them. ---------- */
/* KIT §104.2e PLAQUE PICTURE (KK63, queue (3), MAIN 181 22:40Z: img/ACTS.json on the CDN): a ring plaque shows its OWN act picture (kitActArt → img/act-<key>.webp:
   «Lập phe» act-ket-minh-h · «Mời vào phe» act-nhan-loi-vao-phe-h · «Gạch tên» act-gach-ten-h · «Hợp mưu» act-hop-muu · «Xem» act-xem-nguoi-h); only a real act picture —
   a category fallback (act-cat-*) or no key keeps the §59 pending box. */
function ringActPic(n){try{const a=typeof kitActArt==="function"&&kitActArt(n);return a&&a.src&&!/\/act-cat-/.test(a.src)?a.src:""}catch(e){return""}}
kitRing.actPic=ringActPic;
}catch(e){console.error("jkring",e)}})();
