/* ===== jcard: THE CARD DECK, phase 1 (N15; owner OD 27/11 ~02:10Z → ~02:47Z, plan dev/handover/reports/phucduyen-plan.md) =====
   Every card is EARNED and kept in her own Kho bài (unlimited). She carries ≤ BAL.cd.carry; every BAL.cd.season months the carried cards
   are shuffled and BAL.cd.draw are drawn into her hand (equal chance each). A drawn card works ONCE that season, on the acts it names:
   CÔNG / THỜI CƠ raise HER odds on the act by its grade in bậc; THỦ / ÂN TÌNH lower the odds of an act done TO HER; HỘ MỆNH changes the
   road of a real crisis (poison never drunk; a death sentence becomes the mercy road). Season end: unused + used «Thường trực» cards go back
   to the Kho bài; a used «Một lần» card is gone (Sổ ghi says why). A card never replaces, locks or adds an act (owner ~02:40Z).
   ONE CORE (law 1): every function takes the holder; NPC consorts own the same deck (v.cd), draw at the same tick and play the same way.
   ONE NUMBER SOURCE (law 4): BAL.cd. Odds stay words (law 7): the bonus goes through odA → oddsCl, shown == rolled (j9 actOdds).
   The screen says «Bài», never «Phúc duyên» (the cross-life currency, j52): plan §0 name clash, waiting for MAIN's ruling.
   Phase 2 (NOT here): trade, found on the road, 40 road signature cards, rare card-acts (N16 list). ===== */
