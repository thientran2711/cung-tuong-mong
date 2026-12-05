/* ================= SERVANT TRAITS: every trait has an upside and a downside; hidden at hire; firing is priced; a small monthly pool ================= */
const DIRTY=["poison","kpoison","frame","kframe","plant","musk","catswap","pushp","pond","ksab","vp","steal","takeaway","bribe","bribel","laydo","laydol"];
/* who is ORDERED for a dirty act (receiver choice OD 18/11 ~21:15Z: the ordered servant answers obey / refuse / tell, jagstf2 stf2Ord): the trusted cung nữ for
   the «…cung nữ thân tín…» routes (jecon econLoyalMaid), else the sent servant bestSent */
const DIRTY_SENT={bribel:a=>typeof econLoyalMaid==="function"?econLoyalMaid(a):a.maid,laydol:a=>typeof econLoyalMaid==="function"?econLoyalMaid(a):a.maid};
let ACTK=null;
(function(){const r0=runAct;runAct=function(a,t,k){const p=ACTK;ACTK=k;try{let oc=null,sv=null;/* review coop-thin-f6 r1: sv lives here (the «qua loa» line below reads it; a const inside the if threw ReferenceError, solo too) */
  /* trung thành refuses (or begs against) a dishonourable order: the act does not happen */
  if(a&&k&&DIRTY.includes(k)&&!together(a,t)){sv=(DIRTY_SENT[k]||bestSent)(a);/* AG-ALL-2 G10: with the loop on the sent servant CHOOSES among the player maid's own "Lệnh của chủ" options (j42 cnvOrdOpts: Vâng lệnh / Từ chối / Mật báo) by her lòng and nết (jagstf2 stf2Ord); off → the old trung thành roll */
   oc=sv&&typeof stf2Ord==="function"?stf2Ord(a,sv,t,k):null;if(oc&&oc!=="obey"&&oc!=="half"){sv.kn=a===S?1:sv.kn;if(a===S&&oc==="refuse")servLearn(sv,"Từ chối việc bẩn");return a===S?(oc==="refuse"?`${sv.name} quỳ xin nương nương đừng làm việc thất đức; việc không thành. `:`${sv.name} viện cớ thoái thác; việc không thành. `):""}
   if(!oc&&sv&&netIs(sv,"loyal")&&roll(BAL.odb.j29.rlTop)){sv.kn=a===S?1:sv.kn;const m=`${sv.name} quỳ xin ${a===S?kSay({srv:"f"},S,"{goi}",{m:"cool"}):NM(a)} đừng làm việc thất đức; việc không thành. `;if(a===S)servLearn(sv,"Từ chối việc bẩn");return a===S?m:""}}
  const r=oc==="half"?(a===S?`${sv.name} làm qua loa cho xong việc. `:"")+ordHalf(()=>r0.apply(this,arguments)):r0.apply(this,arguments);
  /* nhát gan: rivals' spies never notice him; a trail he leaves is lost */
  if(a&&k&&!together(a,t)){const sv=bestSent(a);if(sv&&netIs(sv,"timid")&&roll(BAL.odb.j29.rlTop_2)&&t!==S&&t.evm&&t.evm[key(a)]>0)t.evm[key(a)]--}
  return r}finally{ACTK=p}}})();
function sentPen(s){if(!s)return 20;const d=ACTK&&DIRTY.includes(ACTK),ru=ACTK==="rumor";let p=15-Math.round((s.loyal-50)/10);
 const L=BAL.net.k.lean;if(netIs(s,"sharp"))p-=BAL.net.k.sentSharp;if(netIs(s,"greed"))p+=L.greed[d?0:1];if(netIs(s,"loyal"))p+=L.loyal[d?0:1];if(netIs(s,"timid"))p+=L.timid[d?0:1];if(netIs(s,"talk"))p+=L.talk[ru?0:1];return cl(p,0,30)}
