/* ===== jcard: THE CARD DECK, phase 1 (N15; owner OD 27/11 ~02:10Z → ~02:47Z, plan dev/handover/reports/phucduyen-plan.md) =====
   Every card is EARNED and kept in her own Kho bài (unlimited). She carries ≤ BAL.cd.carry; every BAL.cd.season months the carried cards
   are shuffled and BAL.cd.draw are drawn into her hand (equal chance each). A drawn card works ONCE that season, on the acts it names:
   CÔNG / THỜI CƠ raise the holder's odds on the act by its grade in bậc; THỦ / ÂN TÌNH lower the odds of an act done TO the holder;
   HỘ MỆNH (Tuyệt) is ONE extra option inside a real crisis (poisoned, sentenced to death) with its own odds word — never a sure win.
   Season end: unused + used «Thường trực» cards go back to the Kho bài; a used «Một lần» card is gone (Sổ ghi says why).
   A card never replaces, locks or adds an act (owner ~02:40Z).
   ONE CORE (law 1): every function takes the holder; NPC consorts own the deck of their own identity (v.cd), draw at the same tick, play the same way.
   ONE NUMBER SOURCE (law 4): BAL.cd (jbalcd.js). Odds stay words (law 7): the bonus goes through odA → oddsCl, shown == rolled (j9 actOdds).
   ONE SPEND SCOPE (law 11, RV-E2-8 item 2): every ACT[k].f is wrapped (cdScope), so a card that changed the odds of an act's own roll is spent
   whatever path ran the act (runAct, jaccw her accusation, j83 món độc, a direct ACT call); the two roads that roll an act outside ACT[k].f
   (j8 plantHereGo, jpoison pgGive) open the same scope. Display reads (actOdds, pgOdds on a card) see the card but never spend it.
   The screen says «Bài», never «Phúc duyên» (the cross-life currency, j52): plan §0 name clash, waiting for MAIN's ruling.
   Phase 2 (NOT here): trade, found on the road, 40 road signature cards, rare card-acts (N16 list). ===== */
/* a card frame names no object: jitev's noun finder (ievOf) reads «kim bài» as the item Lệnh bài (RV-E2-8 8c) — m.item with no key = no item tile */
const CD_NOIT={};
const CD_FAM={cong:"Công",thu:"Thủ",thoi:"Thời cơ",hm:"Hộ mệnh",an:"Ân tình"};
const CD_GR={pham:"Phàm",luong:"Lương",thuong:"Thượng",tuyet:"Tuyệt"};
/* the catalogue: fam · grade · nature (once = Một lần, keep = Thường trực) · acts (ACT keys) · giver (who gives the strength; law 6b)
   gate:"th" = the giver is Thái hậu: works only while the holder's own Thái hậu favour reaches BAL.cd.real.th (her and NPCs alike) */
