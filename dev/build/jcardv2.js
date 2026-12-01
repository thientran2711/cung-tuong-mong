/* ===== jcardv2: RARE CARD-ACTS UNIT 2 — the 7 cards the N16 list did not recommend (#13–#19), built on sếp's order (OD 30/11 ~21:15Z «build all 19»),
   each RESHAPED to fit the ★ laws instead of dropped (report dev/handover/reports/e2-n16-cards.md §unit 2). Same engine as jcardv.js (cvReg, cvCards,
   cvNpc, cvDoors); numbers BAL.cva (jbalcv.js). ===== */
/* E2-N16-U2-2 (RV-E2-41 lessons, law 11 over the 7 cards): every giver is a REAL person of the game (law 6b: the court thái y / Tổng quản / Kính sự phòng
   thái giám of S.court (A6), her own cung nữ, her father's house; a nợ-ân debtor first, and the card repays that debt); every rolled card shows its real
   Bại; every Thành reads as a gain in the current kit; one tap = the whole result (law 2: #13 the giver swaps the bowl himself, #19 the escape night itself,
   her side and the NPC side); an NPC card that touches her reaches her log (law 1); every number BAL.cva (jbalcv.js + jbalcv2.js). */
function cv2Ct(k){const c=cvCourt({doc:"ty",eun:"tq",ksp:"ksp"}[k]);return c?c.name:null}/* the unit-1 helper cvCourt (S.court real officers), law 11 */
function cv2Giver(p,id,dflt){try{const t=cdOf(p===S?S:p).kho.find(z=>z.id===id);return (t&&t.src&&t.src.n)||dflt}catch(e){return dflt}}
function cv2Court(p,debtK,ct){const d=cvDebt(p,[debtK]);if(d)return{n:d[0].n,debt:d};const n=cv2Ct(ct);return n?{n}:null}
function cv2Maid(p){if(p===S)return S.maid||null;try{const L=window.EA_H&&EA_H.staffOf?EA_H.staffOf(p):(p&&p.staff)||[];return L.find(s=>s&&s.role==="maid")||null}catch(e){return null}}/* r4 (RV-E2-48 2): staffOf is not global (jemoact closure) — the bare call threw, the catch hid it and every NPC door stayed shut; EA_H is its public face */
function cv2Tell(v,txt,always){try{if(v===S||S.dead)return;if(always||hostility(v,S)>=BAL.cva.tell)log(`<span class="r">${txt}</span>`)}catch(e){}}
/* the punishment she escapes: face words the kit reads as HER gain («ta khỏi bị …», K-FACE-RCV; no number in the face piece, it read as «Bị phạt −»), the result line with the months */
function cv2Pun(P,line){const L=[];if(P.confined>0)L.push(line?`khỏi cấm túc (còn ${P.confined} tháng)`:"ta khỏi bị cấm túc");if(P.cutPay>0)L.push(line?`khỏi khất bổng (còn ${P.cutPay} tháng)`:"ta khỏi bị khất bổng");return L}
function cv2Le(p){return Object.assign({},cvB().le.win,p===S?{tam:cvB().le.tam}:{})}/* «Theo Thái hậu lễ chùa»: Thái hậu thương, Đức, Danh + her Tâm (mood bar) in ONE write */
/* «Kêu oan» lost: she is already punished (the door), so j8 punish(sev) often changed nothing (cấm túc = max) — the loss ADDS ko.add months to the punishment she bears (law 3: shown = applied) */
function cv2KoW(P){return P.confined>0?`cấm túc thêm ${cvB().ko.add} tháng`:`khất bổng thêm ${cvB().ko.add} tháng`}
function cv2Dad(p){if(p!==S)return `thân binh nhà ${cvNm(p)}`;try{const h=q72Dad();if(h)return `thân binh của phụ thân ${h.name}`}catch(e){}let H=null;try{H=tdHeadOf(S)}catch(e){}return H&&H.name&&String(H.name).trim()?`thân binh của ${TDOFF[H.c]||H.c} ${H.name}`:null}/* law 6b: a named father, else the named head of her house; none = no door (never a nameless giver) */
/* r4 (RV-E2-48 5, law 1): ONE door for «Đổi bát» both sides = a real blood test set and not yet held — her: her own child is tested; an NPC: she is the accuser */
function cv2NgDoor(p){const N=S.rt&&S.rt.ng;if(!N||N.held)return false;if(p===S)return typeof rtNgKid==="function"&&!!rtNgKid();return p&&p.id!=null&&String(N.acc)===String(p.id)}
/* r4 (RV-E2-48 2 + rarity): «Kim bạc» is for one who has a real reason to fear poison — someone in the palace (her included, for an NPC) bears her a
   hostility (j9 hostility) of at least BAL.cva.gate.kimHate; one rule both sides */
