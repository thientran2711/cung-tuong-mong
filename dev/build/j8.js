/* ================= ONE GROUP, ONE RULEBOOK =================
   The player (S) and every rival are consorts under the same formulas. Every act is one function act(actor, target). */
function key(p){return p===S?"me":p.id}
function byKey(k){return k==="me"?S:k==="emp"||k==="th"||k==null?null:RV(k)}
/* the Thái hậu's household (S.thO, jstaff: allServ / ownerOf include her servants) has no .name: she is "Thái hậu" (review ag-later #2: "người hầu cung undefined" in TIN BÁO) */
function NM(p){return p===S?"ngươi":p&&p.name==null&&S&&p===S.thO?"Thái hậu":p.name}
function NMc(p){return p===S?"Ngươi":p&&p.name==null&&S&&p===S.thO?"Thái hậu":p.name}
function rkOf(p){return p===S?S.rank:(p.queen?7:p.rank)}
/* RANK RESPECT (owner OD 26/11 ~04:40Z: "làm gì có cái chuyện người phi nào mà dám cười nhạo hoàng hậu"): open mockery / humiliation / taunts
   (BAL.news.mock kinds) only go DOWN or level: a lower rank never openly mocks a higher one — her, the NPCs, the co-op friend alike (law 1).
   Anyone without a consort rank (Thái hậu, Hoàng thượng, servants, strings) is not limited here. */
function mockOK(a,t){try{if(!a||!t||a===t)return true;const r=x=>x===S?S.rank:(x&&typeof x==="object"&&(x.queen||typeof x.rank==="number")?(x.queen?7:x.rank):null);const ra=r(a),rt=r(t);if(ra==null||rt==null)return true;return ra>=rt}catch(e){return true}}
/* RANKLESS (B-COOP-THING-8, REVIEW 3 family, laws 6b + 11): a person with no consort rank (servant, maid, court official, Thái y…) is named by her
   real post word (kitTitle: the ONE non-consort tag rule, KIT 48.2) — never RANKS[undefined] (that threw inside every person card's «Đã biết»). */
/* RANK-READ (B-COOP-THING-8 r5, Foreman B law 11 after B-RV-11 REVIEW 9): the ONE rank-row lookup and the ONE plain rank word.
   rkRow(r) = RANKS[r] for a real index, else null (never RANKS[undefined] / RANKS[NaN]); rkWordP(p) = «Hoàng hậu» / the rank word / for a person
   with no consort rank her post word (kitTitle, KIT 48.2) — every reader that names a person's rank or reads a rank row goes through these. */
function rkRow(r){return typeof r==="number"&&r>=0&&RANKS[Math.min(7,r|0)]?RANKS[Math.min(7,r|0)]:null}
function rkHas(p){if(!p)return false;const r=rkOf(p);return r>=7||!!rkRow(r)}/* a consort rank (her, a rival, the Empress) */
function rkWordN(r){return r>=7?"Hoàng hậu":(rkRow(r)||{n:""}).n}
let rkNameIn=0;
function rkWordP(p){if(!p)return"";const r=rkOf(p);if(r>=7||rkRow(r))return rkWordN(r);if(rkNameIn)return"";rkNameIn=1;try{return typeof kitTitle==="function"?kitTitle(p)||"":""}catch(e){return""}finally{rkNameIn=0}}
function rkName(p){const r=rkOf(p);if(!(r>=7||rkRow(r)))return rkWordP(p);const n=rkWordN(r);return typeof kitHieuJoin==="function"?kitHieuJoin(n,p):n}
function maidMk(p){const mn=nmNew("maid");/* a new maid's NAME only (name generation, not an NPC act) */return p===S?newMaid(mn,45):{name:mn,loyal:50}}
function consorts(){const L=[S].concat(liveRivals(true));for(const p of L){if(!p.maid)p.maid=maidMk(p);if(!p.staff)p.staff=[]}return L}
function others(p){return consorts().filter(x=>x!==p)}
function kidsOf(p){return (p.kids||[]).filter(k=>k.alive)}
function sonsOf(p){return kidsOf(p).filter(k=>k.sex==="m")}
/* fix-kframe-heir (LAW 11, act-missing-scan): an act whose child / pet is no longer there (grown, gone, taken since it was offered) does nothing and costs nothing */
function actNone(a){return a===S?"Người ngươi nhắm tới nay không còn ở đó, việc đành gác lại. ":""}
function queenP(){return S.rank>=7?S:(qOn()?rivals[0]:null)}
function malOf(p){return p===S?Math.max(0,70-S.duc):p.malice}
function wk(){return S.turn*3+S.tuan}
function ap(p,o){if(p===S)return apply(o);for(const k in o){const v=o[k];if(!v)continue;if(k==="maid"){p.maid.loyal=cl(p.maid.loyal+v,0,100);continue}const w=typeof spG==="function"&&SP_K[k]?spG(k,p,p[k],v,spRk(p)):v;/* stat-pace (jstatpace) */p[k]=(p[k]||0)+w}
 for(const k of BAL.personRange.core){const al=k==="th"||k==="hh"||k==="bac";if(p[k]!=null||al)p[k]=prCl(k,al?p[k]||0:p[k])}if(p.suc!=null)p.suc=Math.min(p.suc,sucCap(p))/* ONE CORE: BAL.personRange (jbalpr.js) */}
function dieIf(p,why){if(p!==S&&p.alive&&p.suc<=0){p.alive=false;dieMk(p,why||"other");if(p.queen)p.queen=false;return `<span class="r">${p.name} ${why}.</span> `}return""}
/* a rival's full stat block: the same fields the player's formulas read */
/* the BAL.start.o row of a new NPC consort's origin (jagent agOrg); none (co-op guest, no agent, servant) → null = the old common start */
function npcOrigRow(v){try{if(typeof agOrg!=="function"||(typeof agGuest==="function"&&agGuest()))return null;const k=agOrg(v);return (k&&BAL.start.o[k])||null}catch(e){return null}}
function rstats(v,rank){rank=rank==null?(v.queen?7:v.rank):rank;
 const d=(k,x)=>{if(v[k]==null)v[k]=x};
 /* review/f-origin (owner OD:L1485 «NPCs created by the same table», law 1 two-way): a NEW consort (no Sắc yet) takes her origin's row of
    BAL.start.o (origin = jagent agOrg: her road / house); her personality (malice) and rank still move Tâm cơ / Đức / Danh / Bạc as before,
    the origin adds its own offset from the old common start BAL.start.npc.base. An old save's NPC (Sắc set) never passes here. */
 const O=v.sac==null?npcOrigRow(v):null,NB=BAL.start.npc.base,ND=BAL.start.npc.def;/* ND = the common NPC start (review/f-origin-fb, law 4) */
 d("age",BAL.ageMin+origRoll(ND.age));const LF=(O&&BAL.start.npc.lift[agOrg(v)])||{};/* the player-only origin bonus an NPC never had (F ruling B) */
 const ml=v.malice||ND.mal0;d("sac",origRoll((O||ND).sac));d("tai",origRoll((O||ND).tai)-(LF.tai||0));d("tamco",Math.round(ml/ND.mDiv)+(O?origRoll(O.tamco)-NB.tamco-(LF.tamco||0):origRoll(ND.tamco)));d("duc",Math.max(ND.ducMin,ND.ducTop-Math.round(ml/ND.ducDiv))+origRoll(ND.duc)+(O?O.duc-NB.duc-(LF.duc||0):0));
 if(typeof tmInstall==="function")tmInstall(v);/* 2f2: Tai mắt = her real placed spies, none at birth */d("danh",ND.danh+rank*ND.danhRk+(O?O.danh-NB.danh:0));d("bac",ND.bac+rank*ND.bacRk+(O?origRoll(O.bac)-NB.bac:0));d("suc",(O||ND).suc);d("arts",{cam:R(3),ky:R(2),thi:R(3),hoa:R(2),vu:R(3),y:R(2)});d("artp",{cam:0,ky:0,thi:0,hoa:0,vu:0,y:0});
 if(v.maid==null)v.maid={name:nmNew("maid"),loyal:origRoll(ND.loyal)};/* robot10 nc-fix: lazy — d() takes its value eagerly, so every load (normAll) took and registered a fresh maid name for each consort that already had one */d("preg",0);d("hidden",false);d("fake",0);d("anthai",0);d("doctor",0);d("confined",0);d("shield",0);d("tablet",0);d("block",0);
 d("lastPromo",0);d("inv",[]);d("evm",{});d("rl",{});d("ro",{});d("oan",0);d("an",0);d("nightLog",[]);d("th",origRoll(ND.th)+(O?O.th:0));d("hh",origRoll(ND.hh)+(O?O.hh:0));d("schemes",0);d("hieu","");d("dress",null);d("asthma",R(7)===0);d("pray",0);d("fert",0);d("thu",0);
 if(O&&typeof sucCap==="function")v.suc=Math.min(v.suc,sucCap(v));/* F-RV4: a new consort never starts above her own Sức cap (jkh; Sức 100 rows dtq/bd/pf), the same clamp ap() and every load apply */
 return v}
/* F-ORIGIN-NULL (whole family, dev/test/f-origin-null-scan.js): the fields a save can lack that the resume reads unguarded (deser itself: homePeople,
   allKids; then render / buổi) — start()'s own defaults. Called by deser right after S is set, before anything reads her. The ones that make a person
   (court, close maid, Emperor) are built only when missing, so a whole save draws nothing new. */
/* F-SAVE-SHAPE: the JSON shape every top-level S key has in a REAL save (n number · s string · b boolean · a array · o object · O object never empty: a person / record
   start() or its module builds with fields). RV22: O is ONLY the person / record a reader opens without a guard (close maid, Emperor, court, story step,
   knw, rt, tp — each built whole, {} crashed LIVE); every other object may be {} in a real save (kc home: menW, rkSeen) and an empty object is never refused. Generated from real saves of every origin by dev/test/f-save-shape-sample.js (GEN=1); the same script with CHECK=1
   fails if a real save ever shows a shape this table refuses. A key not listed is not checked. Not a number table (law 4 n/a). */
const SAVE_SHAPE={n:"__feelMig,__mkAt,age,alInit,ally,an,anthai,bac,bac0,bcTen,block,bqN,buoi,callW,caseEv,confined,crsV,ctxSeed,danh,dhV,dilW,doctor,dthClk,dthNi,dthQk,duc,evdV,exV,face,fake,fcKeep,fert,figVStamp,fpf,ghen,goalCard,hrecQ,j95seed,khScar,khTmp,kmet,kseq,kwm,lad6,lastPromo,logSeq,lxInit,maidSeq,master,menG2,menPS,menPW,month,moreRivals,nfC,nfF,nfFin,nfP,nfVd,nights,nmV,pal,palCer,pgAnn,pgHW,prFix1,pray,preg,pregUnk,ps,rank,rcT,rcpSeed,relMSv,relot,resHead,sac,schemes,seatV,shM,shield,suc,sung,tablet,tai,tamco,th,thAge,thcV,tho,thoM,thoO,thu,tmMig,truthV,tuan,turn,wdK0,year",s:"__resName,colLid,diff,fc,fid,fk,foe,foeDad,hieu,kcPick,lastWk,lcfPn,mlike,name,nmGen,nrl,pid,place,resHall,rkGid,thF,thTrait,tl2m",b:"__resTam,asthma,avenged,dead,hidden,recorded,thDead",a:"away,dhSn,dis,dlog,emoH,ewOld,fidUsed,fseen,grH,grT,hrec,inv,invQ,invW,kRids,kids,logs,lost,meMarks,men,menPlans,mk,net,news,nightLog,ordQ,rcpG,scLastTell,shop,staff,tsbTh,usedFaces",o:"__mkL,accrN,adHap,adHapD,aff,ag,agc,agw,artp,arts,cd,chat,cm,cmaid,cyb,dh,disK,dsn,dthGos,e68,ea,emo,emoSeen,emoSnap,empWhy,entN,evc,evd,evm,ewc,ex,ffav,ge,geNs,gmeet,hg,hooks,il,intel,j70,j71,j7c,j95,j95b,kf,khSw,kiet,known,ledger,likK,lot,lyF,mckPub,mem,menStat,menW,menWhy,met,minW,mindK,mood,mort,mspy,netX,nfX,nightWhy,nkn,nmReg,notes,npool,npw,nsA,nsM,ocq,opa,opz,pb,persLog,pmL,prSeen,q72,rcpK,rcpL,reign,rep,rk,rkSeen,rl,rlog,ro,roster,scSeen,seen,seenLoc,shSet,shelf,sp13,spc,stat,svtG,tb,tgK,thO,thy,tm96,tonight,trK,trieu,ts,tsbFI,vir,virp,visit,vmem,wd,wdk,where,wkSnap,wwEnd,wwSeen,wwin,wx,wxDay",O:"court,emp,knw,maid,rt,st,tp"};
/* a value whose shape differs from what start() / its module makes ([] {} "" "7" where a person, list or number belongs) is treated as MISSING (set undefined, the key keeps
   its place) — then the one missing path below / normAll / each module's own lazy start refills it with start()'s own default; a whole, well-shaped save is never touched */
function saveShapeFix(){const T={n:v=>typeof v==="number",s:v=>typeof v==="string",b:v=>typeof v==="boolean",a:v=>Array.isArray(v),o:v=>typeof v==="object"&&!Array.isArray(v),O:v=>typeof v==="object"&&!Array.isArray(v)&&Object.keys(v).length>0};
 for(const c in SAVE_SHAPE)for(const k of SAVE_SHAPE[c].split(",")){const v=S[k];if(v!=null&&!T[c](v))S[k]=undefined}}
function saveFill(){saveShapeFix();if(S.name==null)S.name="";if(S.kids==null)S.kids=[];if(S.turn==null)S.turn=0;if(S.st==null)S.st={step:0,done:0,tag:""};if(S.logs==null)S.logs=[]/* RV22: log() unshifts into it (rtCards / every log line) */;
 if(S.court==null)S.court=courtNew();if(S.maid==null&&!(typeof noHomeMaid==="function"&&noHomeMaid()))S.maid=maidStart()/* RV22: a thôn nữ at home has NO maid by canon (jroad8 noHomeMaid) — never draw one for her */;if(S.emp==null)S.emp=mkEmp()}
function normAll(){const d=(k,x)=>{if(S[k]==null)S[k]=x};
 d("inv",[]);d("evm",{});d("rl",{});d("ro",{});d("chat",{});d("an",0);d("nightLog",[]);d("hieu","");d("block",0);d("dress",null);d("asthma",false);d("shop",[]);d("seen",{});d("ghen",0);
 itClean();rivals.forEach(v=>rstats(v));if(!S.shop.length)restock();if(typeof staffInit==="function")staffInit();if(typeof ageInit==="function")ageInit();if(!S.where)placeWhere();if(typeof tmInstall==="function")tmInstall(S)}
/* relations (symmetric), evidence (who holds proof against whom) */
function evG(h,t){if(!h||!t)return 0;return h===S?(t.ev||0):((h.evm||{})[key(t)]||0)}
/* TRUE EVIDENCE (owner 15/11, jtruth.js): a gain is capped by the real wrongs the target did (deedCap); returns the change actually made */
function evA(h,t,n){if(!h||!t||h===t)return 0;const g=evG(h,t);let d=n;if(n>0){const cap=typeof deedCap==="function"?deedCap(t):1e9;d=Math.max(0,Math.min(n,cap-g))}else d=Math.max(n,-g);
 if(h===/*evok: evA itself*/S)t.ev=Math.max(0,(t.ev||0)+d);else{h.evm=h.evm||{};const k=key(t);h.evm[k]=Math.max(0,(h.evm[k]||0)+d)}if(n>0&&d<n&&typeof evMiss==="function")evMiss(h,t,n-d);return d}
/* the shared formulas */
function od(b){return odA(S,b)}
/* AG-ALL-2 ONE CORE: the base odds of the consort cards an NPC also plays (Emperor talk, Lục rương, Hỏi chuyện cũ, Đưa con thỉnh an, Hầu thuốc), BAL.ag.cx2;
   the player's cards (j2 / j20) and the NPC options (jagacts2) read this one function; odA / od adds the doer's own state on top */
/* Xin ân điển: what he grants (law 3, the name says «ân điển» = his grace): Ân sủng (BAL.ag.cx2.favor.ws), or bạc (w) when the asker is short of
   bạc (bac < poor) — the variant most useful to the asker (OD L2897); her card, its face and every NPC read this one function (law 1, law 4) */
function favorW(p){const X=BAL.ag.cx2.favor;return {...(((p&&p.bac)||0)<X.poor?X.w:X.ws)}}
function cx2O(p,k){const X=BAL.ag.cx2[k],M=S.emp?mm():0;const A=p.arts||{};
 if(k==="flat"||k==="favor")return X.o+(p.sung||0)/X.sd+M;
 if(k==="true")return X.o+(p.duc||0)/X.dd+M+(has("nhantu")?X.nt:0);
 if(k==="show"){let w=0;if(p===S)w=bestArt().w;else for(const a in A)w=Math.max(w,artW2(p,a));return X.o+w*X.k+M}
 if(k==="court")return X.o+(p.tamco||0)/X.td+(A.thi||0)*X.thi+M;
 if(k==="chest")return X.o+eyes(p)*X.mat;
 if(k==="old")return X.o+(p.tamco||0)/X.td;
 if(k==="kidGreet")return X.o+(p.sung||0)/X.sd+M;
 if(k==="nurse")return X.o+(A.y||0)*X.y;
 if(k==="maidSpy")return X.o+((p.maid&&p.maid.loyal)||0)/X.ld;
 return X.o||100}
/* AG-ALL-2: the Emperor's (and Thái hậu's) bestowal = his choice from his regard of that person (jagacts2 overrides while the loop is on) */
function empGive(p,pct,why){return roll(pct)}
/* a yes / no that is the person's own inclination: w is computed by the caller from HER stats (loyalty, traits, regard); a straight weighted draw,
   no jmind slip / temperature (they would bend a rare act's rate) */
function ag2Ch(p,w){return roll(Math.max(0,Math.min(BAL.odds.hi,w)))}/* OD 17/11 ~17:00Z / ~17:35Z: an inclination is never sure (cap BAL.odds.hi, as agCap) */
function thGive(p,pct,why){return roll(pct)}
function effSac(p){return cl(p.sac+wearBonus(p).sac,0,130)}
/* the raw conception chance; every number is BAL.conceive (jbal.js, law 4 one core; conc-up 29/11) */
function conceiveRaw(p=S){const K=BAL.conceive;return cl(Math.round(lotB(p,"Con cái")+K.base+p.sung/K.sungD+effSac(p)/K.sacD+(p.pray?K.pray:0)+(p.fert?K.fert:0)-(p.age>K.age?(p.age-K.age)*K.ageK:0)),K.lo,K.hi)}
function conceiveCh(p=S){return conceiveRaw(p)}
function nightCh(p=S){if(pregShown(p)/* E2-NIGHT-FLOW (OD 30/11 ~13:35Z): only an ANNOUNCED pregnancy (or the belly showing) takes her tablet out of the draw */||p.block||p.confined||p.out||p.thatS)return 0;const m=has("mesac")?BAL.art.flipX:1;
  let c=4+p.sung/BAL.flipSungD+effSac(p)/12*m+artSide(p,"vu")*m+artSide(p,"y")+(p.tablet?20:0)+mm()/2+(rkOf(p)>=7?5:0)+(typeof tqAf==="function"?tqAf(p)/10:0);
  c+=lotB(p,"Sủng")/2+((p.staff||[]).some(s=>s.role==="eunuch"&&srk(s)>=3)?4:0);c*=illNightF(p);if(has("chamchinh"))c*=.6;if(has("datinh"))c*=1.2;if(illOf(S.emp))c*=.6;return cl(Math.round(c/1.4),c>0?1:0,70)}
function oSee(t=S,p){return oddsCl(Math.round(15+eyes(t)*9+t.tamco/4+(t.maid&&t.maid.loyal>=BAL.loy.trust?10:0)+(p?(t.doctor?25:0)+(t.arts.y>=yCareT()?20:0):0)))}
function oSpy(a=S){return odA(a,45+eyes(a)*6+a.tai/10+a.tamco/5-(DG()?6:0))}
function oAlly(a,t){return odA(a,60-malOf(t)/3+(rel(a,t)>0?15:0)+a.danh/10)}
function oFrame(a=S){return odA(a,30+eyes(a)*5+(a.thu||0)*10+a.tamco/5+(DG()?4:0))}
function oPoison(a=S){return odA(a,25+eyes(a)*5+(a.thu||0)*10+a.tamco/5-(DG()?6:0))}
function oKSab(a=S){return odA(a,55+a.tamco/5+eyes(a)*3-(DG()?6:0))}
function oKPoison(a=S){return odA(a,20+eyes(a)*5+a.tamco/5-(DG()?6:0))}
function oKFrame(a=S){return odA(a,25+eyes(a)*5+a.tamco/5+(DG()?4:0))}
/* the sitting Empress is shielded: 3 proofs and a harder hearing, for every accuser alike */
function accNeed(t){return rkOf(t)>=7?BAL.accNeedEv[1]:BAL.accNeedEv[0]}
/* only a consort of Tần rank or above may bring a charge against the Empress */
function accOK(a,t){return evG(a,t)>=accNeed(t)&&(rkOf(t)<7||rkOf(a)>=3)}
function oAccuse(a,t){return odA(a,40-(rkOf(t)>=7?30:0)+evG(a,t)*15+a.danh/10+a.tai/10+(DG()?5:0)+5*(facN(a)-1))}
/* 2f3: the ONE betray core for the consort's confidant maid too (jagknow btRaw "tm": nết ± lòng band ± chữ trọng ± mood) + the briber's Tâm cơ; cap BAL.odds */
function oBribe(a,t){if(typeof btRaw==="function"&&t&&t.maid&&typeof tmOn==="function"&&tmOn()){const B=BAL.ag.bt;return agOdd(odA(a,btRaw(t.maid,t,"tm")+Math.round(((a.tamco||0)-B.tamcoMid)/B.tamcoDiv)))}return odA(a,40+a.tamco/3-t.maid.loyal/3)}
function stealFit(a){const st=a===S?(S.staff||[]):(a.staff||[]);return (has("mesac")?effSac(a)/10:0)+(has("trongtai")?(a.tai||0)/10:0)+(has("datinh")?4:0)-(has("lanhlung")?4:0)+(st.some(s=>netIs(s,"sharp"))?6:0)+((a===S?S.maid:a.maid)&&(a===S?S.maid:a.maid).loyal>=BAL.loy.trust?3:0)}
/* Tranh sủng (feign) / Chặn ngự giá (road): BAL.steal.m (stats, her best art vs the Emperor's month art: jbalcore stealBase) */
function oSteal(a,m){return odA(a,stealBase(a,m==="road"?"road":"feign")+stealFit(a)+mm())}
function oRumor(a){return odA(a,50+a.tamco/4+eyes(a)*3)}
function oBlock(a){return odA(a,50+a.tamco/5+eyes(a)*3)}
function oPlant(a,t){return odA(a,40+a.tamco/3+eyes(a)*3-t.maid.loyal/4)}
function oVP(a){return odA(a,55+a.danh/5)}
/* punishment by standing: the same for every consort */
/* PUNISHMENT BY WEIGHT (review/home-way, owner OD 26/11 ~04:25Z): sev 0 = nhẹ, 1 = vừa (default), 2 = nặng; numbers BAL.punW (jtwoway).
   punTemper = the column of the Emperor's temper: 0 thường, 1 nóng nảy, 2 nhân từ */
