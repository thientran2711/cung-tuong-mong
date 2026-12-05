/* ================= jact: HÀNH SỰ = VIỆC · HẬU CUNG = AI · DƯ ĐỒ = ĐI ĐÂU (owner-approved split 16/11, wave 1; review/act-dedupe) =================
   ONE HOME PER ACT (dev/review/act-dedupe.md, groups 1-14; before/after table there). Wraps only, loaded last.
   1. Hành sự keeps every daily task (no random 5: the whole pool is dealt; usable in colour, unusable grey; tapping a grey card
      opens the kit popover kpPop with the reason, cardWhy). Study of arts / medicine is NOT in Hành sự (Tài nghệ tab only).
   2. SHARED DOORS: an act reachable from two places is ONE act with ONE lock (doing it in one place greys it in the other
      for the same day / buổi): Thỉnh an Thái hậu / Hoàng hậu (Hành sự + their pop-up), Hối lộ Kính sự phòng (Hành sự + Tổng quản),
      Sai cung nữ đi dò la / Nghe ngóng chung / Trò chuyện với cung nữ (Hành sự + her maid's pop-up).
   3. Dư đồ: every place name carries a purpose icon (kitPlaceIcon, kit icon set ic()); a gold "!" (kitHapMark) marks a place
      with a happening this buổi (≤2, re-rolled each buổi, gone next buổi); arriving there fires it (existing events reused:
      j7 rvquarrel, j72 việc nhờ, j78 intelLearn, the Emperor in the garden). Nội vụ phủ is a place (shop = jinv kitShopNvp + a
      weekly rare item). Faces never on place names (silhouettes only; unchanged).
   Co-op: everything here is her personal state (S.adDoor, S.adHap, S.adRare); no world agency; old saves fill lazily. */
const AD=BAL.ad; /* numbers in BAL (jbal2.js): hapP, hap2, strollP, rareMinGrade */
/* ---------- 1. shared doors ---------- */
const AD_DOOR={/* deck name → [pop-up kind, pop-up option name, scope] */
 "Thỉnh an Thái hậu":["th","Thỉnh an, chép kinh","day"],
 "Thỉnh an Hoàng hậu":["hh","Thỉnh an","day"],
 "Hối lộ Kính sự phòng":["ksp","Đút lót lật thẻ","day"],
 "Sai cung nữ đi dò la":["maid","Sai đi dò la","day"],
 "Nghe ngóng chung":["maid","Nghe ngóng chung","day"],
 "Trò chuyện với cung nữ":["maid","Trò chuyện với cung nữ","buoi"]};
function adStamp(sc){try{return sc==="buoi"?bkey():String(wk())}catch(e){return""}}
function adDoorUsed(n){const d=AD_DOOR[n];if(!d||!S)return false;const m=S.adDoor||{};return m[n]!=null&&m[n]===adStamp(d[2])}
function adDoorMark(n){if(!S||!AD_DOOR[n])return;S.adDoor=S.adDoor||{};S.adDoor[n]=adStamp(AD_DOOR[n][2])}
function adDoorOfPop(kind,on){for(const n in AD_DOOR){const d=AD_DOOR[n];if(d[0]===kind&&d[1]===on)return n}return null}
const AD_DOOR_WHY={th:"đã thỉnh an tuần này",hh:"đã thỉnh an tuần này",ksp:"đã lo việc thẻ bài tuần này",maid:"đã sai nàng việc này"};
/* ---------- 2. what leaves Hành sự (and where it lives now) ---------- */
const AD_OUT=/^(Tự học |Tự luyện |Phát chẩn cho cung nhân$|Tụng kinh, làm việc thiện$|Đánh đàn ở ngự hoa viên$|Chữa bệnh cho con$|Dạy (hoàng tử|công chúa)|Dạy dỗ|Đưa con đến thỉnh an Hoàng thượng$|Luyện cầm kỳ thi họa$|Thưởng cung nữ$)/;
function adSrv(){try{return !!(S&&(S.out||(S.srv&&!S.srv.risen)||(typeof isSrv==="function"&&isSrv())))/* ROLE PARITY: a maid risen to consort has the consort doors (was: any S.srv) */}catch(e){return false}}
/* maid acts dealt as Hành sự cards (the same option objects her pop-up shows: jwhy spy formula, j76 talk) */
function adMaidCards(){if(!S||S.out||!S.maid)return[];const A=[];let O=[];try{O=talkOpts({kind:"maid"})||[]}catch(e){return A}
 const sp=O.find(a=>a&&a.n==="Sai đi dò la"),ng=O.find(a=>a&&a.n==="Nghe ngóng chung");
 if(sp)A.push({n:"Sai cung nữ đi dò la",t:`Sai ${S.maid.name} đi dò la một phi tần (chọn người khi sai đi).`,k:typeof ptK==="function"?ptK("spy",2):2,c:{},o:sp.o==null?100:sp.o,dom:sp.dom||"Mưu kế",x:sp.x||"",lock:!!sp.lock,adT:sp.t,why:sp.why,adOpen:sp.open,ad:1});
 if(ng)A.push({n:"Nghe ngóng chung",t:`${S.maid.name} đi một vòng nghe ngóng chuyện trong cung.`,k:typeof ptK==="function"?ptK("listen",1):1,c:{},o:ng.o==null?100:ng.o,dom:"Giao thiệp",x:ng.x||"",why:ng.why,adRun:ng.run,ad:1});
 return A}
/* the Tài nghệ charity as a Hành sự card (danh-p1, owner P1 16/11: "shared Hành sự door"): the same act (j85 charityFx), the same
   monthly lock (S.charM); khắc spent by the card path above, like the maid cards */
