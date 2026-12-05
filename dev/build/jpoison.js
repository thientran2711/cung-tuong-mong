/* ================= jpoison: QUÀ ĂN UỐNG CÓ THỂ BỎ ĐỘC · CHÂN TÌNH CÓ NGUYÊN CỚ · ÂN TÌNH (owner 15/11 12:25Z, 13:15Z, 14:05Z; review/poison-gift)
   Loads after jgift (the kit gift dialog of main, gift-ui): it only ADDS to that dialog, never replaces it. Numbers in BAL.pg / BAL.gift.
   1. POISONS (real items, bought by the existing đồ-cấm routes j83 WILL/IROUTE): Hạc đỉnh hồng (chết), Độc ngấm dần (Sức −25, ốm 3 tháng = the
      "Hạ độc dần" effect), Phấn hủy nhan (Sắc −8), Xạ hương (sảy thai, only a pregnant target), Mê dược (Sức −10, thẻ bài rút 1 tuần).
   2. Giving food / drink / a sachet — her own work (j83 kinds mon, huong) or a bought / stipend good of those kinds (tonics, tea, snacks, wine, túi thơm) — the gift dialog gets one
      more row "Bỏ độc vào…" (in every recipient tab) when she holds a poison: it opens a card of target × poison, each a kit option with the REAL
      odds word, Tốn/Được/Mất/Kèm with numbers (an active act: owner 15:05Z) and the kit "Vì sao <bậc>?" popover (jwhy: option.why()).
      pgOdds(a,t,e) = odA(a, BAL.pg.base + Tâm cơ/BAL.pg.tamDiv + the target's thiện cảm toward the giver /BAL.pg.trustDiv + grade × BAL.pg.grade
        − the target's guard: vigilance oSee/3, a trusted thái y (BAL.pg.doctor), a silver needle (BAL.pg.needle), a loyal maid tasting (BAL.pg.maid)).
      Success: the effect. Failure: the dish is noticed; caught() (the same chance is shown on the card) decides whether it is traced to the giver
      (2 evidence to the target, +1 to the Hoàng hậu), else the target only throws it away (quý −6). Đức −P.duc for trying.
      Hoàng thượng and Thái hậu are NOT offered (a taster always checks; treason) — default, the owner may overrule (OWNER_DECISIONS).
   3. NPCs: the same act (pgift) — a malicious NPC holding a poison sends her (or another consort) a poisoned dish. Every food gift that reaches HER
      (poisoned or not, no tell) gets a card: Nhận ngay · Thử bằng kim bạc (needs one) · Nhờ cung nữ nếm trước (her maid's Lòng) · Trả lại.
      That card arrives unbidden, so it follows the event-choice rule (KIT §28.6: price + Cần + hint), not the act card.
   4. CHÂN TÌNH (replaces j83's hidden trait check): a real, visible cause — HANDMADE by the giver AND made for this person (their taste) AND the
      bond is real (Ân tình ≥ BAL.gift.an for Hoàng thượng, Thái hậu quý ≥ BAL.gift.th, a consort's quý ≥ BAL.gift.rel) AND not within
      BAL.gift.askW weeks of asking them a favour. Each recipient row of the gift dialog shows the check in its kit Ghi chú row
      ("Chân tình: đủ — …" / "Chân tình: chưa đủ — cần …"). NPCs use the same rule.
   5. ÂN TÌNH: gloss (how it is earned, what it does, the existing monthly fade j8 anMonth); the Emperor card shows Sủng and Ân tình as kit
      person-card chips (Ân tình with its bar). The top bar stays the header-danh layout (owner ≈17:50Z: left Sắc·Tài·Tâm cơ·Đức·Danh·Sủng,
      right Bạc·Sức): no extra cell; Ân tình also shows in the stage "Ân sủng" panel (owner-approved 17:55Z). */
/* BAL.pg = the ONE rule table of every poisoned dish (jpoison rivals + jpq Hoàng thượng / Thái hậu; OD:L1267, review/poison-road-fix):
   tamDiv / trustDiv = Tâm cơ / the target's trust are divided by these in the odds; seeDiv = the target's watchfulness (oSee) / this = her guard;
   hi = top of a rival's odds (then the one ODDS CAP oddsCl, BAL.odds.lo / hi); the weak-Sức line prints BAL.odds.weak (the odA rule, j9); cpFac: a failed try is traced back with oSee − cpFac × (her faction size − 1) (oddsCl);
   khac = khắc a try costs (her card + spend); duc = Đức lost per poison; hacSuc = Sức hit of Hạc đỉnh hồng; sickMo / blockWk = months ill (Độc ngấm dần) /
   weeks without the night card (Mê dược); npc.w = weight of the act in an NPC's mind menu,
   npc.cook = monthly odds a poison-holding NPC keeps a dish, npc.mat / npc.raw = that dish's wkMake material / raw skill */
