/* ================= jevc: DAILY BIG-EVENT CAP (owner OD 26/11 ~01:25Z «1 ngày ấp tới 1 đống sự kiện, lúc thì lễ hội, lúc thì kỳ ngộ, lúc thì người
   này tới tìm, lúc thì người kia hại, quá nhiều trong 1 ngày»; ~04:20Z «sự kiện diễn ra liên tục, người tìm liên tục, quá ngộp»). Numbers: BAL.evc (jbalsp.js).
   ONE count per game day (tuần) = big cards she was SHOWN today (S.evc.n, counted once per card when painted) + big cards already waiting in Q
   (made this tick, or carried from yesterday by jspread). evcKind(card) names the kind from the card's own tag (pid / title):
     fest  (fixed-date festival day: never refused; the day's festival takes one slot first)
     harm  (j70 plot beats: Mưu hại / Lời cảnh báo / Sau vụ mưu hại …; an urgent aftermath still comes)
     visit (j24 «Có người đến», jgreet stage visitor, jagent «Có người tìm đến», «Một ánh mắt», jagknow «Có người bán tin» — a servant coming to sell news)
   EXEMPT on purpose (BIG review 6): jagent «Ngươi bắt gặp» = what she SEES at the place she walked to this khắc (her own move, the world in front of
   her — law 6 real time; holding it would show a deed after it is over); news notices (kind news), endings, must / forced cards.
     ky    (Kỳ ngộ)
     opt   (j68 life events, j72 «Việc nhờ» / Phụ tuyến, jreign, j71 «Lập công», «Việc khó xử»)
   Gates (wraps, loaded last): kyArrive (her roll), approachOne, gmCard, agScene (a deed aimed at her: the consort puts it off, never lands without her choice), show70
   (a non-urgent beat waits), evBusy (every optional source already asks it), makeDil; and at paint (showModal): a big card of a full day
   waits in EVCW for a later day (harm beats are never held: a warning must come before its plot). A refused event is NOT lost: its own gate keeps its state
   (a plot keeps p.pend, Kỳ ngộ keeps its pity, a visitor's reason stays) → a later day. No player-visible text, no random draw.
   Test: dev/test/stat-pace.js (unit + simulated days). */
function evcKind(m){if(!m||typeof m!=="object")return null;const t=String(m.t||"").replace(/<[^>]+>/g,""),pid=String(m.pid||"");
 if(pid==="j70"||/^(Mưu hại|Sau vụ mưu hại|Lời cảnh báo|Tai mắt báo tin)/.test(t))return"harm";if(pid==="kyngo")return"ky";
 if(/^(Có người đến|Có người tìm đến|Một ánh mắt|Có người bán tin)/.test(t)||/visit/.test(pid))return"visit";
 if(/^(e68|q72o|rgo?$|j71m)/.test(pid)||/^(Việc khó xử|Phụ tuyến|Lập công)/.test(t))return"opt";if(/^j71[ix]$/.test(pid))return"fest";return null}
function evcZ(){if(!S)return null;const d=typeof wk==="function"?wk():0;let z=S.evc;if(!z||typeof z!=="object"||z.d!==d){z=S.evc={d,n:{}};
  /* a festival day takes its slot first (on the calendar; never refused) */try{if(typeof festToday==="function"&&festToday())z.n.fest=1}catch(e){}}return z}
function evcOn(){return !!(typeof BAL==="object"&&BAL.evc&&BAL.evc.on&&S&&!S.dead)}
/* today's count by kind: shown today + waiting in Q (not yet shown) */
/* every card still waiting somewhere: Q, jspread's waiting list (SP13.L), j68's held cards (EVHOLD), this cap's own wait list (EVCW) */
function evcWaiting(){const L=[];try{for(const m of Q)L.push(m)}catch(e){}try{for(const x of SP13.L)L.push(x.m)}catch(e){}try{for(const h of EVHOLD)L.push(h.m)}catch(e){}for(const w of EVCW)L.push(w.m);return L}
function evcNow(){const z=evcZ(),n=Object.assign({},z?z.n:{});try{for(const m of evcWaiting())if(m&&!evcToday(m)){const k=evcKind(m);if(k&&k!=="fest")n[k]=(n[k]||0)+1}}catch(e){}let t=0;for(const k in n)t+=n[k];n.t=t;return n}
function evcOK(k){if(!evcOn())return true;if(k==="fest")return true;const B=BAL.evc,n=evcNow();if(n.t>=B.cap)return false;if((n[k]||0)>=(B.q[k]==null?B.cap:B.q[k]))return false;
 return n.t+evcKeep(k,n)<B.cap}