function adCharityCard(){if(!S||S.out||typeof charityFx!=="function")return null;const C=BAL.charity;
 return {n:"Phát bạc cứu giúp cung nhân nghèo",get t(){return S&&S.charM===S.turn?"Tháng này đã làm":"Ban bạc cho cung nhân nghèo khó; mỗi tháng một lần (cùng việc ở mục Tài nghệ · Tứ đức)."},k:C.khac,
  c:{bac:-C.bac},o:100,dom:"Đức",w:{duc:C.duc,danh:C.danh},l:{},get lock(){return charityLocked()},
  adRun:()=>{charityFx();return ""},ad:1}}
(function(){const d0=deal;deal=function(){const r=d0.apply(this,arguments);try{if(!S||S.dead||!Array.isArray(deck)||adSrv())return r;
  /* every pool card is dealt (no random five): same objects, same wrappers (j83 WFOLD, jrest) */
  let P=[];try{P=pool()||[]}catch(e){}const have=new Set(deck.map(a=>a&&a.n));
  for(const a of P){if(a&&!have.has(a.n)){try{if(typeof vOddsFor==="function"){const b=vOddsFor(a);if(b&&a.o!=null&&a.o<100)a.o=oddsCl(a.o+b)}}catch(e){}deck.push(a);have.add(a.n)}}
  for(const a of adMaidCards())if(!have.has(a.n)){deck.push(a);have.add(a.n)}
  {const a=adCharityCard();if(a&&!have.has(a.n)){deck.push(a);have.add(a.n)}}
  deck=deck.filter(a=>!(a&&AD_OUT.test(a.n||"")));
  for(const a of deck){if(!a||!AD_DOOR[a.n]||a.__adDoor)continue;a.__adDoor=1;const L0=a.lock,T0=a.t;
   Object.defineProperty(a,"lock",{get:()=>!!(typeof L0==="function"?L0():L0)||adDoorUsed(a.n),set:()=>{},enumerable:true,configurable:true});
   Object.defineProperty(a,"t",{get:()=>adDoorUsed(a.n)?(AD_DOOR[a.n][2]==="buoi"?"Đã làm buổi này":"Đã làm tuần này"):(a.lock&&a.adT?a.adT:T0),set:()=>{},enumerable:true,configurable:true})}
 }catch(e){console.error("jact deal",e)}return r}})();
/* a shared-door card shows its twin's picture (same act, same art; reviewer r1): the Hành sự name → the pop-up option name */
if(typeof kitActArt==="function"){const k0=kitActArt;kitActArt=function(name){try{const d=AD_DOOR[name];if(d&&d[1]!==name){const A=KIT_ACTS.acts||{};if(!A[name]&&A[d[1]])return k0.call(this,d[1])}}catch(e){}return k0.apply(this,arguments)}}
/* cards that open a picker / run a text act (the pop-up's own code), and the door stamp on every shared card */
(function(){const a0=act;act=function(i){const a=deck&&deck[i];
 if(a&&a.ad&&(a.adOpen||a.adRun)){if(a.done||S.dead||Q.length||a.lock||!can(cardCost(a)))return;const k=cardCost(a);
  if(a.adRun){spend(k);a.done=1;adDoorMark(a.n);let t="";try{t=oddsCapped(a)&&!roll(BAL.odds.hi)?oddsSoft("",a.c):a.adRun()||""}catch(e){console.error(e)}/* ODDS CAP soft fail */if(t){log(`${a.n}: ${t}`);pushModal({t:a.n,h:`<p>${t}</p>`});showModal()}render();return}
  spend(k);window.__adPend=a;try{a.adOpen()}catch(e){console.error(e);window.__adPend=null}render();return}
 const r=a0.apply(this,arguments);try{if(a&&AD_DOOR[a.n]&&a.done)adDoorMark(a.n)}catch(e){}return r}})();
/* the dò la picker: the card is done (and the door shut) only when someone is picked; "Thôi" refunds the khắc as before */
if(typeof spyMaidRun==="function"){const s0=spyMaidRun;spyMaidRun=function(){const p=window.__adPend;window.__adPend=null;if(p){p.done=1}adDoorMark("Sai cung nữ đi dò la");return s0.apply(this,arguments)}}
/* pop-up side of the doors + removed copies (Thái y viện "Học hỏi y lý" → Tài nghệ Y; Lãnh cung "Đưa cơm áo" → Tài nghệ Tứ đức "Phát bạc cứu giúp")
   + one name per act (place harms carry the ACT name the Hậu cung card uses; same runAct) */