function punTemper(){return has("nongnay")?1:has("nhantu")?2:0}
/* months of cấm túc a punishment of weight sev gives (one source: punish() and every card that names the risk); nhẹ = 0 */
function punishMonths(sev){if(sev==null)sev=1;const W=BAL.punW;return sev<=0?0:sev>=2?W.heavy.m[punTemper()]:W.mid.m[punTemper()]}
/* months of khất bổng a light punishment gives (0 = a warning only) */
function punishCut(){return BAL.punW.lite.cut[punTemper()]}
/* the chance a heavy punishment also demotes (the roll in punish + the warning text aaPunishTxt read this ONE function) */
function punishDemoP(){return BAL.punW.heavy.demo[punTemper()]}
function punish(p,why,sev){if(typeof p==="string"){sev=why;why=p;p=S}if(sev==null)sev=1;
  if(sev<=0){const c=punishCut();if(c>0){p.cutPay=Math.max(p.cutPay||0,c);p.cutBy=""}log(`<span class="r">${NMc(p)} bị ${c?`khất bổng ${c} tháng`:"cảnh cáo"} vì ${why}.</span>`);if(p===S)punNote({kind:"nhe",why,c});return}
  if(sev>=2&&rkOf(p)>0&&!punTwice(p)&&roll(punishDemoP())){const r0=rkOf(p);seatPut(p,punDown(p));punMark(p,r0);log(`<span class="r">${NMc(p)} bị giáng xuống ${rkName(p)} vì ${why}.</span>`);if(p===S)punNote({kind:"giang",why,from:r0,to:S.rank});return}
  const m=punishMonths(sev);p.confined=Math.max(p.confined||0,m);log(`<span class="r">${NMc(p)} bị cấm túc ${m} tháng vì ${why}.</span>`);if(p===S)punNote({kind:"camtuc",why,m})}
/* DEATH CAUSE (promo-build-2 fix, review FAIL 1; laws 6/8): ONE mark p.dieK on every person who dies (her S.dieK too), set where the death happens.
   Kinds: crime (xử tử / ban chết / xử trảm / tru di …) · disgrace (tự vẫn, phá thai giấu tội, chết trong lãnh cung, trốn cung …) · ill · birth · age ·
   murder (bị người hại: độc, đẩy xuống giếng …) · tuan (tuẫn táng) · other; not a death: nun · fled · left · wed · gone. First mark wins.
   dieKOf(text) reads a death line when a site only has words (over() fates, kill(why), dieIf(why)). Truy phong (jpromob pbTp) refuses crime / disgrace. */
const DIE_K=["crime","disgrace","ill","birth","age","murder","tuan","other","nun","fled","left","wed","gone"];
function dieKOf(t){t=String(t||"");if(!t)return"age";
 if(/ban chết|bị ban|xử tử|xử trảm|chém đầu|tru di|mưu phản|tư thông|khi quân|lụa trắng|rượu độc|bạch lăng|thận hình ti|tra khảo|gián điệp|tội/i.test(t))return"crime";
 if(/tự vẫn|tự sát|tự tận|tự ải|thắt cổ|phá thai|giả chết|lãnh cung|điên dại|trốn khỏi cung|^phế /i.test(t))return"disgrace";
 if(/sinh hạ|khó sinh|băng huyết|lâm bồn|sinh nở/i.test(t))return"birth";
 if(/độc|hại|giếng|đẩy|ám sát|thích khách|bát canh|yến sào|diệt khẩu|đánh chết|đánh trượng/i.test(t))return"murder";
 if(/bệnh|nguy kịch|nhiễm|sốt|dịch|đậu mùa|lao lực|kiệt sức/i.test(t))return"ill";
 if(/tuổi trời|tuổi cao|thọ /i.test(t))return"age";return"other"}
function dieMk(p,k){try{if(p&&p.dieK==null)p.dieK=DIE_K.includes(k)?k:dieKOf(k)}catch(e){}return p}
window.dieKOf=dieKOf;window.dieMk=dieMk;
/* tier (MAIN 118 06:16Z P1; OD 24/11 ~07:55Z severity): "nghich" = treason-tier crimes (gián điệp, hại Hoàng hậu / hoàng tự, vu cổ) — BAL.crime row:
   no first-year mercy; the nhân từ Emperor spares the life only as phế vị + lãnh cung chung thân (PUNISH-TIER OD 26/11 ~20:35Z, newer). Same for everyone (law 1). */
function deathSentence(p,why,tier){if(typeof p==="string"){tier=why;why=p;p=S}const CR=(BAL.crime&&BAL.crime[tier])||BAL.crime.thuong;
  if(CR.first&&S.turn<BAL.eff.j8.mercyTurn&&!p.mercy){p.mercy=1;const gDs=spGot({danh:BAL.eff.j8.danhDeathSentence,sung:BAL.eff.j8.sungDeathSentence},null,p);const r0=rkOf(p);if(r0>0&&!punTwice(p)){seatPut(p,punDown(p));punMark(p,r0)}p.confined=Math.max(p.confined||0,BAL.eff.j8.mercyConfine);log(lwOf(p,`<span class="r">${p===S?"Ngươi":p.name}: ${why.replace(/^Bị /,"suýt bị ")}. Niệm tình mới vào cung, Hoàng thượng tha tội chết: giáng một bậc, cấm túc ${BAL.eff.j8.mercyConfine} tháng, Danh ${affTxt(gDs.danh)}, ${sgOf(p,BAL.eff.j8.sungDeathSentence)}. Lần sau sẽ không tha.</span>`));if(p===S)punNote({kind:rkOf(S)<r0?"giang":"camtuc",why,from:r0,to:S.rank,m:BAL.eff.j8.mercyConfine});return}
  /* PUNISH-TIER (OD 26/11 ~20:35Z rec 1, newer than the 24/11 ~07:55Z severity ladder E74 used): a death sentence spared — «nghịch» or not — = phế vị + lãnh cung
     chung thân (jpun punCold "phe"), her and an NPC alike; the old treason mercy «phế làm thứ dân» (dsDan) is void (clash table: dev/handover/reports/punish-tier.md PUNISH-TIER-9) */
  if(p===S){if(has("nhantu")&&npcWhy("empMercy",{p}))return cold(`${why}. Hoàng thượng nhân từ tha tội chết, phế vị, đày ngươi vào lãnh cung chung thân`,null,"phe");dieMk(S,"crime");return die(why)}
  if(has("nhantu")&&npcWhy("empMercy",{p})){punCold(p,"phe",`${String(why).replace(/^Bị (ban rượu độc|ban chết) vì /,"")}; Hoàng thượng nhân từ tha tội chết`);return}
  p.alive=false;dieMk(p,"crime");if(p.queen)p.queen=false;log(`<span class="r">${p.name} bị ban chết: ${String(why).replace(/^Bị (ban rượu độc|ban chết) vì /,"")}.</span>`)}
/* ONE crime tier (E74, law 11): is this proven deed (kind k: an ACT / plot kind or "spy" / "vuco") against t a «nghịch» crime? BAL.crime.nghichK / queenK */
function crimeTier(k,t){const C=BAL.crime;if((C.nghichK||[]).includes(k))return"nghich";if(t&&(C.queenK||[]).includes(k)&&(t.queen||(typeof queenP==="function"&&queenP()===t)))return"nghich";return""}
/* the one road for a proven deed of kind k: «nghịch» → deathSentence (no first-year mercy; nhân từ → phế vị + lãnh cung chung thân), otherwise the old punish(sev). Everyone the same. */
function convict(a,why,k,t,sev){/* a co-op friend's entry here is a mirror of a player seat (never an NPC death on this device, as npcMonthly skips v.coop) */if(crimeTier(k,t)==="nghich"&&!(a&&a!==S&&a.coop))return deathSentence(a,`Bị ban chết vì ${why}`,"nghich");return punish(a,why,sev)}
/* THẤT SỦNG (MAIN 118 06:16Z P3; OD 24/11 ~07:55Z): no fault ⇒ no punishment. A forgotten low consort (Sủng ≤ BAL.thatS.sung, Danh ≤ BAL.danhG.forget,
   rank ≤ BAL.thatS.rank) is NOT sent to lãnh cung (was: j3 sent her, player only, to lãnh cung for it): he stops turning her tablet (nightCh 0), her Sủng
   decays (BAL.thatS.decay a month), a news line; she wins him back by her own deeds at Sủng ≥ BAL.thatS.back. Every consort the same (law 1). */
function tsMonth(p){const T=BAL.thatS,me=p===S;if(!p||(!me&&!p.alive)||p.out)return"";if(me&&!p.thatS&&S.forgetAt!=null&&S.turn<S.forgetAt)return"";/* promo-root grace (j3 S.forgetAt): no thất sủng right after entry / release */const sg=(me?S.sung:p.sung)||0,dn=(me?S.danh:p.danh)||0;
 if(p.thatS){if(sg>=T.back){p.thatS=0;if(me)return `<span class="g">Hoàng thượng lại nhớ đến ngươi; thẻ bài của ngươi trở lại khay lật thẻ.</span> `;try{newsAdd(p,"promo",`${rkName(p)} ${p.name} được Hoàng thượng nhớ lại, thẻ bài của nàng trở lại khay lật thẻ.`,false)}catch(e){}return""}
  /* E74 (law 1): Hoàng thượng chợt nhớ — the same monthly chance for every consort, from her own Danh, Đức and children (BAL.thatS.recall) */
  if(roll(tsRecallCh(p))){p.thatS=0;const up=Math.max(0,T.back-sg);if(me)apply({sung:up});else ap(p,{sung:up});
   if(me)return `<span class="g">Hoàng thượng chợt nhớ đến ngươi, cho gọi thẻ bài của ngươi trở lại khay lật thẻ.</span> `;try{newsAdd(p,"promo",`Hoàng thượng chợt nhớ đến ${rkName(p)} ${p.name}; thẻ bài của nàng trở lại khay lật thẻ.`,false)}catch(e){}return""}
  if(sg>0){if(me)apply({sung:-T.decay});else ap(p,{sung:-T.decay})}return""}
 if(sg<=T.sung&&dn<=BAL.danhG.forget&&rkOf(p)<=T.rank){p.thatS={t:S.turn};
  if(me)return `<span class="r">Ngươi thất sủng: Hoàng thượng không còn nhớ đến ngươi, thẻ bài của ngươi bị gác lại.</span> `;
  try{newsAdd(p,"demote",`${rkName(p)} ${p.name} thất sủng, Hoàng thượng không còn lật thẻ bài của nàng.`,false)}catch(e){}}
 return""}
/* the monthly «chợt nhớ» chance of a thất sủng consort (her or an NPC: one formula) */
function tsRecallCh(p){const C=BAL.thatS.recall,me=p===S;const dn=(me?S.danh:p.danh)||0,dc=(me?S.duc:p.duc)||0,k=((me?S.kids:p.kids)||[]).filter(x=>x&&x.alive!==false).length;
 return Math.max(0,Math.min(C.max,Math.round(C.base+dn/C.danhD+Math.max(0,dc)/C.ducD+k*C.kid)))}
/* co-op: the friend's entry (v.coop) is ruled by her own device's tsMonth(S), as npcMonthly skips it */
function tsMonthAll(){let ev="";try{ev+=tsMonth(S);for(const v of rivals)if(v&&v!==S&&!v.coop&&v.alive&&!v.out)tsMonth(v)}catch(e){console.error("tsMonth",e)}return ev}
/* a proven crime (accusation with evidence) */
/* punish-reason (D1): ONE punishment = lãnh cung OR one rank down (never two ranks, never two punishments the same day: punTwice → cấm túc);
   her notice names who accused, why and which evidence (jpun punNote) */
/* PUNISH-TIER (OD 26/11 ~20:35Z, canon over ~19:50Z): a proven crime of weight x — nhẹ = minor punishment · vừa (default) = giáng 1 bậc, Sủng −BAL.pun.fallSung ·
   nặng = giáng + lãnh cung · tử tội = ban chết or commuted phế vị + lãnh cung chung thân (jpun punTier, the same for every rank) — was a coin toss lãnh cung OR giáng */
function fall(p,why,by,x){x=x||"vua";const a=punWho(by);if(p===S){if(S.out||S.dead)return;if(a)S.framedBy=key(a)}else{if(p.out||p.alive===false)return;if(a&&a!==p)p.coldBy=key(a)}
 const pt=PUNT;PUNT={x};try{if(x==="vua"){if(p===S)apply({sung:-BAL.pun.fallSung});else p.sung=cl(p.sung-BAL.pun.fallSung,0,100)}punTier(p,x,p===S?`Ngươi ${why}`:why,a)}finally{PUNT=pt}}
/* a fabricated charge that sticks */
function framed(p,why){if(ACTX.a&&ACTX.a!==p)p.framedBy=key(ACTX.a);const d=Math.round(BAL.eff.j8.framedDanh*(DG()?BAL.eff.j8.framedDG:1));ap(p,{danh:-d,sung:-BAL.eff.j8.framedSung});punish(p,String(why||"").replace(/^bị (vu )?/,""),2)/* RV-220 (law 11, same group as jtruth «Mang tội»): the punishment names the charge («dùng bùa ngải»), not «bị vu …» = punished for being slandered */;return d}
/* the target's people notice first: same detection for everyone */
/* the ONE caught chance (AG-ALL r1 F2): the target's eyes minus the doer's faction help (BAL.caught); caught(), jagharm, jpoison, j63, j83 read it */
function caughtOdds(a,t,ps){const C=BAL.caught;return oddsCl(oSee(t,ps)-C.fac*(facN(a)-1))}
function caught(a,t,ps,desc){/* roll-side: catch (the roll is the target seeing the act: a "kèm" of every scheme, not its win) */if(!roll(caughtOdds(a,t,ps)))return"";evA(t,a,BAL.eff.j8.evCaught);relAdd(a,t,BAL.eff.j8.caught);
 if(t===S)return `${ps&&(S.doctor||S.arts.y>=yCareT())?"Ngươi nhận ra điều lạ":"Tai mắt báo"}: ${a.name} định ${desc}. Ngươi chặn kịp và nắm ${balAb(BAL.eff.j8.evCaught)} chứng cứ. `;
 return `Người của ${t.name} phát giác ${NM(a)} định ${desc}; ${t.name} nắm ${balAb(BAL.eff.j8.evCaught)} chứng cứ của ${NM(a)}. `}
function judgeName(t){return t.queen||t===S&&S.rank>=7?"Hoàng thượng":queenP()&&queenP()!==t?(queenP()===S?"ngươi (Hoàng hậu)":"Hoàng hậu"):"Hoàng thượng"}

/* ---------- the acts: act(actor, target) ---------- */
const ACT={};
function A(k,n,o){o.k=k;o.n=n;ACT[k]=o}
A("spy","Dò la",{c:{get bac(){return -BAL.actBac.spy}},ok:(a,t)=>a.bac>=BAL.actBac.spy,o:(a)=>oSpy(a),f:(a,t)=>{ap(a,{bac:-BAL.actBac.spy});if(aRoll(oSpy(a),a)){ap(a,{tamco:BAL.eff.j8.spyTam});return spyFind(a,t)}relAdd(a,t,BAL.eff.j8.f);return `${NMc(a)} dò la ${NM(t)}: <span class="r">bị phát hiện</span>. `}});
A("ally","Kết giao",{c:{get bac(){return -BAL.actBac.ally}},ok:(a,t)=>a.bac>=BAL.actBac.ally,xw:(a,t)=>typeof rcvWord==="function"?rcvWord(t,a):"",x:"nàng có thể nhận lời, nhận lễ mà giữ khoảng cách, trả lễ từ chối, hoặc đem chuyện đi mách",get kem(){return typeof rcvSabKem==="function"?rcvSabKem():""}/* EV-FACE-RESCAN-3 + EV-FACE-C-FIX: the «mách» Danh piece as the act's either-way side effect (a.kem → kit Kèm row; printers j6 / j15 / j25 / jsgame) */,f:(a,t)=>{/* RECEIVER CHOICE (jrcv RCVK.ally, OD 18/11 ~21:15Z): the lễ is sent now, the receiver answers (her: a card) */ap(a,{bac:-BAL.actBac.ally});return rcvAsk("ally",a,t)}});
A("rumor","Tung tin đồn",{c:{},ok:()=>true,o:a=>oRumor(a),get x(){return `Danh nàng ${balSg(BAL.eff.j8.rumorDanh)}`},f:(a,t)=>{const c=caught(a,t,false,"tung tin đồn bẩn");if(c)return c;if(aRoll(oRumor(a),a)){const gRd=spGot({danh:BAL.eff.j8.rumorDanh},null,t).danh;/* D-RESULT-MEASURE r4 */econPayWin(a,"rumor",t,0);/* marks the win only (no ACT bạc): a j70 win:1 route pays now */return `<span class="r">Khắp cung đồn ${NM(t)} tư thông.</span> Danh ${NM(t)} ${affTxt(gRd)}. `}evA(t,a,BAL.eff.j8.evF);relAdd(a,t,BAL.eff.j8.f_4);return `Lời đồn ${NM(a)} tung ra về ${NM(t)} không ai tin. `}});
A("frame","Vu oan",{c:{get duc(){return BAL.eff.j8.frameCost}},ok:()=>true,o:a=>oFrame(a),get x(){return `lộ: ${spPiece("Danh","danh",BAL.eff.j8.frameFailDanh)}`},f:(a,t)=>{a.schemes=(a.schemes||0)+1;ap(a,{duc:BAL.eff.j8.frameCost});const c=caught(a,t,false,"vu cho "+NM(t)+" dùng bùa ngải");if(c)return c;
  if(aRoll(oFrame(a),a)){let d=0;const gFm1=spGot("danh",()=>{d=framed(t,"bị vu dùng bùa ngải")},t);if(d<0)return `<span class="r">Trong tẩm cung ngươi tìm thấy hình nhân bùa ngải.</span> `;if(!d)return `Trong tẩm cung ${NM(t)} tìm thấy hình nhân bùa ngải. ${FRAME_LAST}`;ap(a,{danh:BAL.eff.j8.frameDanh,tamco:BAL.eff.j8.frameTam});return `<span class="r">Trong tẩm cung ${NM(t)} tìm thấy hình nhân bùa ngải.</span> Danh ${NM(t)} ${affTxt(gFm1)} · ${sgOf(t,-BAL.eff.j8.framedSung)}. `}
  ap(a,{danh:BAL.eff.j8.frameFailDanh,sung:BAL.eff.j8.frameFailSung});relAdd(a,t,BAL.eff.j8.f_5);evA(t,a,BAL.eff.j8.evF_2);punish(a,"vu oan phi tần",BAL.eff.j8.frameSev);return `<span class="r">${NMc(a)} vu oan ${NM(t)} bị lộ.</span> `}});
A("poison","Hạ độc",{c:{get duc(){return -BAL.actDuc.poison}},ok:()=>true,o:a=>oPoison(a),x:"lộ: ban chết",f:(a,t)=>{a.schemes=(a.schemes||0)+1;ap(a,{duc:-BAL.actDuc.poison});const c=caught(a,t,true,"bỏ độc vào điểm tâm của "+NM(t));if(c)return c;
  if(aRoll(oPoison(a),a)){const strong=takeItem(a,"hacdinh");if(useAnti(t)){const gAn=spGot({suc:BAL.eff.j8.sucF},null,t);return lwOf(t,`${NMc(t)} trúng độc, may có thuốc giải trong rương. Sức ${affTxt(gAn.suc)}. `)}
   const H=BAL.rl.j8.hit,d=strong?H.strong:H.lo+R(H.r);if(t===S){const gYs=spGot({suc:-d});return `<span class="r">Ngươi trúng độc, nôn ra máu.</span> Sức ${affTxt(gYs.suc)}. `}ap(t,{suc:-d});return dieIf(t,"chết sau một bát yến sào")||`<span class="r">${t.name} trúng độc, thập tử nhất sinh.</span> `}
  const r=`<span class="r">Thuốc độc nhắm vào ${NM(t)} bị phát hiện, tra ra người của ${NM(a)}.</span> `;deathSentence(a,`Bị ban rượu độc vì mưu hại ${NM(t)}`,crimeTier("poison",t));return r}});
A("accuse","Tố giác",{c:{},ok:(a,t)=>accOK(a,t),o:(a,t)=>oAccuse(a,t),get x(){return "cần đủ chứng cứ của một tội"},f:(a,t)=>{const o=oAccuse(a,t);evA(a,t,BAL.ag.ev.all);
  if(aRoll(o,a)){econPayWin(a,"accuse",t,0);/* marks the win (j70 Mua lời khai pays now) */const r=`${NMc(a)} tố giác ${NM(t)} trước ${judgeName(t)}: <span class="${t===S?"r":"g"}">thành</span>. `;ap(a,{danh:BAL.eff.j8.accuseDanh});if(empGive(a,BAL.tw.accBestow,"accuse"))bestow(a,"accuse");if(rkOf(t)>=7)a.seatBan=S.turn+12;fall(t,"bị tố giác, chứng cứ rành rành");return r}
  ap(a,{danh:BAL.eff.j8.accuseFailDanh});relAdd(a,t,BAL.eff.j8.f_6);if(rkOf(t)>=7)punish(a,"tố hụt Hoàng hậu, phạm thượng",2);return `${NMc(a)} tố giác ${NM(t)} không thành; chứng cứ bị hủy. `}});
A("bribe","Mua chuộc cung nữ",{c:{get bac(){return -BAL.actBac.bribe}},ok:(a,t)=>a.bac>=BAL.actBac.bribe,o:(a,t)=>oBribe(a,t),f:(a,t)=>{/* AG-ALL-2f3 (OD 17/11 ~17:10Z): the 40 bạc are paid only when the maid takes them; a refusal costs no bạc (her report + the sent servant's fear stay) */
  /* RECEIVER CHOICE (jrcv rcvMaidBribe over jagstf2 stf2BribeW, G10): the maid chooses (her own maid too) among the maid player's cnvBribeOpts
     take / tell / quiet with ITS numbers (the pay goes to the maid, she becomes the briber's tai mắt; tell = Chủ tin +, the master's chứng cứ) */
  const pay=(typeof econSchemePrice==="function"?econSchemePrice("bribe",a,t):0)||BAL.actBac.bribe;const mn=t.maid.name;const mc=rcvMaidBribe(a,t,aOdd(oddsCl(oBribe(a,t)),a),pay);/* the take weight = the act's own odds: the frozen shown odds (fzRun) / an NPC road's +up (jtamco aOdd), econ-tamco F2 */
  if(mc==="quiet")return `Cung nữ ${mn} của ${NM(t)} từ chối bạc của ${NM(a)}, không nói với ai. `;
  if(mc==="take"){econPayWin(a,"bribe",t,BAL.actBac.bribe);if(t.schemes>0){/*evok: schemes>0*/evA(a,t,BAL.eff.j8.evF_3);return `Cung nữ ${mn} của ${NM(t)} bị ${NM(a)} mua chuộc, khai ra mưu kế của chủ: ${NM(a)} nắm ${balAb(BAL.eff.j8.evF_3)} chứng cứ. `}return `Cung nữ ${mn} của ${NM(t)} nhận bạc của ${NM(a)}, thành tai mắt. `}
  const fr=typeof tmFear==="function"?tmFear(a,1):"";return `Cung nữ ${mn} từ chối bạc của ${NM(a)} và báo cho chủ: ${NM(t)} nắm ${balAb(BAL.ag.ev.one)} chứng cứ.${fr?" "+fr+".":""} `}});
