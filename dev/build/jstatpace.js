/* ================= jstatpace: STAT PACE — the ONE rule for every RISE of Danh / Đức / Sủng / thiện cảm / oán (owner OD 26/11 ~04:20Z;
   numbers BAL.stp in jbalsp.js; law 4 one core, law 5 harder as she climbs, law 1 the same rule for her and every NPC, law 11 whole family:
   the funnels apply (j1) / ap (j8) / affAdd / oanAdd (j9) call spG; raw writes go through spAdd; dev/measure/statpace-scan.py lists every site).
   spG(k, holder, now, rise, rank) → the rise really added: size band (one change never passes the «big» band), diminishing returns near the
   rank ceiling, the ceiling itself. Integer result; the fraction carries over in holder.spc[key] (saved with the person), so many small rises
   still add up the same way for everyone. A fall of Danh / Đức / Sủng / oán is returned unchanged; thiện cảm (th, hh, rel: −100..100) is paced on BOTH sides of 0 (dislike growing below 0 the same way as liking above it; a fall back toward 0 is not). No player-visible text, no random draw (co-op safe). */
const SP_K=Object.fromEntries(["sung","danh","duc","th","hh","rel","oan","sac","tai","tamco"].map(k=>[k,true]));/* the paced stats (flags, not numbers); sac / tai / tamco: PACE-SPEED, BAL.stp.abs */
function spRk(p){try{return p===S?(S.rank|0):(p&&p.queen?RANKS.length-1:(p&&p.rank|0)||0)}catch(e){return 0}}
/* PACE-SPEED (owner OD 26/11 ~19:10Z (A) «điểm của mình ở ngay đó thôi … không vút lên cao quá nhiều so với điểm chuẩn»): a stat tied to the rank
   bars (BAL.stp.bar: Sủng → RANKS.s, Danh → RANKS.d) has its OWN ceiling = the NEXT rank's bar + BAL.stp.bar[k].m (a small margin); at the top
   rank BAL.stp.bar[k].top. Every other stat keeps the shared rank list BAL.stp.ceil. */
function spBar(k){const T=BAL.stp.bar;return T&&k&&T[k]||null}
/* PACE-SPEED (sếp FINAL 26/11 ~23:24Z via MAIN 164): Sắc / Tài / Tâm cơ = her own qualities, no rank link and no hard ceiling: they take the same slowdown
   with their OWN curve BAL.stp.abs[k] {pow, min} against 100 (every rise × max(min, 1 − (now/100)^pow), band cap per change); nothing is ever taken away. */
function spAbs(k){const A=BAL.stp.abs;return A&&k&&A[k]||null}
function spCeil(rk,k){rk=Math.max(0,rk|0);if(spAbs(k))return 100;const b=spBar(k);if(b&&typeof RANKS==="object"){const n=Math.min(RANKS.length-1,rk+1);return rk>=RANKS.length-1?b.top:Math.min(b.top,RANKS[n][b.f]+b.m)}
 const C=BAL.stp.ceil,c=C[Math.min(C.length-1,rk)];return spSoft(k)?Math.max(c,BAL.stp.floor&&BAL.stp.floor[k]||0):c}
/* ONE SOFT CEILING for the six palace stats (owner OD 26/11 ~23:55Z, confirmed «Ok làm chỉ số như khuyến nghị»; CANON OVERWRITE of the hard stop):
   near / above its ceiling a stat still rises, only at the slow share dm.min (≈ 15 %), never a hard stop below 100. Ceilings: Sủng · Danh = the NEXT
   rank's bar + BAL.stp.bar[k].m; Đức (no rank bar) = the rank ceiling BAL.stp.ceil but never below the hiền đức floor BAL.stp.floor.duc 80;
   Sắc · Tài · Tâm cơ = 100. Same rule for every NPC (law 1). BAL.stp.soft lists the six. */
function spSoft(k){const L=BAL.stp.soft;return !!(L&&k&&L.indexOf(k)>=0)}
/* the hard stop of a rise = the rank ceiling, but never below BAL.stp.floor[k] (the highest stat gate the game asks at any rank, BIG review 1:
   above the rank ceiling a rise still counts at the slow share dm.min, so every gate stays reachable at every rank; law 16) */