const AD_ACTNAME={"Bỏ độc vào trà nàng":"poison","Bỏ xạ hương vào thuốc nàng":"musk","Tố vượt phẩm":"vp","Ngáng chân nàng":"trip","Đẩy nàng xuống hồ sen":"pushp"};
(function(){const t0=talkOpts;talkOpts=function(p){let A=t0.apply(this,arguments);try{if(!p||!Array.isArray(A)||adSrv())return A;
  if(p.kind==="ty")A=A.filter(a=>a&&a.n!=="Học hỏi y lý");
  if(p.kind==="fallen")A=A.filter(a=>a&&a.n!=="Đưa cơm áo");
  if(p.kind==="maid"&&S.maid){const i=A.findIndex(a=>a&&a.n==="Tâm sự");if(i>=0)A[i]={n:"Trò chuyện với cung nữ",o:100,inner:1,w:{},x:`thiện cảm +${BAL.ag.cx2.maidTalk.w.maid} · có khi nghe được tin`,go:()=>{maidTalkDo(S)}}}
  if(p.kind==="peddler")A=[{n:"Để ta xem",o:100,x:`hàng mua từ ngoài cung${adRare()?" · tuần này có một món hiếm":""} · không tốn khắc`,adShop:1}];
  if(p.kind==="rival"||p.kind==="hh")A=A.map(a=>{const k=a&&AD_ACTNAME[a.n];return k&&ACT[k]&&ACT[k].n?Object.assign({},a,{n:ACT[k].n}):a});
  A=A.map(a=>{const n=a&&adDoorOfPop(p.kind,a.n);return n&&adDoorUsed(n)?Object.assign({},a,{lock:true,t:(AD_DOOR[n][2]==="buoi"?"đã làm buổi này":(AD_DOOR_WHY[p.kind]||"đã làm tuần này"))}):a})
 }catch(e){console.error("jact talkOpts",e)}return A}})();
(function(){const t0=talk;talk=function(oi){let p=null,a=null;try{p=S&&curPeople()[popIdx];a=p&&talkOpts(p)[oi]}catch(e){}
 if(a&&a.adShop){if(S.dead||Q.length)return;try{kitShopNvp()}catch(e){console.error(e)}render();return}
 const u0=typeof used!=="undefined"?used:0,l0=S?S.logSeq||0:0;const r=t0.apply(this,arguments);
 try{if(p&&a&&!a.open){const n=adDoorOfPop(p.kind,a.n);if(n&&((typeof used!=="undefined"&&used!==u0)||(S.logSeq||0)!==l0))adDoorMark(n)}}catch(e){}return r}})();
/* ---------- 3. Hoàng tự: "Chữa bệnh cho con" moved from Hành sự (Y thuật ≥4, Sức -10, Sức khỏe con +30) ---------- */
if(typeof kidActs==="function"){const k0=kidActs;kidActs=function(k){const L=k0.apply(this,arguments);try{if(k&&k.alive&&S.arts&&S.arts.y>=BAL.ag.cx2.kidHeal.y&&k.hp<70&&!adSrv()){const t2=whyTime(2);
  L.push(pbtn(`data-kid="heal" data-kn="${k.name}"${capAt(BAL.btn.kidHeal)}`,"Tự bốc thuốc cho con",`${capW()} · tốn: ${BAL.btn.kidHeal.k} khắc, Sức -${BAL.btn.kidHeal.suc} · thành: Sức khỏe con +30 (Y thuật của ngươi)`,t2||(S.suc<BAL.sucNeed.yKid?"thiếu Sức":"")))}}catch(e){}return L}}
if(typeof kidAct==="function"){const k0=kidAct;kidAct=function(a,name){if(a!=="heal")return k0.apply(this,arguments);const k=S.kids.find(x=>x.name===name&&x.alive);
 const K=BAL.btn.kidHeal;if(!k||S.dead||Q.length||!can(K.k)||S.suc<BAL.sucNeed.yKid||!(S.arts.y>=BAL.ag.cx2.kidHeal.y))return;const b=rsnap();spend(K.k);apply({suc:-K.suc});let ct="";const gH=spGot("hp",()=>{ct=kidCure(k,BAL.eff.jact.hpTop,"self")},k);log(`Ngươi tự bốc thuốc cho ${k.name}: Sức khỏe con ${affTxt(gH)}.`+(ct?" "+ct:""));resultShow("Việc của con",b,"sure");render()}}
/* ---------- 4. grey card tap = the reason (kit popover). A disabled button gets no click: open on pointerup, and keep the
   click that follows (on touch it can come later) from closing the popover at once. ---------- */
window.addEventListener("click",e=>{const R=window.__adGreyR;if(R&&Date.now()-(window.__adGreyT||0)<1500&&e.clientX>=R.left&&e.clientX<=R.right&&e.clientY>=R.top&&e.clientY<=R.bottom){e.stopPropagation();e.preventDefault()}},true);
document.addEventListener("pointerup",e=>{try{const b=e.target.closest&&e.target.closest("#panel .kcard[disabled]");if(!b||typeof kpPop!=="function"||!S||S.dead)return;
 const a=deck&&deck[+b.dataset.i];if(!a)return;const w=cardWhy(a)||(a.lock&&a.t)||"Chưa làm được lúc này";window.__adGreyT=Date.now();window.__adGreyR=b.getBoundingClientRect();
 kpPop(b,`<div class="kpopt">${a.n}</div><div class="kpopx"><span class="ef n">${w}</span></div>`,{inside:true})}catch(x){}},true);