BAL.cd=Object.assign({
 carry:10,draw:3,season:3/* months */,perAct:1,
 band:{pham:1,luong:2,thuong:3}/* bậc per grade; one bậc = one odds band (BAL.odds.cut step) */,
 pts:{pham:1,luong:2,thuong:3,tuyet:4}/* grade points: every starter deck has the same total (owner ~02:20Z equal value) */,
 starterPts:6,
 earn:{bestow:20/* chance a ban thưởng also brings a card */},
 earnW:{pham:60,luong:28,thuong:10,tuyet:2}/* grade weights of an earned card: the higher, the rarer (~02:15Z) */,
 real:{th:40/* Thái hậu cards: her S.th at least this */},
 npc:{malice:50/* an NPC with this malice or more is shaped to attack (2 Công), else to defend */},
 road:["frame","accuse","rumor","expose"]/* an NPC road chapter against a holder is a scheme: a THỦ / ÂN TÌNH card that guards one of these acts guards the chapter */
},BAL.cd||{});
const CD_FAM={cong:"Công",thu:"Thủ",thoi:"Thời cơ",hm:"Hộ mệnh",an:"Ân tình"};
const CD_GR={pham:"Phàm",luong:"Lương",thuong:"Thượng",tuyet:"Tuyệt"};
/* the catalogue: fam · grade · nature (once = Một lần, keep = Thường trực) · acts (ACT keys) · giver (who gives the strength; law 6b) */
const CDC={
 c_gie:{n:"Lời gièm đúng lúc",fam:"cong",g:"pham",once:1,acts:["accuse","vp","xx","rumor"],by:"một người phe ngươi gần thánh giá"},
 c_hai:{n:"Kẻ hầu hai lòng",fam:"cong",g:"pham",acts:["trip","pushp","tat","phatquy","tyrob","tyrobl"],by:"một tiểu thái giám bên nàng ta"},
 c_tai:{n:"Tai mắt trong cung nàng",fam:"cong",g:"luong",acts:["spy","spyk","frame","plant","giahoa","laydo","laydol"],by:"cung nữ ngươi cài vào"},
 c_mon:{n:"Môn sinh trong triều",fam:"cong",g:"luong",acts:["tocao","expose","trinhth","trinhhh","xinhh","lygian"],by:"học trò của phụ thân"},
 c_thuoc:{n:"Mối quen ở Ngự thiện phòng",fam:"cong",g:"thuong",once:1,acts:["poison","slowpoison","musk","rash","kpoison"],by:"một người bếp Ngự thiện phòng"},
 o_bac:{n:"Bạc lót đường",fam:"thoi",g:"pham",once:1,acts:["bribe","bribel","catswap","uyhiep"],by:"của hồi môn"},
 o_ksp:{n:"Quen lối Kính sự phòng",fam:"thoi",g:"luong",acts:["steal","road","block","blockf"],by:"người quen ở Kính sự phòng"},
 t_ngan:{n:"Cung nữ canh cửa",fam:"thu",g:"pham",guard:["spy","spyk","plant","giahoa","laydo","laydol","petsteal","thaopet"],by:"cung nữ trong cung ngươi"},
 t_tay:{n:"Thân binh của phụ thân",fam:"thu",g:"pham",guard:["trip","pushp","tat","phatquy","tyrob","tyrobl","thathu","huydung","batnat"],by:"người nhà phụ thân"},
 t_tho:{n:"Thái hậu đang thương",fam:"thu",g:"luong",th:1,guard:["frame","accuse","vp","xx","tocao","expose","rumor","xinhh","lygian"],by:"Thái hậu"},
 t_con:{n:"Vú nuôi tận tâm",fam:"thu",g:"luong",guard:["kpoison","pond","kframe","musk","takeaway","ksab"],by:"vú nuôi của con"},
 t_bac:{n:"Bát bạc thử độc",fam:"thu",g:"thuong",guard:["poison","slowpoison","rash","musk"],by:"cung nữ nếm thức ăn"},
 h_chen:{n:"Có người đổi chén",fam:"hm",g:"tuyet",once:1,hm:"poison",by:"một người hầu tận trung"},
 h_kim:{n:"Miễn tử kim bài",fam:"hm",g:"tuyet",once:1,hm:"death",by:"Hoàng thượng"},
 an:{n:"Ân tình",fam:"an",g:"thuong",once:1,guard:["frame","accuse","vp","xx","plant","giahoa","tocao","expose"],by:""}
};
/* STARTER decks by birth (6 grade points each; shape = real strengths / weaknesses, owner ~02:20Z) */
const CD_START={
 tt:["c_mon","c_gie","o_bac","t_ngan","c_hai"],
 dtq:["t_bac","t_tay","c_hai","t_ngan"],
 muoi:["o_bac","o_bac","o_ksp","t_ngan","c_gie"],
 cn:["o_ksp","c_tai","t_ngan","t_tay"],
 nc:["t_bac","t_tay","c_gie","t_ngan"],
 td:["c_tai","c_thuoc","t_ngan"],
 ch:["t_tho","t_con","c_mon"],
 thd:["t_tho","c_gie","t_ngan","o_bac","t_tay"],
 _:["t_ngan","c_gie","o_bac","t_tay","c_hai","t_ngan"]
};
const CD_NPC={cong:["c_tai","c_hai","t_ngan","t_tay","c_gie"],thu:["t_tho","t_ngan","t_tay","c_hai","t_ngan"]};
function cdStep(){const c=BAL.odds.cut;return c[1]-c[0]}
function cdPtsOf(L){return L.reduce((s,id)=>s+BAL.cd.pts[CDC[id].g],0)}
function cdTok(p,id,src){const d=p.cd;d.seq=(d.seq||0)+1;const t={u:d.seq,id,at:"kho",c:0,src:src||{n:CDC[id].by}};if(d.kho.filter(x=>x.c).length<BAL.cd.carry)t.c=1;d.kho.push(t);return t}
/* the deck of a holder (her, or an NPC consort); made the first time it is read: old saves load and get their starter then (save-safe) */
function cdOf(p){if(!p||typeof p!=="object")return null;if(p===S&&isSrvRoad())return null;if(p!==S&&!(Array.isArray(rivals)&&rivals.includes(p)))return null;
 if(p.cd&&Array.isArray(p.cd.kho))return p.cd;
 p.cd={kho:[],seq:0,turn:S?S.turn:0};let L;
 if(p===S){const k=S.origin&&S.origin.k;L=CD_START[k]||CD_START._}else L=(p.malice||0)>=BAL.cd.npc.malice?CD_NPC.cong:CD_NPC.thu;
 for(const id of L)cdTok(p,id,{n:"thân phận",birth:1});cdDraw(p,true);return p.cd}