function confessRisk(s){if(!s)return 25;return cl(20+nq(s,"timid",BAL.net.k.confTimid)-nq(s,"loyal",BAL.net.k.confLoyal)+nq(s,"greed",BAL.net.k.confGreed)-Math.round(s.loyal/10),3,60)}
/* bribing: a greedy one is cheap to turn (15 silver), a timid one is too afraid to scheme against his mistress */
function bribeOdds(a,s){return odA(a,(typeof svDread==="function"?-svDread(ownerOf(s)):0)/* E-GAIN3c răn đe */+35+nq(s,"greed",BAL.net.k.bribeGreed)-nq(s,"timid",BAL.net.k.bribeTimid)-nq(s,"loyal",BAL.net.k.bribeLoyal)-s.loyal/3+a.tamco/5)}
/* AG-ALL-2f3 (owner OD 17/11 ~17:10Z "thành công á thì tốn 30 bạc, còn nếu mà không thành công á thì sao tốn 30 bạc được"): the bạc is paid ONLY when the
   servant takes it (bribeServ wrapper below); a refusal costs no bạc but keeps its consequences (she may tell her master; the sent servant's fear, tmFear) */
function bribeServ(a,s){const o=ownerOf(s);const cost=nv(s,"bribeCost");if(!o||o===a||a.bac<cost)return"";const odds=aOdd(bribeOdds(a,s),a);/* her Mua chuộc: the odds she saw (j9 fzRun), also as the take weight below */
 /* AG-ALL-2 G10: with the loop on the servant CHOOSES among the player maid's own "Bạc lạ" options (j42 cnvBribeOpts: Nhận bạc / Từ chối, bẩm chủ /
    Từ chối, im lặng) — take weighs as these odds, the refusal splits by her lòng (jagstf2 stf2Bribe); off → the old roll */
 if(typeof stf2Bribe==="function"){const r=stf2Bribe(a,s,o,aOdd(odds,a),cost);/* the same odds as the aRoll fallback below (econ-tamco F2, whole group) */if(r!=null)return r}
 if(aRoll(odds,a)){s.spyFor=key(a);affAdd(s,a,BAL.relMS.bribe);return `${s.name} (người hầu của ${NM(o)}) nhận bạc của ${NM(a)}, thành tai mắt. `}s.loyal=cl(s.loyal+BAL.eff.j29.loyalBribeServ,0,100);const e29=evA(o,a,BAL.eff.j29.evBribeServ);/* TAI-MAT-KNOW: told = her master LEARNS it (was a typed relAdd −5) */typeof spyLearn==="function"&&spyLearn(o,a);if(typeof SPY_LAST!=="undefined"&&SPY_LAST&&SPY_LAST.m===o)SPY_LAST.ev=e29;return `${s.name} từ chối bạc của ${NM(a)} và mách chủ${typeof spyToldTxt==="function"?spyToldTxt():""}. `/* EV-FACE-B-FIX: the real chứng cứ / thiện cảm / oán */}
/* what one sees of a servant: hidden trait until learned; at hire only age, origin and a vague impression */
const ORIGINS_S=["con nhà nông ở Giang Nam","gia đình bao y kỳ tịch","con nhà buôn ở kinh thành","mồ côi, được Nội vụ phủ nuôi","con nhà thợ thêu Tô Châu","quê miền núi phía Bắc"];
const IMPR={trung:["ít nói, cúi đầu","chăm chỉ, ít cười"],tham:["mắt hay liếc đồ quý","khéo nói, nhanh tay"],nhat:["rụt rè, nói lí nhí","ít nói, cúi đầu"],lanh:["mắt sáng, nhanh nhẹn","khéo nói, nhanh tay"],chuyen:["hay cười, nói nhiều","mắt sáng, nhanh nhẹn"]};
/* B-COOP-N14-5 T5 (coop-e2e «after rejoin: the same world», R#1.staff.#s22.org / .imp on the GUEST only): a servant's origin and look are drawn
   the first time a screen shows her (strShow) — a random pick, so the two co-op seats drew different words for one world person (law 6b) and
   the merge then dropped the guest's. Drawn from a fixed hash of who she is (as jtrong / jnet do): the same on both seats, any time. */