Object.assign(BAL.tbl,{CDC:{
 c_gie:{n:"Lời gièm đúng lúc",fam:"cong",g:"pham",once:1,acts:["accuse","vp","xx","rumor"],by:"một người phe ngươi gần thánh giá"},
 c_hai:{n:"Kẻ hầu hai lòng",fam:"cong",g:"pham",acts:["trip","pushp","tat","phatquy","tyrob","tyrobl"],by:"một tiểu thái giám bên nàng ta"},
 c_tai:{n:"Tai mắt trong cung nàng",fam:"cong",g:"luong",acts:["spy","spyk","frame","plant","giahoa","laydo","laydol"],by:"cung nữ ngươi cài vào"},
 c_mon:{n:"Môn sinh trong triều",fam:"cong",g:"luong",acts:["tocao","expose","trinhth","trinhhh","xinhh","lygian"],by:"học trò của phụ thân"},
 c_thuoc:{n:"Mối quen ở Ngự thiện phòng",fam:"cong",g:"thuong",once:1,acts:["poison","slowpoison","pgift","musk","rash","kpoison"],by:"một người bếp Ngự thiện phòng"},
 o_bac:{n:"Bạc lót đường",fam:"thoi",g:"pham",once:1,acts:["bribe","bribel","catswap","uyhiep"],by:"của hồi môn"},
 o_ksp:{n:"Quen lối Kính sự phòng",fam:"thoi",g:"luong",acts:["steal","road","block","blockf"],by:"người quen ở Kính sự phòng"},
 t_ngan:{n:"Cung nữ canh cửa",fam:"thu",g:"pham",guard:["spy","spyk","plant","giahoa","laydo","laydol","petsteal","thaopet"],by:"cung nữ trong cung ngươi"},
 t_tay:{n:"Thân binh của phụ thân",fam:"thu",g:"pham",guard:["trip","pushp","tat","phatquy","tyrob","tyrobl","thathu","huydung","batnat"],by:"người nhà phụ thân"},
 t_tho:{n:"Thái hậu đang thương",fam:"thu",g:"luong",gate:"th",guard:["frame","accuse","vp","xx","tocao","expose","rumor","xinhh","lygian"],by:"Thái hậu"},
 t_con:{n:"Vú nuôi tận tâm",fam:"thu",g:"luong",guard:["kpoison","pond","kframe","musk","takeaway","ksab"],by:"vú nuôi của con"},
 t_bac:{n:"Bát bạc thử độc",fam:"thu",g:"thuong",guard:["poison","slowpoison","pgift","rash","musk"],by:"cung nữ nếm thức ăn"},
 h_chen:{n:"Có người đổi chén",fam:"hm",g:"tuyet",once:1,hm:"poison",by:"một người hầu tận trung"},
 h_kim:{n:"Miễn tử kim bài",fam:"hm",g:"tuyet",once:1,hm:"death",by:"Hoàng thượng"},
 an:{n:"Ân tình",fam:"an",g:"thuong",once:1,guard:["frame","accuse","vp","xx","plant","giahoa","tocao","expose"],by:""}
}});const CDC=BAL.tbl.CDC;
/* STARTER decks by birth (6 grade points each; shape = real strengths / weaknesses, owner ~02:20Z); NPCs pick theirs by identity (BAL.cd.npcDeck) */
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
function cdStep(){const c=BAL.odds.cut;return c[1]-c[0]}
function cdPtsOf(L){return L.reduce((s,id)=>s+BAL.cd.pts[CDC[id].g],0)}
function cdTok(p,id,src){cdMemoOff();const d=p.cd;d.seq=(d.seq||0)+1;const t={u:d.seq,id,at:"kho",c:0,src:src||{n:CDC[id].by}};if(d.kho.filter(x=>x.c).length<BAL.cd.carry)t.c=1;d.kho.push(t);return t}
function isSrvRoad(){return typeof isSrv==="function"&&isSrv()}
/* the identity deck of an NPC consort (OD ~02:20Z (4)): her family (v.clan) → CD_START key; a hòa thân princess (a land, not a court family) → nc */
function cdNpcKey(v){const c=v&&v.clan;if(!c)return"_";const M=BAL.cd.npcDeck;if(M[c])return M[c];return typeof CLANS!=="undefined"&&CLANS.includes(c)?"_":BAL.cd.npcLand}
/* the deck of a holder (her, or an NPC consort); made the first time it is read: old saves load and get their starter then (save-safe).
   PERF (RV-E2-8 item 11): an existing deck returns at once (no roster scan) */
function cdOf(p){if(!p||typeof p!=="object")return null;
 if(p.cd&&Array.isArray(p.cd.kho))return p===S&&isSrvRoad()?null:p.cd;
 if(p===S){if(isSrvRoad())return null}else if(!(Array.isArray(rivals)&&rivals.includes(p)))return null;
 p.cd={kho:[],seq:0,turn:S?S.turn:0};const L=p===S?(CD_START[S.origin&&S.origin.k]||CD_START._):(CD_START[cdNpcKey(p)]||CD_START._);
 for(const id of L)cdTok(p,id,{n:"thân phận",birth:1});cdDraw(p,true);return p.cd}
function cdName(t){return t.id==="an"?`Ân tình của ${t.src.n}`:CDC[t.id].n}
/* PERF (RV-E2-39 item 1): ONE render pass (renderHUD / renderStage / renderPanel) reads the same hands many times (Phi tần: every NPC × act
   odds read folds both sides' hands → ~240 cdOf/cdHand/cdPick calls). CDM memoises the hand and the picked card per holder for that pass only;
   it exists only while a render part runs (nothing is rolled there) and is cleared on ANY deck change (cdTok / cdSpend / cdDraw / Ân tình fade),
   so the face and the roll still read the ONE engine (shown == applied: the roll never reads the memo). */
