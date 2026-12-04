/* ================= jtwoway: LUẬT CÂN BẰNG HAI CHIỀU (owner 16/11 s21; people-life HANDOVER:L46 + OD:L1386) =================
   "Tao có cái gì thì NPC phải có cái đó ... nó làm được cái gì thì tao cũng phải có cái đó."
   ONE deed table TW for the social / regard deeds that both sides do. Each deed is one function run(a,t) for any doer a (the player S
   or an NPC) and any target t; its COST lives once in BAL.tw (the player's old card numbers, unchanged for her) and is paid the same way
   by everyone (twPay); its odds are odA(a, base) for everyone (od(b) = odA(S,b)).
   - NPC side: the weekly social menu SOC (j28) and the monthly drips in npcMonthly (j8) now run these deeds: they PAY the player's
     costs (Sức / bạc / Danh / Đức) and roll the player's odds; when the NPC cannot pay, the deed does not happen.
   - Player side: her talk options (topicOpts j9, talkOpts hh/th j2) read the same BAL.tw costs; deeds that only NPCs had get a player
     option in the same talk list (kit option rows, popCard/pdlg), same requirements, odds and effects.
   WHEN an NPC acts (frequency, khắc budget) is NOT changed here: that is the NPC agent loop (Foreman C, AG1–AG6, npc-agent.md §5).
   ===================================================================================================================== */
Object.assign(BAL,{tw:{
 help:{bac:-20},          /* Giúp đỡ nàng (j9) */
 apol:{danh:-1},          /* Tạ lỗi (j9) */
 thTH:{suc:-5},           /* Thỉnh an, chép kinh Thái hậu (j2 talk th) */
 thHH:{suc:-5},           /* Thỉnh an Hoàng hậu (j2 talk hh) */
 pray:{bac:-10},          /* Cầu tự ở Phụng Tiên điện (j2 deck) */
 ksp:{bac:-30},           /* Đút lót lật thẻ (j2 talk ksp) */
 fakeIll:{duc:-3},        /* Giả bệnh (j13 deck) */
 fakePreg:{bac:-60},      /* Giả mang thai (j2 deck) */
 humil:{danh:-1},         /* Hạ nhục (was NPC-only SOC.humiliate) */
 provoke:{},              /* Khiêu khích (j2 talk rival) */
 confNo:{danh:-3,th:-5},  /* Tịch thu vô cớ (Hoàng hậu, empAct conf) */
 reward:{bac:-30},        /* Ban thưởng (Hoàng hậu, empAct reward) */
 maid:{bac:-20},         /* buying a rival's maid (j70 bribe 'Dùng bạc' base price; j8 maidMonthP, NPC pays it too) */
 cold:{suc:-10},         /* petition to leave lãnh cung (j14 'Tìm chứng cứ minh oan'; NPC release attempt pays it too) */
 accBestow:40,            /* Tố giác thành: chance of a reward from the throne (was 100 for NPCs, 40 for her) */
 /* gains (one source, read by both sides and by the option text) */
 g:{help:10,helpOan:5,apol:15,thTH:[8,2,1,-2],thHH:[4,2,1,-3,5],thTHo:75,thHHo:70,prayO:50,pray:2,ksp:2,ill:3,illWk:2,illCatch:15,illDanh:6,confM:[2,3,1]/* = BAL.punW.heavy.m (one array) */,preg:[6,5,-5],ann:[6,5,6],
    provoke:[1,-15,10,9],humil:[10,2],visit:[5,3],mediate:10,flaunt:2,flauntDanh:1/* E-GAIN3b law 3: Khoe quà ngự ban = the whole palace sees the throne's favour: Danh + for the doer (both sides, law 1) */,test:[3,-6,55],drop:20,coldRisk:2/* ACT-MOVE-6 F2 (MAIN 174 ruling): Lạnh nhạt with a truly fallen friend — each one who holds oán toward the fallen one lowers her oán toward the doer by this (her Nguy hiểm chung falls; both sides, law 1) */,follow:6,gossip:1,praiseO:60,warn:10,admon:5,admonCd:6,
    accFail:[8,25,20],vu:[10,5,4],ky:[3,1],conf:[20,15],reward:[20,10,3],
    /* pillow slander at night (her night2 option and an NPC's night, two-way row 24, AG2): odds = o[0] + Ân tình / o[1] + night score × o[2]
       − o[3] when he is Đa nghi − the target's Sủng / o[4] (he believes less against a favourite) + the speaker's Tâm cơ / o[5] (WHISPER-TGT, owner 29/11); thành: the target's Sủng −hit, liking −rel; hỏng: Đa nghi → the speaker's Sủng −dg[0], Danh −dg[1], else Sủng −fail */
    pillow:{o:[30,2,3,10,6,5],hit:10,rel:5,dg:[6,3],fail:2,relF:6,danhF:3,susp:[35,3]/* E2-NIGHT-FLOW (OD 30/11 ~13:50Z NẶNG «Thì thầm bên gối»): hỏng = bị lộ → the target resents the speaker (quý -relF), ngài chán ghét (Sủng -fail, Danh -danhF); thành may add «bị nghi»: the target Danh -susp[1] by chance susp[0] — her and every NPC (jagemp pillowDo) */}}
}});
function twCost(k){return (BAL.tw&&BAL.tw[k])||{}}
/* can doer a pay deed k? (the player's rule: bạc ≥ price; a Sức cost needs more Sức than it costs, j76) */
function twCanPay(a,k){const c=twCost(k);if(c.bac<0&&(a.bac||0)<-c.bac)return false;if(c.suc<0&&(a.suc||0)+c.suc<=0)return false;return true}
function twPay(a,k){const c=twCost(k);if(!Object.keys(c).length)return;if(a===S)apply(c);else ap(a,c);window.__actPaidSuc=(window.__actPaidSuc||0)+(a!==S&&c.suc<0?-c.suc:0)}
function twAp(a,o){if(a===S)apply(o);else ap(a,o)}
function twNm(a){return NMc(a)}
const TW={};
function TWD(k,o){o.k=k;TW[k]=o}
/* run deed k: pays (unless the caller already paid, as the player's talk() does with a.c), rolls the shared odds, applies the effect */
function twDo(a,t,k,paid){const D=TW[k];if(!D||!a)return"";try{if(D.req&&!D.req(a,t))return"";if(!paid){if(!twCanPay(a,k))return"";twPay(a,k)}
 const o=D.o?D.o(a,t):100;/* ODDS CAP: a sure deed rolls at the cap too (hers through talk() already rolled: paid) and fails softly, nothing happens */
 if(o>=100&&!(a===S&&paid)&&!roll(BAL.odds.hi))return a===S?oddsSoft("",null):"";const ok=o>=100||aRoll(o,a);/* her deed inside fzRun (talk card, j2) rolls the odds she saw (j9) */return D.run(a,t,ok)||""}catch(e){console.error(e);return""}}