/* slots kept for a kind that never waits (BAL.evc.res, e.g. harm 1) until it has come today; that kind itself does not keep room from itself */
function evcKeep(k,n){const R=BAL.evc.res;let keep=0;if(R&&typeof R==="object")for(const j in R)if(j!==k&&!n[j])keep+=R[j];return keep}
/* EVCW: big cards (visit / ky / opt) of a full day wait here for a later day; one is released when the board is clear and the day has
   room; after BAL.evc.wait days it is let go (a plain card goes to the log, like j68 evDropInfo). Harm beats and must / forced / ending cards are
   never held. Saved with the life (ser / deser below). */
let EVCW=[];
function evcHoldable(m){return !!(m&&typeof m==="object"&&!m.must&&!m.kend&&!evcToday(m)&&!m.forced&&m.kind!=="news"&&m.cls!=="end")}
function evcRoom(k){const B=BAL.evc,z=evcZ();let t=0;for(const j in z.n)t+=z.n[j];return t+evcKeep(k,z.n)<B.cap&&(z.n[k]||0)<(B.q[k]==null?B.cap:B.q[k])}
let EVCLD=0;/* save-pid-cards rv (LAW 6c + LAW 11, same family as j68 evl): set while a sổ is loaded, see the ser / deser wrap below */
function evcPaint(){if(!evcOn()||EVCLD)return;for(let g=0;g<30&&Q.length;g++){const m=Q[0],k=evcKind(m);if(!k||k==="fest"||evcToday(m))return;
  if(k!=="harm"&&evcHoldable(m)&&!evcRoom(k)){Q.shift();EVCW.push({m,at:wk(),k});continue}evcSeen(m);return}}
function evcRelease(){if(!evcOn()||!EVCW.length||Q.length||S.mg)return;const now=wk();
 EVCW=EVCW.filter(w=>{if(now-w.at>BAL.evc.wait){try{if(typeof evDropInfo==="function")evDropInfo(w.m)}catch(e){}return false}return true});
 const i=EVCW.findIndex(w=>w.at<now&&evcRoom(w.k));if(i<0)return;const w=EVCW.splice(i,1)[0];Q.push(w.m);try{showModal()}catch(e){}}
