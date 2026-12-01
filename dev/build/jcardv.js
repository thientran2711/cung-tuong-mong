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
/* r2 (RV-E2-41 6): «Tâm» — sếp's word in her list — is her mood bar (jmood mbAdd, the real pushed amount comes back); an NPC has no bar: the same
   push sets her «Vui» feeling (jemo emoSet, BAL.cva.emoV) (law 1). cvFx returns the REAL change (Tâm after the bar's saturation) for the result line. */
function cvTam(p,n,why){if(!n)return 0;if(p===S){try{return mbAdd(n,why||"việc hiếm","cv")||0}catch(e){return 0}}try{emoSet(p,"vui",cvB().emoV,why||"")}catch(e){}return n}
function cvFx(p,o,why){const r=Object.assign({},o||{});if(!o)return r;const c=Object.assign({},o);if(c.tam){r.tam=cvTam(p,c.tam,why);delete c.tam}if(Object.keys(c).length)ap(p,c);if(!r.tam)delete r.tam;return r}
function cvFxW(o){const c=Object.assign({},o||{});const L=[];const t=c.tam;delete c.tam;let f="";try{f=fmt(c)}catch(e){f=Object.keys(c).map(k=>`${NAMES[k]||k} ${balSg(c[k])}`).join(", ")}if(f)L.push(f);if(t)L.push(`Tâm ${balSg(t)}`);return L.join(", ")}
/* r2 (RV-E2-41 12, law 6b): every giver is a REAL person of the game, named — the nợ-ân person, a court officer of S.court (Tổng quản, Thái y,
   thái giám Nội vụ phủ: they live, age, have feelings, sit in «Người trong cung»), the head of a real house (trS), Hoàng thượng / Thái hậu / Hoàng hậu */
function cvCourt(k){const c=S&&S.court&&S.court[k];return c&&c.name?c:null}
function cvAfMe(c){return (c&&c.af&&c.af.me)||0}
function cvHeadN(p){try{const h=tdHeadOf(p);return h?`${TDOFF[h.c]||h.c} ${h.name}`:""}catch(e){return ""}}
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
  const F=S.cvFam;if(F&&!F.done&&tdHead(F.c))L.push({k:"fam",c:F.c,name:`${TDOFF[F.c]||F.c} ${tdHead(F.c).name}`,alive:true})}
 const C=rivals.filter(v=>v.alive&&v.out&&v!==p&&!(typeof coldLife==="function"&&coldLife(v)));if(C.length){const v=p===S?C.reduce((m,v)=>!m||aff(v,S)>aff(m,S)?v:m,null):C.reduce((m,v)=>!m||hostility(v,S)>hostility(m,S)?v:m,null);L.push({k:"cold",o:v,name:v.name,alive:true})}
 return L[0]||null}
function cvFest(){try{return cvB().ad.fest.some(k=>FEST[k]&&S.month===+FEST[k].m)}catch(e){return false}}
/* ✓11 the good house the maid marries into = a real house of the court (trS), not hers, the one that likes her most → its head owes her (nợ ân «off») */
function cvBhHouse(p){try{const T=trS();const own=tdHouse(p);const L=CLANS.filter(c=>T.H[c]&&c!==own&&T.H[c].dadOf!=="me");if(!L.length)return null;return L.reduce((m,c)=>!m||cvAfMe(T.H[c])>cvAfMe(T.H[m])?c:m,null)}catch(e){return null}}
/* ✓3 one night on the road (the LIVE night: Sủng + Ân tình of j8 nightGain, conception by j8 night()) — no dialog, the whole result in the tap */
function cvNight(p){const g=nightGain(0);if(p===S){S.nights=(S.nights||0)+1;(S.nightLog=S.nightLog||[]).push(wk());apply({sung:g.sung});S.an=cl((S.an||0)+g.an,0,100);night(S)}
 else{(p.nightLog=p.nightLog||[]).push(wk());ap(p,{sung:g.sung});night(p)}return g.sung}
/* ✓7 nặng: the escape night itself, ONE tap (law 2 no chain; sếp «mở đường trốn mà không phải chuẩn bị từng bước»): her life ends free (LIVE ending
   «Trốn khỏi cung», rtEnd) or she is caught (LIVE rtCaughtEsc: lãnh cung or ban chết, nhà liên lụy) */
function cvFlee(g){const T=rtS();rtStat("tc_ok");rtEnd("tc_lien");T.tc=null;try{S.dad=Math.max(0,(S.dad||0)-cvB().dem.dadCut)}catch(e){}
 over("Trốn khỏi cung",`${S.name} theo lối ${g||"người quen"} chỉ, ra cổng Thần Vũ lúc đổi phiên gác. Ngươi đổi tên, sống đời thường dân ở một trấn nhỏ phương Nam. Nhà ngươi không kịp dời đi: cha bị cách chức, cả nhà bị liên lụy.`,"Trốn khỏi cung",true);return ""}