/* ---------- 5. Nội vụ phủ: a place (map spot on the office court west of the inner palace; scene = the office picture) ---------- */
try{PLNAME.nvp=["Nội vụ phủ","mua sắm, đồ dùng"];if(typeof MAPH==="object"&&MAPH.places&&!MAPH.places.nvp)MAPH.places.nvp={box:{x:.085,y:.575,w:.13,h:.075},anchor:{x:.15,y:.6}};if(typeof ACC_DAY==="object")ACC_DAY.nvp=1}catch(e){}
(function(){const p0=places;places=function(){const L=p0.apply(this,arguments);try{if(Array.isArray(L)&&!L.some(x=>x.k==="nvp")&&!adSrv())L.push({k:"nvp",n:"Nội vụ phủ",fn:"mua sắm, đồ dùng",d:"Thái giám Nội vụ phủ lo đồ dùng các cung, nhận mua đồ ngoài cung.",sc:"nvp"})}catch(e){}return L}})();
(function(){const c0=countAt;countAt=function(k){return c0.apply(this,arguments)+(k==="nvp"?1:0)}})();
(function(){const g0=goTo;goTo=function(k){const r=g0.apply(this,arguments);try{if(k==="nvp"&&S.place==="nvp"&&S.visit&&!S.visit.people.some(x=>x.kind==="peddler")){const c=S.court&&S.court.ped;
  S.visit.people.push({kind:"peddler",name:c&&c.name?c.name:"Thái giám Nội vụ phủ",ini:"Hoạn",col:"#b9a48a",info:"Thái giám Nội vụ phủ"});
  if(!S.visit.msg||/Không gặp ai|Ở đây có/.test(S.visit.msg))S.visit.msg=`Thái giám Nội vụ phủ bày hàng mua từ ngoài cung.${adRare()?" Tuần này có một món hiếm.":""}`;render()}
  adHapArrive(k)}catch(e){console.error("jact goTo",e)}return r}})();
/* the weekly rare item: one per tuần, only at the place, stock 1, its normal price */
function adRare(){if(!S||adSrv())return null;const w=wk();if(S.adRare&&S.adRare.w===w)return S.adRare.sold?null:S.adRare;
 let L=[];try{L=Object.keys(IT).filter(k=>{const it=IT[k];if(!it||!(it.pr>0)||it.il||it.keep||it.k==="tp")return false;const a=typeof itemArt==="function"?itemArt(k):null;return a&&(a.grade|0)>=AD.rareMinGrade&&!(S.shop||[]).includes(k)})}catch(e){}
 if(!L.length){try{L=SHOP_ALL.filter(k=>IT[k]&&!(S.shop||[]).includes(k)).sort((a,b)=>itm(b).pr-itm(a).pr).slice(0,4)}catch(e){}}
 S.adRare={w,k:L.length?pick(L):null,sold:0};return S.adRare.k?S.adRare:null}
if(typeof kitShop==="function"){const ks0=kitShop;kitShop=function(o){try{const R=o&&o.key==="nvp"&&S&&S.place==="nvp"?adRare():null;
  if(R&&Array.isArray(o.items)&&!o.items.some(x=>x.k===R.k)&&IT[R.k]){const k=R.k,it=itm(k);const a=typeof itemArt==="function"?itemArt(k):null;
   o.items.unshift({k,src:kitItemSrc(k,""),src512:a&&a.src512||"",name:it.n,sub:`Hàng hiếm tuần này · ${it.kd||""}`,grade:a?a.grade|0:0,lux:it.sl||it.dr?luxVal(k):0,price:it.pr||0,mark:["hàng hiếm","g"],/* kitItem corner tag on the tile (KIT §28.13) */
    eff:kitShopEff(k),rows:kitItemRows(k),stock:1,have:()=>invCount(S,e=>e.k===k&&!e.h),
    onBuy:(x,q)=>{if(!S.adRare||S.adRare.sold)return;const gPr=spGot({bac:-x.price}).bac;/* RV-MAIN-1 F1 */invAdd(S,{k});S.adRare.sold=1;x.stock=0;x.why="Đã mua; tuần sau có món khác";log(`Mua ${it.n} (hàng hiếm). Bạc ${affTxt(gPr)}`)}})}}catch(e){console.error("jact rare",e)}
 return ks0.apply(this,arguments)}}
/* ---------- 6. place icons (kit icon set) + happening mark ---------- */
/* KIT §78 PLACE GLYPHS = PAINTED PLACE PICTURES ONLY (map-r8 26/11, MAIN 163 ruling + RV-163B: a stat glyph «danh / duc / sung / suc / bac» never stands for a place — it reads as a stat):
   every key → img/place-<key>.webp (Foreman C place glyphs v1/v2 + v3 26/11, gpt-2-6). Keys with no painted glyph yet → KIT_PLACE_STAND (the neutral palace roof, a PLACE glyph) + ART REQUEST «place glyphs r8» (dev/kit/KIT_REQUESTS.md); the painted file replaces the entry, nothing else changes. */
const KIT_PLACE_IC={vuon:"place-vuon",ksp:"place-ksp",lc:"place-lc",home:"place-home",cnh:"place-cnh",tgk:"place-tgk",ttp:"place-ttp",acs:"place-acs",dc:"place-dc",
 nth:"place-nth",pd:"place-pd",dtv:"place-dtv",ty:"place-ty",kinh:"place-kinh",
 kc_khue:"place-kc_khue",kc_sanh:"place-kc_sanh",kc_thu:"place-kc_thu",kc_me:"place-kc_me",kc_di:"place-kc_di",kc_vuon:"place-kc_vuon",kc_tu:"place-kc_tu",kc_hoc:"place-kc_hoc",
 "kpm:chinh":"place-chinh","kpm:dong":"place-dong","kpm:tay":"place-tay",
 "kpm:ngudao":"place-ngudao","kpm:vuonhoa":"place-vuonhoa","kpm:thuyta":"place-thuyta","kpm:dinhco":"place-dinhco","kpm:nonbo":"place-nonbo",
 cungtrong:"place-cungtrong",ngoaitrieu:"place-ngoaitrieu"}; /* cungtrong = every empty consort palace (j27 data-pk), ngoaitrieu = Ngoại triều (jmen data-pk) */