A("block","Rút thẻ bài",{c:{get bac(){return -BAL.actBac.block}},ok:(a,t)=>a.bac>=BAL.actBac.block&&!t.block,o:a=>oBlock(a),x:"2 tuần nàng không được lật thẻ",f:(a,t)=>{/* AG-ALL-2d4 (OD 17/11 ~17:10Z (1)): the 40 bạc are paid only when Kính sự phòng takes them; caught before the offer or refused → no bạc */const c=caught(a,t,false,"đút lót Kính sự phòng rút thẻ bài của "+NM(t));if(c)return c;
  if(aRoll(oBlock(a),a)){econPayWin(a,"block",t,BAL.actBac.block);t.block=2;return `${NMc(a)} đút lót Kính sự phòng: thẻ bài của ${NM(t)} bị giấu đi hai tuần. `}evA(t,a,BAL.eff.j8.evF_5);return `Tổng quản Kính sự phòng không nhận bạc của ${NM(a)}, còn đem chuyện kể với ${NM(t)}. `}});
A("musk","Bỏ xạ hương",{c:{get bac(){return -BAL.actBac.musk},get duc(){return -BAL.actDuc.musk}},ok:(a,t)=>a.bac>=BAL.actBac.musk&&t.preg&&!t.hidden,o:()=>null,x:"nàng sảy thai",f:(a,t)=>{ap(a,{bac:-BAL.actBac.musk,duc:-BAL.actDuc.musk});a.schemes=(a.schemes||0)+1;const c=caught(a,t,true,"bỏ xạ hương vào thuốc an thai của "+NM(t));if(c)return c;
  if(t.fake){t.preg=0;t.fake=0;evA(t,a,BAL.eff.j8.evF_6);return `${NMc(a)} sai người bỏ xạ hương vào thuốc của ${NM(t)}; ${NM(t)} nhân đó giả sảy thai, thoát khỏi vở kịch. `}
  t.preg=0;t.hidden=false;const gXh=spGot({suc:BAL.eff.j8.sucF_2},null,t);return lwOf(t,`<span class="r">${NMc(t)} sảy thai.</span> Thái y nói trong thuốc có xạ hương. Sức ${affTxt(gXh.suc)}. `)}});
A("catswap","Mua chuộc bà đỡ",{c:{get bac(){return -BAL.actBac.catswap},get duc(){return BAL.eff.j8.catswapCost}},ok:(a,t)=>a.bac>=BAL.actBac.catswap&&t.preg>=BAL.eff.j8.catswapPreg&&!t.hidden&&!t.catplot,o:()=>null,x:"tráo hài nhi khi nàng sinh",f:(a,t)=>{ap(a,{bac:-BAL.actBac.catswap,duc:BAL.eff.j8.catswapCost});a.schemes=(a.schemes||0)+1;t.catplot=key(a);return `${NMc(a)} cài bà đỡ vào cung ${NM(t)}, chờ ngày nàng lâm bồn. `}});
A("ksab","Phá việc học",{c:{get duc(){return BAL.eff.j8.ksabCost}},kid:1,ok:(a,t)=>!!tKid(t),o:a=>oKSab(a),f:(a,t)=>{const k=tKid(t);if(!k)return actNone(a);a.schemes=(a.schemes||0)+1;ap(a,{duc:BAL.eff.j8.ksabCost});const c=caught(a,t,false,`phá việc học của ${k.name}`);if(c)return c;
  if(aRoll(oKSab(a),a)){econPayWin(a,"ksab",t,0);/* marks the win (j70 Mua chuộc thầy dạy pays now) */const gKt=spGot("tal",()=>{k.tal=cl(k.tal-BAL.eff.j8.talF,0,100)},k);ap(a,{tamco:BAL.eff.j8.ksabTam});return lwOther(`${NMc(a)} mua chuộc thầy dạy, ${k.name} học hành sa sút. Tài ${affTxt(gKt)}. `)}ap(a,{danh:BAL.eff.j8.ksabFailDanh});relAdd(a,t,BAL.eff.j8.f_7);punish(a,"phá việc học của hoàng tự",2);return `<span class="r">Mưu phá việc học của ${k.name} bị lộ.</span> `}});
A("kpoison","Hạ độc con nàng",{c:{get duc(){return BAL.eff.j8.kpoisonCost}},kid:1,ok:(a,t)=>!!tKid(t),o:a=>oKPoison(a),x:"lộ: ban chết",f:(a,t)=>{const k=tKid(t);if(!k)return actNone(a);a.schemes=(a.schemes||0)+1;ap(a,{duc:BAL.eff.j8.kpoisonCost});const c=caught(a,t,true,`bỏ độc vào cháo của ${k.name}`);if(c)return c;
  if(aRoll(oKPoison(a),a)){const H=BAL.eff.j8.kpHit,d=H.lo+R(H.r);k.hp-=t.doctor?Math.round(d/H.doc):d;return k.hp<=0?kidDie(k,"trúng độc mà chết",t===S):`<span class="r">${k.name} trúng độc, thập tử nhất sinh.</span> Sức khỏe còn ${k.hp}. `}
  const r=`<span class="r">Bát chè độc dâng ${k.name} bị thử ra, tra đến người của ${NM(a)}.</span> `;deathSentence(a,`Bị ban chết vì đầu độc ${k.name}`,crimeTier("kpoison",t));return r}});
A("pond","Đẩy con nàng xuống hồ",{c:{get duc(){return BAL.eff.j8.pondCost}},kid:1,ok:(a,t)=>kidsOf(t).some(k=>k.age>=BAL.eff.j8.pondAge),o:a=>oKSab(a),f:(a,t)=>{const k=pick(kidsOf(t).filter(k=>k.age>=BAL.eff.j8.pondAge));if(!k)return actNone(a);a.schemes=(a.schemes||0)+1;ap(a,{duc:BAL.eff.j8.pondCost});const c=caught(a,t,true,`đẩy ${k.name} xuống hồ sen`);if(c)return c;
  if(aRoll(oKSab(a),a)){if(roll(BAL.eff.j8.pondDrown))return kidDie(k,"chết đuối ở hồ sen",t===S);k.hp=Math.max(1,k.hp-BAL.eff.j8.hpF);return `<span class="r">${k.name} bị đẩy xuống hồ sen, may được vớt lên.</span> Sức khỏe còn ${k.hp}. `}
  ap(a,{danh:BAL.eff.j8.pondFailDanh});convict(a,`mưu hại ${k.name}`,"pond",t,BAL.eff.j8.pondSev);return `<span class="r">Kẻ định đẩy ${k.name} xuống hồ bị bắt, khai ra ${NM(a)}.</span> `}});
A("kframe","Vu con nàng trù ẻo",{c:{get duc(){return BAL.eff.j8.kframeCost}},kid:1,ok:(a,t)=>sonsOf(t).some(k=>k.age>=BAL.eff.j8.kframeAge),o:a=>oKFrame(a),x:"lộ: ban chết",f:(a,t)=>{const k=sonsOf(t).filter(k=>k.age>=BAL.eff.j8.kframeAge).sort((x,y)=>(+y.heir)-(+x.heir))[0];if(!k)return actNone(a);a.schemes=(a.schemes||0)+1;ap(a,{duc:BAL.eff.j8.kframeCost});const c=caught(a,t,false,`chôn hình nhân trù ẻo trong phòng ${k.name}`);if(c)return c;
  if(aRoll(oKFrame(a),a)){econPayWin(a,"kframe",t,0);/* marks the win (j70 Mua chuộc thầy dạy pays now) */k.fond=cl(k.fond-BAL.eff.j8.fondF,0,100);ap(t,{danh:BAL.eff.j8.kframeDanh});let r=`<span class="r">Trong phòng ${k.name} đào được hình nhân trù ẻo Hoàng thượng.</span> Hoàng thượng thương nó -${balAb(BAL.eff.j8.fondF)}. `;if(k.heir){const d0=t.danh||0;deposeHeir(k,t);const dd=(t.danh||0)-d0;/* fix-kframe-heir: the j1 deposeHeir road (mother −BAL.kid.heirDanh in the jkidlife wrap); prints what it applied */r+=`${k.name} bị phế ngôi Thái tử${dd?`, Danh ${NM(t)} ${balSg(dd)}`:""}. `}punish(t,"con trai bị tố trù ẻo",BAL.eff.j8.kframeSev);ap(a,{tamco:BAL.eff.j8.kframeTam});return r}
  const r=`<span class="r">Hình nhân trù ẻo bị lần ra gốc gác: người của ${NM(a)}.</span> `;deathSentence(a,`Bị ban chết vì vu ${k.name} trù ẻo thánh thượng`,crimeTier("kframe",t));return r}});
A("takeaway","Xin bế con nàng về nuôi",{c:{},kid:1,ok:(a,t)=>rkOf(a)>rkOf(t)&&rkOf(t)<4&&kidsOf(t).some(k=>k.age<6),o:a=>odA(a,40+a.sung/3+rkOf(a)*4),x:"chỉ người phẩm cao hơn",f:(a,t)=>{const k=pick(kidsOf(t).filter(k=>k.age<6));if(!k)return actNone(a);
  if(!aRoll(odA(a,40+a.sung/3+rkOf(a)*4),a)){relAdd(a,t,BAL.eff.j8.f_8);return `${NMc(a)} xin bế ${k.name} về nuôi; Hoàng thượng chưa chuẩn. `}
  t.kids.splice(t.kids.indexOf(k),1);a.kids.push(k);if(k.heir&&S.heir)S.heir.v=a===S?null:a;relAdd(a,t,BAL.eff.j8.f_9);
  return `<span class="${t===S?"r":"g"}">${a===S?"Ngươi":(a.queen?"Hoàng hậu":a.name)} được chuẩn bế ${k.name} về nuôi, vì phẩm vị ${NM(t)} còn thấp.</span> `}});
A("vp","Tố vượt phẩm",{c:{},ok:(a,t)=>vpItems(t).length>0,o:a=>oVP(a),x:"nàng mặc đồ quá phẩm vị",f:(a,t)=>vpAccuse(a,t)});
A("plant","Cài đồ vào rương",{c:{},ok:(a,t)=>a.inv.some(e=>!e.h),o:(a,t)=>oPlant(a,t),x:"chọn món đồ",npcOnly:0,f:(a,t,ix)=>plantItem(a,t,ix)});
A("steal","Tranh sủng",{c:{}/* cost = BAL.steal.cost via jsteal getter */,ok:(a,t)=>tonightOf()===t,o:a=>oSteal(a),f:(a,t)=>stealNight(a,t,"feign")});
A("road","Chặn ngự giá",{c:{}/* cost = BAL.steal.cost via jsteal getter */,ok:(a,t)=>tonightOf()===t,o:a=>oSteal(a,"road"),f:(a,t)=>stealNight(a,t,"road")});
A("gift","Tặng quà",{c:{},ok:(a,t)=>a.inv.some(e=>!e.h),o:()=>null,f:(a,t,ix)=>giveTo(a,t,ix)});
function stealWin(a,t,mode){const M=(BAL.steal.m||{})[mode==="road"?"road":"feign"]||{};relAdd(a,t,-(M.rel==null?BAL.steal.rel:M.rel));if(t!==S)ghenUp(t,M.ghen==null?BAL.steal.ghen:M.ghen,`bị ${a===S?"ngươi":a.name} giành mất đêm thị tẩm`,a);
 try{if(M.win&&Object.keys(M.win).length)ap(a,M.win);if(M.hh){const q=queenP();if(a===S&&q!==S)apply({hh:-M.hh});else if(q&&q!==a)relAdd(a,q,-M.hh)}}catch(e){}if(a===S){S.tonight="me";nightScene()}else S.tonight=a;
 return `${NMc(a)} ${mode==="road"?"chặn ngự giá giữa đường":"sai người báo đau tim"}, Hoàng thượng sang cung ${NM(a)} thay vì ${NM(t)}. `}
function tKid(t){const L=kidsOf(t).filter(k=>k.age>=3||k.heir);return L.sort((a,b)=>((+b.heir)-(+a.heir))||((b.sex==="m")-(a.sex==="m"))||(b.fond-a.fond))[0]||null}
function targetKid(v){return tKid(v)}
function tonightOf(){return S.tonight==="me"?S:S.tonight||null}
function stealCost(mode){const c=BAL.steal.cost[mode==="road"?"road":"feign"],r={};for(const k in c)r[k]=-c[k];return r}
function stealNight(a,t,mode){ap(a,stealCost(mode));const o=oSteal(a,mode);
 if(aRoll(o,a))return stealWin(a,t,mode);
 return stealFail(a,t,mode)}

/* ---------- judging by standing ---------- */
function judge(q,p){const n=evG(q,p),r=`${q===S?"Ngươi, ngôi Hoàng hậu,":"Hoàng hậu "+q.name} xét tội ${NM(p)} theo ${n} chứng cứ. `;evA(q,p,BAL.evWipe);relAdd(q,p,BAL.eff.j8.judge);punish(p,"bị Hoàng hậu xử tội",n>=3?2:1);return r}
function vpItems(p){const r=rkOf(p);const L=(p.inv||[]).filter(e=>e.w&&IT[e.k]&&itm(e.k).rk>r);if(p.dress&&p.dress.until>S.turn&&itm(p.dress.k).rk>r)L.push({k:p.dress.k,dress:1});return L}
function vpAccuse(a,t){const L=vpItems(t);if(!L.length)return"";const n=L.map(e=>itm(e.k).n).join(", ");
 if(roll(oVP(a))){punPlus(t,{danh:BAL.eff.j8.danhVpAccuse},()=>chPunish(t,"vp","bị tố vượt phẩm",a))/* STEP 4 rv F2 family: ONE vượt phẩm punishment = the vp charge (chPunish: the listed pieces seized through vpSeize + phạt bổng), was vpSeize + a generic cấm túc */;relAdd(a,t,BAL.eff.j8.vpAccuse);return lwOf(t,`${NMc(a)} tố ${NM(t)} vượt phẩm (${n}): <span class="${t===S?"r":"g"}">thành</span>. Đồ bị tịch thu, Danh ${balSg(BAL.eff.j8.danhVpAccuse)}. `)}
 ap(a,{danh:BAL.eff.j8.vpFailDanh});relAdd(a,t,BAL.eff.j8.vpAccuse_2);return `${NMc(a)} tố ${NM(t)} vượt phẩm, ${judgeName(t)} bỏ qua. `}

/* ================= ITEMS ================= */
const IT={
 tramngoc:{n:"Trâm ngọc bích",kd:"Trang sức",d:"Cài tóc: Sắc {n:itFx.tramngoc.w.sac}",pr:30,rk:0,sl:"hair",tg:["hh","rv"]},
 boodieu:{n:"Bộ diêu vàng",kd:"Trang sức",d:"Cài tóc: Sắc {n:itFx.boodieu.w.sac} · từ bậc Phi",pr:140,rk:4,sl:"hair",tg:["hh","rv"]},
 tramphuong:{n:"Trâm phượng cửu vĩ",kd:"Trang sức",d:"Cài tóc: Sắc {n:itFx.tramphuong.w.sac} · chỉ Hoàng hậu",pr:360,rk:7,sl:"hair",tg:["rv"]},
 vongngoc:{n:"Vòng ngọc Hòa Điền",kd:"Trang sức",d:"Đeo tay: Sắc {n:itFx.vongngoc.w.sac}",pr:50,rk:0,sl:"wrist",tg:["th","hh","rv"]},
 vongvang:{n:"Vòng vàng chạm phượng",kd:"Trang sức",d:"Đeo tay: Sắc {n:itFx.vongvang.w.sac} · từ Quý phi",pr:180,rk:5,sl:"wrist",tg:["rv"]},
 sonphan:{n:"Son phấn Dương Châu",kd:"Trang sức",d:"Dùng: Sắc {n:itFx.sonphan.use.sac}",pr:8,tg:["rv"]},
 luahang:{n:"Lụa Hàng Châu",kd:"Vải vóc",d:"May áo: Sắc {n:itFx.luahang.dr} trong 3 tháng",pr:30,rk:0,tg:["th","rv"]},
 gamto:{n:"Gấm Tô Châu",kd:"Vải vóc",d:"May áo: Sắc {n:itFx.gamto.dr} trong 3 tháng · từ Quý phi",pr:120,rk:5,tg:["th","hh","rv"]},
 gamvang:{n:"Gấm minh hoàng",kd:"Vải vóc",d:"Áo vàng: Sắc {n:itFx.gamvang.dr} trong 3 tháng · chỉ Hoàng hậu",pr:300,rk:7,tg:[]},
 nhansam:{n:"Nhân sâm trăm năm",kd:"Thuốc bổ",d:"Dùng: Sức {n:itFx.nhansam.use.suc}; có thai thì an thai",pr:60,ant:1,tg:["th"]},
 yensao:{n:"Yến sào",kd:"Thuốc bổ",d:"Dùng: Sức {n:itFx.yensao.use.suc}, Sắc {n:itFx.yensao.use.sac}",pr:25,tg:["th","rv"]},
 agiao:{n:"A giao",kd:"Thuốc bổ",d:"Dùng: Sức {n:itFx.agiao.use.suc}; 2 tháng dễ thụ thai",pr:35,fert:2,tg:["rv"]},
 giaidoc:{n:"Thuốc giải độc",kd:"Thuốc",d:"Để trong rương: cứu một lần trúng độc",pr:60,anti:1,tg:[]},
 thuocanthai:{n:"Thuốc an thai",kd:"Thuốc",d:"Dùng khi có thai: nguy cơ sảy giảm nửa",pr:15,ant:1,tg:["rv"]},
 huongtram:{n:"Hương trầm",kd:"Hương liệu",d:"Dùng: Đức {n:itFx.huongtram.use.duc}, Sức {n:itFx.huongtram.use.suc}",pr:10,tg:["th","emp"]},
 tuithom:{n:"Túi thơm thêu",kd:"Hương liệu",d:"Dùng: Sức {n:itFx.tuithom.use.suc}",pr:6,tg:["rv","hh"]},
 xahuong:{n:"Xạ hương",kd:"Hương liệu",d:"Trộn vào túi thơm, hương trầm: hại thai",pr:50,mat:"xa",tg:[]},
 hacdinh:{n:"Hạc đỉnh hồng",kd:"Độc dược",d:"Hạ độc chắc chết · bị khám ra là có tội",pr:150,il:1,tg:[]},
 botngua:{n:"Bột ngứa",kd:"Độc dược",d:"Dùng với phi tần: nàng Danh {n:eff.j8.danhUseItem} · bị khám ra là có tội",pr:30,il:1,tg:[]},
 tranhco:{n:"Tranh cổ",kd:"Lễ vật",d:"Tặng Hoàng thượng, Thái hậu: rất hợp ý",pr:150,gv:10,tg:["emp","th"]},
 nghien:{n:"Nghiên mực Đoan Khê",kd:"Lễ vật",d:"Tặng Hoàng thượng: hợp ý",pr:60,gv:8,tg:["emp"]},
 dancoc:{n:"Đàn cổ Tiêu Vĩ",kd:"Lễ vật",d:"Tặng Hoàng thượng, phi tần mê nhạc",pr:200,gv:12,tg:["emp","rv"]},
 demgam:{n:"Đệm gấm",kd:"Lễ vật",d:"Tặng: êm ấm, ai cũng nhận",pr:12,gv:4,tg:["th","rv","hh"]},
 ngocboi:{n:"Ngọc bội ngự ban",kd:"Kỷ vật",get d(){return this._d!=null?this._d:`Còn giữ: Sủng không dưới ${BAL.ngocboiSung} · mất là đại họa`},set d(v){this._d=v},pr:0,keep:1,tg:[]},
 sacphong:{n:"Sắc phong",kd:"Kỷ vật",d:"Chiếu sắc phong hiệu của Hoàng thượng · không bán, không tặng · mất là bị trách",pr:0,keep:1,tg:[]},
 ngocan:{n:"Ngọc ấn",kd:"Kỷ vật",d:"Ấn ngọc khắc hiệu được ban · không bán, không tặng · mất là bị trách",pr:0,keep:1,tg:[]},
 thunha:{n:"Thư nhà",kd:"Thư từ",d:"Đọc: Sức {n:itFx.thunha.use.suc}, Đức {n:itFx.thunha.use.duc}",pr:0,tg:[]},
 chungcu:{n:"Tập chứng cứ",kd:"Thư từ",get d(){return "Dùng với một phi tần: chứng cứ +"+this.evi}/* prints its own evi (the amount the item gives) */,pr:0,evi:2,tg:[]}};
/* ngự tứ mark of the two title keepsakes (a yes/no flag, not the "Hoàng thượng để ý" stat nt; j92/j97 set it the same way for ngocboi/bienngu) */
for(const k of ["sacphong","ngocan"])IT[k].nt=1;
/* typed-stat-bal (law 4): every item d holding a {n:BAL path} token reads BAL when shown; the numbers (w / use / dr) are BAL.itFx (jbal.js links them in) */
for(const k in IT)sgRuleObj(IT[k],"d");
/* ONE ITEM LOOKUP (review/it-key-guard, family fix of the npcMonthly "reading 'tg'" crash). An inventory entry can name a key this
   build's IT does not hold: a save from an older/newer build, a co-op world or friend bag written by the other seat's build (the room
   keeps the world across updates), a malformed piece. Every read of an item's fields goes through itm(k): the real entry, else ONE
   inert stub (no gift tag, not sold, not used, not worn) so no month, chest, gift or co-op week can throw. Existence checks stay a plain IT lookup.
   IT_ALIAS: old key -> new key, applied by itClean() on load and on every co-op world/bag (add a line when an item key is renamed). */
const IT_NONE=Object.freeze({n:"Vật cũ không rõ",kd:"Tạp vật",d:"Món đồ cũ, không rõ lai lịch",pr:0,rk:0,tg:Object.freeze([]),keep:1,unk:1});
const IT_ALIAS={};
/* F-PNUM (law 3, F c3 18:42Z): a worn piece's «Danh +N» was SHOWN (item card, Tư trang, dress-up sum, ring card) but no rule ever applied it (wearBonus().danh
   had no reader but displays; effSac takes only Sắc; no OD rules a wear Danh). The game keeps what it does: wear gives Sắc only, so the word goes — the piece's
   wear effect is read here, the one reader of IT (wearBonus, plainFx, wdItemLists all come through itm). Applying a wear Danh would be a new rule (owner). */
function itmNoDanh(r){try{if(r&&r.w&&r.w.danh!=null){r.w=Object.assign({},r.w);delete r.w.danh}if(r&&typeof r.d==="string"&&/Danh \+\d/.test(r.d))r.d=r.d.replace(/,\s*Danh \+\d+/g,"").replace(/:\s*Danh \+\d+(?=\s*·|\s*$)/g,"")/* its line built when the piece was made («Đeo eo: Danh +3») */}catch(e){}return r}
function itm(k){return itmNoDanh((k!=null&&Object.prototype.hasOwnProperty.call(IT,k)&&IT[k])||IT_NONE)}
function itKnown(e){return !!(e&&typeof e==="object"&&typeof e.k==="string"&&Object.prototype.hasOwnProperty.call(IT,e.k))}
/* one list: drop what is not an item piece at all (null, string, no key), rename aliased keys; unknown keys stay (inert, kept for a later build) */
function itCleanL(L){if(!Array.isArray(L))return L;let n=0;for(let i=L.length-1;i>=0;i--){const e=L[i];
  if(!e||typeof e!=="object"||e.k==null||e.k===""){L.splice(i,1);n++;continue}if(typeof e.k!=="string")e.k=String(e.k);if(IT_ALIAS[e.k]){e.k=IT_ALIAS[e.k];n++}}return n}
