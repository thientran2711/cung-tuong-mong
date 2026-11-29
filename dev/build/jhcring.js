/* ================= jhcring: HẬU CUNG TAB = VÒNG NGƯỜI (owner OD 29/11 ~20:05Z, line 2831/2832 of OWNER_DECISIONS; worker HC-RING) =================
   «… cái tab hậu cung … làm giống như cái tab Dư đồ … màn hình sân khấu to … không còn hiện cái nút thường nữa mà là sẽ hiện cái vòng người … những cái tab ở trên như là
   chí tôn nè, phi tần nè, cung nhân, bấm vô cái tab nào thì sẽ hiện ra cái vòng người của cái nhóm đó.»
   Glue only — nothing here draws or holds a number:
   (1) the Hậu cung group tabs (Chí tôn · Phi tần · Nam nhân · Cung nhân, the game's own sub-tab keys court · rv · men · staff) open the kit ring (kitRing §104, PICKER mode)
       of that group on the big stage (kitScene = the place painting, like Dư đồ); the kit ring tabs = those group tabs (only the ones the sub-tab bar shows).
       The people + order = the group's own pager list (jkring wiring B records it in window.__kringPG on every render) — the same list as the old strip.
   (2) front tap = focus: the RIGHT board (kit thẻ gỗ, kitPick) =
       · she is WITH that person now (same place, law 6b) → the person's REAL acts, the Dư đồ board itself (dfData: Giao thiệp · Mưu kế · Hại người · Trừng phạt …), run by dfRun;
       · otherwise → «Tìm gặp» / «Ghé cung» (the existing jkpp / ACT-MOVE sources kppSrc, same words, odds word and khắc) — acts happen where the person is (OD 27/11 ~00:42Z).
   (3) LEFT info panel of the person (Thiện · Oán · Ghen …) = KIT REQUEST K-RING-INFO (dev/kit/KIT_REQUESTS.md): the ring focus has no left pane yet.
       Until the kit keeper builds it, the ring ✕ opens the person's info card (the old view of the same tab, kitPP tabs Thông tin · Thói quen · Giao tình).
   (4) crowded groups: BAL.kring.hcMax (law 4) = the largest group shown as a ring; a bigger group keeps the old strip + card (KK89 «≤7 ring else grid» answer = one number).
   Off under robots (window.__bot) / window.__kringOff / window.__hcRingOff, while a frame (Q) or #modal is up, or when the kit ring is missing.
   ====================================================================================================================================================== */
