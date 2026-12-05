/* ================= jdback: «ĐÒI LẠI CHỨNG CỨ» — get back evidence someone ALREADY HOLDS about you (worker D-BACK, MAIN CHÍNH 209) =================
   Owner (OD 29/11 ~20:46Z, verbatim): «Phi tần khác nắm được chứng cứ của tôi thì có cách nào để mà lấy lại những chứng cứ này kiểu mua chuộc, hoặc là
   nói chung mình để giảm cái chứng cứ trong tay mà tụi nó nắm được không?» → MAIN RULING (laws 1/2/3/6c): ONE door «Đòi lại chứng cứ» on a person who holds
   evidence about her (also shown in the Chứng cứ panel), three tiers (law 2: cost and result rise together):
     NHẸ  «Đổi chác»               — Tốn: one piece she holds on that person, else a nợ ân that person owes her, else a favour she now owes; the holder
                                      agrees by regard + nết; Được: 1 piece back. Refused = nothing paid, regard dips.
     VỪA  «Mua lại»                — Tốn: bạc (BAL.dback.mua, paid only if she agrees); greed / loyalty (nết, hostility) decide; Được: up to mua.n pieces.
                                      Refused = no bạc lost, but the holder now KNOWS she fears it (weighs using it against her more, mua.knowWk tuần).
     NẶNG «Sai người lấy trộm / đốt» — her maid sneaks into that palace; odds from Tâm cơ (+ holder out of her palace = easier); Được: every piece of the
                                      most dangerous charge burnt; Mất (caught): maid's lòng, the holder's grudge, and a NEW real piece (the theft is a real deed, law 6a).
   Every taken / burnt piece is written in S.dbLog (law 6c: traceable, never vanishes) and the Sổ ghi line. Pieces come off the holder's most dangerous
   charge first (jcharge: the charge closest to «đủ để tố»). Two-way (law 1): the same three acts for every consort — an NPC asks HER to trade / sell
   (her choice card), or sends a maid to her rooms; NPCs do it to each other. Numbers: BAL.dback (jbaleff), law 4. Odds in words only (law 7).
   Kit (law 9): ACT keys on the Hậu cung card → the ONE door engine (jdoor row P15, jone TIER mode, kitPick plaques on the ring) + the existing Chứng cứ
   panel rows (button.opt + kitParse lines, same as «Dùng chứng cứ»). Nothing drawn here. ============================================================== */
