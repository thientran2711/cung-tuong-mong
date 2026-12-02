/* ================= jrebirth: N22 D — FAST REBIRTH + «ĐÃ GẶP» (E2-N22-REBIRTH, owner 01/12 ~21:00Z, MAIN CHÍNH 220; brief dev/handover/briefs/e2-n22.md) =================
   Owner (verbatim, OD law 15): «D fast rebirth (one tap end card → identity card, skip seen intro) + «Đã gặp N lần» page with Phúc duyên milestones;
   KEEP the −30 early-quit as it is». Table before code: dev/handover/reports/e2-n22-rebirth.md (handover branch).
   1. ONE TAP: the end card's «Chuyển kiếp» (j32 btn, onClose = start) leads straight to the identity card (j52 nlCard): the Luân hồi roulette (jk2b
      kitRoulette) is skipped on a rebirth from the end card once she has seen it on this device. «Bắt đầu kiếp mới» from the title keeps it.
      The klife picture gate (jload) is a loading guard, not an intro: untouched. Co-op lives: untouched (the room's own flow).
   2. SEEN INTRO: the Tiền truyện panels (joi, 4 on the direct road / 3 on a home road) of an origin she already met in an earlier life collapse to the
      LAST panel (it holds the real tiles: Xuất thân · Cao nhất kỳ này · Sắp qua · Xét theo, and the «Vào cung» gate).
   3. «Đã gặp» section in Sổ luân hồi (pastHTML: title page + Nhật ký tab): lives closed / lives trọn / endings met, one kit row per ending
      «Đã gặp N lần», the milestone rows. Store «ctm-rbtally» (across lives, never capped like the 40-line lifeLog).
   4. Milestones (BAL.rb, law 4) pay Phúc duyên ONCE ever, at the ending that reaches them, one line on the end card. Only TRỌN lives count (jkiep):
      a kiếp dở dang is counted in «Đã gặp» but never toward a milestone. The −30 early-quit rule (jkiep KIEP.pen) is not touched.
   Old books: the tally is seeded from Sổ luân hồi (lives, trọn, origins met); milestones already passed are marked reached, no back pay (j52 precedent). */
const RB_KEY="ctm-rbtally";
function rbCoop(){try{return !!((window.COOPW&&COOPW.on)||(typeof S!=="undefined"&&S&&S.coopRoom))}catch(e){return false}}
function rbTxt(x){return String(x||"").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim()}
function rbSeed(){const T={v:1,n:0,t:0,e:{},ms:{},oi:{},rs:0};let L=[];try{L=typeof lifeLog==="function"?lifeLog():[]}catch(e){}
 if(!L.length){try{L=store.get("cung-kiep")||[]}catch(e){}}
 T.n=L.length;T.t=L.filter(x=>!/dở dang|Bỏ ngang/i.test(String(x&&x.f||""))).length;T.rs=T.n?1:0;
 L.forEach(x=>{try{const o=(typeof ORIGINS!=="undefined"?ORIGINS:[]).find(g=>g.n===(x&&x.o)||g.on===(x&&x.o));if(o)T.oi[o.k]=1}catch(e){}});
 rbMsMark(T,false);return T}
function rbGet(){let T=null;try{T=store.get(RB_KEY)}catch(e){}if(!T||typeof T!=="object"||T.v!==1){T=rbSeed();rbSet(T)}T.e=T.e||{};T.ms=T.ms||{};T.oi=T.oi||{};return T}
function rbSet(T){try{store.set(RB_KEY,T)}catch(e){}}
function rbEnds(T){return Object.keys(T.e).filter(k=>T.e[k].t>0).length}
/* milestones reached now and not yet marked: marked; pay → Phúc duyên (seed: no back pay). Returns [[name,pd],…] newly reached */
function rbMsMark(T,pay){const B=BAL.rb.ms,got=[];const chk=(kind,have)=>B[kind].forEach(([c,pd,nm])=>{const id=kind+c;if(have>=c&&!T.ms[id]){T.ms[id]=1;if(pay)got.push([nm,pd])}});
 chk("lives",T.t);chk("ends",rbEnds(T));return got}
/* ---------- 1. one tap: the end card closes into the identity card, no roulette ---------- */
(function(){if(typeof kitRoulette!=="function")return;const r0=kitRoulette;kitRoulette=function(o){let fast=false;try{fast=!!window.__rbFast&&!rbCoop()&&rbGet().rs}catch(e){}
 window.__rbFast=0;try{const T=rbGet();if(!T.rs){T.rs=1;rbSet(T)}}catch(e){}
 if(fast){try{o&&o.done&&o.done()}catch(e){}return}return r0.apply(this,arguments)}})();