(function(){
const HCR=window.HCR={keys:["court","rv","men","staff"],off:{},busy:0,last:""};
function hcCan(){try{return typeof kitRing==="object"&&KIT_RING.wire&&!window.__bot&&!window.__kringOff&&!window.__hcRingOff&&typeof S!=="undefined"&&S&&!S.dead&&!S.mg&&
 !(typeof Q!=="undefined"&&Q.length)&&typeof tab!=="undefined"&&HCR.keys.includes(tab)&&!HCR.off[tab]&&document.getElementById("modal").hidden}catch(e){return false}}
/* the group tabs the game's own sub-tab bar shows right now (label = its own word) */
function hcTabs(){const ks=typeof kgKeys==="function"&&typeof KG!=="undefined"&&KG.hc?kgKeys("hc").filter(k=>HCR.keys.includes(k)):HCR.keys;const out=[];
 for(const k of ks){const b=document.querySelector(`#tabs [data-tab="${k}"]`);if(!b)continue;const lb=(b.dataset.l0||b.dataset.kl0||b.textContent||"").replace(/\s+/g," ").trim();
  out.push({k,label:lb,on:k===tab,fn:()=>{HCR.off={};tab=k;try{render()}catch(e){console.error("hcRing tab",e)}}})}return out}
/* the person's kind for the ACT-MOVE / jkpp sources */
function hcKind(p){try{if(p===S.emp)return"emp";if(S.thO&&p===S.thO)return"th";if(p===S.maid)return"maid";if(typeof rivals!=="undefined"&&rivals.includes(p))return"rv"}catch(e){}return"p"}
/* she is with that person now: index in the place's people (the Dư đồ board reads this index) */
function hcHere(p){try{if(!S.visit)return -1;const P=curPeople();return P.findIndex(x=>x&&(x===p||x.ref===p))}catch(e){return -1}}
/* the two route plaques from the kit sources (kppSrc: ACT-MOVE hook first, else seeBtn / scoutBtn / visitBtn / courtMeet) — never a typed number */
function hcRoute(p){const r=(typeof kppSrc==="function"?kppSrc({v:p,kind:hcKind(p)}):null)||["",""];const out=[];
 [["tim","Tìm gặp",r[0],false],["ghe","Ghé cung",r[1],true]].forEach(([id,n,src,alt])=>{const h=typeof kppBtn==="function"?kppBtn(src,n,alt):"";if(!h)return;
  const t=document.createElement("div");t.innerHTML=h;const b=t.querySelector("button");if(!b)return;const sm=b.querySelector("small");const why=b.disabled?((b.querySelector(".kwhy")||{}).textContent||"").trim():"";
  const parts=sm?sm.textContent.split("·").map(s=>s.trim()).filter(Boolean):[];const kh=parts.find(s=>/khắc$/.test(s))||"";const word=(typeof KIT_ODDS!=="undefined"?parts.find(s=>KIT_ODDS.includes(s)):"")||"";
  out.push({id,n,pic:(kitRing.actPic&&kitRing.actPic(n))||"",word,ton:kh,off:b.disabled,why,info:parts.filter(s=>s!==kh&&s!==word).join(" · "),html:h})});return out}
function hcActs(x){const p=x.p,i=hcHere(p);
 if(i>=0){let G=[];try{G=(dfData(i)||[]).filter(g=>g.acts&&g.acts.length).map(g=>({k:g.k,n:g.n,acts:g.acts.map(a=>Object.assign({},a,{id:"d:"+a.id}))}))}catch(e){console.error("hcRing acts",e)}if(G.length)return G}
 const R=hcRoute(p);if(!R.length)return [{id:"none",n:"Lúc này chưa gặp được",word:"",ton:"",off:true,why:"chưa rõ nơi ở"}];return R}
/* a route plaque = the source button itself, clicked where its handler listens (the jkpp card button lives in .pc → the ACT-MOVE capture handler reads it there) */
function hcRunRoute(src){try{let host=document.getElementById("hcr-src");if(!host){host=document.createElement("div");host.id="hcr-src";host.className="pc";host.hidden=true;(document.getElementById("panel")||document.body).appendChild(host)}
 host.innerHTML=src;const b=host.querySelector("button");if(b)b.click();host.remove()}catch(e){console.error("hcRing route",e)}}
function hcOpen(){if(HCR.busy||!hcCan()||kitRing.cur)return;const G=(window.__kringPG||{})[tab];if(!G||!G.items||!G.items.length)return;
 const max=(BAL.kring&&BAL.kring.hcMax)||0;if(max&&G.items.length>max)return;/* (4) a crowded group keeps the strip + card */
 const people=G.items.map(t=>t.p),at=(typeof PG!=="undefined"&&PG[tab])||0,key=tab;HCR.busy=1;
 const route={};
 Promise.resolve(kitRing.open({people,at,tabs:hcTabs(),
  acts:x=>{const A=hcActs(x);(Array.isArray(A)?A:[]).forEach(a=>{if(a&&a.html)route[x.i+":"+a.id]=a.html});return A},
  onPick:(i,id,p)=>{try{if(typeof PG!=="undefined")PG[key]=i}catch(e){}
   if(/^d:/.test(id)){const k=hcHere(p);if(k>=0){try{dfRun(k,id.slice(2))}catch(e){console.error("hcRing act",e)}}setTimeout(hcAfter,400);return}
   const src=route[i+":"+id];if(src)hcRunRoute(src);setTimeout(hcAfter,400)},
  onClose:()=>{HCR.off[key]=1;try{render()}catch(e){}}})).then(R=>{HCR.busy=0;if(R)R.hc=key}).catch(e=>{HCR.busy=0;console.error("hcRing open",e)})}
/* after every render: on a Hậu cung group tab → its ring; leaving the Hậu cung tabs → the ring this file opened closes, the «card view» choice resets */
function hcAfter(){try{if(typeof tab==="undefined")return;if(!HCR.keys.includes(tab)){HCR.off={};const R=kitRing.cur;if(R&&R.hc)kitRing.close(true);return}
 const R=kitRing.cur;if(R&&R.hc&&R.hc!==tab)kitRing.close(true);if(!kitRing.cur)setTimeout(hcOpen,0)}catch(e){console.error("hcRing after",e)}}
HCR.open=hcOpen;HCR.after=hcAfter;HCR.acts=hcActs;HCR.here=hcHere;
if(typeof render==="function"){const r0=render;render=window.render=function(){const x=r0.apply(this,arguments);hcAfter();return x}}
/* the ring holds only while no frame is up: a frame (Q / #modal) opening closes the Hậu cung ring (never a ring over a frame); the frame ending re-checks */
{const M=()=>document.getElementById("modal");const w=()=>{const m=M();if(!m)return setTimeout(w,500);new MutationObserver(()=>{try{if(m.hidden)setTimeout(hcAfter,120);else if(kitRing.cur&&kitRing.cur.hc&&!m.classList.contains("kring-held"))kitRing.close(true)}catch(e){}}).observe(m,{attributes:true,attributeFilter:["hidden"]})};w()}
})();