function cvGate(){return cvCourt("ped")}
const CV={
 mat_tau:{n:"Mật tấu riêng với Hoàng thượng",dom:"Mưu kế",src:p=>{const d=cvDebt(p,["eun"]);if(d)return{n:d[0].n,debt:d};return cvSt(p,"sung")>=cvG().sung?{n:"Hoàng thượng"}:null},
  tgt:p=>cvWorst(p,x=>evG(p,x)>=1),none:"chưa nắm chứng cứ về ai",
  T:[["vừa","Dâng mật tấu",null,()=>({}),(p,x)=>cvB().mt.o+evG(p,x)*cvB().mt.ev,(p,x)=>`${cvNm(x)} bị xử theo chứng cứ ${cvNm(p)} nắm (tâu thẳng lên vua)`,p=>`vua cho là gièm: ${cvNm(p)} ${cvFxW(cvB().mt.lose)}`,
   (p,x)=>{const e=evG(p,x),sev=e>=cvB().mt.heavy?2:1;evA(p,x,-e);punish(x,"bị mật tấu tội trước mặt vua",sev);return `Mật tấu đến tay vua, ${cvNm(x)} bị xử.`},
   p=>{cvFx(p,cvB().mt.lose);return `Vua đọc tấu, cau mày cho là lời gièm: ${cvNm(p)} ${cvFxW(cvB().mt.lose)}.`}]],npc:()=>0},
 th_tay:{n:"Mượn tay Thái hậu",dom:"Giao thiệp",src:p=>!S.thDead&&cvSt(p,"th")>=cvG().th?{n:"Thái hậu"}:null,tgt:p=>cvWorst(p),
  T:[["nhẹ","Thái hậu nhắc khéo",null,()=>({}),()=>cvB().th.o["nhẹ"],(p,x)=>`${cvNm(x)} Sủng ${balSg(cvB().th.nhe.sung)}, ${cvNm(p)} Danh ${balSg(cvB().th.nhe.danh)}`,p=>cvThLx(p),
    (p,x)=>{ap(x,{sung:cvB().th.nhe.sung});ap(p,{danh:cvB().th.nhe.danh});return `Thái hậu nhắc khéo ${cvNm(x)} trước mặt lục cung: ${cvNm(x)} Sủng ${balSg(cvB().th.nhe.sung)}; ${cvNm(p)} Danh ${balSg(cvB().th.nhe.danh)}.`},p=>cvThLose(p)],
   ["vừa","Thái hậu phạt chép kinh",null,()=>({}),()=>cvB().th.o["vừa"],(p,x)=>`${cvNm(x)} bị phạt chép kinh (cấm túc ${punishMonths(1)} tháng), ${cvNm(x)} Sủng ${balSg(cvB().th.vua.sung)}`,p=>cvThLx(p),
    (p,x)=>{punish(x,"bị Thái hậu phạt chép kinh",1);ap(x,{sung:cvB().th.vua.sung});return `Thái hậu phạt ${cvNm(x)} chép kinh: cấm túc ${x.confined||punishMonths(1)} tháng, Sủng ${balSg(cvB().th.vua.sung)}.`},p=>cvThLose(p)],
   ["nặng","Thái hậu ra mặt",(p)=>[["đang chịu cấm túc hay khất bổng",(p===S?S:p).confined>0||(p===S?S:p).cutPay>0]],()=>({}),()=>cvB().th.o["nặng"],p=>`${cvNm(p)} được Thái hậu ân xá`,p=>cvThLx(p),
    p=>{const P=p===S?S:p;const was=[P.confined>0?`hết cấm túc (còn ${P.confined} tháng)`:"",P.cutPay>0?`hết khất bổng (còn ${P.cutPay} tháng)`:""].filter(Boolean).join(", ");P.confined=0;P.cutPay=0;return `Thái hậu ra mặt, ${cvNm(p)} được ân xá: ${was||"được tha"}.`},p=>cvThLose(p)]],
  npc:(v,x)=>v.confined>0||v.cutPay>0?2:x===S?1:0},
 ngu_gia:{n:"Theo hầu ngự giá",dom:"Sủng",src:p=>cvSt(p,"sung")>=cvG().sung?{n:"Hoàng thượng"}:null,tgt:()=>null,
  T:[["vừa","Theo hầu ngự giá",p=>[["không mang thai, không bị cấm túc",!(p===S?S:p).preg&&!(p===S?S:p).confined]],()=>({...cvB().ngu.c}),()=>100,
   ()=>`đi theo ngự giá: Sủng +${BAL.world.away.folSung}, một đêm thị tẩm (Sủng +${nightGain(0).sung}, có thể có thai)`,()=>"",
   p=>{ap(p,{sung:BAL.world.away.folSung});const n=cvNight(p);let g=0;for(const v of liveRivals(true))if(v!==p&&ghenUp(v,cvB().ngu.ghen,"thấy "+cvNm(p)+" theo hầu ngự giá",p))g++;
    const h=cvWorst(p);if(h)ap(h,{sung:cvB().ngu.home.sung});
    return `${cvNm(p)==="ngươi"?"Ngươi":cvNm(p)} theo hầu ngự giá: Sủng +${BAL.world.away.folSung}, một đêm thị tẩm (Sủng +${n})${g?`; ${g} phi tần ghen`:""}${h?`; ở nhà ${cvNm(h)} nhân lúc vắng mặt mà gần ngài: Sủng ${balSg(cvB().ngu.home.sung)}`:""}.`},()=>"",
   ()=>"việc trong cung bỏ ngỏ: kẻ ở nhà thừa cơ gần ngài, phi tần ghen"]],npc:()=>0},
 ktg:{n:"Mượn lời Khâm Thiên giám",dom:"Mưu kế",keep:1,src:p=>{if(!(cvSt(p,"tamco")>=cvG().tamco&&cvSt(p,"bac")>=cvG().bac))return null;const d=cvDebt(p,["off"]);if(d)return{n:`${d[0].n} (môn sinh ở Khâm Thiên giám)`,debt:d};const h=cvHeadN(p);if(h)return{n:`${h} (môn sinh ở Khâm Thiên giám)`};
   if(p!==S)return null;const c=cvBhHouse(S),H=c?tdHead(c):null;return H&&cvAfMe(H)>=cvG().court?{n:`${TDOFF[c]||c} ${H.name} (môn sinh ở Khâm Thiên giám)`}:null},tgt:p=>cvWorst(p),
  T:[["vừa","Điềm xấu chỉ vào cung kẻ ấy",null,()=>({...cvB().ktg.c}),()=>cvB().ktg.o,(p,x)=>`${cvNm(x)} Sủng ${balSg(cvB().ktg.sung)}, ${cvNm(x)} phải trai giới ${cvB().ktg.conf} tháng`,(p,x)=>`lộ ra: ${cvNm(p)} mang tiếng mê tín hại người, ${cvNm(p)} ${cvFxW(cvB().ktg.lose)}, ${cvNm(x)} oán ${cvNm(p)}`,
   (p,x)=>{ap(x,{sung:cvB().ktg.sung});x.confined=Math.max(x.confined||0,cvB().ktg.conf);return `Khâm Thiên giám tâu điềm xấu xung từ cung của ${cvNm(x)}: trai giới ${cvB().ktg.conf} tháng, Sủng ${balSg(cvB().ktg.sung)}.`},
   (p,x)=>{cvFx(p,cvB().ktg.lose);oanAdd(x,p,cvB().ktg.oan);return `Lời tâu bị vạch: ${cvNm(p)} mang tiếng mê tín hại người, ${cvFxW(cvB().ktg.lose)}; ${cvNm(x)} oán ${cvNm(p)}.`}]],npc:()=>0},
 tin_nha:{n:"Tin nhà",dom:"Sức khỏe",keep:1,src:p=>(p===S?S.preg&&!S.fake:p.preg)||cvSt(p,"sung")>=cvG().sung?{n:"Hoàng thượng"}:null,tgt:()=>null,
  T:[["nhẹ","Thư lậu về nhà",null,()=>({}),()=>cvB().nha.o["nhẹ"],()=>`biết tin nhà, ${cvFxW(cvB().nha.nhe)}`,p=>`thư bị bắt: ${cvNm(p)} mang tiếng tư thông ngoài cung, ${cvFxW(cvB().nha.nheLose)}, kẻ bắt được nắm chứng cứ +${cvB().nha.ev} về ${cvNm(p)}`,
    p=>{const r=cvFx(p,cvB().nha.nhe,"thư nhà");const h=cvHeadN(p),H=(()=>{try{return tdHeadOf(p)}catch(e){return null}})();return `Thư nhà lén đưa về đến tay${h?`: ${h} vẫn khỏe, thế lực nhà ${H.c} ${H.pow}`:""}; ${cvFxW(r)}.`},
    p=>cvNhaLose(p)],
   ["vừa","Mẹ vào cung thăm",p=>[[`bậc ${cvB().nha.vuaRank} trở lên hay đang mang thai`,rkOf(p)>=cvB().nha.vuaRank||!!(p===S?S:p).preg]],()=>({}),()=>cvB().nha.o["vừa"],()=>`${cvFxW(cvB().nha.vua)}, mẹ mang vào một món đồ`,()=>"Nội vụ phủ không cho người nhà vào lần này",
    p=>{const r=cvFx(p,cvB().nha.vua,"mẹ vào thăm");const L=cvB().nha.items.filter(k=>itm(k)!==IT_NONE);const k=L.length?pick(L):null;if(k)invAdd(p,{k,from:"fam"});return `Mẹ vào cung thăm: ${cvFxW(r)}${k?`, mang cho một món: ${itm(k).n}`:""}.`},()=>"Nội vụ phủ không cho người nhà vào lần này."],
   ["nặng","Về phủ tỉnh thân",p=>[[`bậc ${cvB().nha.nangRank} trở lên`,rkOf(p)>=cvB().nha.nangRank]],()=>({...cvB().nha.nangC}),()=>cvB().nha.o["nặng"],()=>`${cvFxW(cvB().nha.nang)}, nhà mẹ đẻ thế lực +${cvB().nha.dad}`,()=>"chỉ dụ chưa xuống, Sức đã tốn",
    p=>{const r=cvFx(p,cvB().nha.nang,"về phủ tỉnh thân");cvFx(p,cvB().nha.nangKem);let c="";try{c=tdHouse(p);if(c)tdPowAdd(c,cvB().nha.dad)}catch(e){}return `Về phủ tỉnh thân, cả nhà quỳ đón: ${cvFxW(r)}${c?`; nhà ${c} thế lực +${cvB().nha.dad}`:""}; vắng cung ${cvFxW(cvB().nha.nangKem)}.`},()=>"Chỉ dụ chưa xuống, lần sau.",
    ()=>`vắng cung mấy ngày: ${cvFxW(cvB().nha.nangKem)}`]],
  npc:v=>rkOf(v)>=cvB().nha.nangRank?2:rkOf(v)>=cvB().nha.vuaRank?1:0},
 mach_an:{n:"Xem trộm mạch án ở Thái y viện",dom:"Mưu kế",src:p=>{const d=cvDebt(p,["doc"]);if(d)return{n:d[0].n,debt:d};const ty=cvCourt("ty");if(!ty)return null;
   return (p===S?(!!S.doctor||cvAfMe(ty)>=cvG().court||S.tamco>=cvG().tamco):cvSt(p,"tamco")>=cvG().tamco)?{n:`học trò của ${ty.name}`}:null},
  tgt:p=>cvWorst(p,x=>x.preg||x.fake||illOf(x))||cvWorst(p),
  T:[["vừa","Đọc mạch án của kẻ ấy",null,()=>({...cvB().mach.c}),()=>cvB().mach.o,(p,x)=>`biết thật ${cvNm(x)} có thai hay không, bệnh gì; giả thai thì ${cvNm(p)} nắm chứng cứ +${cvB().mach.ev} về ${cvNm(x)}`,(p,x)=>`bị bắt gặp: ${cvNm(p)} mang tiếng dòm ngó, ${cvNm(p)} ${cvFxW(cvB().mach.lose)}, ${cvNm(x)} giận`,
   (p,x)=>{const P=x===S?S:x;if(P.fake){const e=evA(p,x,cvB().mach.ev);return `Mạch án ghi rõ: ${cvNm(x)} không hề có thai.${e?` ${cvNm(p)==="ngươi"?"Ngươi":cvNm(p)} nắm chứng cứ giả thai +${e}.`:""}`}
    if(P.preg){const was=P.hidden;if(x===S&&was){S.hidden=false}return `Mạch án ghi: ${cvNm(x)} có thai ${P.preg} tháng${x===S&&was?"; thai của ngươi không còn giấu được":""}.`}
    const I=illOf(P);return I?`Mạch án ghi: ${cvNm(x)} mắc ${(ILL[I.k]&&ILL[I.k].n)||"bệnh"}.`:`Mạch án ghi: ${cvNm(x)} khỏe mạnh, không có thai.`},
   (p,x)=>{cvFx(p,cvB().mach.lose);relAdd(p,x,-cvB().mach.rel);return `Bị bắt gặp ở Thái y viện: ${cvNm(p)} ${cvFxW(cvB().mach.lose)}, ${cvNm(x)} giận.`}]],npc:()=>0},
 dem_ra:{n:"Đêm ra khỏi cung",dom:"Mưu kế",src:p=>{const g=cvGate();if(!g)return null;return (p===S?cvAfMe(g)>=cvG().court||S.tamco>=cvG().tamco:cvSt(p,"tamco")>=cvG().tamco)?{n:`${g.name} (thái giám Nội vụ phủ, quen người gác cổng Thần Vũ)`}:null},tgt:()=>null,
  T:[["nhẹ","Lẻn ra phố một đêm rồi về",null,()=>({...cvB().dem.c}),()=>cvB().dem.o["nhẹ"],()=>`ra phố một đêm, ${cvFxW(cvB().dem.nhe)}, mua được một món ngoài phố`,()=>`bị bắt ở cổng: cấm túc ${punishMonths(cvB().dem.sev["nhẹ"])} tháng`,
    p=>{const r=cvFx(p,cvB().dem.nhe,"một đêm ngoài phố");const L=cvB().dem.items.filter(k=>itm(k)!==IT_NONE);const k=L.length?pick(L):null;if(k)invAdd(p,{k});return `Một đêm ngoài phố rồi về kịp trước canh năm: ${cvFxW(r)}${k?`, mua được ${itm(k).n}`:""}.`},p=>cvDemLose(p,"nhẹ")],
   ["vừa","Đưa một người ra khỏi cung",p=>[["có cung nữ thân cận",p!==S||!!S.maid]],()=>({...cvB().dem.c}),()=>cvB().dem.o["vừa"],()=>`người thân của cung nữ ra khỏi cung, ${cvFxW(cvB().dem.vua)}, cung nữ thiện cảm +${cvB().dem.vuaLoy}`,()=>`bị bắt ở cổng: cấm túc ${punishMonths(cvB().dem.sev["vừa"])} tháng`,
    p=>{cvFx(p,cvB().dem.vua);if(p===S&&S.maid)S.maid.loyal=cl(S.maid.loyal+cvB().dem.vuaLoy,0,100);return `Người thân của ${p===S&&S.maid?"cung nữ "+S.maid.name:"cung nữ"} được đưa ra khỏi cung: ${cvFxW(cvB().dem.vua)}${p===S&&S.maid?`, ${S.maid.name} thiện cảm +${cvB().dem.vuaLoy}`:""}.`},p=>cvDemLose(p,"vừa")],
   ["nặng","Trốn hẳn khỏi cung",null,()=>({...cvB().dem.c}),()=>cvB().dem.o["nặng"],()=>"ra khỏi cung, sống đời thường dân (kết thúc kiếp này)",()=>"bị bắt: lãnh cung hay ban chết, nhà bị liên lụy",
    p=>{if(p===S){const g=cvGate();return cvFlee(g&&g.name)}p.alive=false;dieMk(p,"fled");p.fled=1;p.rtEsc=null;try{rtStat("npc_fled")}catch(e){}return `${cvNm(p)} mất tích trong đêm; người ta nói nàng đã trốn khỏi cung qua cổng Thần Vũ.`},
    p=>{if(p===S){rtCaughtEsc("theo");return ""}p.rtEsc=null;try{rtStat("npc_caught")}catch(e){}if(roll(BAL.route.escDeath))deathSentence(p,"trốn khỏi cung");else punCold(p,"nang","trốn khỏi cung không thành",null,true);return `${cvNm(p)} trốn khỏi cung không thành, bị bắt ở cổng Thần Vũ.`},
    ()=>"nhà mẹ đẻ bị liên lụy"]],
  npc:v=>(v.sung||0)<cvB().dem.npcSung&&!(v.kids||[]).some(k=>k.alive)?2:0},
 trao_thuoc:{n:"Tráo thuốc ở Thái y viện",dom:"Mưu kế",src:p=>{const d=cvDebt(p,["doc"]);if(d)return{n:`${d[0].n} (sai dược đồng)`,debt:d};const ty=cvCourt("ty");return ty&&cvSt(p,"tamco")>=cvG().tamco&&cvSt(p,"bac")>=cvG().bac?{n:`dược đồng dưới tay ${ty.name}`}:null},
  tgt:p=>cvWorst(p,x=>!!illOf(x===S?S:x)||!!(x===S?S:x).preg),none:"không có ai đang uống thuốc (ốm hay dưỡng thai)",
  T:CVT.map(t=>[t,{"nhẹ":"Thuốc nhạt","vừa":"Thuốc sai","nặng":"Thuốc hại"}[t],null,()=>({...cvB().tt.c[t]}),()=>cvB().tt.o[t],
   (p,x)=>t==="nặng"?`${cvNm(x)} mất Sức ${-cvB().tt.suc[t]}, ${cvNm(x)} đang mang thai thì sảy thai, ${cvNm(x)} Sức cạn thì mất mạng`:`${cvNm(x)} mất Sức ${-cvB().tt.suc[t]}, ${cvNm(x)} ốm lâu thêm ${cvB().tt.illM[t]} tháng`,
   (p,x)=>`dược đồng bị bắt, đơn thuốc thành chứng cứ: ${cvNm(x)} nắm chứng cứ +${cvB().tt.ev[t]} về ${cvNm(p)}, ${cvNm(x)} oán ${cvNm(p)}`,
   (p,x)=>cvTtWin(p,x,t),(p,x)=>{try{deedAdd(p,"traothuoc",x,null,`sai người tráo thuốc của ${cvNm(x)}`)}catch(e){}const e=evA(x,p,cvB().tt.ev[t]);oanAdd(x,p,cvB().tt.oan);return `Dược đồng bị bắt, đơn thuốc rơi vào tay ${cvNm(x)}: chứng cứ +${e} về ${cvNm(p)}; ${cvNm(x)} oán ${cvNm(p)}.`}]),
  npc:(v,x)=>x===S?2:1},
 an_dien:{n:"Xin ân điển ngày đại lễ",dom:"Giao thiệp",src:p=>cvSt(p,"sung")>=cvG().sung&&cvFest()?{n:"Hoàng thượng"}:null,
  tgt:p=>cvAdT(p),none:"không có ai đang chịu tội để xin tha",
  T:[["vừa","Xin tha cho người đang chịu tội",null,()=>({}),()=>cvB().ad.o,(p,x)=>cvAdW(p,x),()=>`xin cho kẻ vua không ưa: ${cvFxW(cvB().ad.lose)}`,
   (p,x)=>cvAdWin(p,x),p=>{cvFx(p,cvB().ad.lose);return `Vua không chuẩn lời xin: ${cvNm(p)} ${cvFxW(cvB().ad.lose)}.`}]],npc:()=>0},
 nghe_len:{n:"Nghe lén ở Ngự thư phòng",dom:"Mưu kế",src:p=>{const d=cvDebt(p,["eun"]);if(d)return{n:`${d[0].n} (sai tiểu thái giám hầu mực)`,debt:d};const tq=cvCourt("tq");return tq&&cvSt(p,"tamco")>=cvG().tamco?{n:`tiểu thái giám hầu mực dưới tay ${tq.name}`}:null},
  tgt:p=>{const c=cvImpCase();return c?c.t:null},none:"triều đình chưa có sớ hặc nào sắp dâng",
  T:[["vừa","Nghe lén chính sự",null,()=>({}),()=>cvB().nl.o,(p,x)=>cvNlW(p,x),p=>`bị bắt sau bình phong: can dự chính sự, ${cvNm(p)} ${cvFxW(cvB().nl.lose)}, cấm túc hay giáng`,
   (p,x)=>cvNlWin(p,x),p=>{cvFx(p,cvB().nl.lose);punish(p,"can dự chính sự",2);return `Bị bắt sau bình phong Ngự thư phòng: ${cvNm(p)} ${cvFxW(cvB().nl.lose)}.`}]],npc:()=>0},
 ban_hon:{n:"Xin chỉ ban hôn cho người của mình",dom:"Giao thiệp",src:p=>cvSt(p,"hh")>=cvG().hh?{n:"Hoàng hậu"}:cvSt(p,"th")>=cvG().th&&!S.thDead?{n:"Thái hậu"}:null,
  self:1,tgt:p=>p===S?S:(hostility(p,S)>=cvB().npcHate&&S.maid?S:null),
  T:[["vừa","Gả cung nữ thân tín vào nhà tốt",p=>[["có cung nữ thân cận",p!==S||!!S.maid],["có nhà quan để gả",!!cvBhHouse(p)]],()=>({}),()=>100,
   p=>{const c=cvBhHouse(p),h=c?tdHead(c):null;return `cung nữ thành người nhà ${h?`${TDOFF[c]||c} ${h.name}`:"quan"}: nhà ấy nợ ${cvNm(p)} một ân tình, nhà ấy thiện cảm +${cvB().bh.af}, ${cvFxW(cvB().bh.win)}`},()=>"",
   (p,x)=>cvBhWin(p,x),()=>"",p=>`mất cung nữ ${p===S&&S.maid?S.maid.name:"thân cận"}, Nội vụ phủ đưa người mới`]],npc:()=>0},
 dai_yen:{n:"Bày đại yến ngoài lệ",dom:"Sủng",src:p=>cvSt(p,"danh")>=cvG().danh&&cvSt(p,"sung")>=cvG().yenSung?{n:"Hoàng thượng"}:null,tgt:()=>null,
  T:[["vừa","Bày đại yến",null,()=>({...cvB().yen.c}),()=>cvB().yen.o,()=>`Danh ${balSg(BAL.eff.j71.danhGo_2)}, Sủng ${balSg(BAL.eff.j71.sungGo)}, ${cvB().yen.guests} vị khách quý thiện cảm ${balSg(BAL.eff.j71.go_5)}`,()=>`món hỏng, khách chê: Danh ${balSg(BAL.eff.j71.danhGo_3)}`,
   p=>{ap(p,{danh:BAL.eff.j71.danhGo_2,sung:BAL.eff.j71.sungGo});const GV=liveRivals(true).filter(v=>v!==p).slice(0,cvB().yen.guests);GV.forEach(v=>relAdd(p,v,BAL.eff.j71.go_5));if(p!==S&&!S.dead)relAdd(p,S,BAL.eff.j71.go_5);
    return `Đại yến của ${cvNm(p)} được khen, Hoàng thượng ghé qua: Danh ${balSg(BAL.eff.j71.danhGo_2)}, Sủng ${balSg(BAL.eff.j71.sungGo)}${GV.length?`; ${GV.map(v=>v===S?"ngươi":v.name).join(", ")} thiện cảm ${balSg(BAL.eff.j71.go_5)}`:""}.`},
   p=>{ap(p,{danh:BAL.eff.j71.danhGo_3});return `Đại yến trục trặc, món ăn hỏng: ${cvNm(p)} Danh ${balSg(BAL.eff.j71.danhGo_3)}.`}]],npc:()=>0},
};
function cvThLx(p){return cvFxW(cvB().th.lose)}
function cvThLose(p){cvFx(p,cvB().th.lose);return `Thái hậu không vui vì bị mượn tay: ${cvNm(p)} ${cvFxW(cvB().th.lose)}.`}
/* the gatekeeper's man can turn (law 6b «có thể đổi phe»): when she fails and his «quý ngươi» is low, he is the one who reports her */
function cvDemLose(p,t){const g=cvGate();const turn=p===S&&g&&cvAfMe(g)<cvB().dem.turn;punish(p,turn?`lén ra khỏi cung trong đêm (${g.name} trở mặt khai ra)`:"lén ra khỏi cung trong đêm",cvB().dem.sev[t]);
 return turn?`${g.name} trở mặt, khai ra ${cvNm(p)} với Cung Chính ti.`:""}
