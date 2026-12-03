/* ===== jcardv: THE RARE CARD-ACTS (N16; owner OD 30/11 ~21:15Z «19 lá hiếm, bây giờ bạn cứ bỏ vô thôi»; OD 27/11 ~02:45Z / ~02:47Z rare card-acts;
   list + 3 tests: dev/handover/reports/n16-rare-cards.md; build report: dev/handover/reports/e2-n16-cards.md).
   A card-act is a card of the ONE deck (jcard.js): family «Việc hiếm», grade «Hiếm». It is never in the random ban-thưởng draw (cdEarn draws only
   Phàm..Tuyệt): it comes only through its OWN real door (law 6: a real giver — Hoàng thượng, Thái hậu, Hoàng hậu, a thái giám / thái y who owes her an
   ân tình, her family by birth). It joins the carried deck and the season draw like every card (so it is in her hand only some seasons).
   In her hand → its ONE flat set of ≤3 cards on Hành sự, «<việc> · nhẹ|vừa|nặng» (law 2; one tap = the whole result, no chain), each face with
   Tốn (khắc, bạc / Sức, the card) · odds word · Thành · Hỏng (law 3 before), the result line names the real person and numbers (law 3 after).
   The target is picked for her = the one most useful to her now (owner 30/11 ~02:40Z row), named on the face.
   ONE engine (cvRun) for her and NPC consorts (law 1): the same doors open for them by their own stats, they draw in the same season draw and play
   the card (BAL.cva.npcUse), on her when they hate her (BAL.cva.npcHate). Numbers: BAL.cva (jbalcv.js) + the LIVE keys reused (law 4).
   Odds: BAL base − rank × BAL.cva.rankPen through odA (law 5 harder as she climbs; law 7 words). ===== */
CD_FAM.viec="Việc hiếm";CD_GR.hiem="Hiếm";
const CVT=["nhẹ","vừa","nặng"];
function cvB(){return BAL.cva}
function cvSt(p,k){return (p===S?S[k]:p[k])||0}
function cvNm(p){return p===S?"ngươi":(p&&p.name)||"người ấy"}
function cvAlive(p){return !!p&&(p===S?!S.dead:!!p.alive)}
function cvOdds(p,b){const v=b-rkOf(p)*cvB().rankPen;try{return p===S?od(v):odA(p,v)}catch(e){return oddsCl(v)}}
/* the people one holder can aim at: her rivals (an NPC: the other consorts and her) */
function cvPool(p){try{const L=liveRivals(true).filter(x=>x!==p&&!x.out&&!sameHouse(p,x));if(p!==S&&!S.dead&&!S.out&&!sameHouse(p,S))L.push(S);return L}catch(e){return[]}}
/* who is most worth aiming at for p: for her the one most hostile to her; for an NPC the one she is most hostile to, her included (law 1: one rule, hostility) */
function cvWorst(p,f){const L=cvPool(p).filter(x=>!f||f(x));if(!L.length)return null;
 if(p===S)return L.reduce((m,x)=>!m||hostility(x,S)>hostility(m,S)?x:m,null);
 return L.reduce((m,x)=>!m||hostility(p,x)>hostility(p,m)?x:m,null)}
function cvDebt(p,kinds){if(p!==S||typeof q72Debtors!=="function")return null;try{return q72Debtors().find(e=>kinds.includes(e[0].k))||null}catch(e){return null}}
/* ---------------- the 19 cards ----------------
   n = card name · keep = Thường trực · dom = Hành sự category · src(p) = the real door now open for p → {n: giver, pay?} or null ·
   tgt(p) = the target (null = none needed; undefined result = no one to aim at) · T = the flat set: [tier, button, need(p,x) → [[label, ok]], c(p,x),
   o(p,x), x (Thành words), lx (Hỏng words), win(p,x) → line, lose(p,x) → line] · npc(v,x) → the tier index an NPC picks (−1 = none) */
const cvG=()=>cvB().gate;
/* r3 (RV-E2-43 1, law 3 «shown = applied», law 4 one core, law 11 the whole line family): ONE function computes every change a card-act makes and
   BOTH lines read it — the face before the tap and the result line after it print the SAME real number the game applies (never a BAL constant
   through fmt / balSg, which skipped the stat pace).
   cvSee(p,o) = the change ap(p,o) (her: apply) REALLY makes now: the face RUNS the same write — ap / apply with every LIVE wrapper on them (titles
   addGains, court mood, sg, the stat pace spG, the clamps), mbAdd for «Tâm» — inside the face sandbox (cvSbx … cvEnd puts every touched field
   back: no log, no pop number, no roll). Several steps inside one face add up exactly as the tap adds them. cvFx(p,o) applies the same object
   for real and returns the change that REALLY landed (before/after). cvSeeN / cvDlt do the same for a number that is not a stat (a house's
   thiện cảm or thế lực, a servant's lòng trung); cvEvSee / cvEvA for chứng cứ (the LIVE write: deedAdd first, then evA with its caps + witnesses).
   The night (cvNight) is measured whole (the gain + the LIVE scent taste); a punishment's feeling (LIVE jemo → Tâm) is measured and printed after.
   cvW / cvLn print a change object. Records [who, key, n]: CV_SEE (the face being built: a.see Thành+Kèm, a.seeL Bại) and CV_REC (the last tap) —
   read by dev/test/card-acts-shown.test.js (every card × tier × win/loss: face = line = the stat really changed). Unit 2 (jcardv2.js) uses the same. */
var CV_V=null,CV_SEE=null,CV_REC=null;try{if(typeof lifeStore==="function")lifeStore("CV_V CV_SEE CV_REC card-act sandbox + face + records of the last tap (hold people of that life)",()=>{CV_V=null;CV_SEE=null;CV_REC=null})}catch(e){}
const CV_FAKE="báo có thai mà mạch án ghi không hề có thai",CV_THU="lén gửi thư ra ngoài cung";
function cvR(p){return p&&p.__cvR||p}/* the face shows a rival as «nàng» through a proxy; numbers are read on the real person */
function cvK(p){p=cvR(p);return p===S?"me":(p&&p.id!=null?String(p.id):"?")}
function cvNow(p,k){p=cvR(p);if(k==="tam"){if(p!==S||window.__moodOff)return 0;try{return +mbS().v||0}catch(e){return 0}}/* the shown bar (jmood mbS; mbOn is private to jmood) */return +(p===S?S[k]:p[k])||0}
/* the FACE SANDBOX: a face runs the SAME writes the tap will run (ap / apply with every LIVE wrapper on them — titles addGains, court mood, sg,
   the stat pace spG, the clamps; mbAdd for Tâm; deedAdd + evA for chứng cứ) on the real people, then cvEnd puts every touched field back (no log,
   no pop number, no random draw, no Sủng-mark record left). Several steps inside one face add up exactly as the tap adds them. */
const CV_PK=["sung","danh","suc","sac","tai","tamco","duc","th","hh","bac","an","ghen","mat","tin","nt","cm","mood","mk","__mkL","emo","spc","dlog","dv",
 "wrongs","dw","dws","dwo","schemes","wsee","ev","evm","evc","ewc","ewOld","evq","evd","evdV","dieK",
 "dkeys"/* RV-E2-46: jtruth deedOnce keys — deedSync on the dry copy wrote a derived deed (e.g. a rival's hidden tư thông) and kept its once-key
   while the deed itself was put back, so the REAL deed could never be written again (law 6a) */,"netX"/* RV-E2-46: jnet netThCross / netCross remember a crossed level in S.netX — a face that crossed it on the dry copy left it set, so the REAL
   crossing line («Thái hậu thở dài, từ nay không gọi ngươi sang hầu chuyện nữa») was swallowed */];
function cvSbx(){if(CV_V)return false;CV_V={n:{},sv:[],g:{logs:(S.logs||[]).slice(),seq:S.logSeq,R:Math.random,q:quiet,pi:popIdx,sg:typeof SG_LAND!=="undefined"?SG_LAND.length:0,
 mn:(()=>{try{return JSON.stringify(MOOD_N.pushes||{})}catch(e){return "{}"}})(),cl:typeof CHLASTC!=="undefined"?CHLASTC:null,cov:typeof COV==="object"&&COV.last?COV.last.length:0,em:window.__evMiss,emm:window.__evMissMe,d85:typeof DEED85!=="undefined"?DEED85:null,
 nocd:(Array.isArray(rivals)?rivals:[]).filter(v=>v&&typeof v==="object"&&!v.cd)/* RV-E2-46: a rival's deck first opened INSIDE the face (jcard cdOf, lazy) would be
   drawn with the sandbox's fixed random and kept — cvEnd drops it; it is born for real at its next real use */}};
 Math.random=()=>0.999;quiet=true;return true}
function cvKeep(o){if(!CV_V||!o||typeof o!=="object"||CV_V.sv.some(z=>z[0]===o))return;const m={};for(const k of CV_PK)m[k]=Object.prototype.hasOwnProperty.call(o,k)?JSON.stringify(o[k]===undefined?null:o[k]):undefined;CV_V.sv.push([o,m])}
function cvEnd(){const V=CV_V;if(!V)return;CV_V=null;const g=V.g;Math.random=g.R;quiet=g.q;popIdx=g.pi;
 for(let i=V.sv.length-1;i>=0;i--){const [o,m]=V.sv[i];for(const k in m){if(m[k]===undefined)delete o[k];else o[k]=JSON.parse(m[k])}}
 S.logs=g.logs;S.logSeq=g.seq;try{if(typeof SG_LAND!=="undefined")SG_LAND.length=Math.min(SG_LAND.length,g.sg)}catch(e){}try{MOOD_N.pushes=JSON.parse(g.mn)}catch(e){}
 try{if(typeof CHLASTC!=="undefined")CHLASTC=g.cl}catch(e){}try{if(COV.last)COV.last.length=Math.min(COV.last.length,g.cov)}catch(e){}window.__evMiss=g.em;window.__evMissMe=g.emm;try{DEED85=g.d85}catch(e){}for(const v of g.nocd||[])if(v.cd)delete v.cd}