/* a big card on screen: counted once per day, on the day she SEES it (m.evcN = that day + 1; a card seen on an earlier day — or a copy of it, e.g. the next step of a Phụ tuyến — shown again today counts again) */
function evcToday(m){return !!(m&&m.evcN&&m.evcN===wk()+1)}
function evcSeen(m){try{if(!evcOn()||!m||evcToday(m))return;const k=evcKind(m);if(!k||k==="fest")return;m.evcN=wk()+1;const z=evcZ();z.n[k]=(z.n[k]||0)+1}catch(e){}}
(function(){
 if(typeof KY!=="undefined"&&KY&&typeof KY.arrive==="function"){/* K-GUARD-LIVE (B-KIT-D-5 JOB F, law 11): wrap the exported KY.arrive (jky kyArrive is private: the old `typeof kyArrive` guard never ran) */const k0=KY.arrive;KY.arrive=function(F){if(F===S&&evcOn()&&!evcOK("ky"))return;return k0.apply(this,arguments)}}
 if(typeof approachOne==="function"){const a0=approachOne;approachOne=function(){if(evcOn()&&!evcOK("visit"))return null;return a0.apply(this,arguments)}}
 if(typeof gmCard==="function"){const g0=gmCard;gmCard=function(){if(evcOn()&&!evcOK("visit"))return null;return g0.apply(this,arguments)}}
 /* jagent: a consort's deed aimed AT her («Có người tìm đến» / shared act, her choice). Day full: the consort puts it off — the SAME rule as
    jagday «she changes her mind» (p.drop, out of pend, AG.stat.drop; agTouch re-plans her day), so the deed never lands without her card and
    her choice (BIG review 2); the wish stays with the consort (agent wants), she comes on a later day with room */
 if(typeof agScene==="function"&&typeof agPerson==="function"){const s0=agScene;agScene=function(p,v){let me=false;try{me=agPerson(p.t)===S}catch(e){}
  if(me&&evcOn()&&!evcOK("visit")){try{p.drop=1;const z=agZ(),i=z.pend.indexOf(p);if(i>=0)z.pend.splice(i,1);AG.stat.drop++;AG.stat.evcPut=(AG.stat.evcPut||0)+1;if(typeof agTouch==="function"&&v)agTouch(v)}catch(e){}return}return s0.apply(this,arguments)}}
 if(typeof show70==="function"&&typeof busy70==="function"){const s0=show70;show70=function(){if(evcOn()&&!evcOK("harm")){const b0=busy70;busy70=()=>true;try{return s0.apply(this,arguments)}finally{busy70=b0}}return s0.apply(this,arguments)}}
 if(typeof evBusy==="function"){const b0=evBusy;evBusy=function(){return b0.apply(this,arguments)||(evcOn()&&!evcOK("opt"))}}
 /* jagknow: a servant who comes to sell her news (knSellTick, after its own roll — the roll is unchanged): a full day, nobody comes this buổi
    (the seller keeps the news; the j67 story beat knSellArc, her own choice, calls with one argument and is never refused) */
 if(typeof knSellPick==="function"){const k1=knSellPick;knSellPick=function(x){if(x===S&&arguments.length>1&&evcOn()&&!evcOK("visit"))return null;return k1.apply(this,arguments)}}
 if(typeof makeDil==="function"){const d0=makeDil;makeDil=function(){if(evcOn()&&!evcOK("opt"))return null;return d0.apply(this,arguments)}}
 if(typeof showModal==="function"){const m0=showModal;showModal=function(){try{evcPaint()}catch(e){}return m0.apply(this,arguments)}}
 if(typeof nextBuoi==="function"){const n0=nextBuoi;nextBuoi=function(){const r=n0.apply(this,arguments);try{evcRelease()}catch(e){}return r}}
 if(typeof start==="function"){const s0=start;start=function(){EVCW=[];return s0.apply(this,arguments)}}
 try{if(typeof lifeStore==="function")lifeStore("EVCW cap-held cards",()=>{EVCW=[]})}catch(e){}
 /* EVCW is SAVED with the life (BIG review 6): each held card in the save form of Q (j3 serM: a carried generator card {rk,ra}, a pid card,
    a notice) and rebuilt the same way on load (rcpMk / deserQ); a card that cannot be made again is dropped as Q drops it */
 if(typeof ser==="function"&&typeof serM==="function"){const s1=ser;ser=function(){const d=s1.apply(this,arguments);try{if(d&&EVCW.length)d.W=EVCW.map(w=>{const e=serM(w.m,{});return e?{e,at:w.at,k:w.k}:null}).filter(Boolean)}catch(e){}return d}}
 /* save-pid-cards rv (LAW 6c + LAW 11): the big card ON SCREEN was counted for today (m.evcN, page memory: a generator card {rk,ra} or a notice
    does not keep it in the sổ) → after a TRUE reload the paint gate saw it as a NEW big card of a full day and moved it off her screen into EVCW
    (a later day; dropped after BAL.evc.wait days). ONE rule for every card kind: the sổ writes the on-screen card's day mark (evn); a load never
    paints the gate while it rebuilds, and gives that same card its mark back (same title, same kind) → it stays where she saw it. */
 if(typeof ser==="function"){const s2=ser;ser=function(){const d=s2.apply(this,arguments);try{if(d&&typeof d==="object"){delete d.evn;const m=Q[0];if(m&&evcToday(m))d.evn={t:m.t||null,k:evcKind(m),n:m.evcN}}}catch(e){console.error("evn ser",e)}return d}}
 if(typeof deser==="function"){const d2=deser;deser=function(d){EVCLD=1;let r;try{r=d2.apply(this,arguments)}finally{EVCLD=0}
  try{const l=d&&d.evn,m=Q[0];if(l&&m&&!m.evcN&&(m.t||null)===l.t&&evcKind(m)===l.k)m.evcN=l.n}catch(e){console.error("evn deser",e)}return r}}
 if(typeof deser==="function"){const d1=deser;deser=function(d){const r=d1.apply(this,arguments);EVCW=[];try{for(const x of (d&&d.W)||[]){let m=null;try{m=x.e.rk?rcpMk(x.e):(deserQ([x.e])[0]||null)}catch(e){m=null}if(m)EVCW.push({m,at:x.at,k:x.k})}}catch(e){}return r}}
})();
/* ================= EVENT-BUDGET: the same daily cap now covers every popup kind (owner OD 30/11 ~01:28Z «Các sự kiện hàng ngày vẫn còn rất
   nhiều, sự kiện thi thố có khi 1 ngày 2 3 cái liên tục là sao? Tôi tưởng bạn giảm rồi»; MAIN 210 rules (1)–(3); numbers BAL.evc.ct / day / keep / sog).
   Robot measure before/after: dev/measure/evbudget-measure.js + evbudget-table.js (dev/PROGRESS_event-budget.md).
   (1) CONTESTS (kind ct): ONE contest a day (q.ct; the cards of that one contest on that day — a Tranh ghế round and its «giữa các vòng» — count once),
       and two contest days at least ct.gap tuần apart: a festival tuần that would fall inside the gap is planned with one of its non-contest
       variants (j71 fvPick noC: the festival itself still comes), a Tranh ghế round inside the gap waits a tuần (S.contest.t0 moves, for every
       candidate alike — law 1). A contest card that meets another contest on the same day waits in EVCW for the next day with no contest; it is never
       let go (it is a must card: her sign-up, her round).
   (2) OTHER OPTIONAL CHOICE CARDS FROM THE WORLD (kind day): cards that came while the world moved on (nextBuoi), not her own act, that j68 calls
       optional or whose title is in BAL.evc.day (never a day-flow card such as the night card), now count in the same daily total; a full day holds them (EVCW) like the D2 kinds; BAL.evc.keep titles wait but are never let go.
   (3) NO CLEAR ĐƯỢC / MẤT (sog): a world card with no choice, no gain / loss row, no close action is written as one Sổ ghi line (log) instead of a frame.
   Must / forced / ending / story / co-op cards and her own act results are untouched. No random draw, no player-visible number. */