let CDM=null;
function cdMemoOff(){if(CDM)CDM.clear()}
function cdMemo(p){let m=CDM.get(p);if(!m){m={h:null,pk:new Map()};CDM.set(p,m)}return m}
function cdHand0(p){const d=cdOf(p);return d?d.kho.filter(t=>t.at==="hand"):[]}
function cdHand(p){if(!CDM||!p||typeof p!=="object")return cdHand0(p);const m=cdMemo(p);if(!m.h)m.h=cdHand0(p);return m.h}
/* Ân tình (OD ~02:35Z law 6b): the debtor still owes AND has not turned enemy (the one «kẻ thù» test of the game: hostility ≥ her own netTh "host", jcycle foes) */
function cdAnOwed(k){try{return (S.q72&&S.q72.d&&S.q72.d[k])||0}catch(e){return 0}}
function cdAnWho(k){try{const e=q72Debtors().find(x=>x[2]===k);return e?e[0]:null}catch(e){return null}}
function cdFoe(a){try{a=a&&a.o&&a.k?a.o:a;return !!a&&a!==S&&typeof hostility==="function"&&typeof netTh==="function"&&Array.isArray(rivals)&&rivals.includes(a)&&hostility(a,S)>=netTh(a,"host")}catch(e){return false}}
/* the giver can really help now (law 6b), for her and NPCs alike (law 1) */
function cdReal(p,t){const C=CDC[t.id];if(C.gate==="th"&&!(((p===S?S.th:p.th)||0)>=BAL.cd.real.th))return false;
 if(t.id==="an"){if(p!==S||!(cdAnOwed(t.src.k)>0))return false;return !cdFoe(cdAnWho(t.src.k))}return true}
/* the ONE card a holder plays on act k: mine = her own act (acts), else defending (guard); the strongest grade wins, one card per side */
function cdPick(p,k,def){if(CDM&&p&&typeof p==="object"){const m=cdMemo(p),key=k+(def?"|g":"|a");if(m.pk.has(key))return m.pk.get(key);const r=cdPick0(p,k,def);m.pk.set(key,r);return r}return cdPick0(p,k,def)}
function cdPick0(p,k,def){let best=null;for(const t of cdHand(p)){const C=CDC[t.id];const L=def?C.guard:C.acts;if(!L||!L.includes(k)||!cdReal(p,t))continue;if(!best||BAL.cd.band[C.g]>BAL.cd.band[CDC[best.id].g])best=t}return best}
function cdHmCard(p,kind){return cdHand(p).find(z=>CDC[z.id].hm===kind&&cdReal(p,z))||null}
function cdHmOdds(kind){return oddsCl(BAL.cd.hm.save[kind])}
/* ---- the card context of an odds read: ACTX (actCtx knows its act k) or the spend scope CDF opened around an act's own roll ---- */
let CDF=null;
function cdCtx(a){if(CDF&&CDF.pin&&CDF.a===a)return CDF;if(ACTX&&ACTX.a===a&&ACTX.k)return{k:ACTX.k,t:ACTX.t};if(CDF&&CDF.a===a)return CDF;return null}
function cdNote(a,k,c,own){if(CDF&&CDF.use&&CDF.a===a&&CDF.k===k){CDF.use.add(c);if(own)CDF.own.set(c,own)}}
/* the additive bậc (CÔNG / THỜI CƠ of the doer, THỦ / ÂN TÌNH of the target) */
function cdBonus(a,X){try{X=X||cdCtx(a);if(!X||!X.k)return 0;const k=X.k,t=X.t;let b=0;
  const m=cdPick(a,k,false);if(m){b+=BAL.cd.band[CDC[m.id].g]*cdStep();cdNote(a,k,m)}
  if(t&&t!==a){const g=cdPick(t,k,true);if(g){b-=BAL.cd.band[CDC[g.id].g]*cdStep();cdNote(a,k,g,t)}}
  return b}catch(e){console.error(e);return 0}}
/* HỘ MỆNH «Có người đổi chén» held by an NPC target: she uses it at once (best for her, law 1), so the poisoner's odds are the odds the cup
   is NOT swapped: × (100 − save) / 100 on the same odA path — the poisoner's face shows exactly what the roll uses (shown == rolled). A target
   who is the player decides herself in the crisis (cdHmAsk), so her attacker's odds stay whole. */
function cdHmFold(a,X){try{if(!X||!X.t||X.t===a||X.t===S||!BAL.cd.hm.poisonK.includes(X.k))return 0;const c=cdHmCard(X.t,"poison");if(!c)return 0;cdNote(a,X.k,c,X.t);return 1}catch(e){return 0}}
/* a card is spent: «Thường trực» waits for the season end, «Một lần» is gone (Sổ ghi says why, law 6c) */
function cdSpend(p,t,why){cdMemoOff();const d=cdOf(p);if(!d||!d.kho.includes(t))return;if(CDC[t.id].once){d.kho.splice(d.kho.indexOf(t),1);if(t.id==="an")try{const w=cdAnWho(t.src.k);if(w)q72DebtAdd(w,-1)}catch(e){}
  if(p===S)log(`Lá bài «${cdName(t)}» đã dùng${t.id==="an"?": ân tình đã trả":t.id==="h_kim"?": kim bài đã nộp lại":""}${why?" ("+why+")":""}.`)}else t.at="used"}