function cvL(p){const K=cvK(p);return CV_V.n[K]=CV_V.n[K]||{}}
/* the ONE run of a change (face sandbox and tap alike): «Tâm» = her mood bar (mbAdd; an NPC: the Vui feeling, emoSet), the rest through ap */
function cvRun(p,o,why){const d={};const c=Object.assign({},o);const K=Object.keys(c).filter(k=>c[k]&&k!=="maid");const b={};for(const k of K)b[k]=cvNow(p,k);
 if(c.tam){if(p===S){try{mbAdd(c.tam,why||"việc hiếm","cv")}catch(e){}}else if(!CV_V){try{emoSet(p,"vui",cvB().emoV,why||"")}catch(e){}}delete c.tam}
 if(Object.keys(c).length)ap(p,c);
 for(const k of K){if(k==="tam"&&p!==S){d.tam=o.tam;continue}d[k]=Math.round(cvNow(p,k)-b[k])}return d}
function cvSee(p,o,why){p=cvR(p);if(!p||!o)return {};const own=cvSbx();let d={};try{cvKeep(p);cvKeep(S);d=cvRun(p,o,why)}finally{if(own)cvEnd()}
 for(const k in d)if(d[k]&&CV_SEE&&!(k==="tam"&&p!==S))CV_SEE.push([cvK(p),k,d[k]]);return d}
function cvFx(p,o,why){p=cvR(p);if(!p||!o)return {};const d=cvRun(p,o,why);for(const k in d)if(d[k]&&CV_REC&&!(k==="tam"&&p!==S))CV_REC.push([cvK(p),k,d[k]]);return d}
/* a number that is not a stat: peek (clamped like the real write) / measure the real change around the write */
function cvSeeN(p,k,cur,n,lo,hi,rnd){const own=cvSbx();const N=cvL(p),c0=k in N?N[k]:(+cur||0);let c1=c0+n;if(rnd)c1=Math.round(c1);c1=cl(c1,lo,hi);N[k]=c1;const d=c1-c0;if(d&&CV_SEE)CV_SEE.push([cvK(p),k,d]);if(own)cvEnd();return d}
function cvDlt(p,k,get,run){let b=0;try{b=+get()||0}catch(e){}run();let a=b;try{a=+get()||0}catch(e){}const n=Math.round(a-b);if(n&&CV_REC)CV_REC.push([cvK(p),k,n]);return n}
/* chứng cứ (law 6a): what a holder gains is decided by the LIVE evidence write (jcharge: per charge, deedCap, witnesses — a seen deed gives a
   nhân chứng instead of a piece) and the deed written first (jtruth deedAdd; jcover takes the doer's Đức by the deed's tier). The face runs that SAME
   write on a dry copy (the face sandbox cvSbx / cvEnd) so it prints the exact count; the tap runs it for
   real and prints what came back. dk = the deed this act writes on t first (null = none). Returns {e: pieces + witnesses, w: witnesses, dd: t's Đức}. */
function cvWitN(h,t){try{const W=h.ewc&&h.ewc[key(t)];return W?Object.values(W).reduce((a,L)=>a+(Array.isArray(L)?L.length:0),0):0}catch(e){return 0}}
function cvEvRun(h,t,n,dk,why){const o={e:0,w:0,dd:0};const d0=+t.duc||0;if(dk)try{deedAdd(t,dk,null,null,why||"")}catch(e){}o.dd=Math.round((+t.duc||0)-d0);if(h===t||!n)return o;const w0=cvWitN(h,t);o.e=evA(h,t,n)||0;o.w=Math.max(0,cvWitN(h,t)-w0);return o}
function cvEvSee(h,t,n,dk,why){h=cvR(h);t=cvR(t);if(!h||!t)return {e:0,w:0,dd:0};const own=cvSbx();let o={e:0,w:0,dd:0};try{cvKeep(h);cvKeep(t);cvKeep(S);o=cvEvRun(h,t,n,dk,why)}catch(e){console.error("cvEvSee",e)}finally{if(own)cvEnd()}
 if(CV_SEE){if(o.e)CV_SEE.push([cvK(h),"ev:"+cvK(t),o.e]);if(o.dd)CV_SEE.push([cvK(t),"duc",o.dd])}return o}
function cvEvA(h,t,n,dk,why){const o=cvEvRun(h,t,n,dk,why);if(CV_REC){if(o.e)CV_REC.push([cvK(h),"ev:"+cvK(t),o.e]);if(o.dd)CV_REC.push([cvK(t),"duc",o.dd])}return o}
function cvEvW(o,h,t){const e=o&&o.e||0,w=o&&o.w||0;const D=o&&o.dd?`; ${cvNm(t)} ${cvW({duc:o.dd},t)} vì việc ấy`:"";
 return (e>0?`${cvNm(h)} nắm chứng cứ +${e} về ${cvNm(t)}${w?` (${w} là nhân chứng)`:""}`:`${cvNm(h)} không có thêm chứng cứ mới về ${cvNm(t)} (chứng đã đủ với việc ${cvNm(t)} làm)`)+D}
/* print a change: «Sủng +1, Danh +3»; an NPC's «Tâm» (no bar) = her Vui feeling; Thái hậu / Hoàng hậu thiện cảm toward an NPC named as such */
function cvW(d,p){p=cvR(p);return Object.keys(d||{}).filter(k=>d[k]).map(k=>k==="tam"&&p&&p!==S?"vui lòng":(k==="th"||k==="hh")&&p&&p!==S?`${k==="th"?"Thái hậu":"Hoàng hậu"} thiện cảm ${balSg(d[k])}`:`${k==="tam"?"Tâm":NAMES[k]||k} ${balSg(d[k])}`).join(", ")}
function cvCap(t){t=String(t||"");return t.charAt(0).toUpperCase()+t.slice(1)}
function cvLn(L){return L.map(([p,d])=>{const w=cvW(d,p);return w?`${cvNm(p)} ${w}`:""}).filter(Boolean).join(", ")}
/* OLD «Tâm» helper (r2) — kept so an older jcardv2.js still loads: the push through the ONE run, the real change back */
function cvTam(p,n,why){return (cvFx(p,{tam:n},why).tam)||0}
/* OLD printer of a raw BAL object — kept only so an older jcardv2.js still loads; never prints a number on a face or a line (r3) */
function cvFxW(o){return cvW(cvSee(S,o),S)}
/* a punishment (j8 punish) — what REALLY happened, named (law 3 after); the face: what the severity gives (punishMonths, BAL.punW) */
function cvPun(x,why,sev){const P=cvR(x)===S?S:cvR(x),r0=rkOf(P),c0=P.confined||0,k0=P.cutPay||0;const m0=cvNow(P,"tam");punish(P,why,sev);
 /* her feelings answer the punishment (LIVE jemo «punished» → the mood bar): the real Tâm it cost is printed too (a record marked «pun»: the face names it in words) */
 const dm=P===S?Math.round(cvNow(S,"tam")-m0):0;if(dm&&CV_REC)CV_REC.push(["me","tam",dm,"pun"]);const T=dm?` (Tâm ${balSg(dm)})`:"";
 if(rkOf(P)<r0)return `${cvNm(P)} bị giáng xuống ${rkName(P)}${T}`;if((P.confined||0)>c0)return `${cvNm(P)} bị cấm túc ${P.confined} tháng${T}`;if((P.cutPay||0)>k0)return `${cvNm(P)} bị khất bổng ${P.cutPay} tháng${T}`;
 return (c0?`${cvNm(P)} vẫn đang cấm túc ${P.confined} tháng`:`${cvNm(P)} bị cảnh cáo`)+T}
function cvPunSee(x,sev){const L=cvR(x)===S?", lòng buồn tủi":"";const P=cvR(x)===S?S:cvR(x),m=punishMonths(sev),c=(P&&P.confined)||0;
 /* j8 punish keeps the longer cấm túc (max): a doer already confined longer gets no more months — the face says so (law 3, shown = applied) */
 const ct=sev>=1&&c>=m?`vẫn cấm túc ${c} tháng (không phạt thêm)`:`cấm túc ${m} tháng`;
 const st=c>=m?`${cvNm(x)} ${ct}`:`${cvNm(x)} bị ${ct}`;return (sev>=2?(c>=m?`${cvNm(x)} bị giáng, hay ${ct}`:`${cvNm(x)} bị giáng hay ${ct}`):sev>=1?st:`${cvNm(x)} bị khất bổng`)+L}
/* r2 (RV-E2-41 12, law 6b): every giver is a REAL person of the game, named — the nợ-ân person, a court officer of S.court (Tổng quản, Thái y,
   thái giám Nội vụ phủ: they live, age, have feelings, sit in «Người trong cung»), the head of a real house (trS), Hoàng thượng / Thái hậu / Hoàng hậu */
function cvCourt(k){const c=S&&S.court&&S.court[k];return c&&c.name?c:null}
function cvAfMe(c){return (c&&c.af&&c.af.me)||0}
function cvHeadN(p){try{const h=tdHeadOf(p);return h?cvOffN(h.c,h):""}catch(e){return ""}}
/* ✓10 the case she overhears = the LIVE impeachment the court is about to bring (j55 tdImpPick: the house with the deepest feud → a consort's
   father); one pick a month (stable on the face and in the tap), heard for real BAL.cva.nl.due months later (cvImpDue → j55 tdImpeach) */
function cvImpCase(){try{if(typeof tdImpPick!=="function")return null;const K=S.cvImpPk;if(K&&K.turn===S.turn){if(!K.a)return null;const t=K.t==="me"?S:RV(K.t);return t&&(t===S?!S.dead:t.alive&&!t.out)?{a:K.a,t}:null}
 const pk=tdImpPick();S.cvImpPk={turn:S.turn,a:pk?pk[0]:null,t:pk?(pk[1]===S?"me":pk[1].id):null};return pk?{a:pk[0],t:pk[1]}:null}catch(e){return null}}
function cvImpSet(a,t){(S.cvImp=S.cvImp||[]).push({a,t:t===S?"me":t.id,due:S.turn+cvB().nl.due})}
function cvImpDue(){let ev="";if(!Array.isArray(S.cvImp)||!S.cvImp.length)return ev;const keep=[];for(const c of S.cvImp){if(c.due>S.turn){keep.push(c);continue}
 const t=c.t==="me"?S:RV(c.t);if(!t||(t!==S&&(!t.alive||t.out))||(t===S&&S.dead))continue;try{ev+=tdImpeach(c.a,t)||""}catch(e){console.error("cv imp",e)}}S.cvImp=keep;return ev}