Object.assign(BAL,{pg:{base:42,grade:6,doctor:15,needle:30,maid:12,hhEv:1,tamDiv:4,trustDiv:4,seeDiv:3,hi:92,cpFac:4,khac:2,duc:{hacdinh:10,docngam:6,phanhuy:5,xahuong:10,meduoc:3},
 hacSuc:-120,sickMo:3,blockWk:1,npc:{w:2,cook:30,mat:0,raw:4}},
 gift:Object.assign(BAL.gift||{}/* D-FAMILY-GIFT: keep BAL.gift.fam (jbal2) */,{an:30,rel:40,th:40,askW:2,sinc:{emp:1,oth:2,tr:1}/* Chân tình bonus (gfSincere → wkEval): to the Emperor / to others, + a kind recipient */})});
const PGE=BAL.eff.jpoison,PGB=BAL.pg;
/* ---------- poisons ---------- */
IT.docngam=IT.docngam||{n:"Độc ngấm dần",kd:"Độc dược",d:`Bỏ vào đồ ăn: Sức ${balSg(PGE.sucPgEffect)}, ốm ${kitNumVi(PGB.sickMo)} tháng · bị khám ra là có tội`,pr:60,il:1,tg:[]};
IT.phanhuy=IT.phanhuy||{n:"Phấn hủy nhan",kd:"Độc dược",d:`Trộn vào đồ ăn, phấn sáp: Sắc ${balSg(PGE.sacPgEffect)} · bị khám ra là có tội`,pr:45,il:1,tg:[]};
IT.meduoc=IT.meduoc||{n:"Mê dược",kd:"Độc dược",d:`Bỏ vào trà, rượu: mê man, Sức ${balSg(PGE.sucPgEffect_3)}, lỡ ${kitNumVi(PGB.blockWk)} tuần thẻ bài · bị khám ra là có tội`,pr:35,il:1,tg:[]};
/* item pictures (gpt-2-6, img/item-<k>.webp + item512, on the CDN) and their grade frame (j98) */
try{Object.assign(ITEM_ART_G,{docngam:1,phanhuy:1,meduoc:0,kimbac:0})}catch(e){}
IT.kimbac=IT.kimbac||{n:"Kim bạc thử độc",kd:"Tạp vật",d:"Cắm vào đồ ăn: kim đen là có độc",pr:15,rk:0,tg:["rv"]};
try{Object.assign(WILL,{docngam:{eff:`Sức ${balSg(PGE.sucPgEffect)}, ốm ${kitNumVi(PGB.sickMo)} tháng`,tr:"khó lần ra: độc ngấm chậm"},phanhuy:{eff:`Sắc ${balSg(PGE.sacPgEffect)}`,tr:"vừa: mặt nổi mẩn, thái y đoán được"},meduoc:{eff:`mê man, Sức ${balSg(PGE.sucPgEffect_3)}, lỡ thẻ bài ${kitNumVi(PGB.blockWk)} tuần`,tr:"dễ lần ra: ngủ li bì, ai cũng ngờ"}});
 for(const r of ["maid","cho"])if(IROUTE[r])for(const k of ["docngam","phanhuy","meduoc"])if(!IROUTE[r].ks.includes(k))IROUTE[r].ks.push(k);
 if(!SHOP_ALL.includes("kimbac"))SHOP_ALL.push("kimbac")}catch(e){}
/* won: the kit "thành" text of her card ("nàng … -N" = harm to a rival, green in the kit) */
const PGX={hacdinh:{n:"Hạc đỉnh hồng",won:`nàng Sức ${balSg(PGB.hacSuc)} · nàng thường chết`,duc:PGB.duc.hacdinh},docngam:{n:"Độc ngấm dần",won:`nàng Sức ${balSg(PGE.sucPgEffect)} · nàng ốm ${kitNumVi(PGB.sickMo)} tháng`,duc:PGB.duc.docngam},
 phanhuy:{n:"Phấn hủy nhan",won:`nàng Sắc ${balSg(PGE.sacPgEffect)} vì nổi mẩn`,duc:PGB.duc.phanhuy},xahuong:{n:"Xạ hương",won:`nàng sảy thai · nàng Sức ${balSg(PGE.sucPgEffect_2)}`,duc:PGB.duc.xahuong,preg:1},meduoc:{n:"Mê dược",won:`nàng Sức ${balSg(PGE.sucPgEffect_3)} · nàng không được lật thẻ ${kitNumVi(PGB.blockWk)} tuần`,duc:PGB.duc.meduoc}};