function itClean(){let n=0;try{const P=[S].concat(typeof rivals!=="undefined"&&Array.isArray(rivals)?rivals:[]);
  for(const p of P){if(!p||typeof p!=="object")continue;if(p.inv!=null&&!Array.isArray(p.inv))p.inv=[];n+=itCleanL(p.inv);
   /* p.vl is the worn veil (jveil, a piece with a key); jvoice kept its line memory in S.vl until this fix: move it out, never wear/chest it */
   if(p.vl!=null&&(typeof p.vl!=="object"||typeof p.vl.k!=="string")){if(p===S&&typeof p.vl==="object"&&!Array.isArray(p.vl))S.vmem=Object.assign({},p.vl,S.vmem||{});p.vl=null;n++}
   else if(p.vl&&typeof p.vl==="object")for(const x of Object.keys(p.vl)){const y=p.vl[x];if(y&&typeof y==="object"&&!Array.isArray(y)&&"__b" in y){if(p===S){S.vmem=S.vmem||{};if(!S.vmem[x])S.vmem[x]=y}delete p.vl[x];n++}}/* jvoice memory written ONTO a worn veil */
   if(Array.isArray(p.wdPawn))for(const x of p.wdPawn)if(x&&x.e&&IT_ALIAS[x.e.k])x.e.k=IT_ALIAS[x.e.k];
   if(p.dress&&p.dress.k&&IT_ALIAS[p.dress.k])p.dress.k=IT_ALIAS[p.dress.k]}
  if(S&&Array.isArray(S.shop))S.shop=S.shop.map(k=>IT_ALIAS[k]||k).filter(k=>Object.prototype.hasOwnProperty.call(IT,k))}catch(e){console.error("itClean",e)}return n}
/* hidden taints on innocent items (two-way scheme tools) */
const TAINT={xa:{n:"trộn xạ hương",on:["tuithom","huongtram"],need:"xahuong",c:0,hurt:"hại thai"},
 bua:{n:"giấu bùa chú",on:["tuithom","demgam"],c:30,il:1,hurt:"người giữ hao sức; khám ra là tội bùa ngải"},
 chi:{n:"pha chì",on:[],c:20,/* on: the son phấn boxes (jration lx*, which folds the old sonphan in) */hurt:"Sắc, Sức người dùng giảm dần"},
 meo:{n:"nhồi lông mèo",on:["demgam"],c:5,hurt:"người suyễn hao sức"},
 gia:{n:"khắc dấu 'ngự ban' giả",on:["vongngoc","tramngoc"],c:50,il:1,hurt:"khám ra là tội khi quân"},
 trom:{n:"thành ngọc bội ngự dụng bị trộm",on:["ngocboi","vongngoc"],c:80,il:1,hurt:"khám ra là tội trộm"}};
const SHOP_ALL=["tramngoc","vongngoc","luahang","gamto","nhansam","yensao","agiao","giaidoc","thuocanthai","huongtram","tuithom","tranhco","nghien","dancoc","demgam","boodieu","vongvang"];
function restock(){const L=shuf(SHOP_ALL.slice()).slice(0,6);if(roll(BAL.odb.j8.rlRestock))L.push(pick(["xahuong","hacdinh","botngua"]));S.shop=L}
const ITIMG={kimsachtm:"kim-sach-thien-menh",tramphuong:"tram-phuong",vongngoc:"vong-ngoc",boodieu:"bo-dieu",gamto:"gam-to-chau",luahang:"lua-hang-chau",nhansam:"nhan-sam",yensao:"yen-sao",agiao:"a-giao",giaidoc:"thuoc-giai",thuocanthai:"thuoc-an-thai",huongtram:"huong-tram",xahuong:"xa-huong",hacdinh:"hac-dinh-hong",botngua:"bot-ngua",tranhco:"tranh-co",nghien:"nghien-muc",dancoc:"dan-co",ngocboi:"ngoc-boi-ban",thunha:"thu-nha",tuithom:"tui-thom",sonphan:"phan-son",chungcu:"hinh-nhan"};
function iic(k,s){return ITIMG[k]?ic("item-"+ITIMG[k],s||22):""}
function iname(e){return itm(e&&e.k).n}
function takeItem(p,k){const i=p.inv.findIndex(e=>e.k===k&&!e.h);if(i<0)return false;p.inv.splice(i,1);return true}
function useAnti(p){return takeItem(p,"giaidoc")}
function wearBonus(p){const b={sac:0,danh:0};if(!p||!p.inv)return b;const r=rkOf(p);
 for(const e of p.inv)if(e.w&&IT[e.k]&&itm(e.k).w){const m=itm(e.k).rk>r?1.5:1;for(const s in itm(e.k).w)b[s]+=Math.round(itm(e.k).w[s]*m)}
 if(p.dress&&p.dress.until>S.turn){const it=IT[p.dress.k];b.sac+=Math.round(it.dr*(it.rk>r?1.5:1))}return b}
function buy(p,k){const it=IT[k];if(!it||p.bac<it.pr)return false;ap(p,{bac:-it.pr});invAdd(p,{k});return true}
/* DRESS-FIX (owner OD 26/11 ~18:50Z (3) «gộp những ô na ná nhau»): Túi thơm and Ngọc bội both hang at the waist = ONE slot «Đeo eo» (wearGrp), one piece at a time, her and every NPC */
function wearGrp(sl){return sl==="scent"?"waist":sl}
/* old saves (and any piece put on outside wear()): two pieces worn in ONE slot group → keep the dearer, the other goes back to the chest (still hers, law 6c) */
function wearMerge(p){try{if(!p||!Array.isArray(p.inv))return;const seen={};for(const x of p.inv){if(!x||!x.w||x.h||!IT[x.k]||!itm(x.k).sl||itm(x.k).wsl)continue;const g=wearGrp(itm(x.k).sl);const o=seen[g];
  if(!o){seen[g]=x;continue}const v=k=>typeof luxVal==="function"?luxVal(k):(itm(k).pr|0);if(v(x.k)>v(o.k)){o.w=0;seen[g]=x}else x.w=0}}catch(e){}}
function wear(p,ix){const e=p.inv[ix],it=e&&IT[e.k];if(!it||!it.sl||e.h)return;const on=!e.w,g=wearGrp(it.sl);p.inv.forEach(x=>{if(IT[x.k]&&itm(x.k).sl&&wearGrp(itm(x.k).sl)===g)x.w=0});e.w=on?1:0}
function useItem(p,ix,tgt){const e=p.inv[ix],it=e&&IT[e.k];if(!it||e.h)return"";let r="";
 if(it.dr){p.inv.splice(ix,1);p.dress={k:e.k,until:S.turn+3};return `${NMc(p)} may áo mới bằng ${it.n}${it.rk>rkOf(p)?" (vượt phẩm!)":""}. `}
 if(it.sl){wear(p,ix);return""}
 if(it.evi){const t=tgt;if(!t)return"";/* a dossier only holds what she really did (jtruth) */if(typeof evRoom==="function"&&!evRoom(p,t))return `Tập chứng cứ không có gì về ${t.name}: nàng chưa từng làm điều sai trái. `;p.inv.splice(ix,1);const n=evA(p,t,it.evi);return `${NMc(p)} giữ tập chứng cứ về ${t.name}: chứng cứ +${n}. `}
 if(e.k==="botngua"){if(!tgt)return"";p.inv.splice(ix,1);const c=caught(p,tgt,false,"rắc bột ngứa vào áo "+tgt.name);if(c)return c;const gBn=spGot({danh:BAL.eff.j8.danhUseItem},null,tgt);return lwOf(tgt,`${tgt.name} gãi ngứa giữa yến tiệc, mất hết thể diện. Danh ${affTxt(gBn.danh)}. `)}
 if(it.anti||it.keep||it.mat||it.gv||it.il)return"";
 p.inv.splice(ix,1);const r6k=SPMK.filter(k=>(it.use)&&(it.use)[k]),r6b=r6k.map(k=>+p[k]||0);if(it.use)ap(p,it.use);const r6t=[spGotSay(Object.fromEntries(r6k.map((k,i)=>[k,Math.round((+p[k]||0)-r6b[i])])),p),fmtOf(p,Object.fromEntries(Object.entries((it.use)||{}).filter(([k])=>!r6k.includes(k))))].filter(Boolean).join(" · ");if(it.ant&&p.preg)p.anthai=1;if(it.fert)p.fert=Math.max(p.fert||0,it.fert);
 if(e.t)taintHit(p,e,true);
 return `${NMc(p)} dùng ${it.n}. ${r6t}${it.ant&&p.preg?" · an thai":""}`}
function sellItem(p,ix){const e=p.inv[ix],it=e&&IT[e.k];if(!it||e.h)return"";p.inv.splice(ix,1);const g=Math.floor(it.pr/2);ap(p,{bac:g});return lwOf(p,`${NMc(p)} bán ${it.n}: Bạc +${g}. `)}
function taintItem(p,ix,tk){const e=p.inv[ix],T=TAINT[tk];if(!e||!T||!T.on.includes(e.k)||e.t)return"";if(T.need&&!takeItem(p,T.need))return"";
 const e2=p.inv.find(x=>x===e);if(!e2)return"";if(T.c)ap(p,{bac:-T.c,duc:BAL.eff.j8.taintDuc});else ap(p,{duc:BAL.eff.j8.taintDuc});e2.t=tk;e2.by=key(p);p.schemes=(p.schemes||0)+1;return `${NMc(p)} lén ${T.n} vào ${iname(e2)}. `}
/* receiving: people's tastes */
function giftVal(it,r){const base=it.gv||Math.round(it.pr/12)+2;/* items without a tg list (jeitem home pieces) like no one (title-sys2 fix: the gift bag threw) */if(!Array.isArray(it.tg))it=Object.assign({},it,{tg:[]});const like=r==="emp"?(it.tg.includes("emp")||((it.k==="nghien"||it.k==="dancoc")&&(has("trongtai")||has("chamchinh")))):r==="th"?it.tg.includes("th"):r&&r.queen?it.tg.includes("hh"):it.tg.includes("rv");return like?base:Math.round(base/3)}
function giftRel(it,r){const g=giftVal(it,r)+BAL.eff.j8.giftRelPlus;/* TALK-MERGE r2 (MAIN 212, law 2): a gift between consorts = NẶNG of the talk set — at least BAL.ts.talk.rel.nang (her and every NPC, law 1); gifts to Hoàng thượng / Thái hậu unchanged */return r&&typeof r==="object"&&(r===S||(Array.isArray(rivals)&&rivals.includes(r)))&&BAL.ts&&BAL.ts.talk?Math.max(g,BAL.ts.talk.rel.nang):g}/* ONE gift regard number (law 4) */
/* d-giftin-like (law 1 mirror of d19 jrcv): what the GIVER gains when the receiver KEEPS a gift = {r: relAdd liking, hh: the giver's hh}.
   ONE reader for giveTo (her / an NPC giving) and every NPC→her gift card (PEND.giftin / pgin): the card carries it as pp.kg and pays it only on
   her keeping answer (Nhận · Thái y finds nothing); «Trả lại quà» pays only go_2, a found taint only the evidence. Old saved cards have no kg
   (their liking was already added when sent) → nothing is paid twice. */
function giftKeepOf(r,e,g,gr){if(g==null){const it=Object.assign({k:e.k},itm(e.k));g=giftVal(it,r);gr=giftRel(it,r)}if(!isFinite(gr))return null;return{r:gr,hh:r&&(r.queen||(r===S&&S.rank>=7))&&isFinite(g)?g:0}}
function giftKeepGo(a,r,kg){if(!kg||!a||!r)return 0;return affGot(r,a,()=>{relAdd(a,r,kg.r);if(kg.hh)ap(a,{hh:kg.hh})})}/* returns the real rise of r's liking for a (K-RING-ONEROW affGot: traits / mood rescale; S.hh = the queen's thiện cảm) */
/* K-GIFT-OUT (KK64, KIT-KRI-XL leftovers 2+3): giveTo.out = what really became of the piece — take (kept by the receiver) · sent (to her, she answers in «Quà tặng») · back (handed back to the giver) · found (Thái y check found the taint) · caught (taint seen / fake ngự dụng punished). The result seal and «Lễ làm lành» read THIS, never the log lines. */
function giveTo(a,r,ix){giveTo.out=null;const e=a.inv[ix];if(!e||e.h)return"";window.__giftTaint=e.t?1:0;const it=itm(e.k);a.inv.splice(ix,1);e.w=0;const g=giftVal(Object.assign({k:e.k},it),r);
 if(r==="emp"){ap(a,{sung:Math.max(1,Math.round(g/2))});giveTo.out="take";if(e.t==="gia"||e.t==="trom"){ap(a,{sung:-20});punish(a,"dâng đồ ngự dụng giả mạo",2);giveTo.out="caught"}return `${NMc(a)} dâng ${it.n} lên Hoàng thượng. ${sgOf(a,Math.max(1,Math.round(g/2)))}. `}
 if(r==="th"){const gTh=spGot({th:g},null,a);giveTo.out="take";return `${NMc(a)} dâng ${it.n} lên Thái hậu. Thái hậu ${affTxt(gTh.th)}. `}
 const gr=giftRel(Object.assign({k:e.k},it),r);/* ONE reader (law 4) */
 const ent={k:e.k,from:key(a)};if(e.iu)ent.iu=e.iu;/* the same piece (item ledger jil) */if(e.t){ent.t=e.t;ent.by=e.by}
 /* d19-gift-npc (law 3 + 6c): the receiver's liking (and the oán it mends, relAdd) comes only with a gift she KEEPS; a gift sent back
    («Trả lại quà») or exposed («found») gives the giver nothing but its own answer (jrcv) — before, the liking was added first, so a returned
    piece came home AND still bought thiện cảm + eased oán */
 const kg=giftKeepOf(r,ent,g,gr),keepGain=()=>{keepGain.d=giftKeepGo(a,r,kg)}/* K-RING-ONEROW: the real rise (affGot), printed below */;keepGain.d=kg?kg.r:0;
 /* d-giftin-like: to HER the gain waits for her answer (pp.kg, PEND.giftin), as for an NPC receiver below — before, keepGain ran here, so her «Trả lại quà» still left the giver's liking + eased oán */
 if(r===S){giveTo.out="sent";pushDil(mkP("giftin",{f:key(a),e:ent,kg}),"Quà tặng");return `${a.name} sai người mang ${it.n} sang tặng ngươi. `}
 /* RECEIVER CHOICE (jrcv rcvGiftIn, OD 18/11 ~21:15Z law 1): the NPC answers with HER giftin answers, the same numbers */
 const ans=typeof rcvGiftIn==="function"?rcvGiftIn(a,r,ent):null;
 if(ans==="back"){giveTo.out="back";return `${r.name} trả lại ${it.n} cho ${NM(a)}. `}
 if(ans&&!["take","check"].includes(ans)){giveTo.out="found";return ans}/* «found»: the line comes from jrcv (where the rule reads evGo) */
 keepGain();invAdd(r,ent);if(ans!=="check"&&e.t&&roll(oSee(r,true))){r.inv.pop();/*evok: tainted gift (taint = scheme)*/evA(r,a,BAL.eff.j8.evGiveTo);relAdd(a,r,BAL.eff.j8.giveTo);giveTo.out="caught";return `${r.name} nhận ${it.n} của ${NM(a)} nhưng người của nàng phát hiện đồ có vấn đề: nàng nắm ${balAb(BAL.eff.j8.evGiveTo)} chứng cứ. `}
 if(itm(e.k).sl&&(IT[e.k]||{}).rk>rkOf(r)&&(hasT(r,"Kiêu ngạo")||hasT(r,"Tham vọng")||roll(BAL.odb.j8.rlGiveTo)))wear(r,r.inv.length-1);
giveTo.out="take";
 return `${NMc(a)} tặng ${it.n} cho ${r.name}: thiện cảm ${affTxt(keepGain.d)}. `}
function plantItem(a,t,ix){plantItem.out=null;const e=a.inv[ix];if(!e||e.h)return"";/* K-GIFT-OUT: plantItem.out = ok · caught */if(typeof ilUid==="function")ilUid(e);a.inv.splice(ix,1);e.w=0;a.schemes=(a.schemes||0)+1;
 if(!aRoll(oPlant(a,t),a)){/*evok: plant act (runAct deed)*/evA(t,a,BAL.eff.j8.evPlantItem);relAdd(a,t,BAL.eff.j8.plantItem);if(typeof ilGone==="function")ilGone(a,e,"evid");plantItem.out="caught";return `<span class="r">Kẻ lẻn vào cung ${NM(t)} cài ${iname(e)} bị bắt, khai ra ${NM(a)}.</span> ${NMc(t)} nắm ${balAb(BAL.eff.j8.evPlantItem)} chứng cứ. `}
 invAdd(t,{k:e.k,t:e.t,by:key(a),h:1,iu:e.iu});/* the same piece (item ledger jil) */plantItem.out="ok";return `${NMc(a)} lén cài ${iname(e)}${e.t?" ("+TAINT[e.t].n+")":""} vào rương ${NM(t)}. `}
/* a taint working on its holder */
function taintHit(p,e,used){const t=e.t;if(!t)return"";let r="";
 if(t==="xa"&&p.preg&&!p.fake&&(used||roll(BAL.odb.j8.taintXa))){p.preg=0;p.hidden=false;ap(p,{suc:BAL.eff.j8.taintXaSuc});r=`${pregLostPre(p)}<span class="r">${NMc(p)} động thai, sảy mất đứa bé.</span> `}
 {const E=BAL.eff.j8.taintHit;if(t==="chi")ap(p,Object.assign({},E.chi));if(t==="meo")ap(p,{suc:p.asthma?E.meoAsthma:E.meo});if(t==="bua")ap(p,{suc:E.bua})}return r}
function itemMonth(p){let r="";for(const e of p.inv.slice())if(e.t)r+=taintHit(p,e,false);
 if(p.inv.some(e=>e.k==="ngocboi"&&!e.t&&!e.h)&&p.sung<BAL.ngocboiSung)p.sung=BAL.ngocboiSung;
 if(p===S&&p.inv.some(e=>e.t&&e.by!=="me")&&roll(oSee(S,true)/BAL.odb.j8.taintFeelDiv))r+=`Ngươi thấy trong người khó chịu từ khi nhận quà; nên kiểm tra đồ. `;
 return p===S?r:(r?"":"")}
/* inspection: same detection for everyone */
function inspect(p){const found=[];const sees=oSee(p,true);
 for(const e of p.inv.slice()){if(!(e.t||e.h))continue;if(e.by===key(p)&&!e.h)continue;if(!roll(sees))continue;
  p.inv.splice(p.inv.indexOf(e),1);const by=byKey(e.by);let s=`${iname(e)}${e.t?" ("+TAINT[e.t].n+")":""}${e.h?" lạ, không rõ ai cài":""}`;
  if(by&&by!==p&&roll(BAL.odb.j8.rbInspect+eyes(p)*BAL.odb.j8.matInspect)){/*evok: tainted by (scheme)*/evA(p,by,BAL.eff.j8.evInspect);s+=`: dấu vết dẫn về ${NM(by)} (chứng cứ ${balSg(BAL.eff.j8.evInspect)})`}found.push(s)}
 return found}
/* palace search: illegal things found are crimes, unless the trail leads to whoever planted them */
function search(p){const bad=p.inv.filter(e=>(IT[e.k]&&itm(e.k).il)||(e.t&&TAINT[e.t].il));if(!bad.length)return"";const e=bad[0];p.inv.splice(p.inv.indexOf(e),1);
 const by=byKey(e.by),what=`${iname(e)}${e.t?" ("+TAINT[e.t].n+")":""}`;
 if(by&&by!==p&&roll(BAL.odb.j8.rbSearch+eyes(p)*BAL.odb.j8.matSearch)){punish(by,"cài tang vật vu oan",2);evA(p,by,BAL.eff.j8.evSearch);return `Cung Chính ti khám cung ${NM(p)}, tìm thấy ${what}; tra ra do ${NM(by)} cài vào. `}
 if(e.t==="bua"){/* the planter is the framer (jtruth defence; reviewer r1: ACTX.a was empty in the month search) */const A0=ACTX.a;ACTX.a=by&&by!==p?by:A0;let d,gFm2=0;try{gFm2=spGot("danh",()=>{d=framed(p,"tàng trữ bùa chú")},p)}finally{ACTX.a=A0}if(d<0)return `<span class="r">Khám cung ngươi tìm thấy ${what}.</span> `;if(!d)return `Khám cung ${NM(p)} tìm thấy ${what}. ${FRAME_LAST}`;return lwOf(p,`<span class="r">Khám cung ${NM(p)} tìm thấy ${what}.</span> Danh ${affTxt(gFm2)}. `)}
if(e.by&&e.by!==key(p))p.framedBy=e.by;
 if(e.t==="trom"){fall(p,"bị khám ra giấu ngọc bội ngự dụng");return `Khám cung ${NM(p)} tìm thấy ${what}. `}
 punPlus(p,{danh:BAL.eff.j8.danhSearch},()=>punish(p,e.t==="gia"?"tội khi quân":"tàng trữ độc vật",2));return `<span class="r">Khám cung ${NM(p)} tìm thấy ${what}.</span>${punHeldLast()?"":lwOf(p,` Danh ${balSg(BAL.eff.j8.danhSearch)}.`)} `}
/* bestowals */
const TITLES=["Thục","Hiền","Đức","Thuần","Uyển","Trinh","Gia","Ý","Tĩnh","Huệ"];
const BEST={night:["tramngoc","vongngoc","luahang","yensao","lxson1","huongtram"],contest:["dancoc","gamto","vongngoc","tranhco"],son:["ngocboi","nhansam","vongvang","gamto"],promo:["boodieu","gamto","vongvang","tranhco"],accuse:["vongngoc","nghien","luahang"],story:["tranhco","vongngoc","nhansam","chungcu"],birthday:["dancoc","tramngoc","gamto"]};
const BWHY={night:"sau đêm thị tẩm",contest:"vì tài nghệ hơn người",son:"mừng hoàng tử ra đời",promo:"nhân dịp tấn phong",accuse:"vì tố giác kẻ gian",story:"",birthday:"nhân tiết Vạn thọ"};
function bestow(p,why){if(!p||p.dead||(p!==S&&!p.alive))return;let L=BEST[why]||BEST.night;L=L.filter(k=>!itm(k).rk||itm(k).rk<=rkOf(p)||why==="son");const k=pick(L.length?L:["tramngoc"]);invAdd(p,{k,from:"emp"});try{if(typeof giftTaste==="function")giftTaste("emp",p,{k})}catch(e){}/* law 1: a bestowal meets the receiver's tastes too (jmind giftTaste) */
 /* hiệu (title-sys2): granted by the ONE threshold rule dhHieuOK / dhHieuGrant (jdh2, BAL.dh.hieu), no roll; book + seal come with it */
 let tt="",gHi=0;if(["son","promo","contest"].includes(why)&&typeof dhHieuOK==="function"&&dhHieuOK(p).ok)gHi=spGot("danh",()=>{tt=dhHieuGrant(p,why,{quiet:1})},p);
 if(p===S){if(!window.__inNightFx/* CHAIN-AUDIT CA-E1: a night bestowal shows in the ONE night result card (jne kitNightEnd items), no 2nd modal */)Q.push({t:"Thánh thượng ban thưởng",who:pEmp(),h:`<p style="text-align:center">${iic(k,48)}</p><p>“Hoàng thượng có khẩu dụ: ${BWHY[why]?BWHY[why]+", ":""}ban ${kspGoi()} <b>${itm(k).n}</b>. Khâm thử.”</p><p class="past">${itm(k).d}</p>${tt?`<p>Lại ban hiệu <b>${tt}</b>, gọi là ${tt} ${RANKS[Math.min(6,S.rank)].n.toLowerCase()}, kèm Sắc phong và Ngọc ấn. Danh ${affTxt(gHi)}.</p>`:""}`});log(`Được ban ${itm(k).n}${tt?`, ban hiệu ${tt}`:""}.`)}
 else log(`${p.name} được Hoàng thượng ban ${itm(k).n}${tt?`, ban hiệu ${tt}`:""}.`)}

