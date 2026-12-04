/* ================= jsrvroad: «Nâng đỡ» · «Xử trí» — the two flat matters on EVERY servant of her household (review/serv-road, MAIN CHÍNH 210) =================
   Owner (30/11 ~02:25Z, verbatim in dev/handover/briefs/serv-road.md): «Rồi cung nữ thân cận sao không thấy option thăng phẩm hay tiến cử? Rồi người hầu
   trong cung nói chuyện với người khác, tôi tin tưởng giảm, mà không có cách loại người này à? …»
   RULES (MAIN rec applied; laws 1/2/3/4/6): her personal maid (S.maid, kind "maid") and every S.staff maid / eunuch (kind "serv") carry TWO doors, the same
   on the room stage card (talkOpts → DOOR engine jdoor) and in the Cung nhân tab (staffTabHTML → the same rows in a PEND «srvd» card):
     «Nâng đỡ»  Nhẹ  Ban thưởng (judgeServ thuong) · or Tha lỗi when she is at fault (judgeServ tha)
                Vừa  Thăng phẩm lên <bậc kế> (dbDo; staff: jpromsv spOpen two roads) · or Xin ghi công while công lao < BAL.dbMerit (recommend / servMerit)
                Nặng Tiến cử lên hầu Hoàng thượng (maids only, any day: sendMaid / amRise / amFav — the same road as j8:396); a eunuch's row says why it is missing
     «Xử trí»   Nhẹ  Răn dạy (judgeServ phat) · or Tra khảo (hsvActs, a spy she found)
                Vừa  Điều đi việc ngoài (s.ngoai: fewer slips, harder to reach, cannot be sent) · or Gọi về hầu trong
                Nặng Trả về Nội vụ phủ (fireServ; personal maid: srFireMaid) — the dismissed one lives on in the Nội vụ phủ pool with a grudge (law 6b)
   (2) a servant whose Chủ tin fell because a witness told her that the servant talked to another house carries s.svtWhy (jsvt svTouch, m === S): her card
       line and the «Xử trí» card header say who, how it came out, and when.
   (3) NPC masters walk the same roads (law 1): Thưởng / Phạt (jagacts3 cx3:staff), ghi công (cx3:staffUp), Thăng phẩm (jaudit dbPromo), Trả về (jsvt svtMonth)
       already ran; added here: an NPC sends a servant she half-trusts to outside work, and the dismissed servant of an NPC lives on in the pool too.
   Numbers: BAL.srvRoad (jbal2.js, law 4) + the existing BAL.house / BAL.dbGain… / BAL.rk.maidRise / BAL.mline / BAL.svt. No number is typed here. */
function srB(){return BAL.srvRoad}
function srOn(){try{return !!(S&&!S.dead&&BAL.srvRoad&&!(typeof isSrv==="function"&&isSrv()))}catch(e){return false}}
/* the personal maid has no role field (j3 newMaid): the rank functions (srk / srkMax / SRK / dbNeed / dbDo) read s.role — lent for the call only */
function srAs(s,f){if(!s||s.role!=null)return f();s.role="maid";try{return f()}finally{delete s.role}}
function srIsM(s){return !!(S&&s&&s===S.maid)}
function srOwn(p){try{if(!p||!S)return null;if(p.kind==="maid"&&S.maid)return S.maid;if(p.kind==="serv"&&p.ref&&(S.staff||[]).includes(p.ref))return p.ref}catch(e){}return null}
function srPay(n){try{S.payOnPick=0;if(n)spend(n)}catch(e){}}
function srDone(lab,bf,ok){try{if(typeof hsvDone==="function")hsvDone(lab,bf,ok);else if(typeof resultShow==="function")resultShow(lab,bf,ok)}catch(e){}}
function srHe(s){return s&&s.role==="eunuch"?"hắn":"nàng"}
function srShort(s){return String(s&&s.name||"").split(" ").pop()}
/* ---- (2) WHY: who she talked to (the record jsvt svTouch leaves when a witness told her) ---- */
function srWhyAdd(s,a,how,kind){try{if(!s||!a)return;const L=(s.svtWhy=s.svtWhy||[]);const nm=a===S?"ngươi":typeof svtNm==="function"?svtNm(a).replace(/,$/,""):a.name;L.unshift({w:wk(),who:nm,how:how||"",kind:kind||"talk"});L.length=Math.min(L.length,srB().why.keep)}catch(e){}}
function srWhyTxt(s){try{const L=(s&&s.svtWhy)||[];const e=L.find(x=>wk()-x.w<=srB().why.weeks);if(!e)return "";const n=wk()-e.w;
 return `Bị nghi: lén nói chuyện với ${e.who}${e.how?` (${String(e.how).toLowerCase()})`:""}, ${n<=0?"tuần này":n+" tuần trước"}${L.length>1?` · ${L.length} lần`:""}`}catch(e){return ""}}