/* ✓9 who can be begged free on a đại lễ: a phi in lãnh cung, a servant of hers sent to Tân Giả khố (kept by cvTgk, law 6c), her father's house
   after an impeachment cost it (S.cvFam, kept by the tdImpeach hook below) — for her the one most useful (her own people first); an NPC begs for
   the one in lãnh cung most hostile to her (law 1: «đối thủ có thể xin tha cho kẻ thù của nàng») */
function cvAdT(p){const L=[];if(p===S){for(const s of (S.cvTgk||[]))if(s&&s.out==="tgk")L.push({k:"sv",o:s,name:s.name,alive:true});
  const F=S.cvFam;if(F&&!F.done&&tdHead(F.c))L.push({k:"fam",c:F.c,name:cvOffN(F.c,tdHead(F.c)),alive:true})}
 const C=rivals.filter(v=>v.alive&&v.out&&v!==p&&!(typeof coldLife==="function"&&coldLife(v)));if(C.length){const v=p===S?C.reduce((m,v)=>!m||aff(v,S)>aff(m,S)?v:m,null):C.reduce((m,v)=>!m||hostility(v,S)>hostility(m,S)?v:m,null);L.push({k:"cold",o:v,name:v.name,alive:true})}
 return L[0]||null}
function cvFest(){try{return cvB().ad.fest.some(k=>FEST[k]&&S.month===+FEST[k].m)}catch(e){return false}}
/* ✓11 the good house the maid marries into = a real house of the court (trS), not hers, the one that likes her most → its head owes her (nợ ân «off») */
function cvBhHouse(p){try{const T=trS();const own=tdHouse(p);const L=CLANS.filter(c=>T.H[c]&&c!==own&&T.H[c].dadOf!=="me");if(!L.length)return null;return L.reduce((m,c)=>!m||cvAfMe(T.H[c])>cvAfMe(T.H[m])?c:m,null)}catch(e){return null}}
/* ✓3 one night on the road (the LIVE night: Sủng + Ân tình of j8 nightGain, conception by j8 night()) — no dialog, the whole result in the tap */
function cvNight(p){const g=nightGain(0);const b=cvNow(p,"sung");if(p===S){S.nights=(S.nights||0)+1;(S.nightLog=S.nightLog||[]).push(wk());apply({sung:g.sung});S.an=cl((S.an||0)+g.an,0,100);night(S)}
 else{(p.nightLog=p.nightLog||[]).push(wk());ap(p,{sung:g.sung});night(p)}const n=Math.round(cvNow(p,"sung")-b);if(n&&CV_REC)CV_REC.push([cvK(p),"sung",n]);return n}
/* r3: the WHOLE night's Sủng (the night gain + the LIVE scent taste of jscent scNight inside night()) is what lands and what is printed; the face adds the same pieces */
function cvNightO(p){p=cvR(p);const L=[{sung:nightGain(0).sung}];try{const k=scOf(p);if(k){const B=BAL.scent;if(scLiked(k))L.push({sung:B.like.sung});else if(scDis(k))L.push({sung:B.dis.sung})}}catch(e){}return L}
/* ✓7 nặng: the escape night itself, ONE tap (law 2 no chain; sếp «mở đường trốn mà không phải chuẩn bị từng bước»): her life ends free (LIVE ending
   «Trốn khỏi cung», rtEnd) or she is caught (LIVE rtCaughtEsc: lãnh cung or ban chết, nhà liên lụy) */
function cvFlee(g){const T=rtS();rtStat("tc_ok");rtEnd("tc_lien");T.tc=null;try{S.dad=Math.max(0,(S.dad||0)-cvB().dem.dadCut)}catch(e){}
 over("Trốn khỏi cung",`${S.name} theo lối ${g||"người quen"} chỉ, ra cổng Thần Vũ lúc đổi phiên gác. Ngươi đổi tên, sống đời thường dân ở một trấn nhỏ phương Nam. Nhà ngươi không kịp dời đi: cha bị cách chức, cả nhà bị liên lụy.`,"Trốn khỏi cung",true);return ""}