function servMeta(s){const k=s.sid!=null?"s:"+s.sid:"n:"+(s.name||"");const hp=(L,t)=>typeof wdHash==="function"?L[wdHash(k+"|"+t)%L.length]:pick(L);
 if(!s.org)s.org=hp(ORIGINS_S,"org");if(!s.imp)s.imp=hp(qv(IMPR,s)||["bình thường"],"imp");return s}
function strShow(s){servMeta(s);const mine=ownerOf(s)===S;const known=s.kn||(!mine&&s.spyFor==="me");return known?netTxt(s):`nết chưa rõ · trông ${s.imp}`}
function servLearn(s,why){if(!s||s.kn)return;s.kn=1;log(`${why}: biết ${s.name} là người ${netTxt(s)}.`);try{kitKnow({key:"srv:"+(s.sid!=null?s.sid:s.name),text:`${why}: biết ${s.name} là người ${netTxt(s)}.`})}catch(e){}}
/* the household she starts with: known after the first weeks only by watching; new hires are strangers */
(function(){const m0=mkServ;mkServ=function(){const s=m0.apply(this,arguments);servMeta(s);s.kn=0;return s}})();
/* the monthly pool from Nội vụ phủ: 2-3 of each kind; rivals (higher rank first) take from it too */
function npool(){S.npool=S.npool||{maid:[],eunuch:[]};return S.npool}
/* review/e2-staff-refill (RV-E2-3 follow-up 1+2, laws 1 / 4 / 6b): the pool is real people and every one has a real way out.
   - the refill runs at the END of the one servant month (servMonth: every road — palace, servant road j42, outside the palace jkc/jkc2 —
     runs it, while the endTurn wrapper below was skipped by the j42 / jkc endTurn bypasses, so NPC households drew from a pool that never refilled);
   - a candidate nobody took stays a month or more, then Nội vụ phủ sends her/him to another palace office (BAL.house.poolGo odds a month);
     one sent back by a household (kept) waits up to BAL.house.poolWait months, then is sent too; a maid at BAL.srvAge.out leaves the palace (xuất cung);
     every one who goes is written in S.nvpGone (name, role, age, where, why, month; last BAL.house.poolLog kept), never dropped unseen;
   - pool people age with everyone (j17 ageYear reads poolServ). */
const NVP_OFF={maid:["Thượng y cục","Ngự thiện phòng","Hoán y cục","Ngự hoa viên"],eunuch:["Ngự thiện phòng","Kính sự phòng","Ngự hoa viên","Ngự dược phòng"]};
function poolServ(){if(!S||!S.npool)return[];return(S.npool.maid||[]).concat(S.npool.eunuch||[]).filter(Boolean)}
function nvpSend(s,why){const H=BAL.house;S.nvpGone=S.nvpGone||[];const to=why==="age"?"":pick(NVP_OFF[s.role]||NVP_OFF.maid);
 S.nvpGone.push({sid:s.sid,n:s.name,r:s.role,a:s.age,to,why,t:S.turn,from:s.from||""});if(S.nvpGone.length>H.poolLog)S.nvpGone.splice(0,S.nvpGone.length-H.poolLog);
 try{if(s.fid&&typeof figUsed==="function"&&!(window.COOPW&&COOPW.on&&COOPW.seat==="b")){const U=figUsed();const k=U.indexOf(s.fid);if(k>=0)U.splice(k,1)}}catch(e){}
 if(s.from&&s.from===key(S))return why==="age"?`${s.name}, người cũ trong cung ngươi, đến tuổi được xuất cung. `:`${s.name}, người cũ trong cung ngươi, được Nội vụ phủ chia sang ${to}. `;return""}
function refillPool(){const P=npool(),H=BAL.house;let ev="";for(const r of ["maid","eunuch"]){const keep=[];
  for(const s of (P[r]||[])){if(!s)continue;if(s.keptT==null)s.keptT=S.turn;const wait=S.turn-s.keptT;
   const why=r==="maid"&&(s.age||0)>=(s.mama?BAL.srvAge.mama:BAL.srvAge.out)/* RV-E2-21: the same leave age as a household maid (jagstaff asOut: a ma ma stays to srvAge.mama) */?"age":s.kept?(wait>=H.poolWait?"wait":""):(wait>=1&&roll(H.poolGo)?"go":"");
   if(why)ev+=nvpSend(s,why);else keep.push(s)}
  P[r]=keep;while(P[r].length<H.poolMin+R(H.poolAdd)&&roomFor(r)){const s=mkServ(r);s.keptT=S.turn;P[r].push(s)}}
 return ev}