(function(){if(typeof svTouch!=="function")return;const t0=svTouch;svTouch=function(a,s,kind){const t=s&&typeof s.tin==="number"?s.tin:null;const r=t0.apply(this,arguments);
 try{let m=null;try{m=ownerOf(s)}catch(e){}if(m===S&&s&&typeof s.tin==="number"&&t!=null&&s.tin<t){const W=/^(Chính mắt ngươi thấy|Tai mắt của ngươi bẩm|.+ miệng mồm lanh lẹ, kể lại|.+ có mặt ở đó, đến mách)/.exec(String(r||""));srWhyAdd(s,a,W?W[1]:"",kind)}}catch(e){}return r}})();
/* ---- the outside work (Vừa «Xử trí»): fewer slips, harder to reach, never sent ---- */
function srNgoai(s){return !!(s&&s.ngoai)}
(function(){if(typeof svtLeakO==="function"){const l0=svtLeakO;svtLeakO=function(s){const v=l0.apply(this,arguments);return srNgoai(s)?Math.round(v*srB().ngoai.leakK):v}}
 if(typeof servSellO==="function"){const s0=servSellO;servSellO=function(p,s){const v=s0.apply(this,arguments);return srNgoai(s)?Math.max(0,v-srB().ngoai.sell):v}}
 if(typeof svTalk==="function"){const t0=svTalk;svTalk=function(a,s){if(srNgoai(s)&&!roll(srB().ngoai.reach))return "";return t0.apply(this,arguments)}}
 const skip=f=>function(p){const st=p&&p.staff;if(!Array.isArray(st)||!st.some(srNgoai))return f.apply(this,arguments);p.staff=st.filter(x=>!srNgoai(x));try{return f.apply(this,arguments)}finally{p.staff=st}};
 if(typeof bestSent==="function")bestSent=skip(bestSent);if(typeof watcher==="function")watcher=skip(watcher)})();
function srNgoaiSet(m,s,on){const B=srB().ngoai;const l0=s.loyal||0;if(on){s.ngoai={w:wk()};s.loyal=cl(l0-B.loy,0,100)}else{delete s.ngoai;s.loyal=cl(l0+B.back,0,100)}
 try{if(on&&typeof thcOf==="function"&&thcOf(m)===s)delete m.thc}catch(e){}/* the close maid serves inside: sent out, she is no longer the thân cận */
 const d=Math.round(s.loyal-l0);if(m!==S)return `${m.name} ${on?"điều":"gọi"} ${s.name} ${on?"đi làm việc ngoài":"về hầu trong"}.`;
 return on?`Điều ${s.name} đi làm việc ngoài (quét sân, gánh nước, không vào phòng trong): thiện cảm ${balSg(d)}; ${srHe(s)} ít nghe được chuyện trong cung, người cung khác khó gặp, không sai đi việc kín được.`
  :`Gọi ${s.name} về hầu trong: thiện cảm ${balSg(d)}.`}
/* ---- dismissal: the one who leaves lives on (law 6b) ---- */
function srToPool(m,s){try{if(!s||s.dead)return;const P=npool();const role=s.role==="eunuch"?"eunuch":"maid";if(!P[role]||P[role].includes(s))return;delete s.ngoai;delete s.thcAt;s.spyFor=null;s.grudge=1;s.firedBy=m===S?"me":m&&m.id!=null?m.id:null;
 try{if(typeof oanAdd==="function")oanAdd(s,m,BAL.relMS.srvGrudge)}catch(e){}s.kept=1;s.keptT=S.turn;s.from=m?key(m):"";/* review/e2-staff-refill: sent back = kept (waits BAL.house.poolWait, then another office; j29 refillPool) */P[role].push(s)}catch(e){}}
(function(){if(typeof fireServ!=="function")return;const f0=fireServ;fireServ=function(p,s){const had=!!(p&&s&&(p.staff||[]).includes(s));const r=f0.apply(this,arguments);try{if(had&&!(p.staff||[]).includes(s))srToPool(p,s)}catch(e){}return r}})();
(function(){if(typeof servDo!=="function")return;const d0=servDo;servDo=function(m,a,s){const had=a==="doi"&&!!(m&&s&&(m.staff||[]).includes(s));const r=d0.apply(this,arguments);try{if(had&&!(m.staff||[]).includes(s))srToPool(m,s)}catch(e){}return r}})();
/* her personal maid back to Nội vụ phủ: the same price, approval odds and sell odds as fireServ (one core), a new maid as sendMaid gives (j8) */
function srFireMaid(){const H=BAL.house,m=S.maid;if(!m||S.bac<H.swapBac)return "";const gFb=spGot({bac:-H.swapBac});S.fired=(S.fired||[]).filter(w=>wk()-w<18);S.fired.push(wk());const harsh=S.fired.length>=2;const gFd=spGot({danh:harsh?-H.swapTwiceDanh:-H.swapDanh});
 if(!roll(H.fireOk))return `Nội vụ phủ chưa duyệt việc trả ${m.name} về. Bạc ${affTxt(gFb.bac)}, Danh ${affTxt(gFd.danh)}. `;
 const sell=servSellO(S,m,harsh);const old=m;S.maid=newMaid(nmNew("maid"),srB().newLoy);try{delete S.thc}catch(e){}
 /* she lives on (law 6b): a full servant record of the same person (mkServ shape: sid, nết, face key) joins the Nội vụ phủ pool */
 try{const r=mkServ("maid");Object.assign(r,{name:old.name,age:old.age!=null?old.age:r.age,loyal:old.loyal,mp:old.mp||0,rk:old.rk!=null?old.rk:r.rk});if(old.fc)r.fc=old.fc;srToPool(S,r)}catch(e){}
 let leak="";if(roll(sell)){const foes=others(S).filter(x=>x!==S&&x.alive&&danger(x,S)>=netThK(x,"act","feign"));const f=npwPick(foes,x=>danger(x,S));if(f){evA(f,S,BAL.eff.j29.evFireServ);leak=` Có tin ${old.name} đã đem chuyện của ngươi kể cho ${f.name}.`}}
 return `Trả ${old.name} về Nội vụ phủ. Bạc ${affTxt(gFb.bac)}, Danh ${affTxt(gFd.danh)}${harsh?" (tiếng khắc nghiệt)":""}. Nội vụ phủ đưa ${S.maid.name} đến hầu (thiện cảm ${S.maid.loyal}, nết chưa rõ).${leak} `}