const G=()=>BAL.tw.g;
/* --- deeds both sides had (NPC side now pays and rolls like hers) --- */
TWD("help",{n:"Giúp đỡ nàng",req:(a,t)=>!!t,run:(a,t)=>{relAdd(a,t,G().help);oanAdd(t,a,-G().helpOan);return `${twNm(a)} sang giúp ${NM(t)} việc khó`}});
TWD("apol",{n:"Tạ lỗi",req:(a,t)=>!!t&&oan(t,a)>0&&(a===S||netForgive(t,a))/* jmend: an NPC never pays for a refused apology (her row is locked instead) */,run:(a,t)=>{if(!netForgive(t,a))return netRefused(a,t,"hạ mình tạ lỗi với");oanAdd(t,a,-G().apol);return `${twNm(a)} hạ mình tạ lỗi với ${NM(t)}`}});
TWD("thTH",{n:"Thỉnh an, chép kinh",req:()=>!S.thDead,o:a=>odA(a,G().thTHo),run:(a,t,ok)=>{const g=G().thTH;if(ok)twAp(a,{th:g[0],danh:g[1],duc:g[2]});else twAp(a,{th:g[3]});return `${twNm(a)} sớm hôm hầu hạ Thái hậu${ok?"":", Thái hậu không vui"}`}});
TWD("thHH",{n:"Thỉnh an",req:(a,q)=>!!q&&q!==a,o:a=>odA(a,G().thHHo),run:(a,q,ok)=>{const g=G().thHH;if(ok){twAp(a,{hh:g[0],danh:g[1],duc:g[2]});if(q!==S)q.ghen=cl((q.ghen||0)-g[4],0,100)}else twAp(a,{hh:g[3]});return `${twNm(a)} sang thỉnh an Hoàng hậu`}});
/* E2-PARITY-FIX-2 (law 1, RV-E2-37 item 2): ONE gate for her «Cầu tự · nhẹ» (jgthai cauNhe calls this req/o/run) and every NPC (SOC.pray → twDo):
   locked only while a prayer still holds. The old extra «fert>0» lock was NPC-only and order-bound (pray → medicine was allowed, medicine → pray
   refused); the prayer and the Thái y medicine are two boons that add up in conceiveRaw (BAL.conceive pray + fert) and her nặng grants both at once. */