function cdName(t){return t.id==="an"?`Ân tình của ${t.src.n}`:CDC[t.id].n}
function cdHand(p){const d=cdOf(p);return d?d.kho.filter(t=>t.at==="hand"):[]}
/* the giver can really help now (law 6b); an Ân tình card fades when the favour is no longer owed */
function cdReal(p,t){const C=CDC[t.id];if(C.th&&p===S&&!((S.th||0)>=BAL.cd.real.th))return false;
 if(t.id==="an")return p===S&&cdAnOwed(t.src.k)>0;return true}
function cdAnOwed(k){try{return (S.q72&&S.q72.d&&S.q72.d[k])||0}catch(e){return 0}}
function cdAnWho(k){try{const e=q72Debtors().find(x=>x[2]===k);return e?e[0]:null}catch(e){return null}}
/* the ONE card a holder plays on act k: mine = her own act (acts), else defending (guard); the strongest grade wins, one card per side */
function cdPick(p,k,def){let best=null;for(const t of cdHand(p)){const C=CDC[t.id];const L=def?C.guard:C.acts;if(!L||!L.includes(k)||!cdReal(p,t))continue;if(!best||BAL.cd.band[C.g]>BAL.cd.band[CDC[best.id].g])best=t}return best}
let CDRUN=null;/* the act being rolled now (runAct): the cards that changed its odds are spent after it */
function cdBonus(a){try{if(!ACTX||ACTX.a!==a||!ACTX.k)return 0;const k=ACTX.k,t=ACTX.t;let b=0;
  const m=cdPick(a,k,false);if(m){b+=BAL.cd.band[CDC[m.id].g]*cdStep();if(CDRUN&&CDRUN.a===a&&CDRUN.k===k)CDRUN.use.add(m)}
  if(t&&t!==a){const g=cdPick(t,k,true);if(g){b-=BAL.cd.band[CDC[g.id].g]*cdStep();if(CDRUN&&CDRUN.a===a&&CDRUN.k===k){CDRUN.use.add(g);CDRUN.own.set(g,t)}}}
  return b}catch(e){console.error(e);return 0}}
/* a card is spent: «Thường trực» waits for the season end, «Một lần» is gone (Sổ ghi says why, law 6c) */
function cdSpend(p,t,why){const d=cdOf(p);if(!d)return;if(CDC[t.id].once){d.kho.splice(d.kho.indexOf(t),1);if(t.id==="an")try{const w=cdAnWho(t.src.k);if(w)q72DebtAdd(w,-1)}catch(e){}
  if(p===S)log(`Lá bài «${cdName(t)}» đã dùng${t.id==="an"?": ân tình đã trả":t.id==="h_kim"?": kim bài đã nộp lại":""}${why?" ("+why+")":""}.`)}else t.at="used"}
/* season: hand back to the Kho bài, then shuffle the carried cards and draw (equal chance; the game RNG) */
function cdDraw(p,quiet){const d=p.cd;for(const t of d.kho)if(t.at!=="kho")t.at="kho";
 const C=d.kho.filter(t=>t.c);for(let i=C.length-1;i>0;i--){const j=R(i+1);[C[i],C[j]]=[C[j],C[i]]}
 const H=C.slice(0,BAL.cd.draw);for(const t of H)t.at="hand";d.turn=S?S.turn:0;
 if(p===S&&!quiet){log(`Rút bài đầu mùa: ${H.map(cdName).join(", ")||"không có lá nào"}.`);if(!window.__dawnOn)Q.push({t:"Rút bài đầu mùa",h:cdHTML(H,true)})}return H}
function cdSeason(){if(!S||S.dead||!(S.turn%BAL.cd.season===0))return;cdAnSync();if(cdOf(S))cdDraw(S,false);try{for(const v of liveRivals(true))if(cdOf(v))cdDraw(v,true)}catch(e){console.error(e)}}
/* an earned card (law 6c: who gave it, why) */
function cdEarn(p,src){if(!cdOf(p))return null;const W=BAL.cd.earnW;let r=R(W.pham+W.luong+W.thuong+W.tuyet),g="pham";for(const x of ["pham","luong","thuong","tuyet"]){if(r<W[x]){g=x;break}r-=W[x]}
 const L=Object.keys(CDC).filter(id=>CDC[id].g===g&&id!=="an");if(!L.length)return null;const t=cdTok(p,pick(L),src);
 if(p===S)log(`${src.n} ban cho ngươi một lá bài: «${cdName(t)}» (${CD_FAM[CDC[t.id].fam]} · ${CD_GR[CDC[t.id].g]}).`);return t}