/* ---- Tiến cử lên hầu Hoàng thượng (maids only): the road of j8:396 / jagmaid, for her personal maid and every staff maid ---- */
function srTcRun(s){const B=srB().tc;apply({bac:-B.bac});if(srIsM(s))return sendMaid(S)||"";
 const room=roomFor("consort");if(typeof amOn==="function"&&amOn()){return room?amRise(s,S,"send"):(amFav(s,S,"send")||`${s.name} được đưa đến hầu Hoàng thượng, nhưng hậu cung chưa có chỗ. `)}
 if(room&&roll(BAL.rk.maidRise))return amRise(s,S,"send");return (typeof amFav==="function"&&amFav(s,S,"send"))||`${s.name} đến hầu Hoàng thượng một đêm, chưa được phong. `}
function srTcOdds(){const room=roomFor("consort");return typeof amOn==="function"&&amOn()?(room?100:0):room?BAL.rk.maidRise:0}
/* ---- the rows of one servant (stage and tab read the same list) ---- */
function srvRoadActs(s){const A=[],H=BAL.house,B=srB();if(!s||!srOn())return A;const isM=srIsM(s);if(!isM&&!(S.staff||[]).includes(s))return A;
 const nm=s.name,he=srHe(s),c=s.cause,fault=c&&c.fault,merit=c&&!c.fault,mk=(t,n,o)=>Object.assign({tier:t,srv:1,dom:"Sai bảo"},o,{n});
 /* NÂNG ĐỠ · Nhẹ */
 if(fault)A.push(mk("nhẹ",`Tha lỗi cho ${he}`,{door:0,o:100,c:{},x:`thiện cảm ${balSg(BAL.eff.j24.loyalJudgeServ_5)}`,risk:`kẻ hầu khác thiện cảm -${balAb(BAL.eff.j24.loyalJudgeServ_6)}`,run:()=>{judgeServ(s,"tha")}}));
 else A.push(mk("nhẹ","Ban thưởng",Object.assign({o:100,c:{bac:-H.thuongBac},x:merit?`thưởng vì ${c.txt}: thiện cảm ${balSg(BAL.eff.j24.loyalJudgeServ_7)}, kẻ hầu khác thiện cảm ${balSg(BAL.eff.j24.loyalJudgeServ_8)}`:`thiện cảm ${balSg(BAL.eff.j24.loyalJudgeServ_9)} (không có công, ít hơn thưởng có cớ)`},S.bac<H.thuongBac?{lock:true,t:`thiếu bạc (cần ${H.thuongBac})`}:{},{run:()=>{if(S.bac<H.thuongBac)return;judgeServ(s,"thuong")}})));
 /* NÂNG ĐỠ · Vừa */
 srAs(s,()=>{const r=srk(s),mx=srkMax(S,s),nx=SRK[s.role][r+1];
  if(!nx||r>=mx){A.push(mk("vừa","Thăng phẩm",{o:100,lock:true,t:`phẩm của ngươi chỉ cho kẻ hầu đến ${SRK[s.role][mx]}`,x:"lên bậc kế"}));return}
  const N=dbNeed(S,s),lo=N[1],mp=N[2];
  if(!mp.ok){const left=BAL.dbMerit-(s.mp||0);A.push(mk("vừa","Xin ghi công",Object.assign({o:100,c:{bac:-H.upBac,danh:-H.upDanh},x:`${nm} công lao +${BAL.ag.par3.house.merit} (còn thiếu ${left} mới đủ thăng lên ${nx})`},S.bac<H.upBac?{lock:true,t:`cần ${H.upBac} bạc`}:{},{run:()=>{if(S.bac<H.upBac)return;if(isM){const gR=spGot({bac:-H.upBac,danh:-H.upDanh});servMerit(s,BAL.ag.par3.house.merit);log(`Xin Nội vụ phủ ghi công cho ${nm}: công lao +${BAL.ag.par3.house.merit} (nay ${s.mp}/${BAL.dbMerit}). Bạc ${affTxt(gR.bac)}, Danh ${affTxt(gR.danh)}.`)}else{recommend(s.sid);log(`Ghi công cho ${nm}: công lao nay ${s.mp}/${BAL.dbMerit}.`)}}})));return}
  if(!lo.ok){A.push(mk("vừa",`Thăng phẩm lên ${nx}`,{o:0,lock:true,t:`thiện cảm cần ${BAL.dbLoyal} (nay ${s.loyal})`,x:`${nm} lên ${nx}`}));return}
  const cost=dbCost(s),od=dbOdds(S,s);
  A.push(mk("vừa",`Thăng phẩm lên ${nx}`,Object.assign({o:od,c:{bac:-cost},x:`${nm} lên ${nx}, thiện cảm +${BAL.dbGain}`,risk:`kẻ hầu khác ghen tị (thiện cảm -${BAL.dbEnvy}) · hỏng: ${nm} thiện cảm -${BAL.dbFail}, không mất bạc${!isM?" · có thể xin Hoàng hậu / Thái hậu chuẩn thay bạc":""}`},S.bac<cost&&isM?{lock:true,t:`cần ${cost} bạc`}:{},
   {act:1,nopay:1,run:()=>{if(!isM&&typeof spOpen==="function"){S.payOnPick=0;spOpen(s);return}if(S.bac<cost||!can(BAL.btn.dbsv.k))return;const fz=dbOdds(S,s);spend(BAL.btn.dbsv.k);return srAs(s,()=>fzRun(fz,null,()=>dbDo(S,s)))}})))});
 /* NÂNG ĐỠ · Nặng (maids only) */
 if(s.role==="eunuch")A.push(mk("nặng","Tiến cử lên hầu Hoàng thượng",{o:0,lock:true,t:"chỉ cung nữ mới được tiến cử hầu Hoàng thượng",x:"được phong phi tần"}));
 else{const od=srTcOdds(),room=roomFor("consort"),am=typeof amOn==="function"&&amOn(),close=am?BAL.mline.riseLoy:BAL.loy.close;
  A.push(mk("nặng","Tiến cử lên hầu Hoàng thượng",Object.assign({o:room?od:100,c:{bac:-B.tc.bac},x:room?`${nm} được phong ${RANKS[0].n}${am?"":` (${chanceW(BAL.rk.maidRise)})`}; thiện cảm từ ${close} trở lên: nàng nhớ ơn, thành người phe ngươi`:`hậu cung chưa có chỗ: ${nm} được sủng hạnh, có chỗ thì được phong`,
   risk:`${nm} rời cung ngươi, Nội vụ phủ đưa người mới (thiện cảm ${B.newLoy}) · thiện cảm dưới ${close}: nàng quay lưng, thành đối thủ tranh sủng${S.tonight?" · đêm nay của ngươi nhường cho nàng":""}`},
   S.bac<B.tc.bac?{lock:true,t:`cần ${B.tc.bac} bạc (lót tay Kính sự phòng)`}:(S.emp&&S.emp.away)?{lock:true,t:"Hoàng thượng không có trong cung"}:{},
   {run:()=>{if(S.bac<B.tc.bac)return;log(srTcRun(s))}})))}
 /* XỬ TRÍ · Nhẹ (Tra khảo of a found spy comes from hsvActs and takes this slot) */
 const spy=!isM&&s.spyFor&&s.spyFor!=="me"&&typeof knSoldK==="function"&&knSoldK(s);
 if(!spy)A.push(mk("nhẹ",fault?`Răn dạy vì ${c.txt}`:"Răn dạy",{o:100,c:{},x:fault?`giữ kỷ cương: kẻ hầu khác thiện cảm ${balSg(BAL.eff.j24.loyalJudgeServ_2)}`:`<span class="g">${typeof svDreadTxt==="function"?svDreadTxt():"kẻ hầu khác sợ, khó bị mua chuộc"}</span>`,
  risk:fault?`${nm} thiện cảm -${balAb(BAL.eff.j24.loyalJudgeServ)}`:`không có lỗi: ${nm} thiện cảm -${balAb(BAL.eff.j24.loyalJudgeServ_3)}, Đức ${balSg(BAL.eff.j24.ducJudgeServ)}, kẻ hầu khác thiện cảm -${balAb(BAL.eff.j24.loyalJudgeServ_4)}; ${he} mang hận, có thể lén bán tin`,run:()=>{judgeServ(s,"phat")}}));
 /* XỬ TRÍ · Vừa */
 if(srNgoai(s))A.push(mk("vừa","Gọi về hầu trong",{o:100,c:{},x:`thiện cảm ${balSg(B.ngoai.back)} · lại sai việc kín được`,run:()=>{log(srNgoaiSet(S,s,false))}}));
 else A.push(mk("vừa","Điều đi việc ngoài",{o:100,c:{},x:`<span class="g">${he} ít nghe chuyện trong phòng: lỡ miệng ít đi một nửa, người cung khác khó gặp ${he}, bị đuổi cũng ít chuyện để bán</span>`,risk:`thiện cảm -${B.ngoai.loy} · không sai đi dò la, việc kín, phòng bị được${!isM&&typeof thcIs==="function"&&thcIs(S,s)||isM&&typeof thcIs==="function"&&thcIs(S,s)?" · thôi làm cung nữ thân cận":""}`,run:()=>{log(srNgoaiSet(S,s,true))}}));
 /* XỬ TRÍ · Nặng */
 const sell=servSellO(S,s);
 A.push(mk("nặng","Trả về Nội vụ phủ",Object.assign({o:H.fireOk,fix:1,c:{bac:-H.swapBac,danh:-H.swapDanh},x:`${nm} rời cung ngươi, Nội vụ phủ đưa người khác đến thay (nết chưa rõ)`,
  risk:`đuổi 2 người trong nửa năm: ${spPiece("Danh","danh",-H.swapTwiceDanh)} · ${nm} mang hận, về Nội vụ phủ vẫn sống, có thể sang hầu cung khác${sell>0?` · ${he} đem chuyện của ngươi bán cho kẻ thù: ${chanceW(sell)}`:""}`},S.bac<H.swapBac?{lock:true,t:`thiếu bạc (cần ${H.swapBac})`}:{},
  {run:()=>{if(S.bac<H.swapBac)return;if(isM)log(srFireMaid());else servAct("doi",s.sid)}})));
 /* every row: the run is wrapped with the result frame (one result per tier: real numbers + the person, MAIN 210 (a)) */
 A.forEach(a=>{try{srFace(s,a)}catch(e){console.error("srFace",e)}const f=a.run;delete a.run;const lab=`${a.n} · ${nm}`;a.open=()=>{if(a.lock)return;const bf=rsnap();const kk=a.nopay?0:talkK(a);const ok=f();srPay(kk);srDone(lab,bf,ok===false?false:ok===true?true:null);try{render()}catch(e){}}});
 return A}

