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
function cvFx(p,o){if(!o)return;ap(p,Object.assign({},o))}
function cvFxW(o){try{return fmt(o)}catch(e){return Object.keys(o).map(k=>`${NAMES[k]||k} ${balSg(o[k])}`).join(", ")}}
function cvDebt(p,kinds){if(p!==S||typeof q72Debtors!=="function")return null;try{return q72Debtors().find(e=>kinds.includes(e[0].k))||null}catch(e){return null}}
/* ---------------- the 19 cards ----------------
   n = card name · keep = Thường trực · dom = Hành sự category · src(p) = the real door now open for p → {n: giver, pay?} or null ·
   tgt(p) = the target (null = none needed; undefined result = no one to aim at) · T = the flat set: [tier, button, need(p,x) → [[label, ok]], c(p,x),
   o(p,x), x (Thành words), lx (Hỏng words), win(p,x) → line, lose(p,x) → line] · npc(v,x) → the tier index an NPC picks (−1 = none) */
const cvG=()=>cvB().gate;
const CV={
 mat_tau:{n:"Mật tấu riêng với Hoàng thượng",dom:"Mưu kế",src:p=>{const d=cvDebt(p,["eun"]);if(d)return{n:d[0].n,debt:d};return cvSt(p,"sung")>=cvG().sung?{n:"Hoàng thượng"}:null},
  tgt:p=>cvWorst(p,x=>evG(p,x)>=1),none:"chưa nắm chứng cứ về ai",
  T:[["vừa","Dâng mật tấu",null,()=>({}),(p,x)=>cvB().mt.o+evG(p,x)*cvB().mt.ev,(p,x)=>`${cvNm(x)} bị xử theo chứng cứ ngươi nắm (tâu thẳng lên vua)`,()=>`vua cho là gièm: ${cvFxW(cvB().mt.lose)}`,
   (p,x)=>{const e=evG(p,x),sev=e>=cvB().mt.heavy?2:1;evA(p,x,-e);punish(x,"bị mật tấu tội trước mặt vua",sev);return `Mật tấu đến tay vua, ${cvNm(x)} bị xử.`},
   p=>{cvFx(p,cvB().mt.lose);return `Vua đọc tấu, cau mày cho là lời gièm: ${cvNm(p)} ${cvFxW(cvB().mt.lose)}.`}]],npc:()=>0},
 th_tay:{n:"Mượn tay Thái hậu",dom:"Giao thiệp",src:p=>!S.thDead&&cvSt(p,"th")>=cvG().th?{n:"Thái hậu"}:null,tgt:p=>cvWorst(p),
  T:[["nhẹ","Thái hậu nhắc khéo",null,()=>({}),()=>cvB().th.o["nhẹ"],(p,x)=>`${cvNm(x)} Sủng ${balSg(cvB().th.nhe.sung)} · ${cvNm(p)} Danh ${balSg(cvB().th.nhe.danh)}`,()=>`Thái hậu không vui: ${cvFxW(cvB().th.lose)}`,
    (p,x)=>{ap(x,{sung:cvB().th.nhe.sung});ap(p,{danh:cvB().th.nhe.danh});return `Thái hậu nhắc khéo ${cvNm(x)} trước mặt lục cung: Sủng ${balSg(cvB().th.nhe.sung)}.`},p=>cvThLose(p)],
   ["vừa","Thái hậu phạt chép kinh",null,()=>({}),()=>cvB().th.o["vừa"],(p,x)=>`${cvNm(x)} bị phạt chép kinh (cấm túc)`,()=>`Thái hậu không vui: ${cvFxW(cvB().th.lose)}`,
    (p,x)=>{punish(x,"bị Thái hậu phạt chép kinh",1);return `Thái hậu phạt ${cvNm(x)} chép kinh.`},p=>cvThLose(p)],
   ["nặng","Thái hậu ra mặt",(p)=>[["đang chịu cấm túc hay khất bổng",(p===S?S:p).confined>0||(p===S?S:p).cutPay>0]],()=>({}),()=>cvB().th.o["nặng"],()=>"được tha hình phạt đang chịu",()=>`Thái hậu không vui: ${cvFxW(cvB().th.lose)}`,
    p=>{const P=p===S?S:p;P.confined=0;P.cutPay=0;return `Thái hậu ra mặt, ${cvNm(p)} được tha hình phạt.`},p=>cvThLose(p)]],
  npc:(v,x)=>v.confined>0||v.cutPay>0?2:x===S?1:0},
 ngu_gia:{n:"Theo hầu ngự giá",dom:"Sủng",src:p=>cvSt(p,"sung")>=cvG().sung?{n:"Hoàng thượng"}:null,tgt:()=>null,
  T:[["vừa","Theo hầu ngự giá",p=>[["không mang thai, không bị cấm túc",!(p===S?S:p).preg&&!(p===S?S:p).confined]],()=>({...cvB().ngu.c}),()=>100,()=>`đi cùng ngài: Sủng +${BAL.world.away.folSung}, gần thánh giá mấy ngày`,()=>"",
   p=>{ap(p,{sung:BAL.world.away.folSung});let g=0;for(const v of liveRivals(true))if(v!==p&&ghenUp(v,cvB().ngu.ghen,"thấy "+cvNm(p)+" theo hầu ngự giá",p))g++;
    return `${cvNm(p)==="ngươi"?"Ngươi":cvNm(p)} theo hầu ngự giá: Sủng +${BAL.world.away.folSung}${g?`; ${g} phi tần ghen`:""}.`},()=>""]],npc:()=>0},
 ktg:{n:"Mượn lời Khâm Thiên giám",dom:"Mưu kế",keep:1,src:p=>cvSt(p,"tamco")>=cvG().tamco&&cvSt(p,"bac")>=cvG().bac?{n:"một quan Khâm Thiên giám"}:null,tgt:p=>cvWorst(p),
  T:[["vừa","Điềm xấu chỉ vào cung kẻ ấy",null,()=>({...cvB().ktg.c}),()=>cvB().ktg.o,(p,x)=>`${cvNm(x)} Sủng ${balSg(cvB().ktg.sung)} · ${cvNm(x)} phải trai giới`,(p,x)=>`lộ ra: mang tiếng mê tín hại người, ${cvFxW(cvB().ktg.lose)}, ${cvNm(x)} oán`,
   (p,x)=>{ap(x,{sung:cvB().ktg.sung});x.confined=Math.max(x.confined||0,cvB().ktg.conf);return `Khâm Thiên giám tâu điềm xấu xung từ cung của ${cvNm(x)}: trai giới ${cvB().ktg.conf} tháng, Sủng ${balSg(cvB().ktg.sung)}.`},
   (p,x)=>{cvFx(p,cvB().ktg.lose);oanAdd(x,p,cvB().ktg.oan);return `Lời tâu bị vạch: ${cvNm(p)} mang tiếng mê tín hại người, ${cvFxW(cvB().ktg.lose)}.`}]],npc:()=>0},
 tin_nha:{n:"Tin nhà",dom:"Sức khỏe",keep:1,src:p=>(p===S?S.preg&&!S.fake:p.preg)?{n:"Hoàng thượng"}:null,tgt:()=>null,
  T:[["nhẹ","Thư lậu về nhà",null,()=>({}),()=>cvB().nha.o["nhẹ"],()=>`biết tin nhà: ${cvFxW(cvB().nha.nhe)}`,()=>`thư bị bắt, mang tiếng tư thông ngoài cung: ${cvFxW(cvB().nha.nheLose)}`,
    p=>{cvFx(p,cvB().nha.nhe);return `Thư nhà lén đưa về đến tay: ${cvFxW(cvB().nha.nhe)}.`},p=>{cvFx(p,cvB().nha.nheLose);return `Thư bị cung nhân bắt được: ${cvFxW(cvB().nha.nheLose)}.`}],
   ["vừa","Mẹ vào cung thăm",p=>[[`bậc ${cvB().nha.vuaRank} trở lên hay đang mang thai`,rkOf(p)>=cvB().nha.vuaRank||!!(p===S?S:p).preg]],()=>({}),()=>cvB().nha.o["vừa"],()=>`${cvFxW(cvB().nha.vua)}, mẹ mang vào một món đồ`,()=>"không được phép vào lần này",
    p=>{cvFx(p,cvB().nha.vua);const L=cvB().nha.items.filter(k=>itm(k)!==IT_NONE);const k=L.length?pick(L):null;if(k)invAdd(p,{k,from:"fam"});return `Mẹ vào cung thăm: ${cvFxW(cvB().nha.vua)}${k?`, mang cho một món: ${itm(k).n}`:""}.`},()=>"Nội vụ phủ không cho người nhà vào lần này."],
   ["nặng","Về phủ tỉnh thân",p=>[[`bậc ${cvB().nha.nangRank} trở lên`,rkOf(p)>=cvB().nha.nangRank]],()=>({...cvB().nha.nangC}),()=>cvB().nha.o["nặng"],()=>`${cvFxW(cvB().nha.nang)}, nhà mình nở mày · kèm: vắng cung ${cvFxW(cvB().nha.nangKem)}`,()=>"chỉ dụ chưa xuống",
    p=>{cvFx(p,Object.assign({},cvB().nha.nang,cvB().nha.nangKem));if(p===S)try{S.dad=Math.min(100,(S.dad||0)+cvB().nha.dad)}catch(e){}return `Về phủ tỉnh thân, cả nhà quỳ đón: ${cvFxW(cvB().nha.nang)}; vắng cung ${cvFxW(cvB().nha.nangKem)}.`},()=>"Chỉ dụ chưa xuống, lần sau."]],
  npc:v=>rkOf(v)>=cvB().nha.nangRank?2:rkOf(v)>=cvB().nha.vuaRank?1:0},
 mach_an:{n:"Xem trộm mạch án",dom:"Mưu kế",src:p=>{const d=cvDebt(p,["doc"]);if(d)return{n:d[0].n,debt:d};return (p===S&&S.doctor)||cvSt(p,"tamco")>=cvG().tamco?{n:"học trò của thái y"}:null},
  tgt:p=>cvWorst(p,x=>x.preg||x.fake||illOf(x))||cvWorst(p),
  T:[["vừa","Đọc mạch án của kẻ ấy",null,()=>({...cvB().mach.c}),()=>cvB().mach.o,(p,x)=>`biết thật ${cvNm(x)} có thai hay không, bệnh gì · giả thai thì chứng cứ +${cvB().mach.ev} về ${cvNm(x)}`,(p,x)=>`bị bắt gặp: ${cvFxW(cvB().mach.lose)}, ${cvNm(x)} giận`,
   (p,x)=>{const P=x===S?S:x;if(P.fake){evA(p,x,cvB().mach.ev);return `Mạch án ghi rõ: ${cvNm(x)} không hề có thai. ${cvNm(p)==="ngươi"?"Ngươi":cvNm(p)} nắm chứng cứ giả thai.`}
    if(P.preg){const was=P.hidden;if(x===S&&was){S.hidden=false}return `Mạch án ghi: ${cvNm(x)} có thai ${P.preg} tháng${x===S&&was?"; thai của ngươi không còn giấu được":""}.`}
    const I=illOf(P);return I?`Mạch án ghi: ${cvNm(x)} mắc ${(ILL[I.k]&&ILL[I.k].n)||"bệnh"}.`:`Mạch án ghi: ${cvNm(x)} khỏe mạnh, không có thai.`},
   (p,x)=>{cvFx(p,cvB().mach.lose);relAdd(p,x,-cvB().mach.rel);return `Bị bắt gặp ở Thái y viện: ${cvFxW(cvB().mach.lose)}, ${cvNm(x)} giận.`}]],npc:()=>0},
 dem_ra:{n:"Đêm ra khỏi cung",dom:"Mưu kế",src:p=>cvSt(p,"tamco")>=cvG().tamco?{n:"người gác cổng Thần Vũ"}:null,tgt:()=>null,
  T:[["nhẹ","Lẻn ra phố một đêm rồi về",null,()=>({...cvB().dem.c}),()=>cvB().dem.o["nhẹ"],()=>`${cvFxW(cvB().dem.nhe)}, mua được một món ngoài phố`,()=>"bị bắt ở cổng: cấm túc",
    p=>{cvFx(p,cvB().dem.nhe);const L=cvB().dem.items.filter(k=>itm(k)!==IT_NONE);const k=L.length?pick(L):null;if(k)invAdd(p,{k});return `Một đêm ngoài phố rồi về kịp trước canh năm: ${cvFxW(cvB().dem.nhe)}${k?`, mua được ${itm(k).n}`:""}.`},p=>cvDemLose(p,"nhẹ")],
   ["vừa","Đưa một người ra khỏi cung",p=>[["có cung nữ thân cận",p!==S||!!S.maid]],()=>({...cvB().dem.c}),()=>cvB().dem.o["vừa"],()=>`đưa người thân của cung nữ ra ngoài: ${cvFxW(cvB().dem.vua)}, cung nữ một lòng hơn`,()=>"bị bắt ở cổng: cấm túc",
    p=>{cvFx(p,cvB().dem.vua);if(p===S&&S.maid)S.maid.loyal=cl(S.maid.loyal+cvB().dem.vuaLoy,0,100);return `Người thân của ${p===S&&S.maid?"cung nữ "+S.maid.name:"cung nữ"} được đưa ra khỏi cung: ${cvFxW(cvB().dem.vua)}.`},p=>cvDemLose(p,"vừa")],
   ["nặng","Trốn hẳn khỏi cung",p=>[["lối riêng đang mở",p!==S||(typeof rtRoad==="function"&&rtRoad())],["chưa tính đường trốn",p!==S||!(S.rt&&S.rt.tc&&S.rt.tc.prep&&S.rt.tc.prep.guard)]],()=>({}),()=>100,()=>"mở lối Trốn khỏi cung, người gác cổng là đồng lõa (bước gác cổng đã xong)",()=>"",
    p=>{if(p===S){const T=rtS();if(!T.tc)T.tc={prep:{},since:S.turn};T.tc.prep.guard=1;try{rtStat("tc_start")}catch(e){}return "Người gác cổng Thần Vũ hứa mở cổng cho ngươi lúc đổi phiên: lối Trốn khỏi cung đã mở ở Hành sự."}
     p.rtEsc={since:S.turn-3,help:1};return `${cvNm(p)} lặng lẽ tính đường ra cổng Thần Vũ.`},()=>""]],
  npc:v=>(v.sung||0)<20&&!(v.kids||[]).some(k=>k.alive)?2:0},
 trao_thuoc:{n:"Tráo thuốc ở Thái y viện",dom:"Mưu kế",src:p=>{const d=cvDebt(p,["doc"]);if(d)return{n:"một dược đồng ở Thái y viện",debt:d};return cvSt(p,"tamco")>=cvG().tamco&&cvSt(p,"bac")>=cvG().bac?{n:"một dược đồng ở Thái y viện"}:null},
  tgt:p=>cvWorst(p,x=>!!illOf(x===S?S:x)),none:"không có ai đang uống thuốc",
  T:CVT.map(t=>[t,{"nhẹ":"Thuốc nhạt","vừa":"Thuốc sai","nặng":"Thuốc hại"}[t],null,()=>({...cvB().tt.c[t]}),()=>cvB().tt.o[t],(p,x)=>`${cvNm(x)} mất Sức ${-cvB().tt.suc[t]}, bệnh lâu khỏi`,(p,x)=>`đơn thuốc thành chứng cứ: ${cvNm(x)} nắm chứng cứ +${cvB().tt.ev[t]} về ${cvNm(p)}, oán`,
   (p,x)=>{ap(x,{suc:cvB().tt.suc[t]});return `Thuốc của ${cvNm(x)} bị tráo (${t}): Sức ${balSg(cvB().tt.suc[t])}.`},(p,x)=>{evA(x,p,cvB().tt.ev[t]);oanAdd(x,p,cvB().tt.oan);return `Dược đồng bị bắt, đơn thuốc rơi vào tay ${cvNm(x)}: chứng cứ +${cvB().tt.ev[t]} về ${cvNm(p)}.`}]),
  npc:(v,x)=>x===S?2:1},
 an_dien:{n:"Xin ân điển ngày đại lễ",dom:"Giao thiệp",src:p=>cvSt(p,"sung")>=cvG().sung?{n:"Hoàng thượng"}:null,
  tgt:p=>{const L=rivals.filter(v=>v.alive&&v.out&&v!==p&&!(typeof coldLife==="function"&&coldLife(v)));if(!L.length)return null;return p===S?L.reduce((m,v)=>!m||aff(v,S)>aff(m,S)?v:m,null):L.reduce((m,v)=>!m||hostility(v,S)>hostility(m,S)?v:m,null)},none:"lãnh cung không có ai được xin tha",
  T:[["vừa","Xin tha cho người ở lãnh cung",null,()=>({}),()=>cvB().ad.o,(p,x)=>`${cvNm(x)} rời lãnh cung, nợ ${cvNm(p)} một ân tình · Đức +${cvB().ad.duc}`,()=>`xin cho kẻ vua không ưa: ${cvFxW(cvB().ad.lose)}`,
   (p,x)=>{coldFree(x);ap(p,{duc:cvB().ad.duc});if(p===S)try{q72DebtAdd(q72A("rv",x.id),1)}catch(e){}return `Nhân ngày đại lễ, ${cvNm(x)} được tha khỏi lãnh cung${p===S?", nợ ngươi một ân tình":""}; Đức +${cvB().ad.duc}.`},
   p=>{cvFx(p,cvB().ad.lose);return `Vua không chuẩn lời xin: ${cvFxW(cvB().ad.lose)}.`}]],npc:()=>0},
 nghe_len:{n:"Nghe lén ở Ngự thư phòng",dom:"Mưu kế",src:p=>{const d=cvDebt(p,["eun"]);if(d)return{n:"tiểu thái giám hầu mực",debt:d};return cvSt(p,"tamco")>=cvG().tamco?{n:"tiểu thái giám hầu mực"}:null},tgt:p=>cvWorst(p),
  T:[["vừa","Nghe lén chính sự",null,()=>({}),()=>cvB().nl.o,(p,x)=>`chứng cứ +${cvB().nl.ev} về ${cvNm(x)} (nhà ${cvNm(x)} sắp bị xét) · Tâm cơ +${cvB().nl.win.tamco} · Danh +${cvB().nl.win.danh}`,()=>`mang tội can dự chính sự (phạt nặng), ${cvFxW(cvB().nl.lose)}`,
   (p,x)=>{evA(p,x,cvB().nl.ev);cvFx(p,cvB().nl.win);return `Sau bình phong Ngự thư phòng nghe được: nhà ${cvNm(x)} sắp bị xét. Chứng cứ +${cvB().nl.ev} về ${cvNm(x)}; ${cvFxW(cvB().nl.win)}.`},
   p=>{cvFx(p,cvB().nl.lose);punish(p,"can dự chính sự",2);return `Bị bắt sau bình phong Ngự thư phòng: ${cvFxW(cvB().nl.lose)}.`}]],npc:()=>0},
 ban_hon:{n:"Xin chỉ ban hôn cho người của mình",dom:"Giao thiệp",src:p=>cvSt(p,"hh")>=cvG().hh?{n:"Hoàng hậu"}:cvSt(p,"th")>=cvG().th&&!S.thDead?{n:"Thái hậu"}:null,
  self:1,tgt:p=>p===S?S:(hostility(p,S)>=cvB().npcHate&&S.maid?S:null),
  T:[["vừa","Gả cung nữ thân tín vào nhà tốt",p=>[["có cung nữ thân cận",p!==S||!!S.maid]],()=>({}),()=>100,()=>`cung nữ thành người nhà quan, nhà ấy nợ ân tình: ${cvFxW(cvB().bh.win)} · kèm: mất cung nữ ấy, Nội vụ phủ đưa người mới`,()=>"",
   (p,x)=>{if(p===S||x===S){const o=S.maid?S.maid.name:"cung nữ";(S.cvWed=S.cvWed||[]).push(o);S.maid=newMaid(nmNew("maid"),BAL.cmaid.newLoy);try{if(typeof npcRoleGone==="function")npcRoleGone("maid")}catch(e){}
     if(p===S){cvFx(S,cvB().bh.win);return `Chỉ ban hôn xuống: ${o} được gả vào nhà quan, nhà ấy nợ ngươi ân tình; ${cvFxW(cvB().bh.win)}. Nội vụ phủ đưa ${S.maid.name} đến hầu.`}
     return `${cvNm(p)} xin được chỉ ban hôn cho ${o}, cung nữ thân cận của ngươi: ${o} rời cung. Nội vụ phủ đưa ${S.maid.name} đến hầu (thiện cảm ${S.maid.loyal}).`}
    cvFx(p,cvB().bh.win);return `${cvNm(p)} gả cung nữ thân tín vào nhà quan.`},()=>""]],npc:()=>0},
 dai_yen:{n:"Bày đại yến ngoài lệ",dom:"Sủng",src:p=>cvSt(p,"danh")>=cvG().danh&&cvSt(p,"sung")>=cvG().sung-10?{n:"Hoàng thượng"}:null,tgt:()=>null,
  T:[["vừa","Bày đại yến",null,()=>({...cvB().yen.c}),()=>cvB().yen.o,()=>`Danh ${balSg(BAL.eff.j71.danhGo_2)}, Sủng ${balSg(BAL.eff.j71.sungGo)}, khách quý ngươi ${balSg(BAL.eff.j71.go_5)}`,()=>`món hỏng, khách chê: Danh ${balSg(BAL.eff.j71.danhGo_3)}`,
   p=>{ap(p,{danh:BAL.eff.j71.danhGo_2,sung:BAL.eff.j71.sungGo});const GV=liveRivals(true).filter(v=>v!==p).slice(0,4);GV.forEach(v=>relAdd(p,v,BAL.eff.j71.go_5));if(p!==S&&!S.dead)relAdd(p,S,BAL.eff.j71.go_5);
    return `Đại yến của ${cvNm(p)} được khen, Hoàng thượng ghé qua: Danh ${balSg(BAL.eff.j71.danhGo_2)}, Sủng ${balSg(BAL.eff.j71.sungGo)}${GV.length?`; ${GV.length} vị khách quý thêm`:""}.`},
   p=>{ap(p,{danh:BAL.eff.j71.danhGo_3});return `Đại yến trục trặc, món ăn hỏng: Danh ${balSg(BAL.eff.j71.danhGo_3)}.`}]],npc:()=>0},
};
function cvThLose(p){cvFx(p,cvB().th.lose);return `Thái hậu không vui vì bị mượn tay: ${cvNm(p)} ${cvFxW(cvB().th.lose)}.`}
function cvDemLose(p,t){punish(p,"lén ra khỏi cung trong đêm",cvB().dem.sev[t]);return ""}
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
 if(x===S||id==="ngu_gia"||id==="dai_yen"){const ln=`Lá «${C.n}» của ${v.name}: ${L||(ok?"thành":"không thành")}`;return `<span class="${x===S?"r":""}">${ln}</span> `}return ""}