/* ================= NIGHTS ================= */
/* her night: nightScene (E2-NIGHT-FLOW block below) — no bath / dress-up step any more (OD 30/11 ~13:50Z) */
function pushFront(d,title){if(!d)return;Q.unshift({t:title||"Việc khó xử",h:d.t,opts:d.o,who:d.who,pid:d.pid,pp:d.pp,cls:d.cls,...(d.rpic?{rpic:d.rpic}:{})})}
function night(p=S){if(p.preg)return;if(roll(conceiveCh(p))){p.preg=1;p.pregWk=wk();p.hidden=true/* PREG-SEQ: conception is silent for her and every NPC; she learns it from the thái y (j75 pregHush / pregFind), an NPC's news comes when she announces (jtwoway announce → pregNews) or it shows */}}
function giuBlocked(p){return rkOf(p)<=1&&(p.th<0||(has("hieuthao")&&p.th<netTh("th","quen")))&&roll(BAL.odb.j8.rlGiuBlocked)}
/* E2-NIGHT-FLOW (owner OD 30/11 ~13:50Z (A), overwrites EV-DECLINE OD 29/11 ~20:24Z for the summons): her tablet turned = she goes — no «Tắm gội chờ giá»
   / «Cáo bệnh» card on any summons (ksp, nfsum, ctnsum, amNight); the night screen is j8 PEND.night2 below */
PEND.night1=p=>{const E=S.emp,mood=BAL.night.mood[E.mood],go=b=>()=>{let s=p.q+b+mood+R(3),ex="";
  if(p.vp&&roll(BAL.rk.vpTake)){const n=vpItems(S).map(e=>(IT[e.k]||{}).n).join(", ");vpSeize(S);const gRm20=spGot({danh:BAL.rl.j8.danhGo_2});s-=2;ex=`Hoàng thượng nhíu mày nhìn ${n}: “Phẩm vị gì mà dám dùng thứ này?” Đồ bị thu lại. Danh ${affTxt(gRm20.danh)}.`;log(ex)}
  pushFront(mkP("night2",{s,ex}),"Đêm thị tẩm")};
 /* E2-REPEAT (law 2): the two opening lines read the real season / weather / festival / his mood, never the last ones again (jrepeat nightTxt); kept on p */
 if(p&&p.it==null)p.it=typeof nightTxt==="function"?nightTxt(E,p):null;
 return{who:pEmp(),t:p&&p.it?p.it:`<p>Canh một, chăn gấm thêu phượng đưa ngươi vào Dưỡng Hòa điện.</p><p>Màn vàng rủ thấp. Hoàng thượng gác quyển sách${E.mood>=2?", day nhẹ thái dương":""}: “Lại đây.”</p>`,o:[
 {n:"Bàn thơ văn, cầm kỳ",fx:{},od:(has("trongtai")?3:S.tai>=60?1:0),x:nx(has("trongtai")?3:S.tai>=60?1:0,has("trongtai")?"ngài trọng tài, rất hợp":"",p),go:go(has("trongtai")?3:S.tai>=60?1:0)},
 {n:"Bàn chuyện thiên hạ",fx:{},od:(has("chamchinh")?3:-1),x:nx(has("chamchinh")?3:-1,has("chamchinh")?"ngài chăm chính sự, rất hợp":"ngài không thích phi tần bàn việc nước",p),go:go(has("chamchinh")?3:-1)},
 {n:"Rót rượu, nũng nịu",fx:{},od:(has("datinh")||has("mesac")?3:has("lanhlung")?-1:0),x:nx(has("datinh")||has("mesac")?3:has("lanhlung")?-1:0,has("datinh")||has("mesac")?"ngài đa tình, rất hợp":has("lanhlung")?"ngài lạnh lùng, dễ chán":"",p),go:go(has("datinh")||has("mesac")?3:has("lanhlung")?-1:0)},
 {n:"Lặng lẽ xoa vai, nghe ngài kể",fx:{},od:(E.mood>=2?2:1),x:nx(E.mood>=2?2:1,E.mood>=2?"ngài đang phiền, rất hợp":"an toàn",p),go:go(E.mood>=2?2:1)}]}};
/* E-TIER-B13 batch 3b (C46; law 2 same-result merge + owner OD 27/11 ~01:00Z / ~01:03Z, the one-tap model): the four talk topics all give
   «được ưa đêm nay» by how well they suit him, so the night talk is ONE «Hầu chuyện»: the game takes the topic that suits him best (the same
   grade od the card showed, after every module's own night1 wrapper — jemoact mood band, jwhyn, j75 — so it is installed last, on the next tick),
   its odds word is the card's, and the result line names the real topic. A topic she cannot take (eaLock) is never picked. Same for the visit
   night (jvisit vnight reads PEND.night1). NPC nights (j75 rivalNight) are unchanged: before, she could always read the fit and pick the best. */
setTimeout(()=>{if(typeof PEND!=="object"||typeof PEND.night1!=="function")return;const n1=PEND.night1;PEND.night1=function(pp){const d=n1.apply(this,arguments);
 try{if(!d||!Array.isArray(d.o)||d.o.length<2)return d;const L=d.o.filter(o=>o&&!o.eaLock&&!o.off&&typeof o.go==="function");if(!L.length)return d;
  let b=L[0];for(const o of L)if((o.od||0)>(b.od||0))b=o;const topic=b.n,g0=b.go;
  d.o=[Object.assign({},b,{n:"Hầu chuyện",x:`${String(b.x||"")} · hợp ý ngài nhất: ${topic}`,talk:topic,go:function(){try{log(`Hầu chuyện: ${topic}.`)}catch(e){}return g0.apply(this,arguments)}})]}
 catch(e){console.error("night talk (one tap)",e)}return d}},0);
/* the night talk's line: how well it suits him -> ladder word; the night is graded, never empty */
/* review/emperor-visit-r1 (gain-and-loss OD:L908, one core OD:L1267): the night's gains come from ONE place, nightGain(s) (BAL.night),
   used by nightFx (her), rivalNight (NPCs, j75) and every line that shows them. nx() shows the real best / worst night of this talk:
   s = prep q + talk fit b + his mood + luck 0..2 (R(3)), −2 when an over-rank piece is confiscated (j8 night1). Before: a typed
   "Sủng +5, Ân tình +5 / Sủng +3, Ân tình +2" that never matched what nightFx gave. */
function nightGain(s){const BN=BAL.night;return{sung:BN.sung+Math.max(0,Math.round(s/2)),an:BN.an+Math.max(0,s)}}
/* main's nightG / nightA kept as thin reads of nightGain (one rule) */
function nightG(s){return nightGain(s).sung}
function nightA(s){return nightGain(s).an}
function nx(b,note,p){const m=BAL.night.mood[S.emp.mood];const v=b+m;const VO=BAL.night.vO;const w=word(VO[cl(Math.floor(v),-1,VO.length-2)+1]);const q=p&&p.q!=null?p.q:1;
 const hi=nightGain(q+v+2),lo=nightGain(q+v-(p&&p.vp?2:0));return `${w} · thành: đêm vui, ${sgStat(hi.sung)}, Ân tình +${hi.an} · hỏng: đêm nhạt, ${sgStat(lo.sung)}, Ân tình +${lo.an}${note?" · "+note:""}${vpItems(S).length?` · kèm: đồ vượt phẩm bị thu, Danh ${balSg(BAL.rl.j8.danhGo_2)} (nếu đang đeo): ${chanceW(BAL.rk.vpTake)}`:""}`}
function nightFx(s){const BN=BAL.night;S.tablet=0;S.nights++;S.nightLog.push(wk());const NG=nightGain(s),g=NG.sung;apply({sung:g});S.an=cl(S.an+NG.an,0,100);ghenAll(BN.ghen,"ngươi được thị tẩm");
 if(giuBlocked(S))pushFront(mkP("giu"),"Giữ hay không giữ");else night(S);if(S.preg&&S.hidden&&!S.fake)nightHid(S);/* E2-NIGHT-FLOW: a hidden pregnancy's night risk (OD ~13:35Z) */
 window.__inNightFx=1;try{if(empGive(S,BN.bestow+s*BN.bestowS,"night"))bestow(S,"night")}finally{window.__inNightFx=0}log(`Thị tẩm. ${sgStat(g)} · Ân tình +${NG.an}.`)}
/* season-truth (law 6 real world, review/story-truth-fix, MAIN 213 30/11): the warm night's last sound follows the sky the game really has tonight
   (S.wx.b = the state of this khắc, jwxk; its night words wxAt(b,3) from jclose WX_BUOI; states are in-season only, j12 WX/WX_KH). Before: «tiếng mưa xuân
   trên mái ngói» on every night of every season. Words only, no number. */
const NIGHT_SKY={"hoa đào bay":"ngoài song, hoa đào bay lả tả dưới trăng","mưa phùn":"chỉ còn tiếng mưa phùn lất phất trên mái ngói","sương sớm":"ngoài song, sương đêm giăng mờ lối",
 "trời quang":"ngoài song, sao sáng đầy trời","nắng gắt":"đêm oi nồng, gió không lay nổi một tấm rèm","ve kêu râm ran":"chỉ còn tiếng dế kêu ngoài thềm","giông tố":"ngoài trời sấm rền, mưa giông quất vào song cửa",
 "đom đóm":"ngoài song, đom đóm lập lòe trên mặt hồ","lá phong rơi":"ngoài song, lá phong rơi khẽ trên thềm đá","nắng vàng":"trăng thu sáng lạnh trên thềm","gió heo may":"chỉ còn gió heo may lùa qua khe cửa",
 "trăng rằm":"trăng rằm vằng vặc ngoài song","tuyết nhẹ":"ngoài song, tuyết rơi lặng lẽ","tuyết dày":"tuyết dày phủ kín mái ngói, cả cung lặng như tờ","sương giá":"sương giá đọng trắng trên bậu cửa",
 "mai nở trong tuyết":"hương mai lẫn trong tuyết, thoảng qua song cửa","trời âm u":"trời đêm u ám, không một vì sao","mưa rào":"chỉ còn tiếng mưa rào rào trên mái ngói","mưa thu":"chỉ còn tiếng mưa thu rả rích trên mái ngói",
 "gió lớn":"chỉ còn gió lớn rít qua mái hiên","gió bấc":"chỉ còn gió bấc rít qua khe cửa","sương mù":"sương mù giăng kín sân, đèn lồng chỉ còn một chấm đỏ"};
function nightSky(){try{const w=S&&S.wx;const b=w&&(w.b||w.n);if(b&&NIGHT_SKY[b])return NIGHT_SKY[b];
 if(b&&typeof wxAt==="function"){const n=wxAt(b,3)[0];if(n)return `ngoài song, ${n}`}}catch(e){}return "chỉ còn gió đêm lùa qua song cửa"}
/* WHISPER-TGT (owner 29/11 ~20:22Z «đổi cái đối tượng để mình thì thầm nói xấu», OD L2843; laws 1 / 6b / 7 / 9 / 11): a pillow-talk card that names
   ONE person never picks that person for her. «Thì thầm nói xấu…» opens the kit person picker (kgt portrait cards + «Thôi» = kit ✕) of the
   rivals she REALLY knows (knows(), law 6b: a stranger is never offered, so no masked «Tần» / grey silhouette), each with its own odds word
   (pillowO with the target: his favour for her + the speaker's Tâm cơ, BAL.tw.g.pillow.o, the same rule an NPC uses on her, law 1);
   the one she resents most (the old auto pick) comes first. Same for «Xin cho con…» when she has more than one son. The picker is night2
   itself (pp.pick), so every night2 wrapper (night stamp jnight, log order jlogsync, co-op NAF_NT, the night scene j11 / jne) keeps working;
   the night's gains (nightFx) are paid once, when the talk is chosen. */
/* «really knows» = the game's ONE knowledge record (j61 S.known): her face AND her name (kitKnown + kitKnownName); knows() only when j61 is absent */
/* ================= E2-NIGHT-FLOW (owner OD 30/11 ~13:50Z rulings A/B + ~13:35Z; laws 1/2/3/4/6/7/11) =================
   Her tablet turned = she goes: no summons choice (Tắm gội chờ giá / Tiến cử hầu thay / Cáo bệnh) and no dress-up / jewellery step. ONE
   screen: the Kính sự phòng notice line + the chamber + ONE pillow-talk set Nhẹ «Tựa vai lắng nghe» · Vừa «Xin ân» · Nặng «Thì thầm bên
   gối» (rival picker, OD 29/11 ~20:22Z); one tap = the whole night + its named result. The night's grade (no prep choice any more) =
   BAL.pillow.q (the bath every summoned woman gets) + the jewellery she really wears (prepJb, an over-rank piece still at risk) + the talk that
   suits him best (night1 one-tap «Hầu chuyện», named in the result) + his mood + luck — the same for every NPC (j75 rivalNight). A hidden
   (not announced) pregnancy is summoned like any night (OD ~13:35Z): the Vừa slot is «Báo tin có thai», the night carries the real hidden
   risk (nightHid). PEND.ksp / nfsum / ctnsum = this screen with their own notice line; the night STARTS (j75 ntTake, jcycle, jne snapshot,
   jnf) only when an act is tapped (NSTART[src] → nsDirect), so a night taken by someone else in between still locks the card (j75). */
function pregShown(p){return !!(p&&p.preg&&!p.hidden)}/* announced (or the belly shows at BAL.preT.hideM, j8 pregMonthP): the only pregnancy that stops nights */
function nightScene(){S.tonight="me";window.__nsOK=1;if(window.__nsDirect)return;pushFront(mkP("night2",{}),"Đêm thị tẩm")}
function nsDirect(){window.__nsDirect=1;window.__nsOK=0;try{nightScene()}finally{window.__nsDirect=0}return !!window.__nsOK&&S.tonight==="me"}
const NSTART={ksp:nsDirect};
/* the night's grade, fixed once in pp (a reload shows the same odds the tap uses, law 7) */
function nightPP(p){if(p.s!=null)return p;const V=window.__nsVia;if(V&&V.via&&!p.src){p.via=V.via;if(V.q!=null)p.q0=V.q}
 const vis=p.via==="vis",jb=vis?0:prepJb(S),vp=!vis&&jb>0&&vpItems(S).length>0,q=(p.q0!=null?p.q0:BAL.pillow.q)+jb;let b=0,topic="",ch="";
 try{const d=vis&&PEND.vnight?PEND.vnight({q}):PEND.night1({q,vp:vp?1:0});const o=d&&Array.isArray(d.o)?(d.o.find(x=>x&&!x.eaLock)||d.o[0]):null;if(o){b=o.od||0;topic=o.talk||""}ch=d&&d.t||""}catch(e){console.error("night grade",e)}
 p.vpT=vp&&roll(BAL.rk.vpTake)?1:0;p.s=q+b+BAL.night.mood[S.emp.mood]+R(3)-(p.vpT?2:0);p.topic=topic;p.chT=ch;return p}
/* an over-rank piece she wears is taken when the night starts (the same roll as before, BAL.rk.vpTake) */
function nightVp(p){if(!p.vpT||p.vpD)return;p.vpD=1;const n=vpItems(S).map(e=>(IT[e.k]||{}).n).join(", ");if(!n)return;vpSeize(S);const gNv=spGot({danh:BAL.rl.j8.danhGo_2});
 log(`Hoàng thượng nhíu mày nhìn ${n}: “Phẩm vị gì mà dám dùng thứ này?” Đồ bị thu lại. Danh ${affTxt(gNv.danh)}.`)}
/* VOICE-SIEVE (owner OD 30/11 ~14:20Z): how the Kính sự phòng eunuch addresses her (jvoice kAddr: tiểu chủ / nương nương by rank) */
function kspGoi(){try{return (typeof kAddr==="function"&&kAddr({srv:"m"},S).goi)||"tiểu chủ"}catch(e){return"tiểu chủ"}}
window.kspGoi=kspGoi;
/* the notice line of each summons (VOICE-SIEVE wording, OD 30/11 ~14:20Z: one messenger, 1–2 cổ ngữ lines, no dialogue) */
function nightNote(p){const s=p.src,g=kspGoi();if(s==="nfsum")return `“Hoàng thượng đổi ý, ngự giá đang sang! Xin ${g} mau tắm gội nghênh giá.”`;
 if(s==="ctnsum")return `“Hoàng thượng nhớ ${g} đứng đầu ${(S.ctn&&S.ctn.t)||"hội thi"} hôm nay. Đêm nay, truyền thị tẩm.”`;
 if(s==="am")return p.amT||"";
 if(s==="ksp"){let n="";try{n=typeof ldNightName==="function"?ldNightName():""}catch(e){}return `“${n?`Đêm ${n}, `:""}Hoàng thượng lật thẻ bài của ${g}. Canh một, xin ${g} tắm gội chờ giá.”`}return ""}
/* «Xin ân» (law 2 merge of xin ân cho gia đình + xin tha nô tỳ + xin cho con, OD 30/11 ~13:50Z (B)): the game asks for the REAL person most
   in need right now (law 6b; the variant most useful to her, OD L2897) — a servant of hers in trouble, a son he neglects, her family when
   she is short of bạc, else her family. NPC consorts ask the same way for their own house (j75 npcPillow, law 1). */
function n2Ask(a){const X=BAL.pillow.vua,me=a===S,L=[];
 if(me)for(const s of (S.staff||[]))if(s&&s.trouble!=null&&wk()-s.trouble<=X.trWk)L.push({k:"sv",w:X.need.sv,s,who:s.name});
 const sons=me?mySons():(a.kids||[]).filter(k=>k&&k.alive&&k.sex==="m");for(const k of sons)L.push({k:"kid",w:(k.fond||0)<X.fondLow?X.need.kid:X.need.kidOk,c:k,who:k.name});
 L.push({k:"fam",w:(a.bac||0)<X.poor?X.need.poor:X.need.fam,who:"gia đình"});
 return L.sort((x,y)=>y.w-x.w||(x.k==="kid"&&y.k==="kid"?(x.c.fond||0)-(y.c.fond||0):0))[0]}
function n2AskG(n,M){const J=BAL.eff.j8;return n.k==="sv"?`ngài tha cho ${n.who}: ${n.who} thiện cảm ${M&&M.loy!=null?affTxt(M.loy):"+"+BAL.pillow.vua.loy}, Đức ${M?affTxt(M.duc):balSg(BAL.rl.j8.ducGo)}`:n.k==="kid"?`ngài thương ${n.who} ${M&&M.fond!=null?affTxt(M.fond):balSg(J.fondGo)}`:`gia đình được ân: Danh ${M?affTxt(M.danh):balSg(J.danhGo)}, Bạc ${balSg(J.bacGo)}`}/* D-RESULT-MEASURE: M = the landed {danh, duc} after the tap */
function n2AskDo(a,n){const J=BAL.eff.j8,fx=(d)=>a===S?apply(d):ap(a,d);
 if(n.k==="sv"){n.s.trouble=null;if(n.s.cause&&n.s.cause.fault)n.s.cause=null;n.s.loyal=cl((n.s.loyal||0)+BAL.pillow.vua.loy,0,100);fx({duc:BAL.rl.j8.ducGo})}
 else if(n.k==="kid")n.c.fond=cl((n.c.fond||0)+J.fondGo,0,100);else fx({danh:J.danhGo,bac:J.bacGo})}
function n2AskO(a,s){const X=BAL.pillow.vua;return od(BAL.odb.j8.odO1+(a.an||0)/X.anD+s*X.sK)}
function n2Knows(v){try{if(typeof kitKnownName==="function"&&typeof kitKnown==="function")return kitKnown(v)!==false&&kitKnownName(v)!==false}catch(e){}return knows(v)}
function n2Known(){return liveRivals(false).filter(v=>v&&v!==S&&n2Knows(v)).sort((a,b)=>a.rel-b.rel)}
function n2SlX(o){const G=BAL.tw.g.pillow;return `${word(o)} · thành: nàng Sủng -${G.hit}, nàng quý ngươi -${G.rel}, có khi ngài sinh nghi nàng: Danh -${G.susp[1]} · hỏng: bị lộ, nàng thù ngươi (quý ngươi -${G.relF}), ${DG()?`ngài đa nghi quay ra nghi ngươi: Sủng -${G.dg[0]}, Danh -${G.dg[1]}`:`ngài chán ghét: Sủng -${G.fail}, Danh -${G.danhF}`}`}
/* the hidden risk of a night while the pregnancy is not announced (OD ~13:35Z, law 6): động thai (BAL.pillow.hid.mis) or Kính sự phòng /
   thái y notice → whoever holds the palace's ear (the Hoàng hậu, else her worst foe) holds the «khi quân giấu thai» pieces (jpregroads pgKqFound) */
function nightHid(p,noSee){const H=BAL.pillow.hid;if(!p||!p.preg||p.fake||!p.hidden)return "";const me=p===S;
 if(roll(H.mis)){const pre=me&&typeof pregLostPre==="function"?pregLostPre(p):"";p.preg=0;p.hidden=false;p.misN=(p.misN||0)+1;const gMs8=spGot({suc:-BAL.pgRisk.misSuc},null,me?undefined:p).suc;/* RV-MAIN-1 F1 */
  const t=me?`${pre}<span class="r">Đêm thị tẩm làm động thai, ngươi sảy mất đứa bé.</span> Sức ${affTxt(gMs8)}.`:`${p.name} thị tẩm lúc còn giấu thai, động thai sảy mất đứa bé.`;if(me||eyes(S)>=2)log(t);return t}
 if(noSee||(me&&S.pregUnk)||!roll(H.see)||typeof pgKqFound!=="function")return "";
 const q=typeof queenP==="function"?queenP():null;let f=q&&q!==p?q:null;
 if(!f)f=(me?liveRivals(true):[S].concat(liveRivals(true))).filter(x=>x&&x!==p&&(x===S?!S.dead:x.alive&&!x.out)).sort((a,b)=>rel(a,p)-rel(b,p))[0]||null;
 return f?pgKqFound(p,f,"nghe Kính sự phòng kể đêm thị tẩm, thái y bắt mạch thấy có thai"):""}
