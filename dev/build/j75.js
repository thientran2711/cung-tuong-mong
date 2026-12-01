
/* ================= j75: ONE NIGHT = ONE VISIT; TRUE NIGHT RESULTS; PREGNANCY FOUND LATER (owner 11/14) =================
   1. Each week has one night and the Emperor visits one palace. The visit is "taken" when a steal/road wins (by anyone)
      or when the night itself starts (her prep, a rival's night at week end). After that every night-stealing act
      (deck cards, rival-panel acts, NPC social steals, the flip-time NPC steals) is closed with the reason
      "Đêm nay Hoàng thượng đã ở cung …". Every person (her and NPCs alike) gets one try per night; a failed try uses it.
   2. Won nights report what really happened: no ranges in results. nightFx logs Sủng/Ân tình before → after, the
      reward actually given (or none), and the jealousy it really caused among rivals she knows; at the end of the night a
      result card sums the whole night (before → after) from the start of the prep.
   3. Conception is not known on the night. She hears "Đêm nay ngươi được thị tẩm." only; if she did conceive, 3–6 weeks
      later the physician finds it ("Thái y bắt mạch: ngươi đã có thai, đang tháng thứ N", N = the game's own month count) as a modal card: keep secret or announce.
      No message when she did not conceive. Until found, pregnancy marks are hidden from her HUD/status; once found the
      HUD chip reads "Có thai: tháng N".
   4. The prep acts all give a real, visible effect with a real cost; only one prep per night (one prep modal per night). */