let NP_REF=0;/* set when this month's refill ran inside servMonth; the endTurn wrapper then does not run it twice */
(function(){const m0=servMonth;servMonth=function(){let ev=m0.apply(this,arguments)||"";try{if(S&&!S.dead&&!(window.COOPW&&COOPW.on&&COOPW.seat==="b")){ev+=refillPool();NP_REF=1}}catch(e){console.error("refillPool",e)}return ev}})();
function takeFromPool(role){const P=npool();if(!P[role].length)return null;const s=P[role].splice(R(P[role].length),1)[0];if(s){delete s.kept;delete s.went;delete s.keptT;delete s.from}return s}
/* NPC households fill from the same pool (one rule); she waits if it runs dry */
function fillStaff(p,free){const [cm,ce]=capOf(p);let [m,e]=hhHas(p);
 const get=r=>free?mkServ(r):takeFromPool(r);
 while(m<cm&&roomFor("maid")&&(free||p.bac>=BAL.house.hireBac)){const s=get("maid");if(!s)break;p.staff.push(s);m++;if(!free)ap(p,{bac:-BAL.house.hireBac})}
 while(e<ce&&roomFor("eunuch")&&(free||p.bac>=BAL.house.hireBac)){const s=get("eunuch");if(!s)break;p.staff.push(s);e++;if(!free)ap(p,{bac:-BAL.house.hireBac})}}
/* hiring: she picks among this month's candidates (age, origin, impression only) */
/* E-N4-SERV (law 2, owner 30/11 ~01:34Z/~02:40Z): ONE «Thêm người hầu» — the kind (cung nữ / thái giám) is picked by picking the PERSON on the ONE
   Nội vụ phủ card; a kind whose seats are full (capOf) or that the palace has none of (roomFor) is simply not offered. The old per-kind entry stays (NPC / tests). */
function hireKinds(){if(!S)return[];const c=capOf(S),h=hhHas(S);return ["maid","eunuch"].filter((r,i)=>h[i]<c[i]&&roomFor(r))}
function hireWhy(){if(!S)return"";const c=capOf(S),h=hhHas(S);if(h[0]>=c[0]&&h[1]>=c[1])return"đủ số theo phẩm";if(!hireKinds().length)return"hậu cung hết người hầu";if(S.bac<BAL.house.hireBac)return"cần "+BAL.house.hireBac+" bạc";return""}
const hireKindN=r=>r==="maid"?"cung nữ":"thái giám";
function hireOpts(role,tag){return npool()[role].map(s=>({n:`${s.name}, ${s.age} tuổi`,fx:{bac:-BAL.house.hireBac}/* law 4: ONE hire price, the same key as the face (old 2nd key eff.j29 bacFx removed) */,x:`${tag?hireKindN(role)+" · ":""}${s.org} · trông ${s.imp}`,go:()=>{/* the table again at the moment she takes him (one rule, review/staff-cap-fix) */if(hhHas(S)[role==="maid"?0:1]>=capOf(S)[role==="maid"?0:1]){/* the pick paid (fx) before go: nobody joins, so the silver comes back (review/staff-cap-fix-r6) */ap(S,{bac:BAL.house.hireBac});log(`Cung ngươi đã đủ người hầu theo phẩm vị; Nội vụ phủ không đưa thêm, bạc trả lại.`);return}hireTake(S,role,s,true)/* ag one hire path (jagacts3) */;log(`Nhận ${s.name} (${hireKindN(role)}) từ Nội vụ phủ. Bạc ${balSg(-BAL.house.hireBac)}.`)}}))}
function hireCard(role){const K=role==="any"?hireKinds():[role];const O=[].concat(...K.map(r=>hireOpts(r,role==="any")));
 if(!O.length){Q.push({t:"Nội vụ phủ",h:`<p>Tháng này Nội vụ phủ không còn ${K.length===1?hireKindN(K[0]):"người hầu"} nào. Tháng sau sẽ có người mới.</p>`});showModal();return}
 Q.push({act:1,kind:"ring"/* KIT §101.9: candidates = vòng người */,t:"Nội vụ phủ đưa người",h:`<p>Người hiện có (chỉ biết tuổi, xuất thân và dáng vẻ; nết thật phải ở lâu mới biết):</p>`,opts:O.concat([{n:"Thôi",fx:{},x:"không nhận ai"}])});showModal()}