/* RV-215 r1 (law 3): every row's face says ALL of it before the tap — x = what she gets (thành) + every certain loss as «kèm:» segments, risk = only what a
   FAILED roll adds (hỏng), hint = the kit hint grammar «thành …; hỏng thì …; nhưng …» (jk2b kitHint, as jcover covHint) from the same BAL values. */
function srFace(s,a){const H=BAL.house,B=srB(),nm=s.name,he=srHe(s),mk=v=>typeof markTxt==="function"?markTxt(v):v,n=a.n,G=[],K=[],P=[];let f="";
 /* G = gains (thành) · K = certain losses (kèm) · P = what she pays besides the Tốn row (hint only) · f = what a FAILED roll adds (hỏng, a.lx); no comma inside an item (the kit splits lists at commas) */
 const isM=srIsM(s),am=typeof amOn==="function"&&amOn(),close=am?BAL.mline.riseLoy:BAL.loy.close,c=s.cause,E=BAL.eff.j24;
 if(n==="Ban thưởng"){const v=c&&!c.fault?E.loyalJudgeServ_7:E.loyalJudgeServ_9;G.push(`${nm} thiện cảm ${balSg(v)}`);if(c&&!c.fault)G.push(`kẻ hầu khác thiện cảm ${balSg(E.loyalJudgeServ_8)}`);P.push(`Bạc -${H.thuongBac}`)}
 else if(/^Tha lỗi/.test(n)){G.push(`${nm} thiện cảm ${balSg(E.loyalJudgeServ_5)}`);K.push(`kẻ hầu khác thiện cảm -${balAb(E.loyalJudgeServ_6)}`)}
 else if(n==="Xin ghi công"){G.push(`${nm} công lao +${BAL.ag.par3.house.merit}`,`còn thiếu ${BAL.dbMerit-(s.mp||0)} công lao mới đủ thăng phẩm`);P.push(`Bạc -${H.upBac}`,`${spPiece("Danh","danh",-H.upDanh)}`)}
 else if(/^Thăng phẩm lên /.test(n)&&!a.lock){G.push(`${nm} lên ${n.replace(/^Thăng phẩm lên /,"")}`,`${nm} thiện cảm +${BAL.dbGain}`);K.push(`kẻ hầu khác ghen tị — thiện cảm -${BAL.dbEnvy}`);f=`Nội vụ phủ không duyệt: không mất bạc · ${nm} thiện cảm -${BAL.dbFail}`;P.push(`Bạc -${dbCost(s)}${!isM?" (hoặc xin Hoàng hậu / Thái hậu chuẩn)":""}`)}
 else if(n==="Tiến cử lên hầu Hoàng thượng"&&!a.lock){const room=roomFor("consort");
  if(room)G.push(`${nm} được phong ${RANKS[0].n}`,`${nm} đủ thân (thiện cảm từ ${close}) thì nhớ ơn ta`);else G.push(`${nm} được Hoàng thượng sủng hạnh`,`hậu cung có chỗ thì được phong ${RANKS[0].n}`);
  K.push(`mất ${nm} khỏi cung ta — Nội vụ phủ đưa người mới chưa thân`,`${nm} chưa đủ thân thì thành đối thủ tranh sủng và oán ta`);if(S.tonight)K.push(`mất đêm nay (nhường cho ${nm})`);
  if(room&&!am)f=`${nm} chỉ hầu một đêm chưa được phong`;P.push(`Bạc -${B.tc.bac}`)}
 else if(/^Răn dạy/.test(n)){if(c&&c.fault){G.push(`giữ kỷ cương — kẻ hầu khác thiện cảm ${balSg(E.loyalJudgeServ_2)}`);K.push(`${nm} thiện cảm -${balAb(E.loyalJudgeServ)}`)}
  else{G.push(typeof svDreadTxt==="function"?svDreadTxt().replace(/,/g," —").replace(/:\s*/g," — "):"kẻ hầu sợ chủ");K.push(`${nm} thiện cảm -${balAb(E.loyalJudgeServ_3)}`,`${spPiece("Đức","duc",E.ducJudgeServ)}`,`kẻ hầu khác thiện cảm -${balAb(E.loyalJudgeServ_4)}`,`${nm} mang hận và có thể lén bán tin`)}}
 else if(n==="Điều đi việc ngoài"){G.push(`${nm} ít nghe chuyện trong phòng — lỡ miệng ít đi một nửa`,`người cung khác khó gặp ${nm}`);K.push(`${nm} thiện cảm -${B.ngoai.loy}`,`không sai ${nm} dò la · việc kín · phòng bị được`.replace(/ · /g," hay "));if(typeof thcIs==="function"&&thcIs(S,s))K.push(`${nm} thôi làm cung nữ thân cận`)}
 else if(n==="Gọi về hầu trong"){G.push(`${nm} thiện cảm ${balSg(B.ngoai.back)}`,`lại sai ${nm} việc kín được`)}
 else if(n==="Trả về Nội vụ phủ"){const sell=servSellO(S,s);G.push(`${nm} rời cung ta`,`Nội vụ phủ đưa người khác đến thay (nết chưa rõ)`);f=`Nội vụ phủ không duyệt: ${nm} ở lại · Bạc và Danh vẫn mất`;
  K.push(`${nm} mang hận — về Nội vụ phủ vẫn sống và có thể sang hầu cung khác`);if(sell>0)K.push(`${nm} đem chuyện của ta bán cho kẻ thù (${chanceW(sell)})`);P.push(`Bạc -${H.swapBac}`,`${spPiece("Danh","danh",-H.swapDanh)} (đuổi 2 người trong nửa năm: ${spPiece("Danh","danh",-H.swapTwiceDanh)})`)}
 else return a;
 /* the odds word leads (Tiến cử shows it even when sure: MAIN 211 (1)); a failed roll is its own «hỏng:» row in her words (the kit's soft «Tốn công» line never stands in for it) */
 const od=oddsOf(a)<100&&typeof word==="function"?word(oddsOf(a))+" · ":"";/* a sure row (o 100: a free seat under jagmaid) carries no word, else the kit adds a «Bại» that cannot happen */
 a.x=od+"thành: "+G.map(x=>`<span class="g">${x}</span>`).join(" · ")+K.map(x=>" · kèm: "+x).join("")+(f?" · hỏng: "+f:"");delete a.risk;delete a.lx;
 a.sumT=(typeof fmt==="function"?fmt(a.c||{}):"").replace(/<[^>]+>/g,"").replace(/ · /g,", ");a.sumL=K.join(", ")+(f?`${K.length?"; ":""}hỏng thì ${f.replace(/ · /g,", ")}`:"");
 if(n==="Tiến cử lên hầu Hoàng thượng")K.splice(0,K.length,`${nm} rời cung ta`,`Nội vụ phủ đưa người mới (thiện cảm ${B.newLoy})`,`thiện cảm dưới ${close} thì ${nm} thành đối thủ tranh sủng`).concat(S.tonight?[]:[]);if(n==="Tiến cử lên hầu Hoàng thượng"&&S.tonight)K.push(`mất đêm nay (nhường cho ${nm})`);
 a.hint=`${mk(G.join(", "))}${f?`; hỏng thì ${mk(f.replace(/ · /g,", "))}`:""}${K.length||P.length?`; nhưng ${mk(P.concat(K).join(", "))}`:""}`;return a}