(function(){
const NTW=()=>wk();
function ntTaken(){const n=S&&S.ntk;return n&&n.w===NTW()?n:null}
function ntTake(who){if(!S)return;const me=who===S||who==="me";S.ntk={w:NTW(),who:me?"me":(who&&who.id),nm:me?"ngươi":(who&&who.name)||""}}
function ntTried(a){const t=S&&S.ntTry;return !!(t&&t.w===NTW()&&t.ids.includes(a===S?"me":a&&a.id))}
function ntTry(a){if(!S)return;if(!S.ntTry||S.ntTry.w!==NTW())S.ntTry={w:NTW(),ids:[]};const k=a===S?"me":a&&a.id;if(!S.ntTry.ids.includes(k))S.ntTry.ids.push(k)}
function ntReason(a){const n=ntTaken();if(n)return `Đêm nay Hoàng thượng đã ở cung ${n.who==="me"?"ngươi":n.nm}`;if(ntTried(a||S))return a&&a!==S?`${a.name} đã thử giành đêm nay`:"Đêm nay ngươi đã thử giành một lần rồi";return ""}
function ntCan(a){return !ntReason(a)}
window.ntTaken=ntTaken;window.ntReason=ntReason;window.ntCan=ntCan;

/* --- stealing: one try each, nothing after the visit is taken (her and NPCs alike) --- */
const sn0=stealNight;stealNight=function(a,t,mode){if(!ntCan(a))return "";ntTry(a);return sn0.apply(this,arguments)};
const sw0=stealWin;stealWin=function(a,t,mode){const n=ntTaken();if(n)return `${ntReason(a)}. `;
 /* owner 11/15 16:58Z: the log says what REALLY happened to the one she took the night from (no card range "+3 đến +23") */
 const me=a===S&&t&&t!==S;const b=me?{f:aff(t,S),o:Math.round(oan(t,S)),g:t.ghen||0}:null;
 let r=sw0.apply(this,arguments);if(a!==S)ntTake(a);
 if(me)try{const sg=x=>(x>0?"+":"−")+Math.abs(x);const d=[];const g=(t.ghen||0)-b.g,f=aff(t,S)-b.f,o=Math.round(oan(t,S))-b.o;
  if(g)d.push(`nàng ghen ${sg(g)}`);if(f)d.push(`Nàng → ta: thiện cảm ${sg(f)}`);if(o)d.push(`Nàng oán ta ${sg(o)}`);if(d.length)r=r.replace(/\s*$/,"")+" "+d.join(", ")+". "}catch(e){}
 return r};
for(const k of ["steal","road"]){const A0=ACT[k];if(!A0)continue;const ok0=A0.ok;A0.ok=function(a,t){return ntCan(a)&&ok0.apply(this,arguments)}}
if(typeof LACK==="object")for(const k of ["steal","road"]){const l0=LACK[k];LACK[k]=function(v){const w=ntReason(S);return w||(l0?l0.apply(this,arguments):"")}}
/* the NPC social "steal" used to report a stolen night without moving it; now it is the real act or nothing */
if(typeof SOC==="object"&&SOC.steal){const s0=SOC.steal;SOC.steal=Object.assign({},s0,{ok:(v,t)=>tonightOf()===t&&ntCan(v)&&v.sung>=20,run:(v,t)=>{const r=stealNight(v,t,"feign");return String(r||"").replace(/\.\s*$/,"").trim()}})}
/* a rival's own night taken at week end */
const rt0=resolveTonight;resolveTonight=function(){const t=S&&S.tonight;if(t&&t!=="me"&&t.alive&&!t.out&&!ntTaken())ntTake(t);return rt0.apply(this,arguments)};

/* --- deck cards Tranh sủng / Chặn ngự giá: closed with the reason, true result text --- */
const d0=deal;deal=function(){const r=d0.apply(this,arguments);try{if(!S||!Array.isArray(deck))return r;
 deck=deck.filter(a=>!(S.pregUnk&&a&&/^Báo tin có thai/.test(a.n)));
 for(const a of deck){if(!a||a.__steal||!(a.n==="Tranh sủng"||a.n==="Chặn ngự giá")||a.b!==(typeof B4L==="number"?B4L:2))continue;const road=a.n==="Chặn ngự giá";const desc=a.t;const v=tonightOf();if(!v||v===S)continue;
  a.__steal=1;Object.defineProperty(a,"lock",{get:()=>!ntCan(S),set:()=>{},enumerable:true,configurable:true});Object.defineProperty(a,"t",{get:()=>ntCan(S)?desc:ntReason(S),set:()=>{},enumerable:true,configurable:true});
  a.x=`thành: đêm nay Hoàng thượng sang cung ngươi (Sủng, Ân tình tính theo đêm) · kèm: ${stealKem(v)} · mỗi đêm chỉ thử một lần`;
  a.go=()=>{ntTry(S);const n=ntTaken();if(n){log(`${ntReason(S)}.`);return}const t=tonightOf();if(!t||t===S)return;log(`${stealWin(S,t,road?"road":"feign")}Đêm thị tẩm đang chờ; Sủng, Ân tình tính sau đêm.`)};
  a.fail=()=>{ntTry(S);log("Đêm nay ngươi không còn dịp giành lại.")}}}catch(e){console.error(e)}return r};
/* results never echo the pre-act line of a steal card (that line was the source of '+3..8', 'có thể') */
const ro0=runOpt;runOpt=function(a){if(a&&a.__steal){const x=a.x;a.x="";try{return ro0.apply(this,arguments)}finally{a.x=x}}return ro0.apply(this,arguments)};

/* --- her night: once per night; the visit is taken when it starts --- */
const ns0=nightScene;nightScene=function(){const n=ntTaken();if(n){log(`${ntReason(S)}.`);if(n.who!=="me"&&S.tonight==="me")S.tonight=null;return}ntTake(S);S.tonight="me";try{window.__nsnap=rsnap()}catch(e){window.__nsnap=null}return ns0.apply(this,arguments)};
/* the tablet card and the late visit close their 'night' option with the reason when the night is gone */
function lockFirst(id,re){const p0=PEND[id];if(!p0)return;PEND[id]=function(){const d=p0.apply(this,arguments);try{if(d&&d.o){const o=d.o.find(o=>re.test(o.n||""));if(o)o.lk=()=>ntReason(S)}}catch(e){}return d}}
lockFirst("ksp",/^Tắm gội chờ giá/);lockFirst("empnight",/^Thắp đèn hầu rượu/);
const sm0=showModal;showModal=function(){const r=sm0.apply(this,arguments);try{const m=Q[0];const M=$("modal");if(m&&m.opts&&M&&!M.hidden)m.opts.forEach((o,i)=>{if(typeof o.lk!=="function")return;const w=o.lk();const b=M.querySelector(`.opt[data-m="${i}"]`);if(!b)return;if(w){b.disabled=true;const s=b.querySelector("small");if(s)s.innerHTML=`<span class="ef r">${w}</span>`;else if(!b.querySelector(".kwhy"))b.insertAdjacentHTML("beforeend",`<span class="kwhy">${w}</span>`);/* KK28: the kit card (j63 .ka) has no <small>, so the lock reason was never shown and a tap on the locked card did nothing; the reason is now a kit «why» row + data-why for the lock pop (jfx kfLocked) */b.dataset.why=w;b.title=w}})}catch(e){}return r};
const cm0=chooseM;chooseM=function(i){try{const m=Q[0];const o=m&&m.opts&&m.opts[i];if(o&&typeof o.lk==="function"&&o.lk())return}catch(e){}
 window.__ntDone=0;const r=cm0.apply(this,arguments);
 try{if(window.__ntDone&&window.__nsnap&&S&&!S.dead){const b=window.__nsnap;b.seq=window.__ntSeq!=null?window.__ntSeq:b.seq;window.__nsnap=null;window.__ntDone=0;resultShow("Đêm thị tẩm",b,"sure")}}catch(e){}return r};

/* owner 13:30Z "Bạc −5 phải truy nguồn": the night card's "Mất: Bạc 300→295 (−5)" was the price of the PREP choice (Điểm trang lộng lẫy
   Bạc −5; Tắm cánh hoa Bạc −15; Tập trước Sức −5), already paid and shown as that choice's Tốn — the night snapshot is taken at nightScene,
   BEFORE prep. Re-base Bạc / Sức when the night itself begins (night1 is built, after the prep cost was applied by chooseM), so the night
   card shows only what the night did. (Bạc won IN the night — "Xin ân cho gia đình" — still shows.) */
{const n1=PEND.night1;PEND.night1=function(){try{const b=window.__nsnap;if(b&&S){b.bac=S.bac||0;b.suc=S.suc||0}}catch(e){}return n1.apply(this,arguments)}}
/* --- the night's true line --- */
const nf0=nightFx;nightFx=function(s){const b={sung:S.sung,an:S.an||0,inv:S.inv.length,g:{}};for(const v of liveRivals(true))b.g[v.id]=v.ghen||0;
 const L0=log;log=function(h){if(/^Thị tẩm\. Sủng/.test(String(h)))return;return L0.apply(this,arguments)};let r;
 try{r=nf0.apply(this,arguments)}finally{log=L0}
 try{const got=S.inv.slice(b.inv).filter(e=>e&&e.from==="emp").map(e=>itm(e.k).n);
  const gh=liveRivals(true).filter(v=>knows(v)&&b.g[v.id]!=null&&(v.ghen||0)!==b.g[v.id]).map(v=>`${v.name.split(" ").pop()} ghen ${b.g[v.id]} → ${v.ghen}`);
  const unk=liveRivals(true).some(v=>!knows(v)&&b.g[v.id]!=null&&(v.ghen||0)!==b.g[v.id]);
  window.__ntSeq=S.logSeq||0;
  log(`Đêm nay ngươi được thị tẩm. Sủng ${b.sung} → ${S.sung} · Ân tình ${b.an} → ${S.an||0} · ${got.length?`<span class="g">được ban ${got.join(", ")}</span>`:"không được ban thưởng"}${gh.length?` · ${gh.join(", ")}`:""}${unk?" · người ngươi chưa quen cũng ghen thêm":""}.`);
  window.__ntDone=1}catch(e){console.error(e)}return r};

/* --- conception: unknown on the night, found 3–6 weeks later --- */
/* PREG-SEQ (owner OD 30/11 ~01:44Z «trình tự thông báo có thai lộn xộn»): ONE order for every pregnancy notice —
   (1) conception is SILENT for everyone (pregConceive / pregHush: no line, no chip, no bloom, no tryst / book card);
   (2) the sign + the thái y CONFIRM it (pregFind: the «Báo hay giấu thai» card and its log line) — the routine thái y never says «chưa có hỉ mạch»
       while she is pregnant unless he lies (jthaiy, a named sign); (3) ONLY THEN the bloom (j93 kmDiff reads «found», not S.preg), the chip, the card.
   NPCs: silent conception (j8 night, j22 trysts); public news only when she announces (jtwoway «announce», j8 npcMonthly) or the belly shows (j8
   pregMonthP) — pregNews writes that line. */
function pregHush(p){p=p||S;p.hidden=true;if(p===S&&S.preg&&!S.fake){S.pregUnk=1;S.pregDisc=wk()+BAL.preT.discW+R(BAL.preT.discR)}}
function pregConceive(p,father){p.preg=1;p.pregWk=wk();if(father!=null)p.trueFather=father;pregHush(p)}
function pregNews(v,txt){if(!v||v===S||!txt||!v.preg)return"";const t=`${txt} (${pregTxt(v,false)}).`;try{log(t)}catch(e){}return t}
/* a loss of a pregnancy she has not been told of: the thái y names it in the same line (never «sảy thai» out of nowhere) */
function pregLostPre(p){if(p!==S||!S.pregUnk)return"";S.pregUnk=0;return "Thái y đến bắt mạch mới biết ngươi đã có thai. "}
window.pregLostPre=pregLostPre;window.pregHush=pregHush;window.pregConceive=pregConceive;window.pregNews=pregNews;
const ng0=night;night=function(p){p=p||S;if(p!==S)return ng0.apply(this,arguments);const was=S.preg;
 const L0=log;log=function(h){if(/Thái y bắt mạch: ngươi đã có thai/.test(String(h)))return;return L0.apply(this,arguments)};let r;
 try{r=ng0.call(this,p)}finally{log=L0}
 if(!was&&S.preg&&!S.fake)pregHush(S);return r};
function pregFind(){if(!S||S.dead)return;if(!S.preg){S.pregUnk=0;return}if(!S.pregUnk)return;if(wk()<(S.pregDisc||0)&&S.preg<4)return;
 S.pregUnk=0;S.pgFound=wk();const m=S.preg;const canHide=pregCanHide(S);
 const h=`<p>${S.maid?S.maid.name:"Cung nữ"} thấy ngươi biếng ăn, nôn khan, lén mời thái y.</p><p><b class="g">Thái y bắt mạch rồi quỳ xuống: “Chúc mừng ${typeof kspGoi==="function"?kspGoi():"tiểu chủ"}, là hỉ mạch.”</b> ${pregTxt(S,false)}.</p>${S.pregMismatch?`<p class="r">Tính ngày, thai này không khớp đêm thị tẩm nào trong sổ Kính sự phòng.</p>`:""}`;
 log(`<span class="g">Thái y bắt mạch: ngươi đã có thai.</span> ${pregTxt(S,false)}.`);try{snRow("preg",`Thái y bắt mạch: ngươi đã có thai. ${pregTxt(S,false)}.`)}catch(e){}Q.push(pregCard(h,canHide))}
/* save r6 (LAW 11, the «.opts=» family): the finding card got its keep-secret / announce options AFTER the literal (card.opts=…), so it was a code
   card made at the week flip — the step write left it out and, S.pregUnk being cleared, a reload lost the choice for good (the census parsed only
   literals). Now made by a registered generator (body, can-hide): written {rk,ra}, made again on load with the same two answers */
/* PREG-CARD (owner OD 30/11 ~01:20Z «giấu thai là mình được gì và mất gì», law 3): ONE card «Báo hay giấu thai» — when the thái y finds it,
   and again from the hidden chip «Giấu thai N/T tuần» (j19 HUD, the Ân sủng cell) while it can still be hidden. Every road says Tốn / Được / Mất
   from what the code really does (no new mechanics):
   · Giấu: musk «Bỏ xạ hương» and «Mua chuộc bà đỡ» need a known pregnancy (j8 ACT.musk / catswap ok: !t.hidden) — except a foe who read the
     Kính sự phòng book (jcycle cyKnows; monthly roll BAL.cyc.npcRead); no Sủng / Thái hậu gain; when the month count passes BAL.preT.hideM the
     belly shows (j8 pregMonthP) and every consort's ghen rises all the same (BAL.ghen.preg); seen at Thái y viện (BAL.thy.seenPreg).
   · Báo tin: Sủng / Thái hậu quý ngươi BAL.tw.g.ann[0..1] at once; every consort's ghen +ann[2]; the evil now know (musk / catswap open).
   The Hành sự act «Báo tin có thai» (j2) reads the same road (pregAnnRoad). */
function pregHideM(){return BAL.preT.hideM}
function pregCanHide(p){p=p||S;return !!(p&&p.preg&&!p.fake&&p.hidden&&!p.pregUnk&&!p.out&&p.preg<=pregHideM()&&!(p===S&&typeof isSrv==="function"&&isSrv()))}/* the servant road keeps its own hidden-pregnancy road (j42) */
function pregHideLeft(p){p=p||S;return Math.max(1,pregHideM()*TUAN.length-pregWkN(p)+1)}
function pregAnnRoad(act,short){const A=BAL.tw.g.ann;/* act: the Hành sự act card (Thành / Bại / Kèm rows) says it as «kèm:», the event card as «mất:» */
 /* PREG-ROADS «giữ bí mật cha»: a pregnancy that does not match the book is checked once it is known (j22 affairMonth) */
 const bk=S&&S.pregMismatch?", sổ Kính sự phòng bị tra mà lộ thai không khớp đêm thị tẩm":"";
 return {fx:{sung:A[0],th:A[1]},x:`${act?"kèm":"mất"}: mọi phi tần ghen +${ghenN(A[2])}, kẻ ác biết ngươi có thai${short?"":" (có thể bỏ xạ hương hay mua chuộc bà đỡ tráo con)"}${bk}`,/* short: the Nặng road of the card (the iPad lift plate has a fixed height) */
 go:()=>{S.hidden=false;S.pgAnn=1;ghenAll(A[2],"ngươi mang long thai");log(`Ngươi báo tin có thai; mọi phi tần ghen +${ghenN(A[2])}.`);try{snRow("ann",`Ngươi báo tin có thai; mọi phi tần ghen +${ghenN(A[2])}.`)}catch(e){}/* the Sủng / Thái hậu numbers: the choice line adds «Sủng a → b» (j3 logChoice) */}}}
/* PREG-ROADS (OD 30/11 ~06:00Z): Giấu's real sides — the father kept secret (j22: no book check while hidden), and «tội khi quân» once found out
   (jpregroads pgKqFound: charge kq, the pieces to the finder; the punishment of its weight, chPunTxt) */
function pregHideX(){const n=pregHideLeft(S);let pun="";try{pun=chPunTxt(S,"kq")}catch(e){}
 return `được: kẻ ác chưa biết để bỏ xạ hương hay tráo con${S.trueFather?", giữ kín cha đứa bé (sổ Kính sự phòng chưa bị tra)":""} · mất: lỡ phần thưởng báo tin, không có ngự y chăm thai; bị lộ thì mắc tội khi quân giấu thai (${pun}) · kèm: kẻ tra sổ Kính sự phòng đoán ra: ${chanceW(BAL.cyc.npcRead)} mỗi tháng, bị thấy ở Thái y viện: ${chanceW(BAL.thy.seenPreg)}; ${n} tuần nữa bụng lộ`}
const pregCard=rcpReg("pregFind",(h,canHide)=>{const card={ev:1,showOut:true,t:"Có tin vui · báo hay giấu thai",who:pDoc(),h};/* E2-PREG-TAPS (CA-E3): the bloom «Có tin vui» IS this card's header — no separate scene before it (j93 kmDiff skips the bloom the week the thái y finds it, S.pgFound) *//* ev: an EVENT choice (KIT 28.6); showOut: law 3 (OD 30/11 01:24Z) — this one matter shows its Được / Mất before the tap */
 if(canHide&&pregCanHide(S)){const n=pregHideLeft(S),a=pregAnnRoad();card.h=h+`<p class="past">Còn ${n} tuần (hết tháng thứ ${kitNumVi(pregHideM())}) thì bụng lộ. Báo tin thì được thưởng; giấu thì kẻ ác chưa biết mà nhắm vào thai.</p>`;
  card.opts=[{n:"Giấu thai",fx:{},x:pregHideX(),go:()=>{S.hidden=true;S.pgHW=1;log(`Ngươi giấu thai: còn ${pregHideLeft(S)} tuần bụng mới lộ, phi tần chưa ai biết.`)}},
  {n:"Báo tin cho Hoàng thượng",fx:a.fx,x:a.x,go:a.go}];
  /* PREG-ROADS law 2: one flat set Nhẹ Giấu · Vừa Báo tin · Nặng Báo tin + «Ngự y chăm thai» (Tốn bạc; jpregroads) */
  /* E2-PREG-TAPS-2 (RV-E2-40 FAIL 1, Foreman E2 c5 ruling (1)): this road IS the hidden Thai set's Nặng — ONE builder jgthai gtBao (the same Tốn: the gtNang
     bạc rule, the same result: pregAnnRoad + gtNgy), never a copy here */
  const b=typeof gtBao==="function"?gtBao(S):null;if(b&&b.ngy)card.opts.push({n:"Báo tin, xin ngự y chăm thai",fx:Object.assign({},b.w,b.c),x:`được: ${pgCareG()} · ${pregAnnRoad(0,1).x} · kèm: ${pgCareR()}`,go:()=>{b.go()}})}
 else card.btn="Đã hiểu";return card});
/* the hidden chip / Ân sủng cell opens the same card (owner OD 30/11 01:20Z (2): she can decide later) */
function pregAskCard(){return pregCard(`<p>${pregTxt(S,true)}. Phi tần chưa ai biết.</p>`,true)}
window.pregAskCard=pregAskCard;window.pregHideX=pregHideX;window.pregCanHide=pregCanHide;window.pregAnnRoad=pregAnnRoad;window.pregHideLeft=pregHideLeft;window.pregHideM=pregHideM;
window.pregFind=pregFind;
/* before it is found nobody knows: the tablet still treats her as not pregnant (no second conception: night() skips) */
const nc0=nightCh;nightCh=function(p){p=p||S;if(p===S&&S.pregUnk&&S.preg){const k=S.preg;S.preg=0;try{return nc0.call(this,p)}finally{S.preg=k}}return nc0.apply(this,arguments)};
const fl0=flip;flip=function(){const r=fl0.apply(this,arguments);try{pregFind()}catch(e){console.error(e)}return r};
/* E2-PREG-TAPS (CA-E3 «birth FIRST in the morning» + CA-E4 «rows to the «Sáng nay» card», B owns the kit card K-SANG-NAY / CA-B3):
   S.snRows = {w: the tuần the morning belongs to, r: [{k, t, first}]} — the birth / pregnancy news of this morning, birth first. Written by the
   month roll (pregMonth), the thái y finding (pregFind) and her announcement (pregAnnRoad go); read by sangNayRows() (the «Sáng nay» card's data
   hook, ready before the card: until it is LIVE the same order rules the old screens — the birth bloom first in the kit queue (j93 kfirst), the
   birth sentence first in «Tin trong cung»). Kinds: birth · preg (found) · show (the belly shows) · lost (miscarriage) · ann (announced). */
function snRow(k,t){try{if(!S||!t)return;t=String(t).replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();if(!t)return;const w=wk();if(!S.snRows||(S.snRows.w!==-1&&S.snRows.w!==w))S.snRows={w,r:[]};/* w −1 = the day turn is being rolled (endTurn wrapper) */
 if(!S.snRows.r.some(x=>x.k===k&&x.t===t))S.snRows.r.push({k,t,first:k==="birth"?1:0})}catch(e){}}
function sangNayRows(){try{if(!S||!S.snRows||S.snRows.w!==wk())return[];return S.snRows.r.slice().sort((a,b)=>(b.first||0)-(a.first||0))}catch(e){return[]}}
window.snRow=snRow;window.sangNayRows=sangNayRows;
{const pm0=pregMonth;let lead="";
 pregMonth=function(){const k0=(S.kids||[]).length,was=S.preg;const r=pm0.apply(this,arguments);try{
  if((S.kids||[]).length>k0&&r){snRow("birth",r);const k=S.kids[S.kids.length-1];
   /* K-SANG-NAY (KIT §107, B-CHAIN review/b-chain-r2, KEEPER OK): when the «Sáng nay» card collects this turn, the birth is its TOP row and nothing else
      shows it (no bloom, no news line); else the old screens, birth first (the kfirst bloom + the lead of «Tin trong cung») */
   if(typeof kitSangNayAdd==="function"&&kitSangNayAdd({k:"birth",kind:"birth",line:k&&k.sex==="m"?"Hạ sinh hoàng tử":"Hạ sinh công chúa",text:String(r).replace(/<[^>]+>/g,"").trim(),top:1})){if(typeof kmBirth==="function")kmBirth(1);log(r);return ""}
   lead=r;if(typeof kmBirth==="function")kmBirth();return ""}
  if(r&&typeof kitSangNayAdd==="function"&&kitSangNayAdd({k:was&&!S.preg?"lost":"show",kind:"line",line:was&&!S.preg?"Sảy thai":"Bụng đã lộ",text:String(r).replace(/<[^>]+>/g,"").trim()})){if(was&&!S.preg)snRow("lost",r);else snRow("show",r);log(r);return ""}/* the birth leads «Tin trong cung» (endTurn wrapper below) */
  if(r&&was&&!S.preg)snRow("lost",r);else if(r)snRow("show",r)}catch(e){}return r};
 const et0=endTurn;endTurn=function(){lead="";try{if(S&&!S.dead&&!Q.length&&!S.mg)S.snRows={w:-1,r:[]}}catch(e){}const r=et0.apply(this,arguments);try{if(S&&S.snRows&&S.snRows.w===-1)S.snRows.w=wk();if(lead){const m=Q.find(x=>x&&x.kind==="news"&&/^Tin trong cung/.test(x.t||"")&&typeof x.h==="string");
   if(m){const i=m.h.indexOf("</p>");m.h=i>=0?m.h.slice(0,i+4)+`<p>${lead}</p>`+m.h.slice(i+4):`<p>${lead}</p>`+m.h}else Q.unshift({t:"Tin trong cung buổi này",kind:"news",h:`<p class="past">${when()}</p><p>${lead}</p>`});log(lead)}}catch(e){console.error(e)}lead="";return r}}

/* HUD / status: hidden until found; once found the j19 chip «Mang thai N/T tuần» (PREG-DUE, j8 pregTxt) */
const rh0=renderHud2;renderHud2=function(){const r=rh0.apply(this,arguments);try{const el=$("hud2");if(!el||!S)return r;const b=el.querySelector('.hc[data-hx="preg"]');
 if(S.preg&&S.pregUnk){if(b)b.remove();const bb=el.querySelector('.hc[data-hx="birth"]');if(bb)bb.remove()}
 else if(b&&S.preg){const cc=el.querySelector('.hc[data-hx="con"]');if(cc)cc.remove()}}catch(e){}return r};
/* PREG-DUE: her own chip (j15 meCard) is hidden until found there (S.pregUnk); no rewrite here any more */

/* --- prep: every option a real effect and a real cost; numbers it shows are the numbers it uses --- */
const UA="mỗi +1: Ân tình +1 · mỗi +2: Sủng +1 · dễ được ban thưởng hơn";
PEND.prep=()=>{const vp=vpItems(S).length>0,b=bestArt(),jb=prepJb(S)/* one formula (jbal prepJb, BAL.tier.prep.jb), the same for every NPC night */;
 const oP=od(BAL.odb.j75.odOP+S.tai/2+(b.l||0)*8),TP=BAL.tier.prep;
 /* E-TIER-B13 batch 3b (C45, law 2): three tiers NHẸ · VỪA · NẶNG (bạc and «được ưa» rise together, BAL.tier.prep) + «Tập trước <art>» = the Sức road
    of VỪA (law 2 last clause): it costs Sức instead of bạc and sits on the VỪA rung — thành = the VỪA result, hỏng = the NHẸ result (RV3B fix 1:
    before, thành gave +(1+art level) and out-gave NẶNG for Sức 5). Jewellery is what she already wears (law 6c): its +jb is added on EVERY tier,
    shown as its own piece, and an over-rank piece is at risk on every tier (she wears it). */
 const jw=jb?` · trang sức đang đeo: được ưa +${jb}${vp?` · kèm: vượt phẩm, Hoàng thượng có thể thu đồ, Danh ${balSg(BAL.rl.j8.danhGo_2)}`:""}`:"";
 const nx1=(q,ln)=>()=>{const t=q+jb;if(ln||jb)log(`${ln||"Để mộc"}: đêm nay được ưa +${t-1}${jb?` (trang sức +${jb})`:""}.`);pushFront(mkP("night1",{q:t,vp:vp&&jb?1:0}),"Đêm thị tẩm")};
 return{who:pMe(),t:`<p>Canh một kiệu đến. Chỉ kịp lo một việc.</p><p class="past">Được ưa đêm nay: ${UA}.${jb?` Trang sức ngươi đang đeo thêm được ưa +${jb} ở mọi cách.`:""}</p>`,o:[
 {n:"Để mộc, nghỉ ngơi",fx:{suc:BAL.eff.j75.sucFx},x:`giữ sức: Sức ${balSg(BAL.eff.j75.sucFx)}${jb?"":" · không thêm được ưa"}${jw}`,go:nx1(TP.q[0],"")},
 {n:"Điểm trang lộng lẫy",fx:{bac:-TP.bac[1]},x:`son phấn: được ưa +${TP.q[1]-1+jb}${jw}`,go:nx1(TP.q[1],"Điểm trang")},
 {n:`Tập trước ${b.n}`,fx:{suc:-TP.suc},x:`${word(oP)} · thành: được ưa +${TP.q[1]-1+jb} · hỏng: được ưa +${TP.q[0]-1+jb}${jw}`,go:()=>{const ok=roll(oP);const q=ok?TP.q[1]:TP.q[0];log(`Tập trước ${b.n}: <span class="${ok?"g":"r"}">${ok?"thành":"hỏng"}</span>, đêm nay được ưa +${q-1+jb}${jb?` (trang sức +${jb})`:""}.`);pushFront(mkP("night1",{q:q+jb,vp:vp&&jb?1:0}),"Đêm thị tẩm")}},
 {n:"Tắm cánh hoa, xông hương",fx:{bac:-TP.bac[2]},x:`đêm nay được ưa +${TP.q[2]-1+jb}${jw}`,go:nx1(TP.q[2],"Tắm cánh hoa, xông hương")}]}};

})();

