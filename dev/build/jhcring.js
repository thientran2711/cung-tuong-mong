/* ================= jhcring: HẬU CUNG TAB = VÒNG NGƯỜI (owner OD 29/11 ~20:05Z, line 2831/2832 of OWNER_DECISIONS; worker HC-RING) =================
   «… cái tab hậu cung … làm giống như cái tab Dư đồ … màn hình sân khấu to … không còn hiện cái nút thường nữa mà là sẽ hiện cái vòng người … những cái tab ở trên như là
   chí tôn nè, phi tần nè, cung nhân, bấm vô cái tab nào thì sẽ hiện ra cái vòng người của cái nhóm đó.»
   Glue only — nothing here draws or holds a number:
   (1) the Hậu cung group tabs (Chí tôn · Phi tần · Nam nhân · Cung nhân, the game's own sub-tab keys court · rv · men · staff) open the kit ring (kitRing §104, PICKER mode)
       of that group on the big stage (kitScene = the place painting, like Dư đồ); the kit ring tabs = those group tabs (only the ones the sub-tab bar shows).
       The people + order = the group's own pager list (recorded in window.__kringPG on every render by the record-only pager hook below; jkring wiring B that used to record it
       was removed by KK85, owner 29/11 ~17:50Z — the strip itself stays the kit LIST) — the same list as the old strip.
   (2) front tap = focus: the RIGHT board (kit thẻ gỗ, kitPick) =
       · she is WITH that person now (same place, law 6b) → the person's REAL acts, the Dư đồ board itself (dfData: Giao thiệp · Mưu kế · Hại người · Trừng phạt …), run by dfRun;
       · otherwise → «Tìm gặp» / «Ghé cung» (the existing jkpp / ACT-MOVE sources kppSrc, same words, odds word and khắc) — acts happen where the person is (OD 27/11 ~00:42Z).
   (3) LEFT info panel of the person (Thiện · Oán · Ghen …) = KIT REQUEST K-RING-INFO (dev/kit/KIT_REQUESTS.md): the ring focus has no left pane yet.
       Until the kit keeper builds it, the ring ✕ opens the person's info card (the old view of the same tab, kitPP tabs Thông tin · Thói quen · Giao tình).
   (4) crowded groups (owner 20:12Z + 20:13Z): the ONE shared cap of KK89b (kitWheelFits / BAL.kring.maxWheel: Fold 7, iPad 12); over it = vòng nhóm (rank-ordered groups ≤ cap,
       even sizes), «Xem từng người» = that group's ring, ✕ = back to the groups.
   (5) each group tab has its own backdrop slot (HC_BG; Foreman C paints img/hc-bg-<key>.webp; placeholder = her palace hall).
   Off under robots (window.__bot) / window.__kringOff / window.__hcRingOff, while a frame (Q) or #modal is up, or when the kit ring is missing.
   ====================================================================================================================================================== */