/* the two doors (DOOR engine, jdoor): members by name, the tier in the title «<việc> · nhẹ» */
const SR_NDO=/^(Ban thưởng$|Tha lỗi cho (nàng|hắn)$|Thăng phẩm( lên |$)|Xin ghi công$|Tiến cử lên hầu Hoàng thượng$)/,SR_XTRI=/^(Răn dạy( vì |$)|Tra khảo$|Điều đi việc ngoài$|Gọi về hầu trong$|Trả về Nội vụ phủ$)/;
function srTierOf(a){if(a&&a.tier)return a.tier;if(a&&a.n==="Tra khảo")return "nhẹ";return ""}
function srDoorRows(){try{const D=window.DOOR;if(!D||!D.add||D.byK("ndo"))return;
 D.add({k:"ndo",n:"Nâng đỡ",kinds:["serv","maid"],rep:null,h:"Nâng đỡ kẻ hầu của ngươi:",re:SR_NDO,tier:srTierOf});
 D.add({k:"xtri",n:"Xử trí",kinds:["serv","maid"],rep:null,h:"Xử trí kẻ hầu của ngươi:",re:SR_XTRI,tier:srTierOf});
 /* jone (door-onetap): a door not in ONE.M is a ONE-TAP auto pick — these two are TIER doors: the choice card nhẹ · vừa · nặng, she picks (law 2) */
 try{if(typeof ONE==="object"&&ONE&&ONE.M){ONE.M.ndo={mode:"tier",t:[["nhẹ",/^(Ban thưởng|Tha lỗi cho )/],["vừa",/^(Thăng phẩm|Xin ghi công)/],["nặng",/lên hầu Hoàng thượng$/]]};
  ONE.M.xtri={mode:"tier",t:[["nhẹ",/^(Răn dạy|Tra khảo$)/],["vừa",/(đi việc ngoài|về hầu trong)$/],["nặng",/về Nội vụ phủ$/]]}}}catch(e){}
 /* the old «Thưởng phạt» door (jhouse hsvDoorRow) has no members left on her own servants */
 try{const o=D.byK("sj");if(o)o.re=/^(Thưởng|Phạt|Tha lỗi$|Đổi người$)/}catch(e){}}catch(e){}}