/* her Hành sự cards: each card-act in her hand = its ONE flat set (nhẹ → vừa → nặng) */
function cvCards(){const A=[];try{if(!S||S.dead||S.out||isSrvRoad()||(typeof isKc==="function"&&isKc()))return A;const d=cdOf(S);if(!d)return A;
 for(const t of d.kho.filter(t=>t.at==="hand"&&CV[t.id])){const id=t.id,C=CV[id],x=cvTarget(S,C);const noT=!!C.tgt&&C.tgt.length>0&&!C.self&&!x;
  const xF=x&&x!==S?Object.assign(Object.create(x),{name:"nàng"}):x;C.T.forEach((T,i)=>{const need=(T[2]?T[2](S,x):[]).concat(noT?[[C.none||"chưa có ai để nhắm",false]]:[]);const bad=need.filter(z=>!z[1]);const c=T[3](S,x)||{};
   const card=`Lá «${C.n}» (${C.keep?"Thường trực":"Một lần"})`;
   A.push({n:T[1],cv:id,cvT:T[0],dom:C.dom,lock:bad.length>0,t:bad.length?`Cần: ${bad.map(z=>z[0]).join("; ")}`:`${C.n}${x&&x!==S?`, nhắm ${cvNm(x)}`:""}. Dùng ${card}.`,
    c:{...c},o:noT?100:T[4](S,x)>=100?100:cvOdds(S,T[4](S,x)),k:BAL.cva.k[T[0]],w:{},l:{},x:(()=>{const w=noT?"":T[5](S,xF);return `${w}${/ · kèm: /.test(w)?", ":" · kèm: "}${C.keep?`lá «${C.n}» dùng hết mùa này`:`tốn lá «${C.n}»`}`})(),lx:noT?"":T[6](S,xF)||"",
    go:()=>{if(x&&!cvAlive(x)){log(`${cvNm(x)} không còn ở đây; lá «${C.n}» vẫn giữ.`);return}const L=cvSettle(S,t,id,i,x,true);if(L)log(`<span class="g">${L}</span>`)},
    fail:()=>{if(x&&!cvAlive(x))return;const L=cvSettle(S,t,id,i,x,false);if(L)log(`<span class="r">${L}</span>`)}})})}}catch(e){console.error("cvCards",e)}return A}