/* ✓5 a caught letter is held by a REAL person (law 1 + 6a): her letter → the rival most hostile to her gets the evidence; an NPC's letter → she
   catches it (BAL.cva.nha.catch + Tai mắt) and holds the evidence on that NPC (sếp «nàng có thể bắt thư của NPC») */
function cvNhaLose(p){const r=cvFx(p,cvB().nha.nheLose);try{deedAdd(p,"thulau",null,null,"lén gửi thư ra ngoài cung")}catch(e){}const E=cvB().nha.ev;let ev=E;
 if(p===S){const v=cvWorst(S);if(v)ev=evA(v,S,E);return `Thư bị bắt: ngươi mang tiếng tư thông ngoài cung, ${cvFxW(r)}${v?`; thư rơi vào tay ${v.name}: chứng cứ +${ev} về ngươi`:""}.`}
 if(!S.dead&&!S.out&&roll(cvB().nha.catch+eyes(S))){ev=evA(S,p,E);return `Thư lậu của ${p.name} về nhà rơi vào tay người của ngươi: chứng cứ +${ev} về ${p.name}; ${p.name} ${cvFxW(r)}.`}
 return `Thư lậu của ${p.name} bị bắt: ${cvFxW(r)}.`}
/* ✓8 the swapped medicine, by tier (sếp: nhẹ ốm lâu thêm · vừa mất Sức nặng · nặng nguy cho thai hoặc mạng — the LIVE miscarriage of j8 «Bỏ xạ hương»,
   the LIVE deaths dieIf / die) */