/* the old rows these two doors replace (same features, now in their tier) */
const SR_OLD=/^(Thưởng vì |Thưởng vô cớ$|Phạt vì |Phạt vô cớ$|Tha lỗi$|Tiến cử$|Đổi người$|Đề bạt lên )/;
const SR_SEND=/^(Sai đi dò la|Nghe ngóng chung|Dò la tin tức|Giao việc phòng bị|Đổi việc phòng bị)$/;
(function(){const t0=talkOpts;talkOpts=function(p){const s=srOwn(p);if(!s||!srOn()||typeof DOOR!=="object"||typeof doorFold!=="function")return t0.apply(this,arguments);
  /* this module loads after jdoor: the raw list is read (DOOR.raw), the old rows taken out, the two matters put in, and the list folded again */
  let A;DOOR.raw++;try{A=t0.apply(this,arguments)}finally{DOOR.raw--}if(!Array.isArray(A))return A;
  try{srDoorRows();let L=A.filter(a=>!(a&&SR_OLD.test(String(a.n||""))));
   if(srNgoai(s))L=L.map(a=>a&&SR_SEND.test(String(a.n||""))?Object.assign({},a,{lock:true,t:`${s.name} đang làm việc ngoài`}):a);
   L=L.map(a=>a&&a.n==="Tra khảo"?Object.assign({},a,{tier:"nhẹ"}):a).concat(srvRoadActs(s));A=L}catch(e){console.error("jsrvroad talkOpts",e)}
  return DOOR.raw>0?A:doorFold(p,A)}})();
