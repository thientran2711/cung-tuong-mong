/* ================= jsangnay: K-SANG-NAY «SÁNG NAY» — ONE morning card (KIT §108; MAIN 217 CA-B3, chain-audit 30/11 §11) =================
   ★ 18 LAWS (dev/rules/START_CORE.md). Owner law 2 «NO MULTI-STEP CHAINS» (OD 30/11 ~08:05Z) + law 3 (every result names what changed):
   the new day used to be 8–18 taps / 8–14 screens EVERY morning (lonely-night + dawn pictures «Tiếp theo», the Tuần lục book opening by itself
   — cover + 11 pages, ✕ —, «Tin trong cung buổi này» ✕, «Tin trong cung · tổng kết tháng» ✕, every reward chest «Nhận», 1-option fillers
   «Kính sự phòng ghi sổ · Tiếp tục»). Now: ONE kit panel «Sáng nay» (kitPanel kind news, front of the queue) =
     head  : the day title (kitDayTitle: «Ngày N — …» / the cổ trang date + chapter)
     rows  : what the sources fed (kitSangNayAdd): birth first (top), then the night («Đêm không được triệu · <why>»), the dawn line
     news  : every news card of the turn folded, one row each (title + its first sentence), tap = it opens in place (the whole card, nothing lost)
     filler: a 1-option card whose option changes nothing («không đổi gì») becomes one row (its own text) — never a screen (whole-group rule 1)
     gifts : every reward box of the turn (kitReward: Bổng lộc, Rương bảo vật, Ngự tứ …) as ONE row of kit item tiles + its bạc; the gain was
             applied before the box (the box only shows it), so nothing is skipped
     book  : the Tuần lục row «Mở sổ» (and the stage rail «Tuần lục» all day): the book opens ON DEMAND only (j87 kbkWeekOpen)
     button: «Nhận tất cả» (gifts) / «Đã rõ» — 1 tap. The day's REAL choices (Bổng lộc · Lễ nghĩa, Ban cung, events …) follow as their own cards.
   FEED API (law 9, E2 feeds its rows — the morning birth, night results): kitSangNayAdd({k, kind:"birth"|"night"|"day"|"line"|"news", line, text,
     pic, top}) during the day turn (window.__snCollect); returns true when the row was taken (else: show your own screen as before).
     kitSangNayOn() → true when the «Sáng nay» card collects this turn.
   OFF (exactly as before): BAL.sangNay.on=false, bots / quiet (no UI), co-op rooms (their own book / night / week gates), a servant or home life.
   No save data: the card is a news panel in the queue (a reload shows its text, the folded news inside). Numbers: BAL.sangNay (law 4).
   Test: dev/test/b-chain-ca3.js (taps before/after, Fold 755x1000 + iPad 1180x820). ===================================================== */