/* a bar-tied stat (BAL.stp.bar) stops at its ceiling + bar[k].x (above the ceiling only the slow share dm.min counts; owner (A): no overshoot far above it) */
function spTop(k,rk){if(spAbs(k)||spSoft(k))return 100;const b=spBar(k);if(b)return Math.min(b.top,spCeil(rk,k)+(b.x||0));const f=BAL.stp.floor;return Math.max(spCeil(rk,k),f&&f[k]||0)}
const SP_SIGN=Object.fromEntries(["th","hh","rel"].map(k=>[k,true]));/* thiện cảm runs −100..100: dislike growing (below 0) is paced the same way as liking; a fall back toward 0 is not */
function spG(k,h,now,n,rk,ck,peek){const B=typeof BAL==="object"&&BAL.stp;if(!B||!B.on||SP_OFF||!n||!SP_K[k])return n;
 if(n<0){if(!SP_SIGN[k])return n;const c=+now||0,z=Math.min(-n,Math.max(0,c)),rest=-n-z;return -(z+(rest>0?spG(k,h,Math.max(0,-Math.min(0,c)),rest,rk,(ck||k)+"-",peek):0))}
 const ab0=spAbs(k);if(ab0&&ab0.k)n*=ab0.k;/* abs[k].k = the share of a raw rise that counts (Tâm cơ: card options feed it ~2–3 times a month, robot tally 27/11) */
 const bd=B.band[k];if(bd&&n>bd[1])n=Math.min(bd[2],bd[1]+(n-bd[1])*B.over);
 const ce=spCeil(rk,k),top=spTop(k,rk),c0=Math.max(0,+now||0);if(c0>=top)return 0;
 const ab=spAbs(k),pw=ab?ab.pow:B.dm.pow,mn=ab?ab.min:B.dm.min;let g=n*Math.max(mn,1-Math.pow(c0/ce,pw));
 const cc=h&&typeof h==="object"?(h.spc||(peek?null:(h.spc={}))):null,key=ck||k;/* a peek (preview) creates nothing */
 if(cc){g+=+cc[key]||0;const gi=Math.round(g);if(!peek)cc[key]=Math.round((g-gi)*1000)/1000;g=gi}else g=Math.round(g);
 return Math.max(0,Math.min(g,Math.ceil(top-c0)))}
/* a raw write of one stat of a person (x.sung = …, v.rel += …) that RISES goes through the same rule; returns the new value (clamped as statSet) */
function spAdd(p,k,n,tgt){if(!p)return 0;if(!n||(n<0&&!SP_SIGN[k])){p[k]=(p[k]||0)+(n||0);return typeof statSet==="function"&&k!=="rel"&&k!=="oan"?statSet(p,k,p[k]):cl(p[k],k==="rel"?-100:0,100)}
 const now=p[k]||0,rk=(k==="rel"||k==="oan")?spRk(tgt||S):spRk(p);
 p[k]=(p[k]||0)+spG(k,p,now,n,rk,(k==="rel"||k==="oan")?k+":"+((tgt||S).id||"me"):k);
 if(k==="rel")p[k]=cl(p[k],-100,100);else if(k==="oan")p[k]=cl(p[k],0,100);else if(typeof statSet==="function")statSet(p,k,p[k]);return p[k]}
/* what a rise of n would REALLY add now (no carry change) — every preview that prints a rise reads this, so the button and the result chip
   say the same number (law 4): her own stats (k = sung / danh / duc / th / hh), or a person's thiện cảm / oán toward her (who = that person) */
/* D-FACE-PACE-5 (laws 1 + 3 + 4 + 11): THE title / gear share in every face. apply / ap run jdh addGains FIRST (gear gSung / gDanh / gBac /
   gTren / gTrung + the held reputation titles: a share more / less of a gain, a «tiếng xấu» danhLoss makes a Danh loss heavier), then the
   pace. spTi(p,k,n) = that same addGains (jdh dhTi) at the rounding end SP_TM (0 low, 1 high; null = low), no random draw. A share that
   rounds by chance is a RANGE: a printer runs its whole number twice (spRg: SP_TM 0 then 1) and prints «a đến b» (j9 rgSay) when the two
   ends differ; spHas(p,k) says whether p holds any share for k at all (no share → one pass, the text exactly as before). */