/* her card line: why she is suspected, and the outside work */
(function(){if(typeof hsvInfo!=="function")return;const h0=hsvInfo;hsvInfo=function(s){let r=h0.apply(this,arguments);try{if(srNgoai(s))r+=" · Đang làm việc ngoài";const w=srWhyTxt(s);if(w)r+=" · "+w}catch(e){}return r}})();
(function(){if(typeof popCard!=="function")return;const c0=popCard;popCard=function(p){try{if(p&&p.kind==="maid"&&S&&S.maid){const w=srWhyTxt(S.maid);let inf=String(p.info||"").replace(/ · (Bị nghi: [^·]*(· \d+ lần)?|Đang làm việc ngoài)/g,"");if(srNgoai(S.maid))inf+=" · Đang làm việc ngoài";if(w)inf+=" · "+w;p.info=inf}}catch(e){}return c0.apply(this,arguments)}})();
/* ---- the Cung nhân tab = info only (owner OD 27/11 ~00:32Z «Hậu cung = info only; acts only by MEETING the person», jamove): her servant's info lines
   there say why she is suspected and whether she works outside; the two doors are on her person card (room stage, reached by «Tìm gặp») ---- */
(function(){if(typeof bondBars!=="function")return;const b0=bondBars;bondBars=function(s){let h=b0.apply(this,arguments);try{if(srOn()&&s&&(s===S.maid||(S.staff||[]).includes(s))){const L=[srNgoai(s)?"Đang làm việc ngoài":"",srWhyTxt(s)].filter(Boolean);if(L.length)h+=`<span class="past">${L.join(" · ")}</span>`}}catch(e){}return h}})();
/* the «Xử trí» door header on the stage names why she is suspected */
(function(){if(typeof PEND!=="object"||!PEND.door)return;const d0=PEND.door;PEND.door=pp=>{const r=d0(pp);try{if(r&&pp&&(pp.k==="xtri"||pp.k==="ndo")){const p=curPeople()[pp.i];const s=srOwn(p);
  if(s){const M={};srvRoadActs(s).forEach(a=>{if(a.hint)M[a.n]=a.hint});for(const o of r.o||[]){const nm=String(o.n||"").split(" · ")[0];if(M[nm])o.hint=M[nm]}}
  const w=pp.k==="xtri"&&s&&srWhyTxt(s);if(w)r.t+=` <span class="r">${w}.</span>`}}catch(e){console.error("jsrvroad door",e)}return r}})();