const KIT_PLACE_STAND={thu:"place-cung",dtd:"place-cung",tn:"place-cung",kn:"place-cung",nvp:"place-cung",tyv:"place-cung"}; /* Cần Chính / Dưỡng Hòa / Đức Thọ / Càn Ninh / Nội vụ phủ / Thái y viện: ART REQUEST «place glyphs r8» */
/* KIT §78 ONE SIZE (owner 26/11 ~18:35Z «icon nơi to bằng dấu Ta, đặt trên tên, đừng scale nhỏ như con kiến»): every place icon on a map is drawn at the SIZE OF THE «TA» MARKER (kitMeMapMark: KIT_MEMARK.mapBase × the rank scale × KIT_MEMARK.big), above the name; one function, no per-screen size */
function kitPlaceIcPx(){try{const m=window.KIT_MEMARK||{},r=typeof kmmCur==="function"?kmmCur():null;return Math.round((m.mapBase||36)*((r!=null&&m.sc&&m.sc[r])||1)*(m.big||1))}catch(e){return Math.round(36*1.05)}}
/* every place has a glyph (D56): the consort palaces r<N> share the palace-roof glyph; an unknown courtyard hall kpm:* too */
function kitPlaceIcon(k,s){const n=KIT_PLACE_IC[k]||KIT_PLACE_STAND[k]||(/^(kpm:|r\d+$)/.test(k||"")?"place-cung":"");return n&&typeof ic==="function"?ic(n,s||kitPlaceIcPx()).replace('class="ic"','class="ic kplic"'):""}

/* KIT §78 SWEEP: every tag of every map view carries its icon (data-go / data-ak / data-kcgo / data-kcmap / data-pk; an empty palace = data-pk "cungtrong", Ngoại triều = data-pk "ngoaitrieu"; zone tags carry their own). Runs after every render of the panel, only inserts what is missing (never loops). */
function kitPlaceSweep(){try{const P=document.getElementById("panel");if(!P||typeof ic!=="function")return;P.querySelectorAll(".mspot").forEach(sp=>{const l=sp.querySelector(":scope>.mlab");if(!l||l.querySelector(".kplic")||sp.classList.contains("mzone"))return;
 const k=sp.dataset.go||sp.dataset.ak||sp.dataset.kcgo||sp.dataset.kcmap||sp.dataset.pk||"";const h=kitPlaceIcon(k||"r0");if(!h)return;const m=l.querySelector(":scope>.kmmapmk");if(m)m.insertAdjacentHTML("afterend",h);else l.insertAdjacentHTML("afterbegin",h)})}catch(e){}}
