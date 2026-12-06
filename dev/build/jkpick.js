/* ================= jkpick: kitPick = the PERSON-INTERACTION PICKER (KIT §98; request «kitPick» + «wood skin» of RING-DESIGN-3; owner OD 24/11 ~15:30Z / ~15:40Z)
   «Thẻ treo» (KK53: the plaque face is a SILK CARD «thẻ lụa», the post / rail / cord stay wood): when she picks one person on a people stage, the acts she can do with that person hang as small PLAQUES on a signpost BESIDE the person
   (her free side), LOW (from about her waist down to her feet) — never over a face, never from the screen's top edge, never a frame / card / veil.
   Plaques drop from the rail and sway to rest (idle sway stays gentle); tap = the plaque lifts + its line shows (odds word, cost) + ONE «Chọn» button under it (owner 27/11 ~01:35Z); another plaque = switch, elsewhere = back.
   A plaque = the kit act button (kitFocus.btn = .kfoc-b: picture + name + «word · Tốn …»); the SILK-CARD SKIN is the kit look of that button inside .kpk (CSS tokens --kpk-*; --kpk-img is the unused painted-wood slot). ONE plaque size per mode (kv1/kv2), the same on every place.
   kitDim: ONE dim for the people who are NOT chosen: brightness + saturation on the FIGURE, OPAQUE (never opacity / see-through); the background is never touched.
     Static filter on a copy of the figure that cross-fades in (compositor opacity, no animated filter); numbers = BAL.kdim {b,s,ms}.
   API:  const P=kitPick.open({host,anchor:{x,y,w,h},side:"auto"|"l"|"r",groups:[{k,n,acts:[{id,n,pic,word,ton,off,why,info}]}] | acts:[…],group,onPick(id,act,P),onOff(act,P) (told after kitPick showed the reason, §98.1d),onClose(),dismiss:true});
         P.lift(id) · P.setGroup(k) · P.close() (animated) · P.destroy() · kitPick.rect(figEl,host) → anchor {x,y,w,h} in host px · kitPick.current() · kitPick.close()
         Event: the plaque button gets «kpkpick» (bubbles) on «Chọn» (or a 2nd keyboard/robot click), data-id = act id.   kitDim.on(figs,{keep}) · kitDim.off() · kitDim.state().
   PURE DISPLAY: no game logic, no numbers of its own.   Test: dev/test/kit-pick.js (Fold 755x1000 + iPad 1180x820). */
