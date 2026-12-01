/* ================= jgthai: «GIỮ THAI» + ONE «CẦU TỰ» SET + the pregnancy card (worker E-N3-THAI, Foreman E ROOT c4, 30/11) =================
   Laws: 1 (two-way: they can harm her pregnancy, she guards it as directly; every pregnant consort has the same three acts), 2 (ONE matter = ONE flat set
   of ≤3 buttons Nhẹ · Vừa · Nặng; core feature ≤2 taps), 3 (Tốn / Được / Mất + odds word before, the named variant + numbers after), 4 (every number BAL.gthai
   or an existing key), 7 (odds words). Owner 30/11 ~02:40Z (E-COMMON row): merged buttons KEEP their outcome details as the tier's variants; the game
   auto-picks the variant most useful to her now, never heavier than the tier; NPCs pick the variant best for them.
   GIỮ THAI  Nhẹ «An thai»                — the old An thai card + item «Thuốc an thai» + «Tự bào chế» (one result kind) → natural risk ½ this month + guard nhẹ
             Vừa «Canh giữ long thai»     — the counter-roads (j70 gd lines): thái y tâm phúc sắc thuốc / cung nữ thử canh / không nhận đồ ai tặng → guard vừa
             Nặng «Xin che chở long thai» — Xin Hoàng hậu / Thái hậu che chở (BAL.ag.cx.hhShield odds + gate) → guard nặng + «che chở» (S.shield, the old one)
   The guard has ONE effect point: oSee(t, ps) (j8) — the ONE caught odds (caughtOdds; jpoison pgGuard reads oSee) — gets BAL.gthai.see[tier] while she is
   pregnant: a hại-thai act (ACT.musk, jpoison xạ hương, j70 plots running them) is caught more often; a xạ hương planted in her chest is found by the same
   roll (vừa and up, taintHit); the pond push loss roll is BAL.gthai.pond[tier] (j9). No second odds function.
   CẦU TỰ    Nhẹ «Cầu tự» (pray) · Vừa «Bài thuốc dễ thụ thai» (fert) · Nặng «Cầu con» (pray + fert, dearer) — always in the Hành sự deck while not pregnant
   (was a random pool card); the Thái y viện pop-up keeps Bài thuốc; the Nguyên tiêu lantern option «Cầu con» is the Nặng's festival variant. ================= */