/* food, drink, sachets: handmade dishes / sachets, and every bought or stipend good of those kinds (jstip tea, snacks, wine; j8 tonics; túi thơm) */
const PGX_FOOD=["yensao","nhansam","agiao","tuithom"],PGX_KD=["Thuốc bổ","Trà","Điểm tâm","Rượu"];
function pgFood(e){return !!e&&!e.h&&(e.wk?["mon","huong"].includes(e.wk.kind):PGX_FOOD.includes(e.k)||!!(IT[e.k]&&PGX_KD.includes(itm(e.k).kd)))}
function pgHeld(a){return Object.keys(PGX).filter(k=>(a.inv||[]).some(e=>e&&e.k===k&&!e.h))}
function pgGrade(e){return e&&e.wk?(e.wk.ti|0):e&&IT[e.k]?Math.min(3,Math.floor((itm(e.k).pr||0)/25)):0}
function pgNm(p,cap){return p===S?(cap?"Ngươi":"ngươi"):p.name}
/* the target's guard: [label, points] lowering the odds (hidden facts stay without numbers) */
function pgGuard(t){const L=[];const v=Math.round(oSee(t,true)/BAL.pg.seeDiv);L.push([`${pgNm(t,1)} cảnh giác`,-v]);if(t.doctor)L.push([`Thái y tâm phúc của ${pgNm(t)}`,-BAL.pg.doctor]);
 if((t.inv||[]).some(e=>e&&e.k==="kimbac"&&!e.h))L.push([`${pgNm(t,1)} có kim bạc thử độc`,-BAL.pg.needle]);
 if(t.maid&&(t.maid.loyal||0)>=BAL.loy.trust)L.push([`Cung nữ trung thành của ${pgNm(t)} nếm trước`,-BAL.pg.maid]);return L}
/* the one formula (her card, the roll, every NPC): {o, F: kit "Vì sao" factors, cp: chance that a failed try is traced back (caught())} */
function pgOdds(a,t,e){const P=BAL.pg;const G=pgGuard(t);const tr=Math.round((rel(t,a)||0)/P.trustDiv),tc=Math.round((a.tamco||0)/P.tamDiv),gr=pgGrade(e)*P.grade;
 const raw=P.base+tc+tr+gr+G.reduce((s,x)=>s+x[1],0);const o=oddsCl(Math.min(Math.round(odA(a,raw)),P.hi));
 const F=[[`Tâm cơ ${pgNm(a)} ${a.tamco|0}`,tc],[`${pgNm(t,1)} ${tr>=0?"tin":"ngờ"} ${pgNm(a)}`,tr],
  [e&&e.wk?`Món ${WTIER[e.wk.ti|0]} che vị`:`${e&&IT[e.k]?itm(e.k).n:"Món"} che vị`,gr]].concat(G);{const W=BAL.odds.weak;if((a.suc||0)<W.suc)F.push([`Sức ${pgNm(a)} dưới ${W.suc}`,-W.pen])}
 const cp=caughtOdds(a,t,true);return{o,F,cp}}
function pgEffect(a,t,pk){const nm=t===S?"Ngươi":`${rkName(t)} ${t.name}`;
 if(pk==="hacdinh"){if(t===S){die("Trúng độc, không qua khỏi");return `<span class="r">Ngươi trúng độc.</span> `}ap(t,{suc:BAL.pg.hacSuc});try{dieIf(t,"Trúng độc, không qua khỏi")}catch(e){}return `<span class="r">${nm} trúng độc nặng.</span> `}
 if(pk==="docngam"){const gPg=spGot({suc:BAL.eff.jpoison.sucPgEffect},null,t);t.sick=Math.max(t.sick||0,BAL.pg.sickMo);return lwOf(t,`${nm} ăn xong thì người mệt dần, thái y bảo trúng hàn khí (Sức ${affTxt(gPg.suc)}, ốm ${kitNumVi(BAL.pg.sickMo)} tháng). `)}
 if(pk==="phanhuy"){const gPh=spGot({sac:BAL.eff.jpoison.sacPgEffect},null,t);return lwOf(t,`${nm} nổi mẩn khắp mặt (Sắc ${affTxt(gPh.sac)}). `)}
 if(pk==="xahuong"){if(t.preg&&!t.fake){t.preg=0;t.hidden=false;const gPg=spGot({suc:BAL.eff.jpoison.sucPgEffect_2},null,t);return lwOf(t,`<span class="r">${nm} động thai, sảy mất đứa bé (Sức ${affTxt(gPg.suc)}).</span> `)}return `${nm} dùng xong không sao. `}
 if(pk==="meduoc"){const gPg=spGot({suc:BAL.eff.jpoison.sucPgEffect_3},null,t);t.block=Math.max(t.block||0,BAL.pg.blockWk);return lwOf(t,`${nm} ngủ li bì cả ngày, lỡ thẻ bài ${BAL.pg.blockWk>1?`${kitNumVi(BAL.pg.blockWk)} tuần`:"tuần này"} (Sức ${affTxt(gPg.suc)}). `)}return""}