/* ===== 6. FAIR NIGHTS (owner 11/14): in-world causes only, the same rules for every consort, her included =====
   Diagnosis (old build): NPC Sủng had three sources she never had: a free hidden +3 roll in npcMonthly (~30%/month),
   a night that always paid +4..7 Sủng (no đêm vui/nhạt), and no weekly decay (random walk -1..+1 vs her -1/tuần);
   high ranks also start with Sủng 20+rank×9, so the tablet weight (Sủng/4 is its biggest term) favours them early.
   Now: (a) an NPC night is graded exactly like hers (prep, talk that may or may not suit him, his mood, luck) and its
   reward chance is hers (10 + 4×điểm); (b) the quiet +3 is a world act with a cost (dâng canh, thơ, túi thơm) that
   tai mắt can hear about; (c) every consort loses Sủng 1/tuần on the same rule as her, and NPCs work for Sủng each tuần with her own deck acts (dance/zither/chess at art ≥3, else a small gift; trait sets how often); (d) mùng 1 (40%) / rằm (20%) the Emperor
   by custom goes to the Hoàng hậu; (e) a favourite who holds ≥4 of the last 6 nights (độc sủng) draws jealousy,
   resentment, an admonition "mưa móc đều khắp" from Hoàng hậu/Thái hậu (Sủng -5, and he heeds it for 2 tuần) and
   rival houses pushing their daughters; all visible with true deltas, the same when the favourite is her;
   (f) S.nightWhy / window.nightWhy(): why tonight's pick (weights, Sủng, his mood, reasons) for the kit's notice. */