(function(){const d0=deal;deal=function(){const r=d0.apply(this,arguments);try{if(Array.isArray(deck)&&!deck.some(a=>a&&a.cv))deck.push(...cvCards())}catch(e){console.error(e)}return r}})();
/* ---------------- the real doors (law 6): a card comes from its giver; one card of a kind at a time ---------------- */
function cvHas(p,id){const d=cdOf(p);return !!d&&d.kho.some(t=>t.id===id)}
function cvGive(p,id,g){const t=cdTok(p,id,{n:g.n,why:"việc hiếm"});if(g.debt)try{q72DebtAdd(g.debt[0],-1)}catch(e){}
 if(p===S){const C=CV[id];log(`<span class="g">${g.n} trao cho ngươi một lá bài hiếm: «${C.n}»</span> (Việc hiếm · ${C.keep?"Thường trực":"Một lần"}${g.debt?" · trả một ân tình":""}). ${t.c?"Đã xếp vào bài mang theo.":"Đang ở Kho bài."}`)}return t}
function cvBirth(p){if(p.cvInit)return;p.cvInit=1;const k=p===S?(S.origin&&S.origin.k):cdNpcKey(p);for(const id in BAL.cva.birth){const B=BAL.cva.birth[id];const ch=B[k]!=null?B[k]:B._;if(ch&&!cvHas(p,id)&&roll(ch))cvGive(p,id,{n:"thân phận",birth:1})}}
function cvDoors(p){if(!cdOf(p))return;cvBirth(p);for(const id in CV){if(cvHas(p,id))continue;let g=null;try{g=CV[id].src(p)}catch(e){g=null}if(!g)continue;
 const ch=BAL.cva.src[id]*(g.debt?BAL.cva.debt:1);if(roll(ch)){cvGive(p,id,g);break/* at most one new card-act a month per holder */}}}
function cvMonth(){let ev="";if(!S||S.dead)return ev;try{if(!isSrvRoad()&&!(typeof isKc==="function"&&isKc()))cvDoors(S)}catch(e){console.error(e)}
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