/* the ONE spend scope: fn runs the act; the cards its roll read are spent after it and named in the result (law 3 ③).
   A scope for the same doer + act already open (runAct → f → pgGive) is reused. out(line) = how a line reaches her when fn returns no text */
function cdScope(a,t,k,fn,out){if(CDF&&CDF.a===a&&CDF.k===k)return fn();const F0=CDF;CDF={a,t,k,use:new Set(),own:new Map()};let r;
 try{r=fn()}finally{const U=CDF;CDF=F0;try{r=cdSettle(U,r,out)}catch(e){console.error(e)}}return r}
function cdSettle(U,r,out){let L="";for(const c of U.use){const who=U.own.get(c)||U.a;const nm=cdName(c),def=who!==U.a;cdSpend(who,c,"");
  if(who===S||U.a===S||U.t===S){const A2=ACT[U.k];const what=A2?A2.n.toLowerCase():"mưu";
   L+=`<span class="kwside">Lá «${nm}» của ${NM(who)}: ${CDC[c.id].hm?`có người đổi chén, việc ${what} khó thành hẳn`:def?`việc ${what} khó thành hơn ${BAL.cd.band[CDC[c.id].g]} bậc`:`dễ thành hơn ${BAL.cd.band[CDC[c.id].g]} bậc`}.</span> `}}
 if(!L)return r;if(typeof r==="string"&&r)return r+L;if(out)out(L);else if(U.a===S||U.t===S)log(L);return r}
/* season: hand back to the Kho bài, then shuffle the carried cards and draw (equal chance; the game RNG) */
function cdDraw(p,quiet){cdMemoOff();const d=p.cd;for(const t of d.kho)if(t.at!=="kho")t.at="kho";
 const C=d.kho.filter(t=>t.c);for(let i=C.length-1;i>0;i--){const j=R(i+1);[C[i],C[j]]=[C[j],C[i]]}
 const H=C.slice(0,BAL.cd.draw);for(const t of H)t.at="hand";d.turn=S?S.turn:0;
 if(p===S&&!quiet){log(`Rút bài đầu mùa: ${H.map(cdName).join(", ")||"không có lá nào"}.`);if(!window.__dawnOn)Q.push({t:"Rút bài đầu mùa",item:CD_NOIT,h:cdHTML(H,true)})}return H}
function cdSeason(){if(!S||S.dead||!(S.turn%BAL.cd.season===0))return;cdAnSync();if(cdOf(S))cdDraw(S,false);try{for(const v of liveRivals(true))if(cdOf(v))cdDraw(v,true)}catch(e){console.error(e)}}
/* an earned card (law 6c: who gave it, why) */
function cdEarn(p,src){if(!cdOf(p))return null;const W=BAL.cd.earnW;let r=R(W.pham+W.luong+W.thuong+W.tuyet),g="pham";for(const x of ["pham","luong","thuong","tuyet"]){if(r<W[x]){g=x;break}r-=W[x]}
 const L=Object.keys(CDC).filter(id=>CDC[id].g===g&&id!=="an");if(!L.length)return null;const t=cdTok(p,pick(L),src);
 if(p===S)log(`${src.n} ban cho ngươi một lá bài: «${cdName(t)}» (${CD_FAM[CDC[t.id].fam]} · ${CD_GR[CDC[t.id].g]}).`);return t}
/* Ân tình cards follow the nợ ân ledger (j72): one card per favour owed by a debtor who is not her enemy; a favour gone (repaid elsewhere,
   the debtor dead) or a debtor turned enemy fades the card (OD ~02:35Z), Sổ ghi says why */
function cdAnSync(){try{if(!S||typeof q72Debtors!=="function"||!cdOf(S))return;const d=S.cd,want={};
  for(const [a,n,k] of q72Debtors())want[k]={n,nm:a.n||a.name||(a.o&&a.o.name)||"người ấy",foe:cdFoe(a)};
  const have={};for(const t of d.kho.filter(t=>t.id==="an")){const w=want[t.src.k];have[t.src.k]=(have[t.src.k]||0)+1;
   if(!w||w.foe||have[t.src.k]>w.n){cdMemoOff();d.kho.splice(d.kho.indexOf(t),1);log(`Lá «${cdName(t)}» phai đi: ${w&&w.foe?"người ấy đã thành kẻ thù của ngươi":"người ấy không còn nợ ngươi ân tình"}.`)}}
  for(const k in want){if(want[k].foe)continue;const n=want[k].n-(have[k]||0);for(let i=0;i<n;i++){cdTok(S,"an",{n:want[k].nm,k});log(`${want[k].nm} nợ ngươi một ân tình: thêm lá «Ân tình của ${want[k].nm}».`)}}}catch(e){console.error(e)}}
