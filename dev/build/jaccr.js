/* ================= jaccr: ACCUSE-READY (owner 29/11 ~18:15Z iPad «Ủa, rồi mấy nút tố cáo tố giác khi có đủ bằng chứng nằm đâu rồi»; MAIN 202 order, review/accuse-ready) =================
   WHY she lost it: KIT §6.4b (OD 27/11 ~00:32Z / ~00:42Z) made the Hậu cung person card info-only (2 buttons Tìm gặp · Ghé cung, acts hidden in .kppact), so the only
   road left from the card was a plain info chip «Chứng cứ N ›» → evidence panel; nothing told her when a charge became full. This module keeps §6.4b (no act button on
   the card) and makes the road obvious, ONE path (j78 evidenceActs / evidenceDo, jcharge chReady / chNeed — law 4, nothing re-computed):
   (1) CARD CHIP (both chip sources: j79 rvCard wrap + jpcf pcfIntel): kit chip (.chip.kchipb, opens the evidence panel like «Đã biết ›»):
       ready → kit gain tone «.chip.ok» «Đủ chứng cứ tố giác ›»; else «Chứng cứ M/N ›» (M pieces of the charge she is closest to, N its need; .hot once she holds any).
       Shown once she holds a piece (as LIVE); with no piece the card adds no line (law 10: the §6.4b «Thông tin» tab never scrolls).
   (2) HÀNH SỰ (her home for person acts, OD 27/11 ~00:32Z): one kit deck card «Tố giác» per consort with a FULL charge; tap = her evidence panel (the act runs
       there, by its own odds and cost — no second roll, no second spend).
   (3) ONE kit notice (§42.2 kitNotice) «Đủ chứng cứ tố giác <tên>» the first time a charge becomes full (per consort + charge; again only after it was spent / lost).
   (4) Evidence panel: the accusation road (Tố giác / Trình Hoàng hậu / Xử tội) always shows; when the pieces are short its reason reads «cần N chứng cứ, đang có M»
       (+ «cần W nhân chứng, đang có X» for nặng / tử tội); Uy hiếp / Bán keep j78's «cần 1 chứng cứ, đang có M». LAW 1: NPCs accuse her through the same gate
       (jcharge accOK = chOK(a,t)); her mirror warning is jaccw «aw:» (unchanged). */
const ACCR={roads:["accuse","trinhhh","judge"],t:0,sig:"",ms:250};
function accrFor(v){return !!(S&&v&&v!==S&&typeof rivals!=="undefined"&&rivals.includes(v))}
function accrRoad(v){try{return (evidenceActs(v)||[]).find(a=>ACCR.roads.includes(a.k))||null}catch(e){return null}}
/* {c, a} when a charge is full AND its road can run now (no busy / rank lock), else null */
function accrReady(v){try{if(!accrFor(v)||!v.alive||v.out)return null;const c=chReady(S,v);if(!c)return null;const a=accrRoad(v);return a&&!a.why?{c,a}:null}catch(e){return null}}
/* the charge she is closest to: pieces held / pieces needed (+ witnesses for nặng / tử tội) */
function accrNeed(v){try{const c=chReady(S,v)||chChase(S,v);if(!c){const n=typeof accNeed==="function"?accNeed(v):1;return{c:null,need:n,have:0,wn:0,w:0}}
 return{c,need:chNeed(v,c),have:chHave(S,v,c),wn:chWitNeed(v,c),w:chWit(S,v,c)}}catch(e){return{c:null,need:1,have:0,wn:0,w:0}}}
function accrWhy(v){const n=accrNeed(v);const x=[n.have<n.need?`cần ${n.need} chứng cứ, đang có ${n.have}`:"",n.w<n.wn?`cần ${n.wn} nhân chứng, đang có ${n.w}`:""].filter(Boolean).join("; ");return x}
function accrChip(v){const r=accrReady(v);if(r)return `<button class="chip ok kchipb" data-kev="${v.id}" data-accr="1" title="Xem chứng cứ">Đủ chứng cứ tố giác ›</button>`;
 const n=accrNeed(v);return `<button class="chip${n.have>0||(v.ev|0)>0?" hot":""} kchipb" data-kev="${v.id}" title="Xem chứng cứ">Chứng cứ ${n.have}/${n.need} ›</button>`}