(function(){
const G=()=>BAL.gthai;
const TI=["","nhẹ","vừa","nặng"];
const me=p=>p===S;
const nmP=p=>me(p)?"ngươi":p.name;
/* the guard: p.gt = tier 1..3, p.gtTo = the tuần it ends (wk()); only while a real pregnancy lasts (old saves: absent = 0) */
function gtOn(p){try{p=p||S;return p&&p.preg&&!p.fake&&p.gt&&wk()<(p.gtTo||0)?p.gt:0}catch(e){return 0}}
function gtLeft(p){return Math.max(0,(p.gtTo||0)-wk())}
function gtSet(p,t){const w=G().m[t]*TUAN.length;if(gtOn(p)>t)return;p.gt=t;p.gtTo=Math.max(gtOn(p)===t?p.gtTo:0,wk()+w)}
const GTN=["","Canh giữ long thai · nhẹ","Canh giữ long thai · vừa","Canh giữ long thai · nặng"];
function gtName(p){const g=gtOn(p);return g?`${GTN[g]} (còn ${gtLeft(p)} tuần)`:""}
window.gtOn=gtOn;window.gtSet=gtSet;window.gtName=gtName;window.gtLeft=gtLeft;
/* the ONE caught odds: + the guard while pregnant (ps = a poison / medicine road: the tasting, the own physician, the checked bowls) */
if(typeof oSee==="function"){const o0=oSee;oSee=function(t,ps){const r=o0.apply(this,arguments);const g=ps?gtOn(t||S):0;return g?oddsCl(r+G().see[g]):r};window.oSee=oSee}
/* E2-N3-THAI-3 (law 2 / law 11, RV-E2-9 FAIL 1): the ONE chest search of a pregnant consort. A xạ hương someone else put in her chest is found,
   taken out as a tang vật (jil ilGone «evid»: the real object stays traceable, law 6c) and the finder holds BAL.gthai.ev pieces against the giver.
   Two moments call it, never a second search: (a) a vừa / nặng guard while the taint works (taintHit, the same oSee roll); (b) the honest
   ngự y's monthly visit (jpregroads pgCareVisit pool). */
function gtSoatL(p){const tk=key(p);return (p.inv||[]).filter(e=>e&&e.t==="xa"&&e.by!==tk)}
function gtSoat(p,e){const ix=(p.inv||[]).indexOf(e);if(ix<0)return"";p.inv.splice(ix,1);e.t=null;try{if(typeof ilGone==="function")ilGone(p,e,"evid")}catch(x){}
 const g=e.by?byKey(e.by):null;let x="";if(g&&g!==p){let n="";try{n=typeof pgGain==="function"?pgGain(p,g,G().ev,chOfDeed("musk")):(evA(p,g,G().ev,chOfDeed("musk"))?`${G().ev} chứng cứ`:"")}catch(z){}if(n)x=`, ${nmP(p)} nắm thêm ${n} về ${g===S?"ngươi":g.name}`}
 return `tìm thấy ${iname(e)} tẩm xạ hương trong rương ${me(p)?"của ngươi":"của "+p.name} (${g?(g===S?"do ngươi tặng":"do "+g.name+" tặng"):"không rõ ai tặng"}), đem đi làm tang vật${x}`}
window.gtSoat=gtSoat;window.gtSoatL=gtSoatL;
if(typeof taintHit==="function"){const h0=taintHit;taintHit=function(p,e){try{if(e&&e.t==="xa"&&p&&p.preg&&!p.fake&&gtOn(p)>=2&&gtSoatL(p).includes(e)&&roll(oSee(p,true))){
  const t=`${me(p)?"Người canh giữ long thai":`Người của ${p.name}`} soát đồ: ${gtSoat(p,e)}; ${me(p)?"thai của ngươi":"thai nàng"} vẫn yên.`;if(me(p))log(`<span class="g">${t}</span>`);return ""}}catch(x){console.error("jgthai taint",x)}return h0.apply(this,arguments)};window.taintHit=taintHit}

/* ---------- GIỮ THAI: the three acts, one builder for her and every NPC (P3C card form: n t c o w l x go fail lock) ---------- */
/* Nhẹ «An thai»: variants by what is most useful to p now — a Thuốc an thai already in the chest (no bạc) · self-brewed (Y thuật gate) · bought */
function antIx(p){return (p.inv||[]).findIndex(e=>e&&!e.h&&itm(e.k).ant)}
function gtNhe(p){const X=BAL.ag.par3.anthai,mo=G().m[1];const lk=p.anthai&&gtOn(p)>=1;const ix=antIx(p);
 const who=me(p)?"Ngươi":p.name;
 const v=ix>=0?{k:"item",t:`Uống viên ${iname(p.inv[ix])} có sẵn trong rương.`,c:{},w:{},how:`dùng 1 ${iname(p.inv[ix])} trong rương`}
  :((p.arts&&p.arts.y)||0)>=X.self.y?{k:"self",t:"Tự sắc thuốc an thai, không ai nhúng tay được.",c:{...X.self.c},w:{},how:"tự bào chế thuốc an thai"}
  :{k:"buy",t:"Nằm nghỉ, uống thuốc an thai mua ở Thái y viện.",c:{...X.buy.c},w:{...X.buy.w},how:"uống thuốc an thai"};
 const x=`tháng này nguy cơ sảy thai giảm một nửa; kẻ hại thai khó qua mắt hơn (canh giữ nhẹ, ${mo} tháng)${v.k==="item"?` · mất: 1 ${iname(p.inv[ix])} trong rương`:""}`;
 const a={n:"An thai · nhẹ",t:v.t,c:v.c,o:100,w:v.w,x,dom:"Sức khỏe",gt:1,lock:lk,...(lk?{t:"đang có hiệu lực"}:{}),
  go:function(){if(v.k==="item"){const i=antIx(p);if(i>=0)useItem(p,i)}p.anthai=1;gtSet(p,1);const s=`${who} ${v.how}: tháng này nguy cơ sảy thai giảm một nửa; canh giữ long thai bậc nhẹ, ${gtLeft(p)} tuần.`;a.rs=s;try{this.rs=s}catch(e){}if(me(p))log(s);return s}};
 return a}
/* Vừa «Canh giữ long thai»: the counter-roads (j70 gd), the way p has — her own physician brews · a trusted maid tastes · no gift comes in */
/* E2-N3-THAI-3 (law 2, RV-E2-9 FAIL 1; E2 decision): PREG-ROADS «Xin ngự y chăm thai» is the Vừa variant «ngự y chăm thai» — picked first while
   the court physician can take a KNOWN pregnancy that he does not care for yet and p has his price (pgCanCare / pgCareCost): it lasts to the birth;
   its real downside stays (he can be bought: BAL.pgRd.care.badX). Otherwise the old ways. */
function gtNgyOk(p){try{return typeof pgCanCare==="function"&&pgCanCare(p)&&((me(p)?S.bac:p.bac)||0)>=pgCareCost(p)}catch(e){return false}}
function gtVuaWay(p){const mt=me(p)?S.maid:p.maid;
 if(gtNgyOk(p))return{k:"ngy",t:`Mời ${pgDocN()} chăm thai cho đến ngày sinh.`,c:{bac:-pgCareCost(p)}};
 if(p.doctor)return{k:"doc",t:"Thái y tâm phúc tự tay sắc thuốc an thai, giữ lại bã thuốc."};
 if(mt&&mt.loyal>=BAL.loy.trust)return{k:"maid",t:`Cung nữ ${mt.name} nếm thử từng bát canh, từng chén thuốc trước.`};
 return{k:"door",t:"Đóng cửa không nhận đồ ai tặng; mọi món ăn qua tay người của mình."}}
function gtVua(p){const V=G().v,mo=G().m[2];const lk=gtOn(p)>=2;const w=gtVuaWay(p);const who=me(p)?"Ngươi":p.name;const ngy=w.k==="ngy";
 const a={n:"Canh giữ long thai · vừa",t:w.t,c:w.c||{bac:-V.bac},o:100,w:{},dom:"Sức khỏe",gt:2,lock:lk,...(lk?{t:`đang canh giữ (còn ${gtLeft(p)} tuần)`}:{}),
  x:ngy?`${pgCareG()} đến ngày sinh; kẻ bỏ xạ hương, bỏ độc khó qua mắt hơn nhiều (canh giữ vừa, ${mo} tháng); đồ lạ trong rương bị soát · kèm: ${pgCareR()}`
   :`kẻ bỏ xạ hương, bỏ độc khó qua mắt hơn nhiều (canh giữ vừa, ${mo} tháng); đồ lạ trong rương bị soát; tháng này an thai`,
  go:function(){const s=ngy?gtNgy(p):(p.anthai=1,gtSet(p,2),`${who} canh giữ long thai: ${w.t.charAt(0).toLowerCase()+w.t.slice(1).replace(/\.$/,"")}. Canh giữ bậc vừa, ${gtLeft(p)} tuần.`);a.rs=s;try{this.rs=s}catch(e){}if(me(p))log(s);return s}};
 return a}
/* the ngự y variant's result (one function: the Vừa act, the j75 «Báo tin, xin ngự y chăm thai» road, the NPC monthly hire pgNpcCare); the bạc is paid by the caller */
function gtNgy(p){p.anthai=1;gtSet(p,2);const v=typeof pgCareStart==="function"?pgCareStart(p,1):"";const who=me(p)?"Ngươi":p.name;
 return `${who} canh giữ long thai: ${pgDocN()} nhận chăm thai đến ngày sinh, rủi ro động thai ${typeof pgXw==="function"?pgXw(BAL.pgRd.care.riskX):"giảm"}${v?`; ngay hôm ấy ông ${v}`:""}. Canh giữ bậc vừa, ${gtLeft(p)} tuần.`}
window.gtNgy=gtNgy;
/* Nặng «Xin che chở long thai»: the patron who likes p more (Hoàng hậu / Thái hậu), the old hhShield odds + gate; win: guard nặng + che chở months */
function gtPat(p){const H=BAL.ag.cx.hhShield,L=[];const q=typeof queenP==="function"?queenP():null;
 const hh=me(p)?(S.hh||0):(p.hh||0),th=me(p)?(S.th||0):(p.th||0);
 if(q&&q!==p&&!(me(p)&&S.rank>=7)&&hh>=netHh("than"))L.push({k:"hh",n:"Hoàng hậu",r:hh,o:H.o+hh/H.div});
 if(!S.thDead&&th>=netTh("th","than"))L.push({k:"th",n:"Thái hậu",r:th,o:H.o+th/H.div});
 return L.sort((a,b)=>b.o-a.o)[0]||null}
function gtNang(p){const H=BAL.ag.cx.hhShield,N=G().n,mo=G().m[3];const P=gtPat(p);const lk=gtOn(p)>=3;const who=me(p)?"Ngươi":p.name;
 const k=P?P.k:"hh",gain={[k]:H.w.hh},loss={[k]:H.l.hh};
 const why=lk?`đang được che chở (còn ${gtLeft(p)} tuần)`:!P?`cần Hoàng hậu ${netHh("than")} hoặc Thái hậu ${netTh("th","than")}`:"";
 /* E2-N3-THAI-3 (law 2, Foreman E2 BAL call): Tốn rises with the tier at EVERY rank — the Nặng gift is at least the ngự y price (pgCareCost, the dearest Vừa)
    × BAL.gthai.n.cx (> 1), never under BAL.gthai.n.bac */
 let nb=N.bac;try{if(typeof pgCareCost==="function")nb=Math.max(nb,Math.ceil(pgCareCost(p)*N.cx))}catch(e){}
 const a={n:"Xin che chở long thai · nặng",t:P?`Dâng lễ, quỳ xin ${P.n} che chở long thai.`:"Xin Hoàng hậu hay Thái hậu che chở long thai.",c:{bac:-nb},o:P?odA(p,P.o):0,w:gain,l:loss,dom:"Sức khỏe",gt:3,lock:!!why,...(why?{t:why}:{}),
  x:`${P?P.n:"bề trên"} che chở: kẻ hại thai khó qua mắt nhất (canh giữ nặng, ${mo} tháng), ${H.sh} tháng phi tần khó hại ${nmP(p)}; tháng này an thai · hỏng: ${P?P.n:"bề trên"} không nhận lời`,
  go:function(){p.anthai=1;gtSet(p,3);p.shield=Math.max(p.shield||0,H.sh);const s=`${P?P.n:"Bề trên"} nhận lời che chở long thai của ${nmP(p)}: canh giữ bậc nặng ${gtLeft(p)} tuần, ${H.sh} tháng phi tần khó hại.`;a.rs=s;try{this.rs=s}catch(e){}if(me(p))log(s);return s},
  fail:function(){const s=`${P?P.n:"Bề trên"} không nhận lời che chở; ${who==="Ngươi"?"ngươi":p.name} mất lễ dâng.`;a.rf=s;try{this.rf=s}catch(e){}if(me(p))log(s);return s}};
 return a}
function gtActs(p){p=p||S;if(!p||!p.preg||p.fake)return[];return[(P3C&&P3C.anthai?P3C.anthai(p):gtNhe(p)),gtVua(p),gtNang(p)]}
window.gtActs=gtActs;

/* ---------- CẦU TỰ: one set while not pregnant — ONE builder for her AND every NPC (law 1 + law 4) ----------
   E2-PARITY-FIX-2 (RV-E2-37 FAIL 1–2; Foreman E2 c5 ruling «law 1 wins, NO exempt row»): every tier is built for ANY doer p (her S or an NPC) from
   the same BAL rows, and her card IS that deed:
   · nhẹ = the two-way deed TW pray (jtwoway): the SAME gate TW.pray.req (one lock for both sides), the SAME cost BAL.tw.pray, the SAME odds TW.pray.o,
     the SAME effect TW.pray.run — the NPC runs it through SOC.pray → twDo;
   · vừa = the Thái y viện medicine BAL.ag.cx2.fert (the NPC deed cx2:fert, same cost, same months, same lock fert>0);
   · nặng = cauNang(p): BAL.gthai.cau cost, odds TW prayO + cau.oB, win → pray AND fert cau.m months, fail → fert BAL.ag.cx2.fert.m months;
     the NPC deed cx3:cau (below) runs THIS act through p3Run (her runOpt order), so the NPC can choose the same nặng. */
function cauNt(){try{if(typeof festToday!=="function")return false;const f=festToday();return !!(f&&f.k==="nguyentieu")}catch(e){return false}}
function cauNhe(p){p=p||S;const g=BAL.tw.g,D=TW.pray,lk=!D.req(p);
 return {n:"Cầu tự · nhẹ",t:"Thắp hương ở Phụng Tiên điện xin một hoàng tử.",c:twCost("pray"),o:D.o(p),w:{},l:{},dom:"Con cái",lock:lk,...(lk?{t:"đang có hiệu lực"}:{}),
  x:`${g.pray} tháng dễ có thai hơn${p===S?` (nay có thai trong năm: ${seasonConcW().toLowerCase()})`:""} · hỏng: chưa thấy linh ứng`,
  go:function(){const r=D.run(p,null,true);const s=p===S?`Hương khói Phụng Tiên điện: ${g.pray} tháng tới dễ có thai hơn.`:r;this.rs=s;return s}}}
function cauVua(p){p=p||S;const F=BAL.ag.cx2.fert,lk=(p.fert||0)>0;
 return {n:"Bài thuốc dễ thụ thai · vừa",t:"Sai người sang Thái y viện xin bài thuốc.",c:{...F.c},o:100,w:{},dom:"Con cái",lock:lk,...(lk?{t:"đang có hiệu lực"}:{}),
  x:`${F.m} tháng dễ có thai hơn`,go:function(){p.fert=Math.max(p.fert||0,F.m);const s=p===S?`Thái y viện gửi bài thuốc: ${F.m} tháng tới dễ có thai hơn.`:`${p.name} đến Thái y viện xin bài thuốc dễ thụ thai`;this.rs=s;return s}}}
function cauNang(p){p=p||S;const g=BAL.tw.g,F=BAL.ag.cx2.fert,C=G().cau,nt=cauNt(),both=(p.pray||0)>0&&(p.fert||0)>0;
 const a={n:"Cầu con · nặng",t:nt?"Đêm Nguyên tiêu: thả đèn cầu con, rồi lên Phụng Tiên điện dâng lễ lớn.":"Dâng lễ lớn ở Phụng Tiên điện, uống bài thuốc của Thái y viện.",c:{bac:-C.bac,suc:-C.suc},o:odA(p,g.prayO+C.oB),w:{},l:{},dom:"Con cái",lock:both,...(both?{t:"đang có hiệu lực"}:{}),
  x:`${C.m} tháng dễ có thai hơn nhiều (lễ cầu tự cùng bài thuốc) · hỏng: chỉ còn bài thuốc, ${F.m} tháng`,
  go:function(){p.pray=Math.max(p.pray||0,C.m);p.fert=Math.max(p.fert||0,C.m);const s=p===S?`Lễ cầu con xong: ${C.m} tháng tới vừa có lễ cầu tự vừa có bài thuốc, dễ có thai hơn nhiều.`:`${p.name} dâng lễ lớn cầu con ở Phụng Tiên điện: ${C.m} tháng tới dễ có thai hơn nhiều`;a.rs=s;try{this.rs=s}catch(e){}return s},
  fail:function(){p.fert=Math.max(p.fert||0,F.m);const s=p===S?`Lễ chưa linh ứng; còn bài thuốc, ${F.m} tháng dễ có thai hơn.`:`${p.name} dâng lễ cầu con chưa linh ứng; còn bài thuốc, ${F.m} tháng`;a.rf=s;try{this.rf=s}catch(e){}return s}};
 return a}
function cauActs(p){p=p||S;if(!p||p.preg||p.out)return[];return[cauNhe(p),cauVua(p),cauNang(p)]}
Object.assign(window,{cauActs,cauNhe,cauVua,cauNang});
/* NPC side of the nặng (law 1): the consort provider offers cx3:cau (the same act object, p3O utility from BAL.gthai.cau.g); the runner is p3Run on cauNang(v) */
if(typeof agReg==="function"&&typeof p3O==="function"&&typeof p3Run==="function"){
 try{Object.assign(AGC3BTN,{cau:"Cầu con"});Object.assign(AGC3ACT,{cau:"dâng lễ lớn cầu con ở Phụng Tiên điện"})}catch(e){}
 agReg("consort","cau",(v,N,need)=>{const O=[];try{if(!p3On()||v===S||v.out||v.confined||!v.alive||v.preg)return O;const g=G().cau.g;if(need&&g[need]==null)return O;
  const x=p3O(v,"cau",cauNang(v),N,g,"self");if(x)O.push(x)}catch(e){agdErr("cau",e)}return O});
 agRunReg("cx3:cau",v=>!v.preg&&!v.out?p3Run(v,cauNang(v),"cau"):"");
}

/* ---------- NPCs (law 1): the same three Giữ thai acts in the consort provider (par3 pattern: p3O / p3Run, same functions, same BAL) ---------- */
if(typeof agReg==="function"&&typeof p3O==="function"&&typeof p3Run==="function"){
 try{Object.assign(AGC3BTN,{gt2:"Canh giữ long thai",gt3:"Xin che chở long thai"});Object.assign(AGC3ACT,{gt2:"canh giữ long thai",gt3:"xin bề trên che chở long thai"})}catch(e){}
 agReg("consort","gthai",(v,N,need)=>{const O=[];try{if(!p3On()||v===S||v.out||v.confined||!v.alive||!v.preg||v.fake)return O;const g=G().g;if(need&&g[need]==null)return O;
  const P=x=>x&&O.push(x);/* E2-PARITY-FIX (law 1, Foreman E2 c4): no `!v.hidden` gate — her gtActs offers Canh giữ / Xin che chở while she hides the pregnancy, so the NPC does too */P(p3O(v,"gt2",gtVua(v),N,g,"self"));P(p3O(v,"gt3",gtNang(v),N,g,"greet"))}catch(e){agdErr("gthai",e)}return O});
 agRunReg("cx3:gt2",v=>v.preg&&!v.fake?p3Run(v,gtVua(v),"gt2"):"");
 agRunReg("cx3:gt3",v=>v.preg&&!v.fake?p3Run(v,gtNang(v),"gt3"):"");
 /* her An thai (P3C.anthai) and theirs: the nhẹ guard rides on it (the same Nhẹ result) */
 /* E2-N3-THAI-2 (law 1, ag-par3 «An thai card = P3C.anthai(S)»): ONE Nhẹ builder for her and every NPC — P3C.anthai IS gtNhe (chest item / own medicine /
    bought, + the nhẹ guard); her deck, the Thái y pop-up and the NPC deed cx3:anthai all call it */
 if(P3C)P3C.anthai=p=>gtNhe(p);
}

/* ---------- the pregnancy card: the chip «Mang thai» / Ân sủng cell (1 tap) → thái y lines + the Giữ thai set + bắt mạch (tap 2) ---------- */
function deckIx(n){try{return deck.findIndex(a=>a&&a.n===n&&!a.done)}catch(e){return -1}}
function cTxt(c){const L={bac:"Bạc",suc:"Sức",hh:"Hoàng hậu quý ngươi",th:"Thái hậu quý ngươi",duc:"Đức",danh:"Danh",sung:"Sủng"};return Object.keys(c||{}).filter(k=>c[k]).map(k=>`${L[k]||k} ${c[k]>0?"+":""}${c[k]}`).join(", ")}
function gtCard(){const L=[];L.push(`<p><b>${pregTxt(S,false)}</b>.</p>`);
 try{if(typeof thyCardLines==="function")thyCardLines().forEach(x=>L.push(`<p class="past">${x}</p>`))}catch(e){}
 const g=gtOn(S);L.push(`<p class="past">${g?`Đang ${GTN[g].toLowerCase()}: còn ${gtLeft(S)} tuần.`:"Chưa canh giữ long thai: kẻ hại thai chỉ gặp sự cảnh giác thường ngày của ngươi."}${S.anthai?" Tháng này đã an thai.":""}</p>`);
 if(S.preg>=6&&typeof birthRisk==="function")L.push(`<p class="past">Hiểm sinh nở: ${chanceLvl(Math.round(birthRisk(S)))}.</p>`);
 /* E2-N3-THAI-3 (law 2, RV-E2-9 FAIL 2): this door opens ONE level of ≤3 buttons = the Giữ thai set; bắt mạch (a different result kind) stays on
    the Thái y door, the deck and the nausea card, unchanged — the card names where */
 L.push(`<p class="past">Bắt mạch: «Mời thái y bắt mạch» hay «Xin bắt mạch» ở Hành sự hoặc Thái y viện.</p>`);
 const names=gtActs(S).map(a=>a.n);const src=gtActs(S);
 const opts=names.map(n=>{const i=deckIx(n),a=i>=0?deck[i]:src.find(x=>x.n===n);if(!a)return null;const c=cTxt(a.c);
  const ow=a.o!=null&&a.o<100?` · ${word(oddsCl(a.o))}`:"";
  const why=()=>{const j=deckIx(n);if(j<0)return S.out?"đang ở lãnh cung":"buổi này đã làm";const b=deck[j];if(b.lock)return b.t||"chưa đủ điều kiện";if(!can(cardCost(b)))return "hết khắc buổi này";if(!canPay(b))return "không đủ";return ""};
  return{n,fx:{},x:`${c?`tốn: ${c} · `:""}được: ${String(a.x||"").replace(/ · hỏng: /," · mất: ")}${ow}`,lk:why,go:()=>{setTimeout(()=>{const j=deckIx(n);if(j>=0)act(j)},0)}}}).filter(Boolean);
 opts.push({n:"Lui",fx:{},x:"",go:()=>{}});
 return{t:"Long thai",who:typeof pDoc==="function"?pDoc():undefined,h:L.join(""),opts}}
/* save r6 (LAW 11): a card with choices is made by a registered generator (j3 rcpReg) so a save while it is open makes it again on load */
window.gtCard=typeof rcpReg==="function"?rcpReg("gtLong",gtCard):gtCard;
})();
/* ================= F-N22-OMEN (OD 01/12 ~21:00Z, trungsinh §3 row E): a childbirth death is never silent =================
   Every birth can kill (birthRisk ≥ BAL.birthMin), so every late pregnancy gets ONE news line before the birth, graded by birthRisk on
   BAL.mort.bOmen.st (law 4); if the band rises later (a bribed midwife, Sức falls) ONE upgrade line. Late = the month count reaches
   termM − BAL.mort.bOmen.from. A birth that comes before that (thuốc thúc sinh) gets the line at the top of its month text. Same rule for her
   and every consort whose pregnancy shows (law 1); a co-op friend entry gets hers on her own client. Rates untouched (reads birthRisk only).
   No %, no odds word (law 7); the bribed midwife is never named (law 6a), only a sign. p.bOm = band already shown (old saves: none → line). */