/* ---- the card rows: the kit table kitRows, one fact per line (KIT §7 / §9, checklist A9 / A11); the card face itself = KIT_REQUESTS L173 ---- */
function cdHelps(C){if(C.hm)return C.hm==="poison"?["Khi bị hạ độc: một lựa chọn đổi chén",word(cdHmOdds("poison"))]:["Khi bị xử tội chết: một lựa chọn dâng kim bài xin tha",word(cdHmOdds("death")),"Tha thì giáng một bậc, cấm túc"];
 const L=(C.acts||C.guard).map(k=>ACT[k]?ACT[k].n:"").filter(Boolean).slice(0,4);return [`${C.acts?"Việc ngươi làm":"Kẻ nhắm vào ngươi"}: ${L.join(", ")}`,`${C.acts?"Dễ":"Khó"} thành hơn ${BAL.cd.band[C.g]} bậc`]}
function cdLine(t,p){const C=CDC[t.id];const at=t.at==="hand"?"Trên tay":t.at==="used"?"Đã dùng mùa này":t.c?"Mang theo":"Trong kho";const off=p&&t.at==="hand"&&!cdReal(p,t);
 return kitRows([["Lá bài",`<b class="kname">${cdName(t)}</b>`],["Loại",CD_FAM[C.fam]],["Bậc",CD_GR[C.g]],["Tính",C.once?"Một lần":"Thường trực"],["Ở đâu",at,t.at==="hand"?"g":""],
  ["Giúp",cdHelps(C)],["Từ",t.src.n],off?["Ghi chú",C.gate==="th"?"Thái hậu chưa đủ thương, lá này nay không đỡ được":"Người nợ ân tình nay không giúp được"]:null])}
function cdHTML(L,draw){return (draw?`<p class="past">Mỗi ${BAL.cd.season} tháng xáo bài mang theo, rút ${BAL.cd.draw} lá. Mỗi lá dùng được một lần trong mùa, tự dùng khi đúng việc; lá Hộ mệnh hiện ra thành một lựa chọn lúc nguy.</p>`:"")+(L.length?L.map(t=>cdLine(t,S)).join(""):"<p>Chưa có lá nào.</p>")}
function cdChip(c){try{if(!S||S.dead||isSrvRoad())return"";const d=cdOf(S);return d?c("bai","Bài",cdHand(S).length+" trên tay",""):""}catch(e){return""}}
/* Kho bài: every card she owns; «Mang theo» / «Cất vào kho» set the carried deck, used from the NEXT season draw (owner ~02:25Z).
   Leaving = the frame's ✕ (checklist E2): the kit's own close entry «Đóng» (j3 KIT_CLOSE_W → kitCancelIx draws it as the ✕, never as a card) */
function cdOpen(){if(!S||S.dead)return;cdAnSync();const d=cdOf(S);if(!d)return;const L=[...d.kho].sort((x,y)=>(x.at==="hand"?0:1)-(y.at==="hand"?0:1)||y.c-x.c);
 const nC=d.kho.filter(t=>t.c).length,next=BAL.cd.season-(S.turn%BAL.cd.season);
 const opts=L.map(t=>t.c?{n:`Cất vào kho: ${cdName(t)}`,fx:{},x:"được: chừa một chỗ mang theo · kèm: không được rút từ mùa sau",go:()=>{t.c=0;setTimeout(cdOpen,0)}}
  :{n:`Mang theo: ${cdName(t)}`,fx:{},off:nC>=BAL.cd.carry,x:nC>=BAL.cd.carry?`cần: bớt một lá (đã mang đủ ${BAL.cd.carry} lá)`:"được: xáo vào bài rút từ mùa sau",go:()=>{t.c=1;setTimeout(cdOpen,0)}});
 opts.push({n:"Đóng",fx:{}});Q.unshift({t:"Kho bài",item:CD_NOIT,h:kitRows([["Mang theo",`${nC}/${BAL.cd.carry} lá`],["Trên tay",`${cdHand(S).length} lá`],["Mùa mới",`${next} tháng nữa rút bài`]])+cdHTML(L,false),opts});showModal()}
/* ---- HỘ MỆNH: ONE extra option inside a real crisis (OD ~02:00Z / ~02:10Z (4)), never a sure win (its odds word, BAL.cd.hm.save ≤ BAL.odds.hi).
   save() = the card worked, fail() = the crisis goes on as it would without a card. Her: the crisis card asks (she decides: Một lần).
   An NPC holder: uses it at once (best for her, law 1). Returns true when the crisis was taken over (asked, or the NPC's card saved her). ---- */