function evcStrip(x){return String(x||"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim()}
/* the same text whatever its markup (a card and a log line wrap names differently: «Quý nhân .» vs «Quý nhân.»): no spaces at all */
function evcNZ(x){return evcStrip(x).replace(/\s+/g,"")}
function evcIsCt(m){if(!m||typeof m!=="object")return false;const t=evcStrip(m.t),rk=String(m.rk||""),pid=String(m.pid||"");if(/kết quả/i.test(t))return false;
 return !!m.ctk||/^(j71Day|j71Fest|j34R1|j34R2|j34Between)$/.test(rk)||/^j71[ix]$/.test(pid)||t==="Tranh ghế"||/^Tranh ghế: /.test(t)||/^Vòng [12]: /.test(t)}
function evcCtKey(m){const rk=String(m.rk||""),pid=String(m.pid||""),t=evcStrip(m.t),pp=m.pp||{},ra=m.ra||[];
 if(/^j34/.test(rk)||/^(Tranh ghế|Vòng [12]: )/.test(t))return"seat";if(pid==="j71i")return"inv:"+(pp.k||"");if(pid==="j71x")return"inv:"+(pp.kk||"");
 if(rk==="j71Day")return"f:"+(ra[0]||"");if(rk==="j71Fest")return"fx:"+(ra[1]||"");return"f:"+(m.ctk||t.slice(0,20))}
function evcWorld(m){return !!(m&&typeof m==="object"&&m.__evcW)}
function evcPlainOK(m){return !!(m&&typeof m==="object"&&!m.must&&!m.forced&&!m.kend&&!m.nl&&!m.entI&&!m.thin&&!m.mg&&!m.onClose&&!m.kit&&m.cls!=="end"&&!/end|pcm|nlcard/.test(m.cls||""))}
function evcKeepCard(m){try{const K=BAL.evc.keep;return !!(K&&new RegExp(K).test(evcStrip(m&&m.t)))}catch(e){return false}}
/* a gain / loss row or a stat sign in the body = a clear Được / Mất: the card stays a frame */
function evcHasGL(m){const h=String((m&&m.h)||"");return /class="[^"]*\b(g|r|ef)\b|Được|Mất|[+−]\s?\d/.test(h)}
/* (4) NEWS DIGESTS + NOTICES (MAIN 211 ruling 30/11: they stop going round the daily cap): a world card of kind news («Tin trong cung buổi này»)
   or notice (the monthly «Thỉnh bình an mạch», «Thái y bắt mạch» …) with no choice, no close action, not a must card and no Được / Mất row is one
   Sổ ghi line (its whole text, numbers kept: law 3 — the line still names what changed). Được / Mất row = the row label «Được» / «Mất» or an effect
   chip (class ef); a notice also keeps its frame for a stat sign (+N / −N: a change of hers). The digest's signs sit inside its own sentences
   (a servant's thiện cảm, evidence +1) and stay word for word in the line. A red line (class r: a harm / loss of hers — poison found, evidence
   against her, «Hơi yếu») keeps the frame; a green colour word alone (class g: «Khỏe mạnh») is not a gain row. A card whose title already has
   its own short line in the Sổ ghi this day (the monthly physician logs «Thỉnh bình an mạch: …») gets that line replaced by the full one (one line).
   Kit panels (the owner's monthly summary «Tin trong cung · tổng kết tháng», OD 26/11 ~04:40Z) keep their frame: their chips are the rows. */
function evcRowGL(m){const h=String((m&&m.h)||""),t=evcStrip(h);return /class="[^"]*\b(ef|r)\b/.test(h)||/(^|[\s.·:;(])(Được|Mất)(?! mùa)[\s:]/.test(t)||(m.kind==="notice"&&/[+−]\s?\d/.test(t))}
function evcSogNN(m){try{return !!(BAL.evc.sogNews&&evcWorld(m)&&evcPlainOK(m)&&(m.kind==="news"||m.kind==="notice")&&!(m.opts&&m.opts.length)&&m.h&&typeof m.h==="string"&&!evcRowGL(m))}catch(e){return false}}
function evcSogLine(m){const h=String(m.h).replace(/^\s*<p class="past">[^<]*<\/p>/,""),t=evcStrip(m.t),line=`<b data-evs="1">${t}</b>: ${evcStrip(h).slice(0,1200)}`;evcSogPut(t,evcStrip(h),line)}
/* one line, never the same news twice (E2-FEST-BUDGET, NOTICE-SEQ fault (c)): the world already logged some of these sentences as their own
   plain lines this tuần (rivalsBuoi / world rites log each item, then the card repeats them) and a card's short line may sit there too
   (jthaiy «Thỉnh bình an mạch: …»): those plain lines of the same tuần (newest first, at most BAL.evc.sogDup lines) whose text is inside this card's text
   are taken out and the one titled line stands in their place; a line already holding this card's whole text keeps it (nothing written).
   Our own earlier lines (data-evs) are never taken out: two digests in one tuần are two lines (the old title rule overwrote the first). */
function evcSogPut(t,body,line){try{log(line)}catch(e){return}
 /* compare the STORED lines (log() hides the names she does not know: «một vị Thường tại»), never the card's raw text */
 try{const L=S.logs||[],d=`<span class="ld">T${S.month}/${S.year} ${TUAN[S.tuan]}</span>`;if(!L[0]||!L[0].startsWith(d)||!/data-evs="1"/.test(L[0]))return;
  const B=evcNZ(L[0].replace(/^[\s\S]*?<\/b>:/,"")),T=evcNZ(t)+":",n=Math.min(BAL.evc.sogDup||8,L.length),drop=[];
  for(let i=1;i<n;i++){if(!L[i].startsWith(d))break/* newest first: the tuần's lines are on top */;if(/data-evs="1"/.test(L[i])){/* our own earlier lines stay (two digests = two lines); the very same news again → not written twice */if(B.length>=16&&evcNZ(L[i].replace(/^[\s\S]*?<\/b>:/,"")).includes(B)){L.shift();S.logSeq=Math.max(0,(S.logSeq||0)-1);return}continue}
   const x=evcNZ(L[i].slice(d.length));if(!x)continue;
   if(x.startsWith(T)||(x.length>=16&&B.includes(x)))drop.push(i);else if(B.length>=16&&x.includes(B)){L.shift();S.logSeq=Math.max(0,(S.logSeq||0)-1);return}}
  for(let j=drop.length-1;j>=0;j--)L.splice(drop[j],1);/* fewer lines: j1 logChoice must never fold an older line into her choice (under-fold is harmless) */if(drop.length)S.logSeq=Math.max(0,(S.logSeq||0)-drop.length)}catch(e){}}
/* the other order: the world logs its plain line AFTER the card became our titled line (same tuần, newest first, at most BAL.evc.sogDup lines)
   → that plain line is not written again (its text already stands in the titled line) */
if(typeof log==="function"){const lg0=log;log=function(h){const r=lg0.apply(this,arguments);
  try{if(evcOn()&&BAL.evc.sogNews&&typeof h==="string"&&!/data-evs="1"/.test(h)&&S&&S.logs&&S.logs.length>1){const L=S.logs,d=`<span class="ld">T${S.month}/${S.year} ${TUAN[S.tuan]}</span>`;
   if(L[0].startsWith(d)){const x=evcNZ(L[0].slice(d.length));if(x.length>=16){const n=Math.min(BAL.evc.sogDup||8,L.length);
    for(let i=1;i<n;i++){if(!L[i].startsWith(d))break;if(!/data-evs="1"/.test(L[i]))continue;const m=L[i].match(/^(<span class="ld">[^<]*<\/span><b data-evs="1">[^<]*<\/b>: )([\s\S]*)$/);const z=evcNZ(m?m[2]:L[i]);
     if(z.includes(x)){L.shift();S.logSeq=Math.max(0,(S.logSeq||0)-1);break}
     /* the world's line is a FULLER version of our titled line (the digest grew after we logged it): one line, our title + the fuller text */
     if(m&&z.length>=16&&x.includes(z)){L[i]=m[1]+L[0].slice(d.length);L.shift();S.logSeq=Math.max(0,(S.logSeq||0)-1);break}}}}}}catch(e){}return r}}
/* a Sổ ghi line written while one of her choices resolves (the world moved inside it) is its own line, never folded into that choice's log
   line (j1 logChoice folds every line logged since the tap): the marked lines step out, the choice line is written, they go back on top */
if(typeof logChoice==="function"){const lc0=logChoice;logChoice=function(m,c,b0,s0){let K=[];try{if(S&&S.logs){const n=Math.max(0,Math.min((S.logSeq||0)-s0,S.logs.length));
   for(let i=n-1;i>=0;i--)if(/data-evs="1"/.test(S.logs[i]))K.unshift(S.logs.splice(i,1)[0]);S.logSeq=(S.logSeq||0)-K.length}}catch(e){K=[]}
  try{return lc0.apply(this,arguments)}finally{try{if(K.length){S.logs.unshift(...K);S.logSeq=(S.logSeq||0)+K.length}}catch(e){}}}}
(function(){
 const k0=evcKind;evcKind=function(m){if(evcIsCt(m))return"ct";const k=k0.apply(this,arguments);if(k)return k;
  try{const D=BAL.evc.day;if(D&&evcWorld(m)&&evcPlainOK(m)&&m.opts&&m.opts.length&&m.kind!=="news"&&((typeof evOptional==="function"&&evOptional(m))||new RegExp(D).test(evcStrip(m.t))))return"day"}catch(e){}return null};
 /* the evcSeen count: a contest also marks the day (z.ct = its key) and the last contest day (S.evcCtD) */
 const s0=evcSeen;evcSeen=function(m){const r=s0.apply(this,arguments);try{if(evcOn()&&evcIsCt(m)){const z=evcZ();if(!z.ct)z.ct=evcCtKey(m);const ck=evcCtKey(m);if(!/^inv:/.test(ck))S.evcCtD={w:wk(),k:ck}}}catch(e){}return r};
 /* world stamp: a card that entered the queue (or a waiting list) while the world moved to a new buổi / day */
 let NB=0;const stamp=w=>{try{for(const m of evcWaiting())if(m&&typeof m==="object"&&m.__evcW==null)m.__evcW=w?1:0}catch(e){}};
 if(typeof nextBuoi==="function"){const n0=nextBuoi;nextBuoi=function(){if(!NB)stamp(0)/* what waits before the world moves = her own */;NB++;let r;try{r=n0.apply(this,arguments)}finally{NB--}if(!NB)stamp(1);return r}}
 /* paint: (3) Sổ ghi line for a plain world card; (1) a contest card on a day that already has another contest waits */
 /* the gate is a named function (evcGate) so the unit test can drive it without the other showModal wrappers in front */
 window.evcGate=function(){if(!evcOn()||EVCLD)return;for(let g=0;g<30&&Q.length;g++){const m=Q[0];
    if(evcSogNN(m)){Q.shift();evcSogLine(m);continue}
    if(BAL.evc.sog&&evcWorld(m)&&evcPlainOK(m)&&!(m.opts&&m.opts.length)&&!evcKind(m)&&!evcHasGL(m)&&m.h){Q.shift();try{const tt=evcStrip(m.t),bb=evcStrip(String(m.h).replace(/^\s*<p class="past">[^<]*<\/p>/,"")).slice(0,400);evcSogPut(tt,bb,`<b data-evs="1">${tt}</b>: ${bb}`)}catch(e){}continue}
    if(evcIsCt(m)&&!evcToday(m)){const z=evcZ(),ck=evcCtKey(m);if(z.ct&&z.ct!==ck){Q.shift();EVCW.push({m,at:wk(),k:"ct"});continue}}
    break}};
 if(typeof showModal==="function"){const m0=showModal;showModal=function(){try{stamp(NB>0);evcGate()}catch(e){console.error("evb paint",e)}return m0.apply(this,arguments)}}
 /* release: a waiting contest first, on a later day with no contest yet (never let go); then the other kinds as before; keep titles never let go */
 evcRelease=function(){if(!evcOn()||!EVCW.length||Q.length||S.mg)return;const now=wk();
  EVCW=EVCW.filter(w=>{if(w.k==="ct"||evcKeepCard(w.m))return true;if(now-w.at>BAL.evc.wait){try{if(typeof evDropInfo==="function")evDropInfo(w.m)}catch(e){}return false}return true});
  const z=evcZ();let i=z.ct?-1:EVCW.findIndex(w=>w.k==="ct"&&w.at<now);if(i<0)i=EVCW.findIndex(w=>w.k!=="ct"&&w.at<now&&evcRoom(w.k));if(i<0)return;
  const w=EVCW.splice(i,1)[0];Q.push(w.m);try{showModal()}catch(e){}};
/* (1) the CONTEST CALENDAR (owner OD 30/11 ~02:05Z «Bỏ bớt các cuộc thi đi. Gì mà quá trời»; MAIN 210 rules (1)–(5)): contests only at the
    festivals in BAL.evc.ctFest (Tết Nguyên đán, Hội Phượng — ONE tuần, Thất tịch, Trung thu); each of those has ONE contest: where the feast contest
    (j3/j71 FX7: Yến tiệc đầu xuân on Tết, Thi tài ngày Thất tịch) falls on that festival day, the feast IS the contest (its invitation j71x is the one
    sign-up card) and j71 makes no second contest / card that day; on Hội Phượng and Trung thu the j71 festival contest is the one (invitation j71i).
    Every other festival draws a non-contest variant (FEST-FAVOR jffav replaces that card with the favour night; it reads the complement of ctFest
    through evcCtFestOn). Two contest days of different contests stay at least BAL.evc.ct.gap tuần apart: a Tranh ghế round that would fall inside the
    gap of a calendar contest day (or of another contest's last day) waits a tuần — every contest alike, she in it or not (law 1). */
 const G=()=>(BAL.evc.ct&&BAL.evc.ct.gap)||0,woy=f=>(f.m-1)*3+f.t[0];
 const ctOn=k=>{const L=BAL.evc.ctFest;return !evcOn()||!L||L.includes(k)};/* evc off: the old calendar (every festival may hold a contest) */
 const fxOf=k=>{try{const f=FEST[k];if(!f)return null;for(const kk in FX7)if(FX7[kk].m===f.m&&f.t[0]===0)return kk}catch(e){}return null};
 window.evcCtFestOn=ctOn;window.evcCtFx=fxOf;
 /* Hội Phượng is ONE tuần (its first) */
 const one=()=>{try{if(evcOn()&&BAL.evc.ctOne)for(const k of BAL.evc.ctOne)if(FEST[k]&&FEST[k].t&&FEST[k].t.length>1)FEST[k].t=FEST[k].t.slice(0,1)}catch(e){}};one();
 /* (the map-hotspots festival table loads later and may write the 3 tuần back: trimmed again on every festival read) */
 if(typeof festToday==="function"){const t0=festToday;festToday=function(){one();return t0.apply(this,arguments)}}
 if(typeof festAt7==="function"){const a0=festAt7;festAt7=function(){one();return a0.apply(this,arguments)}}
 const near=(d,key)=>{const g=G();if(!evcOn()||g<=1)return false;const x=S.evcCtD;if(x&&typeof x==="object"&&x.k!==key&&Math.abs(d-x.w)<g)return true;
  const L=BAL.evc.ctFest||[],cur=(S.month-1)*3+S.tuan,dw=((cur+d-wk())%36+36)%36;
  for(const k of L){const f=FEST[k];if(!f||!f.t||!f.t.length)continue;const a=Math.abs(dw-woy(f)),c=Math.min(a,36-a);if(c<g)return true}return false};
 window.evcCtNear=near;
 /* a contest festival holds its ONE contest every year: a contest variant (least seen in this life / the last lives, like fvPick); other festivals: none */
 if(typeof fvPick==="function"){const v0=fvPick;fvPick=function(k,noC){if(!ctOn(k))noC=true;
   else if(evcOn()&&!noC&&!fxOf(k)){try{const j=j7s(),L=FV7[k]||[];const idx=[...L.keys()].filter(i=>L[i][0]==="C"&&!(S.thDead&&(L[i][1]==="th"||/Thái hậu/.test(L[i][2]))));
    if(idx.length){const used=j.vu["f:"+k]||[];let pool=idx.filter(i=>!used.includes(i));if(!pool.length)pool=idx;let best=99,cand=[];
     for(const i of pool){const n=typeof evHistSeen==="function"?evHistSeen(`j71:f:${k}:${i}`):0;if(n<best){best=n;cand=[i]}else if(n===best)cand.push(i)}if(cand.length)return pick(cand)}}catch(e){}}
   return v0.call(this,k,noC)}}
 /* a contest's sign-up card never lands on another festival's day (MAIN 212 / FEST-FAVOR robot: the Tết feast sign-up came on Lạp bát, the
    Thất tịch one on Hội Phượng): the feast invitation (j71 fxInvite7, «đầu tháng» before the feast) comes on the first tuần of that month with no
    festival; the deadline stays (the feast is the month after) and it is sent once a year as before (j.fxi) */
 const invT=m0=>{for(let t=0;t<3;t++){let f=null;try{f=festAt7(m0,t)}catch(e){}if(!f)return t}return 0};window.evcInvT=invT;
 if(typeof fxInvite7==="function"){const fi0=fxInvite7;fxInvite7=function(){if(!evcOn())return fi0.apply(this,arguments);try{const j=j7s();
   for(const kk in FX7){const F=FX7[kk];const m0=F.m===1?12:F.m-1;if(S.month!==m0||S.tuan!==invT(m0))continue;const y=F.m===1?S.year+1:S.year;j.fxi=j.fxi||{};if(j.fxi[F.f]===y)continue;j.fxi[F.f]=y;
    const d=mkP("j71x",{kk,y,sd:1+R(1e6)});if(d)return{t:`${F.n} · Lời mời`,h:d.t,opts:d.o,who:d.who,pid:d.pid,pp:d.pp,must:1}}}catch(e){console.error("evb fxInvite",e)}return null}}
 /* the festival's own card of the day (the j71 / FEST-FAVOR card made by fDay7: «<festival> · <feast>», FEST-FAVOR rk ffav) stays in ITS day
    when jspread spreads the buổi (MAIN 212 / FEST-FAVOR robot: favour cards were carried past their night and never answered): jspread never
    moves it, like its other festival-day flows (jspread header «never moved: … festival-day flows») — it is shown on its day */
 const festCard=m=>{try{if(!m||typeof m!=="object")return false;if(m.rk==="ffav")return true;const f=festToday();return !!(f&&typeof fShort7==="function"&&String(m.t||"").startsWith(fShort7(f.k)+" · "))}catch(e){return false}};
 window.evcFestCard=festCard;
 if(typeof sp13Movable==="function"){const mv0=sp13Movable;sp13Movable=function(m){if(evcOn()&&festCard(m))return false;return mv0.apply(this,arguments)}}
 if(typeof fPlan7==="function"){const p0=fPlan7;fPlan7=function(){try{if(evcOn()){const n=nextT7(),f=festAt7(n.m,n.t);if(f&&FV7[f.k]&&ctOn(f.k)&&fxOf(f.k)){
    /* the feast is this festival's contest: no j71 plan (no 2nd invitation, no 2nd contest card) */const j=j7s();j.plans=j.plans||{};const P=j.plans[f.k];if(!(P&&P.y===n.y))j.plans[f.k]={y:-1,pp:null,me:0,fx:1};return null}}}catch(e){}
   return p0.apply(this,arguments)}}
 if(typeof fDay7==="function"){const d0=fDay7;fDay7=function(k){let c=false;try{if(evcOn()&&ctOn(k)&&fxOf(k))return null/* the feast contest (j3 festival) is the card of the day */;
   const P=j7s().plans&&j7s().plans[k];c=!!(P&&P.y===S.year&&P.pp&&FV7[k][P.pp.vi][0]==="C")}catch(e){}
  const m=d0.apply(this,arguments);
  try{if(c&&m&&typeof m==="object"&&!m.rk){m.ctk=k;
    /* (3) the contest she only watched (not signed up): no choice, nothing of hers changed → one Sổ ghi line, not a frame */
    if(evcOn()&&BAL.evc.sog&&!(m.opts&&m.opts.length)&&!m.onClose){try{const tt=evcStrip(m.t),bb=evcStrip(m.h).slice(0,400);evcSogPut(tt,bb,`<b data-evs="1">${tt}</b>: ${bb}`)}catch(e){}return null}}}catch(e){}return m}}
 /* Tranh ghế: a round inside the gap of another contest day waits a tuần (S.contest.t0 moves: every candidate alike, law 1) */
 if(typeof contestWeek==="function"&&typeof ct==="function"){const c0=contestWeek;contestWeek=function(){try{const c=ct();
   if(c&&(wk()-c.t0)%c.len===0&&wk()!==c.t0&&near(wk(),"seat")){c.t0++;return}}catch(e){}return c0.apply(this,arguments)}}
 /* (3) Tranh ghế «giữa các vòng» is merged into the round card: it is the second step of the SAME card (the frame stays open, same title, counted
    once in the day — key seat), never a card of its own; with no round card in front it opens as before */
 if(typeof myBetween==="function"){const b0=myBetween;myBetween=function(){const n0=Q.length;const r0=b0.apply(this,arguments);
  try{const m=Q.slice(n0).find(x=>x&&String(x.rk||"")==="j34Between")||[...Q].reverse().find(x=>x&&String(x.rk||"")==="j34Between"&&!x.evcCont);
   if(m&&evcOn()){const r=Q.find(x=>x&&x!==m&&(/^j34R[12]$/.test(String(x.rk||""))||/^Vòng [12]: /.test(evcStrip(x.t))));
   if(r){m.evcCont=1;m.t=`${evcStrip(r.t)} · rồi`;m.h=`<p class="past">Xong vòng này, còn ${3-((ct()||{}).round||0)} vòng; mấy ngày tới ngươi dùng thế nào?</p>`+String(m.h||"").replace(/^<p>Còn \d+ vòng\. Ngươi dùng mấy ngày này thế nào\?<\/p>/,"");
    const i=Q.indexOf(m);if(i>=0){Q.splice(i,1);Q.splice(Q.indexOf(r)+1,0,m)}}}}catch(e){console.error("evb between",e)}return r0}}
})();
