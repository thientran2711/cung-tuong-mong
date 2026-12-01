/* ===== jcardv2: RARE CARD-ACTS UNIT 2 — the 7 cards the N16 list did not recommend (#13–#19), built on sếp's order (OD 30/11 ~21:15Z «build all 19»),
   each RESHAPED to fit the ★ laws instead of dropped (report dev/handover/reports/e2-n16-cards.md §unit 2). Same engine as jcardv.js (cvReg, cvCards,
   cvNpc, cvDoors); numbers BAL.cva (jbalcv.js). ===== */
Object.assign(CV,{
 doi_bat:{n:"Đổi bát nước nghiệm máu",dom:"Mưu kế",src:p=>p===S&&S.rt&&S.rt.ng&&!S.rt.ng.held?{n:"người hầu bát ở Thái y viện"}:(p!==S&&cvSt(p,"tamco")>=cvG().tamco?{n:"người hầu bát ở Thái y viện"}:null),tgt:()=>null,
  T:[["vừa","Đổi bát nước",p=>[["con đang sắp bị nghiệm máu",p!==S||!!(S.rt&&S.rt.ng&&!S.rt.ng.held&&typeof rtNgKid==="function"&&rtNgKid())]],()=>({}),()=>100,()=>"đến hôm nghiệm: bát là bát nước sạch, dầu của kẻ tố mất tác dụng",()=>"",
   p=>{if(p===S){S.rt.ng.P.swap=1;return "Người hầu bát hứa đổi bát của kẻ tố bằng một bát nước giếng sạch."}return ""},()=>""]],npc:()=>-1/* an NPC plays it inside the test she sets (rtNgSet hook) */},
 kim_bac:{n:"Thử bằng kim bạc",dom:"Sức khỏe",src:p=>cvSt(p,"suc")>=0&&rkOf(p)>=cvG().rank?{n:"cung nữ nếm thức ăn"}:null,tgt:()=>null,
  T:[["nhẹ","Thử độc bằng kim bạc",p=>[["chưa đang thử",!((p===S?S:p).cvKim>S.turn)]],()=>({}),()=>100,()=>`${cvB().kim.m} tháng: hạ độc ngươi khó thành hơn ${cvB().kim.band} bậc; kẻ hạ độc có thể lộ (chứng cứ)`,()=>"",
   p=>{(p===S?S:p).cvKim=S.turn+cvB().kim.m;return `${p===S?"Từ nay mỗi bữa":"Mỗi bữa của "+cvNm(p)} cung nữ thử bằng kim bạc, ${cvB().kim.m} tháng.`},()=>""]],npc:v=>v.cvKim>S.turn?-1:0},
 le_chua:{n:"Theo Thái hậu đi lễ chùa ngoài cung",dom:"Giao thiệp",src:p=>!S.thDead&&cvSt(p,"th")>=cvG().th-10?{n:"Thái hậu"}:null,tgt:()=>null,
  T:[["vừa","Theo Thái hậu đi lễ chùa",p=>[["không bị cấm túc",!(p===S?S:p).confined]],()=>({...cvB().le.c}),()=>100,()=>cvFxW(cvB().le.win),()=>"",
   p=>{cvFx(p,cvB().le.win);return `${p===S?"Ngươi":cvNm(p)} theo Thái hậu lễ chùa Hộ Quốc: ${cvFxW(cvB().le.win)}.`},()=>""]],npc:()=>0},
 keu_oan:{n:"Kêu oan trước điện",dom:"Danh",src:p=>((p===S?S:p).confined>0||(p===S?S:p).cutPay>0)?{n:"một thái giám giữ cửa điện"}:null,tgt:()=>null,
  T:[["vừa","Quỳ trước điện kêu oan",p=>[["đang chịu cấm túc hay khất bổng",(p===S?S:p).confined>0||(p===S?S:p).cutPay>0]],()=>({}),()=>cvB().ko.o,()=>"được giải cấm túc / khất bổng",()=>"bị cho là khi quân: phạt thêm",
   p=>{const P=p===S?S:p;P.confined=0;P.cutPay=0;return `${p===S?"Ngươi":cvNm(p)} quỳ trước điện kêu oan, vua cho xét lại: được giải hình phạt.`},p=>{punish(p,"kêu oan không thành, bị cho là khi quân",1);return ""}]],npc:v=>v.confined>0||v.cutPay>0?0:-1},
 mat_chi:{n:"Dò mật chỉ lập trữ",dom:"Mưu kế",src:p=>cvSt(p,"tamco")>=cvG().tamco&&rkOf(p)>=cvG().rankHi?{n:"thái giám giữ hòm mật chỉ"}:null,tgt:()=>null,
  T:[["nặng","Dò mật chỉ sau biển Chính Đại Quang Minh",null,()=>({}),()=>cvB().mc.o,()=>`biết tên trong mật chỉ (chỉ để biết, không đổi ngôi thứ), ${cvFxW(cvB().mc.win)}`,()=>"tội dòm ngó mật chỉ: phạt nặng",
   p=>{cvFx(p,cvB().mc.win);const h=S.heir&&S.heir.k;return `Mật chỉ: ${h&&h.alive?`Hoàng thượng định lập ${h.name}`:"Hoàng thượng chưa định ai"}. ${cvFxW(cvB().mc.win)}.`},p=>{punish(p,"dòm ngó mật chỉ lập trữ",2);return ""}]],npc:()=>0},
 doi_the:{n:"Đổi thẻ ở Kính sự phòng",dom:"Sủng",src:p=>{const d=cvDebt(p,["ksp"]);if(d)return{n:d[0].n,debt:d};return cvSt(p,"bac")>=cvG().bac*2?{n:"tiểu thái giám Kính sự phòng"}:null},tgt:()=>null,
  T:[["vừa","Đổi thẻ bài đêm tới",p=>[["có thể thị tẩm",!(p===S?S:p).preg&&!(p===S?S:p).confined&&!(p===S?S:p).out]],()=>({...cvB().the.c}),()=>cvB().the.o,()=>`tuần này thẻ của ngươi nằm trên mâm: dễ được lật thẻ hơn (chỉ một tuần)`,()=>"Tổng quản phát giác, khai ra: phạt nhẹ",
   p=>{(p===S?S:p).cvThe=wk();return `Thẻ bài của ${cvNm(p)} được đặt lên trên mâm tuần này.`},p=>{punish(p,"đổi thẻ bài ở Kính sự phòng",0);return ""}]],npc:()=>0},
 cai_trang:{n:"Cải trang nam nhi theo quân",dom:"Mưu kế",src:p=>(p===S?(S.origin&&S.origin.k==="dtq")||S.suc>=cvG().suc:p.clan==="Đại tướng quân"&&(p.sung||0)<20)?{n:"thân binh của phụ thân"}:null,tgt:()=>null,
  T:[["nặng","Cải trang theo quân ra ải",p=>[["lối riêng đang mở",p!==S||(typeof rtRoad==="function"&&rtRoad())],["không mang thai",!(p===S?S:p).preg]],()=>({}),p=>p===S?cl(rtEscO("doan")+cvB().ct.bonus,5,RTC.maxFinal):40,()=>"trốn theo đoàn quân ra ải, đổi tên sống đời khác (kiếp này khép)",()=>"bị bắt như trốn cung: lãnh cung hay ban chết",
   p=>{if(p!==S){p.rtEsc={since:S.turn-3,help:1};return `${cvNm(p)} lặng lẽ gom áo giáp, ngựa.`}cvCaiWin();return ""},p=>{if(p===S)rtCaughtEsc("doan");return ""}]],npc:()=>0}
});
Object.assign(CV_CAT,{doi_bat:"muu-ke",kim_bac:"nghi-ngoi",le_chua:"le-nghi",keu_oan:"le-nghi",mat_chi:"trieu-chinh",doi_the:"hau-ha",cai_trang:"di-lai"});
function cvCaiWin(){try{RT_END.tc_quan=RT_END.tc_quan||["tc","Cải trang theo quân"];rtEnd("tc_quan")}catch(e){}
 over("Cải trang theo quân",`${S.name} cắt tóc, mặc áo lính, lẫn vào đoàn quân xuất chinh qua cổng Thần Vũ lúc trời chưa sáng. Thân binh của phụ thân che chở; từ ải Nhạn Môn trở đi không ai còn gọi tên cũ.`,"Cải trang theo quân",true)}