let CDHM=null;/* the crisis card of hers now open (one at a time; a second crisis meanwhile runs without a card); a card dropped from Q unanswered no longer counts */
function cdHmOpen(){return !!CDHM&&Array.isArray(Q)&&Q.includes(CDHM)}
function cdHmAsk(p,kind,save,fail,T){const c=cdHmCard(p,kind);if(!c)return false;const o=cdHmOdds(kind),nm=CDC[c.id].n;
 if(p!==S){cdSpend(p,c,"");if(roll(o)){save(c);return true}return false}
 if(cdHmOpen())return false;const go=f=>()=>{CDHM=null;f()};
 Q.unshift(CDHM={t:T.t,item:CD_NOIT,h:`<p class="r">${T.h}</p>`+kitRows([["Lá bài",`<b class="kname">${nm}</b>`],["Loại",`${CD_FAM.hm} · ${CD_GR.tuyet}`],["Tính","Một lần"]]),opts:[
  {n:T.use,fx:{},p:o,x:`tốn: Lá «${nm}» -1 · thành: ${T.win}${T.kem?` · kèm: ${T.kem}`:""} · hỏng: ${T.lose}`,go:go(()=>{cdSpend(S,c,T.why);if(roll(o)){save(c)}else{log(`<span class="r">Lá «${nm}» không cứu được ngươi.</span>`);fail()}})},
  {n:T.no,fx:{},x:`được: giữ lá «${nm}» cho lần sau · kèm: ${T.lose}`,go:go(()=>fail())}]});try{showModal()}catch(e){}return true}
/* ---- hooks ---- */
/* ACTX knows its act (k), so an odds read can find the card */
(function(){const o=actCtx;actCtx=function(a,t,k,sv,x){const c=o(a,t,k,sv,x);c.k=k;return c}})();
/* the card's bậc join every act's odds in the ONE odds path (odA: shown == rolled), capped by oddsCl; an NPC target's đổi chén folds in after */
(function(){const o=odA;odA=function(a,b){const X=cdCtx(a);if(!X)return o(a,b);const r=o(a,b+cdBonus(a,X));return cdHmFold(a,X)?oddsCl(Math.round(r*(100-cdHmOdds("poison"))/100)):r}})();
/* the ONE spend scope around every act's own roll (RV-E2-8 item 2, law 11): runAct, jaccw (her accusation window), j83 wkPoison, any direct ACT[k].f */
function cdWrapF(k){const A2=ACT[k];if(!A2||typeof A2.f!=="function"||A2.f.__cd)return;const f=A2.f;const g=function(a,t){const self=this,args=arguments;return cdScope(a,t,k,()=>f.apply(self,args))};g.__cd=1;A2.f=g}
for(const k in ACT)cdWrapF(k);
/* the two roads that roll an act outside ACT[k].f: «Cài đồ tại cung nàng» (j8 plantHereGo → plantItem) and her «Bỏ độc vào quà» (jpoison pgpick → pgGive) */
if(typeof plantHereGo==="function")(function(){const o=plantHereGo;plantHereGo=function(v,i){return cdScope(S,v,"plant",()=>o(v,i))}})();
if(typeof pgGive==="function")(function(){const o=pgGive;pgGive=function(a,t){const self=this,args=arguments;return cdScope(a,t,"pgift",()=>o.apply(self,args))}})();
/* pgOdds (jpoison) is the odds of the «pgift» act wherever it is read (her pick card, the NPC act, her «Nhận ngay» guard): the card context goes with it */
if(typeof pgOdds==="function")(function(){const o=pgOdds;pgOdds=function(a,t){const self=this,args=arguments;const F0=CDF;CDF=F0&&F0.a===a&&F0.k==="pgift"?Object.assign(Object.create(null),F0,{pin:1}):{a,t,k:"pgift",use:null,pin:1};try{return o.apply(self,args)}finally{CDF=F0}}})();
/* HỘ MỆNH «Có người đổi chén» on HER: an NPC's poison act on her waits for her answer in the crisis card. Used and saved = the act goes down its
   OWN failed road (its success roll fails: the same road as when the poison misses, law 1 two-way with the fold above); kept or lost = the act runs as it would */