/* Ân tình cards follow the nợ ân ledger (j72): one card per favour owed; a favour gone (repaid elsewhere, the debtor dead) fades the card */
function cdAnSync(){try{if(!S||typeof q72Debtors!=="function"||!cdOf(S))return;const d=S.cd,want={};
  for(const [a,n,k] of q72Debtors())want[k]={n,nm:a.n||a.name||(a.o&&a.o.name)||"người ấy"};
  const have={};for(const t of d.kho.filter(t=>t.id==="an")){const w=want[t.src.k];have[t.src.k]=(have[t.src.k]||0)+1;if(!w||have[t.src.k]>w.n){d.kho.splice(d.kho.indexOf(t),1);log(`Lá «${cdName(t)}» phai đi: người ấy không còn nợ ngươi ân tình.`)}}
  for(const k in want){const n=want[k].n-(have[k]||0);for(let i=0;i<n;i++){cdTok(S,"an",{n:want[k].nm,k});log(`${want[k].nm} nợ ngươi một ân tình: thêm lá «Ân tình của ${want[k].nm}».`)}}}catch(e){console.error(e)}}
/* the card rows (kit chips; the card face itself is a KIT REQUEST) */
function cdLine(t,p){const C=CDC[t.id];const b=C.hm?(C.hm==="poison"?"bị hạ độc: chén độc bị đổi, không uống phải":"bị xử tội chết: được tha chết (giáng một bậc, cấm túc)"):`${C.acts?"việc ngươi làm":"kẻ nhắm vào ngươi"}: ${(C.acts||C.guard).map(k=>ACT[k]?ACT[k].n:"").filter(Boolean).slice(0,4).join(", ")} ${C.acts?"dễ":"khó"} thành hơn ${BAL.cd.band[C.g]} bậc`;
 const at=t.at==="hand"?"trên tay":t.at==="used"?"đã dùng mùa này":t.c?"mang theo":"trong kho";const off=p&&t.at==="hand"&&!cdReal(p,t);
 return `<p>${kitChips([[CD_FAM[C.fam],"",""],[CD_GR[C.g],"",""],[C.once?"Một lần":"Thường trực","",""],[at,"",t.at==="hand"?"ok":""]])} <b>${cdName(t)}</b><br><small>${C.hm?"Hộ mệnh: khi ":"Giúp "}${b}. Từ: ${t.src.n}.${off?" <span class=\"r\">Người giúp nay không đỡ được (Thái hậu chưa đủ thương).</span>":""}</small></p>`}
function cdHTML(L,draw){return (draw?`<p class="past">Mỗi ${BAL.cd.season} tháng xáo bài mang theo, rút ${BAL.cd.draw} lá. Mỗi lá dùng được một lần trong mùa, tự dùng khi đúng việc.</p>`:"")+(L.length?L.map(t=>cdLine(t,S)).join(""):"<p>Chưa có lá nào.</p>")}
function cdChip(c){try{if(!S||S.dead||isSrvRoad())return"";const d=cdOf(S);return d?c("bai","Bài",cdHand(S).length+" trên tay",""):""}catch(e){return""}}
function isSrvRoad(){return typeof isSrv==="function"&&isSrv()}
/* Kho bài: every card she owns; «Mang theo» / «Cất vào kho» set the carried deck, used from the NEXT season draw (owner ~02:25Z) */
function cdOpen(){if(!S||S.dead)return;cdAnSync();const d=cdOf(S);if(!d)return;const L=[...d.kho].sort((x,y)=>(x.at==="hand"?0:1)-(y.at==="hand"?0:1)||y.c-x.c);
 const nC=d.kho.filter(t=>t.c).length,next=BAL.cd.season-(S.turn%BAL.cd.season);
 const opts=L.map(t=>t.c?{n:`Cất vào kho: ${cdName(t)}`,fx:{},x:"thôi mang theo từ mùa sau",go:()=>{t.c=0;setTimeout(cdOpen,0)}}:{n:`Mang theo: ${cdName(t)}`,fx:{},off:nC>=BAL.cd.carry,x:nC>=BAL.cd.carry?`đã mang đủ ${BAL.cd.carry} lá`:"được xáo vào từ mùa sau",go:()=>{t.c=1;setTimeout(cdOpen,0)}});
 opts.push({n:"Đóng kho bài",fx:{},nav:1});
 Q.unshift({t:"Kho bài",h:`<p class="past">Mang theo ${nC}/${BAL.cd.carry} lá · trên tay ${cdHand(S).length} lá · ${next} tháng nữa rút bài mùa mới.</p>`+cdHTML(L,false),opts});showModal()}