var SP_TM=null;
function spTi(p,k,n){if(!n||!p||typeof dhTi!=="function")return n;return dhTi(p,k,n,SP_TM?1:0)}
function spAt(m,f){const o=SP_TM;SP_TM=m;try{return f()}finally{SP_TM=o}}
function spRg(f){const a=spAt(0,f),b=spAt(1,f);return a<=b?[a,b]:[b,a]}
function spHas(p,k){try{if(!p||typeof p!=="object"||typeof dhTiR!=="function")return false;if(k==="hh"&&p===S&&spHhHau())return true;const a=dhTiR(p,k,1000),b=dhTiR(p,k,-1000);return a[0]!==1000||a[1]!==1000||b[0]!==-1000||b[1]!==-1000}catch(e){return false}}
/* the share of p's liking for y: affAdd(x, y = the wearer) — x a consort or her (jdh hauX) */
function spHhHau(){try{if(typeof hhLive!=="function"||!hhLive(S)||typeof queenP!=="function")return false;const q=queenP();return !!q&&q!==S&&spHauHas(q,S)}catch(e){return false}}/* RV-D-47 1: hhSee runs affPreview(queen, her) = her «hau» share */
function spHauHas(x,y){try{return typeof dhHauTi==="function"&&!!x&&!!y&&dhHauTi(x,y,1000,0)!==1000}catch(e){return false}}
/* a number printed with the share range: pr = the printer of one number (balSg / affTxt); f() = the whole number at the current SP_TM */
function spShift(pr,d,a,b){return a===b?pr(d):rgSay(Math.min(d,d+b-a),Math.max(d,d+b-a))}/* RV-D-47 2: d landed at the low end a in a sandbox; b = the high end */
function spSay(f,on,pr){if(!on)return pr(f());const [a,b]=spRg(f);return a===b?pr(a):rgSay(a,b)}
/* spSee printed by pr (balSg / affTxt): a range when the share rounds by chance — rel: who's liking for her (her gHau gear / «hau» titles), danh / th / hh: hers */
function spSeeSay(pr,k,n,who,own,noFold){const on=k==="rel"?!!who&&typeof who==="object"&&who!==S&&spHauHas(who,S):(k==="danh"||k==="th"||k==="hh")&&spHas(S,k);return spSay(()=>spSee(k,n,who,own,noFold),on,pr)}
function spSee(k,n,who,own,noFold){try{if(!n)return n;if(k==="danh"||k==="th"||k==="hh")n=spTi(S,k,n);if(!n)return n;if(k==="hh")return hhSee(n);if(k==="rel"||k==="oan")return spSeeRel(k,[n],who,own,noFold);if(k==="th"&&typeof cmMul==="function"){n=cmMul("th",n);if(!n)return n}/* EV-FACE-RESCAN-2: apply's mood step (jcmood) first */if(typeof BAL!=="object"||!BAL.stp||!BAL.stp.on)return n;
  return spG(k,S,S[k],n,spRk(S),k,1)}catch(e){return n}}
/* D-FACE-PACE-2 (laws 1 + 3 + 4): THE relation peek. What oanAdd (k "oan") / affAdd (k "rel") of who toward her lands now, the live chain in the
   live order on read-only copies: opUp / opDn (incident fold + day cap) → a man / servant (relMS): msOanAdd / msAffAdd, no stat-pace, as live →
   else spG with the holder's carry, then the clamp. L = the causes in a row (each one oanAdd / affAdd call, already × nết): the day book, the carry
   and the value move from one cause to the next as they would. Returns the total that lands (a fall: negative). */
function spSeeRel(k,L,who,own,noFold){const x=who&&who!==S&&typeof who==="object"?who:null,O=k==="oan",sg=O?1:-1,P=BAL.oanPace||{};
 let M=L.map(n=>+n||0);if(x&&!O&&typeof dhHauTi==="function")M=M.map(n=>n>0?dhHauTi(x,S,n,SP_TM?1:0):n)/* D-FACE-PACE-5: her gHau gear + «hau» titles (jdh hauX) */;if(x&&!noFold&&typeof opSeeEach==="function"&&typeof opOn==="function"&&opOn())M=opSeeEach(x,S,M.map(n=>n*sg),O?"opz":"opa",O?P:P.ghet,O&&own?1:0).map(n=>n*sg);
 const on=typeof BAL==="object"&&BAL.stp&&BAL.stp.on;let t=0;
 if(!x){for(const n of M)if(n)t+=on?spG(k,null,0,n,spRk(S),k+":me",1):n;return t}
 const ms=typeof relMS==="function"&&relMS(x),ck=k+":me",h={spc:Object.assign({},x.spc||{})},R=BAL.linkRange[O?"ro":"rl"];
 let v=ms?(O?(+x.oan||0):aff(x,S)):(+x[k]||0);
 for(const n of M){if(!n)continue;let w;if(ms)w=O?cl(Math.round(v+n),0,100):cl(v+n,-100,100);
  else{const g=on?spG(k,h,v,n,spRk(S),ck,0):n;w=O?cl(Math.round(v+g),R[0],R[1]):cl(v+g,R[0],R[1])}t+=w-v;v=w}
 return t}
