
/* ================= j59: true human proportions on the stage; she is marked by a halo, not by size ================= */
/* Every full-body figure on the stage (her own #mefig and the people tokens) is sized by its VISIBLE body: the opaque
   bounding box of each fig-*.webp is read once through a canvas and cached, so empty margins in the art never change
   anyone's height. Adult women share one head-to-feet height, men are 7% taller, children shorter by age. Feet stand on
   one floor line. Her figure keeps the same height as everyone else and gets a thin outline glow in her rank colour instead (gentle pulse
   only when "Hiệu ứng hình" is on and the system does not ask for reduced motion). */
/* KIT · rank colour palette: the values live ONLY in j1 (RCOL / MRCOL / ERCOL / RCOL_COLD / KIT_ROLE); this module just reads them. Families:
   Đáp ứng nâu xám, Thường tại xanh lục, Quý nhân xanh lam, Tần hồng phấn, Phi tím, Quý phi đỏ, Hoàng quý phi cam, Hoàng hậu vàng; lãnh cung #cfd3d8 */
(function(){
const J59BB={},J59W={};
/* figure body box: the kit measurement (kitFigBody, jkit) — J59BB stays as the read cache other modules use */
function j59bb(src,cb){if(J59BB[src])return J59BB[src];const v=kitFigBody(src,()=>{J59BB[src]=kitFigBody(src);if(cb)cb()});if(v)J59BB[src]=v;return v}
const j59bt=b=>kitFigTop(b);/* review/fig-headtop: head top (jkit kitFigTop), never the crown / hairpin top */
function j59age(p){try{const w=typeof figWho==="function"?figWho(p):p&&(p.ref||p);const a=w&&w.age;return typeof a==="number"?a:20}catch(e){return 20}}
function j59fac(src,p){return KIT_FIG.fac(src,j59age(p))}
let j59q=0;function j59sched(){if(j59q)return;j59q=requestAnimationFrame(()=>{j59q=0;j59lay()})}
/* KIT · rank halo colour: one source for "her rank colour" = RCOL (j1, same list the rank badges/frames use); lãnh cung = pale grey */
function j59srv(){try{return typeof isSrv==="function"&&isSrv()}catch(e){return false}}
function haloColor(){try{if(S&&S.out)return RCOL_COLD;if(j59srv())return kitServCol("maid",S.srv.rk||0)||"#9aa3a8";const k=S&&S.rank!=null?S.rank:0;return(typeof RCOL!=="undefined"&&RCOL[k])||"#f0d070"}catch(e){return"#f0d070"}}
window.haloColor=haloColor;
/* scene name tags: title/role (small, on top) above the name, from the game's own ladders */
function j59esc(t){return String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function j59title(p){try{if(!p)return"";/* act-card3 (MAIN 208 KIT GAP «kitNameTag(S.emp) draws an EMPTY plate»): the court's own records (not stage tokens) read their role too */if(S&&p===S.emp)return"Hoàng thượng";if(S&&p===S.thO)return"Thái hậu";if(p===S)return j59srv()?SRK.maid[S.srv.rk||0]||"Cung nữ":rkOfFace("consort",S)[1];let k=p.kind;if(k==="srv"&&["emp","ty","hh"].includes(p.sk))k=p.sk;
 if(k==="ksp")return"Tổng quản Kính sự phòng";if(k==="peddler")return"Thái giám Nội vụ phủ";if(k==="fallen"&&!p.ref)return"Phế phi";if(k==="min"&&p.ref)return(typeof TDOFF!=="undefined"&&TDOFF[p.ref.c])||p.ref.c||"Quan";
 if(k==="emp")return"Hoàng thượng";if(k==="th")return"Thái hậu";if(k==="hh")return"Hoàng hậu";
 if(k==="kid"){const c=p.ref||{};return c.sex==="m"?"Hoàng tử":"Công chúa"}
 if(k==="ty")return"Thái y";const w=typeof figWho==="function"?figWho(p):(p.ref||p);if(!w)return"";
 if((typeof rivals!=="undefined"&&rivals||[]).includes(w))return rkOfFace("consort",w)[1];
 const C=S.court||{};if(w===C.ty)return"Thái y";
 if(w===S.maid)return kitMaidTitle(w);if(w.role&&SRK[w.role])return srkName(w);
 if(w===C.tq)return"Tổng quản thái giám";if(w===C.ksp||w===C.ped)return"Thái giám";
 if((S.men||[]).includes(w)){if(w.rw==="thái y")return"Thái y";return w.role||w.rw||""}
 return w.role&&typeof w.role==="string"&&w.role.length<28?w.role:""}catch(e){return""}}
function j59known(p){try{if(typeof kitKnown!=="function")return true;const w=p===S?S:typeof figWho==="function"?figWho(p):p&&(p.ref||p);return kitKnown(w,p)!==false}catch(e){return true}}
/* KIT · title colours: MRCOL/ERCOL (set at the top of this module), Emperor imperial gold, Thái hậu deep amber, others slate */

const J59C=KIT_ROLE;
function j59col(p){try{if(p===S)return haloColor();const k=p&&p.kind;if(k==="emp")return J59C.emp;if(k==="th")return J59C.th;if(k==="hh")return RCOL[7];
 const w=typeof figWho==="function"?figWho(p):(p.ref||p);if(!w)return J59C.slate;
 if((typeof rivals!=="undefined"&&rivals||[]).includes(w))return w.out?RCOL_COLD:RCOL[w.queen?7:w.rank]||J59C.slate;
 if(w===S.maid||w.role==="maid")return kitServCol("maid",srk(w))||MRCOL[1];
 if(w.role==="eunuch"||w===(S.court||{}).tq||w===(S.court||{}).ksp||w===(S.court||{}).ped)return ERCOL[w.role==="eunuch"?srk(w):3]||ERCOL[1];
 return w.hcol||w.houseCol||J59C.slate}catch(e){return J59C.slate}}
function j59tagHTML(p,name){let t=j59title(p);const kn=j59known(p),c=j59col(p);const T=x=>`<span class="j59t" style="--tc:${c};--rt:${typeof kitRankTone==="function"?kitRankTone(x,c):c}">${j59esc(x)}</span>`;
 name=String(name==null?"":name);if(t&&name!==t&&name.indexOf(t+" ")===0)name=name.slice(t.length+1);
 if(!kn)return T(t||"Người lạ").replace('class="j59t"','class="j59t j59only"')/* act-card3 (OD 29/11 ~19:34Z): a stranger's plate = her role word alone, never a «???» name line */;
 if(t&&(t===name||!name.trim()))return T(t).replace('class="j59t"','class="j59t j59only"')/* act-card3: no name to print = the title plate alone, never an empty name line */;return(typeof kitTitlePlate==="function"?kitTitlePlate(kitTitleWorn(p),{id:false}):"")+(t?T(t):"")+`<span class="j59n${p===S?" kmy":""}" style="--tc:${c}">${j59esc(name)}</span>`}
/* strangers: grey full-body silhouette from the kit when the asset exists, else a grey blur of their own figure */
const J59U={};function j59unkSrc(g){const u=`img/kit/unknown-fig-${g}.webp`;if(J59U[g]===undefined){J59U[g]=null;const im=new Image();im.onload=()=>{J59U[g]=u;j59sched()};im.onerror=()=>{J59U[g]=false};im.src=u}return J59U[g]}
function j59unk(b,p,im){const s0=im.getAttribute("src")||"";const g0=kitSilG(p),g1=kitPhFigG(s0),g=/unknown-fig-k\./.test(s0)?"k":g0==="e"||g1==="e"||/unknown-fig-e\./.test(s0)?"e":g0==="m"||g1==="m"||/unknown-fig-m\./.test(s0)?"m":"f";const u=j59unkSrc(g);
 if(u){b.classList.remove("j59unk");if(im.getAttribute("src")!==u)im.src=u}else b.classList.add("j59unk")}
/* fig-label: the kit's ONE shrink rule for a stage title line — it is one line, never wraps to a 3rd line; a long merged title ("Cung nữ thân tín tam đẳng") steps its font down until it fits the tag width (floor 9 px) */
function kitFitTitle(L){try{L.forEach(g=>{const t=g.querySelector(".j59t");if(!t||!t.offsetParent)return;t.style.removeProperty("font-size");let fs=parseFloat(getComputedStyle(t).fontSize);const f0=fs;while(t.scrollWidth>t.clientWidth+1&&fs>9){fs-=.5;t.style.setProperty("font-size",fs+"px","important")}})}catch(e){}}
function j59tags(st,tk){const ppl=typeof curPeople==="function"?curPeople():[];const TT=[];
 if(tk)tk.querySelectorAll(".tok").forEach(b=>{const g=b.querySelector(".tag"),p=ppl[+b.dataset.p];if(!g||!p)return;const h=j59tagHTML(p,p.name);if(g.dataset.j59!==h){g.innerHTML=h;g.dataset.j59=h}g.style.setProperty("--tc",j59col(p));g.classList.toggle("j59u",!j59known(p));g.classList.toggle("j59mine",p===S);TT.push(g);const im=b.querySelector(".figimg");if(im){if(!j59known(p))j59unk(b,p,im);else b.classList.remove("j59unk")}});
 /* lag-play: the tooltips read innerText (a layout read) AFTER all the writes: one layout instead of one per person */
 /* oi-render: and inside a render, at its end (jlag2 renderAfter: one layout for every part fit, not one more here) */
 (window.renderAfter||((k,f)=>f()))("j59tt",()=>{const L=TT.filter(g=>g.isConnected);kitFitTitle(L);const V=L.map(g=>g.innerText.replace(/\n/g," · "));L.forEach((g,i)=>{if(g.title!==V[i])g.title=V[i]})});
 const me=document.getElementById("mefig");let mt=document.getElementById("j59metag");
 if(!me){if(mt)mt.remove();return null}
 if(!mt){mt=document.createElement("div");mt.id="j59metag";mt.className="tok j59me";mt.style.visibility="hidden";mt.innerHTML='<span class="tag"></span>';st.appendChild(mt)}
 const g=mt.firstChild,h=j59tagHTML(S,S.name);g.classList.add("j59mine");if(g.dataset.j59!==h){g.innerHTML=h;g.dataset.j59=h}g.style.setProperty("--tc",j59col(S));return mt}
/* selection: the person whose pop card is open (popIdx), or herself after a tap on her figure; one at a time */
let J59ME=false;
function j59sel(st,tk,me){let pi=null;try{pi=typeof popIdx==="number"?popIdx:null}catch(e){}if(pi!=null)J59ME=false;
 if(tk)tk.querySelectorAll(".tok").forEach(b=>b.classList.toggle("j59sel",pi!=null&&+b.dataset.p===pi));
 if(me){me.classList.toggle("j59sel",J59ME);if(!me.dataset.j59c){me.dataset.j59c=1;me.setAttribute("role","button");me.setAttribute("aria-label","Chọn chính mình");
  me.addEventListener("click",e=>{e.stopPropagation();J59ME=!J59ME;try{if(J59ME&&typeof popIdx!=="undefined"&&popIdx!=null){popIdx=null;popMsg="";renderStage();return}}catch(x){}j59sel(st,document.getElementById("tokens"),me)})}}
 else J59ME=false}
/* KIT 33.7 · STAGE SLOT TEMPLATE (owner 11/15 06:55Z, review/stage-slots) — every room / place / home / lãnh cung / co-op stage:
   - a view has the FIXED SLOT TABLE count (KIT 33.12 KIT_SLOTS: one page = 2, iPad spread place = 4); her included; never from art widths (puzzle pieces, owner 16/11 19:54Z).
   - slot i has a FIXED centre: the open floor (stage minus the plaque gutters, minus the page-chip gutters when there are pages)
     is cut into N equal slots, centre i = x0 + w·(i + ½), on every page.
   - every BODY centre (kitFigBody core column) stands on its slot centre, feet on the kit floor line kitSlotFloor (KIT 33.12), at the KIT_FIG scale
     (men ×1.07, children by age); never shrunk, never moved: wide skirts / sleeves may overlap the neighbour's clothing (owner 16/11 19:54Z).
   - the name chip (rank / role over the name, KIT 33.5) is centred on the slot, at most the slot width (it wraps, never cut), all chips on
     one top line under the feet: chips of two slots can never touch.
   - pages: page 1 = her in slot 1 + the first N−1 others; every later page = the next N others (she is NOT shown again).
     The next chip reads "+N" (N = people not shown yet), the back chip "‹"; both stand in their own gutters at the stage's bottom
     corners (the name row), so they never cover a figure or a name.
   - the head count is ONE number (kitHereCount): the stage title, the page chips and the Dư đồ label of the place she stands in. */
function j59person(p){return !!p&&p.kind!=="chest"&&p.kind!=="task"&&!(p.kind==="srv"&&p.sk==="task")}
/* KIT 33.9 head-count icon (owner 17/11 ~14:15Z): the grey GROUP of three (man, woman, child) img/kit/unknown-ico-n.webp (192 px tall, ~145 px wide, ONE file, no srcset so the jcdn CDN fallback works).
   j59ico(h) is the only place that draws it: the swipe-stage "+N" chips (j59chipIco) AND the place header "Ngọc Thanh các [icon] 5" (j59hdrCount) use it. Decorative alt="". */
function j59ico(){return `<img class="j59ico" src="img/kit/unknown-ico-n.webp" alt="" draggable="false">`}window.j59ico=j59ico;
function j59chipIco(n){return j59ico()+`<span class="j59n">+${n}</span>`}
/* place header (every place with people): "Ở đây còn N người." -> [icon] N (the rest of a longer stage line is kept); "Không gặp ai." stays text */
function j59hdrCount(){return;/* place-stage: the plaque is gone; the count chip is a kitStageRail item (jplst.js) */try{const m=document.querySelector("#sc-t .rmsg");if(!m||m.dataset.j59h===m.innerHTML)return;const t=m.innerHTML;const r=/^\s*·?\s*Ở đây (?:có|còn) (\d+) người\.?\s*/.exec(t);if(!r)return;
  m.innerHTML=` <span class="kchip n j59hchip">${j59ico()}<span class="j59n">${r[1]}</span></span>`+(t.length>r[0].length?" · "+t.slice(r[0].length):"");m.classList.add("j59hc");m.setAttribute("aria-label",`Ở đây còn ${r[1]} người`);m.dataset.j59h=m.innerHTML}catch(e){}}
function j59chips(st,R,P,again){/* morechip-fix: placed once now and once more on the next frame, after the side column (k3Stage) has its full height */if(!again)requestAnimationFrame(()=>{try{if(st.isConnected)j59chips(st,R,P,1)}catch(e){}});/* KIT 33.9 swipe stage: P: {pg, pages, before, after, xl, xr}. NO arrow buttons — two "+N" chips in the top corners of the backdrop: LEFT = people already passed (left of the view), RIGHT = people still to come; hidden at 0. Pure kit chip, not tappable (the row is swiped) */
 for(const side of ["l","r"]){let c=st.querySelector(".j59more.j59m"+side);const n=P&&P.pages>1?(side==="r"?P.after:P.before):0;
  if(side==="r"){const hn=n>0?Math.ceil((c?c.getBoundingClientRect().height:0)||44)+10:0;if(st.style.getPropertyValue("--kgrb")!==hn+"px")st.style.setProperty("--kgrb",hn+"px")}
  if(!(n>0)){if(c)c.remove();continue}
  if(!c){c=document.createElement("div");c.className="kchip n j59more j59m"+side;st.appendChild(c)}
  /* morechip-sil (owner 17/11 ~14:05Z): the kit chip shows the grey gender-neutral figure icon + the number (no "+") — ONE kit function j59chipIco(n) for every chip, both corners, all sizes */
  if(c.dataset.n!==String(n)){c.dataset.n=String(n);c.innerHTML=j59chipIco(n)}
  const lab=side==="r"?`${n} người ở bên phải · vuốt sang trái`:`${n} người ở bên trái · vuốt sang phải`;c.setAttribute("aria-label",lab);c.title=lab;
  /* morechip-corners (owner 17/11 13:02Z): the chip is BIG (kit chip size .kbig) and stands in the stage's BOTTOM corner of its own side: LEFT chip = people off the left side (bottom-left),
     RIGHT chip = people off the right side (bottom-right). Never on a side column / rail (it steps beside it), never on a figure's name chip (it steps up above the name row, then beside) */
  c.style.left=c.style.right=c.style.top=c.style.bottom="";c.style.bottom="6px";
  /* morechip-sil: the TRUE corners of the stage (6 px in); the side column / rail only moves the chip BESIDE it (flush against it), never the page gutters */
  if(side==="l")c.style.left="6px";else c.style.right="6px";
  try{const R0=st.getBoundingClientRect();
   const hit=(a,q)=>a.left<q.right-1&&a.right>q.left+1&&a.top<q.bottom-1&&a.bottom>q.top+1;
   for(const e of st.querySelectorAll(side==="r"?"#kshR":"#kshL,.krailb")){if(!e.offsetParent||e.hidden||!e.offsetHeight)continue;const q=e.getBoundingClientRect(),cr=c.getBoundingClientRect();
    if((side==="r"?cr.right>q.left-1:cr.left<q.right+1)&&cr.top<q.bottom+2&&cr.bottom>q.top-2){if(side==="r"){c.style.right=(R0.right-q.left+2).toFixed(0)+"px"}else{c.style.left=(q.right-R0.left+2).toFixed(0)+"px"}}}
   const tags=[...st.querySelectorAll(".tok .tag,#j59metag .tag")].filter(g=>g.offsetParent&&g.getBoundingClientRect().width>2);
   let cr=c.getBoundingClientRect();const over=tags.filter(g=>hit(cr,g.getBoundingClientRect()));
   if(over.length){const top=Math.min(...over.map(g=>g.getBoundingClientRect().top));c.style.bottom=(R0.bottom-top+4).toFixed(0)+"px"}}catch(e){}}}
/* KIT 33.9 SWIPE: drag the row of people left/right (touch or mouse); it follows the finger (translate var --j59dx on the figures, pets, name chips), and on release slides out and the next view slides in
   (transform only, 220 ms; reduced-motion = instant). A drag over 12 px never opens a person's pop-up (click swallowed). */
const J59SW={ms:220,min:56,tap:12};
function j59swipe(st){if(st.__j59sw)return;st.__j59sw=1;let x0=null,y0=0,dx=0,drag=false,id=null;
 const pages=()=>+((st.dataset.j59pg||"").split(",")[1])||1;
 st.addEventListener("pointerdown",e=>{if(e.button>0||st.__j59anim||pages()<2||e.target.closest&&e.target.closest(".kshL,.kshR,.kchip,#tomap"))return;x0=e.clientX;y0=e.clientY;dx=0;drag=false;id=e.pointerId});
 st.addEventListener("pointermove",e=>{if(x0===null||e.pointerId!==id)return;const mx=e.clientX-x0,my=e.clientY-y0;
  if(!drag){if(Math.abs(mx)>J59SW.tap&&Math.abs(mx)>Math.abs(my)*1.2){drag=true;try{st.setPointerCapture(id)}catch(_){}}else return}
  const pg=st.__j59p||0;let v=mx;if((v>0&&pg===0)||(v<0&&pg>=pages()-1))v*=.25;dx=v;st.style.setProperty("--j59tr","none");st.style.setProperty("--j59dx",v.toFixed(1)+"px")});
 const end=e=>{if(x0===null||e&&e.pointerId!==id)return;const was=drag,v=dx;x0=null;drag=false;if(!was)return;st.__j59sup=Date.now();
  if(Math.abs(v)>=J59SW.min&&j59go(st,v<0?1:-1,v))return;st.style.setProperty("--j59tr","translate 160ms ease-out");st.style.setProperty("--j59dx","0px")};
 st.addEventListener("dragstart",e=>{e.preventDefault()});
 st.addEventListener("pointerup",end);st.addEventListener("pointercancel",end);
 st.addEventListener("click",e=>{if(st.__j59sup&&Date.now()-st.__j59sup<350){e.stopPropagation();e.preventDefault();st.__j59sup=0}},true)}
function j59go(st,dir,from){const pg=st.__j59p||0,pages=+((st.dataset.j59pg||"").split(",")[1])||1;if(pg+dir<0||pg+dir>=pages)return false;
 const W=st.clientWidth,rm=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches,ms=rm?0:J59SW.ms;
 const set=(v,t)=>{st.style.setProperty("--j59tr",t?"translate "+t+"ms cubic-bezier(.2,.7,.2,1)":"none");st.style.setProperty("--j59dx",v+"px")};
 st.__j59anim=1;set(-dir*W,ms);
 setTimeout(()=>{st.__j59p=pg+dir;j59lay();set(dir*W,0);void st.offsetWidth;set(0,ms);setTimeout(()=>{st.__j59anim=0;st.style.removeProperty("--j59tr")},ms+20)},ms);return true}
/* owner 11/15 08:00Z: never a mini portrait on the stage — a person without figure art stands as the kit's full-size soft silhouette
   (unknown-fig-f / -m / -k by role, same KIT_FIG scale, men ×1.07) in a slot, with the real name chip (or "Người lạ" while unknown) */
/* review/fig-never-grey (owner 29/11 ~16:45Z: a KNOWN person stood grey with her name after «Tải hết»): the silhouette is ONLY for a person with no
   figure art. A person whose figure exists but whose <img> was dropped (its load failed: j39 / j28 onerror) or not made yet (FIGS not in when the
   stage was built) gets her real figure asked for again here — on every layout (j59sched) and by the 5 s watch below — until it lands; a file the
   CDN says is absent (jcdn: 404/403/410 → onerror) is not asked again for a minute (J59DEAD). The player never has to do anything. */
const J59DEAD=new Map();
function j59want(p){try{if(!p||p.kind==="kid"||p.kind==="chest"||typeof figFor!=="function"||typeof FIGS==="undefined"||!FIGS.length)return"";const s=figFor(p);
 if(!s||/unknown-fig/.test(s))return"";const d=J59DEAD.get(s);if(d&&Date.now()-d<60000)return"";if(window.KCDN&&KCDN.isGone&&KCDN.isGone(s))return"";return s}catch(e){return""}}
function j59real(b,im,src){const md=b.querySelector(".md");im.classList.remove("j59sil");b.classList.remove("j59silt");b.classList.add("fig");if(md)md.style.display="none";
 im.onerror=()=>{J59DEAD.set(src,Date.now());im.remove();b.classList.remove("fig","j59silt");if(md)md.style.display="";j59sched()};im.src=src}
/* owner 11/15 08:00Z: never a mini portrait on the stage — a person without figure art stands as the kit's full-size soft silhouette
   (unknown-fig-f / -m / -k by role, same KIT_FIG scale, men ×1.07) in a slot, with the real name chip (or "Người lạ" while unknown) */
function j59fill(tk){if(!tk)return;const ppl=typeof curPeople==="function"?curPeople():[];
 tk.querySelectorAll(".tok.j59silt").forEach(b=>{const im=b.querySelector("img.j59sil");const src=im&&j59want(ppl[+b.dataset.p]);if(src)j59real(b,im,src)});
 tk.querySelectorAll(".tok:not(.fig)").forEach(b=>{const p=ppl[+b.dataset.p];if(!j59person(p)||b.querySelector(".figimg"))return;
  const src=j59want(p);if(src){const im=document.createElement("img");im.className="figimg";im.alt="";b.insertBefore(im,b.firstChild);j59real(b,im,src);return}
  const g=kitSilG(p);
  const im=document.createElement("img");im.className="figimg j59sil";im.alt="";im.src=`img/kit/unknown-fig-${g}.webp`;
  im.onerror=()=>{im.remove();b.classList.remove("fig","j59silt");const md=b.querySelector(".md");if(md)md.style.display=""};
  const md=b.querySelector(".md");if(md)md.style.display="none";b.insertBefore(im,b.firstChild);b.classList.add("fig","j59silt")})}
/* review/scroll-keep (b): the watch re-lays the stage only when the set of people still missing their figure CHANGED (or a minute passed), never
   again and again for the same missing set; a person with no figure art never counts (j59want ""). */
let j59wSig="",j59wT=0;
setInterval(()=>{try{if(document.hidden)return;const tk=document.getElementById("tokens");if(!tk)return;const ppl=typeof curPeople==="function"?curPeople():[];let sig="";
 for(const b of tk.querySelectorAll(".tok.j59silt,.tok:not(.fig)")){const p=ppl[+b.dataset.p];if(!j59person(p)||b.querySelector(".figimg:not(.j59sil)"))continue;const w=j59want(p);if(w)sig+=b.dataset.p+"="+w+";"}
 if(!sig){j59wSig="";return}const n=Date.now();if(sig===j59wSig&&n-j59wT<60000)return;j59wSig=sig;j59wT=n;j59sched()}catch(e){}},5000);
function j59clear(tk){const st=document.getElementById("stage");try{if(st){st.querySelectorAll(".kspet").forEach(e=>e.remove());delete st.dataset.j59pg;delete st.dataset.j59slots;st.querySelectorAll(".j59more").forEach(c=>c.remove())}}catch(e){}
 if(tk){["left","right","top","bottom","width","height"].forEach(k=>tk.style.removeProperty(k));tk.querySelectorAll(".tok").forEach(t=>{["left","bottom","display","width"].forEach(k=>t.style.removeProperty(k))})}}
/* KIT 33.8: put the stage pets (one <img.kspet> each, static; reused between layouts) at their fixed spot: visible left edge = person's visible right edge - ov x pet width, feet on the floor line */
function j59petPut(st,L,H,fo,pVH){const keep=new Set();
 for(const [r,cx,sw,key] of L){if(!r)continue;const vh=pVH(r,H),ih=vh/Math.max(.05,r.b.b-r.b.t),iw=ih*r.b.ar,vw=iw*(r.b.r-r.b.l);
  /* KIT 33.12 PET SPOT (owner 16/11 19:54Z "exactly ngay cái location đó"): the pet's visible bottom-centre stands on kitPetSpot(slot centre, slot width) — fixed by the OWNER'S SLOT only (never by the owner's art width), feet on the slot floor line, in front of the owner's legs */
  const left=kitPetSpot(cx,sw)-vw/2-iw*r.b.l;const bottom=fo-(1-r.b.b)*ih;
  let im=st.querySelector('.kspet[data-pk="'+key+'"]');if(!im){im=document.createElement("img");im.className="kspet";im.alt="";im.decoding="async";im.draggable=false;im.dataset.pk=key;st.appendChild(im)}
  if(im.getAttribute("src")!==r.a.src){im.setAttribute("src",r.a.src);im.crossOrigin="anonymous"}
  im.dataset.pet=r.a.k;im.dataset.cls=r.a.cls;if(r.a.ph)im.dataset.ph="1";else delete im.dataset.ph;/* ph = PLACEHOLDER picture (no img/pet-stage art for this species yet) */
  im.style.cssText=`left:${left.toFixed(1)}px;bottom:${bottom.toFixed(1)}px;height:${ih.toFixed(1)}px;width:${iw.toFixed(1)}px`;keep.add(im)}
 st.querySelectorAll(".kspet").forEach(e=>{if(!keep.has(e))e.remove()})}
function j59lay(){const st=document.getElementById("stage");if(!st||!S)return;const tk=document.getElementById("tokens");const me=document.getElementById("mefig");
 st.classList.add("j59","j59slot");st.classList.toggle("j59fx",!!(typeof OPT!=="undefined"&&OPT&&OPT.fxon));st.style.setProperty("--halo",haloColor());
 {const au=document.getElementById("j59aura");if(au)au.remove()}j59sel(st,tk,me);
 j59fill(tk);const mt=j59tags(st,tk);
 const toks=tk?[...tk.querySelectorAll(".tok")]:[];if(!me&&!toks.length){j59clear(tk);return}
 const imgs=toks.map(t=>t.classList.contains("fig")?t.querySelector(".figimg"):null).filter(Boolean);
 let wait=false;
 /* review/life-preload-fu (A): a figure whose picture is still on its way (!complete) stands in its slot as the KIT §59.1 silhouette (unknown-fig-f|m, kit core file) laid out with the SILHOUETTE's own body box, exactly like a known person with a real picture; the real picture swaps in on load (j59sched). Only a failed / unmeasured picture still waits hidden (15 s cap below). */
 const wsil=new Map(),whold=new Set();
 for(const im of (me?[me,...imgs]:imgs)){const s=im.getAttribute("src");const g=s&&typeof kitPhFigG==="function"?kitPhFigG(s):"";const sb=()=>{const u=g&&j59unkSrc(g);return u&&j59bb(u,j59sched)};
  if(!im.complete||!im.naturalWidth){if(!im.dataset.j59l){im.dataset.j59l=1;im.addEventListener("load",j59sched)}
   /* a picture that FAILED (error: complete, no width) keeps the silhouette too — never an empty box where a person stands; a retry (jcdn) that lands clears the mark on load */
   const ub=sb();if(ub){wsil.set(im,ub);if(im.complete&&!im.hasAttribute("data-kwait"))im.setAttribute("data-kwait",g)}else wait=true;continue}
  /* arrived but its body box is not measured yet: that ONE figure keeps its slot as the silhouette, hidden (no stretched picture); the others are not held back by it */
  if(s&&!j59bb(s,j59sched)){const ub=sb();if(ub){wsil.set(im,ub);whold.add(im)}else wait=true}}
 for(const im of (me?[me,...imgs]:imgs))im.style.visibility=whold.has(im)?"hidden":"";
 {const now=Date.now();if(wait){if(!st.__j59w0)st.__j59w0=now}else st.__j59w0=0;st.classList.toggle("j59wait",wait&&now-st.__j59w0<15000)}/* a picture that never loads stops hiding the others after 15 s (stage-figsize: the first load after a new build can take 6 s+ on the CDN; an unplaced pile is what the owner saw) *//* KIT 33.12: while pictures still load, nobody stands in an unplaced pile (owner's Fold video: 3 figures on top of each other) */
 if(wait)return;
 const R=st.getBoundingClientRect(),sH=R.height,sW=R.width;if(sH<60||sW<60)return;
 const ppl=typeof curPeople==="function"?curPeople():[];
 const E=toks.map(tok=>{const im=tok.classList.contains("fig")?tok.querySelector(".figimg"):null;const p=ppl[+tok.dataset.p];
  if(im){const s=im.getAttribute("src");const ws=wsil.get(im);return{tok,im,p,tag:tok.querySelector(".tag"),b:ws||J59BB[s],f:j59fac(s,p),ar:ws?ws.ar:im.naturalWidth/im.naturalHeight,ws:!!ws}}
  return{tok,p,tag:tok.querySelector(".tag"),nf:1}});
 const mws=me?wsil.get(me):null,mb=me?mws||J59BB[me.getAttribute("src")]:null,mar=me?(mws?mws.ar:me.naturalWidth/me.naturalHeight):0;
 /* KIT 33.8 STAGE PET: the ONE following pet of each person (kitPetOf: p.pets / p.petOn, already synced in co-op) stands in a fixed spot on that person's right */
 const j59pr=who=>{try{if(who&&who!==S&&!j59known(who))return null;/* r7-r1 review 1: a stranger ("Người lạ" silhouette) never shows a pet — the same known test as the figure (figWho first) */const P=kitPetOf(who);if(!P)return null;const a=kitPetArt(P,j59sched);if(!a)return null;const b=j59bb(a.src,j59sched);return b?{P,a,b}:null}catch(e){return null}};
 const mePet=me?j59pr(S):null;E.forEach(x=>{x.pet=x.im?j59pr(x.p):null});
 const pVH=(r,h)=>r?h*KIT_PET.h[r.a.cls]*r.a.sc:0,pVW=(r,h)=>r?pVH(r,h)*r.b.ar*(r.b.r-r.b.l)/Math.max(.05,r.b.b-r.b.t):0,pEx=(r,h)=>r?pVW(r,h)*(1-KIT_PET.ov):0;
 const cmp=sH<420||sW<520;st.classList.toggle("j59c",cmp);
 const KF=KIT_FIG;
 let topR=8;try{const t=document.getElementById("sc-t");if(t&&t.offsetHeight){const q=t.getBoundingClientRect();if(q.bottom>R.top)topR=Math.max(topR,q.bottom-R.top+4)}}catch(e){}
 topR=Math.min(topR,sH*.12);topR=Math.max(topR,KIT_SLOTS.top||0);
 /* phones (< 600 px, coordinator 11/15): the right chip column (court chips, maid, "Ân sủng ›") folds into ONE compact row along the
    top edge under the place title, and the heads stand under that row — so two slots keep their width and no chip sits on a head */
 const ph=false;st.classList.toggle("j59ph",ph);/* KIT §0: the one-page room = the spread's left page (no phone stage variant) */
 if(ph){try{const t=document.getElementById("sc-t");const tb=t&&t.offsetHeight?t.getBoundingClientRect().bottom-R.top+2:6;st.style.setProperty("--j59kt",Math.max(6,tb).toFixed(0)+"px");
  const kR=document.getElementById("kshR");if(kR&&!kR.hidden&&kR.offsetHeight){const q=kR.getBoundingClientRect();topR=Math.max(topR,Math.min(q.bottom-R.top+4,sH*.3))}}catch(e){}}
 const gL=parseFloat(st.style.getPropertyValue("--kgl"))||0,gR=parseFloat(st.style.getPropertyValue("--kgr"))||0;let rightR=8;
 try{const h2=document.getElementById("hud2");if(!gR&&h2&&h2.offsetHeight&&!h2.classList.contains("khud")){const q=h2.getBoundingClientRect();if(q.bottom>R.top&&q.top<R.bottom&&q.width<sW*.45&&(q.left+q.right)/2>R.left+sW*.5/* button-crawl-fix-3: only a panel on the RIGHT side reserves the right strip */)rightR=Math.max(rightR,R.right-q.left+6)}}catch(e){}
 /* KIT 33: women stand KIT_FIG.h; a taller figure (man ×KIT_FIG.man) is CAPPED under the place ribbon (CAP) — it never shrinks the others */
 let CAP=Infinity;const ef=(x,h)=>Math.min(h*x.f,CAP);
 const imgH=(x,h)=>ef(x,h)/(x.b.b-j59bt(x.b)),boxW=(x,h)=>imgH(x,h)*x.ar;
 const kCL=b=>b.l,kCR=b=>b.r;/* review/stage-slots-fix: the slot box is the figure's WHOLE visible art (kitFigBody l..r, wide sleeves included), centred on the slot; was the torso core, which let robes overlap */
 const coreW=(x,h)=>boxW(x,h)*Math.max(.2,kCR(x.b)-kCL(x.b));
 const meX=me?{f:1,b:mb||{t:0,b:1,l:0,r:1},ar:mar}:null;
 const F=E.filter(x=>!x.nf);const nfW=Math.max(0,...E.filter(x=>x.nf).map(x=>x.tok.offsetWidth));
 const KA=st.__kfa;/* KIT_FLOOR anchor (jk2b kitFloorFit): feet on the painted floor line while the figure keeps its kit height */
 let capOn=(()=>{try{return kitView().pages===2}catch(e){return true}})();/* KIT §33 (canon): the maxPx cap applies to iPad-wide layouts only; Fold / phones keep the full .79 of their taller stage *//* KIT §0: the left page in the spread and the one-page room are the same page */
 let FOX=0;/* fig-tag-chip: floor band the wrapped name tags need (phones: a long rank/plate/name wraps to 4-5 lines) */
 /* owner 18/11 ~03:5xZ: the marker's whole bounce range stays INSIDE the stage frame; every figure shares the ONE H, so a tall stage shrinks all just enough */
 /* KIT §78.y (owner OD 19/11 ~02:05Z): the higher badge line is the MEN's (standard man head top = H × KIT_FIG.man, no crown / hat) + the marks' room (jmark kitMarkRoom), so the ONE H is capped so that line stays inside the frame, for every stage (badges are for everyone, not only her) */
 const meCap=fo=>{try{if(!window.kitMarkRoom)return 1e9;return (sH-fo-kitMarkRoom(KF.h*sH))/Math.max(1,KF.man||1)}catch(e){return 1e9}};
 const size=()=>{const fo=Math.max(kitSlotFloor(sH),FOX);/* KIT 33.12 fixed slot table: ONE floor line per stage height (no name-chip or painted-floor shift), so a person snaps to the same x AND y on every stage / place / room */CAP=sH-fo-topR;return{fo,H:Math.max(sH*.2,Math.min(KF.h*sH,CAP,meCap(fo),(KF.maxPx&&capOn)?KF.maxPx:1e9))}};
 const maxF=Math.max(1,...F.map(x=>x.f));
 const widthFor=(z)=>{let rr=rightR;try{const kR=document.getElementById("kshR");const head=sH-z.fo-Math.min(z.H*maxF,sH-z.fo-topR);/* the right plaque column (court chips, maid, Ân sủng) is reserved when it reaches down to the heads: no face or name is ever under it
    (coordinator 11/15, supersedes "may stand under it"); a column that ends above the heads leaves the full width. Compact stages
    (phone landscape, scaled iPad layout later) keep the old rule. */
   /* review/small-bugs-2 (owner: a second person in lãnh cung hid behind the people panel at 844x390): compact stages reserve it too —
      no figure is ever placed under a stage panel, at any size, in any place */
   if(kR&&!kR.hidden&&kR.offsetHeight){const q=kR.getBoundingClientRect();/* review/stage-side (owner 16/11 fixed slots): the stage area for people = the stage minus the side column, ALWAYS (not only when the column reaches the heads), so the slots never move when the column grows or folds */if((q.left+q.right)/2>R.left+sW*.5){rr=Math.max(rr,R.right-q.left+6);z.rsv=q.bottom-R.top+4<sH-z.fo}}}catch(e){}return rr};
 const NS=kitSlotsN(st)/* KIT 33.12 FIXED SLOT TABLE (owner 16/11 19:54Z + ~20:04Z): the slot count of a view comes from the kit table only (one page = 2: Fold room / Fold place / iPad room page; iPad spread-wide place = 4), never from who stands there */,M=E.length,nAll=M+(me?1:0);
 {}
 const leftFor=(z)=>{let ll=Math.max(8+gL,KIT_SLOTS.rail||0);/* KIT 33.12 rail: the left rail's strip is never a slot (r6 FAIL 1: heads under #krail); fixed, so slots do not move when the rail paints */try{const kr=document.getElementById("krail");if(kr&&kr.parentNode===st&&kr.offsetHeight){const q=kr.getBoundingClientRect();/* button-crawl-fix-3: only a rail on the LEFT side reserves the left strip (as kshL); a rail anywhere else never squeezes the slots to one */if((q.left+q.right)/2<R.left+sW*.5)ll=Math.max(ll,q.right-R.left+5)}}catch(e){}try{const kL=document.getElementById("kshL");const head=sH-z.fo-Math.min(z.H*maxF,sH-z.fo-topR);
   if(kL&&!kL.hidden&&kL.offsetHeight>4){const q=kL.getBoundingClientRect();if(q.bottom-R.top+4>=head&&(q.left+q.right)/2<R.left+sW*.5)ll=Math.max(ll,q.right-R.left+6)}}catch(e){}return ll};
 const FS=st.classList.contains("kplfs");/* KIT 33.10 full-screen place painting (no plaque column) */
 const geo=(N,z)=>{const paged=nAll>N;const CW=0;/* page-chip gutters: 46 px, 34 on phones so two slots still hold a man (KIT 33.7) */const rr=widthFor(z);const lf=leftFor(z);const pL=lf>8+gL,pR=rr>rightR;const x0=lf+CW;/* a reserved right column that ends above the name row holds the "+N" chip under it: no second gutter */const CWR=paged&&z.rsv&&rr>=CW+8?0:CW;const avail=Math.max(40,sW-x0-rr-CWR);/* review/stage-side (owner 16/11): k people stand at 1/(k+1), 2/(k+1)… of the free width, so N people per page need a spacing of avail/(N+1) (1 person = the whole width) */const sw=kitSlotSwE(N,avail);/* KIT 33.7b fixed spots: N equal columns (jkit) — people never overlap, pets may overlap legs */return{N,paged,CW,rr,xl:lf,pL,pR,limL:x0,limR:x0+avail,x0R:CWR?rr:rr-CW,x0,avail,sw}};
 /* a figure fits its slot when its whole visible art (kitFigBody l..r) is within the slot spacing — no neighbour overlap, ever (OD:L1049, KIT 33.7 slot function in jkit) */
 /* review/j59-fix: a slot is never narrower than a name chip (min 60 px + 8): beside a reserved plaque column (844x390, 2-column plaques)
    the page holds fewer people instead of squeezing two into the gap with overlapping names */
 const J59SWMIN=68;
 const mxW=h=>Math.max(me?coreW(meX,h):0,...F.map(x=>coreW(x,h)));/* a pet on the right must end before the right neighbour's art begins: w/2 + pet + widest/2 <= spacing */
 const fits=(g,h,nomin)=>(nomin||g.sw>=J59SWMIN)&&(!me||coreW(meX,h)<=g.sw)&&F.every(x=>coreW(x,h)<=g.sw)&&nfW<=g.sw;
 /* measure EVERY name chip (all pages), not only the page on screen: a hidden chip reads 0 px and the floor band (fo) would shift between pages (reviewer, 844x390 page 3) */
  E.forEach(x=>{x.tok.style.display=""});if(mt)mt.classList.remove("j59off");
  let tagH=Math.max(14,mt&&mt.firstChild?mt.firstChild.offsetHeight:0,...E.map(x=>x.tag?x.tag.offsetHeight:0));
 /* review/stage-side (owner 16/11 fixed slots): a page holds at most as many slots as there are people (2 people = 1/3 · 2/3, not 2 of 3 slots);
    when they do not fit at full height, EVERYONE is scaled down together (same scale, J59HMIN at least) before the page drops a slot */
 let Z=size(),N=NS,G=geo(N,Z);
 /* KIT 33.9 (owner 16/11 18:22Z): people NEVER shrink — a view holds as many as fit at the kit figure height (up to 6), the rest are reached by swiping */
 /* KIT 33.12: NO width test, NO shrink, NO fewer slots — puzzle pieces (owner 19:54Z): a wide skirt / sleeve may overlap the neighbour's clothing, bodies stay on their slot centres */
 /* the name chips are at most one slot wide (they wrap, never cut); measure them at that width, then size the floor band for them */
 st.style.setProperty("--j59sw",Math.max(60,G.sw-8).toFixed(0)+"px");
 G=geo(N,Z);
 {const th=Math.max(0,mt&&mt.firstChild&&!mt.classList.contains("j59off")?mt.firstChild.offsetHeight:0,...E.map(x=>x.tag&&x.tok.style.display!=="none"?x.tag.offsetHeight:0));/* fig-tag-chip: tag top = floor+3, so band >= tag height + 3 + 2 air; only grows past the fixed band when a tag wraps */if(th+5>Z.fo){FOX=Math.ceil(th+5);Z=size();G=geo(N,Z)}}
 const {fo,H}=Z;CAP=sH-fo-topR;
 st.dataset.j59dbg=[N,H.toFixed(0),G.sw.toFixed(0),mxW(H).toFixed(0),mePet?pEx(mePet,H).toFixed(0):0,...F.map(x=>(coreW(x,H)).toFixed(0)+"+"+(x.pet?pEx(x.pet,H).toFixed(0):0))].join(" ");
 /* pages: page 1 = her (slot 1) + N−1 others, then N others per page */
 const first=me?N-1:N;const pages=M<=first?1:1+Math.ceil((M-first)/N);
 const key=(S.place||"")+"@"+E.map(x=>x.im?x.im.getAttribute("src"):"t"+x.tok.dataset.p).join("|")+"#"+N;if(st.__j59k!==key){st.__j59k=key;st.__j59p=0}
 const pg=Math.max(0,Math.min(st.__j59p||0,pages-1));st.__j59p=pg;
 const s0=pg===0?0:first+(pg-1)*N,s1=Math.min(M,pg===0?first:s0+N);
 const showMe=!!me&&pg===0;const vis=E.slice(s0,s1);
 if(me){me.classList.toggle("j59off",!showMe);if(mt)mt.classList.toggle("j59off",!showMe)}
 E.forEach(x=>{x.tok.style.display=vis.includes(x)?"":"none"});
 const persons=E.filter(x=>j59person(x.p)).length,after=E.slice(s1).filter(x=>j59person(x.p)).length,before=E.slice(0,s0).filter(x=>j59person(x.p)).length;
 if(pages>1)st.dataset.j59pg=[pg,pages,s0,s1,M].join(",");else delete st.dataset.j59pg;
 /* fixed slots (owner 16/11): 1 → centre, 2 → 1/3 · 2/3, 3 → 1/4 · 2/4 · 3/4 of the free width (stage minus the side column) */
 const kOn=(showMe?1:0)+vis.length;const cxOf=i=>kitSlotCxE(i,N,G.x0,G.avail);st.dataset.j59free=G.x0.toFixed(1)+","+G.avail.toFixed(1);const floorY=st.clientHeight-fo;st.dataset.kmlH=H.toFixed(1);st.dataset.kmlM=Math.min(H*(KF.man||1),CAP).toFixed(1);st.dataset.kmlF=floorY.toFixed(1);/* KIT §78.y: the one woman body H, the one man body (×KIT_FIG.man, capped under the ribbon like every man) + the floor line (stage px) = what kitMarkLine (jmark) builds the two badge lines from */
 if(tk){tk.style.setProperty("left","0px","important");tk.style.setProperty("right","0px","important");tk.style.setProperty("top","0px","important");tk.style.setProperty("bottom","0px","important");
  ["paddingLeft","paddingRight","paddingBottom","columnGap","justifyContent"].forEach(k=>tk.style[k]="")}
 const centres=[];let slot=0;const usedPets=[];
/* next to a reserved panel the edge figure's core is pulled in so it ends at the panel edge (a wide robe may step over its slot by the
    neighbour allowance, never under a panel — review/small-bugs-2) */
 const inLim=cx=>cx;/* KIT 33.12: a slot never moves (the slots already lie inside the free width between the side columns) */
 const cMid=b=>b.cl!=null&&b.cr>b.cl?(b.cl+b.cr)/2:(kCL(b)+kCR(b))/2;/* the BODY (core column) centre stands on the slot centre, not the sleeve-to-sleeve box (owner: bodies at their own slot centres) */
 const loX=KIT_SLOTS.edge||4,hiX=Math.min(sW-(KIT_SLOTS.edge||4),G.x0+G.avail+6-(KIT_SLOTS.edge||4));/* stage-figsize: visible art never cut by the stage edge nor under the side column (kitSlotIn) */
 if(showMe){const meH=H/(mb.b-j59bt(mb)),meW=meH*mar,meC=(cMid(mb)-.5)*meW;const cx=kitSlotIn(inLim(cxOf(slot++)),meW*(mb.l-cMid(mb)),meW*(mb.r-cMid(mb)),loX,hiX);centres.push(cx);usedPets.push([mePet,cx,G.sw,"me"]);
  me.style.setProperty("height",meH.toFixed(1)+"px","important");if(mws)me.style.setProperty("width",meW.toFixed(1)+"px","important");else me.style.removeProperty("width");me.classList.add("j59sz");
  me.style.left=(cx-meC).toFixed(1)+"px";me.style.bottom=(fo-(1-mb.b)*meH).toFixed(1)+"px";
  if(mt){const g=mt.firstChild;mt.style.left=cx.toFixed(1)+"px";mt.style.top=(floorY+3).toFixed(1)+"px";g.style.translate="";mt.style.visibility="";
   /* her chip on the same top line as every other chip (the holder box may add its own offset) */
   const d=R.top+st.clientTop+floorY+3-g.getBoundingClientRect().top;if(Math.abs(d)>.3)mt.style.top=(floorY+3+d).toFixed(1)+"px"}}
  for(const x of vis){let cx=cxOf(slot++);if(!x.nf){const w0=boxW(x,H);cx=kitSlotIn(cx,w0*(kCL(x.b)-cMid(x.b)),w0*(kCR(x.b)-cMid(x.b)),loX,hiX)}centres.push(cx);const t=x.tok;if(!x.nf)usedPets.push([x.pet,cx,G.sw,"p"+(x.tok.dataset.p||"")]);
  if(x.nf){t.style.left=(cx-t.offsetWidth/2).toFixed(1)+"px";t.style.bottom=fo.toFixed(1)+"px";continue}
  const ih=imgH(x,H),w=boxW(x,H),cw=coreW(x,H);
  x.im.style.setProperty("height",ih.toFixed(1)+"px","important");x.im.style.setProperty("width",x.ws?w.toFixed(1)+"px":"auto","important");
  x.im.style.setProperty("margin-left",(-w*kCL(x.b)).toFixed(1)+"px","important");x.im.style.setProperty("margin-right",(-w*(1-kCR(x.b))).toFixed(1)+"px","important");
  x.im.style.setProperty("margin-bottom",(-(1-x.b.b)*ih).toFixed(1)+"px","important");x.im.classList.add("j59sz");x.im.style.translate="";
  t.style.left=(cx-w*(cMid(x.b)-kCL(x.b))).toFixed(1)+"px";t.style.bottom=fo.toFixed(1)+"px";t.style.zIndex="";if(x.tag)x.tag.style.translate=""}
 st.dataset.j59slots=centres.map(c=>(c+st.clientLeft).toFixed(1)).join(",");st.dataset.j59n=String(N);
 j59petPut(st,usedPets,H,fo,pVH);
 j59chips(st,R,pages>1?{pg,pages,before,after,xl:FS?0:G.xl,xr:FS?0:G.rr,floor:st.clientHeight-fo-4}:null);j59swipe(st);
 kitTagCollide(st);
 st.__j59here=persons}
/* KIT 33.10 STAGE NAME-LABEL COLLISION RULE (KK28, FOREMAN D kit request «iPad Hành sự stage: two figure name labels overlap at the left edge», every stage): two name labels never overlap.
   After the figures are placed (kitSlotIn may push a wide figure away from the stage edge, so neighbouring bodies stand closer than a slot), the visible labels are sorted left to right; a label that overlaps the one
   before it (same line band) slides RIGHT by the overlap + 4 px while it stays inside the stage, the rest slides the one before it LEFT (never past the stage edge); when even that is not enough the later label goes
   down onto the second name row (the same stagger the crowded stage already uses). The shift is the CSS variable --j59tdx on the label (margin-left), recomputed from zero on every layout. */
function kitTagCollide(st){try{const R=e=>e.getBoundingClientRect(),sr=R(st),gap=4;const all=[...st.querySelectorAll("#tokens .tok .tag,#j59metag .tag")];all.forEach(g=>{g.style.removeProperty("--j59tdx");g.style.removeProperty("--j59tdy")});
 const L=all.filter(g=>g.offsetParent&&R(g).width>2&&R(g).height>2&&R(g).right>sr.left&&R(g).left<sr.right).sort((a,b)=>R(a).left-R(b).left);const lo=sr.left+gap,hi=sr.right-gap;
 for(let i=1;i<L.length;i++){const a=R(L[i-1]),b=R(L[i]);if(Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)<=1)continue;const ov=a.right+gap-b.left;if(ov<=0)continue;
  const db=Math.max(0,Math.min(ov,hi-b.right));let da=ov-db;if(da>0)da=Math.max(0,Math.min(da,a.left-lo));
  if(db)L[i].style.setProperty("--j59tdx",db.toFixed(1)+"px");if(da)L[i-1].style.setProperty("--j59tdx",((parseFloat(L[i-1].style.getPropertyValue("--j59tdx"))||0)-da).toFixed(1)+"px");
  if(db+da<ov-.5)L[i].style.setProperty("--j59tdy","26px")}}catch(e){console.error("kitTagCollide",e)}}
window.kitTagCollide=kitTagCollide;
/* KIT element "rank outline": thin edge glow in --halo (her rank colour) along her own figure only; never an aura; pulse only with Hiệu ứng hình and no reduced motion.
   KIT element "selection outline" (.j59sel): brighter warm-white edge glow #fff3c4 on the one person she has selected (popIdx) or on herself (tap her figure); replaces her rank outline while she is selected */
const SG=(a,o)=>`url(#kfa) var(--klf,brightness(1)) var(--kst,) drop-shadow(0 6px 6px #0005) drop-shadow(0 0 1.5px #fff3c4) drop-shadow(0 0 3px #fff3c4) drop-shadow(0 0 ${a}px rgba(255,236,170,${o}))`;
const HG=(a,c)=>`url(#kfa) var(--klf,brightness(1)) var(--kst,) drop-shadow(0 8px 8px #0006) drop-shadow(0 0 ${a}px color-mix(in srgb,var(--halo) ${c}%,transparent))`;
const css=document.createElement("style");css.textContent=`
/* portrait ground classes .rk-c0..c7 are generated from RCOL by the "kit-rk" style in jk4, not typed here */
.stage.j59{--halo:#f0d070}
#popw.j59dock{grid-area:panel;position:relative;z-index:4;min-height:0;min-width:0;display:flex}
#popw.j59dock:empty{display:none}
#popw.j59dock>.pop{position:relative!important;inset:auto!important;flex:1 1 auto;min-width:0;max-height:none!important;overflow:auto!important;margin:0}
.game.maptab #popw.j59dock{display:none}
.stage.j59 .tok.fig{max-width:none!important;flex:0 0 auto!important;min-width:0!important;position:relative;padding:0 2px}
.stage.j59 .tok.fig .figimg.j59sz{max-height:none!important;max-width:none!important}
.stage.j59 .tok.fig .tag{position:absolute;top:100%;left:50%;margin:3px 0 0 0;transform:translateX(-50%);width:max-content;text-align:center;z-index:2}
.stage.j59.j59wait #tokens .tok,.stage.j59.j59wait #mefig,.stage.j59.j59wait #j59metag,.stage.j59.j59wait .kspet{visibility:hidden}
.stage.j59 .j59more{position:absolute;z-index:4;pointer-events:none;font-weight:700;white-space:nowrap}
/* morechip-corners: the big kit chip (KIT 33.9): readable at Fold 755 */
.kchip.j59more{display:flex;align-items:center;gap:3px;font-size:1.05rem;line-height:1.2;padding:3px 9px 3px 6px;border-radius:16px;border-width:2px;margin:0;box-shadow:0 2px 6px rgba(60,30,10,.28);background:#fff8ee}
.kchip.j59more .j59ico{height:1.7rem;width:auto;display:block;flex:none;pointer-events:none;user-select:none}
html body .stage #sc-t h2 .rt1{display:inline-block!important;padding:1px 10px;border:2px solid var(--line,#8a6a3a);border-radius:14px;background:#fff8ee;box-shadow:0 2px 6px rgba(60,30,10,.28);text-shadow:none!important;vertical-align:middle}.rmsg.j59hc{white-space:nowrap!important}.kchip.j59hchip{display:inline-flex;align-items:center;gap:3px;padding:1px 9px 1px 6px;border-radius:14px;border-width:2px;margin:0 0 0 4px;vertical-align:middle;font-size:1rem;font-weight:700;line-height:1.2;background:#fff8ee;box-shadow:0 2px 6px rgba(60,30,10,.28);color:var(--ink,#3a2a1a)}.kchip.j59hchip .j59ico{height:1.5rem;width:auto;display:block;flex:none}
.stage.j59 #mefig,.stage.j59 #j59metag,.stage.j59 #tokens,.stage.j59 .kspet{translate:var(--j59dx,0px) 0;transition:var(--j59tr,none);will-change:translate}
.stage.j59{touch-action:pan-y}
.stage.j59 #mefig,.stage.j59 #tokens img{-webkit-user-drag:none;user-select:none}
.stage.j59 .tok.fig .tag{margin-top:3px!important}
html body #stage.j59 #tokens>.tok .tag,html body #stage.j59 #j59metag .tag{margin-left:var(--j59tdx,0px)!important}html body #stage.j59 #tokens>.tok .tag[style*="--j59tdy"],html body #stage.j59 #j59metag .tag[style*="--j59tdy"]{margin-top:calc(3px + var(--j59tdy))!important}
.stage.j59 .tokens.j59st .tok.fig:nth-child(even) .tag{margin-top:var(--j59m1,26px)!important}
.stage.j59.j59c .tok .tag{font-size:.72rem;line-height:1.2;max-width:8em;padding:1px 6px;background:color-mix(in srgb,var(--tc,#5a6878) 20%,#fffaf0)!important;border-color:color-mix(in srgb,var(--tc,#5a6878) 70%,#fff)!important;color:var(--ink)}
.stage.j59.j59c .tok .tag .j59t{display:none}
.stage.j59.j59c .tok .tag .j59t.j59only,.stage.j59.j59c .tok .tag.j59u .j59t{display:inline;background:none;padding:0;margin:0;font-size:.72rem}
.stage.j59.j59c .tok .tag.j59u .j59n{display:inline;margin-left:.3em}
.stage.j59 .tokens.j59strip{overflow-x:auto;overflow-y:hidden;scrollbar-width:thin;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch}
.stage.j59 .tokens.j59strip{scroll-snap-type:x mandatory}
.stage.j59 .tokens.j59strip>.tok{flex:0 0 auto;scroll-snap-align:start;box-sizing:border-box;display:flex;justify-content:center;align-items:flex-end}
.stage.j59 .tokens.j59strip>.tok.fig .tag{max-width:none}
/* kv3:.kv1 */:where(.kv1) .game:not(.maptab){grid-template-rows:auto minmax(calc(40*var(--kvh,1dvh)),1fr) minmax(0,1fr) auto!important}
/* the stage's bottom wash (::after, #fff6e866) must sit under the people, not over her figure */
.stage.j59::after{z-index:0}
.stage.j59 #mefig{z-index:1}
.stage.j59 .kspet{position:absolute;z-index:2;max-width:none;max-height:none;pointer-events:none;user-select:none;-webkit-user-drag:none;filter:drop-shadow(0 4px 4px #0004)}
.stage.j59.j59fx .kspet{animation:kspetbob 3.4s ease-in-out infinite}
@keyframes kspetbob{0%,100%{translate:0 0}50%{translate:0 -1.5px}}
@media (prefers-reduced-motion:reduce){.stage.j59 .kspet{animation:none!important}}
.stage.j59 .tokens{z-index:1}
.stage.j59 #mefig.j59sz{max-height:none!important}
.stage.j59 #mefig{filter:${HG(5,45)};pointer-events:auto;cursor:pointer}
.stage.j59 #mefig.j59sel,.stage.j59 .tok.fig.j59sel .figimg{filter:${SG(9,.95)}}
.stage.j59 .tok.j59sel:not(.fig) .md{box-shadow:0 0 0 2px #fff3c4,0 0 10px 2px rgba(255,243,196,.9)!important}
.stage.j59 .tok .tag .j59t,.kscn-tag .j59t{display:block;font-size:.66rem;line-height:1.15;font-weight:600;letter-spacing:.01em;color:var(--ink);background:color-mix(in srgb,var(--tc,#5a6878) 22%,#fffaf0);box-shadow:inset 3px 0 0 var(--tc,#5a6878);border-radius:6px;padding:0 4px 0 7px;margin:0 -2px 1px}
.stage.j59 .tok.fig.j59unk .figimg{filter:url(#kfa) grayscale(1) brightness(1.08) contrast(.55) blur(2px) drop-shadow(0 6px 6px #0004)!important}
.stage.j59 .tok.fig.j59unk.j59sel .figimg{filter:url(#kfa) grayscale(1) brightness(1.08) contrast(.55) blur(2px) drop-shadow(0 0 2px #fff3c4) drop-shadow(0 0 7px rgba(255,243,196,.9))!important}
.stage.j59 .tok .tag .j59t.j59only,.kscn-tag .j59t.j59only{font-size:.76rem}
.stage.j59 .tok .tag .j59n,.kscn-tag .j59n{display:block;line-height:1.2}
.stage.j59 .tok.j59me{position:absolute;z-index:2;min-width:0;padding:0;transform:translateX(-50%);pointer-events:none;cursor:default}
.stage.j59 .tok.j59me .tag{width:max-content;text-align:center}
/* review/face-sharp (owner 15/11 "mặt bị mất nét"): NO continuous animation on a people picture. The old idle sway (meidle/figidle,
   scale 1→1.012) and the pulsing halo / selection glow (j59halo / j59selp, animated filter) made the compositor re-sample her picture
   every frame: face detail −8…−13 % (dev/test/face-sharp.js), her face hazy beside a still, crisp maid. Halo and glow stay, static. */
@keyframes j59halo{0%,100%{filter:${HG(4,40)}}50%{filter:${HG(6,52)}}}
@keyframes j59selp{0%,100%{filter:${SG(7,.85)}}50%{filter:${SG(11,1)}}}
/* KIT 33.7 slot template: the people layer covers the stage, every person stands absolutely in a fixed slot (left/bottom from j59lay) */
html body #stage.j59slot #tokens{display:block!important;overflow:visible!important;pointer-events:none;padding:0!important;gap:0!important}
html body #stage.j59slot #tokens>.tok{position:absolute!important;margin:0!important;padding:0!important;pointer-events:auto;min-width:0!important;max-width:none!important;flex:none!important;translate:none!important}
html body #stage.j59slot #tokens>.tok.fig{display:block;line-height:0}
html body #stage.j59slot #tokens>.tok.fig .figimg{display:block;transform:none!important}
html body #stage .tok .tag .j59t,html body #stage #j59metag .tag .j59t{white-space:nowrap;overflow:hidden}
html body #stage.j59slot #tokens>.tok .tag,html body #stage.j59slot #j59metag .tag{width:max-content!important;max-width:var(--j59sw,200px)!important;white-space:normal!important;overflow-wrap:break-word;line-height:1.2!important;translate:none!important}
html body #stage.j59slot #tokens>.tok.fig .tag{top:100%!important;margin-top:3px!important}
html body #stage.j59slot #j59metag{translate:none!important}
html body #stage.j59ph #kshR{top:var(--j59kt,44px)!important;left:6px!important;right:6px!important;width:auto!important;max-width:none!important;min-width:0!important;flex-direction:row;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:3px}
html body #stage.j59ph #kshR .k3cs{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:flex-end;gap:3px}
html body #stage.j59ph #kshR .k3c{width:auto;padding:1px 6px;gap:3px}
html body #stage.j59ph #kshR .k3c .md{display:none}
html body #stage.j59ph #kshR .k3c .k3ct{flex-direction:row;align-items:baseline;gap:4px;white-space:nowrap}
html body #stage.j59ph #kshR .k3p{width:auto}
html body #stage.j59slot #mefig.j59off,html body #stage.j59slot #j59metag.j59off{display:none!important}
html body #stage.j59slot .j59more{transform:none;z-index:4}
.stage.j59 .tok.fig .figimg.j59sil,.ksil{filter:url(#kfa) brightness(1.04) contrast(.8) drop-shadow(0 6px 6px #0003);opacity:1}/* KIT §59.1 stand-in = OPAQUE (owner OD 24/11 ~15:30Z); .ksil = the same look as a kit class for any figure (ring #kar, servants) */
/* her idle sway breathes from the feet: no vertical lift, so her feet stay on the slot floor line with everyone else */
@keyframes meidle{0%,100%{transform:translateX(-50%) scale(1,1)}50%{transform:translateX(-50%) scale(1,1.012)}}`;document.head.appendChild(css);
/* the person card (#popw) docks in the lower panel area (a side sheet beside the stage on wide screens), so the stage
   figures stay visible and the selected one glows; clicks inside it still go to the stage's own handler */
function j59dock(){try{const pw=document.getElementById("popw"),pn=document.getElementById("panel");if(!pw||!pn||pw.classList.contains("j59dock"))return;
 pn.parentNode.insertBefore(pw,pn);pw.classList.add("j59dock");
 pw.addEventListener("click",e=>{const st=document.getElementById("stage");const f=st&&st.onclick;if(typeof f==="function")f.call(st,e)})}catch(e){}}
j59dock();
/* ---------- PERSONAL NAMES (owner 11/15 07:30Z): a post is never a name. Line 1 of the chip = the post ("Tổng quản Kính sự phòng"),
   line 2 = a real personal name. Court officers without one get a stable cổ trang name, unique in this life, saved in S.court (old saves
   get theirs on the first render after loading); the stage, the person card and every dialog read the same p.name. ---------- */
function j59gen(kind){return nmNew(kind)}/* one name core (jname.js) */
function j59CourtNames(){/* was a second global kitNames (j65 owns that name for log lines and won, so court officers were never named; review/pick-hint-r1) */try{const C=S&&S.court;if(!C)return;
 if(C.tq&&!C.tq.pn){const n=String(C.tq.name||"").replace(/^Tổng quản\s+(thái giám\s+)?/i,"").trim();C.tq.pn=n&&n.split(" ").length>=2?n:j59gen("eunE")}
 if(C.ksp&&!C.ksp.pn)C.ksp.pn=j59gen("eunE");
 if(C.ped&&!C.ped.pn){const n=String(C.ped.name||"");C.ped.pn=n&&!/^Thái giám|Tổng quản/.test(n)?n:j59gen("eunE")}
 if(C.ty&&!C.ty.pn)C.ty.pn=nmNew("doc",{sur:"Trương"});
 if(C.lcf&&C.lcf.pn&&!S.lcfPn)S.lcfPn=C.lcf.pn;if(C.lcf)delete C.lcf;if(!S.lcfPn)S.lcfPn=nmNew("f",{sur:"Tần"});/* the cold-palace stand-in is "Phế phi họ Tần" (jly) */
 /* the post stays in c.n; c.name becomes the personal name, so every reader (cards, the name table of j79, texts) sees the same name */
 for(const k of ["tq","ksp","ped","ty"])if(C[k]&&C[k].pn&&C[k].name!==C[k].pn)C[k].name=C[k].pn;
 const V=S.visit;if(V&&V.people)for(const p of V.people){if(!p)continue;const k=p.kind==="srv"?p.sk:p.kind;
  if(k==="ksp"&&C.ksp&&!p.ref)p.name=C.ksp.pn;else if(k==="peddler"&&C.ped&&!p.ref)p.name=C.ped.pn;else if(k==="ty"&&C.ty)p.name=C.ty.pn;else if(k==="fallen"&&!p.ref)p.name=S.lcfPn}}catch(e){}}
window.j59CourtNames=j59CourtNames;window.j59gen=j59gen;/* D4 npc-death: jmort names a replacement officer with the same rule */
/* ---------- ONE HEAD COUNT (owner 11/15 06:55Z): kitHereCount() = the OTHER people (not her, not a chest or an errand) on the stage
   of the place she stands in. The stage title ("Ở đây còn N người"), the page chips and the Dư đồ label of that place all read it;
   Dư đồ counts other people only (her own place wears her own mark). ---------- */
function kitHereCount(){try{const V=S&&S.visit;if(!V||V.k!==S.place)return 0;return (V.people||[]).filter(j59person).length}catch(e){return 0}}
window.kitHereCount=kitHereCount;
function kitHereMsg(){try{const V=S&&S.visit;if(!V)return;const m=String(V.msg||"").trim();const n=kitHereCount();
 /* a longer stage line that starts with the count ("Ở đây còn N người. Càn Ninh cung: …") keeps its text, its count follows the stage (people ledger:
    the record can bring people in after the line was written) */
 if(m&&!/^(Ở đây (có|còn) \d+ người\.?|Không gặp ai\.?)$/.test(m)){if(/^Ở đây (có|còn) \d+ người\./.test(m)&&n)V.msg=m.replace(/^Ở đây (có|còn) \d+ người\./,`Ở đây còn ${n} người.`);return}
 V.msg=n?`Ở đây còn ${n} người.`:"Không gặp ai."}catch(e){}}
const r0=renderStage;renderStage=function(){j59CourtNames();kitHereMsg();const r=r0.apply(this,arguments);try{j59lay()}catch(e){}j59hdrCount();return r};
/* every module has wrapped countAt by the time the game runs: the outermost wrap answers her own place from the stage itself */
/* the maid road (j42 srvVisitOf) fills a place by its own rules: the same rules count its other places for the Dư đồ, so the
   number on the map is the number she meets on arrival (audit: dev/test/stage-counts.js) */
function j59srvCount(k){const W=S.where||{},m=srvM();let n=0;if(k==="tgk")return 0;
 if(k==="home"){const mk=m&&palaceOf(m);if(W.emp===mk)n++;if(m&&srvWhere(m)===mk)n++;n+=Math.min(4,(m&&m.staff||[]).length);return n}
 if(W.emp===k)n++;n+=Math.min(4,liveRivals(true).filter(v=>srvWhere(v)===k).length);
 if(k[0]==="r"||k==="kn"){const hd=accHostK(k);n+=Math.min(2,(hd&&hd.staff||[]).length)}if(k==="tyv")n++;
 const MW=S.menW||{};for(const x of srvMen())if(MW[x.id]===k)n++;
 try{if(typeof menRoad==="function"&&menRoad())for(const c in (S.minW||{}))if(S.minW[c]===k)n++}catch(e){}return n}
setTimeout(()=>{try{const c0=countAt;countAt=function(k){try{if(S&&S.visit&&k===S.place&&S.visit.k===k)return kitHereCount();if(typeof isSrv==="function"&&isSrv())return j59srvCount(k);
  /* her palace: arriving there shows homePeople() (maid + children) — a visitor parked on "home" in S.where is not on that stage (reviewer: 2→1) */
  if(k==="home"&&!S.out&&typeof homePeople==="function")return homePeople().filter(j59person).length}catch(e){}return c0.apply(this,arguments)}}catch(e){}},0);
try{const st=document.getElementById("stage");if(st&&window.ResizeObserver)new ResizeObserver(j59sched).observe(st)}catch(e){}
addEventListener("resize",j59sched);
window.j59lay=j59lay;
window.j59tagHTML=j59tagHTML;window.j59title=j59title;window.j59known=j59known;/* act-card3: kitNameTag (jkitsel) reads the title + knowledge here; before it fell back to «Tú nữ» for every stranger (RV-208 FAIL 2) */window.j59col=j59col;window.j59fac=j59fac;
})();