TWD("pray",{n:"Cầu tự ở Phụng Tiên điện",req:a=>!(a.pray>0),o:a=>odA(a,G().prayO),run:(a,t,ok)=>{if(ok)a.pray=G().pray;return `${twNm(a)} lên Phụng Tiên điện thắp hương cầu tự`}});
TWD("ksp",{n:"Đút lót lật thẻ",req:a=>!(a.tablet>0),run:a=>{a.tablet=G().ksp;return `${twNm(a)} đút lót Kính sự phòng để được lật thẻ`}});
TWD("fakeIll",{n:"Giả bệnh",req:a=>!a.fakeIll&&!illOf(a),run:a=>{a.fakeIll=G().illWk;twAp(a,{sung:G().ill});return `${twNm(a)} cáo bệnh, Hoàng thượng thương xót`}});
TWD("fakePreg",{n:"Giả mang thai",req:a=>!a.preg&&(a.tamco||0)>=50,o:a=>odA(a,a.tamco||0),run:(a,t,ok)=>{const g=G().preg;if(!ok){twAp(a,{danh:g[2]});return `Thái y không chịu tiếp tay cho ${NM(a)} giả mang thai`}
 a.preg=1;a.fake=1;a.hidden=false;a.pregWk=wk();twAp(a,{sung:g[0],th:g[1]});const r=`${twNm(a)} báo tin có thai`;if(a!==S&&typeof pregNews==="function")pregNews(a,r);/* PREG-SEQ: news (the palace cannot tell it is fake) */return r}});
TWD("announce",{n:"Báo tin có thai",req:a=>a.preg&&a.hidden,run:a=>{const g=G().ann;a.hidden=false;twAp(a,{sung:g[0],th:g[1]});
 /* the same jealousy she raises when she announces (ghenAll): every other consort's ghen; when an NPC announces, the player has no ghen bar → resentment */
 liveRivals(true).forEach(x=>{if(x!==a)ghenUp(x,g[2],`nghe ${twNm(a)} báo tin có thai`,a)});const r=`${twNm(a)} báo tin có thai`;if(a!==S&&typeof pregNews==="function")pregNews(a,r);/* PREG-SEQ: an NPC's announcement is palace news (every path: j8, the agent tick) */return r}});
TWD("provoke",{n:"Khiêu khích",req:(a,t)=>!!t,run:(a,t)=>{const g=G().provoke;twAp(a,{danh:g[0]});relAdd(a,t,g[1]);if(t!==S)ghenUp(t,g[2],`bị ${twNm(a)} khiêu khích`,a);else oanAdd(S,a,g[3]);return `${twNm(a)} buông lời khiêu khích ${NM(t)}`}});
TWD("warn",{n:"Cảnh báo nàng",req:(a,t)=>!!t,run:(a,t)=>{const x=liveRivals(true).find(x=>x!==a&&x!==t&&(oan(x,t)>=netTh(x,"act")||bandVT(x,t)>=2));if(!x){affAdd(t,a,BAL.eff.jtwoway.run);return `${twNm(a)} nhắc ${NM(t)} đề phòng, nhưng không có căn cứ`}
 affAdd(t,a,G().warn);oanAdd(t,x,G().warn);if(t===S){S.dKnown=S.dKnown||{};S.dKnown[x.id]=wk();noteAdd(x.id,`${a.name} báo: nàng có ý hại ngươi`)}else t.shield=Math.max(t.shield||0,1);return `${twNm(a)} lén báo ${NM(t)} đề phòng ${x===S?"ngươi":x.name}`}});