document.addEventListener("click",e=>{const b=e.target.closest("[data-hire]");if(!b||b.disabled)return;e.stopPropagation();e.preventDefault();if(!S||S.dead||Q.length||S.bac<BAL.house.hireBac)return;const [cm,ce]=capOf(S),[nm,ne]=hhHas(S);const role=b.dataset.hire;if(role==="any"?!hireKinds().length:role==="maid"?nm>=cm:ne>=ce)return;hireCard(role)},true);
/* 'Xem người': a costly look (Bạc -15, 1 khắc) reveals the trait */
document.addEventListener("click",e=>{const b=e.target.closest("[data-svlook]");if(!b||b.disabled)return;e.stopPropagation();const s=servById(+b.dataset.svlook);if(!s||S.bac<BAL.house.lookBac||!can(BAL.btn.svLook.k)||Q.length)return;apply({bac:-BAL.house.lookBac});spend(BAL.btn.svLook.k);servLearn(s,"Cho người dò xét lai lịch");render()},true);
/* FIRING: Nội vụ phủ must agree (Chắc), Bạc -20, Danh -1 (more if she fires often), a random replacement from the pool; he knows her secrets */
function servSellO(p,s,harsh){if(harsh==null)harsh=((p.fired||[]).filter(w=>wk()-w<18).length+1)>=2;return oddsCl(Math.min(qv({tham:55,chuyen:40,lanh:30,nhat:12,trung:4},s,25)+(harsh?15:0)-Math.round(s.loyal/3)+((p.schemes||0)>0?10:0),90))}
function fireServ(p,s,quietly){const me=p===S;const cost=BAL.house.swapBac;if(p.bac<cost)return"";ap(p,{bac:-cost});p.fired=(p.fired||[]).filter(w=>wk()-w<18);p.fired.push(wk());const harsh=p.fired.length>=2;const dfs=spGot({danh:harsh?-BAL.house.swapTwiceDanh:-BAL.house.swapDanh},null,p).danh;
 if(!roll(BAL.house.fireOk)){return me?`Nội vụ phủ chưa duyệt việc trả ${s.name} về. Bạc -${cost}. `:""}
 p.staff.splice(p.staff.indexOf(s),1);const n=takeFromPool(s.role);if(n)p.staff.push(n);/* law 6c: the one sent back is in Nội vụ phủ (the pool), never gone */s.spyFor=s.spyFor==='me'?null:s.spyFor;s.went='';s.kept=1;s.keptT=S.turn;s.from=key(p);(npool()[s.role]=npool()[s.role]||[]).push(s);
 /* he may sell what he knows: by trait, loyalty and how he was treated */
 const sell=servSellO(p,s,harsh);let leak="";
 if(roll(sell)){const foes=others(p).filter(x=>x!==p&&(x===S||x.alive)&&danger(x,p)>=netThK(x,"act","feign"));const f=npwPick(foes,x=>danger(x,p))/* npc-purpose G2a: he sells to the one who most wants to harm her (pays best) */;if(f){const g=BAL.eff.j29.evFireServ+((p.schemes||0)>2?BAL.eff.j29.evFireServ_2:0);evA(f,p,g);leak=f===S?` ${s.name} tìm đến cung ngươi, kể chuyện của ${p.name}: chứng cứ ${balSg(g)}.`:me?" Có tin hắn đã bán chuyện của ngươi cho người khác.":""}}
 if(!me){const tl=npcTell(p,{from:liveRivals(true).filter(x=>x!==p&&eyes(x)>0)});/* npc-purpose G2a: the news goes round only when someone with tai mắt has a reason to spread it */if(tl&&roll(BAL.odb.j29.rlFireServ))S.news&&newsAdd(p,"fire",`${p.name} đuổi ${s.name} khỏi cung (${tl.who.name} ${tl.why}, đem chuyện đi kể)`,false)}
 return me?`Trả ${s.name} về Nội vụ phủ. Bạc -${cost}, Danh ${affTxt(dfs)}${harsh?" (tiếng khắc nghiệt)":""}. ${n?`Nội vụ phủ đưa ${n.name} đến thay (nết chưa rõ).`:"Nội vụ phủ chưa có người thay."}${leak} `:leak}