function cvTtWin(p,x,t){const P=x===S?S:x,B=cvB().tt;ap(x,{suc:B.suc[t]});const I=illOf(P);if(I)I.m=(I.m||0)+B.illM[t];const out=[`Thuốc của ${cvNm(x)} bị tráo (${t}): Sức ${balSg(B.suc[t])}${I?`, bệnh kéo dài thêm ${B.illM[t]} tháng`:""}`];
 if(t==="nặng"){if(P.preg&&!P.fake){P.preg=0;P.hidden=false;out.push(`${cvNm(x)} sảy thai`)}
  if(x===S){if(S.suc<=0){die("Uống phải thuốc bị tráo, không qua khỏi");out.push("ngươi không qua khỏi")}}else{const d=dieIf(x,"mất mạng vì thuốc bị tráo");if(d)out.push(`${cvNm(x)} không qua khỏi`)}}
 return out.join("; ")+"."}
function cvAdW(p,x){const d=`Đức ${balSg(cvB().ad.duc)}`;if(!x)return d;if(x.k==="sv")return `${x.name} ra khỏi Tân Giả khố, về hầu ${cvNm(p)}: thiện cảm +${cvB().ad.loy}, nợ ${cvNm(p)} một ân tình, ${d}`;
 if(x.k==="fam")return `phụ thân ${x.name} được phục chức: nhà mẹ đẻ thế lực +${cvB().ad.pow}, ${d}`;return `${cvNm(x)} rời lãnh cung, nợ ${cvNm(p)} một ân tình, ${d}`}