cvReg(["doi_bat","kim_bac","le_chua","keu_oan","mat_chi","doi_the","cai_trang"]);
/* #13 two-way: an NPC accuser holding «Đổi bát nước nghiệm máu» has the bowl in her hand (the oil is sure) */
if(typeof rtNgSet==="function")(function(){const o=rtNgSet;rtNgSet=function(k,acc,oil){try{const v=RV(acc);const t=v&&cdOf(v)?cvTokOf(v,"doi_bat"):null;if(t){oil=true;cdSpend(v,t,"")}}catch(e){}return o.call(this,k,acc,oil)}})();
/* #14 kim bạc: a poison act on a holder is harder by BAL.cva.kim.band bậc (the ONE odds path odA), and the poisoner may be caught (real evidence, law 6a) */
(function(){const o=odA;odA=function(a,b){try{const X=cdCtx(a);if(X&&X.t&&X.t!==a&&(X.t.cvKim||0)>S.turn&&BAL.cd.hm.poisonK.includes(X.k))b-=BAL.cva.kim.band*cdStep()}catch(e){}return o(a,b)}})();
for(const k of BAL.cd.hm.poisonK)if(ACT[k]&&typeof ACT[k].f==="function")(function(k){const f=ACT[k].f;const g=function(a,t){const r=f.apply(this,arguments);try{if(t&&a&&t!==a&&(t.cvKim||0)>S.turn&&roll(BAL.cva.kim.catch)){evA(t,a,BAL.cva.kim.ev);
  const ln=`Kim bạc đổi màu trong bát của ${cvNm(t)}: ${cvNm(t)==="ngươi"?"ngươi":cvNm(t)} nắm chứng cứ +${BAL.cva.kim.ev} về ${cvNm(a)}. `;if(t===S||a===S)return (typeof r==="string"?r:"")+ln}}catch(e){}return r};
 for(const z in f)g[z]=f[z];ACT[k].f=g})(k);
/* #18 đổi thẻ: the holder's flip chance that one week (her and NPCs: a rival's swapped card lowers her share of the night) */
(function(){const o=nightCh;nightCh=function(p){const r=o.apply(this,arguments);try{const P=p||S;if(r>0&&P.cvThe!=null&&P.cvThe===wk())return Math.min(70,r+BAL.cva.the.add)}catch(e){}return r}})();