PEND.ksp=p=>PEND.night2(Object.assign(p||{},{src:(p&&p.src)||"ksp"}));
PEND.night2=p=>{nightPP(p);const s=p.s,T=n2Known(),v=T[0],X=BAL.pillow,oT=t=>od(pillowO(S,s,t));
 const st=()=>{if(p.src&&!p.go1){const f=NSTART[p.src]||nsDirect;if(!f())return false;p.go1=1}nightVp(p);return true};
 const go=f=>()=>{if(!st())return;if(p.src!=="am")nightFx(s);f()};/* a maid's night (jagmaid amMeNight) is not a consort night */const back={n:"Thôi",fx:{},go:()=>pushFront(mkP("night2",Object.assign({},p,{pick:null})),"Đêm thị tẩm")};
 const twGo=t=>go(()=>pillowDo(S,t,oT(t)));/* its named result line: jverdict (one sentence in her Sổ ghi) */
 if(p.pick==="tw"&&T.length)return{cls:"night",who:pEmp(),rpic:"img/act-thi-tham-noi-xau-h.webp",t:`<p class="past">Lời bên gối, nhắm vào ai?</p>`,o:T.map(t=>({kgt:t,n:t.name,fx:{},x:n2SlX(oT(t)),go:twGo(t)})).concat([back])};
 const txt=s>=BAL.nightEnd.warm?`Ngài khẽ cười, kéo ngươi vào lòng. Rèm uyên ương buông, nến đỏ lụi dần, ${nightSky()}.`:s>=BAL.nightEnd.normal?"Hương trầm vấn vít. Ngài nắm tay ngươi rất lâu, chẳng nói một lời.":"Ngài nằm quay lưng. Một tấc gối mà như cách cả sông Ngân.";/* VOICE-SIEVE wording */
 const nt=nightNote(p),hidP=p.src!=="am"&&S.preg&&S.hidden&&!S.fake&&!S.pregUnk;
 const O=[{n:"Tựa vai lắng nghe · nhẹ",fx:{},tier:"nhẹ",x:`thành: ${spPiece("Sủng","sung",X.nhe.sung)}, Ân tình +${X.nhe.an}, có khi ngài kể chuyện lòng (${chanceW(X.nhe.disc)}): ngươi biết thêm một điều ngài thích`/* RV-E2-36 (law 3, LB-1 face rule «kèm without a number = a loss»): the chance talk is a GAIN, so it sits under thành — it showed under «Mất» on the card face */,
   go:go(()=>{const gRm21=spGot({sung:X.nhe.sung});S.an=cl(S.an+X.nhe.an,0,100);const k=roll(X.nhe.disc)&&discover();log(`Tựa vai lắng nghe: ngài nhớ tới ngươi, Sủng ${affTxt(gRm21.sung)}, Ân tình +${X.nhe.an}${k?"; ngài kể chuyện lòng":""}.`)})}];
 if(hidP){const A=BAL.tw.g.ann,a=pregAnnRoad(0,1);O.push({n:"Báo tin có thai · vừa",fx:{},tier:"vừa",x:`thành: ${spPiece("Sủng","sung",A[0])}, Thái hậu +${A[1]}, từ nay thôi thị tẩm tới khi sinh · ${a.x}`,
   go:()=>{if(!st())return;nightHid(S,1);if(!S.preg){nightFx(s);return}a.go();const gAn=spGot(a.fx);nightFx(s);log(`Gối đầu, ngươi báo tin có thai: Sủng ${affTxt(gAn.sung||0)}, Thái hậu ${affTxt(gAn.th||0)}; từ nay thôi thị tẩm.`)/* D-RESULT-MEASURE: landed */}})}
 else{const n=n2Ask(S),o=n2AskO(S,s);O.push({n:"Xin ân · vừa",fx:{},tier:"vừa",x:`${word(o)} · xin cho: ${n.who} · thành: ${n2AskG(n)} · hỏng: ngài mệt, ${spPiece("Sủng","sung",BAL.eff.j8.sungGo)}`,
   go:go(()=>{const m=n2Ask(S);if(roll(n2AskO(S,s))){const M={};const run=()=>{M.danh=spGot("danh",()=>{M.duc=spGot("duc",()=>n2AskDo(S,m))})};if(m.k==="sv"&&m.s)M.loy=spGot("loyal",run,m.s);else if(m.k==="kid"&&m.c)M.fond=spGot("fond",run,m.c);else run();/* D-RESULT-MEASURE-2: the servant's thiện cảm / the child's fondness, landed (0..100) */log(`Xin ân cho ${m.who}: ${n2AskG(m,M)}.`)}else{const gRm22=spGot({sung:BAL.eff.j8.sungGo});log(`<span class="r">Xin ân cho ${m.who}: ngài mệt, phẩy tay. Sủng ${affTxt(gRm22.sung)}.</span>`)}})})}
 if(v)O.push({n:"Thì thầm bên gối · nặng",fx:{},tier:"nặng",x:`${n2SlX(oT(v))} · chọn người: ${T.length>1?`${v.name} hay ${T.length-1} người khác ngươi biết`:v.name}`,go:()=>pushFront(mkP("night2",Object.assign({},p,{pick:"tw"})),"Đêm thị tẩm")});
 const ch=p.chT?String(p.chT).replace(/<p[^>]*>/g,"").replace(/<\/p>/g," ").trim():"";
 const hidW=S.preg&&S.hidden&&!S.fake&&!S.pregUnk&&p.src!=="am"?`<p class="past">Ngươi đang giấu thai: đêm nay có thể động thai (${chanceW(X.hid.mis)}); Kính sự phòng, thái y có thể biết (${chanceW(X.hid.see)}) thì mắc tội khi quân giấu thai.</p>`:"";
 return{cls:"night",who:pEmp(),t:`${nt?`<p>${nt}</p>`:""}${hidW}${ch&&!nt/* OD 30/11 ~14:20Z short notices: with the messenger's line the chamber line is dropped */?`<p class="past">${ch}</p>`:""}<p>${txt}</p><p class="past">Canh ba, ngài chưa ngủ. Một lời bên gối, nặng hơn trăm tờ tấu.</p>`,o:O}};
window.NSTART=NSTART;window.nsDirect=nsDirect;window.pregShown=pregShown;window.nightHid=nightHid;window.n2Ask=n2Ask;window.n2AskDo=n2AskDo;window.n2AskO=n2AskO;
PEND.giu=()=>{const o1=od(BAL.odb.j8.odO1_2+S.tamco/3),o2=od(BAL.odb.j8.odO2+S.an/2);return{who:pTH(),t:`<p>Tổng quản Kính sự phòng quỳ ngoài điện: “Thái hậu có lời, phẩm vị chưa tới thì không được giữ long thai. Theo lệ, nô tài xin hỏi: giữ, hay không giữ?”</p>`,o:[
 {n:"Cúi đầu tuân lệnh",fx:{th:5},x:"lần này không thể có thai"},
 {n:"Đút bạc xin giữ",fx:{bac:-40},x:`${word(o1)} · thành: được giữ long thai (nếu có) · hỏng: Thái hậu ${balSg(BAL.eff.j8.thGo)}`,go:()=>{if(roll(o1))night(S);else apply({th:BAL.eff.j8.thGo})}},
 {n:"Cầu xin Hoàng thượng",fx:{},x:`${word(o2)} · thành: được giữ long thai (nếu có) · hỏng: ${spPiece("Sủng","sung",BAL.eff.j8.sungGo_2)}`,go:()=>{if(roll(o2))night(S);else apply({sung:BAL.eff.j8.sungGo_2})}}]}};
/* a rival's night: same formula, no modal */
function rivalNight(v){v.nights++;v.nightLog.push(wk());const q=Math.round(effSac(v)/20+Math.max(...Object.values(v.arts))+R(4)-1);ap(v,{sung:2+Math.round(q/2),an:2+Math.max(0,q)});pgUp(v,BAL.mood2.ghen.pgNight,`${v.name} được thị tẩm`);v.tablet=0;
 let r=`Đêm qua thẻ bài của ${v.name} được lật. `;
 if(giuBlocked(v)){if(v.bac>=BAL.bacFee.giu&&roll(odA(v,45+v.tamco/3))){ap(v,{bac:-BAL.bacFee.giu});night(v)}}else night(v);
 if(v.rel<=netTh(v,"ky")&&roll(BAL.odb.j8.rlRivalNight)){const o=odA(v,30+v.an/2);if(roll(o)){apply({sung:BAL.eff.j8.sungRivalNight});if(eyes(S)>=2)r+=`Tai mắt nghe được: gối đầu, ${v.name} nói xấu ngươi. ${sgStat(BAL.eff.j8.sungRivalNight)}. `}else if(DG()){ap(v,{sung:-6});}}
 if(typeof amOn==="function"&&amOn()?amSendQ(v):roll(BAL.odb.j8.rlRivalNight_2)){r+=sendMaid(v)}/* AG3: her own choice (jagmaid) */
 if(empGive(v,8,"night"))bestow(v,"night");return r}
function sendMaid(a){const m=a.maid;const rise=roll(BAL.rk.maidRise);a.maid=a===S?newMaid(nmNew("maid"),45):{name:nmNew("maid"),loyal:45};if(a===S)S.tonight=null;
 if(rise&&roomFor("consort")){const n=newRival(0);Object.assign(n,drawFace());n.name=freshName();n.rel=0;relAdd(a,n,m.loyal>=BAL.loy.close?BAL.eff.j8.sendMaid[0]:BAL.eff.j8.sendMaid[1]);rivals.push(n);return `Cung nữ ${m.name} của ${NM(a)} hầu thay, được sủng hạnh, phong ${RANKS[0].n} ${n.name}${m.loyal>=BAL.loy.close?" và vẫn nhớ ơn chủ cũ":" và trở mặt với chủ cũ"}. `}
 return `Cung nữ ${m.name} của ${NM(a)} hầu thay một đêm rồi được thả ra cung với chút bạc. `}
/* NIGHT PACE (review/night-ledger-r1, LUẬT SỬA CẢ NHÓM): rules that count RECENT nights were tuned for one night a tuần; with the 10-night
   ledger a tuần holds ≈ BAL.nt.days times as many. ntP() = that factor while the ledger runs (jledger ntPace), else 1. nightLog stays the
   true record (books, evidence, words show real counts); only the RATE rules divide by it: anMonth (Ân fades), j75 favNow / satN. */
function ntP(){try{return typeof ntPace==="function"?ntPace()||1:1}catch(e){return 1}}
function anMonth(p){const F=BAL.anFade;const recent=(p.nightLog||[]).filter(w=>wk()-w<=F.wk).length/ntP();p.an=cl((p.an||0)-Math.max(F.min,F.base-recent*F.night),0,100)}

/* FAKE PREGNANCY ROAD (review/m-fix-3, laws 2/3/4/6a/7, robot M4): ONE set of numbers (BAL.tw.g.fakeX) for the card's whole-road word (j2
   fpRoad), the monthly exposure below and the counter-plays (j22 «Hối lộ Kính sự phòng sửa sổ», «Báo sảy thai»). The book is read for real:
   fpNoRec = no night in nightLog within fakeX.recWk tuần before the day she announced (pregWk) and the book not doctored (khBook); the
   verdict cites the real record (fpBook: how many nights the book holds and how far the last one lies from the announcement). */
function fpX(){return BAL.tw.g.fakeX}
function fpNoRec(p,w){if(!p||p.khBook)return false;const W=w==null?(p.pregWk||0):w;return !(p.nightLog||[]).some(x=>W-x>=0&&W-x<=fpX().recWk)}
function fpCatch(p,nr){const X=fpX();return (p.doctor?X.catchDoc:X.catch)+(nr?X.noRec:0)}
function fpSwapO(p){const X=fpX();return odA(p,X.swap[0]+(p.tamco||0)*X.swap[1]+eyes(p)*X.swap[2])}
/* % the whole road ends well from month pg on: first step o1 (100 when already done) × no exposure in the months left × the month-10 swap */
function fpRoad(p,o1,pg,nr){const q=fpCatch(p,nr)/100,m=Math.max(0,10-(pg||1));return Math.round((o1==null?100:o1)*Math.pow(1-q,m)*fpSwapO(p)/100)}
function fpLast(p,w){const W=w==null?(p.pregWk||0):w;const L=(p.nightLog||[]).filter(x=>x<=W);return {n:L.length,gap:L.length?W-Math.max(...L):null}}
function fpBook(p,w){const r=fpLast(p,w),who=p===S?"ngươi":p.name;return r.n?`Sổ Kính sự phòng ghi ${r.n} đêm thị tẩm của ${who}, đêm cuối cách ngày báo có thai ${r.gap} tuần`:`Sổ Kính sự phòng chưa ghi đêm thị tẩm nào của ${who}`}

/* ================= THE MONTH FOR EVERY CONSORT ================= */
/* PREG-DUE (owner 29/11 ~23:56Z/~23:58Z, CANON OVERWRITE): every pregnancy line reads ONLY «Mang thai N/T tuần» (hidden, to her: «Giấu thai N/T tuần»).
   One core (law 4): T = BAL.preT.termM × tuần a month (TUAN); N = tuần of the term so far, on the same month count the birth uses (p.preg), so T − N = tuần left. */
function pregTermM(){return BAL.preT.termM}/* the last month of a full term; the birth comes when the month count reaches termM + 1 (j8 pregMonthP, jkh, jagacts3, jagacts, jts read this) */
function pregTermW(){return pregTermM()*TUAN.length}
function pregWkN(p){p=p||S;if(!p||!p.preg)return 0;const t=((S&&S.tuan)||0)+1;if(p.khOd&&p.preg>=pregTermM())return pregTermW()+t;/* jkh overdue: the month count waits a month; N runs on past T («quá ngày») */return (p.preg-1)*TUAN.length+t}
function pregNT(p){return `${pregWkN(p)}/${pregTermW()} tuần`}
function pregLab(p,hid){p=p||S;if(hid==null)hid=!!(p&&p.hidden&&!p.fake);return hid?"Giấu thai":"Mang thai"}
function pregTxt(p,hid){p=p||S;return p&&p.preg?`${pregLab(p,hid)} ${pregNT(p)}`:""}
function pregMonthP(p){if(!p.preg)return"";p.preg++;const me=p===S;
 if(p.fake){const noRec=fpNoRec(p);
  if(!me&&noRec&&roll(fpX().npcExit*(p.tamco||0))){p.preg=0;p.fake=0;p.hidden=false;ap(p,{sung:-fpX().exitSung});return `${p.name} báo sảy thai. `}/* two-way: her «Báo sảy thai» (j22) */
  if(roll(fpCatch(p,noRec))){const why=noRec?`${fpBook(p)}: tháng thai không khớp sổ, giả mang thai bị lật tẩy, tội khi quân`:"Giả mang thai bị thái y khác bắt mạch phát hiện, tội khi quân";if(me){deathSentence(why);return""}deathSentence(p,why);return `${p.name} giả mang thai bị lật tẩy. `}
  if(p.preg>pregTermM()){p.preg=0;p.fake=0;if(roll(fpSwapO(p)))return (me?"Đêm “lâm bồn”, bà đỡ lén đưa vào một hài nhi từ ngoài cung. ":"")+birthP(p,true);if(me){deathSentence("Tráo con bị bắt quả tang, tội khi quân");return""}deathSentence(p,"Tráo con bị bắt quả tang, tội khi quân");return""}
  return""}
 let ev="";if(p.preg===BAL.preT.hideM+1&&p.hidden){/* PREG-CARD law 4: the belly shows when the month count passes BAL.preT.hideM */p.hidden=false;if(me)ghenAll(BAL.ghen.preg,"ngươi mang long thai");ev+=me?"Bụng đã lộ, cả cung biết ngươi có thai. ":`${p.name} có thai đã lộ (${pregTxt(p,false)}). `}
 if(p.preg<=pregTermM()){let risk=(p.preg<=3||p.preg>=7?6:2)*(typeof BAL==="object"&&BAL.mort&&BAL.mort.on?BAL.mort.birth.misX:1)+(p.suc<BAL.pgRisk.lowSucAt?BAL.pgRisk.lowSuc:0);{const ax=p.anthai?BAL.gthai.anX:1,cx=typeof pgCareX==="function"?pgCareX(p):1;risk*=cx>1?ax*cx:Math.min(ax,cx)}/* E2-N3-THAI-3 (RV-E2-9 FAIL 1): an thai (BAL.gthai.anX) and an honest ngự y (BAL.pgRd.care riskX) do not multiply — the stronger counts; a bought one (badX) still worsens */
  if(roll(risk)){p.preg=0;p.hidden=false;const gMs8b=spGot({suc:-BAL.pgRisk.misSuc},null,p).suc;/* RV-MAIN-1 F1 */p.misN=(p.misN||0)+1;ev+=me?`${pregLostPre(p)}<span class="r">Ngươi động thai, sảy mất đứa bé.</span> Sức ${affTxt(gMs8b)}. `:`${p.name} động thai, sảy mất đứa bé. `}return ev}
 p.preg=0;p.hidden=false;return ev+birthP(p,false)}
/* childbirth risk: 1 base, +3 if Sức<40, +0.5 per year over 30; physician -2, Y thuật 2+ -1.5, an thai -1; floor 0.5 */
function birthP(p,fake){const me=p===S;
 if(!fake&&roll(birthRisk(p))){if(me){die("Khó sinh, băng huyết mà chết");return""}p.alive=false;dieMk(p,"birth");if(p.queen)p.queen=false;return `<span class="r">${p.name} khó sinh, băng huyết mà chết.</span> `}
 let ev="";
 if(!fake){let plot=p.catplot?byKey(p.catplot):null;p.catplot=null;
  if(!plot){const bad=others(p).filter(x=>x!==S&&rel(x,p)<=netTh(x,"ky")&&(x.malice>50||(p===S&&x.ghen>=60)));const bp=bad.length?npcWhy("birthPlot",{p,bad},()=>roll(npw1B("j8").birthP)):null;if(bp)plot=bp.who}
  if(plot&&(plot===S||plot.alive)){if(roll(oSee(p,true))){evA(p,plot,BAL.eff.j8.evBirthP);relAdd(plot,p,BAL.eff.j8.birthP);ev+=me?`Bà đỡ do ${plot.name} cài vào định tráo hài nhi bằng một con mèo lột da. Người của ngươi bắt quả tang: thêm ${balAb(BAL.eff.j8.evBirthP)} chứng cứ. `:`Bà đỡ do ${NM(plot)} cài vào cung ${p.name} bị bắt quả tang. `}
   else{punPlus(p,{danh:BAL.eff.j8.danhBirthP,sung:BAL.eff.j8.sungBirthP},()=>punish(p,"bị đồn sinh ra yêu vật",2));return ev+(me?`<span class="r">Ngươi tỉnh lại thì bên cạnh là một con mèo chết lột da. Cả cung đồn ngươi sinh ra yêu vật.</span> Danh ${balSg(BAL.eff.j8.danhBirthP)} · ${sgOf(p,BAL.eff.j8.sungBirthP)}. Đứa trẻ không rõ tung tích. `:`<span class="r">${p.name} lâm bồn, bên cạnh chỉ có một con mèo chết lột da; cả cung đồn nàng sinh yêu vật.</span> `)}}}
 const n=!fake&&roll(BAL.odb.j8.rlN)?2:1;if(n===2)ev+=me?`<b class="g">Song thai!</b> `:`${p.name} sinh đôi. `;let up=false;
 for(let i=0;i<n;i++){const k=mkKid(R(2)?"m":"f",0);p.kids.push(k);
  if(k.sex==="m"){ev+=me?`<b class="g">Ngươi sinh hạ ${k.name}.</b> `:`${p.name} sinh hạ ${k.name}. `;if(me)ghenAll(BAL.ghen.son,"ngươi sinh hoàng tử");if(!up&&rkOf(p)<6){up=true;if(typeof promoReward==="function")ev+=promoReward(p,p.kids.filter(x=>x.sex==="m").length===1?"son1":"son");else{if(me)S.rank++;else p.rank++;p.lastPromo=S.turn;ev+=`${me?"Được":p.name+" được"} tấn phong ${rkName(p)}. `}}ap(p,{sung:10,danh:10,th:15});S.emp.mood=0;p.bonusPay=(p.bonusPay||0)+20;if(roll(BAL.odb.j8.rlBirthP))bestow(p,"son")}
  else{ev+=me?`Ngươi sinh hạ ${k.name}. `:`${p.name} sinh hạ ${k.name}. `;if(me)ghenAll(BAL.ghen.girl,"ngươi sinh công chúa");if(!up&&rkOf(p)<6&&typeof promoReward==="function"&&!(n===2&&i===0)){up=true;ev+=promoReward(p,"dau")}ap(p,{sung:5,danh:4});p.bonusPay=(p.bonusPay||0)+10;if(roll(BAL.odb.j8.rlBirthP_2))bestow(p,"dau")}}
 return ev}
/* months between decrees grow with rank: 3 up to Tần, then 5, 7, 9 */
/* months between decrees by rank: BAL.promo.gap[rank] (law 4; was the typed formula r<3?3:3+(r-2)*2; key name as review/bal-ranks-law4) */
function promoGap(r){const G=BAL.promo.gap;return G[Math.max(0,Math.min(G.length-1,r|0))]}
/* promo-stack-lr4: the kỳ sắc phong rule is live (jpromob + jexam on) → the monthly gap no longer gates a promotion */
function pbKyOn(){try{return typeof pbKyRow==="function"&&!!BAL.promoR&&typeof exOn==="function"&&!!exOn()}catch(e){return false}}
function promoReqP(p){if(rkOf(p)>=7||!rkRow(rkOf(p)))return[];/* RANK-READ: no rank = no promotion road (never RANKS[undefined+1]) */const r=rkOf(p),nx=RANKS[r+1],L=[];const me=p===S,qq=queenP();
 if(p.out)return[[false,"Đang ở lãnh cung"]];L.push([p.sung>=nx.s,`Sủng ${p.sung} (cần ${nx.s})`],[p.danh>=nx.d,`Danh ${p.danh} (cần ${nx.d})`]);
 /* promo-stack-lr4 (OD 24/11 ~09:20Z «Kỳ sắc phong theo dịp lễ», canon overwrite; MAIN 167): the kỳ row (pbKyRow below) REPLACES the old monthly
    «Cách lần sắc phong trước N tháng» row; that row stays only as the rollback path when the kỳ rule is off (no BAL.promoR / exam system off) */
 if(!pbKyOn())L.push([S.turn-p.lastPromo>=promoGap(r),`Cách lần sắc phong trước ${S.turn-p.lastPromo} tháng (cần ${promoGap(r)})`]);
 const qBlock=qq&&qq!==p;
 if(qBlock&&r+1>=2&&r+1<7){const qb=qBlockAt(p);L.push([p.hh>qb||p.th>=netTh("th","than2"),`Hoàng hậu không chặn (Hoàng hậu ${p.hh}, cần trên ${qb}; hoặc Thái hậu ${netTh("th","than2")})`])}
 if(has("hieuthao"))L.push([p.th>=0,`Hoàng thượng hiếu thảo: Thái hậu không được ghét ${me?"ngươi":"nàng"} (Thái hậu quý ${me?"ngươi":"nàng"} ${p.th}, cần từ 0)`]);
 if(r+1===7){const N=hhNeed(p),tn=N.th,nd=N.duc,sn=N.sons;L.push([S.turn>=(p.seatBan||0),p.seatBan>S.turn?`Vừa tố Hoàng hậu, bị nghi tranh ngôi (còn ${p.seatBan-S.turn} tháng)`:"Không bị nghi tranh ngôi"],[!qq,"Ngôi Hoàng hậu bỏ trống"],[p.th>=tn,sn?`Có hoàng tử: Thái hậu quý ${me?"ngươi":"nàng"} ${p.th} (cần ${tn})`:`Chưa có hoàng tử: Thái hậu phải hết lòng, quý ${me?"ngươi":"nàng"} ${p.th} (cần ${tn})`],[p.duc>=nd,`Đức ${p.duc} (cần ${nd}${N.heir?", mẹ Thái tử":""})`])}
 else if(r+1>=5)L.push([p.hh>netHh("ghet")||p.th>=netTh("th","than")||!qBlock||(facOf(p)&&facStr(facOf(p))>=BAL.hiOppFac),`Hoàng hậu không phản đối, hoặc Thái hậu ${netTh("th","than")}, hoặc phe mạnh (thế lực ${BAL.hiOppFac})`]);
 if(typeof pbKyRow==="function"){const k=pbKyRow(p);if(k)L.push(k)}/* promo-build: the ordinary road is looked at only in a kỳ sắc phong (jpromob) */
 if(p.confined)L.push([false,`Đang cấm túc (${p.confined} tháng)`]);return L}