(function(){try{
const KIT_PLAQUE=window.KIT_PLAQUE=window.KIT_PLAQUE||{
 dropMs:700,stagger:80,swayS:[3.4,4.6],swayDeg:1.3,liftMs:200,liftDy:-8,liftScale:1.05,liftGap:3,closeMs:170,
 w:{kv1:152,kv2:200},h:{kv1:84,kv2:80},faceW:{kv1:250,kv2:300}/* §98.20b the lifted face plaque width (odds · Tốn · Được · Mất rows) */,pic:{kv1:34,kv2:40},fs:{kv1:.66,kv2:.74}/* act-card3 (law 10, RV-208 nit «iPad plaque line .66rem»): ONE text size of the plaque rows + fact line per mode (rem), the plaque tier's own; set as --kpfs */,cord:{rail:18,gap:10,gapS:6},hS:72,gx:8,max:10,two:5,three:8,postIn:{kv1:10,kv2:16},postTop:{kv1:176,kv2:120},railAt:.40,railMin:.18,railLap:.34,slimW:140,minW:128,post:8,tabH:34,railPad:52,rows0:1,pen2:1500,penS:4000,setW:{kv1:140,kv2:140},setMin:80,obst:'#kshR,#kshL,.kshR,.kshL,.krail,.krailb,#kpname,.kchip,.tok .tag,.kscn-tag,#tomap',
 motion:null /* test hook: true = ignore reduced motion */};
const kv=()=>document.documentElement.classList.contains("kv2")?"kv2":"kv1";
const still=()=>{if(KIT_PLAQUE.motion===true)return false;try{return matchMedia("(prefers-reduced-motion: reduce)").matches||(typeof OPT!=="undefined"&&OPT.fxon===false)||document.documentElement.classList.contains("kf-still")}catch(e){}return false};
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const DIM=()=>BAL.kdim;/* law 4: the numbers live in BAL.kdim only */
let CUR=null;
/* §98.1g BOARD BACK (KK83, flight PLAYSTOP 29/11 ~01:25Z, Foreman B b-ps-lifeend Report 3: the tú nữ «Đông sở» stage card lost its thẻ gỗ — kitPick keeps ONE board,
   another kitPick.open destroyed it, nothing hung it again → «Sang buổi» grey, ☰ refused, stuck until reload). A board whose owner still needs it gives
   o.back = () => bool (re-hang my board if I still stand; true = re-hung). When a board is pushed out by another open(), it waits here; when the board on
   screen is gone (CUR null), the waiting owners are asked again, newest first, until one re-hangs. Whole family: stage talk / place card (jkstage), place card +
   entry-line plaques (jkpcard), person focus view (jfocus). */
const BACK=[];
function backKeep(E){if(E&&E.o&&typeof E.o.back==="function"){const i=BACK.indexOf(E);if(i>=0)BACK.splice(i,1);BACK.push(E);if(BACK.length>6)BACK.shift()}}
function backAsk(){setTimeout(()=>{if(CUR)return;while(BACK.length){const P=BACK.pop();try{if(P.o.back&&P.o.back())return}catch(e){console.error("kitPick back",e)}}},0)}
/* §98.1h SET ROWS (N11b, MAIN 211 order 30/11 ~03:17Z (2) + START_CORE law 2 ONE FLAT SET): a flat set of 2–3 tier buttons (Nhẹ · Vừa · Nặng) hangs as ONE ROW of the board, nhẹ → vừa → nặng.
   A set = act.set (same key, explicit) or, without a key, a run of plaques whose kit tier titles «<việc> · nhẹ|vừa|nặng» (KIT §7.1 / §123 title form) rise in tier order. A lone tier button is a plain plaque.
   sets(acts) → [{set:1|0,acts:[…]}] in the caller's order; layout(blocks,cols) → {cols,rows,slot:[{c,r}]}: every set starts a new row, plain plaques fill rows after. */
const TIERW=/\s·\s(nhẹ|vừa|nặng)$/,TORD={"nhẹ":0,"vừa":1,"nặng":2};
function tierOf(a){if(!a)return null;if(a.tier&&TORD[a.tier]!=null)return a.tier;const m=typeof a.n==="string"&&a.n.trim().match(TIERW);return m?m[1]:null}
function sets(acts){const out=[];let cur=null,last=-1;(acts||[]).forEach(a=>{const t=tierOf(a),k=a&&a.set!=null&&a.set!==""?String(a.set):null;
  if(t==null&&k==null){cur=null;out.push({set:0,acts:[a]});return}const o=t==null?last+1:TORD[t];
  if(!(cur&&cur.acts.length<3&&(k!=null?k===cur.k:cur.k==null&&o>last))){cur={set:1,k,acts:[]};out.push(cur)}cur.acts.push(a);last=o});
 out.forEach(b=>{if(b.set&&b.acts.length<2)b.set=0});return out}
function layout(bl,cols){const S=bl.filter(b=>b.set);if(!S.length)return null;cols=Math.min(3,Math.max(cols,...S.map(b=>b.acts.length)));const slot=[];let r=0,c=0;
 bl.forEach(b=>{if(b.set||(c&&c>=cols)){if(c){r++;c=0}}b.acts.forEach(()=>{if(c>=cols){r++;c=0}slot.push({c,r});c++});if(b.set){r++;c=0}});return {cols,rows:r+(c?1:0),slot}}
function btn(a,i){return typeof kitFocus!=="undefined"&&kitFocus.btn?kitFocus.btn(a,i):`<button type="button" class="kfoc-b" data-i="${i}" data-id="${esc(a.id)}"><span class="kfoc-t"><b>${esc(a.n)}</b></span></button>`}
/* anchor of a stage figure inside the host (host px) */
function rect(el,host){host=host||document.getElementById("stage")||document.body;const h=host.getBoundingClientRect(),r=el.getBoundingClientRect();return {x:r.left-h.left,y:r.top-h.top,w:r.width,h:r.height}}
/* the kit parts of the stage that a plaque band must never cover, as rects in host px (visible, not inside the picker, not a whole-stage container) */
function obstacles(host,raw){const K=KIT_PLAQUE,h=host.getBoundingClientRect(),out=[];try{host.querySelectorAll(K.obst).forEach(e=>{if(e.closest(".kpk")||e.hidden||getComputedStyle(e).visibility==="hidden")return;const r=e.getBoundingClientRect();if(r.width<6||r.height<6||r.width*r.height>.55*h.width*h.height)return;out.push({x:r.left-h.left,y:r.top-h.top,w:r.width,h:r.height+(!raw&&e.classList.contains("krail")?K.railPad:0),n:(e.id||e.className||"").toString().slice(0,30)+"|"+(e.textContent||"").trim().slice(0,12)})})}catch(e){}return out}
/* KK56 r2 (E2-N1-RIVAL-3 KIT REQUEST, RV-E2-13 FAIL 2, laws 2 + 9 + 11): the plaques of ONE Nhẹ · Vừa · Nặng set stand together in tier order, a locked
   tier dimmed IN PLACE; «enabled first, dimmed after» (KK56) is LIVE sets() (§98.1h), not this step.
   Set key = a.set (host), else a title prefix «<việc> · nhẹ|vừa|nặng» shared by ≥ 2 plaques (E2 flat doors); anything else keeps its place. */
const KPK_TIER={"nhẹ":0,"vừa":1,"nặng":2};
function kitPickSetOf(a){const m=String(a&&a.n||"").match(/^(.*\S)\s*·\s*(nhẹ|vừa|nặng)$/i);return {k:a&&a.set!=null&&a.set!==""?String(a.set):null,p:m?m[1].trim().toLowerCase():null,t:m?KPK_TIER[m[2].toLowerCase()]:a&&a.ftier!=null?+a.ftier:-1}}
/* r6 (B-RV-3 REVIEW 3, kit-set-rows B4): the set key is a.set; a title prefix «<việc> · tier» keys a set ONLY when ≥ 2 plaques share it (a talk set «Trò chuyện · nhẹ / Giúp đỡ nàng ta · vừa / Tặng quà · nặng» has three prefixes = one host set, never three);
   kitPickOrder only GATHERS a keyed set at its first member's place (nhẹ → vừa → nặng); it never moves an unkeyed plaque and never sorts by off — LIVE sets() (§98.1h) puts enabled sets → plain → dimmed, the locked tier in place */
function kitPickOrder(acts){const L=acts.map((a,i)=>Object.assign({a,i},kitPickSetOf(a)));const pc={};L.forEach(x=>{if(x.k==null&&x.p)pc[x.p]=(pc[x.p]||0)+1});
 const G=new Map();L.forEach(x=>{const k=x.k!=null?"s:"+x.k:x.p&&pc[x.p]>=2?"p:"+x.p:"i:"+x.i;if(!G.has(k))G.set(k,[]);G.get(k).push(x)});
 return [].concat(...[...G.values()].map(m=>m.slice().sort((x,y)=>(x.t-y.t)||(x.i-y.i)).map(x=>x.a)))}
window.kitPickOrder=kitPickOrder;
/* STAGE ONLY (owner OD 01/12 ~22:00Z ruling 4, KIT §98.20): the board belongs to the place stage and its stage layers (kitStage, kitFocus, kitRing, the hall, #popw) —
   never inside a tab frame (#panel: Việc nhờ, Mệnh truyện, Hậu cung …). A host in #panel is refused (a closed stub, nothing drawn); the caller keeps its own act cards. */
function frameHost(h){try{return !!(h&&h.closest&&h.closest("#panel"))}catch(e){return false}}
function open(o){o=o||{};if(frameHost(o.host)){console.warn("kitPick: no board inside a tab frame (#panel), KIT §98.20 stage only");return {o,host:o.host,anims:[],open:false,up:null,lift(){},setGroup(){},close(){},destroy(){}}}
 if(CUR){const E=CUR;if(E.host!==o.host)backKeep(E);E.destroy()}const host=o.host||document.getElementById("stage")||document.body,m=kv(),K=KIT_PLAQUE;
 const P={o,host,m,anims:[],open:true,up:null};CUR=P;
 const gs=(o.groups&&o.groups.length?o.groups:[{k:"",n:"",acts:o.acts||[]}]).map(g=>Object.assign({},g,{acts:(()=>{const bl=sets(kitPickOrder(g.acts||[]))/* KK56 r2 §98.20c: a set is gathered and put in tier order first (kitPickOrder), then §98.1h lays the rows */,on=b=>b.acts.some(a=>!a.off);/* §98.1h: sets first (one row each), then plain plaques; KK56 inside each: enabled before dimmed */const o=[...bl.filter(b=>b.set&&on(b)),...bl.filter(b=>!b.set&&on(b)),...bl.filter(b=>b.set&&!on(b)),...bl.filter(b=>!b.set&&!on(b))];return o.flatMap(b=>b.acts)})()}))/* KK56 (X12 / C6): the enabled plaques come first, the dimmed ones after, each keeping the caller's order; §98.1h a flat set moves as one block (its dimmed tier keeps its place in the row) */;P.groups=gs;P.group=o.group||gs[0].k;
 P.obst=obstacles(host);const el=P.el=document.createElement("div");el.className="kpk kpk-"+m+(still()?" kpk-still":"");el.setAttribute("role","group");el.setAttribute("aria-label","Chọn việc");host.appendChild(el);
 document.body.classList.add("kpk-open");/* §98.1: the stage HUD under the post yields while a board is open */build(P);/* KK53 (MAIN 170 note): a tap anywhere that is not a plaque / its «Chọn» / a tab puts the lifted plaque back (the board stays) */P.dropAway=e=>{if(!P.open||!P.up)return;const t=e.target;if(t&&t.closest&&t.closest(".kpk-n,.khconf,.kpk-tabs"))return;drop(P)};document.addEventListener("pointerdown",P.dropAway,true);if(o.dismiss!==false){P.away=e=>{if(!P.open||el.contains(e.target))return;P.close()};setTimeout(()=>{if(P.open)document.addEventListener("pointerdown",P.away,true)},0)}
 P.lift=id=>lift(P,id);P.setGroup=k=>{if(k===P.group)return;P.group=k;build(P,true)};P.close=()=>close(P);P.destroy=()=>destroy(P);
 return P}
/* KIT §98.1 PLAQUE POST (owner OD 26/11 ~21:41Z «để cái sự lựa chọn nào nó cũng tới từ một cái cột thôi … lúc thì nằm bên giữa, lúc thì nằm bên phải là sao?»; KK47, canon overwrite of the
   anchor-relative side/tier search and of the KK36 «Việc · 1/2» pages): EVERY choice board hangs from ONE post at ONE fixed place — the right side of the stage
   (x = host width − KIT_PLAQUE.postIn), the same top (KIT_PLAQUE.postTop px from the host top) on every board and device. 1–4 plaques = one column hanging LEFT of the post;
   5–7 = two columns, the second column added on the LEFT (the post never moves); 8+ (KIT_PLAQUE.three) = three columns, the third added on the LEFT again (owner 26/11 ~22:43Z:
   7 is not a hard cap, an event that needs more keeps them, all at once, no paging; KIT_PLAQUE.max 10 = the design size, never a cut: more = the compact tier).
   The figure / cluster yields to the post (kitPick.postBox before opening), never the reverse; the kit result card yields too (yieldCard). Group tabs (really different groups) sit in
   the fixed room above the rail. */
/* §98.1i CARD FLOOR (B-KIT-WEAR, MAIN 217 ticket, law 11 every person card × pop / panel / board): a FLOW host — the plaque block of a person card (.kpc-host, jkpcard)
   or any host marked [data-kpkgrow] — holds its WHOLE board: never the compact tier, the host grows to the board bottom + cord.gap (build), so every plaque stays
   inside the card floor and whatever follows the host in the card (the wear row «Đang đeo», notes) flows BELOW the board; the card scrolls if it must.
   The stage / focus hosts keep their fixed floor (compact tier). */
const growHost=h=>!!(h&&h.matches&&h.matches(".kpc-host,[data-kpkgrow]"));
function postBox(host,n,hx,L){const K=KIT_PLAQUE,m=kv(),hr=(host||document.getElementById("stage")||document.body).getBoundingClientRect(),W=hr.width,gr=growHost(host),H=gr?Infinity:hr.height,post=K.post;
 if(Array.isArray(n)){L=L||layout(sets(n),cnt(n.length));n=n.length}/* §98.1h: callers may pass the acts → the set rows are measured too */
 n=Math.max(1,n||1);const c0=cnt(n),cols=L?L.cols:c0,xR=Math.round(W-K.postIn[m]-post-4),free=xR-8;
 const cwOf=c=>c>1?(f=>f>=K.minW?Math.min(K.w[m],f):Math.max(K.setMin,f))(Math.floor((free-(c-1)*K.gx)/c)):Math.max(120,Math.min(K.w[m],free));/* §98.1h: a band of 2–3 columns that cannot hold minW plaques (the iPad pop-up card, ~300 px) narrows to the room (slim plaques, ≥ setMin) instead of leaving the host */
 /* §98.1h SET ROWS: the band keeps the width the plaque count gives (re-flow, the figure yields no more) but is never narrower than cols × setW; never wider than the free room */
 const cw=L&&cols>c0?Math.max(K.setMin,Math.min(cwOf(cols),Math.floor((Math.min(free,Math.max(c0*cwOf(c0)+(c0-1)*K.gx,cols*K.setW[m]+(cols-1)*K.gx))-(cols-1)*K.gx)/cols))):cwOf(cols),bw=cols*cw+(cols-1)*K.gx,x0=xR-bw;
 const top=K.postTop[m],railY=top+K.tabH+8,rows=L?L.rows:Math.ceil(n/cols);let hh=Math.max(K.h[m],hx||0),gap=K.cord.gap,comp=false;
 const tot=()=>K.cord.rail+rows*hh+(rows-1)*gap;if(railY+tot()>H-6&&!hx){hh=K.hS;gap=K.cord.gapS;comp=true}
 return {x0,x1:xR+post+4,top,railY,bottom:railY+tot(),cols,cw,bw,rows,h:hh,gap,comp,post,W,H}}
function cnt(n){const K=KIT_PLAQUE;return n>=K.three?3:n>=K.two?2:1}
function geo(P){const K=KIT_PLAQUE,hr=P.host.getBoundingClientRect(),A=P.o.anchor||{x:hr.width*.3,y:hr.height*.2,w:hr.width*.2,h:hr.height*.6};
 const gr=P.groups.find(g=>g.k===P.group)||P.groups[0],all=gr.acts||[],acts=all,n=acts.length;
 if(all.length>K.max)console.warn("kitPick: "+all.length+" plaques > "+K.max+" — all shown (compact tier); KIT REQUEST if it leaves the stage");
 const L=layout(sets(acts),cnt(n)),B=postBox(P.host,n,P.hx,L);
 return {slot:L?L.slot:null,sets:L?sets(acts).filter(b=>b.set).length:0,bottom:B.bottom,over:Math.max(0,B.bottom-(B.H-2)),lapped:false,comp:B.comp,A,acts,n,side:"l"/* the outer side of a plaque = away from the post (✓ / ✕, widen) */,cols:B.cols,cw:B.cw,h:B.h,gap:B.gap,rows:B.rows,
  railY:B.railY,bandW:B.bw,x0:B.x0,post:B.post,postTop:B.top,floor:B.H-2,tabsH:P.groups.length>1?K.tabH+8:0,W:B.W,H:B.H}}
function build(P,swap){const K=KIT_PLAQUE;let G=geo(P);if(growHost(P.host)){/* §98.1i the host grows (or shrinks) to its board */const want=Math.ceil(G.bottom+K.cord.gap);if(Math.abs(P.host.getBoundingClientRect().height-want)>1)P.host.style.height=want+"px";G.H=want;G.floor=want-2;G.over=0}const el=P.el,m=P.m;P.G=G;P.up=null;el.classList.toggle("kpk-comp",!!G.comp)/* KK93: compact tier S (a big board, e.g. a 13-plaque group on iPad): no picture, the name + rows take the whole plaque */;
 const old=[...el.querySelectorAll(".kpk-n,.kpk-tabs")];old.forEach(x=>x.remove());
 const side=G.side,pw=G.post;
 /* signpost + rail (built once) */
 let post=el.querySelector(".kpk-post"),rail=el.querySelector(".kpk-rail");if(!post){post=document.createElement("i");post.className="kpk-post";rail=document.createElement("i");rail.className="kpk-rail";el.append(post,rail)}
 /* §98.1 the post stands at its ONE place (right of the band, fixed top) whatever the side value says */post.style.cssText=`left:${G.x0+G.bandW+4}px;top:${G.postTop}px;width:${pw}px;height:${Math.max(30,G.floor-G.postTop)}px`;
 rail.style.cssText=`left:${G.x0-4}px;top:${G.railY}px;width:${G.bandW+pw+8}px`;
 /* tabs (kit .pctabs/.pct) above the rail when more than one group */
 if(P.groups.length>1){const t=document.createElement("div");t.className="kpk-tabs pctabs";t.innerHTML=P.groups.map(g=>`<button type="button" class="pct${g.k===P.group?" on":""}" data-k="${esc(g.k)}">${esc(g.n||"Việc")}</button>`).join("");
  t.style.cssText=`left:${G.x0}px;top:0;width:${G.bandW}px;visibility:hidden`;t.__fit=1;t.addEventListener("click",e=>{const b=e.target.closest(".pct");if(!b)return;e.stopPropagation();P.setGroup(b.dataset.k)});el.appendChild(t);
  /* ONE row: a label that does not fit its tab steps down (kpk-ts1, kpk-ts2); never a second row, never cut */
  for(const c of ["kpk-ts1","kpk-ts2","kpk-ts3"]){if(![...t.querySelectorAll(".pct")].some(x=>x.scrollWidth>x.clientWidth+1||x.scrollHeight>x.clientHeight+1))break;t.classList.add(c)}
  const th=Math.ceil(t.getBoundingClientRect().height);t.style.top=Math.max(2,G.railY-th-8)+"px";t.style.visibility=""}
 G.acts.forEach((a,i)=>{const c=G.slot?G.slot[i].c:i%G.cols,r=G.slot?G.slot[i].r:(i/G.cols)|0/* §98.1h set rows */,n=document.createElement("div");n.className="kpk-n";n.dataset.id=a.id;
  const kc=r?G.gap:K.cord.rail,x=G.x0+c*(G.cw+K.gx),y=G.railY+K.cord.rail+r*(G.h+G.gap);
  n.__x=x;n.__y=y;n.style.cssText=`left:${x}px;top:${y}px;width:${G.cw}px;height:${G.h}px;--kc:${kc}px;--kph:${G.h}px;--kpp:${K.pic[m]}px;--kpfs:${K.fs[m]}rem;--sd:${(K.swayDeg*(1-.12*r)).toFixed(2)}deg;--ss:${(K.swayS[0]+(K.swayS[1]-K.swayS[0])*((i*37%10)/10)).toFixed(2)}s;--sdl:${(-(i*.9+c*1.3)).toFixed(2)}s`;
  n.innerHTML=`<i class="kpk-cord"></i>`+btn(a,i);if(G.cw<K.slimW)n.classList.add("kpk-slim");/* narrow side: no picture, the whole name gets the room (OD:L177 names never cut) */const b=n.querySelector(".kfoc-b");b.classList.add("kpk-b");b.dataset.id=a.id;b.setAttribute("aria-pressed","false");
  b.addEventListener("click",ev=>{ev.stopPropagation();tap(P,a,n,b,ev)});el.appendChild(n);
  /* fall-in from the rail: transform + opacity only, staggered top → bottom, settles with a damped swing */
  if(!still()&&n.animate){const s=c%2?-1:1,dy=-(y-G.railY)+4;n.classList.add("kpk-drop");
   const an=n.animate([{opacity:0,transform:`translateY(${dy}px) rotate(${s*9}deg)`},{opacity:1,transform:`translateY(5px) rotate(${-s*6}deg)`,offset:.46},{transform:`translateY(-2px) rotate(${s*3.2}deg)`,offset:.68},{transform:`translateY(0) rotate(${-s*1.4}deg)`,offset:.84},{opacity:1,transform:"none"}],{duration:K.dropMs,delay:(swap?0:60)+i*K.stagger,easing:"cubic-bezier(.3,.7,.4,1)",fill:"backwards"});
   P.anims.push(an);an.onfinish=()=>{n.classList.remove("kpk-drop");const j=P.anims.indexOf(an);if(j>=0)P.anims.splice(j,1)}}
  });
 yieldCard();fitNames(P);/* KEEPER B-KIT-ROWS-10 (lc51-b × §98.1i union, LOOP FIX): the late-font re-fit hooks ONCE per open board — fonts.ready is already settled, so a hook added by every build (and fitNames' box-spill grow calls build again) ran as a microtask at once → fitNames → build → hook … an endless microtask loop that froze the page (kit-wear-plaque: B1 board on a panel person card, Fold) */if(!P.__fitR&&!P.__fontHook){P.__fontHook=1;try{document.fonts&&document.fonts.ready.then(()=>{if(P.open&&CUR===P)fitNames(P)})}catch(e){}}/* a late web font changes the name widths */
 /* KK35: a later name pass (half-known names «Tể tướng ???», NHV tagsFix) rewrites a plaque NAME after this fit → fit again (only when the name texts change; own rebuilds ignored) */
 try{if(!P.__nmo&&window.MutationObserver){const sig=()=>[...P.el.querySelectorAll(".kpk-n .kfoc-t>b")].map(b=>b.textContent).join("|");P.__nsig=sig();let q=0;
  P.__nmo=new MutationObserver(()=>{if(q||P.__fitR||!P.open)return;q=1;requestAnimationFrame(()=>{q=0;if(!P.open||P.__fitR)return;const s2=sig();if(s2===P.__nsig)return;P.__nsig=s2;fitNames(P);P.__nsig=sig()})});
  P.__nmo.observe(P.el,{subtree:true,childList:true,characterData:true})}else if(P.__nmo)P.__nsig=[...P.el.querySelectorAll(".kpk-n .kfoc-t>b")].map(b=>b.textContent).join("|")}catch(e){}}
/* a closed plaque shows its name in 2 lines at most (owner 24/11, Fold): too long with the picture -> the whole band goes slim (no picture), still too long -> a slightly smaller name; the lifted plaque shows the whole name */
function fitNames(P){const el=P.el;el.classList.remove("kpk-slimall","kpk-tight","kpk-three","kpk-four");const B=()=>[...el.querySelectorAll(".kpk-n:not(.kpk-up) .kfoc-t b")],over=()=>B().some(b=>b.scrollHeight>b.clientHeight+1);
 /* KK93 act card: the name passes run only when a name spills; the box-spill grow below ALWAYS runs (the rows at rest must fit whole too).
    KK90 order kept (RV-203 / MAIN 203, law 11): the picture is the LAST thing a long name takes — first the tight letters, then 3 lines, only then every picture drops (kpk-slimall) */
 const pass=()=>{if(!over())return;el.classList.add("kpk-tight");if(!over())return;el.classList.add("kpk-three");if(!over())return;el.classList.add("kpk-slimall");if(!over())return;
 /* KK35 (NHV area test 6 «Bàn tán về Hoàng hậu Dư Sơ Ảnh» cut at 3 lines): a name is NEVER cut (OD:L177) — the whole set of plaques grows to the height the longest
    name needs (ONE plaque height per picker, law 10) and is laid again; the 4th line shows (.kpk-four, no clamp) */
 el.classList.add("kpk-four")};el.querySelectorAll(".kpk-n:not(.kpk-up)").forEach(kitPlaqueBreak);/* K-PLAQUE-TONCUT at REST too (LE-6 note 1, law 10/11): a piece longer than its row (a way Tốn with its «(chưa làm được: …)» note, nowrap in .kac-r1) breaks inside, then the box-spill grow below holds the extra line */
 pass();if(P.__fitR)return;/* the plaque box (.kpk-b) must hold the unclamped name: grow by what spills (only grows → never loops with a name pass) */
 const ex=Math.max(0,...[...el.querySelectorAll(".kpk-n:not(.kpk-up) .kfoc-b.kpk-b")].map(k=>{const b=k.querySelector(".kfoc-t>b"),sm=k.querySelector(".kfoc-t small"),kb=k.getBoundingClientRect().bottom;return Math.max(k.scrollHeight-k.clientHeight,b?b.getBoundingClientRect().bottom-kb+4:0,sm?sm.getBoundingClientRect().bottom-kb+3:0)}));
 if(ex>1){P.hx=(P.G&&P.G.h||KIT_PLAQUE.h[P.m])+Math.ceil(ex)+2;P.__fitR=1;try{build(P,true)}finally{P.__fitR=0}}}
/* «CHỌN» CONFIRM v2 (owner OD 27/11 ~03:17Z, law 14 — replaces the ✓ / ✕ pair of 25/11, the KK51 strip pair and the KK53 v1 bar under the plaque): tap = the plaque lifts + its line shows, and a SMALL kit «Chọn» chip
   (.kbtn.khok.kpk-gob, size BAL.kpkgo) stands CENTRED ON its bottom edge (OD 30/11 ~13:15Z, straddling the border); the lifted plaque and its ✓ never cover the row below. A tap on the lifted plaque body again = Chọn too
   (two-tap: 1st lifts, 2nd chooses); another plaque = switch; a tap outside = the lift drops. onPick / «kpkpick» unchanged for the callers. */
/* KIT §98.1d THE REASON OF A CLOSED PLAQUE (K-RING-WHY, LIVE law 3 «no hidden loss / honest locks», law 9 kit first, law 11 the whole group): EVERY closed plaque (off + why),
   whatever host hangs the board (kitFocus, kitRing, kitStage answers / place card, kitPcard, any kitPick.open), shows its reason in the kit word pop-up (kpPop) when she taps the
   plaque or its «!» badge (.kfoc-i of kitFocus.btn) — kitPick does it itself, no host has to pass anything; the host's onOff(act,P) is only told afterwards. The «!» of an OPEN plaque
   shows its details (info, else the whole name + line) and never chooses. Hold-to-lift / two-tap choose of an open plaque are unchanged. */
/* the reason text is the SAME in every host (RV-185, law 11): a host that reads its reason from a lock row («✗ chưa có cớ», jkstage .kwhy) keeps no lock glyph — the kit strips a leading ✗ / ✕ / ✘ / × */
const whyTxt=a=>String(a.why||"").replace(/^[\s✗✕✘×]+/,"").trim()||"Chưa làm được";
function whyHTML(a){const sub=[a.word,a.ton?("Tốn "+a.ton):""].filter(Boolean).join(" · ");const h=(a.off?`<div class="kpopt">${esc(whyTxt(a))}</div>`:"")+(a.info||"");return h||`<div class="kpopt">${esc(a.n)}</div>${sub?`<p>${esc(sub)}</p>`:""}`}
function whyShow(P,a,b){try{if(typeof kpPop==="function"&&b)kpPop(b,whyHTML(a),{})}catch(e){console.error("kitPick why",e)}}
function whyTap(P,a,n,b,ev){const bang=!!(ev&&ev.target&&ev.target.closest&&ev.target.closest(".kfoc-i"));if(!bang&&!a.off)return false;
 if(P.up!==n)lift(P,a.id);whyShow(P,a,b);if(a.off){try{P.o.onOff&&P.o.onOff(a,P)}catch(e){}}return true}
function pick(P,a,b){if(!P.open)return;if(a.off){whyShow(P,a,b);try{P.o.onOff&&P.o.onOff(a,P)}catch(e){}return}
 b.dispatchEvent(new CustomEvent("kpkpick",{bubbles:true,detail:{id:a.id,act:a}}));try{P.o.onPick&&P.o.onPick(a.id,a,P)}catch(e){}}
function tap(P,a,n,b,ev){if(!P.open)return;if(whyTap(P,a,n,b,ev))return;if(P.up===n){pick(P,a,b);return}
 lift(P,a.id)}

function liftFrame(P,n,hh,kc,k,gh){const K=KIT_PLAQUE;try{n.style.maxHeight="";n.style.overflowY="";n.classList.remove("kpk-tall");hh=n.offsetHeight||hh;
  if(n.__y!=null&&!gh/* §98.1i a flow host grows instead of raising */){const G=P.G,over=n.__y+K.liftDy+(hh+kc)*k-kc-(G.H-4);n.style.top=Math.round(over>0?n.__y-over:(parseFloat(n.style.top)||n.__y))+"px"}
  const er=P.el.getBoundingClientRect();let ft=Math.max(0,-er.top),fb=innerHeight-er.top;/* the FRAME bounds the lift, not the plaque band (G.H): the lifted plaque is in front */for(let e=P.el.parentElement;e&&e!==document.body;e=e.parentElement){const cs=getComputedStyle(e);if(/(hidden|auto|scroll|clip)/.test(cs.overflowY)){const r=e.getBoundingClientRect();if(r.height){ft=Math.max(ft,r.top-er.top);fb=Math.min(fb,r.bottom-er.top)}break}}
  const tMin=Math.ceil(ft+4+kc*(1-k)-K.liftDy);if((parseFloat(n.style.top)||n.offsetTop)<tMin)n.style.top=tMin+"px";
  const lt=(parseFloat(n.style.top)||n.offsetTop)-kc+kc*k+K.liftDy,room=Math.floor((fb-4-lt)/k);if(room>40&&hh>room){n.style.maxHeight=room+"px";n.style.overflowY="auto";n.classList.add("kpk-tall")}}catch(e){}}
function conf(P){try{let c=P.el.querySelector(":scope>.khconf");const n=P.up;if(!n||!P.open){if(c)c.hidden=true;return}
 const a=(P.G&&P.G.acts||[]).find(x=>String(x.id)===n.dataset.id);if(!a||a.off){if(c)c.hidden=true;liftFrame(P,n,n.offsetHeight,parseFloat(n.style.getPropertyValue("--kc"))||12,KIT_PLAQUE.liftScale,growHost(P.host))/* K-LIFT-TOP: a greyed act lifts too (its «Chưa làm được» face), no ✓ */;n.classList.remove("kpk-cf");/* B-RV-1 (law 11): a lifted plaque with no ✓ (a closed act: «son phấn còn đủ») still grows its rows → the row below makes way the same */makeWay(P,n);return}
 if(!c){c=document.createElement("div");c.className="khconf kpk-conf kpk-go";c.innerHTML=`<button type="button" class="kbtn khok kpk-gob" aria-label="Chọn">✓</button>`;
  c.addEventListener("click",e=>{e.stopPropagation();const k=e.target.closest("button");if(!k||!P.up)return;const u=P.up,aa=(P.G.acts||[]).find(x=>String(x.id)===u.dataset.id);if(aa)pick(P,aa,u.querySelector(".kpk-b"))});P.el.appendChild(c)}
 /* the ✓ (BAL.kpkgo {w,h}) — no bar, no word (OD 27/11 ~03:17Z); placed CENTRED ON the lifted plaque's bottom edge (OD 30/11 ~13:15Z). Near the stage floor the plaque rises so the ✓ half under it stays on the stage. */
 const K=KIT_PLAQUE,G=P.G,bw=BAL.kpkgo.w,bh=BAL.kpkgo.h;n.style.setProperty("--kpgw",bw+"px");n.style.setProperty("--kpgh",bh+"px");n.classList.add("kpk-cf");/* the lifted plaque grows half a ✓ at its bottom: its last line never sits under the ✓ */
 const L=makeWay(P,n);if(!L)return;const x=Math.round(L.l+L.w/2-bw*k0()/2),y=Math.round(L.t+L.h-bh*k0()/2);/* OD 30/11 ~13:15Z (canon overwrite of «tick xanh góc trên phải»): the small green ✓ is CENTRED ON the lifted plaque's BOTTOM EDGE (straddles the border) — the same ✓ as the Bàn bài turned card (kitHand §101) */
 c.hidden=false;c.style.left=x+"px";c.style.top=y+"px";c.style.setProperty("--kpgw",bw+"px");c.style.setProperty("--kpgh",bh+"px");c.style.transform=`scale(${k0()})`;c.style.transformOrigin="0 0"}catch(e){console.error("kitPick conf",e)}}
const k0=()=>KIT_PLAQUE.liftScale;
/* the lifted plaque's place + the KK54 make-way of the plaques below it (every lifted plaque, with or without its ✓) → the LIFTED box in band px */
function makeWay(P,n){try{const K=KIT_PLAQUE,G=P.G;
 n.style.top=n.__y+"px";const hh=n.offsetHeight||G.h,wd=n.offsetWidth||G.cw,x0=parseFloat(n.style.left)||n.__x,k=K.liftScale,kc=parseFloat(n.style.getPropertyValue("--kc"))||12;
 const gh=growHost(P.host)/* §98.1i a FLOW host grows instead of a floor (upFit) */,tk=n.classList.contains("kpk-cf")?BAL.kpkgo.h*k/2:0/* the ✓ half under the bottom edge */,over=n.__y+K.liftDy+(hh+kc)*k-kc+tk-(G.H-4);/* (the near-floor rise is part of the ONE VERTICAL RULE below) */
 /* K-LIFT-TOP (LIVE, FOREMAN D 01/12 12:41Z D-FOCUS-GM-6, law 10 «never hidden, never cut»): the lifted box stays inside the clipping frame of the picker (focus view / stage / card box);
    a face taller than the frame keeps its top and scrolls inside it. E2-DCHAIN-1 union with LC51-B's ONE VERTICAL RULE: the frame clamp runs first, the rule below then stacks the column */
 liftFrame(P,n,hh,kc,k,gh);
 const y0=n.offsetTop;
 /* the LIFTED box (translateY liftDy + scale liftScale about its cord top), whatever moment of the lift animation this runs in */
 const oy=y0-kc,L={l:x0+wd/2-wd*k/2,t:oy+kc*k+K.liftDy,w:wd*k,h:hh*k};let res=0;
 /* B-RV-4 (law 11, KK54 MAIN 171): the plaques of its OWN row (same rest row as widen() reads) are never «above» / «below» it; the lifted box (scaled about its centre) never reaches over them either: it is nudged back into its own span */
 const sameRow=o=>Math.abs((o.__y!=null?o.__y:o.offsetTop)-(n.__y!=null?n.__y:n.offsetTop))<G.h*.6;{let le=-1e9,re=1e9;P.el.querySelectorAll(".kpk-n").forEach(o=>{if(o===n||!sameRow(o)||o.classList.contains("kpk-away"))return;const ox=o.__x!=null?o.__x:o.offsetLeft,ow=o.offsetWidth;if(ox+ow<=x0+wd/2)le=Math.max(le,ox+ow);else if(ox>=x0+wd/2)re=Math.min(re,ox)});
  let dx=0;if(L.l<le+1)dx=le+1-L.l;else if(L.l+L.w>re-1)dx=re-1-(L.l+L.w);if(dx&&L.l+dx>=le+1-0.5&&L.l+L.w+dx<=re-1+0.5){n.style.left=Math.round(x0+dx)+"px";L.l+=dx}}
  /* ONE VERTICAL RULE for every lift (KK54 rows below make way + B-RV-1 near-floor rise + last resort; LC51-B-2 B-RV-6 FAIL 1, laws 10 + 11):
     the lifted box always holds its WHOLE face — never above the rail, never below the stage floor, never over another plaque. The plaques of its column span
     stack above it (up to the rail) and below it (down to the floor); the lifted box stays at its rest place when it can, else the nearest place that fits.
     A column too short for all of them: the rows step down once (kpk-sm), then the plaques farthest from it step aside (`kpk-away`, hidden, not tappable) while
     it is up — below ones first; drop() / unmake() bring every one back. Only a face taller than the whole column (rail → floor) keeps that height and scrolls from its top. */
  try{unmake(P);const inSpan=o=>!(o.offsetLeft+o.offsetWidth<=L.l+1||o.offsetLeft>=L.l+L.w-1),gp=K.liftGap,flo=gh?1e9/* §98.1i (keeper union B-KIT-ROWS-9): a flow host has no floor — it grows (upFit), the plaques below just stack down */:G.H-4,rl=(G.railY||0)+((K.cord&&K.cord.rail)||0)+1,need=L.h+tk;
   const col=[...P.el.querySelectorAll(".kpk-n")].filter(o=>o!==n&&!sameRow(o)&&inSpan(o)).map(o=>({o,t:o.offsetTop,h:o.offsetHeight}));
   /* KEEPER B-KIT-ROWS-10 (law 10 + 11): the column span is stacked by ROWS, not plaque by plaque — a widened face spans two columns, and the two plaques of one rest row
      move together as one level (plaque by plaque they towered: a flow pop card stacked its upper row past the rail and grew twice its height) */
   const rowsOf=X=>{const R=[];for(const x of X.sort((a,b)=>a.t-b.t)){const r=R.find(g=>Math.abs(g.t-x.t)<G.h*.6);if(r){r.m.push(x);r.h=Math.max(r.h,x.t+x.h-r.t)}else R.push({t:x.t,h:x.h,m:[x]})}return R};
   let A=rowsOf(col.filter(x=>x.t+x.h/2<y0+hh/2)),B=rowsOf(col.filter(x=>x.t+x.h/2>=y0+hh/2));
   const sum=X=>X.reduce((v,x)=>v+x.h+gp,0),minT=()=>rl+sum(A),maxB=()=>flo-sum(B);
   const fits=()=>minT()+need<=maxB();
   if(!fits()&&!n.__fitSm&&!n.classList.contains("kpk-sm")){n.__fitSm=1;n.classList.add("kpk-sm");const L2=makeWay(P,n);n.__fitSm=0;return L2}
   const away=[];while(!fits()&&B.length)away.push(B.pop());while(!fits()&&A.length)away.push(A.shift());
   let cap=false;if(!fits()){cap=true}
   const t=cap?rl:Math.max(minT(),Math.min(L.t,maxB()-need));if(Math.abs(t-L.t)>.5){n.style.top=Math.round(n.offsetTop+(t-L.t))+"px";L.t=t}
   if(cap){const kb=n.querySelector(".kpk-b"),free=Math.max(24,Math.floor((flo-tk-L.t)/k));if(kb){kb.style.maxHeight=free+"px";kb.style.minHeight="0";kb.style.overflowY="auto";kb.style.alignContent="start";n.style.minHeight="0";n.__cap=1}L.h=free*k}
   const mv=[],keep=x=>{x.o.__mv=parseFloat(x.o.style.top)||x.t;mv.push(x.o)};
   /* above: row by row up from the lifted top (a row already clear stays) */let ya=L.t-gp;for(let i=A.length-1;i>=0;i--){const g=A[i];if(g.t+g.h>ya){const d=ya-g.h-g.t;g.m.forEach(x=>{keep(x);x.o.style.top=Math.round(x.t+d)+"px"});ya=ya-g.h-gp}else ya=g.t-gp}
   /* below: row by row down from the lifted bottom (✓ half included) */let yb=L.t+L.h+tk+gp;for(const g of B){if(g.t<yb){const d=Math.ceil(yb)-g.t;g.m.forEach(x=>{keep(x);x.o.style.top=Math.round(x.t+d)+"px"});yb=yb+g.h+gp}else yb=g.t+g.h+gp}
   for(const g of away)g.m.forEach(x=>{keep(x);x.o.classList.add("kpk-away")})
   P.moved=mv.length?mv:null}catch(e){console.error("kitPick makeWay v",e)}
 return L}catch(e){console.error("kitPick makeWay",e);return null}}
function unmake(P){(P.moved||[]).forEach(o=>{o.classList.remove("kpk-away");if(o.__mv!=null){o.style.top=o.__mv+"px";o.__mv=null}});P.moved=null}
function drop(P){unmake(P);(P.__wide||[]).forEach(o=>o.classList.remove("kpk-away"));P.__wide=null;if(P.up)P.up.classList.remove("kpk-wide");const K=KIT_PLAQUE,u=P.up;try{if(P.__lro){P.__lro.disconnect();P.__lro=null}}catch(e){}if(u){u.style.maxHeight="";u.style.overflowY="";u.classList.remove("kpk-tall")}/* K-LIFT-TOP */try{if(P.__fro){P.__fro.disconnect();P.__fro=null}}catch(e){}if(P.__hgrow&&P.G){P.__hgrow=0;P.host.style.height=P.G.H+"px"}/* §98.1i the flow host back to its board */if(!u)return;P.up=null;if(u.__cap){const kb=u.querySelector(".kpk-b");if(kb){kb.style.maxHeight="";kb.style.minHeight="";kb.style.overflowY="";kb.style.alignContent=""}u.style.minHeight="";u.__cap=0}u.classList.remove("kpk-up","kpk-wrap","kpk-sm","kpk-cf");if(u.__sl){u.classList.remove("kpk-slim");u.__sl=0}u.style.width=P.G.cw+"px";u.style.left=u.__x+"px";if(u.__y!=null)u.style.top=u.__y+"px";u.querySelector(".kpk-b").setAttribute("aria-pressed","false");kitPlaqueBreak(u);/* back at rest: its long pieces break again (widen() cleared them for the lift) */
 if(!still()&&u.animate)u.animate([{transform:`translateY(${K.liftDy}px) scale(${K.liftScale})`},{transform:"none"}],{duration:K.liftMs-40,easing:"ease-out"});else u.style.transform="";P.anims.forEach(x=>{try{if(x.effect&&x.effect.target===u)x.cancel()}catch(e){}});conf(P)}
/* RING-DESIGN-5: a lifted plaque grows with its small line: «Vững · Tốn 1 khắc» stays on ONE line, so the plaque widens (towards the outer side, inside the stage) instead of growing a 4th text line */
/* §98.20b a lifted FACE plaque (odds · Tốn · Được · Mất rows): it takes the kit face width (KIT_PLAQUE.faceW per mode), growing AWAY from the post over free room only
   (never over a kit part of the stage nor a person it must not cover: P.obst + o.avoid), and it stays inside the visible stage: one that would run below the
   stage / the bottom bar moves up (never above the rail). drop() puts width / left / top back. */
/* §98.1i CARD FLOOR while a plaque is UP: a flow host never pulls the lifted plaque up past the rail; it GROWS to hold the lifted plaque and the plaques
   that slid down for it (measured on screen, followed by a ResizeObserver while it is up: Chọn chip, late font, wrapped face rows), back to its board on drop */
function upFit(P,n){if(!growHost(P.host))return;const K=KIT_PLAQUE,G=P.G;const grow=()=>{if(P.up!==n||!n.isConnected||!P.host.isConnected)return;const ht=P.host.getBoundingClientRect().top;
  let b=0;P.el.querySelectorAll(".kpk-n").forEach(o=>{b=Math.max(b,o.getBoundingClientRect().bottom-ht)});const want=Math.ceil(b+K.cord.gap);if(want>Math.max(G.H,P.host.offsetHeight)){P.host.style.height=want+"px";P.__hgrow=1}};
 grow();try{if(P.__fro)P.__fro.disconnect();if(typeof ResizeObserver==="function"){P.__fro=new ResizeObserver(grow);P.__fro.observe(n)}}catch(e){}}
function faceFit(P,n){const G=P.G,K=KIT_PLAQUE,want=(K.faceW&&K.faceW[P.m])||G.cw;n.style.width=G.cw+"px";n.style.left=n.__x+"px";if(n.__y!=null)n.style.top=n.__y+"px";
 if(want>G.cw){let minX=Math.max(4,G.x0!=null?G.x0:4);const y0=n.__y||0,y1=y0+G.h*2.4;for(const o of (P.obst||[]).concat(P.o.avoid||[])){if(o&&o.y<y1&&o.y+o.h>y0&&o.x+o.w<=n.__x+1)minX=Math.max(minX,o.x+o.w+4)}
  /* LC51-B (KK54 MAIN 171 + B-RV-4 c5d3d42b rule, law 11 — ONE widening rule for every lifted plaque): the face plaque grows only over FREE band room — never past the band box
     (G.x0 … G.x0 + G.bandW), never over a plaque of its OWN row (the neighbour column); left first (away from the post), then right; no room → it keeps its column and its rows wrap */
  const nb=[...P.el.querySelectorAll(".kpk-n")].filter(o=>o!==n&&Math.abs((o.__y!=null?o.__y:o.offsetTop)-(n.__y!=null?n.__y:n.offsetTop))<G.h*.6);
  for(const o of nb)if(o.__x<n.__x)minX=Math.max(minX,o.__x+G.cw+(K.gx||4));let maxX=G.bandW!=null&&G.x0!=null?G.x0+G.bandW:Infinity;for(const o of nb)if(o.__x>n.__x)maxX=Math.min(maxX,o.__x-(K.gx||4));
  const addL=Math.max(0,Math.min(want-G.cw,n.__x-minX)),addR=Math.max(0,Math.min(want-G.cw-addL,maxX-(n.__x+G.cw)));const w=G.cw+addL+addR;if(w>G.cw){n.style.width=w+"px";n.style.left=(n.__x-addL)+"px"}}
 /* K-FACE-INSIDE (owner ruling 05/12, kit fit rule — the whole face inside the plaque frame, centred, rows never shortened, no private size): a face that is still taller than the column
    (rail → floor) at the width it got above takes the kit face width (KIT_PLAQUE.faceW) over the band, and the plaques of its own row it would cover step aside (kpk-away) while it is up; drop() brings them back. */
 try{n.classList.remove("kpk-wide");const gh0=growHost(P.host),k=K.liftScale,rl=(G.railY||0)+((K.cord&&K.cord.rail)||0)+1,flo=G.H-4;
  if(!gh0&&want>n.offsetWidth&&n.offsetHeight*k>flo-rl&&G.x0!=null&&G.bandW!=null){const minX=Math.max(4,G.x0),maxX=G.x0+G.bandW,w2=Math.min(want,maxX-minX),cw0=n.offsetWidth;
   if(w2>cw0+1){const cur=parseFloat(n.style.left)||n.__x,addL=Math.max(0,Math.min(w2-cw0,cur-minX)),addR=Math.max(0,Math.min(w2-cw0-addL,maxX-(cur+cw0))),w3=cw0+addL+addR;
    n.style.width=w3+"px";n.style.left=Math.round(cur-addL)+"px";n.classList.add("kpk-wide");const L0=cur-addL,R0=L0+w3,yy=n.__y!=null?n.__y:n.offsetTop;P.__wide=P.__wide||[];
    P.el.querySelectorAll(".kpk-n").forEach(o=>{if(o===n||Math.abs((o.__y!=null?o.__y:o.offsetTop)-yy)>=G.h*.6)return;const ox=o.__x!=null?o.__x:o.offsetLeft;if(ox+o.offsetWidth>L0+1&&ox<R0-1){o.classList.add("kpk-away");P.__wide.push(o)}})}}}catch(e){console.error("kitPick faceFit wide",e)}
 const r=n.getBoundingClientRect();let lim=window.innerHeight;try{const bar=document.querySelector("nav.bar,.bar");const br=bar&&bar.getClientRects().length?bar.getBoundingClientRect():null;if(br&&br.top>r.top)lim=Math.min(lim,br.top)}catch(e){}
 const st=document.getElementById("stage");if(st&&st.contains(P.host)){const sr=st.getBoundingClientRect();if(sr.height)lim=Math.min(lim,sr.bottom)}
 /* a host inside a clipped / scrolled box (a person card in #panel): the face stays above that box's bottom too */for(let e=P.host.parentElement;e&&e!==document.body;e=e.parentElement){const cs=getComputedStyle(e);if(/(hidden|auto|scroll|clip)/.test(cs.overflowY)){const er=e.getBoundingClientRect();if(er.height)lim=Math.min(lim,er.bottom);break}}
 const over=r.bottom+6-lim;if(over>0){const top=Math.max(G.railY+K.cord.rail,(n.__y||0)-over);n.style.top=Math.round(top)+"px"}
 upFit(P,n)/* §98.1i */}
/* K-PLAQUE-TONCUT (law 10 «never hidden, never cut»): a lifted one-line plaque whose wrapped line still overflows has a piece longer than the line itself
   (a Tốn piece with its condition note «Lấy của · nặng: Bạc 40 (chưa làm được: …)», one nowrap span): only THAT piece may break inside (.kpk-brk) */
function kitPlaqueBreak(n){try{const t=n.querySelector(".kfoc-t"),sm=n.querySelector(".kfoc-t small");if(!t||!sm)return;const W=t.clientWidth||sm.getBoundingClientRect().width;if(!(W>0))return;/* a plaque at rest: .kfoc-t is inline (0 wide) → its row box, measured on screen like the piece (the drop-in animation scales both alike) */sm.querySelectorAll("span.ef").forEach(e=>{e.classList.remove("kpk-brk");if(e.getBoundingClientRect().width>W+1)e.classList.add("kpk-brk")})}catch(e){}}
window.kitPlaqueBreak=kitPlaqueBreak;
/* K-PLAQUE-TONCUT, face rows (law 10/11): a kit .knw join (a mark kept with its words, K-MK-NOWRAP) wider than its own row value column (.krv) may break inside — seen on a lifted «Chứng cứ» face, Fold: «nàng ta bị quở: Đức −−» 132 px in a 90 px column */
function kitKnwBreak(n){try{n.querySelectorAll(".kfoc-kb .krv .knw").forEach(e=>{e.classList.remove("kpk-brk");const v=e.closest(".krv");if(v&&v.clientWidth>0&&e.getBoundingClientRect().width>v.getBoundingClientRect().width+1)e.classList.add("kpk-brk")})}catch(e){}}
function widen(P,n){const G=P.G,sm=n.querySelector(".kfoc-t small"),t=n.querySelector(".kfoc-t");n.querySelectorAll(".kpk-brk").forEach(e=>e.classList.remove("kpk-brk"));if(n.querySelector(".kfoc-b.kfoc-face")){if(n.__sl){n.classList.remove("kpk-slim");n.__sl=0}n.classList.remove("kpk-wrap","kpk-sm");faceFit(P,n);kitKnwBreak(n);if(sm&&t&&sm.offsetParent&&sm.scrollWidth>t.clientWidth+1){n.classList.add("kpk-wrap");kitPlaqueBreak(n)}/* K-PLAQUE-TONCUT: a face plaque that still carries its one-line sub (odds · Tốn) wraps it the same way */return}n.classList.remove("kpk-wrap","kpk-sm");if(n.__sl){n.classList.remove("kpk-slim");n.__sl=0}n.style.width=G.cw+"px";n.style.left=n.__x+"px";if(!sm||!t)return;let need=Math.ceil(sm.scrollWidth-t.clientWidth);if(need<=0)return;
 /* KK51: the lifted plaque widens INSIDE the band box only (over its neighbour column — it is in front while up): never left of postBox().x0, never over the post;
    a small line still too long for the band steps down once, then (last resort) wraps */
 /* KK54 (MAIN 171 «anchor the lift inside its own column, never covers the other column's text»): the lifted plaque widens ONLY over free band space — never over a plaque of its own row (the neighbour column); with a neighbour on that side it keeps its own column and the small line wraps */
 const nb=[...P.el.querySelectorAll(".kpk-n")].filter(o=>o!==n&&Math.abs((o.__y!=null?o.__y:o.offsetTop)-(n.__y!=null?n.__y:n.offsetTop))<G.h*.6),hasL=nb.some(o=>o.__x<n.__x),hasR=nb.some(o=>o.__x>n.__x);
 const lr=hasL?0:Math.max(0,n.__x-G.x0),rr=hasR?0:Math.max(0,G.x0+G.bandW-(n.__x+G.cw)),addL=Math.min(need,lr),addR=Math.min(need-addL,rr),add=addL+addR;
 if(add>0){n.style.width=(G.cw+add)+"px";n.style.left=(n.__x-addL)+"px"}{const over=()=>sm.scrollWidth>t.clientWidth+1;/* KK54: the kit odds bar + costs need room: the lifted plaque first drops its picture, then steps the line down, then wraps it */if(over()&&!n.classList.contains("kpk-slim")){n.classList.add("kpk-slim");n.__sl=1}if(over())n.classList.add("kpk-sm");if(over())n.classList.add("kpk-wrap");if(over())kitPlaqueBreak(n)}}
function lift(P,id){const K=KIT_PLAQUE,n=P.el.querySelector(`.kpk-n[data-id="${CSS.escape(String(id))}"]`);if(!n)return;
 if(P.up&&P.up!==n)drop(P);
 P.up=n;n.classList.add("kpk-up");widen(P,n);n.querySelector(".kpk-b").setAttribute("aria-pressed","true");conf(P);upFit(P,n);/* §98.1i */
 /* K-LIFT-TOP: a face that grows after the lift (fonts, rows filled late) is fitted to its frame again (and the ✓ follows it) */try{if(P.__lro)P.__lro.disconnect();if(typeof ResizeObserver==="function"){let h0=n.scrollHeight;P.__lro=new ResizeObserver(()=>{if(P.up!==n||!n.isConnected)return;const h=n.scrollHeight;if(Math.abs(h-h0)>2){h0=h;conf(P)}});P.__lro.observe(n.querySelector(".kpk-b")||n)}}catch(e){}
 if(!still()&&n.animate){const a=n.animate([{transform:"none"},{transform:`translateY(${K.liftDy}px) scale(${K.liftScale})`}],{duration:K.liftMs,easing:"cubic-bezier(.3,.8,.4,1)",fill:"forwards"});P.anims.push(a)}else n.style.transform=`translateY(${K.liftDy}px) scale(${K.liftScale})`}
function close(P){if(!P||!P.open)return;P.open=false;document.removeEventListener("pointerdown",P.away,true);document.removeEventListener("pointerdown",P.dropAway,true);const K=KIT_PLAQUE,N=[...P.el.querySelectorAll(".kpk-n,.kpk-tabs,.kpk-rail,.kpk-post")];
 if(!still()&&N[0]&&N[0].animate){N.forEach(x=>x.animate([{opacity:1},{opacity:0}],{duration:K.closeMs,fill:"forwards"}));setTimeout(()=>destroy(P,true),K.closeMs+20)}else destroy(P,true)}
function destroy(P,fromClose){if(!P)return;P.open=false;try{if(P.__fro){P.__fro.disconnect();P.__fro=null}}catch(e){}try{P.__nmo&&P.__nmo.disconnect()}catch(e){}document.removeEventListener("pointerdown",P.away,true);document.removeEventListener("pointerdown",P.dropAway,true);P.anims.forEach(a=>{try{a.cancel()}catch(e){}});P.anims.length=0;try{P.el.remove()}catch(e){}if(CUR===P){CUR=null;document.body.classList.remove("kpk-open");yieldCard();backAsk();if(P.o.onClose&&fromClose!==false)try{P.o.onClose()}catch(e){}}}
/* §98.1b RESULT CARD YIELDS TO THE PLAQUE BOARD (owner OD 26/11 ~21:41Z (b) «khung kết quả … che»; KK47): while a board is open, the kit result card (#rtoast, resultShow + kitResultCard)
   sits in the free span LEFT of the band (bottom unchanged), narrowed to that span when needed; the board never moves for the card. Restored when the board closes. */
function yieldCard(){try{const t=document.getElementById("rtoast");if(!t)return;const P=CUR,on=t.classList.contains("on");
 if(!P||!P.open||!on||!P.G){if(t.__ky){t.classList.remove("kres-y");t.style.removeProperty("--kyx");t.style.maxWidth="";t.style.minWidth="";t.__ky=0}return}
 const hb=P.host.getBoundingClientRect(),G=P.G;t.classList.add("kres-y");t.__ky=1;t.style.setProperty("--kyx","0px");t.style.maxWidth="";t.style.minWidth="";
 /* KK93: the card's entry animation (kmUp) moves it while it plays — measure its END place (jump each running animation to its end, measure, put it back) */
 const run=t.getAnimations?t.getAnimations().filter(x=>x.playState==="running"):[],ct=run.map(x=>x.currentTime);try{run.forEach(x=>x.finish())}catch(e){}
 const back=()=>{try{run.forEach((x,k)=>{x.currentTime=ct[k];x.play()})}catch(e){}};
 let r=t.getBoundingClientRect();const sc=r.width?t.offsetWidth/r.width:1,bl=hb.left+G.x0-14,br=hb.left+G.x0+G.bandW+G.post+18;/* the wider free span: left of the band, or right of the post (iPad: the stage is the left part of the screen) */
 const sp=[[8,bl],[br,innerWidth-8]].sort((a,b)=>(b[1]-b[0])-(a[1]-a[0]))[0],L=sp[0],R=sp[1],span=R-L;if(span<=40){back();return}
 if(r.width>span){t.style.maxWidth=Math.floor(span*sc)+"px";t.style.minWidth="0";r=t.getBoundingClientRect()}
 const cx=r.left+r.width/2,want=r.left>=L&&r.right<=R?cx:(L+R)/2;let k=Math.round((want-cx)*sc);t.style.setProperty("--kyx",k+"px");
 /* KK93 (taller act-card plaques reach the card's band): re-measure once — the card may sit in a scaled / offset box (kres-y moves it by its own px), so correct by the error actually seen */
 const r2=t.getBoundingClientRect(),c2=r2.left+r2.width/2;if(Math.abs(c2-want)>2){k+=Math.round((want-c2)*sc);t.style.setProperty("--kyx",k+"px")}back()}catch(e){console.error("kitPick yieldCard",e)}}
setTimeout(()=>{for(const f of ["resultShow","kitResultCard"]){const f0=window[f];if(typeof f0!=="function"||f0.__ky)continue;const w=function(){const r=f0.apply(this,arguments);try{yieldCard();/* KK93: the card fills / lays out over the next frames — yield again once it is laid */requestAnimationFrame(()=>requestAnimationFrame(()=>{try{yieldCard()}catch(e){}}));setTimeout(()=>{try{yieldCard()}catch(e){}},120)}catch(e){}return r};w.__ky=1;window[f]=w;try{if(f==="resultShow")resultShow=w;else kitResultCard=w}catch(e){}}},0);
window.kitPick={open,postBox,yieldCard,drop:()=>{if(CUR)drop(CUR)},rect,obstacles,current:()=>CUR,close:()=>{if(CUR){backKeep(CUR);CUR.close()}},destroy:()=>{if(CUR){backKeep(CUR);CUR.destroy()}}};/* §98.1g: a board closed from OUTSIDE (not by its owner's own P.destroy) waits for its owner's back() */
try{if(typeof KIT_SAMPLES!=="undefined")KIT_SAMPLES.push({id:"§98.1",title:"kitPick · cột treo thẻ lụa MỘT chỗ (1–4 thẻ một cột, 5–7 hai cột, 8+ ba cột mọc sang trái) · MỘT nút «Chọn» dưới thẻ đang nâng",where:"mọi bảng chọn thẻ gỗ: vòng người, vòng nhóm, bảo vật, lời đáp, việc với một người",
 html:()=>`<div data-kpkdemo style="position:relative;height:540px;border-radius:8px;background:linear-gradient(#efe4cf,#d9c7a4);overflow:hidden"></div><div class="kitpg-row"><button type="button" class="kbtn alt" data-kpkd="2">2 thẻ</button><button type="button" class="kbtn alt" data-kpkd="4">4 thẻ</button><button type="button" class="kbtn alt" data-kpkd="7">7 thẻ</button><button type="button" class="kbtn alt" data-kpkd="7" data-kpkup="a2">7 thẻ · nâng một thẻ</button><button type="button" class="kbtn alt" data-kpkd="set">Bộ ba bậc · mỗi bộ một hàng</button></div>`});
 document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#kitpage [data-kpkd]");if(!b)return;e.stopPropagation();const h=document.querySelector("#kitpage [data-kpkdemo]");if(!h)return;
  const N=["Trò chuyện","Giao hảo","Khiêu khích","Cùng chơi / Thách đấu","Tặng quà","Hỏi han chuyện nhà","Nhờ dò la tin tức"];/* §98.1h sample: two flat sets + one set of two + plain plaques, one set per row */const SN=["Trò chuyện · nhẹ","Giúp đỡ nàng ta · vừa","Tặng quà · nặng","Mượn son phấn · nhẹ","Nhờ giúp đỡ · vừa","Xin Hoàng hậu che chở · nặng","Cùng chơi · nhẹ","Thách đấu · vừa","Khiêu khích"];const P=kitPick.open({host:h,acts:(b.dataset.kpkd==="set"?SN:N.slice(0,+b.dataset.kpkd)).map((n,i)=>({id:"d"+i,n,pic:"",word:KIT_ODDS[5],ton:BAL.time.cost.talk+" khắc",off:false,why:""})),onPick:()=>kitPick.close()});if(b.dataset.kpkup)setTimeout(()=>P.lift("d2"),900)},true)}catch(e){}

/* ---------- kitDim: ONE dim for the people who are not chosen (owner OD 24/11 ~09:05Z + ~15:30Z) ----------
   figure only, never the background, never see-through: a copy of the figure image with a STATIC filter (brightness + saturate from BAL.kdim) cross-fades on top of the figure
   (opacity only = compositor). If an image has no positioned parent that matches its box, the filter goes straight on the image (no fade). off() fades back. */
const DM={els:[]};
function dimOne(im,fade){if(!im||im.__kdc)return;const p=im.parentElement;if(!p)return;const cs=getComputedStyle(p),ir=im.getBoundingClientRect(),pr=p.getBoundingClientRect(),D=DIM();
 const direct=()=>{im.classList.add("kdim-d");im.style.setProperty("--kdb",D.b);im.style.setProperty("--kds",D.s);DM.els.push(im)};
 if(im.tagName!=="IMG"||cs.position==="static"||Math.abs(ir.width-pr.width)>2||Math.abs(ir.height-pr.height)>2){direct();return}
 const c=document.createElement("img");c.className="kdim-c "+(im.className||"").replace(/\b(kidl\w*|figimg)\b/g,"").trim();c.alt="";c.draggable=false;c.src=im.currentSrc||im.src;c.setAttribute("aria-hidden","true");
 c.style.cssText=`position:absolute;left:${ir.left-pr.left}px;top:${ir.top-pr.top}px;width:${ir.width}px;height:${ir.height}px;pointer-events:none;filter:brightness(${D.b}) saturate(${D.s});opacity:${fade&&!still()?0:1}`;
 im.after(c);im.__kdc=c;DM.els.push(im);if(fade&&!still()&&c.animate)c.animate([{opacity:0},{opacity:1}],{duration:D.ms,fill:"forwards"})}
function dimOff(){const D=DIM();DM.els.forEach(im=>{const c=im.__kdc;if(c){im.__kdc=null;if(!still()&&c.animate){c.animate([{opacity:1},{opacity:0}],{duration:D.ms,fill:"forwards"});setTimeout(()=>c.remove(),D.ms+20)}else c.remove()}else{im.classList.remove("kdim-d");im.style.removeProperty("--kdb");im.style.removeProperty("--kds")}});DM.els=[]}
window.kitDim={/* figs may be a FUNCTION returning the current figure elements; kitDim.refresh() re-applies it after a stage redraw replaced the tokens (the dim copies live beside the old nodes) */
 refresh(){const L=DM.last;if(L)window.kitDim.on(L.figs,Object.assign({},L.o,{fade:false}))},
 on(figs,o){o=o||{};dimOff();DM.last={figs,o};const keep=typeof o.keep==="function"?o.keep():o.keep;if(typeof figs==="function")figs=figs();[].slice.call(figs||[]).forEach(f=>{if(f===keep||(keep&&f.contains&&f.contains(keep)))return;dimOne(f.tagName==="IMG"?f:(f.querySelector("img")||f.querySelector(".j59sil,canvas,svg")),o.fade!==false)})},off(){DM.last=null;dimOff()},state:()=>({n:DM.els.length,b:DIM().b,s:DIM().s})};

const css=document.createElement("style");css.id="kpk-css";css.textContent=`
/* wood tokens (post + rail + cord only) and the SILK-CARD tokens of the plaque face (KK53, OD 27/11 ~01:40Z «thẻ lụa»: ivory silk-paper face, thin pale-gold border, dark-red title; the kit card look, CSS only) */
.kpk{--kpk-w1:#c99a5b;--kpk-w2:#b4813f;--kpk-w3:#97662d;--kpk-line:#5a3a1a;--kpk-ink:#7a2a1c;--kpk-hi:rgba(255,236,196,.55);--kpk-img:none;--kpk-s1:#fffaf0;--kpk-s2:#f6ead6;--kpk-sl:#dcc48c;--kpk-sub:#5a4326;position:absolute;left:0;top:0;width:0;height:0;z-index:30;pointer-events:none}
.kpk>*{pointer-events:auto}
.rtoast.kres-y{translate:var(--kyx,0px) 0}
body.kpk-open #kshR,body.kpk-open .kshR,body.kpk-open #kpname,body.kpk-open .j59mr{visibility:hidden!important}
.kpk-post{position:absolute;border-radius:4px 4px 2px 2px;border:1px solid var(--kpk-line);box-sizing:border-box;background:var(--kpk-img),linear-gradient(90deg,var(--kpk-w3),var(--kpk-w2) 45%,var(--kpk-w1) 55%,var(--kpk-w3));box-shadow:2px 3px 5px rgba(0,0,0,.35);pointer-events:none}
.kpk-post::before{content:"";position:absolute;left:50%;top:-5px;width:12px;height:12px;margin-left:-6px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#e7c27a,#a8782f 70%);border:1px solid var(--kpk-line);box-sizing:border-box}
.kpk-rail{position:absolute;height:8px;border-radius:4px;border:1px solid var(--kpk-line);box-sizing:border-box;background:var(--kpk-img),linear-gradient(var(--kpk-w1),var(--kpk-w2) 55%,var(--kpk-w3));box-shadow:0 3px 5px rgba(0,0,0,.35);pointer-events:none}
.kpk .kpk-tabs.pctabs{position:absolute;display:flex;flex-wrap:nowrap;justify-content:center;gap:4px;padding:0;margin:0}.kpk .kpk-tabs .pct{flex:1 1 auto;min-width:0;height:${KIT_PLAQUE.tabH}px;white-space:normal;line-height:1.05;padding:0 7px;display:flex;align-items:center;justify-content:center;text-align:center}/* ONE row on every device (RING-DESIGN-5): the label wraps INSIDE its tab, then steps down in size; a tab is never cut */.kpk .kpk-tabs.kpk-ts1 .pct{font-size:.7rem;padding:0 5px}.kpk .kpk-tabs.kpk-ts2 .pct{font-size:.62rem;padding:0 3px}.kpk .kpk-tabs.kpk-ts3 .pct{font-size:.56rem;padding:0 2px}
.kpk-n{position:absolute;transform-origin:50% calc(-1 * var(--kc,12px));will-change:transform;contain:layout style;animation:kpk-sw var(--ss,4s) ease-in-out var(--sdl,0s) infinite alternate}
.kpk-n.kpk-up{animation-play-state:paused;z-index:3}.kpk-n.kpk-away{visibility:hidden;pointer-events:none}
@keyframes kpk-sw{from{rotate:calc(var(--sd,1.2deg)*-1)}to{rotate:var(--sd,1.2deg)}}
.kpk-still .kpk-n,html.kf-still .kpk-n,.kf-off .kpk-n{animation:none!important}
@media (prefers-reduced-motion:reduce){.kpk-n{animation:none!important}}
.kpk-cord{position:absolute;left:50%;top:calc(-1 * var(--kc,12px));width:4px;height:var(--kc,12px);margin-left:-2px;pointer-events:none;background:repeating-linear-gradient(135deg,#8a6a3a 0 2px,#cfae72 2px 4px);border-radius:2px;box-shadow:0 0 0 .5px rgba(60,35,10,.55)}
.kpk .kfoc-b.kpk-b{--kfh:var(--kph,58px);--kfp:var(--kpp,40px);position:relative;width:100%;height:var(--kph,58px);min-height:var(--kph,58px);padding:2px 8px 2px 5px;border-radius:7px;border:1px solid var(--kpk-sl);color:var(--kpk-ink);
 background:repeating-linear-gradient(115deg,rgba(201,162,74,.07) 0 1px,transparent 1px 4px),linear-gradient(180deg,var(--kpk-s1),var(--kpk-s2));
 box-shadow:inset 0 1px 0 #fff,inset 0 -1px 0 rgba(201,162,74,.35),0 3px 6px rgba(70,40,12,.28)}/* thẻ lụa: silk-paper face, no wood grain, no nails */
.kpk .kfoc-b.kpk-b .kfoc-pic{border:1.5px solid var(--kpk-sl);background:var(--kpk-s2);box-sizing:border-box;border-radius:6px;margin-left:3px}
.kpk .kfoc-b.kpk-b.kfoc-hasi{padding-right:20px}.kpk .kfoc-b.kpk-b .kfoc-i{top:-9px;right:-7px}/* the «!» badge sits on the corner, never on the title */
.kpk-n.kpk-slim .kfoc-b.kpk-b .kfoc-pic{display:none}.kpk-n.kpk-slim .kfoc-b.kpk-b{padding-left:9px}
.kpk .kfoc-b.kpk-b .kfoc-t>b{-webkit-line-clamp:2;max-height:2.3em;font-size:.8rem}.kpk.kpk-tight .kfoc-b.kpk-b .kfoc-t>b{font-size:.72rem;letter-spacing:0}.kpk.kpk-three .kfoc-b.kpk-b .kfoc-t>b{-webkit-line-clamp:3;max-height:3.4em}.kpk.kpk-four .kfoc-b.kpk-b .kfoc-t>b{-webkit-line-clamp:unset;display:block;max-height:none;overflow:visible}/* last resort on an edge person: 3 lines, a name is never cut (OD:L177) */.kpk.kpk-slimall .kpk-n .kfoc-pic{display:none}.kpk.kpk-slimall .kpk-n .kfoc-b.kpk-b{padding-left:9px}
.kpk .kfoc-b.kpk-b .kfoc-t>b{color:var(--kpk-ink);letter-spacing:.1px}
/* KIT §98.1 ACT CARD (KK93, OWNER 29/11 ~20:33Z/~20:36Z/~20:37Z, canon overwrite of «the line shows only when lifted»): the plaque shows its rows AT REST — [picture | name] on top,
   then the kit rows under them across the WHOLE plaque width: row 1 odds · Tốn (· Chứng cứ n/m), row 2 Được / Thành (green) · Mất / Bại (red) (kitFocus.sub, ONE kit function). Never hidden, never cut:
   a row that needs a 2nd line grows the whole board's plaque height (fitNames → P.hx, ONE plaque height per board, law 10). */
.kpk .kfoc-b.kpk-b{display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto auto;align-items:center;column-gap:6px;row-gap:1px;align-content:center}
.kpk .kfoc-b.kpk-b .kfoc-t{display:contents}.kpk .kfoc-b.kpk-b .kfoc-pic{grid-column:1;grid-row:1;width:var(--kpp,34px);height:var(--kpp,34px)}.kpk .kfoc-b.kpk-b .kfoc-t>b{grid-column:2;grid-row:1;align-self:center}
.kpk-n.kpk-slim .kfoc-b.kpk-b .kfoc-t>b,.kpk.kpk-slimall .kpk-n .kfoc-b.kpk-b .kfoc-t>b{grid-column:1/-1}
.kpk .kfoc-b.kpk-b .kfoc-t small{grid-column:1/-1;grid-row:2;display:block;position:static;max-height:none;overflow:visible;white-space:normal;color:var(--kpk-sub);font-weight:600;font-size:var(--kpfs,.66rem);line-height:1.25;margin:0}
.kpk .kfoc-b.kpk-b .kfoc-t small .kac-r{display:block;white-space:normal}/* beats jfocus «.kfoc-t small span{nowrap}»: a row wraps BETWEEN its chips */.kpk .kfoc-b.kpk-b .kfoc-t small .kac-r>span{white-space:normal;overflow-wrap:break-word}.kpk .kfoc-b.kpk-b .kfoc-t small .kac-r1>span{white-space:nowrap}
.kpk .kfoc-b.kpk-b .kfoc-t small .kac-full{display:none}.kpk .kfoc-b.kpk-b .kfoc-t small .kac-lift{display:none}.kpk-n.kpk-up .kfoc-b.kpk-b .kfoc-t small .kac-main{display:none}.kpk-n.kpk-up .kfoc-b.kpk-b .kfoc-t small .kac-full{display:block}.kpk-n.kpk-up .kfoc-b.kpk-b .kfoc-t small .kac-lift{display:inline}/* at rest = the main item; lifted = every item whole */
.kpk .kfoc-b.kpk-b .kfoc-t small .kname,.kpk .kfoc-b.kpk-b .kfoc-t small .kname .kti{font-size:inherit!important;line-height:inherit}.kpk .kfoc-b.kpk-b .kfoc-t small .ef.n{color:var(--ink);font-weight:700}
.kpk-n.kpk-up .kfoc-b.kpk-b .kfoc-t small{display:block}
.kpk .kfoc-b.kpk-b .kfoc-t .kfoc-tag{grid-column:1/-1;grid-row:2;display:block;font-style:normal;font-size:var(--kpfs,.66rem);font-weight:700;line-height:1.25;white-space:normal;color:var(--kpk-sub)}.kpk .kfoc-b.kpk-b .kfoc-t .kfoc-tag~small{grid-row:3}.kpk .kfoc-b.kpk-b .kfoc-t .kfoc-tag .ef.g{color:var(--good)}.kpk .kfoc-b.kpk-b .kfoc-t .kfoc-tag .ef.r{color:var(--bad)}.kpk .kfoc-b.kpk-b{grid-template-rows:auto}/* a.tag: the fact line under the name, rows under it */
.kpk.kpk-comp .kfoc-b.kpk-b .kfoc-pic{display:none}.kpk.kpk-comp .kfoc-b.kpk-b{padding-left:9px}.kpk.kpk-comp .kfoc-b.kpk-b .kfoc-t>b{grid-column:1/-1}
.kpk-n.kpk-up{height:auto!important;min-height:var(--kph,58px)}.kpk-n.kpk-up .kfoc-b.kpk-b{height:auto;min-height:var(--kph,58px);padding-top:5px;padding-bottom:5px}.kpk-n.kpk-up .kfoc-t>b{-webkit-line-clamp:unset;max-height:none}.kpk-n.kpk-up .kfoc-t small{max-height:none;white-space:normal}.kpk-n.kpk-up.kpk-sm .kfoc-t small{font-size:var(--kpfs,.66rem)}.kpk-n.kpk-up.kpk-wrap .kfoc-t small{white-space:normal}.kpk-n .kfoc-b.kpk-b .kfoc-t small span.ef.kpk-brk{white-space:normal;overflow-wrap:anywhere}.kpk-n.kpk-up .kfoc-b.kpk-b>small.kfoc-kb .krv .knw.kpk-brk{white-space:normal}/* K-PLAQUE-TONCUT (FOREMAN D 01/12 D-FOCUS-GM-3/5 (d), law 10 «never hidden, never cut»): the last-resort wrap reaches INTO a piece longer than the whole line (kitPlaqueBreak marks only those, short pieces stay whole) — a Tốn piece with its condition note «Lấy của · nặng: Bạc 40 (chưa làm được: …)» was one nowrap span and the lifted plaque cut it («(chưa làm đư…»); the marks stay with their word (.knw nowrap) *//* the small line stays on ONE line; the lifted plaque widens inside the band for it (widen), else steps down, then wraps */
.kpk .kfoc-b.kpk-b>small.kfoc-kb{display:none!important}.kpk-n.kpk-up .kfoc-b.kpk-b>small.kfoc-kb{display:grid!important;grid-column:1/-1;grid-row:4;margin:2px 0 0}.kpk-n.kpk-up .kfoc-b.kpk-b.kfoc-face .kfoc-t small{display:none!important}/* LC51-B union (§98.20b + §98.1 KK93): at rest the KK93 rows (small, row 2–3); LIFTED the §98.20b FACE block (kit .kb grid: odds · Tốn · Được · Mất (· Chứng cứ), one row each) across the whole plaque under the name, and the at-rest rows step aside (never twice) */
.kpk-n.kpk-up .kfoc-b.kpk-b{background:repeating-linear-gradient(115deg,rgba(201,162,74,.05) 0 1px,transparent 1px 4px),linear-gradient(180deg,#fffefa,#fff6e4);border-color:#e3c36a;box-shadow:inset 0 1px 0 #fff,0 8px 14px rgba(70,40,12,.30),0 0 0 1.5px #f1d79a,0 0 16px 3px rgba(241,205,110,.65)}/* lifted = brighter + soft gold glow */
.kpk .kfoc-b.kpk-b.kfoc-off{filter:grayscale(.6);opacity:1}
.kpk .kfoc-b.kpk-b:focus-visible{outline:2px solid #c9a24a;outline-offset:2px}
.kpk .kpk-n.kpk-cf>.kfoc-b.kpk-b{padding-bottom:calc(var(--kpgh,24px) / 2 + 4px)!important}
.kpk>.khconf.kpk-go{position:absolute;z-index:6;display:block;gap:0;pointer-events:auto}.kpk>.khconf.kpk-go[hidden]{display:none!important}
.kpk>.khconf.kpk-go>button.kpk-gob,#modal .dlg>.khconf.khgo>button.khok,.khost>.khconf.khgo>button.khok{width:var(--kpgw,24px)!important;height:var(--kpgh,24px)!important;min-height:0!important;min-width:0!important;border-radius:50%!important;font-size:.95rem!important;font-weight:800!important;line-height:1;display:grid;place-items:center;padding:0!important;margin:0!important;background:#2f8a3e!important;color:#fff!important;border:1px solid #1f6a2c!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 1px 2px rgba(40,25,8,.35)!important}/* the small GREEN ✓ (the kit green of the ✓ chips, khok) in the lifted plaque's top-right corner */
.kpk-n.kpk-up .kfoc-t>b{padding-right:calc(var(--kpgw,24px) + 10px)}.kpk-n.kpk-up .kfoc-t small{margin-top:2px}.kpk-n.kpk-up .kfoc-b.kpk-b .kfoc-t>b{min-height:calc(var(--kpgh,24px) + 8px);display:block}/* KK93: the lifted rows start BELOW the ✓ (top-right), the ✓ never covers a row *//* KK93: the ✓ (top-right) never covers the first row when the name is one line */.kpk .kfoc-b.kpk-b .kfoc-t small .ef.g{color:var(--good)}.kpk .kfoc-b.kpk-b .kfoc-t small .ef.r{color:var(--bad)}.kpk .kfoc-b.kpk-b .kfoc-t small .ef.t{color:var(--ink);font-weight:600}.kpk .kpk-n.kpk-up .kfoc-b.kpk-b .kfoc-t>b{-webkit-line-clamp:unset;max-height:none;overflow:visible}/* lifted: the whole name shows (beats the closed plaque's 2/3-line clamp) *//* the title never runs under the ✓; the small line starts below it */
.kdim-d{filter:brightness(var(--kdb,.7)) saturate(var(--kds,.75))!important}
.kdim-c{transform-origin:50% 100%}
`;document.head.appendChild(css);
}catch(e){console.error("jkpick",e)}})();
/* §98.21 kitSilkCard · THẺ LỤA CARD FACE (KK53 silk tokens; KIT_REQUESTS L173 (2) «Kho bài», E2-N15-PHUC; owner OD 27/11 ~01:40Z «thẻ lụa» + ~02:15Z
   4 grades «frame tone ngà / bạc / vàng / ngọc»): the ONE face of a held card (Kho bài list, «Rút bài đầu mùa», a crisis card head). PURE DISPLAY — every
   word and row comes from the host (law 4: no number of its own). o = {name, fam:"cong|thu|thoi|hm|an", famN, grade:"pham|luong|thuong|tuyet", gradeN,
   tag («Một lần» / «Thường trực»), at (where it is, e.g. «Trên tay»), atC ("g" = green), rows (kit html, e.g. kitRows([...]) — Giúp / Ai cho / Ghi chú),
   off (dimmed: cannot work now), foot (kit html under the rows: its «Mang theo» / «Cất vào kho» kit buttons)}. kitSilkCards(list) = the kit grid
   (one column on Fold, two on iPad: columns of at least KIT_SILK.col px, law 10). */