let CDVETO=null;
(function(){const o=aRoll;aRoll=function(z,a){if(CDVETO&&!CDVETO.hit&&(a===undefined||a===CDVETO.a)){CDVETO.hit=1;return false}return o(z,a)}})();
for(const k of ["poison","slowpoison"])if(ACT[k])(function(k){const f=ACT[k].f;const g=function(a,t){const self=this,args=arguments;if(t!==S||a===S||cdHmOpen())return f.apply(self,args);
  const run=veto=>{const V0=CDVETO;CDVETO=veto?{a,hit:0}:null;let r="";try{r=f.apply(self,args)||""}finally{CDVETO=V0}if(r){log(r);try{Q.push({t:"Chén điểm tâm",who:pv(a),h:`<p>${r}</p>`})}catch(e){}}};
  const asked=cdHmAsk(S,"poison",()=>run(true),()=>run(false),{t:"Chén có độc",h:"Cung nữ báo: có kẻ động tay vào chén điểm tâm của ngươi.",use:"Sai người đổi chén",no:"Cứ dùng như thường",
   win:"chén độc bị đổi đi",lose:"chén độc có thể vào miệng",why:"đổi chén điểm tâm"});
  return asked?"Có kẻ toan hạ độc ngươi. ":f.apply(self,args)};g.__cd=1;ACT[k].f=g})(k);
/* HỘ MỆNH «Miễn tử kim bài»: a death sentence. The FREE first-year mercy (j8: BAL.crime[tier].first, S.turn < BAL.eff.j8.mercyTurn, no mercy
   used) comes first and the card stays (RV-E2-8 item 5); otherwise the card is the crisis option: saved = the mercy road (the same BAL.eff.j8 numbers) */
function cdMercy(P,W,c){const E=BAL.eff.j8;const gC=spGot({danh:E.danhDeathSentence,sung:E.sungDeathSentence},null,P);const r0=rkOf(P);if(r0>0&&!punTwice(P)){seatPut(P,punDown(P));punMark(P,r0)}P.confined=Math.max(P.confined||0,E.mercyConfine);
 log(`<span class="r">${P===S?"Ngươi":P.name}: ${String(W).replace(/^Bị /,"suýt bị ")}.</span> <span class="g">Dâng lá «${CDC[c.id].n}», được tha chết:</span> giáng một bậc, cấm túc ${E.mercyConfine} tháng, Danh ${affTxt(gC.danh)}, ${sgOf(P,E.sungDeathSentence)}.`);
 if(P===S)try{punNote({kind:rkOf(S)<r0?"giang":"camtuc",why:W,from:r0,to:S.rank,m:E.mercyConfine})}catch(e){}}
function cdFreeMercy(P,tier){const CR=(BAL.crime&&BAL.crime[tier])||BAL.crime.thuong;return !!(CR&&CR.first&&S.turn<BAL.eff.j8.mercyTurn&&!P.mercy)}
(function(){const o=deathSentence;deathSentence=function(p,why,tier){const self=this,args=arguments;let P=p,W=why,TI=tier;if(typeof p==="string"){W=p;TI=why;P=S}
  if(!P||P.alive===false||(P===S&&S.dead)||cdFreeMercy(P,TI))return o.apply(self,args);
  const E=BAL.eff.j8;const asked=cdHmAsk(P,"death",c=>cdMercy(P,W,c),()=>o.apply(self,args),{t:"Tội chết",h:`${String(W)}.`,use:"Dâng Miễn tử kim bài xin tha",no:"Cam chịu tội",
   win:"được tha mạng",kem:`giáng một bậc, cấm túc ${E.mercyConfine} tháng`,lose:"chịu tội như phán",why:"tha tội chết"});
  if(!asked)return o.apply(self,args)}})();
/* HỘ MỆNH on the food-gift road (jpoison pgin): «Nhận ngay» missed and the dish was poisoned → jpoison calls cdPgHit before the poison works */
function cdPgHit(f,hit,found){return cdHmAsk(S,"poison",()=>found("Có người đổi chén kịp lúc"),hit,{t:"Chén có độc",h:`Món của ${f.name} đã đến miệng, vị lạ lắm.`,use:"Sai người đổi chén",no:"Cứ dùng",
 win:"chén độc bị đổi đi, ngươi nắm chứng cứ của người tặng",lose:"ngươi dùng phải độc, độc nặng thì mất mạng",why:"đổi món có độc"})}
/* NPC ROADS (jnroad nrPlay): LIVE's NPC pressure on her runs as road chapters, not ACT keys. A chapter against a holder (her, or an NPC: law 1)
   is a scheme: the holder's strongest real THỦ / ÂN TÌNH card that guards one of BAL.cd.road lowers the chapter's odds by its bậc (the same odA
   path), is spent, and the chapter line names it. The rival is the one the road already set (v.nr.c) — read only (RV-E2-8 item 11: the old
   hook called nrRival a second time, which drew the RNG and picked the rival before the chapter did) */