function cv2Foe(p){const P=cvR(p);try{return (P===S?[]:[S]).concat(liveRivals(true)).some(x=>x&&x!==P&&x.alive!==false&&!x.out&&hostility(x,P)>=cvG().kimHate)}catch(e){return false}}
/* r4 (RV-E2-48 3): the real flip chance this week (j8 nightCh, her and NPCs) */
function cv2Night(p){try{return nightCh(p===S?S:cvR(p))||0}catch(e){return 0}}
/* r4 (RV-E2-48 1, law 3): the kim bạc catch = the ONE evidence write (cvEvA: deedCap, witnesses) and the line prints what really came back */
function cv2KimCatch(t,a){const o=cvEvA(t,a,BAL.cva.kim.ev);return `Kim bạc đổi màu trong bát của ${cvNm(t)}: ${cvEvW(o,t,a)}. `}
/* r4 (RV-E2-48 6, law 3 + 6): the name in the mật chỉ is REAL = the son who would be crowned if Hoàng thượng died now (the same pick as j51 emperorDies:
   the named heir, else the first «đích» son, else the first in kvOrder); the knowledge pays: that son's mother warms to the holder (thiện cảm, j9 affAdd
   one way), or, when the son is the holder's own, Tâm (her heart is eased); plus Tâm cơ (BAL.cva.mc.win). Face (cvSee peeks) = the tap. */
function cv2Mc(){try{if(S.heir&&S.heir.k&&S.heir.k.alive)return {k:S.heir.k,v:S.heir.v||null};if(typeof kvOrder!=="function")return null;const o=kvOrder().slice().sort((a,b)=>S.ps?b.w-a.w:a.k.bt-b.k.bt);const x=o.find(z=>z.dich)||o[0];return x?{k:x.k,v:x.v||null}:null}catch(e){return null}}
function cv2McMom(p){const m=cv2Mc();if(!m)return null;const v=m.v&&m.v!==S?m.v:S;return v===cvR(p)?null:v}/* null = the son is the holder's own */
function cv2McSee(p){const m=cv2Mc();if(!m)return "biết tên hoàng tử trong mật chỉ";const v=cv2McMom(p),P=cvR(p);
 const r=v?`${v===S?"ngươi":"mẹ hoàng tử ấy"} thiện cảm ${balSg(cvSeeN(v,"rel:"+cvK(P),0,affPreview(v,P,cvB().mc.rel)/* the same affAdd step the tap runs, dry (j9) */,-1e9,1e9))}`:"";
 return ["biết tên hoàng tử trong mật chỉ",cvW(cvSee(p,Object.assign({},cvB().mc.win,v?{}:{tam:cvB().mc.tam})),p),r].filter(Boolean).join(", ")}
function cv2McWin(p){const m=cv2Mc(),P=cvR(p);if(!m)return `${cv2Giver(p,"mat_chi","Tổng quản")} lén mở hòm sau biển Chính Đại Quang Minh: hòm trống.`;const v=cv2McMom(p);
 const d=cvFx(p,Object.assign({},cvB().mc.win,v?{}:{tam:cvB().mc.tam}),"dò mật chỉ");const n=v?cvDlt(v,"rel:"+cvK(P),()=>aff(v,P),()=>affAdd(v,P,cvB().mc.rel))/* ONE way, the one printed: the son's mother warms to the holder who stands with her son (j9 affAdd; the face = affPreview of this same step) */:0;
 const who=v?(v===S?"con của ngươi":`con của ${v.name}`):(P===S?"con của ngươi":`con của ${P.name}`);
 return `${cv2Giver(p,"mat_chi","Tổng quản")} lén mở hòm sau biển Chính Đại Quang Minh. Mật chỉ ghi tên ${m.k.name} (${who}). ${[cvW(d,p),v?`${v===S?"ngươi":v.name} thiện cảm ${balSg(n)} với ${cvNm(P)}`:""].filter(Boolean).join(", ")||"Biết rồi thì giữ trong lòng"}.`}