function cvGate(){return cvCourt("ped")}
const CV={
 mat_tau:{n:"Mật tấu riêng với Hoàng thượng",dom:"Mưu kế",src:p=>{const d=cvDebt(p,["eun"]);if(d)return{n:d[0].n,debt:d};return cvSt(p,"sung")>=cvG().sung?{n:"Hoàng thượng"}:null},
  tgt:p=>cvWorst(p,x=>evG(p,x)>=1),none:"chưa nắm chứng cứ về ai",
  T:[["vừa","Dâng mật tấu",null,()=>({}),(p,x)=>cvB().mt.o+evG(p,x)*cvB().mt.ev,(p,x)=>`${cvNm(x)} bị xử theo chứng cứ ${cvNm(p)} nắm (tâu thẳng lên vua)`/* the kit reads a rival's punishment words without a stat («nàng bị … cấm túc / giáng») as her cost — KIT REQUEST K-HINT-RIVAL-PUN; the line names what really happened (cvPun) */,p=>`vua cho là gièm: ${cvLn([[p,cvSee(p,cvB().mt.lose)]])}`,
   (p,x)=>{const e=evG(p,x),sev=cvMtSev(p,x);evA(p,x,-e);const w=cvPun(x,"bị mật tấu tội trước mặt vua",sev);return `Mật tấu đến tay vua (dùng ${e} chứng cứ): ${w}.`},
   p=>{const d=cvFx(p,cvB().mt.lose);return `Vua đọc tấu, cau mày cho là lời gièm: ${cvLn([[p,d]])||"vua chỉ phẩy tay"}.`}]],npc:()=>0},
 th_tay:{n:"Mượn tay Thái hậu",dom:"Giao thiệp",src:p=>!S.thDead&&cvSt(p,"th")>=cvG().th?{n:"Thái hậu"}:null,tgt:p=>cvWorst(p),
  T:[["nhẹ","Thái hậu nhắc khéo",null,()=>({}),()=>cvB().th.o["nhẹ"],(p,x)=>cvLn([[x,cvSee(x,{sung:cvB().th.nhe.sung})],[p,cvSee(p,{danh:cvB().th.nhe.danh})]])||"Thái hậu nhắc khéo",p=>cvThLx(p),
    (p,x)=>{const a=cvFx(x,{sung:cvB().th.nhe.sung}),b=cvFx(p,{danh:cvB().th.nhe.danh});return `Thái hậu nhắc khéo ${cvNm(x)} trước mặt lục cung: ${cvLn([[x,a],[p,b]])||"lời nhắc đã đến tai"}.`},p=>cvThLose(p)],
   ["vừa","Thái hậu phạt chép kinh",null,()=>({}),()=>cvB().th.o["vừa"],(p,x)=>[`${cvNm(x)} bị phạt chép kinh (cấm túc ${punishMonths(cvB().th.sev)} tháng)`,cvLn([[x,cvSee(x,{sung:cvB().th.vua.sung})]])].filter(Boolean).join(", "),p=>cvThLx(p),
    (p,x)=>{const w=cvPun(x,"bị Thái hậu phạt chép kinh",cvB().th.sev);const a=cvFx(x,{sung:cvB().th.vua.sung});return `Thái hậu phạt ${cvNm(x)} chép kinh: ${[w,cvLn([[x,a]])].filter(Boolean).join(", ")}.`},p=>cvThLose(p)],
   ["nặng","Thái hậu ra mặt",(p)=>[["đang chịu cấm túc hay khất bổng",(p===S?S:p).confined>0||(p===S?S:p).cutPay>0]],()=>({}),()=>cvB().th.o["nặng"],p=>`${cvNm(p)} được Thái hậu ân xá`,p=>cvThLx(p),
    p=>{const P=p===S?S:p;const was=[P.confined>0?`hết cấm túc (còn ${P.confined} tháng)`:"",P.cutPay>0?`hết khất bổng (còn ${P.cutPay} tháng)`:""].filter(Boolean).join(", ");P.confined=0;P.cutPay=0;return `Thái hậu ra mặt, ${cvNm(p)} được ân xá: ${was||"được tha"}.`},p=>cvThLose(p)]],
  npc:(v,x)=>v.confined>0||v.cutPay>0?2:x===S?1:0},
 ngu_gia:{n:"Theo hầu ngự giá",dom:"Sủng",src:p=>cvSt(p,"sung")>=cvG().sung?{n:"Hoàng thượng"}:null,tgt:()=>null,
  T:[["vừa","Theo hầu ngự giá",p=>[["không mang thai, không bị cấm túc",!(p===S?S:p).preg&&!(p===S?S:p).confined]],()=>({...cvB().ngu.c}),()=>100,
   p=>{const a=cvSee(p,{sung:BAL.world.away.folSung}),b=cvNightO(p).reduce((n,o)=>n+(cvSee(p,o).sung||0),0);return `đi theo ngự giá: Sủng ${balSg(a.sung||0)}, một đêm thị tẩm (Sủng ${balSg(b)}, có thể có thai)`},()=>"",
   p=>{const h=cvWorst(p)/* picked before the tap moves anyone's ghen: the same person the face named */;const a=cvFx(p,{sung:BAL.world.away.folSung});const n=cvNight(p);let g=0;for(const v of liveRivals(true))if(v!==p&&ghenUp(v,cvB().ngu.ghen,"thấy "+cvNm(p)+" theo hầu ngự giá",p))g++;
    const hd=h?cvFx(h,{sung:cvB().ngu.home.sung}):null;
    return `${cvNm(p)==="ngươi"?"Ngươi":cvNm(p)} theo hầu ngự giá: Sủng ${balSg(a.sung||0)}, một đêm thị tẩm (Sủng ${balSg(n)})${g?`; ${g} phi tần ghen`:""}${h?`; ở nhà ${cvNm(h)} nhân lúc vắng mặt mà gần ngài: ${cvW(hd,h)||"Sủng không đổi"}`:""}.`},()=>"",
   p=>{const h=cvWorst(p);return `việc trong cung bỏ ngỏ: ${h?`${cvNm(h)} ở nhà thừa cơ gần ngài (${cvW(cvSee(h,{sung:cvB().ngu.home.sung}),h)||"Sủng không đổi"})`:"kẻ ở nhà thừa cơ gần ngài"}, phi tần ghen`}]],npc:()=>0},
 ktg:{n:"Mượn lời Khâm Thiên giám",dom:"Mưu kế",keep:1,src:p=>{if(!(cvSt(p,"tamco")>=cvG().tamco&&cvSt(p,"bac")>=cvG().bac))return null;const d=cvDebt(p,["off"]);if(d)return{n:`${d[0].n} (môn sinh ở Khâm Thiên giám)`,debt:d};const h=cvHeadN(p);if(h)return{n:`${h} (môn sinh ở Khâm Thiên giám)`};
   if(p!==S)return null;const c=cvBhHouse(S),H=c?tdHead(c):null;return H&&cvAfMe(H)>=cvG().court?{n:`${cvOffN(c,H)} (môn sinh ở Khâm Thiên giám)`}:null},tgt:p=>cvWorst(p),
  T:[["vừa","Điềm xấu chỉ vào cung kẻ ấy",null,()=>({...cvB().ktg.c}),()=>cvB().ktg.o,(p,x)=>[cvLn([[x,cvSee(x,{sung:cvB().ktg.sung})]]),`${cvNm(x)} phải trai giới ${cvB().ktg.conf} tháng`].filter(Boolean).join(", "),(p,x)=>[`lộ ra: ${cvNm(p)} mang tiếng mê tín hại người`,cvLn([[p,cvSee(p,cvB().ktg.lose)]]),`${cvNm(x)} oán ${cvNm(p)}`].filter(Boolean).join(", "),
   (p,x)=>{const a=cvFx(x,{sung:cvB().ktg.sung});x.confined=Math.max(x.confined||0,cvB().ktg.conf);return `Khâm Thiên giám tâu điềm xấu xung từ cung của ${cvNm(x)}: trai giới ${cvB().ktg.conf} tháng${cvW(a,x)?`, ${cvW(a,x)}`:""}.`},
   (p,x)=>{const d=cvFx(p,cvB().ktg.lose);oanAdd(x,p,cvB().ktg.oan);return `Lời tâu bị vạch: ${cvNm(p)} mang tiếng mê tín hại người${cvW(d,p)?`, ${cvW(d,p)}`:""}; ${cvNm(x)} oán ${cvNm(p)}.`}]],npc:()=>0},
 tin_nha:{n:"Tin nhà",dom:"Sức khỏe",keep:1,src:p=>(p===S?S.preg&&!S.fake:p.preg)||cvSt(p,"sung")>=cvG().sung?{n:"Hoàng thượng"}:null,tgt:()=>null,
  T:[["nhẹ","Thư lậu về nhà",null,()=>({}),()=>cvB().nha.o["nhẹ"],p=>`biết tin nhà, ${cvW(cvSee(p,cvB().nha.nhe),p)||"lòng yên"}`,p=>cvNhaLx(p),
    p=>{const r=cvFx(p,cvB().nha.nhe,"thư nhà");const h=cvHeadN(p),H=(()=>{try{return tdHeadOf(p)}catch(e){return null}})();return `Thư nhà lén đưa về đến tay${h?`: ${h} vẫn khỏe, thế lực nhà ${H.c} ${H.pow}`:""}; ${cvW(r,p)||"lòng yên"}.`},
    p=>cvNhaLose(p)],
   ["vừa","Mẹ vào cung thăm",p=>[[`bậc ${cvB().nha.vuaRank} trở lên hay đang mang thai`,rkOf(p)>=cvB().nha.vuaRank||!!(p===S?S:p).preg]],()=>({}),()=>cvB().nha.o["vừa"],p=>`${cvW(cvSee(p,cvB().nha.vua),p)||"gặp mẹ"}, mẹ mang vào một món đồ`,()=>"Nội vụ phủ không cho người nhà vào lần này",
    p=>{const r=cvFx(p,cvB().nha.vua,"mẹ vào thăm");const L=cvB().nha.items.filter(k=>itm(k)!==IT_NONE);const k=L.length?pick(L):null;if(k)invAdd(p,{k,from:"fam"});return `Mẹ vào cung thăm: ${cvW(r,p)||"mẹ con gặp mặt"}${k?`, mang cho một món: ${itm(k).n}`:""}.`},()=>"Nội vụ phủ không cho người nhà vào lần này."],
   ["nặng","Về phủ tỉnh thân",p=>[[`bậc ${cvB().nha.nangRank} trở lên`,rkOf(p)>=cvB().nha.nangRank]],()=>({...cvB().nha.nangC}),()=>cvB().nha.o["nặng"],
    p=>{const w=cvW(cvSee(p,cvB().nha.nang),p);const H=cvHouseH(p);/* r3 (RV-E2-43 2, law 6b + law 3): «nhà mẹ đẻ thế lực» only when her house is a REAL house of the court, named */
     return [w,H?`nhà ${H.c} (${cvOffN(H.c,tdHead(H.c))}) thế lực ${balSg(cvSeeN(H.p,"pow:"+H.c,H.pow,cvB().nha.dad,0,100,1))}`:""].filter(Boolean).join(", ")||"cả nhà quỳ đón"},()=>"chỉ dụ chưa xuống, Sức đã tốn",
    p=>{const r=cvFx(p,cvB().nha.nang,"về phủ tỉnh thân");const k=cvFx(p,cvB().nha.nangKem);const H=cvHouseH(p);const pw=H?cvDlt(H.p,"pow:"+H.c,()=>tdHead(H.c).pow,()=>tdPowAdd(H.c,cvB().nha.dad)):0;
     return `Về phủ tỉnh thân, cả nhà quỳ đón: ${cvW(r,p)||"được gặp người nhà"}${H?`; nhà ${H.c} (${cvOffN(H.c,tdHead(H.c))}) thế lực ${balSg(pw)}`:""}; vắng cung ${cvW(k,p)||"mấy ngày"}.`},()=>"Chỉ dụ chưa xuống, lần sau.",
    p=>`vắng cung mấy ngày: ${cvW(cvSee(p,cvB().nha.nangKem),p)||"Sủng không đổi"}`]],
  npc:v=>rkOf(v)>=cvB().nha.nangRank?2:rkOf(v)>=cvB().nha.vuaRank?1:0},
 mach_an:{n:"Xem trộm mạch án ở Thái y viện",dom:"Mưu kế",src:p=>{const d=cvDebt(p,["doc"]);if(d)return{n:d[0].n,debt:d};const ty=cvCourt("ty");if(!ty)return null;
   return (p===S?(!!S.doctor||cvAfMe(ty)>=cvG().court||S.tamco>=cvG().tamco):cvSt(p,"tamco")>=cvG().tamco)?{n:`học trò của ${ty.name}`}:null},
  tgt:p=>cvWorst(p,x=>x.preg||x.fake||illOf(x))||cvWorst(p),
  T:[["vừa","Đọc mạch án của kẻ ấy",null,()=>({...cvB().mach.c}),()=>cvB().mach.o,(p,x)=>`biết thật ${cvNm(x)} có thai hay không, bệnh gì; giả thai thì mạch án thành chứng cứ: ${cvEvW(cvEvSee(p,x,cvB().mach.ev,cvFakeDk(x,1),CV_FAKE),p,x)}`,(p,x)=>[`bị bắt gặp: ${cvNm(p)} mang tiếng dòm ngó`,cvLn([[p,cvSee(p,cvB().mach.lose)]]),`${cvNm(x)} giận`].filter(Boolean).join(", "),
   (p,x)=>{const P=x===S?S:x;if(P.fake){/* r3 (RV-E2-43 3, law 6a): the read mạch án IS the proof — the faker's lie becomes a real deed (jtruth deedAdd, «thai không khớp sổ» row
      of the charge table, key cyfake), once per fake; evA then adds what that deed allows */const dk=cvFakeDk(P);const e=cvEvA(p,x,cvB().mach.ev,dk,CV_FAKE);if(dk)P.cvFakeW=P.pregWk||wk();
     return `Mạch án ghi rõ: ${cvNm(x)} không hề có thai. ${cvCap(cvEvW(e,p,x))}.`}
    if(P.preg){const was=P.hidden;if(x===S&&was){S.hidden=false}return `Mạch án ghi: ${cvNm(x)} có thai ${P.preg} tháng${x===S&&was?"; thai của ngươi không còn giấu được":""}.`}
    const I=illOf(P);return I?`Mạch án ghi: ${cvNm(x)} mắc ${(ILL[I.k]&&ILL[I.k].n)||"bệnh"}.`:`Mạch án ghi: ${cvNm(x)} khỏe mạnh, không có thai.`},
   (p,x)=>{const d=cvFx(p,cvB().mach.lose);relAdd(p,x,-cvB().mach.rel);return `Bị bắt gặp ở Thái y viện: ${cvLn([[p,d]])||cvNm(p)+" mang tiếng dòm ngó"}, ${cvNm(x)} giận.`}]],npc:()=>0},
 dem_ra:{n:"Đêm ra khỏi cung",dom:"Mưu kế",src:p=>{const g=cvGate();if(!g)return null;return (p===S?cvAfMe(g)>=cvG().court||S.tamco>=cvG().tamco:cvSt(p,"tamco")>=cvG().tamco)?{n:`${g.name} (thái giám Nội vụ phủ, quen người gác cổng Thần Vũ)`}:null},tgt:()=>null,
  T:[["nhẹ","Lẻn ra phố một đêm rồi về",null,()=>({...cvB().dem.c}),()=>cvB().dem.o["nhẹ"],p=>`ra phố một đêm, ${cvW(cvSee(p,cvB().dem.nhe),p)||"lòng nhẹ"}, mua được một món ngoài phố`,p=>`bị bắt ở cổng: ${cvPunSee(p,cvB().dem.sev["nhẹ"])}`,
    p=>{const r=cvFx(p,cvB().dem.nhe,"một đêm ngoài phố");const L=cvB().dem.items.filter(k=>itm(k)!==IT_NONE);const k=L.length?pick(L):null;if(k)invAdd(p,{k});return `Một đêm ngoài phố rồi về kịp trước canh năm: ${cvW(r,p)||"lòng nhẹ"}${k?`, mua được ${itm(k).n}`:""}.`},p=>cvDemLose(p,"nhẹ")],
   ["vừa","Đưa một người ra khỏi cung",p=>[["có cung nữ thân cận",p!==S||!!S.maid]],()=>({...cvB().dem.c}),()=>cvB().dem.o["vừa"],
    p=>{const m=p===S&&S.maid;return [`người thân của ${m?"cung nữ "+m.name:"cung nữ"} ra khỏi cung`,cvW(cvSee(p,cvB().dem.vua),p),m?`${m.name} thiện cảm ${balSg(cvSeeN(S,"loy:maid",m.loyal,cvB().dem.vuaLoy,0,100))}`:""].filter(Boolean).join(", ")},p=>`bị bắt ở cổng: ${cvPunSee(p,cvB().dem.sev["vừa"])}`,
    p=>{const r=cvFx(p,cvB().dem.vua);const m=p===S&&S.maid;const l=m?cvDlt(S,"loy:maid",()=>S.maid.loyal,()=>{S.maid.loyal=cl(S.maid.loyal+cvB().dem.vuaLoy,0,100)}):0;return `Người thân của ${m?"cung nữ "+m.name:"cung nữ"} được đưa ra khỏi cung: ${[cvW(r,p),m?`${m.name} thiện cảm ${balSg(l)}`:""].filter(Boolean).join(", ")||"việc êm"}.`},p=>cvDemLose(p,"vừa")],
   ["nặng","Trốn hẳn khỏi cung",null,()=>({...cvB().dem.c}),()=>cvB().dem.o["nặng"],()=>"ra khỏi cung, sống đời thường dân (kết thúc kiếp này)",()=>"bị bắt: ban chết, hay được tha chết mà giáng vị, cấm túc hoặc đày lãnh cung; nhà bị liên lụy",
    p=>{if(p===S){const g=cvGate();return cvFlee(g&&g.name)}return cvNpcFled(p)},
    p=>{if(p===S){rtCaughtEsc("theo");return ""}return cvNpcCaught(p)},
    ()=>"nhà mẹ đẻ bị liên lụy"]],
  npc:v=>(v.sung||0)<cvB().dem.npcSung&&!(v.kids||[]).some(k=>k.alive)?2:0},
 trao_thuoc:{n:"Tráo thuốc ở Thái y viện",dom:"Mưu kế",src:p=>{const d=cvDebt(p,["doc"]);if(d)return{n:`${d[0].n} (sai dược đồng)`,debt:d};const ty=cvCourt("ty");return ty&&cvSt(p,"tamco")>=cvG().tamco&&cvSt(p,"bac")>=cvG().bac?{n:`dược đồng dưới tay ${ty.name}`}:null},
  tgt:p=>cvWorst(p,x=>!!illOf(x===S?S:x)||!!(x===S?S:x).preg),none:"không có ai đang uống thuốc (ốm hay dưỡng thai)",
  T:CVT.map(t=>[t,{"nhẹ":"Thuốc nhạt","vừa":"Thuốc sai","nặng":"Thuốc hại"}[t],null,()=>({...cvB().tt.c[t]}),()=>cvB().tt.o[t],
   (p,x)=>{const d=cvSee(x,{suc:cvB().tt.suc[t]}),s=`${cvNm(x)} mất Sức ${-(d.suc||0)}`;return t==="nặng"?`${s}, ${cvNm(x)} đang mang thai thì sảy thai, ${cvNm(x)} Sức cạn thì mất mạng`:`${s}, ${cvNm(x)} ốm lâu thêm ${cvB().tt.illM[t]} tháng`},
   (p,x)=>`dược đồng bị bắt, đơn thuốc thành chứng cứ: ${cvEvW(cvEvSee(x,p,cvB().tt.ev[t],"traothuoc",`sai người tráo thuốc của ${cvNm(x)}`),x,p)}, ${cvNm(x)} oán ${cvNm(p)}`,
   (p,x)=>cvTtWin(p,x,t),(p,x)=>{const e=cvEvA(x,p,cvB().tt.ev[t],"traothuoc",`sai người tráo thuốc của ${cvNm(x)}`);oanAdd(x,p,cvB().tt.oan);return `Dược đồng bị bắt, đơn thuốc rơi vào tay ${cvNm(x)}: ${cvEvW(e,x,p)}; ${cvNm(x)} oán ${cvNm(p)}.`}]),
  npc:(v,x)=>x===S?2:1},
 an_dien:{n:"Xin ân điển ngày đại lễ",dom:"Giao thiệp",src:p=>cvSt(p,"sung")>=cvG().sung&&cvFest()?{n:"Hoàng thượng"}:null,
  tgt:p=>cvAdT(p),none:"không có ai đang chịu tội để xin tha",
  T:[["vừa","Xin tha cho người đang chịu tội",null,()=>({}),()=>cvB().ad.o,(p,x)=>cvAdW(p,x),p=>`xin cho kẻ vua không ưa: ${cvLn([[p,cvSee(p,cvB().ad.lose)]])||"vua không chuẩn"}`,
   (p,x)=>cvAdWin(p,x),p=>{const d=cvFx(p,cvB().ad.lose);return `Vua không chuẩn lời xin: ${cvLn([[p,d]])||"vua lặng thinh"}.`}]],npc:()=>0},
 nghe_len:{n:"Nghe lén ở Ngự thư phòng",dom:"Mưu kế",src:p=>{const d=cvDebt(p,["eun"]);if(d)return{n:`${d[0].n} (sai tiểu thái giám hầu mực)`,debt:d};const tq=cvCourt("tq");return tq&&cvSt(p,"tamco")>=cvG().tamco?{n:`tiểu thái giám hầu mực dưới tay ${tq.name}`}:null},
  tgt:p=>{const c=cvImpCase();return c?c.t:null},none:"triều đình chưa có sớ hặc nào sắp dâng",
  T:[["vừa","Nghe lén chính sự",null,()=>({}),()=>cvB().nl.o,(p,x)=>cvNlW(p,x),p=>[`bị bắt sau bình phong: can dự chính sự`,cvLn([[p,cvSee(p,cvB().nl.lose)]]),cvPunSee(p,cvB().nl.sev)].filter(Boolean).join(", "),
   (p,x)=>cvNlWin(p,x),p=>{const d=cvFx(p,cvB().nl.lose);const w=cvPun(p,"can dự chính sự",cvB().nl.sev);return `Bị bắt sau bình phong Ngự thư phòng: ${[cvLn([[p,d]]),w].filter(Boolean).join(", ")}.`}]],npc:()=>0},
 ban_hon:{n:"Xin chỉ ban hôn cho người của mình",dom:"Giao thiệp",src:p=>cvSt(p,"hh")>=cvG().hh?{n:"Hoàng hậu"}:cvSt(p,"th")>=cvG().th&&!S.thDead?{n:"Thái hậu"}:null,
  self:1,tgt:p=>p===S?S:(hostility(p,S)>=cvB().npcHate&&S.maid?S:null),
  T:[["vừa","Gả cung nữ thân tín vào nhà tốt",p=>[["có cung nữ thân cận",p!==S||!!S.maid],["có nhà quan để gả",!!cvBhHouse(p)]],()=>({}),()=>100,
   p=>{const c=cvBhHouse(p),h=c?tdHead(c):null;return [`cung nữ thành người nhà ${h?cvBhN(c,h):"quan"}: nhà ấy nợ ${cvNm(p)} một ân tình`,h&&p===S?`${cvBhN(c,h)} thiện cảm ${balSg(cvSeeN(S,"af:"+c,cvAfMe(h),cvB().bh.af,0,100))}`:"",cvW(cvSee(p,cvB().bh.win),p)].filter(Boolean).join(", ")},()=>"",
   (p,x)=>cvBhWin(p,x),()=>"",p=>`mất cung nữ ${p===S&&S.maid?S.maid.name:"thân cận"}, Nội vụ phủ đưa người mới`]],npc:()=>0},
 dai_yen:{n:"Bày đại yến ngoài lệ",dom:"Sủng",src:p=>cvSt(p,"danh")>=cvG().danh&&cvSt(p,"sung")>=cvG().yenSung?{n:"Hoàng thượng"}:null,tgt:()=>null,
  T:[["vừa","Bày đại yến",null,()=>({...cvB().yen.c}),()=>cvB().yen.o,p=>{const d=cvW(cvSee(p,{danh:BAL.eff.j71.danhGo_2,sung:BAL.eff.j71.sungGo}),p);const G=cvYenG(p).map(v=>`${cvNm(v)} ${balSg(cvSeeN(v,"rel:"+cvK(p),0,affPreview(v,cvR(p),BAL.eff.j71.go_5),-100,100))}`);
    return [d,G.length?`khách quý thiện cảm: ${G.join(", ")}`:""].filter(Boolean).join(", ")||"yến đã bày"},p=>`món hỏng, khách chê: ${cvLn([[p,cvSee(p,{danh:BAL.eff.j71.danhGo_3})]])||"mất mặt"}`,
   p=>{const d=cvFx(p,{danh:BAL.eff.j71.danhGo_2,sung:BAL.eff.j71.sungGo});const GV=cvYenG(p);const G=GV.map(v=>[v,cvDlt(v,"rel:"+cvK(p),()=>aff(v,p),()=>relAdd(p,v,BAL.eff.j71.go_5))]);
    return `Đại yến của ${cvNm(p)} được khen, Hoàng thượng ghé qua: ${cvW(d,p)||"vui vẻ"}${G.length?`; khách quý thiện cảm: ${G.map(([v,n])=>`${v===S?"ngươi":v.name} ${balSg(n)}`).join(", ")}`:""}.`},
   p=>{const d=cvFx(p,{danh:BAL.eff.j71.danhGo_3});return `Đại yến trục trặc, món ăn hỏng: ${cvLn([[p,d]])||cvNm(p)+" mất mặt"}.`}]],npc:()=>0},
};
/* the guests of a feast (BAL.cva.yen.guests): the first living consorts; an NPC's feast has her among the guests (law 1) */
function cvYenG(p){p=cvR(p);const L=liveRivals(true).filter(v=>v!==p).slice(0,cvB().yen.guests);if(p!==S&&!S.dead&&!L.includes(S))L.push(S);return L}
/* ✓1 severity (law 4, BAL.cva.mt.sev): strong proof → the heavy punishment */
function cvMtSev(p,x){return evG(p,x)>=cvB().mt.heavy?cvB().mt.sev.hi:cvB().mt.sev.lo}
/* ✓5 her house = a REAL house of the court (trS), with its head named — or none (an origin without a house: cung nữ, dân nữ …) */
function cvHouseH(p){try{const c=tdHouse(cvR(p)),h=c?tdHead(c):null;return h&&h.name?{c,name:h.name,pow:h.pow,p:cvR(p)}:null}catch(e){return null}}
/* ✓6 the deed a fake pregnancy writes once (the «thai không khớp sổ» row, BAL.charge.deed cyfake); null when it is already written for this fake */
function cvFakeDk(P,any){P=cvR(P);return P&&(P.fake||any)&&P.cvFakeW!==(P.pregWk||wk())?"cyfake":null}
/* ✓11 the house head named ONE way on the face and in the line («Tể tướng Quách Tư Cung») */
function cvBhN(c,h){return cvOffN(c,h)}
/* a court officer named ONE way everywhere (face, line, Kho bài): his title + name when she knows him, his title alone when the palace's name mask
   (j61 k61Scrub, the same scrub log() runs) would hide the name in the log — never «Tể tướng một vị Tể tướng» (RV-E2-43 6) */