/* the one act: same function for her and every NPC */
function pgGive(a,t,ix,pk){const e=a.inv[ix];if(!e||!pgFood(e)||!PGX[pk])return"";const pi=a.inv.findIndex(x=>x&&x.k===pk&&!x.h);if(pi<0)return"";
 const by=a===S?"Ngươi":`${rkName(a)} ${a.name}`,dn=e.wk?e.wk.n:itm(e.k).n;const O=pgOdds(a,t,e);
 a.inv.splice(Math.max(ix,pi),1);a.inv.splice(Math.min(ix,pi),1);a.schemes=(a.schemes||0)+1;if(typeof ducAdd==="function")ducAdd(a,-PGX[pk].duc,"bỏ độc vào quà");else ap(a,{duc:-PGX[pk].duc});
 if(t===S){pushDil(mkP("pgin",{f:key(a),dn,pk,o:O.o,e:Object.assign({},e)}),"Quà tặng");return ""}
 if(aRoll(O.o,a)){const r=pgEffect(a,t,pk);if(a!==S)try{newsAdd(t,"poison",`${rkName(t)} ${t.name} lâm bệnh lạ sau khi dùng quà.`)}catch(x){}return `${by} sai người mang ${dn} sang tặng ${rkName(t)} ${t.name}. ${r}`}
 const c=caught(a,t,true,`bỏ ${PGX[pk].n.toLowerCase()} vào ${dn} tặng ${NM(t)}`);
 if(c){const q=queenP();const hq=q&&q!==a&&q!==t;const hd=hq?evA(q,a,BAL.pg.hhEv):0;/* D-RESULT-MEASURE-2: the pieces that really landed (deed cap) */return `${by} tặng ${NM(t)} ${dn} có độc. ${c}${hd?`Hoàng hậu nắm thêm ${hd} chứng cứ. `:""}`}
 relAdd(a,t,BAL.eff.jpoison.pgGive);return `${NMc(t)} thấy ${dn} có vị lạ, sai đổ đi; từ đó dè chừng ${a===S?"ngươi":NM(a)} (quý ${a===S?"ngươi":NM(a)} ${balSg(BAL.eff.jpoison.pgGive)}). `}
/* her card: target × poison — kit options with the real odds word, full numbers, Vì sao (option.why) */
function pgLine(t,pk,X){/* previews: pgGive */const P=PGX[pk];const q=queenP();const hh=q&&q!==t&&q!==S?` · Hoàng hậu nắm thêm ${BAL.pg.hhEv} chứng cứ của ngươi`:"";
 return `${word(X.o)} · tốn: ${BAL.pg.khac} khắc, ${P.n} -1, Đức -${P.duc} · thành: ${P.won} · hỏng: ${t.name} với ngươi ${balSg(BAL.eff.jpoison.pgGive)} vì nhận ra vị lạ · kèm: hỏng mà bị lần ra (khả năng ${chanceLo(X.cp)}): nàng nắm ${balAb(BAL.eff.j8.evCaught)} chứng cứ của ngươi${hh}`}
PEND.pgpick=p=>{const e=S.inv[p.ix];if(!e||!pgFood(e))return null;const dn=e.wk?e.wk.n:itm(e.k).n;const O=[];
 for(const t of liveRivals(true)){if(t.out)continue;for(const pk of pgHeld(S)){const P=PGX[pk];if(P.preg&&!(t.preg&&!t.hidden))continue;const X=pgOdds(S,t,e);
  O.push({n:`${P.n} vào ${dn} tặng ${rkName(t)} ${t.name}`,pgt:t,pgk:pk,fx:{},x:pgLine(t,pk,X),o:X.o,base:BAL.pg.base,why:()=>pgOdds(S,t,e).F,
   go:()=>{spend(BAL.pg.khac);const i=S.inv.indexOf(e);const r=fzRun(X.o,null,()=>pgGive(S,t,i,pk));/* X.o = the odds on this option, read before the spend (j9 fzRun) */if(r)log(r)}})}}
 O.sort((x,y)=>y.o-x.o);O.push({n:"Thôi",fx:{}});
 return{t:`<p>Lén bỏ độc vào <b>${dn}</b> rồi tặng ai? Hoàng thượng và Thái hậu luôn có người nếm thử, không thể.</p><p class="past">Thành hay bại tùy: Tâm cơ của ngươi, người nhận tin ngươi đến đâu, món đồ khéo đến đâu; người nhận càng cảnh giác, có thái y tâm phúc, kim bạc thử độc hay cung nữ nếm trước thì càng khó.</p>`,o:O}};