const KIT_SILK={col:300};
function kitSilkCard(o){o=o||{};const e=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);const g=/^(pham|luong|thuong|tuyet)$/.test(o.grade)?o.grade:"pham",f=/^(cong|thu|thoi|hm|an)$/.test(o.fam)?o.fam:"cong";
 return `<div class="kslk kslk-${g} kslk-f-${f}${o.off?" kslk-off kitoff":""}" role="group" aria-label="${e([o.name,o.famN,o.gradeN,o.tag].filter(Boolean).join(" · "))}">`
  +`<div class="kslk-h"><span class="kslk-fam" title="${e(o.famN)}">${e(o.famN)}</span><b class="kslk-n kname">${e(o.name)}</b><span class="kslk-g">${e(o.gradeN)}</span></div>`
  +`<div class="kslk-t">${o.tag?`<span class="kslk-tag${/thường trực/i.test(o.tag)?" kslk-keep":""}">${e(o.tag)}</span>`:""}${o.at?`<span class="kslk-at ${o.atC==="g"?"g":"n"}">${e(o.at)}</span>`:""}</div>`
  +(o.rows?`<div class="kslk-b">${o.rows}</div>`:"")+(o.foot?`<div class="kslk-f">${o.foot}</div>`:"")+`</div>`}
function kitSilkCards(list){return `<div class="kslks">${(list||[]).map(x=>typeof x==="string"?x:kitSilkCard(x)).join("")}</div>`}
window.kitSilkCard=kitSilkCard;window.kitSilkCards=kitSilkCards;
(function(){try{const st=document.createElement("style");st.id="kit-silk";st.textContent=`
.kslks{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,${KIT_SILK.col}px),1fr));gap:8px;margin:6px 0}
.kslk{--ks1:#fffaf0;--ks2:#f6ead6;--ksl:#dcc48c;--ksg:#9a7a3a;position:relative;box-sizing:border-box;min-width:0;border-radius:8px;border:1.5px solid var(--ksl);padding:7px 9px 8px;color:#5a4326;
 background:repeating-linear-gradient(115deg,rgba(201,162,74,.07) 0 1px,transparent 1px 4px),linear-gradient(180deg,var(--ks1),var(--ks2));box-shadow:inset 0 1px 0 #fff,inset 0 -1px 0 rgba(201,162,74,.35),0 2px 5px rgba(70,40,12,.22)}
.kslk-pham{--ks1:#fffaf0;--ks2:#f3e7cf;--ksl:#d9c79c;--ksg:#8a6a36}
.kslk-luong{--ks1:#fbfbfa;--ks2:#e9ebec;--ksl:#aab1b8;--ksg:#5d6670}
.kslk-thuong{--ks1:#fff8e3;--ks2:#f5e2a8;--ksl:#c9a24a;--ksg:#8a6514}
.kslk-tuyet{--ks1:#f4fbf7;--ks2:#d6ece2;--ksl:#5f9c86;--ksg:#2f6b56}
.kslk-h{display:flex;align-items:center;gap:7px;min-width:0}
.kslk-fam{flex:0 0 auto;padding:1px 6px;border-radius:4px;border:1px solid #9a2c1c;color:#9a2c1c;background:#fff6ee;font-size:.72rem;font-weight:700;line-height:1.35;white-space:nowrap}
.kslk-f-thu .kslk-fam{border-color:#2f4f7a;color:#2f4f7a;background:#f2f6fb}.kslk-f-thoi .kslk-fam{border-color:#3c6b32;color:#3c6b32;background:#f3f8ef}
.kslk-f-hm .kslk-fam{border-color:#8a6514;color:#8a6514;background:#fff8e3}.kslk-f-an .kslk-fam{border-color:#9a3a5c;color:#9a3a5c;background:#fbf1f4}
.kslk-n{flex:1 1 auto;min-width:0;color:#7a2a1c;font-size:.98rem;line-height:1.2;overflow-wrap:anywhere}
.kslk-g{flex:0 0 auto;font-size:.74rem;font-weight:700;color:var(--ksg);border-bottom:1.5px solid var(--ksl);line-height:1.3;white-space:nowrap}
.kslk-t{display:flex;flex-wrap:wrap;gap:5px;margin:4px 0 2px}
.kslk-tag,.kslk-at{font-size:.72rem;line-height:1.35;padding:0 6px;border-radius:9px;border:1px solid var(--ksl);background:rgba(255,255,255,.55);white-space:nowrap}
.kslk-tag.kslk-keep{border-style:double;border-width:3px;padding:0 5px;line-height:1.1}
.kslk-at.g{color:#3c6b32;border-color:#3c6b3288}
.kslk-b{margin-top:3px}.kslk-b .kb,.kslk-b .krows{margin:0}
.kslk-f{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
.kslk.kslk-off{filter:saturate(.55);opacity:.78}
`;document.head.appendChild(st)}catch(e){}})();
try{if(typeof KIT_SAMPLES!=="undefined")KIT_SAMPLES.push({id:"§98.21",title:"kitSilkCard · mặt thẻ lụa của lá bài (Kho bài): bốn phẩm Phàm · Lương · Thượng · Tuyệt = ngà · bạc · vàng · ngọc, dấu họ, nhãn Một lần / Thường trực",where:"Kho bài, Rút bài đầu mùa, thẻ lá bài lúc nguy",
 html:()=>kitSilkCards([["pham","cong","Công","Phàm","Lời gièm đúng lúc","Một lần","Trên tay","g"],["luong","thu","Thủ","Lương","Thái hậu đang thương","Thường trực","Mang theo",""],["thuong","thoi","Thời cơ","Thượng","Quen lối Kính sự phòng","Thường trực","Trong kho",""],["tuyet","hm","Hộ mệnh","Tuyệt","Miễn tử kim bài","Một lần","Trong kho",""]].map(([grade,fam,famN,gradeN,name,tag,at,atC],i)=>({grade,fam,famN,gradeN,name,tag,at,atC,off:i===2,rows:typeof kitRows==="function"?kitRows([["Giúp","Khi bị vu cáo: khả năng giữ mình cao hơn"],["Ai cho","Thái hậu"]]):""})))})}catch(e){}