function cvOffN(c,h){const t=TDOFF[c]||c;if(!h||!h.name)return t;const full=`${t} ${h.name}`;let kn=true;try{kn=!(S&&S.known&&typeof k61Scrub==="function")||k61Scrub(full,false,"",full,true)===full}catch(e){}return kn?full:t}
function cvThLx(p){return cvW(cvSee(p,cvB().th.lose),p)||"Thái hậu không vui"}
function cvThLose(p){const d=cvFx(p,cvB().th.lose);return `Thái hậu không vui vì bị mượn tay: ${cvLn([[p,d]])||"Thái hậu không nói gì"}.`}
/* the gatekeeper's man can turn (law 6b «có thể đổi phe»): when she fails and his «quý ngươi» is low, he is the one who reports her */
function cvDemLose(p,t){const g=cvGate();const turn=p===S&&g&&cvAfMe(g)<cvB().dem.turn;const w=cvPun(p,turn?`lén ra khỏi cung trong đêm (${g.name} trở mặt khai ra)`:"lén ra khỏi cung trong đêm",cvB().dem.sev[t]);
 return `${turn?`${g.name} trở mặt, khai ra ${cvNm(p)} với Cung Chính ti: `:"Bị bắt ở cổng Thần Vũ: "}${w}.`}
/* ✓7 nặng, an NPC (law 1, sếp «Một phi khác trốn đi thì nàng có thể phát giác»): the flight and its end ALWAYS reach her log; she may SEE the rival
   slip out (BAL.cva.dem.see + Tai mắt) → the LIVE card «Bóng người đổi áo» (jroute PEND.rtNpcEsc: Báo Cung Chính ti / Giúp nàng / Uy hiếp / Làm như
   không thấy) and the flight ends after her choice (cvEscGo; her help adds BAL.cva.dem.help as on LIVE) */