Object.assign(CV,{
 doi_bat:{n:"Đổi bát nước nghiệm máu",dom:"Mưu kế",src:p=>cv2NgDoor(p)?cv2Court(p,"doc","doc"):null,tgt:()=>null,
  T:[["vừa","Đổi bát nước",p=>[[p===S?"con đang sắp bị nghiệm máu":"đang tâu xin nghiệm máu con của người khác",cv2NgDoor(p)]],()=>({}),()=>cvB().db.o,
   p=>`con thoát nạn bị hại trong bát nghiệm máu: ${cv2Giver(p,"doi_bat","thái y")} sai người đổi bát của kẻ tố bằng bát nước giếng sạch`,
   p=>`người của ${cv2Giver(p,"doi_bat","thái y")} bị bắt quả tang: Lời ra tiếng vào +${cvB().db.heat}`,
   p=>{if(p===S&&S.rt&&S.rt.ng){S.rt.ng.P.swap=1;S.rt.ng.mg=1;return `${cv2Giver(S,"doi_bat","Thái y")} sai người đổi bát của kẻ tố bằng một bát nước giếng sạch; hôm nghiệm ngươi không phải tự ra tay.`}return ""},
   p=>{if(p===S){const h0=rtS().heat||0,h1=rtHeat(cvB().db.heat);return `Người của ${cv2Giver(S,"doi_bat","thái y")} bị bắt quả tang lúc đổi bát: Lời ra tiếng vào ${balSg(h1-h0)}.`/* law 3: the real change (rtHeat paces by rtDf().h) */}return ""},()=>"bát sạch thì máu hòa hay không là theo cha thật"/* T[9] Kèm (unit-1 engine r2) */]],npc:()=>-1/* an NPC plays it inside the test she sets (rtNgSet hook) */},
 kim_bac:{n:"Thử bằng kim bạc",dom:"Sức khỏe",src:p=>{const m=cv2Maid(p);return m&&rkOf(p)>=cvG().rank&&cv2Foe(p)?{n:`cung nữ ${m.name}`}:null},tgt:()=>null,
  T:[["nhẹ","Thử độc bằng kim bạc",p=>[["chưa đang thử",!((p===S?S:p).cvKim>S.turn)]],()=>({}),()=>100,()=>`${cvB().kim.m} tháng: hạ độc ngươi khó thành hơn ${cvB().kim.band} bậc; kẻ hạ độc có thể lộ (chứng cứ)`,()=>"",
   p=>{(p===S?S:p).cvKim=S.turn+cvB().kim.m;const g=cv2Giver(p,"kim_bac","cung nữ");return `${p===S?"Từ nay mỗi bữa":"Mỗi bữa của "+cvNm(p)} ${g} thử bằng kim bạc, ${cvB().kim.m} tháng.`},()=>""]],npc:v=>v.cvKim>S.turn?-1:0},
 le_chua:{n:"Theo Thái hậu đi lễ chùa ngoài cung",dom:"Giao thiệp",src:p=>!S.thDead&&cvSt(p,"th")>=cvG().thLe?{n:"Thái hậu"}:null,tgt:()=>null,
  T:[["vừa","Theo Thái hậu đi lễ chùa",p=>[["không bị cấm túc",!(p===S?S:p).confined]],()=>({...cvB().le.c}),()=>100,p=>cvW(cvSee(p,cv2Le(p)),p)/* law 3: the face reads the change the write would REALLY make now (unit-1 r3 cvSee) */,()=>"",
   p=>{const d=cvFx(p,cv2Le(p),"theo Thái hậu lễ chùa");return `${p===S?"Ngươi":cvNm(p)} theo Thái hậu lễ chùa Hộ Quốc: ${cvW(d,p)}.`/* the change that REALLY landed */},()=>""]],npc:()=>0},
 keu_oan:{n:"Kêu oan trước điện",dom:"Danh",src:p=>((p===S?S:p).confined>0||(p===S?S:p).cutPay>0)?cv2Court(p,"eun","eun"):null,tgt:()=>null,
  T:[["vừa","Quỳ trước điện kêu oan",p=>[["đang chịu cấm túc hay khất bổng",(p===S?S:p).confined>0||(p===S?S:p).cutPay>0]],()=>({}),()=>cvB().ko.o,p=>`<span class="g">${cv2Pun(p===S?S:p).join(", ")||"ta khỏi bị phạt"}</span>`/* the j15 / jaccr «class g» convention: an escaped punishment is HER gain (the row parser read «cấm túc» as a loss → «Thành: Không được gì thêm») */,p=>`bị cho là khi quân: ${cv2KoW(p===S?S:p)}`,
   p=>{const P=p===S?S:p,L=cv2Pun(P,1);P.confined=0;P.cutPay=0;const g=cv2Giver(p,"keu_oan","thái giám giữ cửa");
    if(p!==S)cv2Tell(p,`${cvNm(p)} quỳ trước điện kêu oan (${g} cho vào), vua cho xét lại: nàng ta được giải hình phạt.`);return `${p===S?"Ngươi":cvNm(p)} quỳ trước điện kêu oan, ${g} cho vào, vua cho xét lại: ${L.join(", ")||"được giải hình phạt"}.`},
   p=>{const P=p===S?S:p,w=cv2KoW(P);if(P.confined>0)P.confined+=cvB().ko.add;else P.cutPay=(P.cutPay||0)+cvB().ko.add;return `Kêu oan không thành, bị cho là khi quân: ${cvNm(p)} ${w} (còn ${P.confined>0?P.confined:P.cutPay} tháng).`}]],npc:v=>v.confined>0||v.cutPay>0?0:-1},
 mat_chi:{n:"Dò mật chỉ lập trữ",dom:"Mưu kế",src:p=>cvSt(p,"tamco")>=cvG().tamco&&rkOf(p)>=cvG().rankHi&&cv2Mc()?cv2Court(p,"eun","eun"):null,tgt:()=>null,
  T:[["nặng","Dò mật chỉ sau biển Chính Đại Quang Minh",p=>[["trong cung đã có hoàng tử để mật chỉ ghi tên",!!cv2Mc()]],()=>({}),()=>cvB().mc.o,p=>cv2McSee(p),p=>`tội dòm ngó mật chỉ: ${cvPunSee(p,cvB().mc.sev)}`,
   p=>cv2McWin(p),p=>`Bị bắt khi dò mật chỉ: ${cvPun(p,"dòm ngó mật chỉ lập trữ",cvB().mc.sev)}.`]],npc:()=>0},
 doi_the:{n:"Đổi thẻ ở Kính sự phòng",dom:"Sủng",src:p=>{const d=cvDebt(p,["ksp"]);if(d)return{n:d[0].n,debt:d};const n=cv2Ct("ksp");return n&&cvSt(p,"bac")>=cvG().bacThe&&cvSt(p,"sung")<cvG().theSung&&rkOf(p)>=cvG().rank?{n}:null},tgt:()=>null,
  T:[["vừa","Đổi thẻ bài đêm tới",p=>[["có thể thị tẩm",!(p===S?S:p).preg&&!(p===S?S:p).confined&&!(p===S?S:p).out],["tuần này thẻ bài có thể được lật",cv2Night(p)>0]],()=>({...cvB().the.c}),()=>cvB().the.o,
   p=>{let a="",b="",n=0;try{n=cv2Night(p);a=chanceW(n);b=chanceW(Math.min(cvB().the.cap,n+cvB().the.add))}catch(e){}if(!(n>0))return "tuần này thẻ không thể được lật: lá này chưa đổi được gì"/* r4 (RV-E2-48 3): never a promise that cannot land (the card is locked by its Cần) */;return `tuần này thẻ của ngươi nằm trên mâm: ${a?`lật thẻ ${a} → ${b}`:"dễ được lật thẻ hơn"} (chỉ một tuần)`},
   p=>`${cv2Giver(p,"doi_the","thái giám Kính sự phòng")} bị Tổng quản phát giác, khai ra: ${cvPunSee(p,cvB().the.sev)}`,
   p=>{const P=p===S?S:p;let n0=0;try{n0=nightCh(S)}catch(e){}P.cvThe=wk();if(p!==S&&n0>0)cv2Tell(p,`Kính sự phòng đặt thẻ bài của ${cvNm(p)} lên trên mâm tuần này: thẻ của ngươi khó được lật hơn.`,true);
    return `${cv2Giver(p,"doi_the","Thái giám Kính sự phòng")} đặt thẻ bài của ${cvNm(p)} lên trên mâm tuần này.`},p=>`Kính sự phòng bị phát giác: ${cvPun(p,"đổi thẻ bài ở Kính sự phòng",cvB().the.sev)}.`]],npc:()=>0},
 cai_trang:{n:"Cải trang nam nhi theo quân",dom:"Mưu kế",src:p=>(p===S?(S.origin&&S.origin.k==="dtq")||S.suc>=cvG().suc:p.clan==="Đại tướng quân"&&(p.sung||0)<cvB().ct.npcSung)&&cv2Dad(p)?{n:cv2Dad(p)}:null,tgt:()=>null,
  T:[["nặng","Cải trang theo quân ra ải",p=>[["lối riêng đang mở",p!==S||(typeof rtRoad==="function"&&rtRoad())],["không mang thai",!(p===S?S:p).preg]],()=>({}),p=>p===S?cl(rtEscO("doan")+cvB().ct.bonus,5,RTC.maxFinal):cvB().ct.npcO,
   ()=>"trốn theo đoàn quân ra ải, đổi tên sống đời khác (kiếp này khép)",()=>"bị bắt như trốn cung: ban chết, hay được tha chết mà giáng vị, cấm túc hoặc đày lãnh cung; nhà bị liên lụy",
   p=>{if(p!==S){cv2Tell(p,cvNpcFled(p,"cải trang theo đoàn quân ra ải"),true);return ""}cvCaiWin();return ""},
   p=>{if(p===S){rtCaughtEsc("doan");return ""}cv2Tell(p,cvNpcCaught(p,"cải trang trốn theo đoàn quân"),true);return ""},p=>p===S?"nhà ngươi bị liên lụy: phụ thân bị cách chức":""/* T[9] Kèm: as ✓7 Trốn hẳn (cvFlee) */]],npc:()=>0}
});
Object.assign(CV_CAT,{doi_bat:"muu-ke",kim_bac:"nghi-ngoi",le_chua:"le-nghi",keu_oan:"le-nghi",mat_chi:"trieu-chinh",doi_the:"hau-ha",cai_trang:"di-lai"});
function cvCaiWin(){try{S.dad=Math.max(0,(S.dad||0)-cvB().dem.dadCut)}catch(e){}/* the family pays, as ✓7 cvFlee */try{RT_END.tc_quan=RT_END.tc_quan||["tc","Cải trang theo quân"];rtEnd("tc_quan")}catch(e){}
 over("Cải trang theo quân",`${S.name} cắt tóc, mặc áo lính, lẫn vào đoàn quân xuất chinh qua cổng Thần Vũ lúc trời chưa sáng. ${(cv2Dad(S)||"thân binh").replace(/^t/,"T")} che chở; từ ải Nhạn Môn trở đi không ai còn gọi tên cũ. Nhà ngươi không kịp dời đi: cha bị cách chức, cả nhà bị liên lụy.`,"Cải trang theo quân",true)}