(function(){const s0=servAct;servAct=function(a,id){if(a==="doi"){const s=servById(id);if(!s||ownerOf(s)!==S||S.dead||Q.length||S.bac<BAL.house.swapBac)return;log(fireServ(S,s));render();return}return s0.apply(this,arguments)}})();
/* save-unseen-lists r4 (LAW 11 / 6c): «Hàng chợ đen» (made at the month step) is BUILT by a registered generator (the servant as id + the piece key):
   written into the sổ and made again on load; nothing happens until she answers */
const svMarketCard=rcpReg("svMarket",(s,k)=>{if(!s||!IT[k])return null;const c={shop:1,t:"Hàng chợ đen",who:pServ(s),h:`<p>${s.name} lén mang đến <b>${itm(k).n}</b>, mua từ chợ đen ngoài cung.</p>`,opts:[{n:"Mua",fx:{bac:-Math.round((itm(k).pr||40)*.7)},x:"rẻ hơn hàng rong · đồ cấm, bị lục ra là tội",go:()=>{invAdd(S,{k});servLearn(s,"Mang hàng chợ đen")}},{n:"Không mua",fx:{},x:"không dính líu"}]};Q.push(c);return c});
/* trait events each month: upsides and downsides happen, and show the trait.
   F-LAW1-GAPS-A (law 1, owner 02/12 ~13:25Z): ONE model for her palace and every NPC mistress's — the same npcWhy kinds, odds (BAL.odb.j29),
   prices and keys (BAL.eff.j29). What a mistress learns of a servant's nết: hers = s.kn (servLearn, the Sổ / notice), an NPC's = s.netK (svLearnBy);
   an NPC acts on it (a known thief is sent back to Nội vụ phủ, fireServ — her own «Đổi người»). Real people / items (law 6): a servant who asks
   to leave really moves to the higher palace (a full house sends its least-kept servant back, capTrim); a black-market piece really lands in the buyer's rương. */
function svLearnBy(p,s,why){if(!s)return;if(p===S)return servLearn(s,why);s.netK=1}
/* x learns one nết of t (her: learnTrait → S.trK + Sổ; an NPC: x.trK) — nothing to learn while every consort's nết is open (BAL.news.netOpen), both sides */
function trKnownBy(x,t){if(x===S)return trKnown(t);if(t!==S&&nsNetOpen())return traitsOf(t).slice();x.trK=x.trK||{};return x.trK[key(t)]||[]}
function learnTraitBy(x,t,why){if(x===S)return learnTrait(t,why);const T=traitsOf(t).filter(n=>!trKnownBy(x,t).includes(n));if(!T.length)return"";x.trK=x.trK||{};(x.trK[key(t)]=x.trK[key(t)]||[]).push(T[0]);return T[0]}
function svMktPrice(k){return Math.round((itm(k).pr||40)*BAL.eff.j29.mktF)}
/* svLeave: the higher palace that takes him — rank above his mistress's, the most favoured weighs most; a full house keeps him and sends its
   least-kept servant of that role back (j10 capTrim(v, him): a real person, rehomed — srvRehome; her house shows the Nội vụ phủ notice) */
function svLeaveTo(p,s){const L=others(p).filter(x=>x&&(x===S?!S.dead&&!S.out:x.alive&&!x.out)&&rkOf(x)>rkOf(p));
 return L.length?npwPick(L,x=>rkOf(x)-rkOf(p)+(x.sung||0)*BAL.ag.why.sv.leaveSung):null}