function cvNpcFled(p,how){p.alive=false;dieMk(p,"fled");p.fled=1;p.rtEsc=null;try{rtStat("npc_fled")}catch(e){}return `${p.name} mất tích trong đêm; người ta nói nàng đã ${how||"trốn khỏi cung qua cổng Thần Vũ"}.`}/* how: r4 (RV-E2-48 7) #19 shares this path */
function cvNpcCaught(p,how){p.rtEsc=null;const r0=p.rank,c0=p.confined||0;try{rtStat("npc_caught")}catch(e){}if(roll(BAL.route.escDeath))deathSentence(p,"trốn khỏi cung");else punCold(p,"nang",`${how||"trốn khỏi cung"} không thành`,null,true);
 /* RV-E2-46 (law 3 after, law 11 = RV-E2-43 6c on the NPC side): the mercy outcome (giáng + cấm túc) is named, never a vague «bị trị tội» */
 const m=[p.rank<r0?`bị giáng xuống ${rkName(p)}`:"",(p.confined||0)>c0?`cấm túc ${p.confined} tháng`:""].filter(Boolean).join(", ");
 return `${p.name} ${how||"trốn khỏi cung"} không thành, bị bắt ở cổng Thần Vũ: ${p.alive===false||p.dead?"bị ban chết":p.out?`${p.rank<r0?`bị giáng xuống ${rkName(p)} rồi `:""}bị đày vào lãnh cung`:m?`được tha chết, ${m}`:"bị trị tội"}.`}
function cvEscSee(v){if(S.dead||S.out||!roll(cvB().dem.see+eyes(S)))return false;v.rtEsc={since:S.turn,seen:1,cv:1};try{if(typeof j95bPut==="function")j95bPut("v"+v.id,S.place,"scheme","lén trốn khỏi cung trong đêm","rtNpcEsc")}catch(e){}try{rtPush("rtNpcEsc",{v:v.id})}catch(e){v.rtEsc=null;return false}return true}
function cvEscGo(v){if(!v||!v.alive||!v.rtEsc||!v.rtEsc.cv)return;const help=!!v.rtEsc.help;v.rtEsc=null;const ok=roll(cvOdds(v,cvB().dem.o["nặng"])+(help?cvB().dem.help:0));
 log(`<span class="r">${ok?cvNpcFled(v):cvNpcCaught(v)}</span>`)}
(function(){if(typeof PEND!=="object"||typeof PEND.rtNpcEsc!=="function")return;const o0=PEND.rtNpcEsc;PEND.rtNpcEsc=function(pp){const r=o0.apply(this,arguments);try{const v=RV(pp.v);if(r&&v&&v.rtEsc&&v.rtEsc.cv)for(const O of r.o){const g=O.go;O.go=function(){const z=g?g.apply(this,arguments):undefined;try{cvEscGo(v)}catch(e){console.error(e)}return z}}}catch(e){console.error(e)}return r}})();
/* ✓5 a caught letter is held by a REAL person (law 1 + 6a): her letter → the rival most hostile to her gets the evidence; an NPC's letter → she
   catches it (BAL.cva.nha.catch + Tai mắt) and holds the evidence on that NPC (sếp «nàng có thể bắt thư của NPC») */
function cvNhaLx(p){const v=p===S?cvWorst(S):null;return [`thư bị bắt: ${cvNm(p)} mang tiếng tư thông ngoài cung`,cvW(cvSee(p,cvB().nha.nheLose),p),v?cvEvW(cvEvSee(v,S,cvB().nha.ev,"thulau",CV_THU),v,S):["kẻ bắt được thư nắm chứng cứ",cvLn([[p,{duc:cvEvSee(p,p,0,"thulau",CV_THU).dd}]])].filter(Boolean).join(", ")].filter(Boolean).join(", ")}
function cvNhaLose(p){const r=cvFx(p,cvB().nha.nheLose);const E=cvB().nha.ev;
 if(p===S){const v=cvWorst(S);const ev=v?cvEvA(v,S,E,"thulau",CV_THU):cvEvA(S,S,0,"thulau",CV_THU);return `Thư bị bắt: ngươi mang tiếng tư thông ngoài cung${cvW(r,p)?`, ${cvW(r,p)}`:""}${v?`; thư rơi vào tay ${v.name}: ${cvEvW(ev,v,S)}`:ev.dd?`, ${cvW({duc:ev.dd},S)}`:""}.`}
 if(!S.dead&&!S.out&&roll(cvB().nha.catch+eyes(S))){const ev=cvEvA(S,p,E,"thulau",CV_THU);return `Thư lậu của ${p.name} về nhà rơi vào tay người của ngươi: ${cvEvW(ev,S,p)}; ${p.name} ${cvW(r,p)||"mang tiếng"}.`}
 const e2=cvEvA(S,p,0,"thulau",CV_THU);return `Thư lậu của ${p.name} bị bắt: ${[cvW(r,p),e2.dd?cvW({duc:e2.dd},p):""].filter(Boolean).join(", ")||"mang tiếng"}.`}
/* ✓8 the swapped medicine, by tier (sếp: nhẹ ốm lâu thêm · vừa mất Sức nặng · nặng nguy cho thai hoặc mạng — the LIVE miscarriage of j8 «Bỏ xạ hương»,
   the LIVE deaths dieIf / die) */
function cvTtWin(p,x,t){const P=x===S?S:x,B=cvB().tt;const d=cvFx(x,{suc:B.suc[t]});const I=illOf(P);if(I)I.m=(I.m||0)+B.illM[t];const out=[`Thuốc của ${cvNm(x)} bị tráo (${t}): ${cvW(d,x)||"Sức không đổi"}${I?`, bệnh kéo dài thêm ${B.illM[t]} tháng`:""}`];
 if(t==="nặng"){if(P.preg&&!P.fake){P.preg=0;P.hidden=false;out.push(`${cvNm(x)} sảy thai`)}
  if(x===S){if(S.suc<=0){die("Uống phải thuốc bị tráo, không qua khỏi");out.push("ngươi không qua khỏi")}}else{const d=dieIf(x,"mất mạng vì thuốc bị tráo");if(d)out.push(`${cvNm(x)} không qua khỏi`)}}
 return out.join("; ")+"."}
function cvAdW(p,x){const d=cvW(cvSee(p,{duc:cvB().ad.duc}),p);if(!x)return d||"Hoàng thượng chuẩn lời xin";
 if(x.k==="sv")return [`${x.name} ra khỏi Tân Giả khố, về hầu ${cvNm(p)}`,`${x.name} thiện cảm ${balSg(cvSeeN(S,"loy:"+x.o.sid,x.o.loyal||0,cvB().ad.loy,0,100))}`,`nợ ${cvNm(p)} một ân tình`,d].filter(Boolean).join(", ");
 if(x.k==="fam"){const h=tdHead(x.c);return [`phụ thân ${x.name} được phục chức: nhà mẹ đẻ thế lực ${balSg(cvSeeN(S,"pow:"+x.c,h?h.pow:0,cvB().ad.pow,0,100,1))}`,d].filter(Boolean).join(", ")}
 return [`${cvNm(x)} rời lãnh cung, nợ ${cvNm(p)} một ân tình`,d].filter(Boolean).join(", ")}