/* --- deeds only NPCs had: now one deed for both (player option added below) --- */
TWD("visit",{n:"Thăm lúc ốm mệt",req:(a,t)=>!!t&&((t.suc||0)<50||!!t.preg),run:(a,t)=>{const g=G().visit;relAdd(a,t,g[0]);twAp(t,{suc:g[1]});return `${twNm(a)} sang thăm ${NM(t)} lúc ốm mệt`}});
TWD("mediate",{n:"Hòa giải",req:(a,t)=>!!t&&!!twFoeOf(a,t),run:(a,t)=>{const x=twFoeOf(a,t);/* RECEIVER CHOICE (jrcv RCVK.mediate): the one who holds the oán answers */return x?rcvAsk("mediate",a,t,key(x)):""}});
TWD("humil",{n:"Hạ nhục",req:(a,t)=>!!t&&rkOf(a)>=rkOf(t),run:(a,t)=>{const g=G().humil;oanAdd(t,a,g[0]);twAp(t,{danh:-g[1]});return `${twNm(a)} hạ nhục ${NM(t)} trước mặt cung nhân`}});
TWD("flaunt",{n:"Khoe quà ngự ban",req:a=>(a.sung||0)>=40,run:a=>{twAp(a,{danh:G().flauntDanh});liveRivals(true).forEach(x=>{if(x!==a)ghenUp(x,G().flaunt,`thấy ${twNm(a)} khoe quà ngự ban`,a)});return `${twNm(a)} đi khắp cung khoe quà ngự ban`}});
TWD("test",{n:"Thử lòng",req:(a,t)=>!!t&&aff(a,t)>=0,o:()=>G().test[2],run:(a,t,ok)=>{affAdd(a,t,ok?G().test[0]:G().test[1]);return `${twNm(a)} thử lòng ${NM(t)}: ${ok?"tin thêm một chút":"càng ngờ vực"}`}});
function twFallen(t){return !!t&&(!!t.out||!!t.confined||(t.sung||0)<25)}/* sa cơ: lãnh cung / cấm túc / out of favour (the old req) */
function twColdFoes(a,t){return liveRivals(true).filter(x=>x!==a&&x!==t&&oan(x,t)>0&&oan(x,a)>0)}
TWD("drop",{n:"Lạnh nhạt",req:(a,t)=>!!t&&aff(a,t)>=netTh(a,"than")&&twFallen(t)&&twColdFoes(a,t).length>0/* law 3: offered only when the step-away really lowers someone's oán */,run:(a,t)=>{affAdd(a,t,-G().drop);/* ACT-MOVE-6 F2: those who resent the fallen one see the doer step away: their oán toward the doer −coldRisk (law 1: any doer) */for(const x of twColdFoes(a,t))oanAdd(x,a,-G().coldRisk);return `${twNm(a)} lạnh nhạt với ${NM(t)} lúc sa cơ`}});
TWD("follow",{n:"Nương theo",req:(a,t)=>!!t&&rkOf(t)>rkOf(a)+1,run:(a,t)=>{relAdd(a,t,G().follow);return `${twNm(a)} nép theo ${NM(t)}`}});
/* E-GAIN3c law 3: «Rỉ tai» gains only by the foe it hurts — with no foe (nobody the teller resents at her own netThK(a,"host","hostLo") — her nết, ROW 9 / net-scan-rv) it gave nothing: offered only when a foe exists (her and an NPC: one req, law 1) */
function twGossipFoes(a,t){return liveRivals(true).filter(y=>y!==a&&y!==t&&hostility(a,y)>=netThK(a,"host","hostLo"))}
TWD("gossip",{n:"Rỉ tai chuyện trong cung",req:(a,t)=>!!t&&twGossipFoes(a,t).length>0,run:(a,t)=>{/* NPC-PURPOSE G3: the talk is about the one the teller resents (her foe, near-best by hostility) */const x=npwPick(twGossipFoes(a,t),y=>Math.max(0,hostility(a,y)-BAL.ag.why.min));if(x)ap(x,{danh:-G().gossip});return `${twNm(a)} rỉ tai ${NM(t)} chuyện trong cung${x?` về ${NM(x)}`:""}`}});
TWD("check",{n:"Soát quà được tặng",req:a=>(a.inv||[]).some(e=>!e.h),run:a=>{/* 2e4: her "Kiểm tra đồ" detection (j8 inspect: oSee odds per item, trail evidence) */const f=inspect(a);return f.length?`${twNm(a)} cho soát quà, tìm ra: ${f.join("; ")}`:`${twNm(a)} cho soát lại quà được tặng, không thấy gì lạ`}});
TWD("admon",{n:"Khuyên Hoàng thượng mưa móc đều khắp",req:(a,t)=>{if(!t||t===a||!(a===S?S.rank>=7:a.queen))return false;const f=typeof favNow==="function"?favNow():null;return !!f&&f.p===t&&!(t.admonWk!=null&&wk()-t.admonWk<G().admonCd)},
 run:(a,t)=>{twAp(t,{sung:-G().admon});t.admonWk=wk();return `${twNm(a)} khuyên Hoàng thượng “mưa móc đều khắp”, đừng chỉ sủng ${NM(t)}`}});