(function(){
/* RV-208: record-only pager hook (no markup change): every pager(key, items) with person items keeps {items, mk} in window.__kringPG[key] for hcOpen */
const PGI=window.__kringPG=window.__kringPG||{};
if(typeof pager==="function"){const pg0=pager;pager=window.pager=function(key,items,mk){try{if(items&&items.length&&items.every(t=>t&&t.p&&typeof t.p==="object"))PGI[key]={items,mk};else delete PGI[key]}catch(e){}return pg0.apply(this,arguments)}}

const HCR=window.HCR={keys:["court","rv","men","staff"],off:{},busy:0,last:""};
function hcCan(){try{return typeof kitRing==="object"&&KIT_RING.wire&&!window.__bot&&!window.__kringOff&&!window.__hcRingOff&&typeof S!=="undefined"&&S&&!S.dead&&!S.mg&&
 !(typeof Q!=="undefined"&&Q.length)&&typeof tab!=="undefined"&&HCR.keys.includes(tab)&&!HCR.off[tab]&&document.getElementById("modal").hidden}catch(e){return false}}
/* the group tabs the game's own sub-tab bar shows right now (label = its own word) */
function hcTabs(){const ks=typeof kgKeys==="function"&&typeof KG!=="undefined"&&KG.hc?kgKeys("hc").filter(k=>HCR.keys.includes(k)):HCR.keys;const out=[];
 for(const k of ks){const b=document.querySelector(`#tabs [data-tab="${k}"]`);if(!b)continue;const lb=(b.dataset.l0||b.dataset.kl0||b.textContent||"").replace(/\s+/g," ").trim();
  out.push({k,label:lb,on:k===tab,bg:hcBg(k),fn:()=>{HCR.off={};tab=k;try{render()}catch(e){console.error("hcRing tab",e)}}})}return out}
/* the person's kind for the ACT-MOVE / jkpp sources */
/* RV-208 fix 2 (law 6b, real people): the Chí tôn pager items are stand-ins {kind:"emp"} / {kind:"th"} (jhc courtTabHTML) — map them to the REAL S.emp / S.thO
   (ref), so the ring shows his real name plate + rank, the left pane reads the real person, and the board asks the real person's sources (Tìm gặp / reach) */
function hcReal(p){try{if(p&&!p.ref){if(p.kind==="emp"&&S.emp)return Object.assign({},p,{hcRef:S.emp});if(p.kind==="th"&&S.thO)return Object.assign({},p,{hcRef:S.thO})/* hcRef, not ref: the kit name plate of a {kind} stand-in is the one the stage draws («Hoàng thượng»); kitNameTag(S.emp) is empty */}}catch(e){}return p}
const hcV=p=>p&&p.hcRef?p.hcRef:p&&p.ref?p.ref:p;
function hcKind(p){p=hcV(p);try{if(p===S.emp)return"emp";if(S.thO&&p===S.thO)return"th";if(p===S.maid)return"maid";if(typeof rivals!=="undefined"&&rivals.includes(p))return"rv"}catch(e){}return"p"}
/* she is with that person now: index in the place's people (the Dư đồ board reads this index) */
function hcHere(p){try{p=hcV(p);if(!S.visit)return -1;const P=curPeople();return P.findIndex(x=>x&&(x===p||x.ref===p||(p===S.emp&&x.kind==="emp")||(S.thO&&p===S.thO&&x.kind==="th")))}catch(e){return -1}}
/* the two route plaques from the kit sources (kppSrc: ACT-MOVE hook first, else seeBtn / scoutBtn / visitBtn / courtMeet) — never a typed number */
function hcRoute(p){p=hcV(p);const r=(typeof kppSrc==="function"?kppSrc({v:p,kind:hcKind(p)}):null)||["",""];const out=[];
 [["tim","Tìm gặp",r[0],false],["ghe","Ghé cung",r[1],true]].forEach(([id,n,src,alt])=>{const h=typeof kppBtn==="function"?kppBtn(src,n,alt):"";if(!h)return;
  const t=document.createElement("div");t.innerHTML=h;const b=t.querySelector("button");if(!b)return;const sm=b.querySelector("small");const why=b.disabled?((b.querySelector(".kwhy")||{}).textContent||"").trim():"";
  const parts=sm?sm.textContent.split("·").map(s=>s.trim()).filter(Boolean):[];const kh=parts.find(s=>/khắc$/.test(s))||"";const word=(typeof KIT_ODDS!=="undefined"?parts.find(s=>KIT_ODDS.includes(s)):"")||"";
  out.push({id,n,pic:(kitRing.actPic&&kitRing.actPic(n))||"",word,ton:kh,off:b.disabled,why,info:parts.filter(s=>s!==kh&&s!==word).join(" · "),html:h})});return out}
/* REACH (owner OD 29/11 ~20:15Z, BAL.reach): she is NOT with the person → the board = «Đi gặp» (Tìm gặp · Ghé cung) + «Từ xa» (XA acts, live now) + «Sai người»
   (QUA NGƯỜI acts, live now) + «Khi gặp mặt» (GẦN acts → tap = «Tìm gặp») + «Tại cung nàng» (GẦN·CUNG acts → tap = «Ghé cung»). Each plaque = the act's own
   name, odds word, khắc and cost, the same functions the old card used (rvGroups j15: ACT[k].ok / actOdds / harmK / fmt); law 4: nothing typed here. */
function hcActPl(v,i,k,mode,H){const R=BAL.reach;const isE=R.e.includes(k);
 if(isE){if(!(S.rank>=7))return null;const n={judge:"Xử tội",conf:"Tịch thu trang sức",reward:"Ban thưởng",pardon:"Ân xá",cutpay:"Khất bổng"}[k];const K=BAL.ag.hh.kh;
  return {id:mode+":e:"+k,n,word:"",ton:K+" khắc",off:!!whyTime(K),why:whyTime(K)||""}}
 const a=ACT[k];if(!a)return null;let ok=false;try{ok=a.ok(S,v)}catch(e){}if(a.kid&&!ok)return null;
 const hk=typeof harmK==="function"?harmK(v,k):BAL.time.cost.harm;let o=null;try{o=a.o?actOdds(S,v,k):null}catch(e){}
 const why=mode==="go"?"":(whyTime(hk)||(S.confined&&typeof CRIME!=="undefined"&&CRIME.includes(k)?"đang cấm túc: cung bị canh giữ":"")||(!ok?(a.x||"chưa đủ điều kiện"):""));
 let c="";try{c=String(fmt(a.c)||"").replace(/<[^>]*>/g,"").replace(/\s+/g," ").trim()}catch(e){}
 /* KIT §98.1 ACT CARD (KK93): the plaque reads its Tốn / Được / Mất rows from the act's OWN card button (rvButtons j6, button[data-a=k]) — nothing typed here */
 const sb=H&&H.querySelector(`button[data-a="${k}"]`);
 return {id:mode+":a:"+k,n:a.n,src:sb?sb.outerHTML:undefined,pic:(kitRing.actPic&&kitRing.actPic(a.n))||"",word:o!=null&&mode==="go"?"":(o!=null?KIT_ODDS[oddsLv(oddsCl(o))]:""),ton:[hk+" khắc",c].filter(Boolean).join(" · "),off:!!why,why,
  info:mode==="tim"?"phải gặp mặt: chạm = Tìm gặp":mode==="ghe"?"phải tới cung nàng: chạm = Ghé cung":""}}
/* the four board tabs of the Dư đồ board; the other kit categories fold into them (Triều chính / Tranh sủng / Buôn bán / Học tập = schemes, Chăm con = harm to her child) */
const HC_TABS4=["Giao thiệp","Mưu kế","Hại người","Trừng phạt"],HC_CATMAP={"Chăm con":"Hại người"};
function hcActs(x){const p=hcV(x.p),i=hcHere(p);
 if(i>=0){let G=[];try{G=(dfData(i)||[]).filter(g=>g.acts&&g.acts.length).map(g=>({k:g.k,n:g.n,acts:g.acts.map(a=>Object.assign({},a,{id:"d:"+a.id}))}))}catch(e){console.error("hcRing acts",e)}if(G.length)return G}
 const route=hcRoute(p);const G=[];if(route.length)G.push({k:"go",n:"Đi gặp",acts:route});
 const ri=typeof rivals!=="undefined"?rivals.indexOf(p):-1;
 if(ri>=0&&p.alive&&!p.out&&!(typeof sameHouse==="function"&&sameHouse(S,p))){const R=BAL.reach;const H=document.createElement("div");try{H.innerHTML=typeof rvButtons==="function"?rvButtons(p,ri):""}catch(e){}const L=(ks,m)=>ks.map(k=>hcActPl(p,ri,k,m,H)).filter(Boolean);
  const tim=route.find(a=>a.id==="tim"&&!a.off),ghe=route.find(a=>a.id==="ghe"&&!a.off);
  /* grouped like the Dư đồ board (owner «giao tiếp · mưu kế · trừng phạt»): the act's own kit category (kitActCat → KIT_CAT), XA / QUA live, GẦN / CUNG lead to the route */
  const all=[...L(R.xa,"run"),...L(R.qua,"run"),...(tim?L(R.gan,"tim"):[]),...(ghe?L(R.cung,"ghe"):[])];const by={},order=[];
  all.forEach(a=>{let c="";try{c=(typeof kitActCat==="function"&&kitActCat(a.n))||""}catch(e){}let cn=(typeof KIT_CAT!=="undefined"&&KIT_CAT[c]&&KIT_CAT[c][0])||"Mưu kế";if(!HC_TABS4.includes(cn))cn=HC_CATMAP[cn]||"Mưu kế";if(!by[cn])by[cn]=[];by[cn].push(a)});
  HC_TABS4.filter(n=>by[n]).forEach(n=>order.push(n));order.forEach((n,j)=>G.push({k:"c"+j,n,acts:by[n].sort((x,y)=>(x.id.startsWith("run")?0:1)-(y.id.startsWith("run")?0:1))}))}
 if(!G.length)return [{id:"none",n:"Lúc này chưa gặp được",word:"",ton:"",off:true,why:"chưa rõ nơi ở"}];return G}
/* the LEFT info pane (KIT §104.6 K-RING-INFO, kit rows only: kpmain / kpbars / fbar / feel): who, how she and the person stand (Thiện · Oán both ways), Ghen, nết, where */
function hcInfo(p){try{const v=hcV(p);if(!v)return"";const esc=t=>String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
 const known=!(typeof kitKnownName==="function"&&!kitKnownName(v))&&!(typeof j59known==="function"&&!j59known(v));const rk=hcRankW(v),nm=`<div class="kpmain"><b>${esc(known?(v.name||p.name||""):"Chưa rõ tên")}</b>${rk?`<small>${esc(rk)}</small>`:""}</div>`;const rows=[];
 if(v===S.emp)rows.push(`<div><span class="rlab">Sủng:</span> <span class="ef g">${S.sung}</span>${fbar(S.sung,0,100,true)}</div>`);
 else if(typeof aff==="function"){try{rows.push(`<div><span class="rlab">Ngươi với người ấy:</span> ${feel(aff(S,v),oan(S,v))}</div>`,`<div><span class="rlab">Người ấy với ngươi:</span> ${feel(aff(v,S),oan(v,S))}</div>`)}catch(e){}}
 if(typeof rivals!=="undefined"&&rivals.includes(v)){rows.push(`<div><span class="rlab">Ghen</span> <span class="ef ${(v.ghen||0)>30?"r":"n"}">${Math.round(v.ghen||0)}</span>${fbar(v.ghen||0,0,100,false)}</div>`);
  try{rows.push(`<div><span class="rlab">Tính nết:</span> ${trLine(v)}</div>`)}catch(e){}
  try{rows.push(`<div><span class="rlab">Nơi ở:</span> ${together(S,v)?"đang cùng chỗ với ngươi":locKnown(v)?esc(placeName(locKnown(v)))+" (buổi này)":"không rõ"}</div>`)}catch(e){}}
 return nm+`<div class="kpbars">${rows.join("")}</div>`}catch(e){console.error("hcRing info",e);return""}}
/* a route plaque = the source button itself, clicked where its handler listens (the jkpp card button lives in .pc → the ACT-MOVE capture handler reads it there) */
function hcRunRoute(src){try{let host=document.getElementById("hcr-src");if(!host){host=document.createElement("div");host.id="hcr-src";host.className="pc";host.hidden=true;(document.getElementById("panel")||document.body).appendChild(host)}
 host.innerHTML=src;const b=host.querySelector("button");if(b)b.click();host.remove()}catch(e){console.error("hcRing route",e)}}
/* (5) per-tab backdrop SLOT (owner OD 29/11 ~20:08Z «Chí Tôn … nền của Chí Tôn … cung nhân là cái nền phải hợp với cung nhân»): art = Foreman C,
   target files img/hc-bg-<key>.webp (court · rv · men · staff = Chí tôn · Phi tần · Nam nhân · Cung nhân); until they land = her palace hall (placeholder) */
const HC_BG={court:"phi-tan-cung",rv:"phi-tan-cung",men:"phi-tan-cung",staff:"phi-tan-cung"};HCR.bg=HC_BG;
function hcBg(k){const f=HC_BG[k];if(!f)return"";const u="img/"+f+".webp";return typeof IMG_U==="function"?IMG_U(u):u}
/* (4) ring cap per device = the ONE shared knob of KK89b (kitWheelFits / BAL.kring.maxWheel {kv1 Fold, kv2 iPad}); over it = vòng nhóm (rank-ordered groups ≤ cap) */
function hcCapN(){try{const M=BAL.kring&&BAL.kring.maxWheel;if(M==null)return 0;if(typeof M==="number")return M;const kv=document.documentElement.classList.contains("kv2")?"kv2":"kv1";return M[kv]||0}catch(e){return 0}}
function hcFits(n){try{if(typeof kitWheelFits==="function")return !!kitWheelFits(n)}catch(e){}const c=hcCapN();return !c||n<=c}
function hcRankW(p){let t="";try{if(typeof rivals!=="undefined"&&rivals.includes(p))t=p.queen?"Hoàng hậu":RANKS[p.rank].n;else if(typeof j59title==="function")t=j59title(p)||""}catch(e){}
 return String(t).replace(/<[^>]*>/g,"").trim().split(/\s+/).slice(0,2).join(" ")}/* the rank word of the name plate, first two words (Quý phi · Cung nữ · Thái giám) */
function hcChunks(items){const c=hcCapN()||items.length,n=Math.ceil(items.length/c),per=Math.ceil(items.length/n),out=[];/* even groups (never 7 + 1) */
 for(let k=0;k<items.length;k+=per){const L=items.slice(k,k+per).map((t,j)=>({t,i:k+j}));const a=hcRankW(L[0].t.p),z=hcRankW(L[L.length-1].t.p);out.push({name:a&&z&&a!==z?a+" – "+z:(a||z||""),L})}return out}
/* (6) RANK LEVEL (owner OD 30/11 ~02:15Z «Tab hậu cung,, khi chọn vòng người, tôi muốn phi tần hiện theo vòng nhóm theo phẩn bậc, mỗi phẩm bậc là 1 nhóm, chọn vào chỉ hiện
   những người phẩm đó, đỡ phải xoay tìm vòng vòng»): on the Phi tần tab the ring's FIRST level = one slot per phẩm bậc that has people (RANKS order, Hoàng hậu first; plate = the
   rank word, line = «N người», her own rank «· bậc của ngươi»; empty ranks never stand); «Xem từng người» → only that rank's people (≤ the WHEEL CAP per view: a bigger rank =
   even groups of that rank first); «Tất cả bậc» tab / ✕ → back to the ranks. A slot shows at most BAL.hcring.rankShow figures of the rank (law 4). One rank only → no rank level. */
const HC_RANKED=["rv"];
/* the rank of a consort = the game's own rkOf (j-core: queen → 7); one in lãnh cung / gone stands in her own slot after the ranks (the plate words the game already uses) */
function hcRankK(p){try{if(typeof rivals!=="undefined"&&rivals.includes(p)){if(!p.alive)return -3;if(p.out)return -2;return typeof rkOf==="function"?rkOf(p):(p.queen?RANKS.length-1:(p.rank|0))}}catch(e){}return -4}
function hcMyK(){try{return typeof rkOf==="function"?rkOf(S):(S.rank|0)}catch(e){return -1}}
function hcRanks(items){const by=new Map();items.forEach((t,i)=>{const k=hcRankK(t.p);const w=k>=0?(RANKS[k]||{}).n||"":k===-2?"Lãnh cung":k===-3?"Đã khuất":(hcRankW(t.p)||"Khác");const id=k>=0?"r"+k:"o:"+w;
  if(!by.has(id))by.set(id,{id,k,ks:[k],name:w,L:[]});by.get(id).L.push({t,i})});
 const R=[...by.values()].sort((a,b)=>b.k-a.k);const c=hcCapN();/* more ranks than the wheel holds (Fold 7 of 8): the two lowest neighbours share a slot «A – B» */
 while(c&&R.length>c){let j=-1;for(let q=R.length-2;q>=0;q--)if(R[q].k>=0&&R[q+1].k>=0){j=q;break}if(j<0)break;const a=R[j],b=R.splice(j+1,1)[0];
  a.L=a.L.concat(b.L);a.ks=a.ks.concat(b.ks);a.id+="+"+b.id;a.name=a.name.split(" – ")[0]+" – "+b.name.split(" – ").pop()}
 const my=hcMyK();R.forEach(r=>{r.mine=r.ks.includes(my)});return R}
function hcRankLine(r){return r.L.length+" người"+(r.mine?" · bậc của ngươi":"")}
function hcOpen(){if(HCR.busy||!hcCan()||kitRing.cur)return;hcArm();const G=(window.__kringPG||{})[tab];if(!G||!G.items||!G.items.length)return;
 const key=tab,bg=hcBg(key),tabs=hcTabs(),ch=HCR.chunk||(HCR.chunk={}),rk=HCR.rk||(HCR.rk={});
 if(HC_RANKED.includes(key)&&!window.__hcRankOff){const RK=hcRanks(G.items);if(RK.length>1){const sel=RK.find(r=>r.id===rk[key]);
  const done=R=>{HCR.busy=0;if(!R)return;if(R!==kitRing.cur)return;if(typeof tab==="undefined"||tab!==key||!hcCan()){kitRing.close(true);return}hcMark(R,key)};
  const allT=tabs.concat([{label:"Tất cả bậc",on:false,fn:()=>{rk[key]=null;ch[key]=null;HCR.off={};try{render()}catch(e){}}}]);
  if(!sel){rk[key]=null;ch[key]=null;HCR.busy=1;const N=(BAL.hcring&&BAL.hcring.rankShow)||1;
   Promise.resolve(kitRing.open({groups:RK.map(r=>({name:r.name,line:hcRankLine(r),people:r.L.slice(0,N).map(x=>hcReal(x.t.p))})),bg,tabs,
    gacts:gi=>[{id:"in",n:"Xem từng người",pic:(kitRing.actPic&&kitRing.actPic("Xem"))||"",word:"",ton:"",off:false,why:"",info:RK[gi]?hcRankLine(RK[gi]):""}],
    onGroupPick:gi=>{if(RK[gi]){rk[key]=RK[gi].id;ch[key]=null}setTimeout(hcAfter,60)},
    onClose:()=>{HCR.off[key]=1;try{render()}catch(e){}}})).then(done).catch(e=>{HCR.busy=0;console.error("hcRing ranks",e)});HCR.rankSet=RK;return}
  const back=()=>{rk[key]=null;ch[key]=null;setTimeout(hcAfter,60)};HCR.rankSet=RK;
  if(!hcFits(sel.L.length)){const C=hcChunks(sel.L.map(x=>x.t)).map(g=>({name:g.name,L:g.L.map(y=>sel.L[y.i])}));
   if(ch[key]==null||!C[ch[key]]){HCR.busy=1;Promise.resolve(kitRing.open({groups:C.map(g=>({name:g.name,line:g.L.length+" người",people:g.L.map(x=>hcReal(x.t.p))})),bg,tabs:allT,
     gacts:gi=>[{id:"in",n:"Xem từng người",pic:(kitRing.actPic&&kitRing.actPic("Xem"))||"",word:"",ton:"",off:false,why:""}],onGroupPick:gi=>{ch[key]=gi;setTimeout(hcAfter,60)},
     onClose:back})).then(done).catch(e=>{HCR.busy=0;console.error("hcRing rank group",e)});return}
   return hcPeople(key,C[ch[key]].L,bg,allT,()=>{ch[key]=null;setTimeout(hcAfter,60)})}
  return hcPeople(key,sel.L,bg,allT,back)}}
 if(!hcFits(G.items.length)){const C=hcChunks(G.items);
  if(ch[key]==null||!C[ch[key]]){HCR.busy=1;/* vòng nhóm: one slot per group, «Xem từng người» opens that group's ring */
   Promise.resolve(kitRing.open({groups:C.map(g=>({name:g.name,line:g.L.length+" người",people:g.L.map(x=>hcReal(x.t.p))})),bg,tabs,
    gacts:gi=>[{id:"in",n:"Xem từng người",pic:(kitRing.actPic&&kitRing.actPic("Xem"))||"",word:"",ton:"",off:false,why:""}],onGroupPick:gi=>{ch[key]=gi;setTimeout(hcAfter,60)},
    onClose:()=>{HCR.off[key]=1;try{render()}catch(e){}}})).then(R=>{HCR.busy=0;if(!R)return;/* RV-208 fix 5 (race): kitRing.open is async (figure decode); if she left this Hậu cung tab (or a frame came up) while it loaded, the late ring must not stay over the new tab — it would block the place's own crowd ring (goTo tick sees kitRing.cur) */if(R!==kitRing.cur)return;if(typeof tab==="undefined"||tab!==key||!hcCan()){kitRing.close(true);return}hcMark(R,key)}).catch(e=>{HCR.busy=0;console.error("hcRing group",e)});return}
  return hcPeople(key,C[ch[key]].L,bg,tabs,()=>{ch[key]=null;setTimeout(hcAfter,60)})}
 return hcPeople(key,G.items.map((t,i)=>({t,i})),bg,tabs,()=>{HCR.off[key]=1;try{render()}catch(e){}})}
function hcPeople(key,L,bg,tabs,onClose){const people=L.map(x=>hcReal(x.t.p)),idx=L.map(x=>x.i),pg=(typeof PG!=="undefined"&&PG[key])||0,at=Math.max(0,idx.indexOf(pg));HCR.busy=1;
 const route={};
 Promise.resolve(kitRing.open({people,idx,at,bg,tabs,
  info:p=>hcInfo(p),acts:x=>{const A=hcActs(x);(Array.isArray(A)?A:[]).forEach(g=>(g&&g.acts?g.acts:[g]).forEach(a=>{if(a&&a.html)route[x.i+":"+a.id]=a.html}));return A},
  onPick:(i,id,p)=>{try{if(typeof PG!=="undefined")PG[key]=i}catch(e){}
   if(/^d:/.test(id)){const k=hcHere(p);if(k>=0){try{dfRun(k,id.slice(2))}catch(e){console.error("hcRing act",e)}}setTimeout(hcAfter,400);return}
   const m=/^(run|tim|ghe):(a|e):(\w+)$/.exec(id);
   if(m){if(m[1]==="run"){const ri=rivals.indexOf(hcV(p));try{if(ri>=0){if(m[2]==="e")empAct(ri,m[3]);else doorFireAct(ri,m[3])}}catch(e){console.error("hcRing reach act",e)}}
    else{const src=route[i+":"+m[1]];if(src)hcRunRoute(src)}setTimeout(hcAfter,400);return}
   const src=route[i+":"+id];if(src)hcRunRoute(src);setTimeout(hcAfter,400)},
  onClose})).then(R=>{HCR.busy=0;if(!R)return;/* RV-208 fix 5 (race): kitRing.open is async (figure decode); if she left this Hậu cung tab (or a frame came up) while it loaded, the late ring must not stay over the new tab — it would block the place's own crowd ring (goTo tick sees kitRing.cur) */if(R!==kitRing.cur)return;if(typeof tab==="undefined"||tab!==key||!hcCan()){kitRing.close(true);return}hcMark(R,key)}).catch(e=>{HCR.busy=0;console.error("hcRing open",e)})}
/* after every render: on a Hậu cung group tab → its ring; leaving the Hậu cung tabs → the ring this file opened closes, the «card view» choice resets */
function hcAfter(){try{if(typeof tab==="undefined")return;hcWatch();if(!HCR.keys.includes(tab)){HCR.off={};HCR.rk={};HCR.chunk={};const R=kitRing.cur;if(hcIs(R))kitRing.close(true);return}
 const R=kitRing.cur;if(hcIs(R)&&hcKey(R)!==tab)kitRing.close(true);else if(hcIs(R)&&hcFrameUp())kitRing.close(true);if(!kitRing.cur)setTimeout(hcOpen,0)}catch(e){console.error("hcRing after",e)}}
HCR.open=hcOpen;HCR.after=hcAfter;HCR.ranks=hcRanks;HCR.acts=hcActs;HCR.here=hcHere;
if(typeof render==="function"){const r0=render;render=window.render=function(){const x=r0.apply(this,arguments);hcAfter();return x}}
/* the ring holds only while no frame is up: a frame (Q / #modal) opening closes the Hậu cung ring (never a ring over a frame); the frame ending re-checks */
/* B-UNION-1 (Foreman B ruling 02/12 ~14:22Z, law 3 «a dead card under the picker»; coop thin-g wk 3: «Tuần mới» #modal up WITH the picker still live over it):
   the hidden-flip observer alone missed frames (a #modal shown by another path / a new #modal element / a frame that came up while the picker was opening).
   ONE rule, checked on every path: a frame is up (#modal shown without kring-held) ⇒ the Hậu cung picker closes (toasts — result card, Tin báo — sit on top and keep it). Checked by the
   observer (hidden + class), after every render (hcAfter) and by a light guard tick from a picker's opening until it is gone, so the late finish of an opening can never leave it on. */
function hcFrameUp(){try{const m=document.getElementById("modal");if(m&&m.classList.contains("kring-held"))return false;/* a card the ring holds on purpose (jkring DAYQ-RING / jdayq gate c) */
 return !!(m&&!m.hidden&&m.getClientRects().length)}catch(e){return false}}
/* RV-17 REVIEW 18 (F6 under load): the picker is known as OURS from the moment its open resolves — a WeakMap ring → tab key (HCM), not only R.hc —
   and the frame check runs AT the mark itself: a card already up when the late ring lands closes it at once (no timer window). hcIs(R) = an hc picker
   (R.hc or marked); hcKey(R) = its tab. The guard, the #modal observer, hcAfter and the tick all read hcIs, so a picker whose .hc is not set yet / was
   lost is still closed under a frame, and the tick never self-clears while such a ring is up. */
const HCM=new WeakMap();function hcIs(R){return !!(R&&(R.hc||HCM.has(R)))}function hcKey(R){return R?(R.hc||HCM.get(R)||null):null}
function hcMark(R,key){R.hc=key;HCM.set(R,key);if(hcFrameUp())kitRing.close(true)}
function hcGuard(){try{const R=kitRing.cur;if(hcIs(R)&&hcFrameUp()){kitRing.close(true);return true}}catch(e){}return false}
HCR.frameUp=hcFrameUp;HCR.guard=hcGuard;HCR.is=hcIs;
/* keeper 23 OK (no polling while nothing is open): the guard tick runs ONLY from a picker's opening (hcOpen) until no hc picker is open or opening;
   the #modal observer is (re)attached after every render (hcAfter), so a replaced #modal element is watched too */
let hcMo=null,hcMel=null,hcT=0;
function hcWatch(){try{const m=document.getElementById("modal");if(!m||m===hcMel)return;if(hcMo)hcMo.disconnect();hcMel=m;hcMo=new MutationObserver(()=>{try{if(m.hidden)setTimeout(hcAfter,120);else hcGuard()}catch(e){}});hcMo.observe(m,{attributes:true,attributeFilter:["hidden","class"]})}catch(e){}}
function hcArm(){if(hcT)return;hcT=setInterval(()=>{try{const R=kitRing.cur;if(!hcIs(R)&&!HCR.busy){clearInterval(hcT);hcT=0;return}hcGuard()}catch(e){clearInterval(hcT);hcT=0}},400)}
HCR.arm=hcArm;HCR.armed=()=>!!hcT;hcWatch();
})();