function cvAdWin(p,x){const dd=cvFx(p,{duc:cvB().ad.duc});const D=cvW(dd,p);
 if(x.k==="sv"){const s=x.o;s.out=0;const l=cvDlt(S,"loy:"+s.sid,()=>s.loyal,()=>{s.loyal=cl((s.loyal||0)+cvB().ad.loy,0,100)});if(!S.staff.includes(s))S.staff.push(s);S.cvTgk=(S.cvTgk||[]).filter(z=>z!==s);try{q72DebtAdd(q72A("sv",s.sid),1)}catch(e){}
  return `Nhân ngày đại lễ, ${s.name} được tha khỏi Tân Giả khố, về hầu ngươi: thiện cảm ${balSg(l)}, nợ ngươi một ân tình${D?`; ${D}`:""}.`}
 if(x.k==="fam"){const pw=cvDlt(S,"pow:"+x.c,()=>tdHead(x.c).pow,()=>tdPowAdd(x.c,cvB().ad.pow));S.cvFam.done=1;try{tdNews(`Nhân đại lễ, ${x.name} được phục chức.`)}catch(e){}return `Nhân ngày đại lễ, phụ thân ${x.name} được phục chức: nhà ${x.c} thế lực ${balSg(pw)}${D?`; ${D}`:""}.`}
 const v=x.o;coldFree(v);if(p===S)try{q72DebtAdd(q72A("rv",v.id),1)}catch(e){}
 const foe=p!==S&&!S.dead&&hostility(v,S)>=cvB().npcHate;return `Nhân ngày đại lễ, ${cvNm(p)} xin tha cho ${v.name}: ${v.name} rời lãnh cung${p===S?", nợ ngươi một ân tình":""}${foe?` (${v.name} vốn thù ngươi)`:""}${D?`; ${cvNm(p)} ${D}`:""}.`}
function cvNlW(p,x){const T=cvW(cvSee(p,cvB().nl.win),p);if(!x)return T||"nghe chuyện triều chính";const c=cvImpCase();const cA=c?c.a:"";
 if(cvR(x)===cvR(p))return [`báo trước cho nhà mình: nhà ${cA} sắp hặc phụ thân ${cvNm(p)}, phụ thân kịp xóa sổ sách`,T].filter(Boolean).join(", ");
 const ev=cvSeeN(p,"de:"+cvK(x),0,cvB().nl.ev,0,1e9);
 return [`biết trước sớ của nhà ${cA} nhắm vào cha của ${cvNm(x)} (${cvB().nl.due} tháng nữa dâng), cha ${cvNm(x)} có tham ô thì ${cvNm(p)} nắm chứng cứ tham ô +${ev} về nhà ${cvNm(x)}`,T].filter(Boolean).join(", ")}
function cvNlWin(p,x){const c=cvImpCase();const d=cvFx(p,cvB().nl.win);const T=cvW(d,p);if(!c||!x)return `Sau bình phong chỉ nghe chuyện thường${T?`; ${T}`:""}.`;const cA=c.a,t=c.t;
 if(t===p){try{tdDadClear(p)}catch(e){}cvImpSet(cA,t);return `Sau bình phong Ngự thư phòng nghe được: nhà ${cA} sắp dâng sớ hặc phụ thân ${cvNm(p)}. Thư báo về kịp, phụ thân xóa sạch sổ sách${T?`; ${T}`:""}.`}
 let e=0;try{if(tdDadT(t)){const T0=trS();e=cvDlt(p,"de:"+cvK(t),()=>((T0.de[key(p)]||{})[key(t)]||0),()=>deA(p,t,cvB().nl.ev))}}catch(x){}cvImpSet(cA,t);
 return `Sau bình phong Ngự thư phòng nghe được: nhà ${cA} sắp dâng sớ hặc cha của ${cvNm(t)}, ${cvB().nl.due} tháng nữa xét.${e?` Cha ${t===S?"ngươi":"nàng"} quả có tham ô: ${cvNm(p)} nắm chứng cứ tham ô +${e} về nhà ${cvNm(t)}.`:` Sổ sách nhà ${t===S?"ngươi":"nàng"} sạch, không có gì để nắm.`}${T?` ${T}.`:""}`}
function cvBhWin(p,x){const c=cvBhHouse(p),h=c?tdHead(c):null,hn=h?cvBhN(c,h):"nhà quan";
 if(p===S||x===S){const o=S.maid?S.maid.name:"cung nữ";(S.cvWed=S.cvWed||[]).push(o);S.maid=newMaid(nmNew("maid"),BAL.cmaid.newLoy);try{if(typeof npcRoleGone==="function")npcRoleGone("maid")}catch(e){}
  if(p===S){const d=cvFx(S,cvB().bh.win);let a=0;if(h){a=cvDlt(S,"af:"+c,()=>cvAfMe(h),()=>{h.af=h.af||{};h.af.me=cl((h.af.me||0)+cvB().bh.af,0,100)});try{q72DebtAdd(q72A("off",c),1)}catch(e){}}
   return `Chỉ ban hôn xuống: ${o} được gả vào nhà ${hn}; nhà ấy nợ ngươi một ân tình${h?`, ${hn} thiện cảm ${balSg(a)}`:""}${cvW(d,S)?`; ${cvW(d,S)}`:""}. Nội vụ phủ đưa ${S.maid.name} đến hầu.`}
  return `${cvNm(p)} xin được chỉ ban hôn cho ${o}, cung nữ thân cận của ngươi: ${o} được gả vào nhà ${hn}, rời cung. Nội vụ phủ đưa ${S.maid.name} đến hầu (thiện cảm ${S.maid.loyal}).`}
 const d=cvFx(p,cvB().bh.win);return `${cvNm(p)} gả cung nữ thân tín vào nhà ${hn}${cvW(d,p)?`: ${cvW(d,p)}`:""}.`}
/* the deck catalogue: one card per kind (fam viec, grade hiem: never drawn by cdEarn) */
function cvRe(n){return new RegExp("^"+n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"$")}
/* cvReg(ids): one card-act joins the deck catalogue, the kit category table and (2–3 tiers) the kit deck door — called for unit 1 below, unit 2 in jcardv2.js */
function cvReg(ids){for(const id of ids){const C=CV[id];CDC[id]={n:C.n,fam:"viec",g:"hiem",once:C.keep?0:1,by:"",viec:1,sets:C.T.map(t=>`${t[1]} · ${t[0]}`)};
  try{for(const T of C.T)KIT_ACT_CATS.unshift([CV_CAT[id],cvRe(T[1])])}catch(e){console.error(e)}
  try{const T=C.T;if(T.length>=2){const k="cv-"+id;DOOR.deck({k,n:C.n,roads:["hs"],h:`${C.n}: chọn mức nhẹ, vừa hay nặng.`,cat:CV_CAT[id],re:new RegExp(T.map(t=>cvRe(t[1]).source).join("|"))});if(window.ONE&&ONE.M)ONE.M[k]={mode:"tier",t:T.map(t=>[t[0],cvRe(t[1])])}}}catch(e){console.error(e)}}}
/* the Kho bài «Giúp» row of a card-act (cdHelps reads acts / guard, which a card-act has not) */
(function(){const o=cdHelps;cdHelps=function(C){if(C&&C.viec)return [`Việc hiếm: ${C.sets.join(", ")}`,"Trên tay thì hiện ở mục Hành sự"];return o.apply(this,arguments)}})();
/* ---------------- the ONE run (her and NPCs, law 1) ---------------- */
function cvTokOf(p,id){const d=cdOf(p);return d?d.kho.find(t=>t.id===id&&t.at==="hand")||null:null}
function cvTarget(p,C){return C.tgt?C.tgt(p):null}
/* settle one tier: ok = the roll; spends the card (Một lần gone, Thường trực back at season end) and returns the named line (law 3 after) */
function cvSettle(p,t,id,i,x,ok){const C=CV[id],T=C.T[i];let L="";CV_REC=[];cvEnd();CV_SEE=null;const m0=cvNow(S,"tam");try{L=(ok?T[7]:T[8])(p,x)||""}catch(e){console.error("cv",id,e)}
 /* her feelings answer what happened to her (LIVE jemo: a grudge, a punishment, a loss → the mood bar): whatever Tâm moved and the line did not print yet is printed (law 3 after) */
 try{const dm=Math.round(cvNow(S,"tam")-m0)-CV_REC.filter(r=>r[0]==="me"&&r[1]==="tam").reduce((a,r)=>a+r[2],0);if(dm&&!S.dead){CV_REC.push(["me","tam",dm,"pun"]);L=(L?L.replace(/\.?\s*$/,""):"")+`; lòng ngươi: Tâm ${balSg(dm)}.`}}catch(e){}
 /* r3: CV_REC now holds every number this line printed, as it REALLY landed (read by card-acts-shown.test.js) */
 try{cdSpend(p,t,ok?T[1].toLowerCase():"")}catch(e){}return L}
/* an NPC plays: the same need, cost, odds and effects as her card (cvCards) */
function cvNpc(v,t){const id=t.id,C=CV[id];if(!C)return"";const x=cvTarget(v,C);if(C.tgt&&C.tgt.length&&!x&&!C.self)return"";if(x&&!cvAlive(x))return"";
 let i=C.npc?C.npc(v,x):0;if(i<0||i>=C.T.length)return"";const T=C.T[i];const need=T[2]?T[2](v,x):[];if(need.some(z=>!z[1]))return"";
 const c=T[3](v,x)||{};if(c.bac&&typeof v.bac==="number"&&v.bac+c.bac<0)return"";cvFx(v,c);
 if(id==="dem_ra"&&T[0]==="nặng"&&cvEscSee(v)){try{cdSpend(v,t,"")}catch(e){}return `<span class="r">Lá «${C.n}» của ${v.name}: đêm ấy ngươi bắt gặp ${v.name} khoác áo cung nữ, lén ra phía cổng Thần Vũ.</span> `}/* r3 (RV-E2-43 4, law 1): she sees it — the LIVE card, the flight ends after her choice */const o=T[4](v,x);const ok=o>=100||roll(cvOdds(v,o));const L=cvSettle(v,t,id,i,x,ok);
 if(x===S||id==="ngu_gia"||id==="dai_yen"||id==="an_dien"||id==="dem_ra"||/ngươi/.test(L)){const ln=`Lá «${C.n}» của ${v.name}: ${L||(ok?"thành":"không thành")}`;return `<span class="${x===S?"r":""}">${ln}</span> `}return ""}