try{KIT_ACT_PIDS.add("pgpick")}catch(e){}
/* her side when a dish comes in (poisoned or not) — arrives unbidden: event-choice rule (price + Cần + hint) */
PEND.pgin=p=>{const f=byKey(p.f);if(!f)return null;const P=p.pk?PGX[p.pk]:null;const nd=(S.inv||[]).findIndex(e=>e&&e.k==="kimbac"&&!e.h);const m=S.maid;
 const keep=()=>{if(p.e)invAdd(S,Object.assign({},p.e,{wk:p.e.wk?Object.assign({},p.e.wk,{from:p.f}):undefined}));/* d-giftin-like: a kept dish pays the giver's gain now (pp.kg from giveTo / wkGive; not printed — the card is never a tell) */if(typeof giftKeepGo==="function")giftKeepGo(f,S,p.kg)};
 const hitNow=()=>{const r=pgEffect(f,S,p.pk);log(r);Q.push({t:"Trúng độc",who:pv(f),h:`<p class="r">${r}</p><p class="past">Món ${p.dn} của ${f.name}.</p>`})};
 /* N15 HỘ MỆNH (jcard cdPgHit): a «Có người đổi chén» card in her hand is ONE extra option at this crisis (its own odds word); none → the poison works */
 const hit=()=>{if(typeof cdPgHit==="function"&&cdPgHit(f,hitNow,found))return;hitNow()};
 const found=how=>{/*evok: poisoned gift act*/evA(S,f,BAL.eff.jpoison.evFound);const dF=affGot(f,S,()=>relAdd(f,S,BAL.eff.jpoison.found));Q.push({t:"Phát hiện có độc",who:pv(f),h:`<p>${how}: ${p.dn} của ${f.name} có độc.</p><p>Ngươi nắm ${balAb(BAL.eff.jpoison.evFound)} chứng cứ của nàng.</p><p>${f.name} quý ngươi ${affTxt(dF)}.</p>`});/* one fact per line (review/story-truth-fix) */log(`${how}: ${p.dn} của ${f.name} có độc (chứng cứ ${balSg(BAL.eff.jpoison.evFound)}).`)};
 const clean=how=>{log(`${how}: ${p.dn} không có gì lạ.`);keep()};
 /* law 4 + law 7 (review/odds-no-unknown): «Nhận ngay» shows the odds of the roll it uses = her own guard against THIS giver's poison
   (100 − pgOdds(giver → her, this dish): Tâm cơ, trust, dish, her thái y / kim bạc / taster). The same number for a clean or a poisoned
   dish, so the card is never a tell; a clean dish is simply kept. */
 const ps=oddsCl(100-pgOdds(f,S,p.e||{}).o);
 const O=[{n:"Nhận ngay",fx:{},p:ps,x:`thành: cất vào rương · hỏng: món có độc thì ngươi dùng phải, độc nặng thì mất mạng`,hint:"cất món vào rương; nhưng món có độc thì ta dùng phải, độc nặng thì mất mạng",go:()=>{if(!P)return keep();if(roll(ps)){log(`Ngươi thấy ${p.dn} có vị lạ, bỏ đi.`);relAdd(S,f,BAL.eff.jpoison.go)}else hit()}}];
 {const kb={n:"Thử bằng kim bạc",fx:{},x:`tốn: Kim bạc thử độc -1 · thành: biết món có độc hay không · có độc thì ngươi nắm ${balAb(BAL.eff.jpoison.evFound)} chứng cứ của nàng`,hint:"dùng hết một kim bạc; biết chắc món có độc hay không, có độc thì nắm chứng cứ",risk:"an toàn",go:()=>{S.inv.splice(nd,1);if(P)found("Kim bạc đen lại");else clean("Kim bạc không đổi màu")}};if(nd<0)kitOff(kb,kitWhyItem("kim bạc"),kitWhenItem());O.push(kb)}
 if(m){const om=oddsCl(m.loyal||0);O.push({n:`Nhờ ${m.name} nếm trước`,fx:{},x:`${word(om)} · thành: biết món có độc hay không · có độc thì ngươi nắm ${balAb(BAL.eff.jpoison.evFound)} chứng cứ của nàng · hỏng: món có độc thì ${m.name} trúng độc · Thiện cảm ${m.name} -${balAb(BAL.eff.jpoison.loyalGo)}`,hint:lv=>`biết món có độc hay không; ${lv>=1?`${m.name} càng trung thành càng tinh ý; `:""}nhưng món có độc thì ${m.name} có thể trúng độc`,risk:"có rủi ro",
  go:()=>{if(!P)return clean(`${m.name} nếm thử`);if(roll(om))found(`${m.name} nếm thấy lạ`);else{const gL=spGot("loyal",()=>{m.loyal=cl((m.loyal||0)-BAL.eff.jpoison.loyalGo,0,100)},m);log(`${m.name} nếm phải độc, ngã bệnh.`);Q.push({t:"Cung nữ trúng độc",h:`<p class="r">${m.name} nếm ${p.dn} rồi ngã bệnh. Thiện cảm ${affTxt(gL)}.</p>`})}}})}
 O.push({n:"Trả lại quà",fx:{},x:`thành: không động đến món ăn · kèm: ${f.name} với ngươi ${balSg(BAL.eff.jpoison.go_2)}`,hint:lv=>`không động đến món ăn; nhưng ${lv>=1?f.name:"người tặng"} phật ý`,risk:"an toàn",go:()=>relAdd(S,f,BAL.eff.jpoison.go_2)});
 return{who:pv(f),t:`<p>${f.name} sai người mang <b>${p.dn}</b> sang tặng ngươi.</p><p class="past">Lòng người không viết trên mặt món ăn.</p>`,o:O}};