cvReg(["doi_bat","kim_bac","le_chua","keu_oan","mat_chi","doi_the","cai_trang"]);
/* #13 two-way: an NPC accuser holding «Đổi bát nước nghiệm máu» has the bowl in her hand (the oil is sure) */
if(typeof rtNgSet==="function")(function(){const o=rtNgSet;rtNgSet=function(k,acc,oil){try{const v=RV(acc);const t=v&&cdOf(v)?cvTokOf(v,"doi_bat"):null;if(t){oil=true;cdSpend(v,t,"")}}catch(e){}return o.call(this,k,acc,oil)}})();
/* r4 (RV-E2-48 5): an NPC gets «Đổi bát» only as the accuser of a set test → she plays it when the test is held (rtNgDue): the oil is sure; her own swap (P.swap) still empties it */
if(typeof rtNgDue==="function")(function(){const o=rtNgDue;rtNgDue=function(){try{const N=S.rt&&S.rt.ng;if(N&&!N.held&&wk()>=N.at){const v=RV(N.acc);const t=v&&v!==S&&cdOf(v)?cvTokOf(v,"doi_bat"):null;if(t){N.oil=true;cdSpend(v,t,"")}}}catch(e){}return o.apply(this,arguments)}})();
/* #14 kim bạc: a poison act on a holder is harder by BAL.cva.kim.band bậc (the ONE odds path odA), and the poisoner may be caught (real evidence, law 6a) */
(function(){const o=odA;odA=function(a,b){try{const X=cdCtx(a);if(X&&X.t&&X.t!==a&&(X.t.cvKim||0)>S.turn&&BAL.cd.hm.poisonK.includes(X.k))b-=BAL.cva.kim.band*cdStep()}catch(e){}return o(a,b)}})();
for(const k of BAL.cd.hm.poisonK)if(ACT[k]&&typeof ACT[k].f==="function")(function(k){const f=ACT[k].f;const g=function(a,t){const r=f.apply(this,arguments);try{if(t&&a&&t!==a&&(t.cvKim||0)>S.turn&&roll(BAL.cva.kim.catch)){const ln=cv2KimCatch(t,a);if(t===S||a===S)return (typeof r==="string"?r:"")+ln}}catch(e){}return r};g.__cvKim=1;
 for(const z in f)g[z]=f[z];ACT[k].f=g})(k);
/* #18 đổi thẻ: the holder's flip chance that one week (her and NPCs: a rival's swapped card lowers her share of the night) */
(function(){const o=nightCh;nightCh=function(p){const r=o.apply(this,arguments);try{const P=p||S;if(r>0&&P.cvThe!=null&&P.cvThe===wk())return Math.min(BAL.cva.the.cap,r+BAL.cva.the.add)}catch(e){}return r}})();