function cvAdWin(p,x){ap(p,{duc:cvB().ad.duc});const D=`Đức ${balSg(cvB().ad.duc)}`;
 if(x.k==="sv"){const s=x.o;s.out=0;s.loyal=cl((s.loyal||0)+cvB().ad.loy,0,100);if(!S.staff.includes(s))S.staff.push(s);S.cvTgk=(S.cvTgk||[]).filter(z=>z!==s);try{q72DebtAdd(q72A("sv",s.sid),1)}catch(e){}
  return `Nhân ngày đại lễ, ${s.name} được tha khỏi Tân Giả khố, về hầu ngươi: thiện cảm +${cvB().ad.loy}, nợ ngươi một ân tình; ${D}.`}
 if(x.k==="fam"){tdPowAdd(x.c,cvB().ad.pow);S.cvFam.done=1;try{tdNews(`Nhân đại lễ, ${x.name} được phục chức.`)}catch(e){}return `Nhân ngày đại lễ, phụ thân ${x.name} được phục chức: nhà ${x.c} thế lực +${cvB().ad.pow}; ${D}.`}
 const v=x.o;coldFree(v);if(p===S)try{q72DebtAdd(q72A("rv",v.id),1)}catch(e){}
 const foe=p!==S&&!S.dead&&hostility(v,S)>=cvB().npcHate;return `Nhân ngày đại lễ, ${cvNm(p)} xin tha cho ${v.name}: ${v.name} rời lãnh cung${p===S?", nợ ngươi một ân tình":""}${foe?` (${v.name} vốn thù ngươi)`:""}; ${cvNm(p)} ${D}.`}