function promoReq(){return promoReqP(S)}
/* the Hoàng hậu block bar of p now: her deep-dislike level netThK(Hoàng hậu,"ghet","deep") (ROW 9 r3; was the BAL copy qBlockHh −40), eased by BAL.qBlock.ease per month waited past BAL.qBlock.after since her last decree (same for everyone) */
function qBlockAt(p){const B=BAL.qBlock,w=S.turn-((p&&p.lastPromo)||0);return netThK(hhHolder(),"ghet","deep")-(B?B.ease*Math.max(0,w-B.after):0)}
/* the vacant seat is contested: every eligible consort (Quý phi and above) weighs in by favour, Thái hậu, sons and name */
/* the seat weighs sons, the clan behind her, Thái hậu, name, rank (same for everyone) */
function seatW(p){const dad=p.dad||40;return 30+Math.min(3,sonsOf(p).length)*15+Math.max(0,p.th||0)/5+(p.danh||0)/6+dad/2+(rkOf(p)>=6?10:0)}
function seatRivals(p){const L=liveRivals(false).filter(v=>v!==p&&v.rank>=5&&!v.confined&&!v.out);if(p!==S&&S.rank>=5&&!S.confined&&!S.out&&promoReqP(S).every(x=>x[0]||/Cách lần/.test(x[1])))L.push(S);return L}
function promoteP(p){if(rkOf(p)>=7||!promoReqP(p).every(x=>x[0]))return"";const me=p===S;p.lastPromo=S.turn;
 if(rkOf(p)===6)return"";
 if(false){const R2=seatRivals(p);if(R2.length){const tot=R2.reduce((s,v)=>s+seatW(v),seatW(p));if(!roll(100*seatW(p)/tot)){const w=R2.sort((a,b)=>seatW(b)-seatW(a))[0];if(S.rank>=7)return"";if(w===S){S.rank=7;S.justCrowned=1;S.lastPromo=S.turn;ghenAll(BAL.ghen.rankUp,"ngươi được tấn phong");if(qOn())rivals[0].queen=false;return `<b class="g">Thánh chỉ: lập ${S.name} làm Hoàng hậu, chủ trì lục cung.</b> `}w.rank=6;w.queen=true;rivals.splice(rivals.indexOf(w),1);rivals.unshift(w);return `<b>Thánh chỉ: lập ${w.name} làm Hoàng hậu</b>${me?"; ngươi lỡ ngôi trung cung":""}. `}}}
 if(me){S.rank++;ghenAll(BAL.ghen.rankUp,"ngươi được tấn phong");fx("gold");if(empGive(S,35,"promo"))bestow(S,"promo");if(S.rank===7){if(qOn())rivals[0].queen=false;return `<b class="g">Thánh chỉ: lập ${S.name} làm Hoàng hậu, chủ trì lục cung.</b> `}return `<b class="g">Thánh chỉ: tấn phong ${S.name} làm ${meRankN()}.</b> `}
 if(p.rank+1>=7){if(S.rank>=7)return"";p.rank=6;p.queen=true;const i=rivals.indexOf(p);rivals.splice(i,1);rivals.unshift(p);return `<b>Thánh chỉ: lập ${p.name} làm Hoàng hậu.</b> `}
 p.rank++;if(empGive(p,35,"promo"))bestow(p,"promo");return `${p.name} được tấn phong ${RANKS[p.rank].n}. `}
function promote(){return promoteP(S)}
function birth(fake){return birthP(S,fake)}
function pregMonth(){return pregMonthP(S)}
function maidMonthP(p){if(!p.maid)p.maid=maidMk(p);const m=p.maid;m.loyal=cl(m.loyal-BAL.eff.j8.loyalMaidMonthP,0,100);if(m.loyal>=BAL.loy.warn||!npcWhy("maidSell",{m,p},()=>roll(BAL.ag.why.j8.sellP)))return"";/* sellP = the old monthly chance a buyer reaches the disloyal maid; cd only after a sale */const pool=others(p).filter(x=>!x.coop)/* E44i T9 (law 6c + 1): a co-op friend entry is a player seat, never the NPC buyer (as jsteal stEligible, jky, npwAsk) */;if(!pool.length)return"";
 const pr=x=>Math.round(-BAL.tw.maid.bac*econSchemeMul(x,p));/* two-way law: buying a maid costs the player's price (Mua người trong cung nàng, Dùng bạc, same rank/guard multiplier); an NPC who cannot pay does not buy */const a=mindPickBy(pool.filter(x=>(x.bac||0)>=pr(x)),x=>Math.max(BAL.mind.pick.j8buy.floor,BAL.mind.pick.j8buy.top-rel(x,p))*mindW(x,"bribe"),null);/* npc-mind: was ARGMIN rel */if(!a)return"";ap(a,{bac:-pr(a)});const me=p===S;let ev;
 if(p.schemes>0){const gMm=spGot({danh:-10},null,p);evA(a,p,BAL.eff.j8.evMaidMonthP);relAdd(a,p,BAL.eff.j8.maidMonthP);ev=me?`<span class="r">${m.name} bị ${a.name} mua chuộc, đem chuyện ngươi bày mưu hại người kể ra ngoài.</span> Danh ${affTxt(gMm.danh)}. `:`Cung nữ của ${p.name} bị ${NM(a)} mua chuộc, khai ra mưu kế của chủ. `;punish(p,"bị cung nữ tố giác mưu kế",2)}
 else{/* IT05 (law 6c REAL OBJECTS, OD:L1313): the bought maid takes a REAL piece out of her chest to the one who bought her (jlost case "held":
   it sits in the buyer's chest, traceable, recoverable: Đòi lại / Báo Cung Chính ti / Tâu Hoàng thượng). Nothing worth taking → she takes silver, and the text says silver. */
  const c=typeof maidTheft==="function"?maidTheft(p,a,m):null;
  if(c){const nm=loNm(c.k);ev=me?`<span class="r">${m.name} bị ${a.name} mua chuộc, lấy trộm ${nm} trong rương ngươi đem dâng nàng rồi bỏ trốn.</span> ${nm} nay nằm trong rương ${a.name}: Tư trang › Việc › Đồ thất lạc. `:`Cung nữ của ${p.name} bị ${NM(a)} mua chuộc, lấy trộm ${nm} bỏ trốn. `}
  else{const g=Math.min(BAL.eff.j8.maidStealBac,p.bac);ap(p,{bac:-g});ap(a,{bac:g});ev=me?`<span class="r">${m.name} bị ${a.name} mua chuộc, lấy trộm bạc của ngươi rồi bỏ trốn.</span> Bạc -${g}. `:`Cung nữ của ${p.name} bị ${NM(a)} mua chuộc, trộm bạc bỏ trốn. `}}
 if(me){S.maid=newMaid(nmNew("maid"),BAL.cmaid.newLoy);return ev+`Nội vụ phủ đưa cung nữ ${S.maid.name} đến hầu thay (thiện cảm ${S.maid.loyal}). `}
 p.maid={name:nmNew("maid"),loyal:40};return eyes(S)>=3?ev:""}
function maidMonth(){return maidMonthP(S)}
/* CHILD ILLNESS WITH A SIGN (ILLNESS-CURE r3, MAIN 185 Q3; numbers BAL.kidIll, law 4): the first illness hit on a well child never kills — she is left ốm
   (k.kIll, Sức khỏe ≥ BAL.kidIll.floor) and her mother gets the sign (her own child: the card, jillcure); only a child already ốm can die of the next hit
   (BAL.kidIll.worse a month, never the month she fell ill). Every child-illness path runs here: kidsMonth, the đậu mùa epidemic (j13), the fever event (j7 kidHurt). */
function kidIllDmg(p){const H=BAL.kidIll.hit;const d=H.lo+R(H.r);const doc=p===S?S.doctor:(p&&p.alive!==false&&!p.out&&p.doctor);return doc?Math.round(d/2):d}
function kidIllHit(p,k,d,sk){if(!k||!k.alive)return"";const me=p===S;
 if(!k.kIll){k.hp=Math.max(Math.min(k.hp,BAL.kidIll.floor),k.hp-d);k.kIll={t:S.turn,n:sk};if(me)S.kidAlarm=k.name;return me?`<span class="r">${k.name} ${sk}.</span> Sức khỏe còn ${k.hp}. `:""}
 k.hp-=d;k.kIll.n=sk;if(k.hp<=0){k.kIll=null;return kidDie(k,`${sk} rồi không qua khỏi`,me)}if(me)S.kidAlarm=k.name;return me?`<span class="r">${k.name} ${sk}, bệnh trở nặng.</span> Sức khỏe còn ${k.hp}. `:""}
/* a medicine road for a child (Xin thuốc / Cầu xin ngự y / Chữa bệnh / Thức trông, hers and the NPC mothers'): Sức khỏe up; an illness of the ILL book (jface) gets the same cure roll as hers (j13 treat, BAL.illCure.way) */
function kidCure(k,up,way){if(!k)return"";k.hp=Math.min(100,k.hp+up);let t="";if(typeof illOf==="function"&&illOf(k)&&typeof treat==="function")t=treat(k,way||"vien");if(k.kIll&&k.hp>=BAL.kidIll.well)k.kIll=null;return t}
function kidsMonth(){let ev="";const K=BAL.kidIll;const moms=[[S,S.kids]].concat(worldOn()?rivals.map(v=>[v,v.kids]):[]);/* NPC kids: host only */
 for(const [p,ks] of moms)for(const k of ks)if(k.alive){k.hp=Math.min(100,k.hp+BAL.eff.j8.hpKidsMonth+(k.kIll?K.heal||0:0));
  if(k.kIll&&k.hp>=K.well){k.kIll=null;if(p===S)ev+=`${k.name} đã khỏi bệnh. `;continue}
  if(k.kIll){if(k.kIll.t!==S.turn&&roll(K.worse))ev+=kidIllHit(p,k,kidIllDmg(p),k.kIll.n);continue}
  if(roll((k.age<K.ch.youngAge?K.ch.young:K.ch.old)*(1+(S.storms||0)*K.ch.storm)))ev+=kidIllHit(p,k,kidIllDmg(p),pick(["lên đậu mùa","sốt cao co giật","mắc kiết lỵ","nhiễm phong hàn nặng"]))}
 return ev}
/* rival AI: the same acts as the player, picked by want */
function pickTarget(v){const L=others(v);if(!L.length)return null;const w=L.map(t=>1+hostility(v,t));let r=Math.random()*w.reduce((a,b)=>a+b),i=0;while(r>w[i]&&i<w.length-1){r-=w[i];i++}return L[i]}
/* what her spies see between two other people (owner 11/15 16:55Z "why is a hairpin gift evidence?"): only a MISDEED is evidence
   (poison, musk, charms, framing, bribes, planting, rumours, a tainted gift…); a plain gift, a visit, a quarrel is news only.
   Evidence gets its own line from j78 with its source ("nguồn: tai mắt của ngươi thấy tận mắt"); nothing is glued to the next event. */
const SEEN_BAD=kRx("(?<![\\p{L}])(độc|xạ hương|bùa|hình nhân|vu oan|vu cáo|vu khống|hối lộ|đút lót|cài|lén|tráo|ám hại|hãm hại|làm hại|hại|tung tin|tin đồn|đồn|xô ngã|đẩy|giấu|trộm|giả mạo|tư thông|âm mưu|mưu|kết bè|nói xấu|xúi|phá|cắt xén|bôi nhọ|ám toán|cướp|bán đứng|uy hiếp|tống tiền|bỏ thuốc|ngáng|gièm|chèn ép|bắt nạt|đe dọa|dọa|khai man|phao tin|làm nhục|tố giác|cáo giác|bị lộ|bị bắt|đồ có vấn đề)(?![\\p{L}])","iu");
function seenBad(txt){return SEEN_BAD.test(String(txt||"").replace(/<[^>]+>/g,""))||(/tặng|dâng/.test(String(txt||""))&&!!window.__giftTaint)}
function seenNPC(v,t,txt){const bad=seenBad(txt);window.__giftTaint=0;if(!txt)return"";if(t===S||v===S)return txt;if(roll(BAL.odb.j8.rbSeenNPC+eyes(S)*6)){if(!bad)return `Tai mắt thấy: ${txt}`;evA(S,v,BAL.eff.j8.evSeenNPC);return""}return""}
function npcMonthly(v){let ev="";const cost=k=>artFee(v.arts[k]);const agd=window.agDOn&&agDOn();/* AG-ALL: study / shop / gifts / ally / favour are the day plan's choices (jagacts) */
 if(!agd&&roll(BAL.odb.j8.rlNpcMonthly)){const k=pick(Object.keys(v.arts));if(v.arts[k]<5&&(v.bac>=cost(k)||v.suc>=40)){/* the same lesson as hers: teacher (bạc) 1–3, alone 1; points through the one course ladder (addArtP → jbalcore crsPush, review/balance-core) */if(v.bac>=cost(k)){ap(v,{bac:-cost(k),suc:-10});addArtP(v,k,1+R(3))}else{ap(v,{suc:-15});addArtP(v,k,1)}}}
 if(!agd&&roll(BAL.odb.j8.rlNpcMonthly_2)&&S.shop.length){const k=pick(S.shop);if(IT[k]&&v.bac>=itm(k).pr+20&&(!itm(k).il||v.malice>60))buy(v,k)}
 if(!(typeof haOn==="function"&&haOn())&&v.malice>60&&roll(BAL.odb.j8.rlNpcMonthly_3)&&v.bac>=45&&!v.inv.some(e=>e.t)){buy(v,"tuithom");taintItem(v,v.inv.length-1,v.inv.some(e=>e.k==="xahuong")?"xa":"bua")}
 npcCourt(v);if(!agd&&roll(BAL.odb.j8.rlNpcMonthly_4)){const ok=e=>e&&IT[e.k]&&itm(e.k).gv&&!e.t;if(v.inv.findIndex(ok)>=0){const t=roll(BAL.odb.j8.rlT)?"emp":"th";/* law 1: the piece by what she knows of t (jmind giftPickIx), as the agent cx:gift */const i=typeof giftPickIx==="function"?giftPickIx(v,t,ok):v.inv.findIndex(ok);if(i>=0)giveTo(v,t,i)}}
 if(!agd&&roll(BAL.odb.j8.rlNpcMonthly_5)&&roll(odA(v,55+v.sung/5+mm())))ap(v,{sung:3});
 if(!S.thDead&&roll(BAL.odb.j8.rlNpcMonthly_6))twDo(v,null,"thTH");
 if(qOn()&&!v.queen&&roll(BAL.odb.j8.rlNpcMonthly_7))twDo(v,queenP(),"thHH");
 if(!agd&&roll(BAL.odb.j8.rlNpcMonthly_8)){const fr=others(v).filter(t=>rel(v,t)>=netTh(v,"quen")&&(t===S||t.alive));if(fr.length&&v.bac>=BAL.actBac.ally){const t=pick(fr);const s=ACT.ally.f(v,t);if(t===S)ev+=s}}
 if(!agd&&roll(BAL.odb.j8.rlNpcMonthly_9)&&v.inv.some(e=>!e.h&&(itm(e.k).tg||[]).includes("rv"))){const t=pick(others(v));const okR=e=>!e.h&&(itm(e.k).tg||[]).includes("rv");const i=typeof giftPickIx==="function"?giftPickIx(v,t,okR):v.inv.findIndex(okR);/* law 1: giftPickIx (no known dislike, a known like first) */if(i>=0)if(rel(v,t)>0||t===S&&v.rel>=netTh(v,"quen"))ev+=seenNPC(v,t,giveTo(v,t,i))}
 /* an NPC may hold a piece that is not an IT item (a dress piece of WD_ITEMS, a co-op merged piece): skip it, never crash the month (co-op week stalled: coop-e2e) */v.inv.forEach((e,i)=>{const it=e&&IT[e.k];if(it&&it.sl&&!e.w&&!e.h&&(it.rk<=rkOf(v)||hasT(v,"Kiêu ngạo")))wear(v,i)});
 const ui=v.inv.findIndex(e=>!e.h&&(IT[e.k]||{}).use&&!e.t&&(v.suc<60||(itm(e.k).ant&&v.preg)));if(ui>=0)useItem(v,ui);
 const ci=v.inv.findIndex(e=>!e.h&&(IT[e.k]||{}).dr&&(IT[e.k]||{}).rk<=rkOf(v));if(ci>=0&&!(v.dress&&v.dress.until>S.turn))useItem(v,ci);
 if(npcWhy("giftCheck",{v}))inspect(v);if(!v.fakeIll&&!illOf(v)&&npcWhy("fakeIll",{v}))twDo(v,null,"fakeIll");
 if(!v.preg&&!sonsOf(v).length&&npcWhy("fakePreg",{v}))twDo(v,null,"fakePreg");
 if(v.preg&&v.hidden&&v.preg>=2&&v.tamco<55&&roll(BAL.odb.j8.rlNpcMonthly_10))twDo(v,null,"announce");/* PREG-SEQ: the deed itself writes the palace news (jtwoway announce → pregNews) */
 return ev}
function rivalsTurn(){const live=liveRivals(true);let ev="";
 for(const v of live){if(!v.alive||v.out)continue;spAdd(v,"sung",R(3)-1);if(v.block)v.block--;
  if(S.sung>v.sung-10&&!v.queen&&roll(BAL.odb.j8.rlRivalsTurn))affAdd(v,S,-BAL.ghetHit.favour);if(v.queen&&S.rank>=4&&roll(BAL.odb.j8.rlRivalsTurn_2))affAdd(v,S,-BAL.ghetHit.favour);
  if(S.sac>75){window.opGStand=1;try{ghenUp(v,1,"thấy nhan sắc ngươi hơn người",S)}finally{window.opGStand=0}}/* review/oan-pace-ghen: a STANDING cause (her looks, every day) is not a new cause: it does not restart the «left alone» count */v.ghen=cl(v.ghen-ghenCool(v),0,100);v.pg=Math.max(0,v.pg-(typeof pgCool==="function"?pgCool(v):1))/* review/oan-pace-ghen: her jealousy fades by the same rule (law 1) */;
  if(v.queen&&!v.coop/* E44j (c) T9 family: her entry as Hoàng hậu never judges by an NPC roll (a target stays a target: law 1) */&&!(window.agDOn&&agDOn())){const g=mindPickBy(others(v).filter(p=>chOK(v,p)&&rel(v,p)<0),p=>evG(v,p)*BAL.mind.pick.j8ev.ev-rel(v,p)/BAL.mind.pick.j8ev.rel,v);if(g&&roll(BAL.odb.j8.rmRivalsTurn*mindW(v,"punish")))/* npc-mind: was FIRST + flat 35 */{ev+=seenNPC(v,g,judge(v,g));if(S.dead)return ev;continue}}
  const t=pickTarget(v);if(!t)continue;
  let want=((v.malice/100)*(rel(v,t)<0?1:.25)+hostility(v,t)/200)*(rkOf(t)>=rkOf(v)-1||(t===S&&v.ghen>=60)?1:.4);if(t.shield)want*=.5;
  if(roll(want*4)){ev+=seenNPC(v,t,npcAct(v,t));if(S.dead)return ev}}
 if(S.block)S.block--;
 const q=rivals[0];if(qOn()&&R(480)===0){q.alive=false;dieMk(q,"ill");q.queen=false;ev+=`Hoàng hậu ${q.name} băng hà vì bệnh. Ngôi trung cung bỏ trống. `}
if(queenP())S.vacSince=null;
 /* a vacant seat is filled by the Emperor's choice after 3 months of mourning: each week (1 in 8) he weighs every eligible consort, her included (Hoàng quý phi meeting the conditions), by favour, Thái hậu, sons and name */
 if(!queenP()&&S.vacSince==null)S.vacSince=S.turn;
 if(!window.__noOldSeat&&!queenP()&&S.turn-S.vacSince>=BAL.ag.emp.seat.mourn&&(typeof empOn==="function"&&empOn()?empSeat():roll(BAL.odb.j8.rlRivalsTurn_3))){const C=liveRivals(false).filter(v=>v.rank>=5&&!v.confined&&!v.out&&S.turn>=(v.seatBan||0));if(S.rank===6&&!S.out&&promoReqP(S).every(x=>x[0]||/Cách lần|bỏ trống/.test(x[1])))C.push(S);
  /* if the seat stays empty 18 months, the Emperor may raise a daughter of a great house from outside (weight 100) */
  if(S.vacSince==null)S.vacSince=S.turn;const OUT={outsider:1};if(roomFor("consort")&&S.turn-S.vacSince>=18)C.push(OUT);const wt=p=>p===OUT?100:seatW(p);
  if(C.length){let w=C[0];if(typeof empOn==="function"&&empOn())w=empSeatPick(C,wt);else{const tot=C.reduce((s,p)=>s+wt(p),0);let r=Math.random()*tot;for(const p of C){r-=wt(p);if(r<=0){w=p;break}}}
   if(w===OUT){const n=newRival(7,true);Object.assign(n,drawFace());n.rank=6;n.queen=true;n.dad=80;rivals.unshift(n);ev+=`<b>Thánh chỉ: rước ${n.name}, con gái danh môn, vào cung lập làm Hoàng hậu.</b>${C.includes(S)?" Ngươi lỡ ngôi trung cung.":""} `}else
   if(w===S){S.rank=7;S.justCrowned=1;S.lastPromo=S.turn;ghenAll(BAL.ghen.rankUp,"ngươi được tấn phong");ev+=`<b class="g">Thánh chỉ: lập ${S.name} làm Hoàng hậu, chủ trì lục cung.</b> `}else{w.rank=6;w.queen=true;rivals.splice(rivals.indexOf(w),1);rivals.unshift(w);ev+=`<b>Thánh chỉ: lập ${w.name} làm Hoàng hậu, chủ trì lục cung.</b>${C.includes(S)?" Ngươi lỡ ngôi trung cung.":""} `}}}
 if(liveRivals(true).length<4&&roomFor("consort")&&npcWhy("empAsk")){const n=newRival(R(3));Object.assign(n,drawFace());rivals.push(n);ev+=`Đợt tuyển tú mới: ${n.name} vào cung, phong ${RANKS[n.rank].n}. `}
 return ev}