(function(){
/* knobs for the balance pass: eff = how often NPCs work for Sủng (×), custom = % mùng 1 / rằm to the Hoàng hậu, fav = nights in 6 that make độc sủng */
/* sat = the Emperor wants a change of face: each night a consort already had in the last 6 tuần beyond the first lowers her chance of the tablet by sat (×, floor satMin) and
   her chance to lure him away (Tranh sủng / Chặn ngự giá) by satO points; the same for every consort, shown as a reason in nightWhy */
/* sat .2 / satO 8 = the measured balance values (BALANCE_REPORT 11/14); one-core: they were 0 / 0 here and set again in jbal2 */
/* custom (mùng 1 / rằm weight) lives in BAL.ag.emp.custom (AG2, ONE CORE) */
const FAIRN=window.FAIRN={eff:1,fav:4,sat:.2,satMin:.35,satO:8};
const MOODW=["vui","bình thường","phiền muộn","giận dữ"];
function talkOpts(p){const E=S.emp;return [has("trongtai")?3:(p.tai||0)>=60?1:0,has("chamchinh")?3:-1,has("datinh")||has("mesac")?3:has("lanhlung")?-1:0,E.mood>=2?2:1]}
/* (a) an NPC's night: same formula as hers (PEND.prep q, PEND.night1 talk + mood + R(3), nightFx gains and reward) */
/* law 1 «Tiến cử hầu thay» (two-way with her own PEND.ksp option, OD:L33 / L1534): she chooses it on the summons BEFORE the night, and only on
   a night the tablet (or the custom mùng 1 / rằm) gave her — never on a night she took (Tranh sủng / Chặn ngự giá) nor on his visit, where
   her cards offer no «Tiến cử». An NPC decides at the same point (amSendQ / npcWhy, her own need) and then has NO night of her own: no prep
   spend, no Sủng / Ân, no jealousy rise, no conception roll, no pillow talk, no bestow, the tablet bribe kept (her nightFx is what spends it);
   the maid's night is the one sendMaid (jagmaid: amNightGain, amRise → night() / amFav, BAL.ag.maid), the same call as her «Tiến cử». */
function htCan(v){try{if(!v||v===S||v.coop)return false;const w=wk(),d=S.nightWhy,x=S.visNpc;/* S.ntk is NOT a steal mark: resolveTonight (below) writes it for every holder */
  if(d&&d.wk===w&&d.cause==="stolen"&&d.pick===v.id)return false;if(x&&x.w===w&&x.id===v.id)return false;
  if(!v.maid||(typeof ptMaidOut==="function"&&ptMaidOut(v)))return false;/* no maid at hand (jptime: busy elsewhere) → nobody to send: her night plays */return true}catch(e){return false}}
window.htCan=htCan;
rivalNight=function(v){
 if(htCan(v)&&(typeof amOn==="function"&&amOn()?amSendQ(v):npcWhy("sendMaid",{v})))return `Đêm qua thẻ bài của ${v.name} được lật. `+sendMaid(v);/* AG3: her own choice (jagmaid), before the night */
 v.nights++;v.nightLog.push(wk());
 let q;{/* her PEND.prep ladder, rung by rung (law 1, RV3B fix 2): NẶNG bạc → VỪA bạc → the VỪA Sức road (her best art, her odds; thành = VỪA, hỏng = NHẸ)
     → NHẸ rest (Sức gain, as her «Để mộc»). The jewellery she really wears adds the same +jb (prepJb, law 6c). */
  const TP=BAL.tier.prep,w=v.bac>=TP.bac[1]&&npcWhy("nightPrep",{v});q=TP.q[0];
  if(w&&v.bac>=TP.bac[2]){ap(v,{bac:-TP.bac[2]});q=TP.q[2]}else if(w){ap(v,{bac:-TP.bac[1]});q=TP.q[1]}
  else if((v.suc||0)>=TP.sucMin){ap(v,{suc:-TP.suc});const b=nightArt(v);q=roll(odA(v,BAL.odb.j75.odOP+(v.tai||0)/2+artOE(v,b.k)))?TP.q[1]:TP.q[0]}
  else ap(v,{suc:BAL.eff.j75.sucFx});
  q+=prepJb(v)}
 const O=talkOpts(v);const fit=roll(BAL.odb.j75.rbFit+(v.tamco||0)/2)?Math.max(...O):pick(O);const mood=BAL.night.mood[S.emp.mood];
 const sc=q+fit+mood+R(3);const NG=nightGain(sc),g=NG.sung,an=NG.an;ap(v,{sung:g,an});pgUp(v,BAL.mood2.ghen.pgNight,`${v.name} được thị tẩm`);v.tablet=0;v.lastNightS=sc;
 const grade=sc>=BAL.nightEnd.warm?"đêm vui":sc>=BAL.nightEnd.normal?"đêm êm":"đêm nhạt";
 let r=`Đêm qua thẻ bài của ${v.name} được lật${eyes(S)>=2?` (tai mắt nói: ${grade})`:""}. `;
 if(giuBlocked(v)){if(v.bac>=BAL.bacFee.giu&&roll(odA(v,45+v.tamco/3))){ap(v,{bac:-BAL.bacFee.giu});night(v)}}else night(v);
 {let x=null;if(typeof pillowNpc==="function"&&agOn())x=pillowNpc(v,sc);/* AG2: her own choice by her spite need (two-way row 24, one deed BAL.tw.g.pillow) */
  else if(v.rel<=netTh(v,"ky")&&npcWhy("pillowTalk",{v})){const o=odA(v,30+v.an/2);if(roll(o)){const b=S.sung;apply({sung:-4});x={t:S,ok:1,b}}else if(DG()){ap(v,{sung:-6})}}
  if(x&&x.t===S&&x.ok&&eyes(S)>=2)r+=`Tai mắt nghe được: gối đầu, ${v.name} nói xấu ngươi.${x.b!==S.sung?` Sủng của ta ${x.b} → ${S.sung}.`:""} `}
 if(empGive(v,BAL.odb.j75.rbTop+sc*4,"night"))bestow(v,"night");return r};
/* (b) the quiet favour is a world act with a cost */
/* npc-purpose: who carries it to her — her own tai mắt serving in v's house (that is their job), else a consort who sees inside v's house (npwIn) with a reason (npcTell) */
function j75Teller(v){const mt=npwMat(S,v);if(mt)return "Tai mắt "+mt.name;const tl=npcTell(v,{from:npwIn(v),cd:"tellJ75"});return tl?`${npwNm(tl.who)} (${tl.why})`:""}
const QF=["dâng canh sâm lên Dưỡng Hòa điện","chép bài thơ dâng lên ngự thư phòng","thêu túi thơm dâng Hoàng thượng","đứng đợi ngự giá ở ngự hoa viên, dâng một khúc đàn"];
const nm0=npcMonthly;npcMonthly=function(v){const a0=ap,fi0=v.fakeIll;let seen="";let armed=false;
 const od0=odA;odA=function(p,b){if(p===v&&!armed)armed=Math.abs(b-(55+v.sung/5+mm()))<1e-9;return od0.apply(this,arguments)};
 ap=function(p,o){if(armed&&p===v&&o&&o.sung===3&&Object.keys(o).length===1&&!(v.fakeIll===2&&fi0!==2)){armed=false;if((v.bac||0)<10)return;const b=v.sung;a0(p,{sung:3,bac:-10});
   const tw=j75Teller(v);if(tw)seen+=`${tw} kể: ${v.name} ${pick(QF)}; Hoàng thượng vui lòng.${b!==v.sung?` Sủng của ${v.name} ${b} → ${v.sung}.`:""} `;return}return a0.apply(this,arguments)};
 let r;try{r=nm0.apply(this,arguments)}finally{ap=a0;odA=od0}return (r||"")+seen};
/* (c) the same weekly decay for everyone (her rule from endTurn: -1, none for Hoàng hậu after the first tuần, none in tuần 2 if he is lạnh lùng) */
/* NPCs work for Sủng as she does: the same acts as her deck cards (art ≥3: dance, zither, chess; else a small gift), same costs and odds shape */
const EFF={"Tham vọng":.35,"Nóng nảy":.25,"Kiêu ngạo":.25,"Ân cần":.1,"Khiêm nhường":.1};
/* the act she would do now (her best art, else a small gift) — read by the weekly pass below and by the NPC agent loop (jagent, AG1) */
/* ONE table (BAL.deck, jbal2) and ONE odds formula for her cards (j2 artActs) and the NPC's same act (r1 fault 7) */
function deckOdds(p,k){const D=BAL.deck[k];const l=typeof artW2==="function"&&p&&p.arts?artW2(p,k):(p.arts&&p.arts[k]||0);return D.o[0]+l*D.o[1]+(D.st?(+p[D.st[0]]||0)/D.st[1]:0)+mm()}
function deckGain(k){const D=BAL.deck[k];return k==="ky"?Object.assign({},D.w,{danh:BAL.tw.g.ky[0],tamco:BAL.tw.g.ky[1]}):Object.assign({},D.w)}
function deckLoss(k){return k==="vu"?{danh:-BAL.tw.g.vu[2]}:Object.assign({},BAL.deck[k].l||{})}
const DECKN={vu:"múa Kinh hồng vũ trong yến tiệc",cam:"đàn khúc Phượng cầu hoàng vọng sang Dưỡng Hòa điện",ky:"đánh cờ cùng Hoàng thượng"};
function npcEffortKind(v){if(v.confined||v.out||illOf(v)||(v.preg||0)>=7)return null;
 const A=v.arts||{},B=BAL.deck;let kd="";for(const k of ["vu","cam","ky"])if((A[k]||0)>=B[k].lv&&v.suc>=B[k].sucMin){kd=k;break}
 if(kd){const l=deckLoss(kd);return{kd,n:DECKN[kd],c:Object.assign({},B[kd].c),o:odA(v,deckOdds(v,kd)),w:deckGain(kd),lose:-(l.sung||0),l}}
 if((v.bac||0)>=B.qf.bac){const kn=!!(v.eK&&v.eK.flower);/* AG-ALL-2: she asked Kính sự phòng what he likes (cx2:likes) — the player's known-flower rule */return{kd:"qf",n:pick(QF),c:{bac:-B.qf.bac},o:kn?100:odA(v,B.qf.o),w:{sung:kn?B.qf.wKnown:B.qf.w},lose:0,l:{}}}
 return null}
window.deckOdds=deckOdds;window.deckGain=deckGain;window.deckLoss=deckLoss;
/* force = the agent loop chose it (no weekly trait frequency) */
function npcEffort(v,force){const K=npcEffortKind(v);if(!K)return "";const pt=tv(EFF,v)!=null?tv(EFF,v):.18;if(!force&&!roll(pt*FAIRN.eff*100))return "";
 const {kd,n,c,o,w,lose}=K;
 ap(v,c);const b=v.sung;const ok=roll(o);ap(v,ok?w:K.l);try{if(typeof empMet==="function")empMet(v,kd,ok)}catch(e){}/* AG2: he remembers it (her runOpt: jagemp) */
 /* two-way (owner 16/11 s21): her Kinh hồng vũ card also stirs the others (ghen +10, liking −5); an NPC dance does the same */
 if(kd==="vu"){liveRivals(true).forEach(x=>{if(x!==v){ghenUp(x,BAL.tw.g.vu[0],`thấy ${v===S?"ngươi":v.name} múa Kinh hồng vũ được ngài khen`,v);affAdd(x,v,-BAL.tw.g.vu[1])}});affAdd(S,v,-BAL.tw.g.vu[1])}
 /* the change names whose Sủng it is; a line with no change says nothing about numbers (owner 11/15: "Sủng nàng 45 → 45") */
 const tw=j75Teller(v);return tw?`${tw} kể: ${v.name} ${n}: ${ok?"Hoàng thượng vui lòng":"ngài không để ý"}.${b!==v.sung?` Sủng của ${v.name} ${b} → ${v.sung}.`:""} `:""}
window.npcEffort=npcEffort;window.npcEffortKind=npcEffortKind;
const rt0=rivalsTurn;rivalsTurn=function(){let ev=rt0.apply(this,arguments)||"";try{if(S.dead)return ev;
 for(const v of liveRivals(true)){if(!v.alive||v.out)continue;ev+=window.npcEffort(v);/* the global one: jagent mutes this weekly dice while the agent loop owns the deed */const keep=(has("lanhlung")&&S.tuan===1)||(rkOf(v)>=7&&S.tuan!==0);if(!keep&&BAL.fade.sung.wk)v.sung=cl(v.sung-BAL.fade.sung.wk,0,100)/* monthly neglect fade instead: jstatpace spFadeMonth */}
 ev+=monopoly()}catch(e){console.error(e)}return ev};
/* (e) độc sủng and the world's answer */
function nightsIn(p,n){const w0=wk();return (p.nightLog||[]).filter(w=>w0-w>=0&&w0-w<n).length}
function favNow(){let best=null,bn=0;for(const p of consorts()){if(p!==S&&(!p.alive||p.out))continue;const n=nightsIn(p,6);if(n>bn){bn=n;best=p}}return bn>=FAIRN.fav*ntP()?{p:best,n:bn}:null}/* fav nights at the one-night-a-tuần pace (× ntP with the 10-night ledger) */
function monopoly(){const f=favNow();if(!f)return"";const p=f.p,me=p===S,nm=me?"ngươi":p.name;let ev="";
 for(const v of liveRivals(true)){if(v===p||!v.alive||v.out)continue;if(me)ghenUp(v,2,"thấy Hoàng thượng chỉ lật thẻ bài của ngươi",S);else if((v.malice||0)>=40)oanAdd(v,p,BAL.eff.j75.monopoly)}
 if(!(p.admonWk!=null&&wk()-p.admonWk<BAL.tw.g.admonCd)&&!(window.agDOn&&agDOn())){const q=queenP();/* npc-purpose: the Empress (else the Thái hậu) speaks up when the monopoly is real (kind admon: nights hogged × j75.admK); the player as Empress is never automated */
  const W=q&&q!==p&&q!==S?[q]:q===S?[]:(!S.thDead?[(S.thO=S.thO||{})]:[]);const ad=W.length?npcWhy("admon",{p,n:f.n,W}):null;const who=ad?(ad.who===q?`Hoàng hậu ${q.name}`:"Thái hậu"):null;
  if(who){const b=p.sung;ap(p,{sung:-BAL.tw.g.admon});p.admonWk=wk();
   const t=`${who} khuyên Hoàng thượng “mưa móc đều khắp”, đừng chỉ sủng ${me?"ngươi":p.name} (${f.n} đêm trong sáu tuần gần đây). ${b!==p.sung?`Sủng của ${me?"ta":p.name} ${b} → ${p.sung}; h`:"H"}ai tuần tới ngài để ý đến người khác.`;/* owner 11/15: name whose Sủng; no "30 → 30" */
   if(me)Q.push({t:"Mưa móc đều khắp",who:q&&q!==S?pv(q):pTH(),h:`<p>${t}</p>`});ev+=t+" "}}
 {const L=consorts().filter(x=>x!==p&&(x===S||(x.alive&&!x.out)));const fg=npcWhy("famGift",{L});const x=fg&&fg.tgt;if(x){const b=x.sung;ap(x,{sung:3});ev+=x===S?`Nhà ngươi thấy ${nm} độc sủng, dâng lễ vật xin Hoàng thượng để mắt đến ngươi.${b!==S.sung?` Sủng của ngươi ${b} → ${S.sung}.`:""} `:`Nhà ${x.name} thấy ${nm} độc sủng, dâng lễ vật xin Hoàng thượng để mắt đến con gái.${b!==x.sung?` Sủng của ${x.name} ${b} → ${x.sung}.`:""} `}}
 return ev}
window.favNow=favNow;
function satN(p){return Math.max(0,nightsIn(p,6)/ntP()-1)}/* nights beyond the first at the one-night-a-tuần pace (float with the ledger) */
{const ncS=nightCh;nightCh=function(p){p=p||S;const c=ncS.call(this,p);const k=satN(p);if(!c||!k||!FAIRN.sat)return c;return Math.max(1,Math.round(c*Math.max(FAIRN.satMin,1-FAIRN.sat*k)))}}
{const os0=oSteal;oSteal=function(a,m){const o=os0.apply(this,arguments);const k=a?satN(a):0;return k&&FAIRN.satO?oddsCl(o-FAIRN.satO*k):o}}
/* the admonition is heeded for 2 tuần: a visible cause, shown in the news and in nightWhy */
const nc0=nightCh;nightCh=function(p){p=p||S;const c=nc0.call(this,p);if(c&&p.admonWk!=null&&wk()-p.admonWk>=0&&wk()-p.admonWk<=2)return Math.max(1,Math.round(c/2));return c};
/* (d) mùng 1 / rằm: custom sends him to the Hoàng hậu; (f) the data of why */
function whyRows(){const T=[];for(const p of consorts()){if(p!==S&&(!p.alive||p.out))continue;const w=nightCh(p)*(typeof empMemF==="function"?empMemF(p):1);const rs=[];
  try{if(w>0&&typeof empMemN==="function"&&empOn()&&empMemN(p))rs.push({k:"met",t:`Hoàng thượng còn nhớ việc ${p===S?"ngươi":"nàng"} làm gần đây`,pub:true})}catch(e){}
  if(p.preg&&!(p===S&&S.pregUnk))rs.push({k:"preg",t:"đang có thai",pub:!p.hidden||p===S});if(illOf(p)){const rw=typeof illRootW==="function"?illRootW(p):"";rs.push({k:"ill",t:illName(p)+(rw?` · ${rw}`:""),pub:true})}/* ILL-ROOT: the root of a mood-born illness */if(p.confined)rs.push({k:"conf",t:"cấm túc",pub:true});if(p.out)rs.push({k:"out",t:"lãnh cung",pub:true});
  if(p.block)rs.push({k:"block",t:"thẻ bài bị giấu",pub:p===S?false:false});if(p.admonWk!=null&&wk()-p.admonWk<=2)rs.push({k:"admon",t:"vừa bị khuyên mưa móc đều khắp",pub:true});if(FAIRN.sat&&satN(p))rs.push({k:"sat",t:`đã được thị tẩm ${nightsIn(p,6)} đêm trong sáu tuần, ngài muốn đổi người`,pub:true});if(p.tablet)rs.push({k:"tablet",t:"đã đút lót Kính sự phòng",pub:p===S});
  T.push({id:p===S?"me":p.id,name:p===S?"Ngươi":p.name,rank:rkName(p),sung:p.sung,w,n6:nightsIn(p,6),reasons:rs})}
 const tot=T.reduce((a,x)=>a+x.w,0)||1;T.forEach(x=>x.share=Math.round(x.w*100/tot));return T.sort((a,b)=>b.w-a.w)}
const fl0=flip;flip=function(){let rows=null;try{rows=whyRows()}catch(e){}const r=fl0.apply(this,arguments);const t0=S&&S.tonight;let cause=S&&S.tonight?"tablet":"none";
 try{if(S&&!S.dead){const q=queenP();const LD=typeof ldOn==="function"&&ldOn();/* 10-night ledger: the custom is BY DAY there (BAL.nt.customDays), never this tuần roll */const CU=BAL.ag.emp.custom,tq=LD?0:S.tuan===0?CU[0]:S.tuan===1?CU[1]:0;const cur=tonightOf();
  if(S.tonight&&q&&tq&&!ntTaken()&&cur!==q&&nightCh(q)>0&&(typeof empOn==="function"&&empOn()?empCustom(q,cur,tq):roll(tq))){const lost=cur;
   if(lost===S){for(let i=Q.length-1;i>=0;i--)if(Q[i].pid==="ksp")Q.splice(i,1);Q.push({t:"Kính sự phòng",who:pEunCourt?pEunCourt("ksp"):undefined,h:`<p>Thẻ bài của ngươi đã được lật, nhưng hôm nay là ${S.tuan===0?"mùng một":"rằm"}: theo lệ, Hoàng thượng nghỉ ở cung Hoàng hậu.</p>`})}
   S.tonight=q===S?"me":q;if(q===S)pushDil(mkP("ksp"),"Kính sự phòng báo tin");cause="custom"}
  else if(S.tonight&&ntTaken()&&ntTaken().who!=="me")cause="stolen";
  /* review/night-tray (owner 29/11): with the 10-night ledger the tray = the PLAYED night. whyRows() above ran before the roll, when jcycle
     (cyLdDay null) still reads a woman in her cycle tuần as off the WHOLE tuần, so her card left the tray while the Emperor turned it for a
     day outside her cycle (tray and notice disagreed). After the roll cyTray reads the played day: read the rows again for that night. */
  if(LD&&typeof ldNow==="function"&&ldNow())try{rows=whyRows()}catch(e){console.error(e)}
  if(LD){const lc=typeof ldCause==="function"?ldCause():null;if(lc&&S.tonight&&cause==="tablet")cause=lc;
   /* the Hoàng hậu's card is never on the tray (OD 19:00Z): she has her custom days */if(rows&&q&&typeof ldCustomOn==="function"&&ldCustomOn())rows=rows.filter(x=>x.id!==(q===S?"me":q.id)||cause==="custom")}
  const t=tonightOf();S.nightWhy={wk:wk(),pick:t?(t===S?"me":t.id):null,flip0:t0?(t0==="me"?"me":t0.id):null/* the card he turned (KIT §67 card-flip) */,cause,day:S.tuan===0?"mùng một":S.tuan===1?"rằm":"",mood:MOODW[S.emp.mood],rows:rows||[],emp:S.empWhy&&S.empWhy.wk===wk()?Object.assign({},S.empWhy):null}}}catch(e){console.error(e)}return r};
window.nightWhy=function(){const d=S&&S.nightWhy;if(!d||d.wk!==wk())return null;const row=d.rows.find(x=>x.id===d.pick)||null;const tot=d.rows.reduce((a,x)=>a+x.w,0);
 const text=!d.pick?"Đêm nay Hoàng thượng không lật thẻ bài nào.":d.cause==="custom"?`Hôm nay là ${d.day}: theo lệ, Hoàng thượng nghỉ ở cung Hoàng hậu.`:d.cause==="stolen"?"Hoàng thượng bị mời sang cung khác giữa đường.":row?`${row.name}: Sủng ${row.sung} · dịp được lật thẻ: ${typeof chanceLvl==="function"?chanceLvl(row.share):word(row.share)} · ${row.n6} đêm trong sáu tuần gần đây · Hoàng thượng đang ${d.mood}`:"";
 let tx=text;try{const e=typeof empWhyTxt==="function"?empWhyTxt(d):"";if(e)tx=!d.pick?`${text} ${e}`:`${e} ${text}`}catch(x){}/* AG2: his own reason */
 return Object.assign({},d,{row,text:tx})};
})();