function cvNlW(p,x){const ev=cvB().nl.ev,T=`Tâm cơ ${balSg(cvB().nl.win.tamco)}`;if(!x)return T;const c=cvImpCase();const cA=c?c.a:"";
 if(x===p)return `báo trước cho nhà mình: nhà ${cA} sắp hặc phụ thân ${cvNm(p)}, phụ thân kịp xóa sổ sách, ${T}`;
 return `biết trước sớ của nhà ${cA} nhắm vào cha của ${cvNm(x)} (${cvB().nl.due} tháng nữa dâng), cha ${cvNm(x)} có tham ô thì ${cvNm(p)} nắm chứng cứ tham ô +${ev} về nhà ${cvNm(x)}, ${T}`}
function cvNlWin(p,x){const c=cvImpCase();cvFx(p,cvB().nl.win);const T=`Tâm cơ ${balSg(cvB().nl.win.tamco)}`;if(!c||!x)return `Sau bình phong chỉ nghe chuyện thường; ${T}.`;const cA=c.a,t=c.t;
 if(t===p){try{tdDadClear(p)}catch(e){}cvImpSet(cA,t);return `Sau bình phong Ngự thư phòng nghe được: nhà ${cA} sắp dâng sớ hặc phụ thân ${cvNm(p)}. Thư báo về kịp, phụ thân xóa sạch sổ sách; ${T}.`}
 let e=0;try{if(tdDadT(t)){deA(p,t,cvB().nl.ev);e=cvB().nl.ev}}catch(x){}cvImpSet(cA,t);
 return `Sau bình phong Ngự thư phòng nghe được: nhà ${cA} sắp dâng sớ hặc cha của ${cvNm(t)}, ${cvB().nl.due} tháng nữa xét.${e?` Cha ${t===S?"ngươi":"nàng"} quả có tham ô: ${cvNm(p)} nắm chứng cứ tham ô +${e} về nhà ${cvNm(t)}.`:` Sổ sách nhà ${t===S?"ngươi":"nàng"} sạch, không có gì để nắm.`} ${T}.`}