function servTraitMonth(){let ev="";const E=BAL.eff.j29,O=BAL.odb.j29;for(const p of consorts()){for(const s of (p.staff||[]).slice()){if(s.spyFor||s.svM===S.turn)continue;s.svM=S.turn;/* one nết month per servant (a servant who moved palace is not run twice) */const me=p===S;
  if(netIs(s,"greed")){if(npcWhy("svSteal",{s,p},()=>roll(O.rlSvSteal))){/* npc-purpose G2a: a greedy, not loyal servant chooses to steal; roll = the chance comes */const n=Math.min(Math.max(0,p.bac||0),E.stealB+R(E.stealR));ap(p,{bac:-n});if(roll(O.rlServTraitMonth)){svLearnBy(p,s,"Bắt được ăn cắp");if(me)ev+=`${s.name} lấy trộm ${n} lượng bạc. `}}
   if(npcWhy("svMarket",{s,p},()=>roll(O.rlSvMarket))){const L=Object.keys(IT).filter(k=>itm(k).il);const k=npwPick(L,k=>(p.bac||0)>=svMktPrice(k)?(itm(k).pr||40):0)/* npc-purpose G2a: he brings the dearest thing she can pay for */;
    if(k){if(me)svMarketCard(s,k);else if((p.bac||0)>=svMktPrice(k)*E.mktKeep){/* her «Mua» (the card above): bạc, the piece in her rương, his nết known; an NPC buys only what leaves her bạc for living */const c=svMktPrice(k);ap(p,{bac:-c});invAdd(p,{k});svLearnBy(p,s,"Mang hàng chợ đen")}}}}
  if(netIs(s,"sharp")){if(npcWhy("svSpy",{s,p},()=>roll(O.rlSvSpy))){const v=npwPick(others(p).filter(x=>x&&(x===S||x.alive&&!x.out)&&traitsOf(x).some(t=>!trKnownBy(p,x).includes(t))),x=>1+Math.max(0,danger(x,p)))/* npc-purpose G2a: he spies on the one who threatens his mistress most */;if(v){const t=learnTraitBy(p,v,`${s.name} dò được`);if(t){svLearnBy(p,s,"Mang tin về");if(me)ev+=`${s.name} dò được nết của ${v.name}: ${t}. `}}}
   /* ambition: if her rank has stalled a year he may ask to serve a higher palace */
   if(S.turn-(p.lastPromo||0)>=E.leaveStall&&(s.loyal||0)<BAL.ag.why.sv.leaveLoy&&npcWhy("svLeave",{s,p},()=>roll(O.rlSvLeave))){const v=svLeaveTo(p,s)/* npc-purpose G2a: the highest, most favoured palace with room */;
    if(v){p.staff.splice(p.staff.indexOf(s),1);(v.staff=v.staff||[]).push(s);s.netK=0;try{OWN_C.delete(s)}catch(e){}try{capTrim(v,s)}catch(e){}
     if(me)ev+=`${s.name} xin chuyển sang hầu ${v.name}, cung có phẩm cao hơn. `;else if(v===S)ev+=`${s.name}, kẻ hầu của ${p.name}, xin chuyển sang hầu ngươi (nết chưa rõ). `;else if(S.news)newsAdd(p,"svLeave",`${s.name} bỏ cung ${p.name}, xin sang hầu ${v.name}`,false)}}}
  if(netIs(s,"talk")&&npcWhy("svTalk",{s,p})){const v=npwPick(others(p).filter(x=>x&&(x===S||x.alive&&!x.out)),x=>1+(x.sung||0))/* npc-purpose G2a: talk is of the favoured */;const tk=npwPick(["tell","blab"],k=>k==="tell"?(s.loyal||0)*BAL.ag.why.sv.tellLoy:(100-(s.loyal||0))*BAL.ag.why.sv.blabLoy);
   if(v){if(tk==="tell"&&roll(O.rlServTraitMonth_2)){const t=learnTraitBy(p,v,`${s.name} nghe đồn`);if(t&&me)ev+=`${s.name} kể: ${v.name} là người ${t}. `}
    else if(tk==="blab"&&roll(O.rlServTraitMonth_3)){const db=spGot({danh:E.danhServTraitMonth},null,p).danh;if(me)ev+=`${s.name} lỡ miệng kể chuyện trong cung ngươi ra ngoài. Danh ${affTxt(db)}. `;else if(S.news)newsAdd(p,"svBlab",`${s.name} lỡ miệng kể chuyện trong cung ${p.name} ra ngoài; Danh ${p.name} ${affTxt(db)}`,false)}}if(roll(O.rlServTraitMonth_4))svLearnBy(p,s,"Nghe chuyện nàng kể")}
  if(netIs(s,"loyal")&&roll(O.rlServTraitMonth_5))svLearnBy(p,s,"Thấy hắn tận tụy");
  if(netIs(s,"timid")&&roll(O.rlServTraitMonth_6))svLearnBy(p,s,"Thấy hắn rụt rè");
  /* rivals manage by the same rules: a harsh mistress fires low-loyalty servants, and a servant she KNOWS steals (s.netK, the nết learned above) */
  if(!me&&p.staff.includes(s)&&((s.loyal||0)<E.fireLoy||s.netK&&netIs(s,"greed"))&&roll(["Kiêu ngạo","Xảo quyệt"].some(t=>hasT(p,t))?E.fireHarsh:E.fireSoft))ev+=fireServ(p,s,true)||""}}
 return ev}