Object.assign(BAL,{sangNay:{on:true,peekChars:90,tilesMax:12}});/* peekChars: the folded news row shows this many letters of its first sentence; tilesMax: item tiles shown (the rest «và N món khác») */
(function(){
const SN={rows:[],rew:[],stat:{built:0,news:0,rew:0,fill:0,rows:0,turns:0},last:null};window.SN=SN;try{if(typeof lifeStore==="function")lifeStore("SN «Sáng nay» rows / rewards / last (people of that life)",()=>{SN.rows=[];SN.rew=[];SN.last=null})}catch(e){}/* B-KIT-PK-2 job 7a (newlife-leak): per-life, emptied by kmReset */
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const plain=h=>String(h||"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();
function snOn(){try{return !!(BAL.sangNay&&BAL.sangNay.on)&&!window.__bot&&!(typeof quiet!=="undefined"&&quiet)&&!(window.COOPW&&COOPW.on)&&!!S&&!S.dead
 &&!(typeof isSrv==="function"&&isSrv())&&!(typeof isKc==="function"&&isKc())&&!(S.succ&&S.succ.on)}catch(e){return false}}
function kitSangNayAdd(r){if(!window.__snCollect||!r||!(r.line||r.text))return false;SN.rows.push(Object.assign({kind:"line"},r));return true}
window.kitSangNayAdd=kitSangNayAdd;window.kitSangNayOn=()=>!!window.__snCollect;
/* the reward boxes of the turn are held for the card (jne holds its own night tray: __kneHold first) */
{const kr=window.kitReward;if(typeof kr==="function"){window.kitReward=function(spec){if(window.__snCollect&&!window.__kneHold&&spec&&typeof spec==="object"){SN.rew.push(spec);return null}return kr.apply(this,arguments)};try{kitReward=window.kitReward}catch(e){}}}
/* the day title toast (jend → kitDayTitleShow) is the card's head in the «Sáng nay» morning */
{const t0=window.kitDayTitleShow;if(typeof t0==="function"){window.kitDayTitleShow=function(){if(window.__snCollect)return null;return t0.apply(this,arguments)};try{kitDayTitleShow=window.kitDayTitleShow}catch(e){}}}
/* a news card's body as kit HTML (kitPanel spec or a plain card) */
function snBody(m){try{const k=m.kit;if(k){let h="";if(k.facts)h+=kitFacts(k.facts,{group:k.group});if(k.rows)h+=kitRows(k.rows);
  (k.sections||[]).forEach(s=>{if(!s)return;h+=`<div class="kpsec">${s.h?`<h4 class="kpst">${s.h}</h4>`:""}${s.facts?kitFacts(s.facts,{group:false}):""}${s.rows?kitRows(s.rows):""}${s.html||""}</div>`});if(k.html)h+=k.html;return h||esc(k.sub||"")}
 return String(m.h||"")}catch(e){return String(m.h||"")}}
function snPeek(m){const t=plain(snBody(m)).replace(/^(Thượng|Trung|Hạ) tuần[^.·]*[.·]\s*/,"");const n=BAL.sangNay.peekChars;return t.length>n?t.slice(0,n).replace(/\s+\S*$/,"")+"…":t}
/* a read-only notice card of the turn (kind notice: «Thỉnh bình an mạch» …; no option, nothing runs when it closes) = one fold row too */
function snNote(m){try{return !!(m&&m.kind==="notice"&&!(m.opts&&m.opts.length)&&!m.onClose&&!m.pid&&!m.rk&&!(m.kit&&(m.kit.look||m.kit.view)))}catch(e){return false}}
/* a 1-option card whose option changes nothing (whole-group rule 1: never a screen) */
function snFiller(m){try{if(!m||!Array.isArray(m.opts)||m.opts.length!==1||m.pid||m.rk&&m.rk!=="neMorn")return false;const o=m.opts[0];if(!o||o.off)return false;
 const fx=o.fx||{};if(Object.keys(fx).some(k=>fx[k]))return false;return /không đổi gì/.test(String(o.hint||"")+" "+String(o.x||""))}catch(e){return false}}
function snTiles(dupT){const B=BAL.sangNay;const L=[];let bac=0;for(const s of SN.rew){for(const it of s.items||[])L.push(it);if(!(dupT&&s.title===dupT))bac+=+s.bac||0}
 const tiles=L.slice(0,B.tilesMax).map(it=>{try{return typeof kitItem==="function"?kitItem({src:it.img||it.src||"",name:it.n||it.name||"",grade:it.tier|0,size:"sm",tip:it.d||""}):`<span class="kchip">${esc(it.n||"")}</span>`}catch(e){return ""}}).join("");
 const more=L.length>B.tilesMax?`<span class="ksn-more">và ${L.length-B.tilesMax} món khác</span>`:"";
 const from=[...new Set(SN.rew.filter(s=>!(dupT&&s.title===dupT)||(s.items||[]).length).map(s=>s.title===dupT?"Đồ phát":s.title||"").filter(Boolean))].join(" · ");
 return {html:`<div class="ksn-gifts">${tiles}${more}</div>`,from,bac,n:L.length}}
function snBuild(){const B=BAL.sangNay;const rows=SN.rows.slice();const news=[],fill=[];
 for(let i=0;i<Q.length;i++){const m=Q[i];if(!m||m.__sn)continue;if((typeof dqIsNews==="function"?dqIsNews(m):(m.kind==="news"||/^Tin trong cung/.test(String(m.t||""))))||snNote(m)){news.push(m);Q.splice(i--,1);continue}
  if(snFiller(m)){fill.push(m);Q.splice(i--,1);try{const o=m.opts[0];if(o.go)o.go()}catch(e){}}}
 if(!rows.length&&!news.length&&!fill.length&&!SN.rew.length)return null;
 const sec=[];
 const top=rows.filter(r=>r.top||r.kind==="birth"),rest=rows.filter(r=>!(r.top||r.kind==="birth"));
 const LAB={birth:"Hỷ sự",night:"Đêm qua",day:"Hôm nay",line:"",news:"Tin"};
 const rowOf=r=>[r.label||LAB[r.kind]||"",`${r.line?`<b>${esc(r.line)}</b>`:""}${r.line&&r.text?" · ":""}${esc(r.text||"")}`,r.cls||(r.kind==="birth"?"g":"t")];
 if(top.length)sec.push({h:"",rows:top.map(rowOf)});
 const fr=fill.map(m=>[m.t||"",esc(plain(m.h)),"t"]);
 if(rest.length||fr.length)sec.push({h:"",rows:rest.map(rowOf).concat(fr)});
 if(news.length)sec.push({h:`Tin sáng nay · ${news.length}`,/* news + read-only notices, one fold row each */html:news.map((m,j)=>`<details class="ksn-fold" data-snn="${j}"><summary><b>${esc(m.t||"Tin")}</b><span>${esc(snPeek(m))}</span></summary><div class="ksn-nb">${snBody(m)}</div></details>`).join("")});
 const book=!!(window.__kbkWeek&&window.__kbkWeek.wk===wk());
 if(book)sec.push({h:"",html:`<div class="ksn-book">${kitRows([["Tuần lục","sổ ghi việc tuần trước: chạm «Mở sổ» khi muốn đọc","t"]])}<button type="button" class="kbtn alt ksn-bk" data-snbook="1">Mở sổ</button></div>`});
 const C0=Q.find(snHostable)||null;
 /* one number per thing (law 3): a box whose title is the hosted card's own (Bổng lộc tháng …) shows only its items here; its bạc is on that card */
 let g=null;if(SN.rew.length){g=snTiles(C0&&C0.t);if(g.n||g.bac)sec.push({h:g.from||"Ban thưởng",html:(g.n?g.html:"")+(g.bac?kitRows([["Bạc",`+${g.bac}`,"g"]]):"")})}
 let head="";try{head=typeof kitDayTitle==="function"?kitDayTitle():""}catch(e){}
 /* THE DAY'S FIRST REAL CHOICE lies UNDER the summary on the same screen (chain-audit §11 «the day's real choices as Bàn bài cards under it»):
    its own text as the last section, its own options as the card's options; a pick plays THAT card (snChoose below: its price, roll, result
    card and log line, its save route) and also closes «Sáng nay» — so a morning with one choice is 3 taps (pick ✓ + result) */
 const C=C0;if(C)sec.push(snHostSec(C));
 const m=kitPanel({kind:"news",title:"Sáng nay",view:1/* a list of matters: no person guessed from its words (news-layout rule) */,sections:(head?[{h:"",html:head}]:[]).concat(sec),btn:C?undefined:g&&g.n?"Nhận tất cả":"Đã rõ",cls:"ksn-card",
  onClose:()=>{try{if(g&&g.n)log(`Sáng nay nhận: ${SN.last&&SN.last.items||""}.`)}catch(e){}}},true);
 m.kind="news";m.__sn=1;if(C){snHost(m,C,g&&g.n?"Nhận tất cả":"Đã rõ");SN.stat.host=(SN.stat.host||0)+1}
 SN.last={news:news.length,fill:fill.length,rew:SN.rew.length,rows:rows.length,items:SN.rew.flatMap(s=>(s.items||[]).map(i=>i.n||i.name)).filter(Boolean).join(", ")+(g&&g.bac?`${g.n?", ":""}${g.bac} bạc`:"")};
 SN.stat.built++;SN.stat.news+=news.length;SN.stat.fill+=fill.length;SN.stat.rew+=SN.rew.length;SN.stat.rows+=rows.length;return m}
/* E2-HOME-GUEST-6 (RV-E2-57 O3): the panel and the hosted card share ONE option set — the panel's options, its button and the hosted section are READ
   from the hosted card at every draw (getters), never a copy taken at build: a card whose options are rebuilt before its draw (jhguest hgDedupe:
   the hg face from her chest NOW; jev3 / jeitem / jselxsc / jtoilr rebuild m.opts too) shows on «Sáng nay» exactly what its tap runs. A hosted card
   withdrawn or answered elsewhere (jhguest hgDrop / __hgAns) or gone from the queue leaves the panel: no section, no options, its own button. */
function snLive(C){try{if(!C||C.__hgDrop||C.__hgAns)return false;if(Q.includes(C))return true;return !!(typeof DQ==="object"&&DQ&&Array.isArray(DQ.park)&&DQ.park.includes(C))}catch(e){return false}}
function snHostSec(C){return{get h(){return snLive(C)?esc(C.t||""):""},get html(){return snLive(C)?snBody(C):""}}}
function snHost(m,C,btn){m.__snC=C;const d=(k,g)=>Object.defineProperty(m,k,{configurable:true,enumerable:true,get:g,set(x){/* one set: it lives on the hosted card */if(k==="opts"&&snLive(C))C.opts=x}});
 d("opts",()=>snLive(C)?C.opts:undefined);d("ev",()=>snLive(C)?C.ev:undefined);d("btn",()=>snLive(C)?undefined:btn)}
window.snHosted=m=>m&&m.__sn&&snLive(m.__snC)?m.__snC:null;
/* a card that can lie under the summary: a plain choice card (≥ 2 options) — never a scene / dialogue / life / look-up / night card */
function snHostable(m){try{return !!(m&&!m.__sn&&Array.isArray(m.opts)&&m.opts.length>=2&&!m.dlg&&!m.nl&&!m.thin&&!m.faces&&!(m.kit&&(m.kit.scene||m.kit.look||m.kit.view))&&!/pcm/.test(m.cls||"")&&m.pid!=="nfch"&&m.pid!=="entpick"&&!dqIsNewsSafe(m))}catch(e){return false}}
function dqIsNewsSafe(m){try{return typeof dqIsNews==="function"?dqIsNews(m):m.kind==="news"}catch(e){return false}}
/* a pick on «Sáng nay» = the same pick on the hosted card (the summary closes; the hosted card runs its own chooseM path in full) */
{const c0=chooseM;chooseM=function(i){try{const m=Q[0];if(m&&m.__sn&&m.__snC&&m.opts&&m.opts[i]){const C=m.__snC;const j=Q.indexOf(C);if(j>0){Q.shift();Q.splice(Q.indexOf(C),1);Q.unshift(C);try{if(m.onClose)m.onClose()}catch(e){}return c0.call(this,i)}}}catch(e){console.error("sangNay pick",e)}return c0.apply(this,arguments)};window.chooseM=chooseM}
/* THE TURN: collect during the whole day turn (endTurn, outermost: loaded last), build after it */
{const e0=endTurn;endTurn=function(){const on=snOn();const d0=on?wk():null;if(!on)return e0.apply(this,arguments);
  SN.rows=[];SN.rew=[];window.__snCollect=1;let r;try{r=e0.apply(this,arguments)}finally{window.__snCollect=0}
  try{SN.stat.turns++;if(S&&!S.dead&&wk()!==d0){const m=snBuild();const busy=(typeof kmBusy!=="undefined"&&kmBusy)||(typeof KMQ!=="undefined"&&KMQ.length)||!!document.querySelector(".kmov:not(.km-out)");/* the old day's scene (night card) first: the kit paints the queue after it (jdayq) */if(m&&!busy&&typeof $==="function"&&$("modal").hidden&&!(typeof dqDawn==="function"&&dqDawn()))showModal()}else if(SN.rew.length){/* the day did not turn: show the held boxes as before */const R=SN.rew.slice();SN.rew=[];for(const s of R)try{window.kitReward(s)}catch(e){}}}catch(e){console.error("sangNay",e)}
  return r}}
/* taps inside the card: «Mở sổ» opens the week book over it */
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-snbook]");if(!b)return;e.preventDefault();e.stopPropagation();try{if(typeof kbkWeekOpen==="function")kbkWeekOpen()}catch(x){console.error(x)}},true);
/* the stage rail «Tuần lục» (KIT §77 label variant): the week book on demand, all day */
try{if(window.kitStageRail)kitStageRail.add({id:"tuanluc",order:45,label:"Tuần lục",title:"Tuần lục · sổ ghi việc tuần trước",count:()=>{try{const W=window.__kbkWeek;return W&&W.built&&W.built.pages?Math.max(0,W.built.pages.length-1):""}catch(e){return ""}},
 when:()=>{try{return !!(S&&!S.dead&&window.__kbkWeek&&window.__kbkWeek.wk===wk()&&!document.querySelector("#dawn.on"))}catch(e){return false}},onTap:()=>{try{kbkWeekOpen()}catch(e){}}})}catch(e){}
/* kit look (§108): rows / panel / tiles are the existing kit parts; only the fold row and the tile strip are new */
{const st=document.createElement("style");st.id="ksn-css";st.textContent=`
.ksn-fold{border-top:1px solid var(--k-line,#d9c7a3);padding:6px 0}
.ksn-fold>summary{list-style:none;cursor:pointer;display:flex;flex-wrap:wrap;gap:2px 8px;align-items:baseline;min-height:var(--k-tap,40px);padding:4px 26px 4px 0;position:relative}
.ksn-fold>summary::-webkit-details-marker{display:none}
.ksn-fold>summary::after{content:"▸";position:absolute;right:6px;top:8px;color:var(--k-gold,#a8823a);transition:transform .2s}
.ksn-fold[open]>summary::after{transform:rotate(90deg)}
.ksn-fold>summary>span{color:var(--k-ink2,#6b5a45);font-size:.92em}
.ksn-fold[open]>summary>span{display:none}
.ksn-nb{padding:2px 0 6px}
.ksn-gifts{display:flex;flex-wrap:wrap;gap:6px;align-items:flex-start}
.ksn-more{align-self:center;color:var(--k-ink2,#6b5a45);font-size:.9em}
.ksn-book{display:flex;align-items:center;gap:8px;justify-content:space-between}
.ksn-book>.kpkb,.ksn-book>div:first-child{flex:1 1 auto}
.ksn-book>.ksn-bk{flex:0 0 auto;white-space:nowrap}
`;document.head.appendChild(st)}
try{if(typeof KIT_SAMPLES!=="undefined")KIT_SAMPLES.push({id:"§108",title:"kitSangNay «Sáng nay» (K-SANG-NAY): one morning card",html:()=>`<p>Sample: play a day turn (Sang ngày mới) — the card opens first: night line, news folded, gifts as tiles, «Mở sổ», one button.</p>`})}catch(e){}
})();