/* every food gift that reaches her uses the same card, poisoned or not (no tell) */
(function(){const g0=PEND.giftin;PEND.giftin=function(p){try{if(p&&p.e&&pgFood(p.e)&&!p.e.t)return PEND.pgin({f:p.f,dn:iname(p.e),pk:null,o:0,e:p.e,kg:p.kg||null})}catch(x){console.error("pg in",x)}return g0.apply(this,arguments)}})();
/* F-LAW2-GIFT (law 2 NO MULTI-STEP CHAINS + ONE FLAT SET, law 1, law 6c): «Bỏ độc vào…» opened PEND.pgpick — a 2nd card of every target × every poison.
   Now the gift dialog itself carries, under its own kit sub-tab «Bỏ độc», per target ONE flat set Nhẹ · Vừa · Nặng over the poisons she holds (r2, Foreman F
   ruling: tier map BAL.tbl.PGTIER — Nhẹ Mê dược / Phấn hủy nhan · Vừa Độc ngấm dần / Xạ hương (pregnant only) · Nặng Hạc đỉnh hồng); inside a tier ONE draw
   among her held poisons of it. The NPC poisoner (ACT.pgift, jpq pqNpc) picks its tier by the same table (by oán) and draws the same way (pgNpcPick).
   Each row keeps its odds word (word(oddsCl), BAL.odds.cut), Tốn / Thành / Hỏng / Kèm, Vì sao; the tap runs pgGive / pqGive at once; the dish and the
   poison leave her rương. PEND.pgpick stays as the row builder (and for a card held in an old save). */
const PG_TW=["nhẹ","vừa","nặng"];
function pgTierOf(k){const T=BAL.tbl.PGTIER.k;return T[k]!=null?T[k]:1}
/* the poisons giver a holds that can go to t (xạ hương only on a known pregnancy; Hoàng thượng / Thái hậu: the slow ones of PQ_K) */
function pgFit(a,t){if(t==="emp"||t==="th")return typeof pqKinds==="function"?pqKinds(a):[];return pgHeld(a).filter(k=>!PGX[k].preg||(t&&t.preg&&!t.hidden))}
/* ONE draw inside a tier among the held poisons of that tier (her row and the NPC: the same) */
function pgDraw(L){return L.length>1?L[Math.floor(Math.random()*L.length)]:L[0]||null}
/* the NPC poisoner's pick by the SAME table: its tier by oán toward the target (BAL.tbl.PGTIER.npcOan), then the nearest tier it holds, lower first */
function pgNpcTier(a,t){const C=BAL.tbl.PGTIER.npcOan;let h=0;try{h=t==="emp"||t==="th"?C[1]:oan(a,t)}catch(e){}return h>=C[1]?2:h>=C[0]?1:0}
function pgNpcPick(a,t){const L=pgFit(a,t);if(!L.length)return null;const w=pgNpcTier(a,t);const by=n=>L.filter(k=>pgTierOf(k)===n);
 for(const n of [w,w-1,w-2,w+1,w+2])if(n>=0&&n<=2&&by(n).length)return pgDraw(by(n));return null}
/* her «Bỏ độc» rows in the gift dialog: per target ONE flat set Nhẹ · Vừa · Nặng over the poisons she holds (a tier she holds none of is not shown);
   inside a tier ONE draw among her held poisons of it; the face names the drawn poison (law 3) and keeps its odds word, Tốn / Thành / Hỏng / Kèm. */
function pgRows(ix){let d=null;try{d=PEND.pgpick({ix})}catch(x){d=null}if(!d||!d.o)return[];const G=new Map();
 for(const o of d.o){if(!o||!o.pgk||!o.pgt)continue;const key=(typeof o.pgt==="object"?"v"+o.pgt.id:o.pgt)+"|"+pgTierOf(o.pgk);if(!G.has(key))G.set(key,[]);G.get(key).push(o)}
 const R=[];for(const L of G.values()){const pk=pgDraw([...new Set(L.map(o=>o.pgk))]);const o=L.find(x=>x.pgk===pk);const tw=PG_TW[pgTierOf(pk)];
  R.push(Object.assign(o,{n:`${o.n} · ${tw}`,kgg:"pg",kgt:o.pgt,pgTier:pgTierOf(pk)}))}
 return R}
/* the kit gift dialog (jgift giftDialog): one more row "Bỏ độc vào…" (kgg "all": shown in every recipient tab); j83's old Hạc đỉnh hồng rows go */
function pgRow(ix){return{n:"Bỏ độc vào…",fx:{},kgg:"all",kgift:"(chọn người nhận và thứ độc; không được với Hoàng thượng, Thái hậu)",
 go:()=>setTimeout(()=>{pushDil(mkP("pgpick",{ix}),"Bỏ độc vào quà");showModal()},0)}}