/* ---- hooks ---- */
/* ACTX knows its act (k), so the odds line can find the card */
(function(){const o=actCtx;actCtx=function(a,t,k,sv,x){const c=o(a,t,k,sv,x);c.k=k;return c}})();
/* the card's bậc join every act's odds in the ONE odds path (odA: shown == rolled), capped by oddsCl */
(function(){const o=odA;odA=function(a,b){return o(a,b+cdBonus(a))}})();
/* the roll spends the cards that changed it; the result names them (law 3 ③) */
(function(){const o=runAct;runAct=function(a,t,k,extra){const R0=CDRUN;CDRUN={a,t,k,use:new Set(),own:new Map()};let r="";try{r=o(a,t,k,extra)}finally{const U=CDRUN;CDRUN=R0;
  for(const c of U.use){const who=U.own.get(c)||a;const nm=cdName(c),def=who!==a;cdSpend(who,c,"");
   if(r&&(who===S||a===S||t===S))r+=`<span class="kwside">Lá «${nm}» của ${NM(who)}: ${def?`việc ${ACT[k].n.toLowerCase()} khó thành hơn ${BAL.cd.band[CDC[c.id].g]} bậc`:`dễ thành hơn ${BAL.cd.band[CDC[c.id].g]} bậc`}.</span> `}}
  return r}})();
/* HỘ MỆNH «Có người đổi chén»: a poison that would hit the holder is never drunk; the act goes down its own exposed road */
let CDHM=null;
(function(){const o=aRoll;aRoll=function(z,a){const r=o(z,a);if(r&&CDHM&&!CDHM.hit&&(a===undefined||a===CDHM.a)){CDHM.hit=1;return false}return r}})();
for(const k of ["poison","slowpoison"])if(ACT[k]){const f=ACT[k].f;ACT[k].f=function(a,t,x){const c=t&&t!==a?cdHand(t).find(z=>CDC[z.id].hm==="poison"):null;if(!c)return f(a,t,x);
  const H0=CDHM;CDHM={a,hit:0};let r="";try{r=f(a,t,x)}finally{const hit=CDHM.hit;CDHM=H0;if(hit){cdSpend(t,c,"chén độc bị đổi");r=`<span class="g">Lá «${CDC[c.id].n}» của ${NM(t)}: có người đổi chén, độc không vào miệng.</span> `+r}}return r}}
/* HỘ MỆNH «Miễn tử kim bài»: a death sentence becomes the mercy road (the same BAL.eff.j8 numbers as the first-time mercy, j8 deathSentence) */
(function(){const o=deathSentence;deathSentence=function(p,why,tier){let P=p,W=why;if(typeof p==="string"){W=p;P=S}
  const c=P&&P.alive!==false?cdHand(P).find(z=>CDC[z.id].hm==="death"):null;if(!c)return o.apply(this,arguments);
  const E=BAL.eff.j8;ap(P,{danh:E.danhDeathSentence,sung:E.sungDeathSentence});const r0=rkOf(P);if(r0>0&&!punTwice(P)){seatPut(P,punDown(P));punMark(P,r0)}P.confined=Math.max(P.confined||0,E.mercyConfine);
  cdSpend(P,c,"tha tội chết");log(`<span class="r">${P===S?"Ngươi":P.name}: ${String(W).replace(/^Bị /,"suýt bị ")}.</span> <span class="g">Dâng lá «${CDC[c.id].n}», được tha chết:</span> giáng một bậc, cấm túc ${E.mercyConfine} tháng, Danh ${balSg(E.danhDeathSentence)}, ${sgOf(P,E.sungDeathSentence)}.`);
  if(P===S)try{punNote({kind:rkOf(S)<r0?"giang":"camtuc",why:W,from:r0,to:S.rank,m:E.mercyConfine})}catch(e){}}})();