(function(){try{if(typeof ACT!=="object"||typeof BAL!=="object"||!BAL.dback)return;
const D=()=>BAL.dback;
const K3=["dbdoi","dbmua","dbtrom"],TIER={dbdoi:"nhẹ",dbmua:"vừa",dbtrom:"nặng"};
window.DBACK={K3,TIER};
/* the holder h's charge on t that is closest to «đủ để tố» (most dangerous first); null when h holds nothing on t */
function dbTop(h,t){if(!h||!t||h===t||evG(h,t)<1)return null;let m={};try{m=chSync(h,t)}catch(e){}let b=null,bs=-1;
 for(const c of Object.keys(m)){const n=m[c]||0;if(n<1)continue;let need=1;try{need=Math.max(1,chNeed(t,c))}catch(e){}const s=n/need;if(s>bs){bs=s;b=c}}return b}
function dbHave(h,t,c){try{return c?(chSync(h,t)[c]||0):evG(h,t)}catch(e){return evG(h,t)}}
function dbCName(t,c){try{return c?chName(c).toLowerCase():"khác"}catch(e){return"khác"}}
/* how many pieces a tier takes back (holder t holds them on the doer a) */
function dbN(k,a,t){const c=dbTop(t,a);const n=dbHave(t,a,c);if(n<1)return 0;return k==="dbdoi"?Math.min(D().doi.n,n):k==="dbmua"?Math.min(D().mua.n,n):n}
function dbPrice(a,t){return D().mua.bac*Math.max(1,dbN("dbmua",a,t))}
/* the nợ-ân ledger row of a consort (j72: her own ledger only) */
function dbQA(t){try{return typeof q72A==="function"&&t&&t!==S?q72A(t.queen?"hh":"rv",t.id):null}catch(e){return null}}
/* what she gives in «Đổi chác»: one of her pieces on the holder · a nợ ân the holder owes her · a favour she now owes */
function dbPledge(a,t){if(evG(a,t)>=1)return"piece";if(a===S){const q=dbQA(t);if(q&&typeof q72Debt==="function"&&q72Debt(q)>0)return"debt";return"owe"}return"none"}
function dbTr(t,T){let s=0;try{for(const x of traitsOf(t))s+=T[x]||0}catch(e){}return s}
/* the odds of each tier (doer a, holder t) — the card, the panel and the roll read this one function (actOdds → ACT.o) */
function dbO(k,a,t){const B=D();if(k==="dbdoi"){const P=dbPledge(a,t);return odA(a,B.doi.o+aff(t,a)/B.doi.affDiv+dbTr(t,B.doi.tr)+(P==="piece"?B.doi.piece:0)-oan(t,a)/B.doi.affDiv)}
 if(k==="dbmua")return odA(a,B.mua.o+dbTr(t,B.mua.tr)-hostility(t,a)/B.mua.hostDiv);
 const tc=x=>(x===S?S.tamco:x&&x.tamco)||0;const out=whereOf(t)!==palaceOf(t);return odA(a,B.trom.o+(tc(a)-tc(t))/B.trom.tcDiv+(out?B.trom.out:0))}
function dbMaid(a){const m=a===S?S.maid:a&&a.maid;return m&&m.name&&!m.dead?m:null}
/* the trace (law 6c): every piece that left a holder's hands, how and where */
function dbTrace(h,t,n,c,how){if(!S||!n)return;S.dbLog=S.dbLog||[];S.dbLog.unshift({h:key(h),t:key(t),n,c:c||null,how,w:wk(),when:typeof j78when==="function"?j78when():""});if(S.dbLog.length>60)S.dbLog.length=60}
/* take n pieces of charge c that holder h has on t (the charge is spent first, jcharge evA) */
function dbTake(h,t,n,c,how){if(n<1)return 0;const d=-evA(h,t,-n,c||undefined);if(d>0)dbTrace(h,t,d,c,how);return d}
/* the «holder now knows» mark (Mua lại refused): h weighs using his pieces against a more for knowWk tuần */
function dbKnow(h,a){if(!h||!a)return;h.dbKnow=h.dbKnow||{};h.dbKnow[key(a)]=wk()}
function dbKnows(h,a){const w=h&&h.dbKnow&&h.dbKnow[key(a)];return w!=null&&wk()-w<=D().mua.knowWk}
const W=p=>j78who(p),Wc=p=>j78Who(p);
const cut=s=>String(s||"").replace(/<[^>]+>/g,"");
/* ---------- the plain words of one tier for doer a / holder t (card, panel, door row) ---------- */
function dbInfo(k,a,t){const B=D();const c=dbTop(t,a);const n=dbN(k,a,t);const have=evG(t,a);const tn=c?` (tội ${dbCName(a,c)})`:"";const L={cost:[],gain:[],fail:[],risk:[]};
 /* short words every kit reader keeps (kitParse, the door dialog act card): the gain = «nàng mất N món chứng cứ về ngươi» (DOOR.TGT: a
    loss of the TARGET is her gain — read as Thành by the panel, the card and the door dialog); a favour she owes = «Ân tình −1» (a Tốn piece the kit keeps) */
 if(k==="dbdoi"){const P=dbPledge(a,t);L.cost.push(P==="piece"?`Chứng cứ ${balSg(-1)}`:P==="debt"?"nàng bớt nợ ngươi một ân":P==="owe"?`Ân tình ${balSg(-1)}`:"");
  L.gain.push(`nàng mất ${n} món đang nắm về ngươi${tn}`);L.fail.push("nàng từ chối",`nàng quý ngươi ${balSg(spSee("rel",B.doi.failAff))}`)}
 else if(k==="dbmua"){L.cost.push(`Bạc -${dbPrice(a,t)}`);L.gain.push(`nàng mất ${n} món đang nắm về ngươi${tn}`);
  L.fail.push(`không mất bạc, nhưng nàng biết ngươi sợ (dễ đem ra dùng hơn trong ${B.mua.knowWk} tuần)`)}
 else{const m=dbMaid(a);L.gain.push(`nàng mất ${n} món đang nắm về ngươi, bị đốt${tn}`);
  L.fail.push(`${m?m.name:"cung nữ"} bị bắt, thiện cảm ${balSg(B.trom.loyal)}`,pvOan(t,B.trom.oan,"nàng oán ngươi"),`nàng nắm thêm ${B.trom.ev} món về ngươi`)}
 L.cost=L.cost.filter(Boolean);return L}
/* the reason a tier cannot run now ("" = can) — the act's own ok() read condition by condition */
function dbWhy(k,a,t){if(!t||!a||a===t)return"không có ai";if(evG(t,a)<1)return`${W(t)} không nắm chứng cứ nào về ngươi`;if(!t.alive)return"nàng đã khuất";if(t.out)return"nàng ở lãnh cung";
 if(k==="dbmua"){const p=dbPrice(a,t);const b=a===S?S.bac:(a.bac||0);if(b<p)return`cần Bạc ${p} (có ${Math.floor(b)})`}
 if(k==="dbtrom"&&!dbMaid(a))return"cần cung nữ thân cận để sai đi";return""}
/* ---------- the three ACTs (two-way: any doer a, any holder t) ---------- */
function dbAsk(a,t,k){/* an NPC asks HER (the holder) — her choice card, not a roll (law 1: she decides as an NPC holder decides by nết) */
 try{if(t===S&&a!==S&&!S.dead&&!(window.COOPW&&COOPW.on)&&typeof pushDil==="function"&&typeof mkP==="function"){pushDil(mkP("dbask",{a:a.id,k}),k==="dbdoi"?"Đổi chác chứng cứ":"Mua lại chứng cứ");return true}}catch(e){console.error("dback ask",e)}return false}
function dbDoi(a,t){const B=D();if(t===S&&dbAsk(a,t,"dbdoi"))return `${Wc(a)} ngỏ ý đổi chác lấy lại chứng cứ ngươi nắm về nàng. `;
 const o=dbO("dbdoi",a,t);const c=dbTop(t,a);const n=dbN("dbdoi",a,t);const P=dbPledge(a,t);
 if(!aRoll(o,a)){affAdd(t,a,B.doi.failAff);return `${Wc(t)} từ chối đổi chác chứng cứ với ${W(a)}. `}
 let pay="";if(P==="piece"){const c2=dbTop(a,t);dbTake(a,t,1,c2,"đổi chác");pay=`trả lại 1 chứng cứ về ${W(t)}`}
 else if(P==="debt"){q72DebtAdd(dbQA(t),-1);pay=`${W(t)} xóa một ân còn nợ`}else if(P==="owe"){q72DebtAdd(dbQA(t),-1);pay=`nhận nợ ${W(t)} một ân`}
 const got=dbTake(t,a,n,c,"đổi chác");return `${Wc(t)} chịu đổi chác: ${W(a)} ${pay||"hứa đáp lễ"}, ${W(t)} trả ${got} chứng cứ về ${W(a)}${c?` (tội ${dbCName(a,c)})`:""}. `}
function dbMua(a,t){if(t===S&&dbAsk(a,t,"dbmua"))return `${Wc(a)} ngỏ ý bỏ bạc mua lại chứng cứ ngươi nắm về nàng. `;
 const o=dbO("dbmua",a,t);const c=dbTop(t,a);const n=dbN("dbmua",a,t);const p=dbPrice(a,t);
 if(!aRoll(o,a)){dbKnow(t,a);return `${Wc(t)} từ chối bán lại chứng cứ; nay nàng biết ${W(a)} sợ chuyện lộ. `}
 ap(a,{bac:-p});ap(t,{bac:p});const got=dbTake(t,a,n,c,"mua lại");return `${Wc(t)} nhận ${p} lượng bạc, trả ${got} chứng cứ về ${W(a)}${c?` (tội ${dbCName(a,c)})`:""}. `}
function dbTrom(a,t){const B=D();const m=dbMaid(a);if(!m)return"";const o=dbO("dbtrom",a,t);const c=dbTop(t,a);const n=dbN("dbtrom",a,t);const where=placeName(palaceOf(t));
 if(aRoll(o,a)){const got=dbTake(t,a,n,c,"đốt");return t===S?`Rương của ngươi bị kẻ lạ lục: ${got} chứng cứ về ${W(a)}${c?` (tội ${dbCName(a,c)})`:""} bị đốt mất. `
  :`${m.name} lẻn vào ${where}, đốt ${got} chứng cứ ${W(t)} nắm về ${W(a)}${c?` (tội ${dbCName(a,c)})`:""}. `}
 const gL=spGot("loyal",()=>{m.loyal=cl((m.loyal||0)+B.trom.loyal,0,100)},m)/* E2-DCHAIN-1 (law 3, result-measure R2): the landed change of her maid's lòng */;oanAdd(t,a,B.trom.oan);
 let d=null;try{d=deedAdd(a,"dbtrom",t)}catch(e){}/* law 6a: the theft is a real deed → the new piece stands on it */
 const prev=J78.ctx;if(t===S)J78.ctx={how:"Người của ngươi bắt quả tang",proves:`${Wc(a)} ${j78act("dbtrom",S)}`,aim:key(a)};let g=0;try{g=evA(t,a,B.trom.ev,typeof chOfDeed==="function"?chOfDeed("dbtrom"):undefined)}finally{J78.ctx=prev}
 return `${m.name} lẻn vào ${where} thì bị bắt quả tang${a===S?`, sợ hãi (thiện cảm ${affTxt(gL)})`:""}; ${W(t)} oán ${W(a)}${g?`, nắm thêm ${g} chứng cứ về ${W(a)}`:""}. `}
const okBase=(a,t)=>!!a&&!!t&&a!==t&&evG(t,a)>=1&&t.alive!==false&&!t.out;
const hideNone={get kid(){/* j15 rvGroups hides a kid act that cannot run: hidden only while the holder holds nothing on her (else greyed with its reason) */const v=typeof J78==="object"?J78.cardV:null;return !(v&&evG(v,S)>=1)}};
A("dbdoi","Đổi chác",Object.assign(Object.create(hideNone),{c:{},ok:(a,t)=>okBase(a,t),o:(a,t)=>dbO("dbdoi",a,t),f:dbDoi}));
A("dbmua","Mua lại",Object.assign(Object.create(hideNone),{c:{},ok:(a,t)=>okBase(a,t)&&(a===S?S.bac:(a.bac||0))>=dbPrice(a,t),o:(a,t)=>dbO("dbmua",a,t),f:dbMua}));
A("dbtrom","Sai người lấy trộm / đốt",Object.assign(Object.create(hideNone),{c:{},ok:(a,t)=>okBase(a,t)&&!!dbMaid(a),o:(a,t)=>dbO("dbtrom",a,t),f:dbTrom}));
for(const k of K3){Object.defineProperty(ACT[k],"x",{configurable:true,get(){const v=J78.cardV;return v?dbWhy(k,S,v)||"":"cần nàng nắm chứng cứ về ngươi"}})}
Object.assign(ACTDOM,{dbdoi:"Giao thiệp",dbmua:"Mưu kế",dbtrom:"Mưu kế"});
Object.assign(J78VERB,{dbdoi:"đổi chác lấy lại chứng cứ {t} nắm",dbmua:"mua lại chứng cứ {t} nắm",dbtrom:"sai người lẻn vào cung {t} lấy trộm chứng cứ"});
for(const k of K3)if(!ACT_NOSEND.includes(k))ACT_NOSEND.push(k);/* done in person / by her own maid: never a hired servant who confesses (j9 runAct) */
if(typeof J78NOSEND!=="undefined")for(const k of ["dbdoi","dbmua"])if(!J78NOSEND.includes(k))J78NOSEND.push(k);
/* the theft is a real wrong (jcharge deed → charge; jtruth deed weight): the same charge and weight as «Sai người lấy trộm đồ» (one core, law 4) */
try{const C=BAL.charge;if(C&&C.deed&&C.deed.dbtrom==null)C.deed.dbtrom=C.deed.laydo||"uh";if(C&&C.w&&C.w.dbtrom==null)C.w.dbtrom=(C.actW&&C.actW.laydo)||1}catch(e){}
/* card lines (j17 actLine): thành / hỏng read the person shown (J78.cardV); Tốn = dbInfo cost */
for(const k of K3){try{Object.defineProperty(AOUT,k,{configurable:true,enumerable:true,get(){const v=J78.cardV;if(!v)return["",""];const L=dbInfo(k,S,v);return[`<span class="g">${L.gain.join("; ")}</span>`,L.fail.join("; ")]}})}catch(e){}}
(function(){const a0=actLineRaw;actLineRaw=function(k,w,c){if(!K3.includes(k))return a0.apply(this,arguments);const v=J78.cardV;if(v){const L=dbInfo(k,S,v);c=[c].concat(L.cost).filter(Boolean).join(", ")}
 let h=a0.call(this,k,w,c);if(v){const L=dbInfo(k,S,v);if(L.risk.length)h+=" · kèm: "+L.risk.join("; ")}return h}})();
if(typeof LACK==="object")for(const k of K3)LACK[k]=t=>dbWhy(k,S,t);
/* the Hậu cung card: the three acts sit in the «Dùng chứng cứ» group (hidden while she has nothing to get back) → the door below folds them */
try{const G=RVGRP.find(g=>g[0]==="Dùng chứng cứ");if(G){for(const k of K3)if(!G[1].includes(k))G[1].push(k)}else RVGRP.push(["Dùng chứng cứ",K3.slice()])}catch(e){}
/* where she can do it (jamove / BAL.df): trade and buy face to face; the theft at the holder's palace */
try{const F=BAL.df;for(const k of ["dbdoi","dbmua"])if(F.person&&!F.person.includes(k))F.person.push(k);if(F.palace&&!F.palace.includes("dbtrom"))F.palace.push("dbtrom")}catch(e){}
/* ---------- the ONE door (jdoor engine, jone TIER mode: one row per tier, the tier in the title, KIT §7.1) ---------- */
try{if(typeof DOOR==="object"&&DOOR.add&&!DOOR.byK("P15")){DOOR.add({k:"P15",n:"Đòi lại chứng cứ",cat:"muu-ke",kinds:["rival","hh","chest","card"],rep:"Đổi chác",
  h:"Chọn cách đòi lại chứng cứ nàng nắm về ngươi.",re:/^$/,acts:{a:K3.slice()},tiers:{"a:dbdoi":"nhẹ","a:dbmua":"vừa","a:dbtrom":"nặng"}});
 DOOR.names=new Set(DOOR.T.map(r=>r.n));if(typeof ONE==="object"&&ONE.M)ONE.M.P15={mode:"tier"}}}catch(e){console.error("dback door",e)}
/* the door rows read the member's line back from its rendered card button (jdf doorCardBtn: text only, signs and the «g» mark lost), and the dialog act
   card then took «Bạc 40» for a gain («Bạc +») — the same read P12 «Mặc cả chứng cứ» shows (KIT REQUEST D-BACK-1). For THIS door's own rows the
   member keeps the raw line the Chứng cứ panel prints (dbActs: signed Tốn, «g» Thành) and its bạc price, so both places say the same (law 4). */
(function(){if(typeof doorCardAll!=="function")return;const d0=doorCardAll;doorCardAll=function(i){const L=d0.apply(this,arguments);try{const v=rivals[i];if(!v||!L.some(b=>/^a:db/.test(b.id||"")))return L;
  const A=dbActs(v);for(const m of L){const a=A.find(x=>"a:"+x.k===m.id);if(!a)continue;m.x=a.line;if(a.k==="dbmua")m.c={bac:-dbPrice(S,v)};if(a.why&&!m.off){m.off=true;m.why=a.why}}}catch(e){console.error("dback door rows",e)}return L}})();/* doorCardAll feeds both the card door (DOOR.cardM) and the pop-up / ring door (jamove amMore) */
/* ---------- two-way (law 1): NPC minds use the same acts (weights BAL.dback.npcW × pieces held, ×2 when the holder can already accuse) ---------- */
BANDS[1][2].push(...K3);
(function(){const m0=mindMenu;mindMenu=function(v,t){const O=m0.apply(this,arguments);try{
  /* the «holder knows she fears it» mark: the holder weighs using her pieces more (accuse / uyhiep / banphe) */
  if(dbKnows(v,t))for(const o of O)if(["accuse","uyhiep","banphe"].includes(o[0]))o[1]*=D().mua.knowW;
  if(evG(t,v)>=1&&t.alive!==false&&!t.out){const n=evG(t,v),urg=chOK(t,v)?2:1;const Wt=D().npcW;
   for(const [k,w] of [["dbdoi",Wt.doi],["dbmua",Wt.mua],["dbtrom",Wt.trom]]){let ok=false;try{ok=ACT[k].ok(v,t)}catch(e){}if(ok)O.push([k,w*n*urg*persW(v,k)])}}}catch(e){console.error("dback mind",e)}return O}})();
/* her choice card when an NPC asks HER (the holder) to trade / sell back (saveable PEND, kit option rows) */
PEND.dbask=pp=>{const a=RV(pp.a);if(!a||!a.alive||a.out||evG(S,a)<1)return null;const B=D();const k=pp.k;const c=dbTop(S,a);const n=dbN(k,a,S);const T=W(a);const tn=c?` (tội ${dbCName(a,c)})`:"";
 const swap=evG(a,S)>=1;/* she gets one of HIS pieces on her back in a trade */const p=k==="dbmua"?Math.min(dbPrice(a,S),Math.floor(a.bac||0)):0;
 const yes=k==="dbdoi"?{n:"Nhận đổi",fx:{},x:`tốn: trả ${T} ${n} chứng cứ${tn} · thành: <span class="g">${swap?`nàng mất 1 món đang nắm về ngươi`/* E2-EVID-DOOR-4 (law 3/11): «${T} trả 1 chứng cứ về ngươi» read «Chứng cứ về ${T} +» (the wrong person) */:`${T} nợ ngươi một ân`}</span>`,
   go:()=>{const got=dbTake(S,a,n,c,"đổi chác");let r="";if(swap){dbTake(a,S,1,dbTop(a,S),"đổi chác");r=`${T} trả lại 1 chứng cứ về ngươi`}else{q72DebtAdd(dbQA(a),1);r=`${T} nợ ngươi một ân`}log(`Ngươi đổi chác với ${T}: trả ${got} chứng cứ về nàng; ${r}.`)}}
  :{n:"Bán lại",fx:{},x:`tốn: trả ${T} ${n} chứng cứ${tn} · thành: <span class="g">Bạc +${p}</span>`,go:()=>{ap(a,{bac:-p});apply({bac:p});const got=dbTake(S,a,n,c,"mua lại");log(`Ngươi bán lại ${got} chứng cứ về ${T}, được ${p} lượng bạc.`)}};
 const no={n:k==="dbdoi"?"Không đổi":"Không bán",fx:{},x:`vẫn nắm ${evG(S,a)} chứng cứ về nàng · kèm: ${pvOan(a,B.askOan,`${T} oán ngươi`)}`,go:()=>{oanAdd(a,S,B.askOan);if(k==="dbmua")dbKnow(S,a);log(`Ngươi không chịu ${k==="dbdoi"?"đổi chác":"bán lại"} chứng cứ về ${T}.`)}};
 return{who:pv(a),t:`<p>${Wc(a)} ${k==="dbdoi"?"ngỏ ý đổi chác":`mang ${p} lượng bạc đến xin mua lại`} chứng cứ ngươi nắm về nàng.</p>`,o:[yes,no]}};
/* ---------- the Chứng cứ panel (j79 kitEvidencePanel): «Nàng nắm chứng cứ về ngươi» + the three tiers, same kit rows as «Dùng chứng cứ» ---------- */
function dbActs(v){if(!S||!v||v===S||evG(v,S)<1)return[];return K3.map(k=>{const L=dbInfo(k,S,v);const why=dbWhy(k,S,v)||(typeof whyTime==="function"?whyTime(typeof harmK==="function"?harmK(v,k):BAL.time.cost.harm):"")||"";
 let o=null;try{o=actOdds(S,v,k)}catch(e){}const od=o==null?"":word(oddsCl(o));const kh=typeof harmK==="function"?harmK(v,k):BAL.time.cost.harm;
 return{k,n:`${ACT[k].n} · ${TIER[k]}`,why,odds:od,line:[od,"tốn: "+[`${kh} khắc`].concat(L.cost).join(", "),"thành: "+`<span class="g">${L.gain.join("; ")}</span>`,"hỏng: "+L.fail.join("; "),L.risk.length?"kèm: "+L.risk.join("; "):""].filter(Boolean).join(" · ")}})}
window.dbActs=dbActs;
/* evidenceOf (j78) carries what the holder has on her, so the panel opens for her even when she holds nothing on the holder */
(function(){if(typeof evidenceOf!=="function")return;const e0=evidenceOf;evidenceOf=function(p){const E=e0.apply(this,arguments);try{if(E&&p&&p!==S){E.onMe=evG(p,S);E.back=dbActs(p);E.onMeRows=typeof chRows==="function"?chRows(p,S):[]}}catch(e){console.error("dback ev",e)}return E}})();
(function(){if(typeof kitEvidencePanel!=="function"||typeof kitPanel!=="function")return;const k0=kitEvidencePanel;kitEvidencePanel=function(v){
  /* the panel is the j79 one; while it is built, kitPanel gets one more section after «Dùng chứng cứ» (kit rows: kitEvidence-free, chRows + button.opt) */
  const p0=kitPanel;kitPanel=function(o){try{if(o&&o.kind==="evidence"&&v&&evG(v,S)>=1){const E=evidenceOf(v);const rows=E.onMeRows||[];
    const acts=(E.back||[]).map(a=>`<button class="opt" data-kev="${v.id}" data-kevact="${a.k}"${a.why?" disabled":""}>${a.n}<small>${a.why?`<span class="kwhy">${a.why}</span> `:""}${kitParse(a.line||"")}</small></button>`).join("");
    o=Object.assign({},o,{sub:`${o.sub||""} · Bị nắm: ${E.onMe}`,sections:(o.sections||[]).concat([rows.length?{h:`Nàng nắm chứng cứ về ngươi (${E.onMe})`,rows}:null,{h:"Đòi lại chứng cứ",html:`<div class="opts">${acts}</div>`}])})}}catch(e){console.error("dback panel",e)}return p0.apply(this,[o].concat([].slice.call(arguments,1)))};
  try{return k0.apply(this,arguments)}finally{kitPanel=p0}}})();
/* the person card chip «Nắm N chứng cứ của ngươi» opens the same panel (the kit chip button kchipb, as jaccr «Chứng cứ M/N ›»): when she holds nothing
   on that person, jaccr shows no evidence chip, and this chip is her only door to «Đòi lại chứng cứ» from the card */
(function(){if(typeof rvCard!=="function")return;const r0=rvCard;rvCard=function(v,i){let h=r0.apply(this,arguments);try{
  h=h.replace(/<span class="chip hot">(Nắm \d+ chứng cứ của ngươi)<\/span>/,`<button class="chip hot kchipb" data-kev="${v.id}" title="Đòi lại chứng cứ">$1 ›</button>`)}catch(e){}return h}})();
/* the run path from the panel: evidenceDo (j78) → doAct, same as every evidence act */
window.dbO=dbO;window.dbInfo=dbInfo;window.dbWhy=dbWhy;window.dbTop=dbTop;window.dbN=dbN;
}catch(e){console.error("jdback",e)}})();