(function(){if(typeof pregMonthP!=="function"||typeof birthRisk!=="function")return;
const O=()=>BAL.mort&&BAL.mort.bOmen;
function bBand(p){const st=O().st,r=birthRisk(p);return r<st[0]?1:r<st[1]?2:3}
function bLine(p){if(!O()||!p||!p.preg||p.fake||p.alive===false)return "";const me=p===S;if(!me&&(p.hidden||p.coop))return "";
 const b=bBand(p);if((p.bOm||0)>=b)return "";p.bOm=b;
 if(!me)return b===1?`${p.name} sắp đến ngày lâm bồn, Thái y viện đã cắt người canh. `:b===2?`Nghe nói ${p.name} thai nặng, thái y lo lần vượt cạn này không dễ. `:`<span class="r">${p.name} thai hung hiểm; Thái y viện ngày đêm canh ngoài điện.</span> `;
 const w=(S.birthWhy||[]).filter(x=>!/bà đỡ/.test(x)),sign=S.midBribe?" Bà đỡ mới đến cứ lảng tránh ánh mắt ngươi.":"";
 if(b===1)return `Bà đỡ xem thai, dặn: vượt cạn là cửa sinh tử, tháng cuối chớ coi thường.${sign} `;
 const why=w.length?` Bởi: ${w.join(", ")}.`:"";
 return b===2?`<span class="r">Thái y bắt mạch, nhíu mày: lần vượt cạn này e không dễ.${why}${sign}</span> `:`<span class="r">Đêm qua ngươi mộng thấy ngọn đèn trước điện tắt phụt; thái y bắt mạch xong lặng thinh hồi lâu: lần sinh này hung hiểm.${why}${sign}</span> `}
window.bOmenLine=bLine;
const m0=pregMonthP;pregMonthP=function(p){let pre="";
 try{if(O()&&p&&p.preg&&!p.fake&&!p.bOm&&(p.khInd||p.preg>=pregTermM()-O().from))pre=bLine(p)}catch(e){console.error("bOmen",e)}
 const r=m0.apply(this,arguments);let post="";
 try{if(O()&&p){if(!p.preg||p.preg<pregTermM()-O().from)p.bOm=0;else if(!(p===S&&S.dead))post=bLine(p)}}catch(e){console.error("bOmen",e)}
 return pre+(r||"")+post};window.pregMonthP=pregMonthP})();