function rivalsMonth(){let ev="";
 for(const v of liveRivals(true)){if((S.storms||0)&&roll(BAL.odb.j8.rmRivalsMonth*S.storms)){ap(v,{suc:-15});}if(v.confined)v.confined--;if(v.shield)v.shield--;if(v.pray)v.pray--;if(v.fert)v.fert--;v.anthai=0;
  itemMonth(v);ev+=seenNPC(v,v,"")||"";const pm=pregMonthP(v);if(pm)ev+=pm;if(!v.alive||v.out)continue;anMonth(v);if(!v.coop)ev+=npcMonthly(v)/* E44j (c) T9 family (law 1 + 6c): her entry's month (study, buy, use / wear her pieces, gifts, deeds) is her own seat's, never an NPC roll on the host: useItem here used up her piece → b4Ops «rm gone» */;ev+=maidMonthP(v);
  if(v.duc>=BAL.ducLv.up)spAdd(v,"th",1);else if(v.duc<BAL.ducLv.down)v.th=cl(v.th-1,-100,100);ev+=promoteP(v)}
 /* Thái hậu and the Empress reward or punish, by the same rule for every consort */
 const qq=queenP();
 for(const p of consorts()){if(p!==S&&(!p.alive||p.out))continue;
  if(!S.thDead&&p.th>=netTh("th","than")&&!(window.agDOn&&agDOn())&&roll(BAL.odb.j8.rlRivalsMonth)){const k=pick(BAL.ag.th.items);/* one list with the NPC Thái hậu (jagacts th:gift) */invAdd(p,{k,from:"th"});try{if(typeof giftTaste==="function")giftTaste("th",p,{k})}catch(e){}if(p===S)Q.push({t:"Thái hậu ban thưởng",who:pTH(),h:`<p>Đức Thọ cung sai người mang đến <b>${itm(k).n}</b>.</p><p class="past">${itm(k).d}</p>${typeof grNote==="function"?`<p>${grNote(itm(k).n)}</p>`:""}`});else log(`Thái hậu ban ${itm(k).n} cho ${p.name}.`)}
  if(qq&&qq!==S&&qq!==p&&p.hh<=netThK(qq,"ghet","deep")&&!(window.agDOn&&agDOn())&&roll(BAL.odb.j8.rlRivalsMonth_2)){const i=p.inv.findIndex(e=>(IT[e.k]||{}).kd==="Trang sức"&&!e.h);if(i>=0){const n=confJewel(qq,p)/* two-way: the same core as hers (empAct conf); row 12 r4: held + warned by the gate on her */;if(n)ev+=p===S?`<span class="r">Hoàng hậu sai người tịch thu ${n} của ngươi, trách ngươi xa xỉ.</span> `:"";if(n&&p!==S)log(`Hoàng hậu tịch thu ${n} của ${p.name}.`)}}
  if(qq&&qq!==S&&qq!==p&&p.hh>=netTh(qq,"than2")&&!(window.agDOn&&agDOn())&&roll(BAL.odb.j8.rlRivalsMonth_3)&&(qq.bac||0)>=-BAL.tw.reward.bac){/* two-way: the same Ban thưởng as hers (empAct reward): her bạc, relation +20, regard +10, Danh +3 */ap(qq,BAL.tw.reward);relAdd(qq,p,BAL.tw.g.reward[0]);spAdd(p,"hh",BAL.tw.g.reward[1]);const gRw=spGot({danh:BAL.tw.g.reward[2]},null,p);if(p===S)ev+=`Hoàng hậu ${qq.name} ban thưởng cho ngươi. Danh ${affTxt(gRw.danh)}. `}
  if(npcWhy("raid",{p},()=>roll(npw1B("j8").raidGo))){const s=search(p);if(s)ev+=p===S||eyes(S)>=2?s:""}}
 return ev}
function festival(title,k,lbl){const C=consorts();if(C.length<2)return"";const art=p=>k==="sac"?artOE(p,"vu"):(artOE(p,"cam")+artOE(p,"thi"))/2;
 const sc=C.map(p=>(k==="sac"?effSac(p):p[k])+art(p)+R(wet()?40:30)+(wet()&&k==="sac"?-artOE(p,"vu")/2:0));const wi=sc.indexOf(Math.max(...sc)),w=C[wi];
 const gFe=spGot({sung:BAL.eff.j8.festSung,danh:BAL.eff.j8.festDanh},null,w);if(empGive(w,50,"contest"))bestow(w,"contest");if(typeof ctnWin==="function")ctnWin(w,title)/* D3 (jctn) */;
 if(w===S){ghenAll(BAL.ghen.festival,"ngươi nổi bật trong ngày hội");return `<span class="g">${title}: ${lbl} của ngươi át cả hậu cung, Hoàng thượng ban thưởng.</span> ${sgStat(BAL.eff.j8.festSung)} · Danh ${affTxt(gFe.danh)}. `}
 const gRm23=spGot({danh:BAL.eff.j8.danhFestival});return `<span class="r">${title}: ${w.name} chiếm hết phong quang, ngươi lu mờ.</span> Danh ${affTxt(gRm23.danh)}. `}
function artW2(p,k){const l=p.arts[k];return l*(((["cam","ky","thi","hoa"].includes(k)&&has("trongtai"))||(k==="vu"&&has("mesac")))?2:1)}

/* ================= PLAYER-SIDE UI for acts and items ================= */
function wk2(){return 0}
function doAct(i,k){const v=rivals[i],a=ACT[k];const hk=typeof harmK==="function"?harmK(v,k):BAL.time.cost.harm;if(!v||!a||!can(hk)||S.dead||Q.length||!v.alive||v.out||!a.ok(S,v))return;
 if(k==="gift"&&typeof giftToGo==="function"){giftToGo(v);render();return}/* F-LAW2-GIFT: one tap, the piece giftToPick names */
 if(k==="plant"||k==="gift"){pushDil(mkP(k==="plant"?"plantpick":"giftpick",{v:v.id}),k==="plant"?"Cài đồ vào rương":"Tặng quà");render();return}
 const fz=ACTFZ&&ACTFZ.k===k?ACTFZ.o:actOdds(S,v,k);/* the odds she saw, read before the spend (j9 fzRun); from the card game (jsgame sgRun) = its result odds */
 /* parallel time (jptime): a deed done by a SENT servant — she pays the order, the servant goes, the deed lands at the due khắc */if(typeof ptHarmSend==="function"&&ptHarmSend(v,k,fz)){spend(hk);render();return}spend(BAL.time.cost.harm);const r=fzRun(fz,k,()=>runAct(S,v,k));if(r)log(r);render()}
function empAct(i,k){const v=rivals[i];if(!v||S.rank<7||!can(BAL.btn.empAct.k)||S.dead||Q.length)return;let r="";if(k==="cutpay"){spend(BAL.btn.empAct.k);cutPayOn(v,1,S);relAdd(S,v,BAL.eff.j8.empAct);log(`Ngươi sai Nội vụ phủ khất bổng lộc của ${v.name} tháng tới.`);render();return}
 if(k==="judge"){if(!chOK(S,v))return;r=judge(S,v)}
 else if(k==="conf"){if(!confJewelN(v))return;const no=evG(S,v)<1&&!vpItems(v).length;let n="",gCf2=0;const gCf1=spGot("danh",()=>{gCf2=spGot("th",()=>{n=confJewel(S,v)})})/* row 12 r4: ONE core for her and the NPC Empress */;if(!n)return;if(no)log(`Tịch thu vô cớ: Danh ${affTxt(gCf1)}, Thái hậu ${affTxt(gCf2)}.`);r=`Ngươi tịch thu ${n} của ${v.name}.`}
 else if(k==="reward"){if(S.bac<-BAL.tw.reward.bac)return;apply(BAL.tw.reward);relAdd(S,v,BAL.tw.g.reward[0]);spAdd(v,"hh",BAL.tw.g.reward[1]);ap(v,{danh:BAL.tw.g.reward[2]});r=`Ngươi ban thưởng cho ${v.name}.`}
 else if(k==="pardon"){if(!v.confined&&!v.out)return;if(v.out&&!roomFor("consort"))return;if(v.out&&!coldStayOk(v)){log(typeof coldLife==="function"&&coldLife(v)?`${v.name} bị giam lãnh cung chung thân, chỉ minh oan mới ra.`/* RV-163K: chung thân (punish-tier phe) */:`${v.name} mới vào lãnh cung, còn ${coldDaysLeft(v)} ngày nữa mới được ân xá.`);return}if(v.out)coldFree(v);v.confined=0;relAdd(S,v,BAL.eff.j8.empAct_2);apply({duc:BAL.ag.hh.pardonDuc});r=`Ngươi ân xá cho ${v.name}.`}
 else return;spend(BAL.btn.empAct.k);log(r);render()}
function giftTargets(){const L=[["emp","Hoàng thượng"]];if(!S.thDead)L.push(["th","Thái hậu"]);liveRivals(true).forEach(v=>L.push([v.id,(v.queen?"Hoàng hậu ":"")+v.name]));return L}
PEND.giftpick=p=>{const e=S.inv[p.ix!=null?p.ix:-1];const L=p.v!=null?[[p.v,(RV(p.v)||{}).name]]:giftTargets();
 if(p.v!=null){const items=S.inv.map((e,i)=>[e,i]).filter(([e])=>!e.h);return{t:"<p>Chọn món đồ để tặng.</p>",o:items.map(([e,i])=>({n:iname(e)+(e.t?" (đã tẩm)":""),ik:i,fx:{},x:(IT[e.k]||{}).d,go:()=>{spend(BAL.time.cost.give);log(giveTo(S,RV(p.v),i))}})).concat([{n:"Thôi",fx:{}}])}}
 if(!e)return null;return{t:`<p>Tặng <b>${iname(e)}</b> cho ai?</p>`,o:L.map(([id,n])=>({n,fx:{},x:id==="emp"||id==="th"?(e.t?"không thể dâng đồ đã tẩm":giftVal(Object.assign({k:e.k},IT[e.k]),id)>=8?"rất hợp ý":""):"",go:()=>{if((id==="emp"||id==="th")&&e.t)return;spend(BAL.time.cost.give);log(giveTo(S,id==="emp"||id==="th"?id:RV(id),p.ix))}})).concat([{n:"Thôi",fx:{}}])}};
PEND.plantpick=p=>{const v=RV(p.v);if(!v)return null;const items=S.inv.map((e,i)=>[e,i]).filter(([e])=>!e.h);const fx=p.here?{pen:-BAL.actHere.plant,here:1}:null,fz=actOdds(S,v,"plant",fx);/* the odds printed here = the odds rolled (fzRun), read before any spend */
 return{who:pv(v),t:`<p>Sai người lẻn vào cung ${v.name}, cài món gì vào rương nàng?</p><p class="past">${word(oddsCl(fz))} · hỏng: bị bắt, nàng nắm ${balAb(BAL.eff.j8.evPlantItem)} chứng cứ</p>`,o:items.map(([e,i])=>({n:iname(e)+(e.t?" ("+TAINT[e.t].n+")":""),ik:i,fx:{},p:oddsCl(fz)/* law 4: fzRun(fz) */,x:(IT[e.k]||{}).il||(e.t&&TAINT[e.t].il)?"khám ra là có tội":(IT[e.k]||{}).rk>rkOf(v)?"vượt phẩm của nàng":"",go:()=>{spend(BAL.actK);fzRun(fz,"plant",()=>{if(p.here)plantHereGo(v,i);else log(runAct(S,v,"plant",i))})}})).concat([{n:"Thôi",fx:{}}])}};
/* «Cài đồ vào rương» at her palace (here): ONE function (coop-thin F3: a co-op guest's choice becomes an intent here; the odds she saw ride along) */
function plantHereGo(v,i){ACTX=actCtx(S,v,"plant",undefined,{pen:-BAL.actHere.plant,here:1});try{log(plantItem(S,v,i)+" (tại cung nàng)")}finally{ACTX={a:null,pen:0}}}
PEND.taintpick=p=>{const e=S.inv[p.ix];if(!e)return null;const L=Object.entries(TAINT).filter(([k,T])=>T.on.includes(e.k)&&(!T.need||S.inv.some(x=>x.k===T.need&&!x.h)));
 return{t:`<p>Lén làm gì với <b>${iname(e)}</b>?</p>`,o:L.map(([k,T])=>({n:T.n[0].toUpperCase()+T.n.slice(1),fx:T.c?{bac:-T.c,duc:BAL.eff.j8.taintDuc}:{duc:BAL.eff.j8.taintDuc},x:T.hurt+(T.need?" · tốn "+itm(T.need).n:""),go:()=>log(taintItem(S,p.ix,k))})).concat([{n:"Thôi",fx:{}}])}};
/* WHISPER-TGT law 11: the child picker of the Thái y viện («Xin thuốc» bạc road / «Cầu xin ngự y» Sủng road, BAL.ag.cx2.kidMed / kidAsk) */
PEND.kidmedpick=p=>{const C=p.how==="cau"?BAL.ag.cx2.kidAsk:BAL.ag.cx2.kidMed;const L=S.kids.filter(x=>x.alive&&x.hp<C.hp).sort((a,c)=>a.hp-c.hp);
 return{t:`<p>${p.how==="cau"?"Cầu xin ngự y chữa cho con nào?":"Xin thuốc cho con nào?"}</p>`,act:1,rpic:"img/act-chua-benh-con.webp",o:L.map(k=>({kgp:k,n:k.name,fx:{...C.c},x:`Sức khỏe ${k.hp} → ${Math.min(100,k.hp+C.up)}`,go:()=>{const t=kidCure(k,C.up,p.how);if(t)log(t)}})).concat([{n:"Thôi",fx:{}}])}};
PEND.evpick=p=>({t:"<p>Tập chứng cứ này nói về ai?</p>",o:liveRivals(true).map(v=>({kgt:v,n:v.name,fx:{},go:()=>log(useItem(S,p.ix,v))})).concat([{n:"Thôi",fx:{}}])});
PEND.itarget=p=>({t:`<p>Dùng ${itm(p.k).n} với ai?</p>`,o:liveRivals(true).map(v=>({kgt:v,n:v.name,fx:{},go:()=>{spend(BAL.btn.itemUse.k);log(useItem(S,p.ix,v))}})).concat([{n:"Thôi",fx:{}}])});
PEND.shop=()=>({who:pEunCourt("ped"),t:"<p>Thái giám Nội vụ phủ bưng vào một khay đồ mua từ ngoài cung, dâng lên cho ngươi chọn: “Đồ mới mang vào, xin "+kSay({srv:"m"},S,"{goi}")+" xem qua.”</p>",o:S.shop.map(k=>({n:iic(k,20)+itm(k).n,fx:{bac:-itm(k).pr},x:`${itm(k).kd} · ${itm(k).d}`,go:()=>{invAdd(S,{k});log(`Mua ${itm(k).n}.`)}})).concat([{n:"Thôi",fx:{}}])});
PEND.giftin=p=>{const f=byKey(p.f),e=p.e,kg=p.kg||null;if(!f)return null;const it=itm(e.k),hi=rkOf(f)>S.rank;
 return{who:pv(f),t:`<p>${f.name} sai người mang <b>${it.n}</b> sang tặng ngươi.</p><p class="past">${it.d}</p>`,o:[
 {n:"Nhận",fx:{},x:`cất vào rương${kg?` · được: ${pvQuy(f,kg.r,`${f.name} quý ngươi`)}`:""}`,go:()=>{invAdd(S,Object.assign({},e));giftKeepGo(f,S,kg)}},
 {n:"Trả lại quà",fx:{},x:`${hi?"nàng phẩm cao hơn, sẽ phật ý":"nàng hơi phật ý"} · ${f.name} với ngươi ${balSg(hi?BAL.eff.j8.go_2[0]:BAL.eff.j8.go_2[1])}`,go:()=>{/* the gift goes back to her (item ledger jil); co-op friend: the live path has no way back (parked, item-ledger.md) → Nội vụ phủ keeps it, never lost */if(f.coop&&typeof ilGone==="function")ilGone(S,Object.assign({},e),"kho",{own:""});else{f.inv=f.inv||[];invAdd(f,Object.assign({},e))}relAdd(S,f,hi?BAL.eff.j8.go_2[0]:BAL.eff.j8.go_2[1]);if(f.queen)apply({hh:BAL.eff.j8.goHhQ})}},
 {n:"Đem đến Thái y viện xét nghiệm",fx:{bac:-BAL.rcv.chk},x:`${word(oddsCl(oSee(S,true)+BAL.rcv.chkSee))} · thành: đồ bị tẩm thì biết ngay · biết cả ai gửi · hỏng: không thấy gì`,go:()=>{if(e.t&&roll(oddsCl(oSee(S,true)+BAL.rcv.chkSee))){evA(S,f,BAL.eff.j8.evGo);if(typeof ilGone==="function")ilGone(S,Object.assign({},e),"evid",{own:key(f)});log(`Thái y phát hiện ${it.n} của ${f.name} ${TAINT[e.t].n}. Chứng cứ ${f.name} ${balSg(BAL.eff.j8.evGo)}.`)}else{invAdd(S,Object.assign({},e));relAdd(S,f,BAL.eff.j8.go_3);giftKeepGo(f,S,kg);log(`Thái y không thấy gì lạ ở ${it.n}.`)}}}]}};
/* Nghiệm độc: ONE function for her button and an NPC (AG-ALL-2e2 cx3:test) */
function itemTest(p,ix){const T=BAL.ag.par3.test;const e=(p.inv||[])[ix];if(!e||(p.bac||0)<BAL.bacFee.itTest)return"";const it=itm(e.k);if(p===S)apply({bac:-BAL.bacFee.itTest});else ap(p,{bac:-BAL.bacFee.itTest});e.tested=1;
 if(e.t&&e.by!==key(p)&&roll(oddsCl(oSee(p,true)+T.o))){p.inv.splice(ix,1);const by=byKey(e.by);if(by&&by!==p)/*evok: tainted by (scheme)*/evA(p,by,BAL.eff.j8.evItemAct);
  return p===S?`Thái y phát hiện ${it.n} ${TAINT[e.t].n}${by?`; dấu vết dẫn về ${NM(by)} (chứng cứ ${balSg(BAL.eff.j8.evItemAct)})`:""}.`:`${p.name} đem ${it.n} đi nghiệm, thái y phát hiện đồ bị ${TAINT[e.t].n}`}
 return p===S?`Thái y xét ${it.n}: không thấy gì lạ.`:`${p.name} đem ${it.n} đi nghiệm độc`}
function itemAct(a,ix){const e=S.inv[ix];if(!e||S.dead||Q.length)return;const it=itm(e.k);
 if(a==="use"){if(it.evi){pushDil(mkP("evpick",{ix}),"Tập chứng cứ");render();return}if(e.k==="botngua"){if(!can(BAL.btn.itemUse.k))return;pushDil(mkP("itarget",{ix,k:e.k}),it.n);render();return}const r=useItem(S,ix);if(r)log(r)}
 else if(a==="wear")wear(S,ix);
 else if(a==="gift"){if(!can(BAL.time.cost.give))return;pushDil(mkP("giftpick",{ix}),"Tặng quà")}
 else if(a==="sell"){const r=sellItem(S,ix);if(r)log(r)}
 else if(a==="taint")pushDil(mkP("taintpick",{ix}),"Tẩm đồ");
 else if(a==="test"){const r=itemTest(S,ix);if(r)log(r)}
 render()}
function invAct(a){if(S.dead||Q.length)return;
 if(a==="shop"){pushDil(mkP("shop"),"Nhờ thái giám mua đồ");render();return}
 if(a==="inspect"){if(!can(BAL.btn.inspect.k))return;spend(BAL.btn.inspect.k);const f=inspect(S);log(f.length?`Kiểm tra rương đồ, tìm thấy: ${f.join("; ")}.`:"Kiểm tra rương đồ: không thấy gì lạ.");if(f.length)Q.push({t:"Kiểm tra đồ",h:`<p>${f.join("<br>")}</p>`});render()}}
function invHTML(){const wb=wearBonus(S),vp=vpItems(S);const vis=S.inv.map((e,i)=>[e,i]).filter(([e])=>!e.h);
 const groups=[];for(const [e,i] of vis){const g=groups.find(x=>x.k===e.k&&!!x.t===!!(e.by==="me"&&e.t)&&!x.w&&!e.w);if(g)g.n++;else groups.push({k:e.k,t:e.by==="me"?e.t:null,w:e.w,i,n:1,ext:e.t&&e.by!=="me",from:e.from})}
 const dress=S.dress&&S.dress.until>S.turn?`${itm(S.dress.k).n} (đến tháng ${S.dress.until-S.turn} nữa)`:"không";
 let h=`<div class="ph"><span>Đang mặc: Sắc +${wb.sac-(wb.shSac||0)}${wb.danh?`, Danh +${wb.danh}`:""} · áo mới: ${dress}${vp.length?` · <span class="r">vượt phẩm!</span>`:""}</span><span>Bạc ${S.bac}</span></div>
 <div class="rbtn" style="margin-bottom:6px"><button data-inv="shop">Nhờ thái giám mua đồ<small>thành: xem hàng, mua đồ từ ngoài cung qua thái giám Nội vụ phủ</small></button><button data-inv="inspect" ${!can(BAL.btn.inspect.k)?"disabled":""}>Kiểm tra đồ<small>${word(oSee(S,true))} · tốn: ${BAL.btn.inspect.k} khắc · thành: tìm ra đồ bị tẩm độc hay bị cài · hỏng: không thấy gì</small></button></div>`;
 if(!groups.length)return h+`<p class="past">Rương trống. Nhờ thái giám mua đồ, hoặc chờ được ban thưởng.</p>`;
 h+=`<div class="cards">`+groups.map(g=>{const it=itm(g.k),i=g.i;const B=[];
  if(it.sl)B.push(`<button data-it="wear" data-ix="${i}">${g.w?"Tháo":"Đeo"}<small>${it.rk>S.rank?"vượt phẩm":"hợp phẩm"}</small></button>`);
  if(it.dr)B.push(`<button data-it="use" data-ix="${i}">May áo<small>${it.rk>S.rank?"vượt phẩm":"3 tháng"}</small></button>`);
  if(it.use||it.evi||g.k==="botngua")B.push(`<button data-it="use" data-ix="${i}">Dùng<small>${g.k==="botngua"?`tốn ${BAL.btn.itemUse.k} khắc`:fmt(it.use)||"chọn người"}</small></button>`);
  if(g.k!=="ngocboi"||g.t)B.push(`<button data-it="gift" data-ix="${i}" ${!can(BAL.time.cost.give)?"disabled":""}>Tặng<small>tốn ${BAL.time.cost.give} khắc</small></button>`);
  if(it.pr)B.push(`<button data-it="sell" data-ix="${i}">Bán<small>Bạc +${Math.floor(it.pr/2)}</small></button>`);
  if(Object.values(TAINT).some(T=>T.on.includes(g.k))&&!g.t)B.push(`<button data-it="taint" data-ix="${i}">Tẩm<small>mưu kế</small></button>`);
  if(g.from&&g.from!=="me"&&g.from!=="emp"&&g.from!=="th")B.push(`<button data-it="test" data-ix="${i}" ${S.bac<BAL.bacFee.itTest?"disabled":""}>Xét nghiệm<small>Bạc -${BAL.bacFee.itTest}</small></button>`);
  return `<div class="card"><h4>${iic(g.k)}${it.n}${g.n>1?` ×${g.n}`:""}${g.w?" · Đang mặc":""}</h4><p>${it.kd} · ${it.d}${g.t?` · <span class="r">đã ${TAINT[g.t].n}</span>`:""}${it.rk?` · bậc ${RANKS[Math.min(7,it.rk)].n}`:""}</p><div class="rbtn">${B.join("")}</div></div>`}).join("")+`</div>`;return h}
/* the tablet: every consort weighted by the same night formula; others may steal it by the same act (the try is chosen in jsteal.js) */
/* AG2 (jagemp): with the agent loop on, whether he calls anyone (empSummon, BAL.ag.emp.summon) and whom (empPick) are HIS choice.
   The 10-night ledger (jledger ldPin): the played tối's holder comes from the ledger roll (null = nobody that night); undefined = no ledger here */
function flip(){S.tonight=null;if(S.dead)return;
 const pin=typeof ldPin==="function"?ldPin():undefined;let t;
 if(pin!==undefined){if(!pin)return;t=pin}
 else{const E=typeof empOn==="function"&&empOn();if(E?!empSummon():!roll(BAL.ag.emp.summon[has("chamchinh")?1:0]))return;
 const C=consorts().filter(p=>nightCh(p)>0);if(!C.length)return;if(E)t=empPick(C);else{const w=C.map(p=>nightCh(p));let r=Math.random()*w.reduce((a,b)=>a+b),i=0;while(r>w[i]&&i<w.length-1){r-=w[i];i++}t=C[i]}}
 if(t===S)S.tonight="me";else S.tonight=t;
 /* NPC night stealing: agent choice by self-interest, personality, mood and relation (jsteal.js, owner 16/11 14:10Z/14:45Z, OD:L1386); the old hostility ≥ 50 + flat roll is gone */
 if(t===S)pushDil(mkP("ksp"),"Đêm thị tẩm")}
function resolveTonight(){const t=S.tonight;S.tonight=null;if(!t||t==="me"||!t.alive||t.out)return"";return rivalNight(t)}