function cvBhWin(p,x){const c=cvBhHouse(p),h=c?tdHead(c):null,hn=h?`${TDOFF[c]||c} ${h.name}`:"nhà quan";
 if(p===S||x===S){const o=S.maid?S.maid.name:"cung nữ";(S.cvWed=S.cvWed||[]).push(o);S.maid=newMaid(nmNew("maid"),BAL.cmaid.newLoy);try{if(typeof npcRoleGone==="function")npcRoleGone("maid")}catch(e){}
  if(p===S){cvFx(S,cvB().bh.win);if(h){h.af=h.af||{};h.af.me=cl((h.af.me||0)+cvB().bh.af,0,100);try{q72DebtAdd(q72A("off",c),1)}catch(e){}}
   return `Chỉ ban hôn xuống: ${o} được gả vào nhà ${hn}; nhà ấy nợ ngươi một ân tình, thiện cảm +${cvB().bh.af}; ${cvFxW(cvB().bh.win)}. Nội vụ phủ đưa ${S.maid.name} đến hầu.`}
  return `${cvNm(p)} xin được chỉ ban hôn cho ${o}, cung nữ thân cận của ngươi: ${o} được gả vào nhà ${hn}, rời cung. Nội vụ phủ đưa ${S.maid.name} đến hầu (thiện cảm ${S.maid.loyal}).`}
 cvFx(p,cvB().bh.win);return `${cvNm(p)} gả cung nữ thân tín vào nhà ${hn}.`}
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
function cvSettle(p,t,id,i,x,ok){const C=CV[id],T=C.T[i];let L="";try{L=(ok?T[7]:T[8])(p,x)||""}catch(e){console.error("cv",id,e)}
 try{cdSpend(p,t,ok?T[1].toLowerCase():"")}catch(e){}return L}