/* ---- (3) NPC masters: the outside work for a servant she half-trusts (law 1); Trả về below BAL.svt.tin.out stays jsvt's ---- */
/* N7b (law 1 probe, no behaviour change): the NPC master's choice rule, before the dice — who she would send out («Điều đi việc ngoài») / call back
   («Gọi về hầu trong»); srNpcMonth rolls on exactly these, the role-parity scan reads them (her buttons = the same srNgoaiSet) */
function srNpcWho(p,back){const B=srB().npc,O=[];try{if(!p||p===S||!p.alive||p.out)return O;for(const s of (p.staff||[])){if(!s||s.spyFor)continue;let t=100;try{t=tinOf(s)}catch(e){}
  if(back?(s.ngoai&&t>=B.backTin):(!s.ngoai&&t<B.ngoaiTin&&t>=BAL.svt.tin.out))O.push(s)}}catch(e){console.error("jsrvroad who",e)}return O}
function srNpcMonth(){let n=0;try{const B=srB().npc;for(const p of liveRivals(true)){if(!p||!p.alive||p.out)continue;const Wo=srNpcWho(p,false),Wb=srNpcWho(p,true);for(const s of (p.staff||[])){if(!s||s.spyFor)continue;
  if(Wo.includes(s)&&roll(B.ngoaiRoll)){srNgoaiSet(p,s,true);n++}
  else if(Wb.includes(s)&&roll(B.ngoaiRoll)){srNgoaiSet(p,s,false);n++}}}}catch(e){console.error("jsrvroad npc",e)}SRV_ROAD.npc+=n;return n}
const SRV_ROAD={npc:0};
(function(){if(typeof servMonth!=="function")return;const m0=servMonth;servMonth=function(){const ev=m0.apply(this,arguments);try{srNpcMonth()}catch(e){}return ev}})();

/* MAIN 211 (4) interim door face (until B-KIT-ROWS KIT READY): the «Nâng đỡ» / «Xử trí» button line names each tier's row, what it costs and what is lost —
   «nhẹ Ban thưởng — tốn Bạc 10 — mất …» — built from the members' own faces (srFace), never a hidden cost. */
(function(){if(typeof doorFold!=="function")return;const f0=doorFold;doorFold=function(p,A){const out=f0.apply(this,arguments);try{const s=srOwn(p);if(!s||!Array.isArray(out))return out;
  const R=srvRoadActs(s);for(const d of out){if(!d||(d.door!=="ndo"&&d.door!=="xtri"))continue;const re=d.door==="ndo"?SR_NDO:SR_XTRI;
   /* MAIN 211 interim face (until B-KIT-ROWS): one kit act row per tier (kb / kr / krl / krv / ef — the act-card row parts j19/j63 draw for every card):
      «Nhẹ  <việc> · Tốn 1 khắc Bạc 10 · Mất …» — exact amounts paid (as the Tốn row), losses in the kit marks (markTxt), no tier name in Được */
   const T={"nhẹ":"Nhẹ","vừa":"Vừa","nặng":"Nặng"},M=R.filter(a=>re.test(a.n)),esc=v=>String(v||"").replace(/<[^>]+>/g,""),mk=v=>typeof markTxt==="function"?markTxt(v):v;
   /* the act card keeps only its own row kinds (Tốn / Được / Mất / Kèm / Ghi chú; any other row folds into «Ghi chú»): ONE Tốn row and ONE Mất row, each listing
      the tiers in order «Nhẹ <việc> 1 khắc, Bạc 10 · Vừa … · Nặng …» */
   const ok=M.filter(a=>!a.lock),it=(c,h)=>`<span class="ef ${c}">${h}</span>`,sep=`<span class="ksep">·</span>`;
   const ton=M.map(a=>it(a.lock?"n":"t",`${T[a.tier]||a.tier} ${esc(a.n)}: ${a.lock?esc(a.t):`${talkK(a)} khắc${a.sumT?", "+esc(a.sumT).replace(/-(\d)/g,"$1"):""}`}`)).join(sep);
   const mat=ok.filter(a=>a.sumL).map(a=>it("r",`Mất (${(T[a.tier]||a.tier).toLowerCase()} ${esc(a.n)}): ${mk(esc(a.sumL).replace(/^mất /,""))}`)).join(sep);/* the pop-up keeps Tốn and Ghi chú rows on a door face (Kèm / Mất rows are its members' own), so each tier's loss is a «Mất (<tier> <việc>): …» item there */
   d.srvFace=`<span class="kb"><span class="kr kr-ton"><span class="krl">Tốn</span><span class="krv klist">${ton}</span></span>${mat?`<span class="kr kr-note"><span class="krl">Ghi chú</span><span class="krv klist">${mat}</span></span>`:""}</span>`;d.x=M.map(a=>`${T[a.tier]} ${esc(a.n)}`).join(" · ");delete d.w;d.o=100}}catch(e){console.error("jsrvroad face",e)}return out};window.doorFold=doorFold})();(function(){if(typeof optLine!=="function")return;const o0=optLine;optLine=function(a){return a&&typeof a.srvFace==="string"?a.srvFace:o0.apply(this,arguments)}})();
Object.assign(window,{SRV_ROAD,srNpcWho,srvRoadActs,srWhyTxt,srWhyAdd,srNgoaiSet,srFireMaid,srTcRun,srToPool,srNpcMonth});