/* D-FACE-PACE (law 3): a paced gain piece of a face. spPart: «<pre><lab> +N» with the REAL paced N, or "" when it lands 0 (a 0 piece is no gain);
   spGainOr: the same, but when it lands 0 it names the cap (VANPHONG «đã tới mức, không thêm») — for a face whose only gain it is */
function spPart(lab,k,n,who,pre){const f=()=>{let v=n;try{v=spSee(k,n,who)}catch(e){}return Math.round(+v||0)};
 const on=k==="rel"?!!who&&who!==S&&spHauHas(who,S):spHas(S,k),[a,b]=on?spRg(f):[f(),0];if(on&&a!==b)return `${pre||""}${lab} ${rgSay(a,b)}`;return a?`${pre||""}${lab} ${balSg(a)}`:""}
function spGainOr(lab,k,n,who,pre){return spPart(lab,k,n,who,pre)||`${lab} đã tới mức, không thêm`}
/* D-FACE-PACE-3 (laws 3 + 4 + 11): HER stat piece typed inside a face string («Danh ${…}») — the number apply() really lands, as j1 fmt prints an fx:
   Sủng through sgStat (sgReal: the Sủng pace, and what landed after the tap), a paced rise through spSee, a fall of an unsigned stat whole; 0 → «không đổi» */
/* the range of a stat = the ONE bounds table BAL.tbl.STATBD (jbal; j65 trueText and jlogsync read it too) */
function spLim(k){return typeof STATBD==="object"&&STATBD&&STATBD[k]||null}
function spPiece(lab,k,n){let v=+n||0;const c=S&&+S[k]||0,L=spLim(k),cap=w=>L?Math.max(L[0]-c,Math.min(L[1]-c,w)):w/* apply clamps her stat to its range, BAL.tbl.STATBD (EV-POP-CLAMP): Sủng 8 − 10 lands −8 */;
 /* D-FACE-PACE-5: the number at the current share end (spTi inside sgSee / spSee; a Danh fall: spTi here), printed as a range when the ends differ */
 const f=k==="sung"?()=>{let w=v;try{w=sgReal(v)}catch(e){}return Math.round(cap(+w||0))}:()=>{let u=v;try{if(SP_K[k]&&(v>0||SP_SIGN[k]))u=spSee(k,v);else u=spTi(S,k,v)}catch(e){}return Math.round(cap(+u||0))};
 const [a,b]=spHas(S,k)?spRg(f):[f(),null];if(b!=null&&a!==b)return `${lab}${k==="sung"?SG_NB:" "}${rgSay(a,b)}`;
 if(k==="sung"){const w=a;if(!w)return `${lab} không đổi`;const t=statTxt("sung",w,lab);return w!==v?t.replace(/ (?=[+\-−]?\d+$)/,SG_NB):t}
 return `${lab} ${affTxt(a)}`}
/* D-FACE-PACE-3-R2 (laws 1 + 3): a stat piece of ANOTHER person p in a face — p's own rule, never her pace. ap(p,…) on someone else runs p's own
   spG (peeked here, no carry written); the stat stays in its range (spLim) as every NPC write lands (ap, fall() cl(…,0,100), Math.max(0,…)):
   Danh 3 − 10 lands −3. p === her → spPiece; p unknown (no card target) → the raw amount, as before */