/* an NPC plays: the same need, cost, odds and effects as her card (cvCards) */
function cvNpc(v,t){const id=t.id,C=CV[id];if(!C)return"";const x=cvTarget(v,C);if(C.tgt&&C.tgt.length&&!x&&!C.self)return"";if(x&&!cvAlive(x))return"";
 let i=C.npc?C.npc(v,x):0;if(i<0||i>=C.T.length)return"";const T=C.T[i];const need=T[2]?T[2](v,x):[];if(need.some(z=>!z[1]))return"";
 const c=T[3](v,x)||{};if(c.bac&&typeof v.bac==="number"&&v.bac+c.bac<0)return"";cvFx(v,c);const o=T[4](v,x);const ok=o>=100||roll(cvOdds(v,o));const L=cvSettle(v,t,id,i,x,ok);
 if(x===S||id==="ngu_gia"||id==="dai_yen"||id==="an_dien"||/ngươi/.test(L)){const ln=`Lá «${C.n}» của ${v.name}: ${L||(ok?"thành":"không thành")}`;return `<span class="${x===S?"r":""}">${ln}</span> `}return ""}
/* her Hành sự cards: each card-act in her hand = its ONE flat set (nhẹ → vừa → nặng) */
function cvCards(){const A=[];try{if(!S||S.dead||S.out||isSrvRoad()||(typeof isKc==="function"&&isKc()))return A;const d=cdOf(S);if(!d)return A;
 for(const t of d.kho.filter(t=>t.at==="hand"&&CV[t.id])){const id=t.id,C=CV[id],x=cvTarget(S,C);const noT=!!C.tgt&&C.tgt.length>0&&!C.self&&!x;
  const xF=x&&x!==S&&(rivals.includes(x)||x.k==="cold")?Object.assign(Object.create(x),{name:"nàng"}):x;C.T.forEach((T,i)=>{const need=(T[2]?T[2](S,x):[]).concat(noT?[[C.none||"chưa có ai để nhắm",false]]:[]);const bad=need.filter(z=>!z[1]);const c=T[3](S,x)||{};
   const card=`Lá «${C.n}» (${C.keep?"Thường trực":"Một lần"})`;
   A.push({n:T[1],cv:id,cvT:T[0],dom:C.dom,lock:bad.length>0,t:bad.length?`Cần: ${bad.map(z=>z[0]).join("; ")}`:`${C.n}${x&&x!==S?`, nhắm ${cvNm(x)}`:""}. Dùng ${card}.`,
    c:{...c},o:noT?100:T[4](S,x)>=100?100:cvOdds(S,T[4](S,x)),k:cvB().kc[id]!=null?cvB().kc[id]:cvB().k[T[0]],w:{},l:{},lx:noT?"":T[6](S,xF)||"",
    go:()=>{if(x&&!cvAlive(x)){log(`${cvNm(x)} không còn ở đây; lá «${C.n}» vẫn giữ.`);return}const L=cvSettle(S,t,id,i,x,true);if(L)log(`<span class="g">${L}</span>`)},
    fail:()=>{if(x&&!cvAlive(x))return;const L=cvSettle(S,t,id,i,x,false);if(L)log(`<span class="r">${L}</span>`)}});
   /* r2 (RV-E2-41 1–2, law 3 before): the face line carries its OWN kit labels «thành: · kèm: · hỏng:» (j25 optLine passes a labelled line whole):
      the unlabelled line + a «kèm:» part lost the lx (Bại «Tốn công») on every tier door row, and the kit read a rival's «nàng Sủng −5» as a Tốn */
   const a=A[A.length-1],w=noT?"":T[5](S,xF)||"",kem=[noT||!T[9]?"":T[9](S,xF)||"",C.keep?`lá «${C.n}» dùng hết mùa này`:`tốn lá «${C.n}»`].filter(Boolean).join(", ");
   a.x=`${w}${w?" · ":""}kèm: ${kem}`.replace(/^kèm: /," · kèm: ")/* the plain card (j19 cardH: Thành · Kèm split, Bại from lx) reads this */;
   try{const L=[w?`thành: ${w}`:"",`kèm: ${kem}`,a.o<100&&a.lx?`hỏng: ${a.lx}`:""].filter(Boolean).join(" · ");const k0=Object.assign({},a,{x:L});delete k0.kline;a.kline=optLine(k0)}catch(e){console.error("cv kline",e)}
   /* every face that reads optLine (the tier door rows jone deckM / tierRows, the hint) reads this labelled kit line (jone K-TIER-RANGE `kline`) */})}}catch(e){console.error("cvCards",e)}return A}
(function(){const d0=deal;deal=function(){const r=d0.apply(this,arguments);try{if(Array.isArray(deck)&&!deck.some(a=>a&&a.cv))deck.push(...cvCards())}catch(e){console.error(e)}return r}})();
/* ---------------- the real doors (law 6): a card comes from its giver; one card of a kind at a time ---------------- */
function cvHas(p,id){const d=cdOf(p);return !!d&&d.kho.some(t=>t.id===id)}
function cvGive(p,id,g){const t=cdTok(p,id,{n:g.n,why:"việc hiếm"});if(g.debt)try{q72DebtAdd(g.debt[0],-1)}catch(e){}
 if(p===S){const C=CV[id];log(`<span class="g">${g.n} trao cho ngươi một lá bài hiếm: «${C.n}»</span> (Việc hiếm · ${C.keep?"Thường trực":"Một lần"}${g.debt?" · trả một ân tình":""}). ${t.c?"Đã xếp vào bài mang theo.":"Đang ở Kho bài."}`)}return t}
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