for(const k of ["giftpick","wkgive"])(function(k){const g0=PEND[k];if(!g0)return;PEND[k]=function(p){const d=g0.apply(this,arguments);try{if(d&&d.o&&p&&p.ix!=null&&p.v==null){
  d.o=d.o.filter(o=>!(o&&/^Lén bỏ Hạc đỉnh hồng/.test(o.n||"")));const e=S.inv[p.ix];
  if(e&&pgFood(e)&&pgHeld(S).length){const i=d.o.findIndex(o=>o&&(o.kgx||o.n==="Thôi"));d.o.splice(i<0?d.o.length:i,0,...pgRows(p.ix))}}}catch(x){console.error("pg gift",x)}return d}})(k);
/* NPC act (same function): a malicious consort with a poison and a dish */
A("pgift","Tặng quà ăn có độc",{c:{},ok:(a,t)=>a!==t&&pgHeld(a).length>0&&(a.inv||[]).some(pgFood),o:(a,t)=>{const e=(a.inv||[]).find(pgFood);return e?pgOdds(a,t,e).o:BAL.odds.lo},x:'thành: <span class="g">nàng trúng độc nếu ăn</span>'/* E-GAIN3b law 3: her gain (explicit green, kit KP12) */,
 why:(a,t)=>{const e=(a.inv||[]).find(pgFood);return e?pgOdds(a,t,e).F:[]},
 f:(a,t)=>{const ix=(a.inv||[]).findIndex(pgFood);const pk=pgNpcPick(a,t);if(ix<0||!pk)return"";return pgGive(a,t,ix,pk)}});
try{ACTDOM.pgift="Mưu kế";J78VERB.pgift="tặng {t} quà ăn có độc";const G=RVGRP.find(x=>x[0]==="Sát hại");if(G&&!G[1].includes("pgift"))G[1].push("pgift");if(BANDS[3]&&!BANDS[3][2].includes("pgift"))BANDS[3][2].push("pgift");
 LACK.pgift=()=>!pgHeld(S).length?"cần một thứ độc (đồ cấm)":!(S.inv||[]).some(pgFood)?"cần một món ăn, túi hương hay đồ bổ để tặng":""}catch(e){}
(function(){if(typeof mindMenu!=="function")return;const m0=mindMenu;mindMenu=function(v,t){const O=m0.apply(this,arguments);try{if(Array.isArray(O)&&v!==S&&bandVT(v,t)>=3&&ACT.pgift.ok(v,t)){const w=BAL.pg.npc.w*persW(v,"pgift");if(w>0)O.push(["pgift",w])}}catch(e){}return O}})();
/* NPCs cook too: a malicious NPC holding poison keeps a dish at hand (same rule as her: works come from practice) */
(function(){if(typeof npcMonthly!=="function")return;const m0=npcMonthly;npcMonthly=function(v){const r=m0.apply(this,arguments);try{if(v&&v.alive&&pgHeld(v).length&&!(v.inv||[]).some(pgFood)&&!(typeof haOn==="function"&&haOn())&&roll(BAL.pg.npc.cook))/* AG-ALL C: her deed (jagharm §2) while the loop is on */{invAdd(v,wkMake(v,"mon",BAL.pg.npc.mat,BAL.pg.npc.raw))}}catch(e){}return r}})();
/* ---------- CHÂN TÌNH: a visible cause ---------- */
function gfFor(a,w,r){try{if(r==="emp")return wkEmpMatch(w).length>0;if(r==="th")return ["kinh","tranh","theu"].includes(w.kind);if(r&&typeof r==="object")return wkBestArt(r)===w.a}catch(e){}return false}
function gfBond(a,r){if(r==="emp")return[(a.an||0)|0,BAL.gift.an,"Ân tình"];if(r==="th")return[(a.th||0)|0,BAL.gift.th,"Thái hậu quý ngươi"];return[(rel(r,a)||0)|0,BAL.gift.rel,`${r.name} quý ngươi`]}
function gfSincere(a,w,r){const made=w.by===key(a)||(a===S&&w.bn==="ngươi");const fr=gfFor(a,w,r);const [b,need,lab]=gfBond(a,r);const ask=a.askAt&&a.askAt[r==="emp"||r==="th"?r:(r&&r.id)];const asked=ask!=null&&wk()-ask<BAL.gift.askW;
 const ok=made&&fr&&b>=need&&!asked;const who=r==="emp"?"ngài":r==="th"?"Thái hậu":"nàng";const have=[],miss=[];
 (made?have:miss).push(made?`tự tay làm cho ${who}`:"đồ tự tay làm");
 (fr?have:miss).push(fr?`hợp ý ${who}`:`làm đúng ý ${who}${r==="emp"?": món, hoa, nhạc ngài thích":r==="th"?": kinh, tranh, đồ thêu":(()=>{const k=wkBestArt(r);const A=k&&ARTS.find(x=>x.k===k);return A?`: nàng mê ${A.n}`:""})()}`);
 if(b>=need)have.push(`${lab} ${b} ≥ ${need}`);else miss.push(`${lab} từ ${need}, nay ${b}`);if(asked)miss.push(`đợi ${BAL.gift.askW} tuần sau khi nhờ việc`);
 let tr=0;try{if(r==="emp"&&(has("nhantu")||has("datinh")))tr=1;else if(r&&typeof r==="object"&&traitsOf(r).some(x=>x==="Ân cần"||x==="Khiêm nhường"))tr=1}catch(e){}
 const txt=ok?`Chân tình: đủ — ${have.join(", ")}${tr?`, tính người nhận thêm ${balSg(BAL.gift.sinc.tr)}`:""}`:`Chân tình: chưa đủ — cần ${miss.join(" và ")}`;return{ok,have,miss,tr,txt}}