/* NPC ROADS (jnroad nrPlay): LIVE's NPC pressure on her runs as road chapters, not ACT keys. A chapter against a holder (her, or an NPC: law 1)
   is a scheme: the holder's strongest real THỦ / ÂN TÌNH card that guards one of BAL.cd.road lowers the chapter's odds by its bậc (the same odA
   path), is spent, and the chapter line names it */
let CDNR=null;
(function(){const o=odA;odA=function(a,b){if(CDNR&&CDNR.a===a&&!CDNR.on){CDNR.on=1;return o(a,b+CDNR.b)}return o(a,b)}})();
function cdRoadCard(p){let best=null;for(const t of cdHand(p)){const C=CDC[t.id];if(!C.guard||!C.guard.some(k=>BAL.cd.road.includes(k))||!cdReal(p,t))continue;if(!best||BAL.cd.band[C.g]>BAL.cd.band[CDC[best.id].g])best=t}return best}
if(typeof nrPlay==="function")(function(){const o=nrPlay;nrPlay=function(v){let riv=null,c=null;try{riv=typeof nrRival==="function"?nrRival(v):null;c=riv&&riv!==v&&cdOf(riv)?cdRoadCard(riv):null}catch(e){c=null}
  if(!c)return o.apply(this,arguments);const N0=CDNR;CDNR={a:v,b:-BAL.cd.band[CDC[c.id].g]*cdStep(),on:0};let r;try{r=o.apply(this,arguments)}finally{const on=CDNR.on;CDNR=N0;
   if(on&&r){cdSpend(riv,c,"đỡ một hồi mưu");const ln=` Lá «${cdName(c)}» của ${riv===S?"ngươi":riv.name}: mưu của ${v.name} khó thành hơn ${BAL.cd.band[CDC[c.id].g]} bậc.`;if(typeof r==="object")r.me=(r.me||"")+ln}}return r}})();
/* FIND-ABILITY (LIVE stage layout): the hud2 chips show only through the stage's Ân sủng column (jk3 k3AsRows) and the grouped status
   (j79 KH_GRP); the «Bài» chip joins both as one more existing kit row (k3r row in jk3 k3AsRows / hc), so one tap on «Bài trên tay» opens the Kho bài
   (k3Explain clicks the hud2 chip → cdOpen). No new kit part. */
try{const g=KH_GRP.find(x=>x[0]==="Thời gian");if(g&&!g[1].includes("bai"))g[1].push("bai")}catch(e){}
/* KIT_REQUESTS L173 (1) «icon slot in the stage LEFT column»: the rail kit part (jrail kitStageRail.add, the same row as Lịch tháng / Mục tiêu
   chương) + the ART-READY icon img/ui-khobai.webp (Foreman C, C3-KHOBAI 27/11, LOOK PASS); one tap opens the Kho bài */
try{if(window.kitStageRail)kitStageRail.add({id:"khobai",order:20,icon:"img/ui-khobai.webp",title:"Kho bài",when:()=>{try{return !!(S&&!S.dead&&!isSrvRoad()&&cdOf(S))}catch(e){return false}},onTap:()=>cdOpen()})}catch(e){console.error(e)}
/* ban thưởng may bring a card (her and NPCs) */
(function(){const o=bestow;bestow=function(p,why){const r=o.apply(this,arguments);try{if(p&&(p===S||p.alive)&&roll(BAL.cd.earn.bestow))cdEarn(p,{n:"Hoàng thượng",why})}catch(e){console.error(e)}return r}})();
/* nợ ân → Ân tình cards */
(function(){const o=q72DebtAdd;q72DebtAdd=function(a,n){const r=o(a,n);if(!CDRUN)cdAnSync();return r}})();
/* the season tick */
(function(){const o=monthTick;monthTick=function(){const r=o.apply(this,arguments);try{cdSeason()}catch(e){console.error(e)}return r}})();