/* whom t resents most (not the doer): the quarrel a mediator can settle */
function twFoeOf(a,t){if(!t)return null;const L=[S].concat(liveRivals(true)).filter(x=>x!==a&&x!==t&&oan(t,x)>=netTh(t,"oan"));return L.sort((x,y)=>oan(t,y)-oan(t,x))[0]||null}
window.TW=TW;window.twDo=twDo;window.twCost=twCost;

/* ---------- NPC side: SOC (j28) deeds run the shared deed (cost + odds), or the shared ACT ---------- */
(function(){if(typeof SOC!=="object")return;const strip=r=>String(r||"").replace(/<[^>]+>/g,"").replace(/\.\s*$/,"").trim();
 const map={help:"help",apologise:"apol",serveTH:"thTH",pray:"pray",bribeksp:"ksp",provoke:"provoke",warn:"warn",visit:"visit",mediate:"mediate",humiliate:"humil",
  flaunt:"flaunt",test:"test",drop:"drop",follow:"follow",gossip:"gossip",check:"check"};
 for(const s in map){const o=SOC[s];if(!o)continue;const k=map[s],ok0=o.ok;
  o.ok=function(v,t){if(!twCanPay(v,k))return false;if(TW[k].req&&!TW[k].req(v,k==="follow"?twFollowT(v):k==="thHH"?queenP():t))return false;return ok0.apply(this,arguments)};
  o.run=function(v,t){return twDo(v,k==="follow"?twFollowT(v):t,k)}}
 /* "Khen nàng" (feign = warm words): the player's Khen tài nghệ, same odds */
 if(SOC.feign)SOC.feign.run=function(v,t){if(!roll(odA(v,G().praiseO+(v.tai||0)/5))){affAdd(t,v,BAL.eff.jtwoway.run_2);return `${v.name} khen ${NM(t)} mà nghe giả lả`}affAdd(t,v,BAL.eff.jtwoway.run_3);return `${v.name} niềm nở với ${NM(t)}, chuyện trò thân mật`};
 /* spying and befriending: the player's own ACT (free "Tự đi dò la" / paid "Kết giao"), same odds, same caught rules */
 if(SOC.spy)SOC.spy.run=function(v,t){return strip(ACT.spyk?runAct(v,t,"spyk"):"")};
 if(SOC.ally){const ok0=SOC.ally.ok;SOC.ally.ok=(v,t)=>ACT.ally.ok(v,t)&&ok0(v,t);SOC.ally.run=function(v,t){return strip(runAct(v,t,"ally"))}}})();
function twFollowT(v){const L=liveRivals(true).concat(S&&!S.out&&!S.dead?[S]:[]).filter(x=>x!==v&&rkOf(x)>rkOf(v)+1)/* RV row11-law1-r2 (law 1, family «NPC target list drops her»): an NPC may lean on HER too when she sits two ranks above (her «Nương theo» button = TW follow) */;return L.sort((a,b)=>rkOf(b)-rkOf(a))[0]||null}