wkSincere=function(r){return r==="maid"};/* the old hidden trait check: off (the maid keeps j83's fixed bonus); wkEval below adds the visible one */
(function(){const e0=wkEval;wkEval=function(a,w,r){const ev=e0.apply(this,arguments);try{if(!ev||!ev.ok||r==="maid")return ev;const s=gfSincere(a,w,r);
  const C=BAL.gift.sinc;const add=s.ok?(r==="emp"?C.emp:C.oth)+(s.tr?C.tr:0)+(BAL.wk.tinh[w.m||0]||0):0;
  if(add){ev.v=(ev.v||0)+add;if(ev.fx.sung!=null)ev.fx.sung+=Math.ceil(add/2);if(ev.fx.th!=null)ev.fx.th+=add;if(ev.rel!=null)ev.rel+=add;if(ev.fx.hh!=null)ev.fx.hh+=add}
  ev.notes=ev.notes.filter(n=>n!=="chân tình");if(s.ok)ev.notes.push("chân tình");ev.sincere=s}catch(x){console.error("sincere",x)}return ev}})();
/* the gift dialog line: the check per person in the kit Ghi chú row (a trailing "(…)" → Ghi chú) */
(function(){const g0=wkGainTxt;wkGainTxt=function(ev){const t=g0.apply(this,arguments);try{if(ev&&ev.sincere)return `${t}${t?" · ":""}(${ev.sincere.txt})`}catch(e){}return t}})();
/* the requests remembered (a gift right after is not chân tình): favour-asking acts */
(function(){const r0=runAct;runAct=function(a,t,k){try{if(["ally","xinhh","blockf","xin"].includes(k)&&a&&t){a.askAt=a.askAt||{};a.askAt[t.id]=wk()}}catch(e){}return r0.apply(this,arguments)}})();
try{KIT_GLOSS["Chân tình"]=`Quà thành chân tình khi đủ cả bốn: tự tay làm, làm đúng ý người nhận, đã đủ thân (với Hoàng thượng Ân tình từ ${BAL.gift.an}, Thái hậu quý ngươi từ ${BAL.gift.th}, phi tần quý ngươi từ ${BAL.gift.rel}), và không phải ngay sau khi vừa nhờ người ấy việc gì (đợi ${BAL.gift.askW} tuần). Chân tình làm quà nặng hơn: Hoàng thượng Sủng thêm, Thái hậu và phi tần quý thêm. Đồ mua bằng bạc không thành chân tình.`}catch(e){}
/* ---------- ÂN TÌNH ---------- */
try{KIT_GLOSS["Ân tình"]=`Tình nghĩa riêng giữa Hoàng thượng và ngươi. Có được: những đêm thị tẩm, lúc riêng tư bên ngài, dâng đồ Tuyệt phẩm tự tay làm. Dùng để: xin tha tội dễ thành, xin ngài ghé đêm, giữ được long thai, thư từ lãnh cung được ngài đọc. Mỗi tháng tự phai: không đêm nào gần ngài thì giảm ${BAL.anFade.base}, mỗi đêm trong tháng bớt được ${BAL.anFade.night}, ít nhất cũng giảm ${BAL.anFade.min}.`;if(typeof HX==="object")HX.an="Ân tình: "+KIT_GLOSS["Ân tình"].charAt(0).toLowerCase()+KIT_GLOSS["Ân tình"].slice(1)}catch(e){}
/* the Emperor card: Sủng + Ân tình as kit person-card chips (pcard lines "Label: value" + fbar → kitPcFix .kpbars → kitPcGrid kst-chip with its bar) */
(function(){if(typeof pcard!=="function")return;const p0=pcard;pcard=function(o){try{if(S&&o&&o.rank==="Hoàng thượng"&&!(typeof isSrv==="function"&&isSrv())){
  const L=(o.lines||[]).filter(l=>!(typeof l==="string"&&/Ân tình <b>/.test(l)));L.push(`Sủng: <b>${S.sung|0}</b>`,`Ân tình: <b>${S.an|0}</b>${fbar(S.an|0,0,100,true)}`);o=Object.assign({},o,{lines:L})}}catch(e){}return p0.call(this,o)}})();
window.pgOdds=pgOdds;window.pgGive=pgGive;window.gfSincere=gfSincere;