/* her Hành sự cards: each card-act in her hand = its ONE flat set (nhẹ → vừa → nặng) */
function cvCards(){const A=[];try{if(!S||S.dead||S.out||isSrvRoad()||(typeof isKc==="function"&&isKc()))return A;const d=cdOf(S);if(!d)return A;
 for(const t of d.kho.filter(t=>t.at==="hand"&&CV[t.id])){const id=t.id,C=CV[id],x=cvTarget(S,C);const noT=!!C.tgt&&C.tgt.length>0&&!C.self&&!x;
  const xF=x&&x!==S&&(rivals.includes(x)||x.k==="cold")?Object.assign(Object.create(x),{name:"nàng",__cvR:x}):x;C.T.forEach((T,i)=>{
   /* r3 (RV-E2-43 1): the face numbers = cvSee peeks (the same steps the tap runs); a.see = Thành + Kèm, a.seeL = Bại — [who, key, n] */
   let lx0="",w0="",k0="",see=[],seeL=[];try{cvSbx();CV_SEE=seeL;lx0=noT?"":T[6](S,xF)||"";cvEnd();cvSbx();CV_SEE=see;w0=noT?"":T[5](S,xF)||"";k0=noT||!T[9]?"":T[9](S,xF)||""}catch(e){console.error("cv face",id,e)}finally{cvEnd();CV_SEE=null}const need=(T[2]?T[2](S,x):[]).concat(noT?[[C.none||"chưa có ai để nhắm",false]]:[]);const bad=need.filter(z=>!z[1]);const c=T[3](S,x)||{};
   const card=`Lá «${C.n}» (${C.keep?"Thường trực":"Một lần"})`;
   A.push({n:T[1],cv:id,cvT:T[0],dom:C.dom,lock:bad.length>0,t:bad.length?`Cần: ${bad.map(z=>z[0]).join("; ")}`:`${C.n}${x&&x!==S?`, nhắm ${cvNm(x)}`:""}. Dùng ${card}.`,
    c:{...c},o:noT?100:T[4](S,x)>=100?100:cvOdds(S,T[4](S,x)),k:cvB().kc[id]!=null?cvB().kc[id]:cvB().k[T[0]],w:{},l:{},lx:lx0,see,seeL,
    go:()=>{if(x&&!cvAlive(x)){log(`${cvNm(x)} không còn ở đây; lá «${C.n}» vẫn giữ.`);return}const L=cvSettle(S,t,id,i,x,true);if(L)log(`<span class="g">${L}</span>`)},
    fail:()=>{if(x&&!cvAlive(x))return;const L=cvSettle(S,t,id,i,x,false);if(L)log(`<span class="r">${L}</span>`)}});
   /* r2 (RV-E2-41 1–2, law 3 before): the face line carries its OWN kit labels «thành: · kèm: · hỏng:» (j25 optLine passes a labelled line whole):
      the unlabelled line + a «kèm:» part lost the lx (Bại «Tốn công») on every tier door row, and the kit read a rival's «nàng Sủng −5» as a Tốn */
   const a=A[A.length-1],w=w0,kem=[k0,C.keep?`lá «${C.n}» dùng hết mùa này`:`tốn lá «${C.n}»`].filter(Boolean).join(", ");
   a.x=`${w}${w?" · ":""}kèm: ${kem}`.replace(/^kèm: /," · kèm: ")/* the plain card (j19 cardH: Thành · Kèm split, Bại from lx) reads this */;
   try{const L=[w?`thành: ${w}`:"",`kèm: ${kem}`,a.o<100&&a.lx?`hỏng: ${a.lx}`:""].filter(Boolean).join(" · ");const k0=Object.assign({},a,{x:L});delete k0.kline;a.kline=optLine(k0)}catch(e){console.error("cv kline",e)}
   /* every face that reads optLine (the tier door rows jone deckM / tierRows, the hint) reads this labelled kit line (jone K-TIER-RANGE `kline`) */})}}catch(e){console.error("cvCards",e)}return A}
(function(){const d0=deal;deal=function(){const r=d0.apply(this,arguments);try{if(Array.isArray(deck)&&!deck.some(a=>a&&a.cv))deck.push(...cvCards())}catch(e){console.error(e)}return r}})();
/* ---------------- the real doors (law 6): a card comes from its giver; one card of a kind at a time ---------------- */
function cvHas(p,id){const d=cdOf(p);return !!d&&d.kho.some(t=>t.id===id)}
function cvGive(p,id,g,hand){const t=cdTok(p,id,{n:g.n,why:"việc hiếm"});if(hand)t.at="hand"/* r5 (RV-E2-53 1): a card whose door is an event goes straight to the hand of the one who can use it (jcardv2 «Đổi bát») */;if(g.debt)try{q72DebtAdd(g.debt[0],-1)}catch(e){}
 if(p===S){const C=CV[id];log(`<span class="g">${g.n} trao cho ngươi một lá bài hiếm: «${C.n}»</span> (Việc hiếm · ${C.keep?"Thường trực":"Một lần"}${g.debt?" · trả một ân tình":""}). ${hand?"Đã ở trên tay, mục Hành sự.":t.c?"Đã xếp vào bài mang theo.":"Đang ở Kho bài."}`)}return t}
function cvBirth(p){if(p.cvInit)return;p.cvInit=1;const k=p===S?(S.origin&&S.origin.k):cdNpcKey(p);for(const id in BAL.cva.birth){const B=BAL.cva.birth[id];const ch=B[k]!=null?B[k]:B._;if(ch&&!cvHas(p,id)&&roll(ch))cvGive(p,id,{n:cvHeadN(p)?`${cvHeadN(p)} (nhà mẹ đẻ)`:"nhà mẹ đẻ",birth:1})}}
function cvDoors(p){if(!cdOf(p))return;cvBirth(p);for(const id in CV){if(cvHas(p,id))continue;let g=null;try{g=CV[id].src(p)}catch(e){g=null}if(!g)continue;
 const ch=BAL.cva.src[id]*(g.debt?BAL.cva.debt:1);if(roll(ch)){cvGive(p,id,g);break/* at most one new card-act a month per holder */}}}
function cvMonth(){let ev="";if(!S||S.dead)return ev;try{ev+=cvImpDue()}catch(e){console.error(e)}try{if(!isSrvRoad()&&!(typeof isKc==="function"&&isKc()))cvDoors(S)}catch(e){console.error(e)}
 for(const v of liveRivals(true)){try{if(!cdOf(v))continue;cvDoors(v);if(!roll(BAL.cva.npcUse))continue;const t=cdHand(v).find(t=>CV[t.id]);if(t)ev+=cvNpc(v,t)}catch(e){console.error("cv npc",e)}}
 return ev}
/* the doors open and NPCs play BEFORE the month (and its season draw) runs: a new card joins the carried deck in time for that draw (jcard cdSeason: hand = min(draw, carried)) */
(function(){const o=monthTick;monthTick=function(){let e0="";try{e0=cvMonth()||""}catch(e){console.error(e)}let ev=o.apply(this,arguments);if(e0){if(typeof ev==="string")ev+=e0;else log(e0)}return ev}})();
/* ---------------- hooks of the reshaped cards ---------------- */
/* KIT category (the shared KIT_ACT_CATS table, data only): every button of one set sits in ONE category, so the set stays side by side
   nhẹ → vừa → nặng (law 2) instead of being sorted by words in its name («Thái hậu ra mặt» would read as «Đi lại») */
const CV_CAT={mat_tau:"trieu-chinh",th_tay:"giao-thiep",ngu_gia:"hau-ha",ktg:"muu-ke",tin_nha:"giao-thiep",mach_an:"muu-ke",dem_ra:"di-lai",trao_thuoc:"hai-nguoi",an_dien:"le-nghi",
 nghe_len:"trieu-chinh",ban_hon:"ban-thuong",dai_yen:"giao-thiep",doi_bat:"muu-ke",kim_bac:"nghi-ngoi",le_chua:"le-nghi",keu_oan:"le-nghi",mat_chi:"trieu-chinh",doi_the:"hau-ha",cai_trang:"di-lai"};
/* ONE FLAT SET on Hành sự = the kit's deck door (jdoor DOOR.deck, road «hs»; jone TIER mode): a set of 2–3 cards folds into ONE door card that opens
   ONE level of ≤3 rows nhẹ · vừa · nặng (law 2), exactly like «Nghỉ ngơi» / «Tai mắt»; a one-card set stays a plain card. Members keep their own road (act(i)). */
cvReg(Object.keys(CV));
/* r2 law 6c (✓9): a servant of hers sent to Tân Giả khố (jagstaff asOut «tgk») stays traceable in S.cvTgk, so a đại lễ pardon can bring her back */
(function(){if(typeof asOut!=="function")return;const o=asOut;asOut=function(s,why){let ow=null;try{ow=ownerOf(s)}catch(e){}const r=o.apply(this,arguments);try{if(why==="tgk"&&ow===S&&s){S.cvTgk=S.cvTgk||[];if(!S.cvTgk.includes(s))S.cvTgk.push(s)}}catch(e){}return r}})();
/* r2 (✓9 «người nhà»): an impeachment that cost her father's house (LIVE j55 tdImpeach) is kept in S.cvFam — a đại lễ pardon can restore it */
(function(){if(typeof tdImpeach!=="function")return;const o=tdImpeach;tdImpeach=function(cA,t){const c=t===S?tdHouse(S):null,h=c?tdHead(c):null,p0=h?h.pow:null;const r=o.apply(this,arguments);try{if(h&&h.pow<p0)S.cvFam={c,turn:S.turn}}catch(e){}return r}})();