const ACCR_CHIP=/<button class="chip[^"]*kchipb" data-kev="[^"]*"[^>]*>[\s\S]*?<\/button>/;
/* (4) the reason on the accusation road */
(function(){if(typeof evidenceActs!=="function")return;const e0=evidenceActs;evidenceActs=function(p){const R=e0.apply(this,arguments);try{if(!accrFor(p)||chOK(S,p))return R;const nt=chNeedTxt(S,p);
 for(const a of R)if(ACCR.roads.includes(a.k)&&a.why&&a.why===nt){const w=accrWhy(p);if(w)a.why=w}}catch(e){console.error("accr why",e)}return R}})();
/* (4b) law 3 / 11: the accused's punishment IS her gain on every accusation road (Tố giác / Trình Hoàng hậu / Xử tội) — the kit parser read «<tên> bị giáng …» as a
   loss (red Kèm) and printed «Thành: Không được gì thêm»; the gain is marked as gain (the j15 / ACT-MOVE-6 «<span class="g">» convention) and the line rebuilt by j78's formula */
(function(){const e0=evidenceActs;evidenceActs=function(p){const R=e0.apply(this,arguments);try{for(const a of R){if(!ACCR.roads.includes(a.k)||!a.gain||!a.gain.length||/class="g"/.test(a.gain[0]))continue;
 a.gain=[`<span class="g">${a.gain[0]}</span>`].concat(a.gain.slice(1));
 a.line=[a.odds,a.cost.length?"tốn: "+a.cost.join(", "):"",a.gain.length?"thành: "+a.gain.join(" · "):"",a.odds&&a.fail&&a.fail.length?"hỏng: "+a.fail.join(" · "):"",a.risk&&a.risk.length?"kèm: "+a.risk.join(" · "):""].filter(Boolean).join(" · ")}}catch(e){console.error("accr gain",e)}return R}})();
/* (1) the chip — j79's rvCard chip and jpcf's «Thông tin» chip */
(function(){if(typeof rvCard!=="function")return;const r0=rvCard;rvCard=function(v){let h=r0.apply(this,arguments);try{if(accrFor(v)&&ACCR_CHIP.test(h))h=h.replace(ACCR_CHIP,accrChip(v))}catch(e){}return h}})();
(function(){if(typeof pcfIntel!=="function")return;const p0=pcfIntel;pcfIntel=function(e){let h=p0.apply(this,arguments);try{if(!accrFor(e)||!e.alive||!h||!((e.ev|0)>0||accrReady(e)))return h;/* law 10 (kit-person-panel: 0 scrolling tab): no extra chip line on a card where she holds nothing — the road then shows in her evidence panel only */const c=accrChip(e);
 if(ACCR_CHIP.test(h))return h.replace(ACCR_CHIP,c);if(h.includes('<div class="kchips">'))return h.replace('<div class="kchips">',`<div class="kchips">${c} `);return h.replace(/<\/div>$/,`<div class="kchips">${c}</div></div>`)}catch(x){}return h}})();
/* (2) Hành sự cards + (3) the notice — one sync, at most every ACCR.ms */
function accrCard(v,r){const a=r.a;const to=a.k==="trinhhh"?"trình Hoàng hậu xử":a.k==="judge"?"ngươi xử tội":"tâu Hoàng thượng";let o=100;try{const x=actOdds(S,v,a.k==="judge"?"accuse":a.k);if(x!=null)o=oddsCl(x)}catch(e){}
 return{n:"Tố giác",accr:v.id,t:`Đủ chứng cứ tội ${chName(r.c).toLowerCase()} của ${NM(v)}: ${to}. Chạm để xem chứng cứ và tố.`,dom:"Mưu kế",o:a.k==="judge"?100:o,k:typeof harmK==="function"?harmK(v,a.k==="judge"?"accuse":a.k):BAL.time.cost.harm,c:{},w:{},l:{},tonX:(()=>{try{return typeof chUseTxt==="function"?chUseTxt(a.k==="judge"?"judge":a.k,S,v)||"":""}catch(e){return""}})()/* D-EVID-DOOR (B-RV-1): the same Tốn as the door plaque — the proof spent */,lx:(a.fail||[]).map(x=>String(x).replace(/<[^>]+>/g,"")).join(" · ")/* law 3: the card's Bại = the road's own «hỏng» (j78), never «Tốn công, không được gì» */,x:(()=>{const g=(a.gain||[])[0]||"",f=(a.fail||[]).map(x=>String(x).replace(/<[^>]+>/g,"")).join(" · ");const g2=String(g).replace(/,\s+/g," và ")/* the kit splits one Thành piece at «, » (KR-EVD-9): one punishment stays one piece */;return g?`thành: ${g2}${f?` · hỏng: ${f}`:""}`:""})()/* D-EVID-DOOR (B-RV-1 / RV-221 #4): labelled, so the card prints Thành = the punishment, Bại = the road's hỏng (j25 passes a labelled x whole) */,lock:false}}
function accrSync(force){try{if(!S||S.dead||typeof rivals==="undefined")return;const now=Date.now();if(!force&&now-ACCR.t<ACCR.ms)return;ACCR.t=now;
 const R=new Map();for(const v of rivals){const r=accrReady(v);if(r)R.set(v.id,{v,r})}
 /* notices */S.accrN=S.accrN||{};for(const [id,{v,r}] of R){const k=id+":"+r.c;if(!S.accrN[k]){S.accrN[k]=1;try{if(typeof kitNotice==="function")kitNotice({id:"accr:"+id,line:`Đủ chứng cứ tố giác ${NM(v)}`,text:`Ngươi đã đủ chứng cứ tội ${chName(r.c).toLowerCase()} của ${NM(v)}. Tố giác ở thẻ «Tố giác» (Hành sự) hoặc mục chứng cứ trên thẻ của nàng.`,go:()=>{const x=RV(id);if(x)kitEvidencePanel(x)},goLabel:"Xem chứng cứ"})}catch(e){console.error("accr notice",e)}}}
 /* E2-EXCESS (N6, OD L2893): the memory key lives while the charge stays FULL (chReady), not while its road can run this instant — before, a busy / locked
    buổi deleted the key and the same «Đủ chứng cứ tố giác <tên>» came back 28–72 times a life for one person (robot lives F7/I11/I13); now once until spent / lost */
 for(const k of Object.keys(S.accrN)){const id=k.split(":")[0];const x=R.get(isNaN(+id)?id:+id)||R.get(id);let full=null;try{const v=x?x.v:(typeof RV==="function"?RV(isNaN(+id)?id:+id):null);const kc=k.slice(id.length+1);full=v&&accrFor(v)&&v.alive&&!v.out?chReady(S,v,kc):null}catch(e){}/* THIS key's own charge (chReady with c): when her best charge moves to
    another full one (theft ↔ vu oan, robot F11 2/2–2/6) the first stays remembered while it is still full */
  if(!x){try{if(typeof kitNoticeDrop==="function")kitNoticeDrop("accr:"+id)}catch(e){}}if(!full)delete S.accrN[k]}
 /* deck */if(!Array.isArray(deck))return;const have=new Set();deck=deck.filter(a=>{if(!a||a.accr==null)return true;if(!R.has(a.accr)||have.has(a.accr))return false;have.add(a.accr);return true});
 for(let i=0;i<deck.length;i++){const a=deck[i];if(a&&a.accr!=null){const x=R.get(a.accr);deck[i]=accrCard(x.v,x.r)}}
 for(const [id,{v,r}] of R)if(!have.has(id))deck.unshift(accrCard(v,r))/* on TOP of Hành sự: a ready charge is the first thing she sees there */}catch(e){console.error("accr sync",e)}}
(function(){if(typeof deal==="function"){const d0=deal;deal=function(){const r=d0.apply(this,arguments);accrSync(true);return r}}
 if(typeof render==="function"){const r0=render;render=function(){accrSync(false);return r0.apply(this,arguments)}}
 if(typeof act==="function"){const a0=act;act=function(i){const a=Array.isArray(deck)?deck[i]:null;if(a&&a.accr!=null){if(Q.length||S.dead)return;const v=RV(a.accr);if(v)kitEvidencePanel(v);return}return a0.apply(this,arguments)}}})();
window.accrSync=accrSync;window.accrReady=accrReady;window.accrChip=accrChip;
/* MAIN 202 rec (1): when a charge is ready, her evidence panel opens straight on «Dùng chứng cứ» (the section scrolls into view inside the panel; nothing else moves) */
(function(){if(typeof kitEvidencePanel!=="function")return;const k0=kitEvidencePanel;kitEvidencePanel=function(v){const r=k0.apply(this,arguments);try{if(accrReady(v))setTimeout(()=>{try{const M=document.getElementById("modal");if(!M||M.hidden)return;
 const h=[...M.querySelectorAll("h3,h4,.kpst,.kpsh")].find(e=>/^Dùng chứng cứ$/i.test((e.textContent||"").trim()));if(h)h.scrollIntoView({block:"start",behavior:"auto"})}catch(e){}},450)}catch(e){}return r}})();