/* D-FACE-PACE-5: raw = the tap writes p[k] itself (Math.max(0,…)), not through ap → no title / gear share (jdh addGains sits on ap only) */
function spPieceOf(p,lab,k,n,raw){if(p&&typeof S==="object"&&p===S&&!raw)return spPiece(lab,k,n);const v0=+n||0;if(!p||typeof p!=="object")return `${lab} ${balSg(v0)}`;
 const f=()=>{let v=raw?v0:spTi(p,k,v0);try{if(SP_K[k]&&typeof spG==="function")v=spG(k,p,p[k],v,spRk(p),k,1)}catch(e){}const L=spLim(k);if(L){const c=+p[k]||0;v=Math.max(L[0]-c,Math.min(L[1]-c,v))}return Math.round(+v||0)};
 const [a,b]=!raw&&spHas(p,k)?spRg(f):[f(),null];return `${lab} ${b!=null&&a!==b?rgSay(a,b):affTxt(a)}`}
/* D-FACE-PACE-3-R2 (law 3 after the tap): a RESULT line names what really landed — her stat k read before and after fn (the tap's apply) */
function spGot(k,fn,p){const viaAp=p!==undefined&&p!==null&&typeof ap==="function";if(!viaAp)p=typeof S==="object"?S:null;const v=q=>p&&typeof p==="object"?(q==="maid"?+(p.maid&&p.maid.loyal)||0:+p[q]||0):0;/* R2 (RV-D-48 note): the maid key lands on p.maid.loyal (apply / ap) */if(k&&typeof k==="object"){const b={};for(const q in k)b[q]=v(q);if(viaAp)ap(p,k);else apply(k);const r={};for(const q in k)r[q]=Math.round(v(q)-b[q]);return r}const b=v(k);fn();return Math.round(v(k)-b)}/* D-RESULT-MEASURE: spGot(k,fn[,p]) = p's landed change of k across fn (p = her by default); spGot({k:n,…}[,null,p]) = apply / ap that object, each key's landed change */
var SP_FXGOT=null;/* D-RESULT-MEASURE-2: {fx, got} = the option fx a runner (j3 chooseM, jptime, jsummon) applied right before go(), and its landed change; a go() whose line names that fx reads spFxGot(fx) */
function spFxGot(fx,k){return SP_FXGOT&&SP_FXGOT.fx===fx&&SP_FXGOT.got?SP_FXGOT.got[k]:null}
function spGotSay(g,p,plain){const t=Object.keys(g||{}).filter(k=>NAMES[k]&&g[k]).map(k=>plain?`${NAMES[k]} ${affTxt(g[k])}`:`<span class="${kGood(k,g[k])?"g":"r"}">${NAMES[k]} ${affTxt(g[k])}</span>`).join(" · ")||(Object.keys(g||{}).filter(k=>NAMES[k]).slice(0,1).map(k=>`${NAMES[k]} không đổi`)[0]||"");return p&&p!==S?lwOther(t):t}/* D-RESULT-MEASURE: the result text of a spGot object (landed changes, the fx order), coloured as fmt unless plain; another person's pieces carry the LW mark */
/* PVQUY-POST-2 (law 4; MAIN 189 ruling: a display job must not change results): the dry run of LIVE's apply({hh:n}) — apply paces the rise
   (spG, her own carry), then S.hh's setter (j24 hhSet) hands that paced number to affAdd(Empress, her), which runs its own chain (traits,
   titles, feelings, mood, pace). No live Empress bond (no accessor) → apply's pace alone is the change. Writes nothing. */
function hhPace(n){const B=typeof BAL==="object"&&BAL.stp;return B&&B.on?spG("hh",S,S.hh,n,spRk(S),"hh",1):n}/* apply's own hh step, peeked */
function hhSee(n){if(!n)return n;if(typeof cmMul==="function"){n=cmMul("hh",n);if(!n)return 0}/* EV-FACE-RESCAN-2: apply's mood step (jcmood) runs before the pace */const p=hhPace(n);if(!p)return 0;
 if(typeof hhLive==="function"&&hhLive(S)&&typeof affPreview==="function"){const q=queenP();if(q&&q!==S)return affPreview(q,S,Math.round(p))}return p}
/* a regard / grudge ROW of a map (h.rl[id] thiện cảm, h.ro[id] oán — e.g. her row for the co-op friend, keyed by pid) goes through the same rule:
   rk = rank of the one the row is about (affAdd / oanAdd: the one liked). Returns the new value (clamped as BAL.linkRange). BIG review 3. */