/* ---------- 3+4. the tally at the ending, milestones, the end-card line ---------- */
(function(){const o0=over;over=function(h,t,fate,alive){if(typeof S==="undefined"||!S||S.dead)return o0.apply(this,arguments);
 let tron=true;try{tron=typeof kpCheck==="function"?!!kpCheck():true}catch(e){}
 const r=o0.apply(this,arguments);
 try{const m=Q.find(x=>x&&(x.kend||x.cls==="end"));const key=rbTxt((m&&m.endH)||h)||rbTxt(fate)||"Kiếp này";const nm=rbTxt(S.kend)||key;
  if(!rbCoop()&&!S.rbDone){S.rbDone=1;const T=rbGet();T.n++;if(tron)T.t++;const e=T.e[key]||(T.e[key]={nm,n:0,t:0});e.nm=nm;e.n++;if(tron)e.t++;
   const got=tron?rbMsMark(T,true):[];rbSet(T);
   if(got.length){const sum=got.reduce((a,x)=>a+x[1],0);pdSet(pdGet()+sum);S.pdLife=(S.pdLife||0)+sum;
    got.forEach(([n2,pd])=>{try{log(`<span class="pdl">+${pd} Phúc duyên: mốc luân hồi «${n2}».</span>`)}catch(x){}});
    if(m&&typeof endRowsSet==="function"&&typeof pdEndPaint==="function"&&m.pdP){m.msSum=(m.msSum||0)+sum;/* law 10 (E2-N22-ENDCARD-3): one kit row under the Phúc duyên row; the ONE «Tổng» stays on that row */
     endRowsSet(m,"ms",[["Mốc luân hồi",got.map(([n2,pd])=>`«${n2}»: <b class="g">+${pd} Phúc duyên</b>`),"g"]]);pdEndPaint(m)}
    else if(m){const L=`<p class="pdend">Mốc luân hồi ${got.map(([n2,pd])=>`«${n2}»: <b class="g">+${pd} Phúc duyên</b>`).join(", ")} · Tổng: <b>${pdGet()}</b>.</p>`;/* right under the life's Phúc duyên line (j52), else at the end */const i=m.h.lastIndexOf('<p class="pdend">');const j=i<0?-1:m.h.indexOf('</p>',i);m.h=j<0?m.h+L:m.h.slice(0,j+4)+L+m.h.slice(j+4)}}}
  if(m&&Q[0]===m)showModal()}catch(e){console.error("rebirth",e)}
 return r}})();
/* the end card's «Chuyển kiếp» = start() while the life just ended and the title is not up (the title's «Bắt đầu kiếp mới» calls start() with the title open) */
(function(){const s0=start;start=function(){try{const T=$("title");window.__rbFast=(typeof S!=="undefined"&&S&&S.dead&&(!T||T.hidden)&&!rbCoop())?1:0}catch(e){window.__rbFast=0}return s0.apply(this,arguments)}})();
/* ---------- 2. seen intro: an origin met in an earlier life keeps only the last Tiền truyện panel ---------- */
(function(){const a0=nlAccept;nlAccept=function(){const was=typeof NLP!=="undefined"&&NLP;const r=a0.apply(this,arguments);
 try{window.__rbFast=0;if(was&&S&&!S.dead&&!rbCoop()&&S.origin){const k=S.origin.k,T=rbGet();const P=Q.filter(m=>m&&m.oiP);
  if(T.oi[k]&&P.length>1){const last=P.reduce((a,m)=>m.oiP>a.oiP?m:a);const head=Q[0];Q=Q.filter(m=>!m.oiP||m===last);last.t=String(last.t||"").replace(/ · \d+\/\d+$/,"");
   if(head&&head.oiP)showModal()}
  if(!T.oi[k]){T.oi[k]=1;rbSet(T)}}}catch(e){console.error("rebirth intro",e)}return r}})();
/* ---------- 3. «Đã gặp» in Sổ luân hồi (kit rows only) ---------- */
function rbBookHTML(){const T=rbGet();const B=BAL.rb;const E=Object.keys(T.e).map(k=>T.e[k]).sort((a,b)=>b.n-a.n);
 const rows=[["Kiếp đã khép lại",`<b>${T.n}</b>`,""],["Kiếp trọn",`<b>${T.t}</b>`,""],["Kết cục đã gặp",`<b>${E.length}</b> loại`,E.length?"g":""]];
 E.slice(0,B.rows).forEach(e=>rows.push([`«${kpEsc(e.nm)}»`,`Đã gặp ${e.n} lần`,""]));
 if(E.length>B.rows)rows.push(["Còn nữa",`${E.length-B.rows} kết cục khác`,""]);
 const ms=(kind,have,unit)=>{const L=B.ms[kind];const done=L.filter(([c])=>T.ms[kind+c]);const nx=L.find(([c])=>!T.ms[kind+c]);
  if(done.length)rows.push(["Mốc đã đạt",done.map(x=>`«${x[2]}»`).join(", "),"g"]);
  if(nx)rows.push(["Mốc tới",`«${nx[2]}»: ${have}/${nx[0]} ${unit} · +${nx[1]} Phúc duyên`,""])};
 ms("lives",T.t,"kiếp trọn");ms("ends",rbEnds(T),"kết cục trong kiếp trọn");
 rows.push(["Ghi chú","Mốc chỉ tính kiếp trọn; mỗi mốc được Phúc duyên một lần."]);
 return `<h3>Đã gặp</h3>`+kitRows(rows)}
if(typeof pastHTML==="function")(function(){const p0=pastHTML;pastHTML=function(){const h=p0.apply(this,arguments);try{return h+rbBookHTML()}catch(e){console.error("rebirth book",e);return h}}})();
window.rbBookHTML=rbBookHTML;
/* old book: seed the tally the first time this build runs (no back pay) */
try{rbGet()}catch(e){}