try{let q=0;const go=()=>{cancelAnimationFrame(q);q=requestAnimationFrame(kitPlaceSweep)};const mo=new MutationObserver(go);const arm=()=>{const P=document.getElementById("panel");if(P)mo.observe(P,{childList:true,subtree:true});else setTimeout(arm,300)};arm()}catch(e){}
/* the ONE yellow round «!» markup (KIT §78.x); kitHapMark = a place with business this buổi, kitHapHtml(title) = any other «!» (a returned errand person, §90): same element, same class .khap */
function kitHapHtml(title,role){const t=String(title||"Có chuyện buổi này").replace(/"/g,"&quot;");return `<i class="khap" role="${role||"img"}" aria-label="${t}" title="${t}">!</i>`}
window.kitHapHtml=kitHapHtml;
function kitHapMark(k){const h=adHapAt(k);return h?kitHapHtml("Có chuyện buổi này"):""}
/* KIT §78.z HEAD MARKER (owner OD 19/11 ~02:40Z + ~03:05Z, canon overwrite of the yellow «!» disc ABOVE A PERSON'S HEAD): the speech bubble ITSELF is the marker, no round disc behind it —
   on = the WHOLE bubble bright yellow, black dots (img/kit/ico-talk-y.webp: someone brought a notice), off = the plain state, white bubble, black dots (img/kit/ico-talk-w.webp).
   Shown above a person only when that person has a notice; same nudge motion as .khap; placed by the stage badge lines (jmark kitBadgeAt "hap", §78.y). Option-card «!», the top-bar
   notice box and the Dư đồ place labels keep the .khap «!». The file is probed once; until it loads (or if it fails) the marker falls back to today's yellow «!» disc (.khead.kfb). */
window.KIT_HEADMK=window.KIT_HEADMK||{on:"img/kit/ico-talk-y.webp",off:"img/kit/ico-talk-w.webp",px:24};
/* "say" state (K-HEAD-SAY): max bubble width + font per device tier (stage width: s < bp[0] = phone / Fold portrait, m < bp[1] = tablet portrait, l = iPad landscape and up), design px */
Object.assign(KIT_HEADMK,{say:1,sayW:{s:150,m:188,l:230,bp:[480,760]},sayFs:{s:12.5,m:13.5,l:15},sayMinF:.7,sayMinPx:10.5,sayGap:4,sayIn:200,sayOut:150,sayWait:1800});
let khmOk=null;(function(){try{const i=new Image();i.onload=()=>{khmOk=true};i.onerror=()=>{khmOk=false};i.src=KIT_HEADMK.on}catch(e){khmOk=false}})();
function kitHeadMarkHtml(title,role,state,text){const t=String(title||"Có tin báo").replace(/"/g,"&quot;"),off=state==="off",src=off?KIT_HEADMK.off:KIT_HEADMK.on;
 if(state==="say"){const x=String(text==null?"":text).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");return `<i class="khead ksay" role="${role||"img"}" aria-label="${t}" title="${t}"><span class="ksay-t">${x}</span><b class="ksay-tail"></b></i>`}
 return `<i class="khead${off?" koff":""}${khmOk===false?" kfb":""}" role="${role||"img"}" aria-label="${t}" title="${t}">${khmOk===false?"":`<img alt="" draggable="false" src="${src}" onerror="this.parentNode.classList.add('kfb');this.remove()">`}</i>`}
window.kitHeadMarkHtml=kitHeadMarkHtml;
(function(){const m0=mapHTML;mapHTML=function(){let h=m0.apply(this,arguments);try{if(!S||adSrv())return h;
  h=h.replace(/(<(?:button|div) class="mspot[^"]*" data-(?:go|ak)="([^"]+)"[^>]*>(?:(?!class="mspot)[\s\S])*?<span class="mlab">)([\s\S]*?)(<\/span>)/g,(all,open,k,lab,end)=>open+kitPlaceIcon(k)+lab+kitHapMark(k)+end)}catch(e){console.error("jact map",e)}return h}})();
(function(){const g0=mapHTMLgrid;mapHTMLgrid=function(){let h=g0.apply(this,arguments);try{if(!S||adSrv())return h;
  h=h.replace(/(<(?:button|div) class="mtile[^"]*" data-(?:go|ak)="([^"]+)"[^>]*>(?:(?!class="mtile)[\s\S])*?<b>)([\s\S]*?)(<\/b>)/g,(all,open,k,lab,end)=>open+kitPlaceIcon(k)+lab+kitHapMark(k)+end)}catch(e){}return h}})();
if(typeof renderStage==="function"){const r0=renderStage;renderStage=function(){const r=r0.apply(this,arguments);try{const t=document.querySelector("#sc-t h2");if(t&&S&&!t.querySelector(".kplic")){const x=kitPlaceIcon(S.place,16);if(x)t.insertAdjacentHTML("afterbegin",x)}}catch(e){}return r}}
/* ---------- 7. "!" happenings: ≤2 places per buổi, re-rolled each buổi, fired on arrival (existing events) ---------- */
function adPresent(k){try{return liveRivals(true).filter(v=>whereOf(v)===k&&!v.confined)}catch(e){return[]}}
function adOpenOk(k){try{if(typeof accessOf==="function"&&!accessOf(S,k).ok)return false}catch(e){}return k!==S.place}
/* first slots (fix of the wave-1 report, flag 2): the Emperor's stroll takes the FIRST slot when he is in the garden (BAL.ad.strollP),
   then the fixed happenings of the day (AD_HAP_FIX: a festival at its place, night happenings; jact2), then the random ones up to the
   buổi's roll. Never more than 2 per buổi. A fixed happening may share a place with the stroll (both fire on arrival). */
const AD_HAP_FIX=[];
function adHapRoll(){const L=[],W=S.where||{};const used=new Set();const add=(k,id,x,share)=>{if(!k||(!share&&used.has(k))||!adOpenOk(k))return false;used.add(k);L.push({k,id,x:x||null,done:0});return true};
 if(W.emp==="vuon"&&roll(AD.strollP))add("vuon","emp");
 for(const f of AD_HAP_FIX){if(L.length>=2)break;try{const h=f();if(h)add(h.k,h.id,h.x,1)}catch(e){console.error("jact fix",e)}}
 const C=[];
 if(liveRivals(true).filter(v=>!v.confined).length>=2)C.push(()=>add("vuon","quarrel"));
 for(const p of places()){if(p.k==="home")continue;if(adPresent(p.k).length>=2){C.push(()=>add(p.k,"gossip"));break}}
 try{if(typeof q72CanOffer==="function"&&q72CanOffer()){const P=shuf(places().filter(p=>p.k!=="home"&&p.k!=="nvp").map(p=>p.k)).slice(0,4);
  for(const k of P){const x=q72Choose(q72Cands(k),k);if(x){C.push(()=>add(k,"favour",x));break}}}}catch(e){}
 const n=roll(AD.hapP)?(roll(AD.hap2)?2:1):0;const S2=shuf(C);for(const f of S2){if(L.length>=n)break;f()}
 return L.slice(0,2)}
function adHapNow(){if(!S||S.dead||adSrv()||S.out)return[];let b="";try{b=bkey()}catch(e){return[]}if(!S.adHap||S.adHap.b!==b){let L=[];try{L=adHapRoll()}catch(e){console.error("jact hap",e)}S.adHap={b,L}}return S.adHap.L}
function adHapAt(k){return adHapNow().find(h=>h.k===k&&!h.done)||null}
const AD_HAP_T={emp:"Hoàng thượng dạo vườn",quarrel:"Hai phi tần cãi nhau",gossip:"Nghe lỏm chuyện",favour:"Có người nhờ việc"};
const AD_HAP_FIRE={};/* id → (h,k) => fired (jact2 adds fest, cold) */
/* AG-ALL-2c G1 (owner OD 17/11 ~14:50Z "có bao nhiêu sự kiện có thể xảy ra là nó đều xuất hiện"): no cap — every happening of that place fires on arrival */
function adHapArrive(k){if(S.place!==k||S.dead)return;let any=false;const n=adHapNow().length;for(let i=0;i<n;i++){const h=adHapAt(k);if(!h)break;if(adHapFire1(h,k))any=true;else h.done=1}if(any){try{showModal()}catch(e){}}}
function adHapFire1(h,k){h.done=1;let fired=false;if(AD_HAP_FIRE[h.id]){try{fired=!!AD_HAP_FIRE[h.id](h,k)}catch(e){console.error("jact fire",e)}return fired}
 if(h.id==="emp"&&(S.where||{}).emp==="vuon"){const d=mkP("adStroll",{});if(d){pushDil(d,AD_HAP_T.emp);fired=true}}
 else if(h.id==="quarrel"){const R=liveRivals(true).filter(v=>!v.confined);const here=adPresent(k);const a=here[0]||pick(R);const b=here.find(v=>v!==a)||pick(R.filter(v=>v!==a));
  if(a&&b){const d=mkP("rvquarrel",{a:a.id,b:b.id});if(d){pushDil(d,AD_HAP_T.quarrel);fired=true}}}
 else if(h.id==="gossip"){const here=adPresent(k);const v=here.length?pick(here):null;if(v){let f="";try{f=typeof intelLearn==="function"?intelLearn(v,1,{by:"ngươi",how:"Nghe lỏm"}):""}catch(e){}
  if(!f){try{f=overhear(k)}catch(e){}}pushModal({t:AD_HAP_T.gossip,who:pv(v),h:`<p>Đi ngang hành lang, ngươi nghe nàng ta to nhỏ với người bên cạnh.</p><p>${f||"Chỉ là chuyện vặt, không có gì đáng nhớ."}</p>`});fired=true}}
 else if(h.id==="favour"&&h.x){try{if(q72X(h.x)&&q72CanOffer())fired=q72Offer(h.x,"meet")/* sideq-trim: an offer is not an accepted quest (it was pushed into q72().a before the answer: a declined meeting stayed open, «Nhận lời» pushed it twice) */}catch(e){console.error(e)}}
 return fired}
/* the Emperor in the garden: "Đánh đàn ở ngự hoa viên" (was a Hành sự card) now lives here, same numbers */
PEND.adStroll=pp=>{pp=pp||{};const K=S.emp.known,L=S.emp.likes;const C=qinCard(S);/* 2e4: ONE card with the NPC (jagacts3 qinCard, BAL.ag.par3.qin) */const o=C.o;const w=C.w.sung;
 /* E2-REPEAT (law 2): the opening line reads the real season / weather / his mood, never the last ones again (jrepeat strollTxt); kept on pp */
 if(pp.it==null)pp.it=typeof strollTxt==="function"?strollTxt(pp):"Hoàng thượng đang dạo bước trong Ngự hoa viên, thái giám theo hầu cách xa mấy bước.";
 return{who:pEmp(),t:`<p>${pp.it}</p>`,o:[
  {n:"Đánh đàn chờ ngự giá",fx:{...C.c},x:`${word(o)} · thành: ${spPiece("Sủng","sung",w)}${K.music?` (tấu ${L.music}, khúc ngài thích)`:""} · hỏng: ${spPiece("Sủng","sung",C.l.sung)}`,go:()=>{const b=rsnap();if(agTry(o)){apply({sung:w});log(`Tiếng đàn làm Hoàng thượng dừng bước. ${sgStat(w)}.`)}else if(agSoft(o))agSoftTxt(S,"Đánh đàn chờ ngự giá");else{apply({sung:C.l.sung});log(`Ngài đi qua, không để ý tiếng đàn. ${sgStat(C.l.sung)}.`)}}},
  {n:"Ra vấn an",fx:{},x:"chạm vào ngài trên cảnh để nói chuyện"},
  {n:"Lánh đi lối khác",fx:{suc:BAL.cv.rest},x:"giữ sức, không gặp ngài"}]}};
(function(){const st=document.createElement("style");st.textContent=`
/* KIT 78 (owner 11/16 15:00Z 5.6): the place icon sits ABOVE the name, centred, never left of it — map chips, map tiles, the stage title, the kit sample */
.ic.kplic{display:block;margin:0 auto 1px;flex:none}
.mspot .mlab:has(>.kplic),.mtile b:has(>.kplic),#sc-t h2:has(>.kplic){display:flex;flex-direction:column;align-items:center;text-align:center;gap:0}
.mspot .mlab:has(>.kplic),.mtile b:has(>.kplic){position:relative}.mspot .mlab:has(>.kplic)>.khap,.mtile b:has(>.kplic)>.khap{position:absolute;top:-7px;right:-7px;margin:0}
#sc-t h2:has(>.kplic){align-items:flex-start;text-align:left}#sc-t h2>.kplic{margin:0 0 1px}
/* the 4.4em floor of a map chip counts the glyph (14 px + 3 px gap): a narrow chip (Trường Môn viện) must not push its text out of the border (OD:L1033) */
.mspot .mlab:has(>.kplic){max-width:max(100%,4.4em)}
.khap,.mspot .mlab i.khap,.khead.kfb{--khy:#ffd91a;display:inline-block;font-style:normal;font-weight:900;font-size:.82rem;line-height:19px;color:#3a2200;background:radial-gradient(circle at 35% 30%,#fff27a,var(--khy) 62%,#f2b800);border-radius:50%;width:19px;height:19px;text-align:center;margin-left:4px;vertical-align:1px;box-shadow:0 0 0 1.5px #fffbe0,0 0 5px 1px #ffe24a,0 0 11px 2px #ffd40099;transform-origin:50% 80%}
/* KIT §78 (owner 17/11 ~13:32Z): the "!" is a BRIGHT FRESH YELLOW badge (--khy) with a soft glow; every ~5 s it gives a little shake + hop (transform only, 3 phases so the marks do not move together); reduced motion = the static glow */
@keyframes khapNudge{0%,72%,100%{transform:none}76%{transform:translateY(-3px) rotate(-14deg)}80%{transform:translateY(0) rotate(12deg)}84%{transform:translateY(-2px) rotate(-9deg)}88%{transform:rotate(6deg)}92%{transform:none}}
@media (prefers-reduced-motion:no-preference){.khap{animation:khapNudge 5.2s ease-in-out infinite}.mspot:nth-child(3n+1) .khap{animation-delay:-1.7s}.mspot:nth-child(3n+2) .khap{animation-delay:-3.4s}}
/* KIT §78.z head marker: the bubble picture alone (no disc), a thin dark rim for contrast on any background; fallback .kfb = the .khap disc with «!» */
.khead{display:inline-block;width:${(window.KIT_HEADMK||{}).px||24}px;height:${(window.KIT_HEADMK||{}).px||24}px;font-style:normal;line-height:0;transform-origin:50% 80%}
.khead>img{display:block;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 0 1px #2a1a12) drop-shadow(0 1px 2px #0006)}
.khead:not(.koff):not(.kfb)>img{filter:drop-shadow(0 0 1px #2a1a12) drop-shadow(0 0 5px #ffe24a) drop-shadow(0 1px 2px #0005)}
.khead.kfb{margin:0}.khead.kfb::after{content:"!"}
@media (prefers-reduced-motion:no-preference){.khead:not(.ksay){animation:khapNudge 5.2s ease-in-out infinite}}
/* KIT §78.z "say" (K-HEAD-SAY): the SAME head-marker part grown to hold a spoken line — plain white bubble, black text, small tail down to the speaker; placed by kitSay (§78.y lines) on its OWN stage layer .ksay-lay */
.ksay-lay{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;pointer-events:none;z-index:41;filter:none}
.khead.ksay{--ksay-w:${((window.KIT_HEADMK||{}).sayW||{}).m||188}px;--ksay-fs:13.5px;--ksay-tx:50%;display:inline-flex;flex-direction:column;width:auto;height:auto;max-width:var(--ksay-w);line-height:1.22;transform-origin:var(--ksay-tx) 100%;filter:drop-shadow(0 0 1px #2a1a12) drop-shadow(0 1px 2px #0006);font-style:normal;pointer-events:none}
.ksay-lay>.khead.ksay{position:absolute;margin:0}
.ksay-t{display:block;box-sizing:border-box;background:#fff;color:#14100a;font-family:inherit;font-weight:600;font-size:var(--ksay-fs);text-align:center;padding:.34em .7em .4em;border-radius:.95em;overflow-wrap:anywhere}
.khead.ksay.k1{max-width:none}.ksay.k1 .ksay-t{white-space:nowrap}
.ksay-tail{display:block;width:12px;height:8px;margin:-1px 0 0 calc(var(--ksay-tx) - 6px);background:#fff;clip-path:polygon(0 0,100% 0,50% 100%)}
.khead.ksay.kin{animation:ksayIn var(--ksay-in,200ms) cubic-bezier(.2,.8,.3,1.2) both}
.khead.ksay.kout{animation:ksayOut var(--ksay-out,150ms) ease-in both}
@keyframes ksayIn{0%{opacity:0;transform:translateY(6px) scale(.55)}55%{opacity:1;transform:translateY(-3px) scale(1.07) rotate(-3deg)}78%{transform:translateY(0) scale(1) rotate(2deg)}100%{opacity:1;transform:none}}
@keyframes ksayOut{0%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-3px) scale(.7)}}
@media (prefers-reduced-motion:reduce){.khead.ksay.kin,.khead.ksay.kout{animation:none}}
/* .sm uses the same size: the old .mspot.sm .khap rule (13 px) never applied (lost to .mspot .mlab i.khap), so one size everywhere */`;document.head.appendChild(st)})();
/* kit page samples */
try{if(typeof KIT_SAMPLES!=="undefined")KIT_SAMPLES.push({id:"§78.z say",title:"kitHeadMarkHtml(…,\"say\",text): bóng nói trắng chứa một câu thoại (đặt bởi kitSay trên đường huy hiệu §78.y)",html:()=>`<div style="display:flex;gap:18px;align-items:flex-end;padding:12px 8px;background:#7a4e3a;flex-wrap:wrap">${kitHeadMarkHtml("Cung nữ: chủ tử về rồi","img","say","Chủ tử về rồi!")}${kitHeadMarkHtml("Nương nương: gió thu hiu hắt","img","say","Gió thu hiu hắt, nương nương nhớ thêm áo ấm kẻo cảm lạnh.")}</div>`})}catch(e){}
try{if(typeof KIT_SAMPLES!=="undefined")KIT_SAMPLES.push({id:"§78.z",title:"kitHeadMarkHtml: dấu trên đầu người có tin báo (bóng nói vàng) · trạng thái thường (bóng nói trắng)",html:()=>`<div style="display:flex;gap:18px;align-items:center;padding:8px;background:#7a4e3a">${kitHeadMarkHtml("Có tin báo","img","on")}${kitHeadMarkHtml("Thường","img","off")}</div>`})}catch(e){}
try{if(typeof KIT_SAMPLES!=="undefined")KIT_SAMPLES.push({id:"§78",title:"kitPlaceIcon + kitHapMark: tên nơi chốn có biểu tượng công dụng, dấu ! có chuyện",html:()=>Object.keys(KIT_PLACE_IC).map(k=>`<span class="mspot" style="position:static;transform:none;display:inline-flex;margin:4px 8px"><span class="mlab">${kitPlaceIcon(k)}${PLNAME[k]?PLNAME[k][0]:({home:"Cung của ta"}[k]||k)}${k==="vuon"?`<i class="khap" role="img" aria-label="Có chuyện buổi này" title="Có chuyện buổi này">!</i>`:""}</span></span>`).join("")})}catch(e){}