let CDNR=null;
(function(){const o=odA;odA=function(a,b){if(CDNR&&CDNR.a===a&&!CDNR.on){CDNR.on=1;return o(a,b+CDNR.b)}return o(a,b)}})();
function cdRoadCard(p,atk){let best=null;for(const t of cdHand(p)){const C=CDC[t.id];const L=atk?(C.fam==="cong"&&C.acts):C.guard;if(!L||!L.some(k=>BAL.cd.road.includes(k))||!cdReal(p,t))continue;if(!best||BAL.cd.band[C.g]>BAL.cd.band[CDC[best.id].g])best=t}return best}
function cdNrSet(v){try{const c=v&&v.nr&&v.nr.c;if(c==null)return null;const p=c==="me"?S:RV(c);return p&&p!==v&&(p===S?!S.dead:p.alive)?p:null}catch(e){return null}}
/* RV-E2-8 round 2 item 12 (law 1 two-way): the chapter ACTOR plays too — her strongest real CÔNG card whose acts touch BAL.cd.road raises
   the chapter odds by its bậc (same odA path), is spent, and the line names it. Both cards fold into one odds shift. */
if(typeof nrPlay==="function")(function(){const o=nrPlay;nrPlay=function(v){let riv=null,c=null,ca=null;try{riv=cdNrSet(v);c=riv&&cdOf(riv)?cdRoadCard(riv):null;ca=riv&&cdOf(v)?cdRoadCard(v,true):null}catch(e){c=ca=null}
  if(!c&&!ca)return o.apply(this,arguments);const bd=t=>t?BAL.cd.band[CDC[t.id].g]:0;const N0=CDNR;CDNR={a:v,b:(bd(ca)-bd(c))*cdStep(),on:0};let r;try{r=o.apply(this,arguments)}finally{const on=CDNR.on;CDNR=N0;
   if(on&&r){let ln="";if(ca){cdSpend(v,ca,"đẩy một hồi mưu");ln+=` Lá «${cdName(ca)}» của ${v.name}: mưu của ${v.name} dễ thành hơn ${bd(ca)} bậc.`}
    if(c){cdSpend(riv,c,"đỡ một hồi mưu");ln+=` Lá «${cdName(c)}» của ${riv===S?"ngươi":riv.name}: mưu của ${v.name} khó thành hơn ${bd(c)} bậc.`}
    if(typeof r==="object")r.me=(r.me||"")+ln}}return r}})();
/* LAW 3 «before» (RV-E2-8 item 6): every act face that prints the act's own line (ACT[k].x: rival plaques, act lists, the j15 / j6 / j9 cards)
   names the card her roll will use, as a kit Tốn value: «Lá “…” (Một lần)» is gone after the tap, «(Thường trực)» is used for this season */
function cdFace(k){try{if(!S||S.dead||!S.cd)return"";const c=cdPick(S,k,false);if(!c)return"";return CDC[c.id].once?`tốn: Lá «${cdName(c)}» -1`:`kèm: Lá «${cdName(c)}» dùng hết mùa này`}catch(e){return""}}
for(const k in ACT)(function(k){const A2=ACT[k];if(!A2||typeof A2!=="object")return;const d=Object.getOwnPropertyDescriptor(A2,"x");if(d&&(d.set||d.configurable===false))return;
 let g=d&&d.get?d.get:null,v=d?d.value:undefined;/* a later plain write (ACT[k].x = "…") replaces the base text, as before */
 Object.defineProperty(A2,"x",{configurable:true,enumerable:true,get(){const b=g?g.call(A2):v;const c=cdFace(k);return c?(b?b+" · "+c:c):b},set(n){g=null;v=n}})})(k);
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
(function(){const o=q72DebtAdd;q72DebtAdd=function(a,n){const r=o(a,n);if(!CDF)cdAnSync();return r}})();
/* the season tick */
(function(){const o=monthTick;monthTick=function(){const r=o.apply(this,arguments);try{cdSeason()}catch(e){console.error(e)}return r}})();
/* PERF (RV-E2-39 item 1): the memo window = one render part; nested parts share the outer pass */
function cdMemoWrap(o){if(typeof o!=="function")return o;return function(){if(CDM)return o.apply(this,arguments);CDM=new Map();try{return o.apply(this,arguments)}finally{CDM=null}}}
try{renderHUD=cdMemoWrap(renderHUD);renderStage=cdMemoWrap(renderStage);renderPanel=cdMemoWrap(renderPanel)}catch(e){console.error(e)}