function spRow(h,map,id,n,rk){if(!h||!n)return h&&h[map]?h[map][id]||0:0;const M=h[map]=h[map]||{},k=map==="ro"?"oan":"rel",now=M[id]||0,
 R=(typeof BAL==="object"&&BAL.linkRange&&BAL.linkRange[map])||(k==="oan"?[0,100]:[-100,100]);
 M[id]=cl(now+spG(k,h,now,n,rk|0,k+":"+id),R[0],R[1]);return M[id]}
/* START VALUES are not rises (balance-core: «LIVE start = base + origin o»): while a life is made (start: j2 apply(origin o), the first NPCs …)
   the rule is off, so a new life starts exactly as on LIVE; every rise after that is paced */
var SP_OFF=0;
(function(){if(typeof start!=="function")return;const s0=start;start=function(){SP_OFF++;try{return s0.apply(this,arguments)}finally{SP_OFF--}}})();
/* FADE BY ITSELF (owner OD 26/11 ~23:47Z rec, kept ~23:55Z; numbers BAL.fade; law 1 her and every NPC; co-op: NPCs on the host only, worldOn):
   at each month end — Sủng: a month without Hoàng thượng (no night in p.nightLog this month, nor p.empSeenW) → −first, −step more each further month,
   at most −max a month (p.ngM = months in a row); seen → p.ngM 0, no fade. Never demotes by itself (a stat only). Sắc: each new year, from age BAL.fade.sac.from,
   −per. Her own fade = one Sổ ghi line with the exact old → new (the result card's kitWhy reads it, j63 kaWhyStat «<stat> N →»). */
function spFadeSeen(p,w0){return (p.nightLog||[]).some(w=>w>=w0)||(p.empSeenW!=null&&p.empSeenW>=w0)}
function spFadeMonth(w0,y0){const F=BAL.fade;if(!F||!S||S.dead)return;const host=typeof worldOn!=="function"||worldOn();const L=[];
 for(const p of consorts()){if(!p||p.alive===false||(p!==S&&!host))continue;const me=p===S;
  if(F.sung&&!p.out&&!((me?S.rank:rkOf(p))>=7)){if(spFadeSeen(p,w0))p.ngM=0;else{p.ngM=(p.ngM||0)+1;const d=Math.min(F.sung.max,F.sung.first+(p.ngM-1)*F.sung.step),a=+p.sung||0,b=Math.max(0,a-d);
    if(b!==a){p.sung=b;if(typeof statSet==="function")statSet(p,"sung",b);if(me)L.push(`Lâu không được gặp Hoàng thượng (${p.ngM} tháng): Sủng ${a} → ${b}.`)}}}
  if(F.sac&&S.year!==y0&&(+p.age||0)>=F.sac.from){const a=+p.sac||0,b=Math.max(0,a-F.sac.per);if(b!==a){p.sac=b;if(typeof statSet==="function")statSet(p,"sac",b);if(me)L.push(`Tuổi ${p.age}, nhan sắc phai dần: Sắc ${a} → ${b}.`)}}}
 for(const t of L)log(t)}
(function(){if(typeof monthTick!=="function")return;const m0=monthTick;monthTick=function(){const w0=S.turn*3,y0=S.year;const r=m0.apply(this,arguments);try{spFadeMonth(w0,y0)}catch(e){console.error(e)}return r}})();
/* the player-facing rule in ONE line (owner OD 26/11 ~23:55Z (5), wording verbatim): it joins the kit glossary meaning of the six stats (j79 kitGlossText →
   every kitGloss word, stat row, header help), consort road only (kitRoad() ""); data only, no new UI part. */
const SP_RULE_LINE="Chỉ số nào cũng càng cao càng khó lên; Danh, Đức, Sủng chậm hẳn khi vượt mức phẩm kế; Sủng phai khi lâu không gặp Hoàng thượng, Sắc phai theo tuổi.";
(function(){if(typeof kitGlossText!=="function")return;const g0=kitGlossText,K=["Sủng","Danh","Đức","Sắc","Tài","Tâm cơ"];
 kitGlossText=function(term){const t=g0.apply(this,arguments);try{if(K.indexOf(term)>=0&&!(typeof kitRoad==="function"&&kitRoad())&&t&&t.indexOf(SP_RULE_LINE)<0)return t+" "+SP_RULE_LINE}catch(e){}return t}})();