/* a trung servant takes the blame when her sent man is caught, at the cost of his own life or freedom */
(function(){const c0=servCaught;servCaught=function(p,s){if(p===S){const t=(S.staff||[]).find(x=>netIs(x,"loyal")&&x!==s&&x.loyal>=60);if(t&&roll(BAL.odb.j29.rlTop_3)){S.staff.splice(S.staff.indexOf(t),1);servLearn(t,"Nhận tội thay");return `${t.name} đứng ra nhận hết tội thay chủ, bị đưa vào Thận Hình ti. `}}return c0.apply(this,arguments)}})();
/* her monthly hook */
(function(){const e0=endTurn;endTurn=function(){const t0=S&&S.turn;NP_REF=0;const r=e0.apply(this,arguments);try{if(S&&!S.dead&&S.turn!==t0){if(!NP_REF){const e1=refillPool();if(e1)log(e1)}NP_REF=0;const ev=servTraitMonth();if(ev)log(ev);servPolicy();if(Q.length&&$("modal").hidden)showModal()}}catch(e){}return r}})();
/* for the measure only: a bot policy (window.__servPolicy = 'fire' looks at every servant and fires greedy and timid ones; 'keep' never fires) */
function servPolicy(){const pol=window.__servPolicy;if(pol!=="fire")return;for(const s of (S.staff||[]).slice()){if(!s.kn&&S.bac>=BAL.house.lookBac){apply({bac:-BAL.house.lookBac});s.kn=1}if(s.kn&&(netIs(s,"greed")||netIs(s,"timid"))&&S.bac>=BAL.house.swapBac){fireServ(S,s);S.firedN=(S.firedN||0)+1}}}
(function(){const c0=servCauses;servCauses=function(){const r=c0.apply(this,arguments);try{for(const s of (S.staff||[]))if(s.cause&&s.cause.w===wk()&&roll(BAL.odb.j29.rlTop_4))servLearn(s,`Việc ${s.cause.txt}`)}catch(e){}return r}})();

/* AG-ALL-2f3: pay on success only (her and NPCs alike); a failed approach frightens the servant who carried the offer (jagknow tmFear) */
(function(){const b0=bribeServ;bribeServ=function(a,s){const cost=nv(s,"bribeCost");const was=s&&s.spyFor;const r=b0.apply(this,arguments);if(!r)return r;
 try{if(s.spyFor===key(a)&&was!==key(a)){ap(a,{bac:-cost});return r.replace(/\s*$/,"")+` (bạc ${balSg(-cost)}) `}const f=typeof tmFear==="function"?tmFear(a,1):"";return f?r.replace(/\s*$/,"")+` ${f}. `:r}catch(e){return r}}})();