/* ---------- Player side: her options read the same costs; NPC-only deeds become her options ---------- */
(function(){const t0=topicOpts;topicOpts=function(v){const A=t0.apply(this,arguments);try{if(!S||!v)return A;
  /* her existing options: costs/gains from BAL.tw (one source) */
  for(const a of A){if(a.n==="Giúp đỡ nàng"){a.c=twCost("help");a.x=`nàng ${pvQuy(v,G().help,"quý ngươi")} · oán -${G().helpOan}`;a.run=()=>{chatMark(v);return twDo(S,v,"help",true)+"."}}
   else if(a.n==="Tạ lỗi"){a.c=twCost("apol");a.x=`thành: oán -${G().apol}`;a.run=()=>{chatMark(v);return twDo(S,v,"apol",true)+"."}}}
  if(sameHouse(S,v))return A;
  const add=(k,x,kem)=>{const D=TW[k];if(!D||(D.req&&!D.req(S,k==="mediate"?v:v)))return;const c=twCost(k);
   A.push({n:D.n,tw:k,c:Object.keys(c).length?c:undefined,o:D.o?D.o(S,v):100,x,kem:kem||undefined/* EV-FACE-C-FIX: either-way side effect → kit Kèm row */,run:()=>{chatMark(v);return twDo(S,v,k,true)+"."}})};
  const g=G();
  /* ACT-MOVE-6 law 3 (RV-163G F1): a deed that hurts another is HER gain — written green (explicit class beats word colour), her own loss on «kèm:» */
  add("visit",`nàng ${pvQuy(v,g.visit[0],"quý ngươi")} · Sức nàng +${g.visit[1]}`);
  {const x=twFoeOf(S,v);if(x)add("mediate",`nàng bớt oán ${x.name} ${g.mediate}`,typeof rcvSabKem==="function"?rcvSabKem(v):"")/* EV-FACE-RESCAN-3 + EV-FACE-C-FIX (jrcv RCVK.mediate slot 3) — kit Kèm row (o.kem) */}
  add("humil",`thành: <span class="g">Danh nàng -${g.humil[1]}</span> · kèm: ${pvOanAny(g.humil[0],"nàng oán ngươi")}`);
  add("test",`thành: ngươi tin nàng hơn +${g.test[0]} · hỏng: ngờ vực ${g.test[1]}`);
  add("drop",`thành: <span class="g">kẻ ghét nàng bớt oán ngươi ${g.coldRisk}</span> · kèm: <span class="r">ngươi lạnh với nàng -${g.drop}</span>`);
  add("follow",`nàng ${pvQuy(v,g.follow,"quý ngươi")}`);
  add("gossip",`thành: <span class="g">phi tần ngươi ghét Danh -${g.gossip}</span> · không có ai để nói thì chỉ là chuyện phiếm`)/* E-GAIN3c: the foe's loss is her gain (explicit green, kit KP12) */;
  add("admon",`thành: <span class="g">Sủng nàng -${g.admon}</span> · <span class="g">hai tuần ngài để ý người khác</span>`);
  add("flaunt",`thành: ${spPiece("Danh","danh",g.flauntDanh)} · kèm: <span class="r">mọi phi tần khác ghen +${g.flaunt}</span>`)}catch(e){console.error(e)}return A}})();
/* her Thái hậu / Hoàng hậu greetings: the same BAL.tw cost (gains stay in her card's w/l, which read the same numbers) */
(function(){const t0=talkOpts;talkOpts=function(p){const A=t0.apply(this,arguments);try{if(p&&(p.kind==="th"||p.kind==="hh")){const g=G();for(const a of A){
  if(p.kind==="th"&&a.n==="Thỉnh an, chép kinh"){a.c=twCost("thTH");a.o=od(g.thTHo);a.w={th:g.thTH[0],danh:g.thTH[1],duc:g.thTH[2]};a.l={th:g.thTH[3]}}
  if(p.kind==="hh"&&a.n==="Thỉnh an"){a.c=twCost("thHH");a.o=od(g.thHHo);a.w={hh:g.thHH[0],danh:g.thHH[1],duc:g.thHH[2]};a.l={hh:g.thHH[3]}}}}
  if(p&&p.kind==="ksp")for(const a of A)if(a.n==="Đút lót lật thẻ"){a.c=twCost("ksp");a.go=()=>{S.tablet=G().ksp}}}catch(e){}return A}})();

/* PUNISHMENT BY WEIGHT (owner OD 26/11 ~04:25Z, review/home-way: «tùy thuộc vào cái mức độ nặng nhẹ mà mình cho nó cấm túc»; law 2/3/4):
   punish(p, why, sev) (j8), the same for her and every NPC (law 1). Each array = [Hoàng thượng thường, nóng nảy, nhân từ].
   lite  (sev 0, NHẸ: a place / etiquette slip, e.g. staying past closing): no cấm túc; cut = months of khất bổng (Nội vụ phủ holds back
         3 phần 10 of the next stipend, j20 cutPay); 0 = a warning only.
   mid   (sev 1, VỪA: the common fault): m = months of cấm túc; S.confined counts down at each new month (j3 monthTick), so 1 = the rest of
         the current month (a few days to 4 weeks).
   heavy (sev 2, NẶNG: grave crimes): demo = chance (in 100) of losing one rank instead; else m months of cấm túc (= BAL.tw.g.confM). */
try{BAL.punW={lite:{cut:[1,1,0]},mid:{m:[1,2,1]},heavy:{m:BAL.tw.g.confM,demo:[50,100,25]}}}catch(e){console.error("punW",e)}
