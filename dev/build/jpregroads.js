/* ================= PREG-ROADS (owner OD 30/11 ~06:00Z «Câu 8 làm hết 3 ý đó luôn đi»; MAIN 213 order; laws 1/2/3/4/6/9) =================
   The three sides of the «Báo hay giấu thai» card (j75 pregCard, OD 30/11 ~01:20Z) that had no code behind them, built as REAL roads on what exists:
   1. «NGỰ Y CHĂM THAI»: the court physician S.court.ty (j10, a named person; jthaiy) cares for a KNOWN pregnancy until birth. Tốn: bạc once
      (BAL.pgRd.care.costM × the paid pulse price BAL.thy.cost[rank]). Được: natural miscarriage odds × riskX (j8 pregMonthP reads pgCareX).
      Mất: he can be BOUGHT — by a rival who bribed the court physician (jthaiy bribedBy), by a j70 «Hại thai» plot through the physician
      (route "ty"), or by the most hostile rival paying him off here (buyP a month; she writes a «tycare» deed = Mưu hại tính mạng, real proof).
      A bought physician makes it worse (× badX). Her Tai mắt may notice (seeP per eye). NPC consorts hire the same care (npcP; law 1), and the
      same rivals (her through her own j70 plot) can buy theirs.
   2. «TỘI KHI QUÂN» for hiding: whoever finds a hidden pregnancy before it is announced (the mạch án leaked by a bribed physician, seen at
      Thái y viện, a reader of the Kính sự phòng book, the belly showing while still hidden, her Tai mắt on an NPC) — the hider gets a real deed
      «hidepreg» (charge «kq» Khi quân giấu thai, BAL.charge.C.kq, tier vừa) and the finder holds that charge's pieces (chNeed). Accusing, the
      defence, the punishment = the one charge pipeline (jcharge chReady / chPunish / jaccw), same for every consort (law 1).
   3. «GIỮ BÍ MẬT CHA»: a hidden pregnancy is not checked against the Kính sự phòng book (j22 affairMonth gate: only a foe who read the book —
      jcycle cyKnows); the father of an NPC's child is a j78 secret («father») her Tai mắt can learn → pieces of Tư thông (BAL.pgRd.father.ev),
      used through the existing «Dùng chứng cứ» roads (Tố giác / Uy hiếp / Bán chứng cứ).
   ============================================================================================================================================ */
(function(){
const C=()=>BAL.pgRd.care;
function pgDoc(){return S&&S.court&&S.court.ty||null}
function pgDocN(){const c=pgDoc();try{if(c&&c.name&&(typeof k61Named!=="function"||k61Named(c)))return `thái y ${c.name}`}catch(e){}return "thái y"}
function pgRk(p){try{return Math.max(0,Math.min(7,typeof rkOf==="function"?rkOf(p):p.rank|0))}catch(e){return 0}}
function pgCareCost(p){p=p||S;return Math.round(BAL.thy.cost[pgRk(p)]*C().costM)}
/* the honest care state: hired for THIS pregnancy (pregWk), the pregnancy still on */
function pgCareOn(p){return !!(p&&p.preg&&!p.fake&&p.pgCare&&p.pgCare.w===p.pregWk)}
/* who bought the physician who cares for p (a real person), or null */
function pgCareBuyer(p){if(!pgCareOn(p))return null;const z=p.pgCare;
 if(z.bad!=null){const b=byKey(z.bad);if(b&&(b===S?!S.dead:b.alive!==false&&!b.out))return b;z.bad=null}
 try{const pl=(S.j70&&S.j70.pl)||[];const tk=p===S?"me":p.id;const x=pl.find(q=>!q.end&&q.m==="musk"&&q.r==="ty"&&String(q.t)===String(tk));if(x){const a=x.a==="me"?S:RV(x.a);if(a)return a}}catch(e){}
 if(p===S){try{const b=typeof thyBribedBy==="function"?thyBribedBy(S):null;if(b)return b}catch(e){}}
 return null}
/* j8 pregMonthP: the natural miscarriage odds × this (1 when no care) */
function pgCareX(p){if(!pgCareOn(p))return 1;return pgCareBuyer(p)?C().badX:C().riskX}
function pgXw(x){return x<=.34?"còn một phần ba":x<=.5?"còn một nửa":x<=.75?"còn ba phần tư":"giảm bớt"}
function pgCanCare(p){p=p||S;return !!(p&&p.preg&&!p.fake&&!p.hidden&&!p.pregUnk&&!p.out&&!pgCareOn(p)&&pgDoc()&&p.preg<=pregTermM()&&!(p===S&&typeof isSrv==="function"&&isSrv()))}
/* the text of the road (one builder: the j75 card's Nặng button and the Hành sự act read it) */
function pgCareG(){return `${pgDocN()} chăm thai: rủi ro động thai ${pgXw(C().riskX)}`}
function pgCareR(){return `ông bị mua chuộc thì thai dễ sảy (${chanceW(C().buyP)} mỗi tháng)`}/* the odds word is a monthly roll (BAL.pgRd.care.buyP) */
function pgCareX2(act){return `được: ${pgCareG()} · ${act?"kèm":"mất"}: ${pgCareR()}`}
/* ONE BUTTON, MANY REAL RESULTS (law 2, OD L2732/L2733): each visit of the honest physician picks ONE real result that can happen now */
function pgCareVisit(p){if(!pgCareOn(p)||pgCareBuyer(p))return"";const me=p===S,W=me?"ngươi":p.name;const R=[];
 if(!p.anthai)R.push(()=>{p.anthai=1;return `kê thang an thai cho ${W}: tháng này rủi ro động thai giảm thêm một nửa`});
 if((p.suc||0)<100)R.push(()=>{const a=p.suc||0;ap(p,{suc:C().suc});return `bồi bổ khí huyết cho ${W}: Sức ${a} → ${p.suc}`});
 /* E2-N3-THAI-3 (RV-E2-9 FAIL 1): the chest search is the ONE Giữ thai search (jgthai gtSoat), never a second copy here */
 const bad=typeof gtSoatL==="function"?gtSoatL(p).filter(e=>e.by):[];
 if(bad.length)R.push(()=>gtSoat(p,bad[0]));
 if(!R.length)return"";const t=R[Math.floor(Math.random()*R.length)]();return t}
/* q (E2-N3-THAI-3): the caller (jgthai gtNgy, the Vừa «ngự y chăm thai» variant) writes the one line; returns the first visit's result */
function pgCareStart(p,q){p=p||S;if(!p.preg)return"";p.pgCare={w:p.pregWk,at:wk()};
 if(p===S){try{const c=pgDoc();if(c&&typeof k61Know==="function")k61Know(c,"",true,2)}catch(e){}}
 const v=pgCareVisit(p);if(q)return v;
 if(p===S){const D=pgDocN().replace(/^./,c=>c.toUpperCase());const t=`${D} nhận chăm thai cho ngươi đến ngày sinh: rủi ro động thai ${pgXw(C().riskX)}.${v?` Ngay hôm ấy ông ${v}.`:""}`;log(t);return t}
 return ""}
window.pgCareX=pgCareX;window.pgCareOn=pgCareOn;window.pgCareBuyer=pgCareBuyer;window.pgCareCost=pgCareCost;window.pgCareX2=pgCareX2;window.pgCareG=pgCareG;window.pgCareR=pgCareR;window.pgCareStart=pgCareStart;window.pgCanCare=pgCanCare;window.pgDocN=pgDocN;window.pgXw=pgXw;

/* what a holder really gained (jcharge evA: a found item may be a piece OR a witness, law 6a): «N chứng cứ» / «N nhân chứng» */
function pgGain(h,t,n,c){const e0=evG(h,t);let got=0;try{got=evA(h,t,n,c)}catch(e){}/* E2-NIGHT-FLOW-2 (law 6a): c = the charge these pieces prove (jcharge one evidence write); without it a holder's older deed (e.g. tư thông) took them */const d=evG(h,t)-e0,w=Math.max(0,got-d);
 return [d>0?`${d} chứng cứ`:"",w>0?`${w} nhân chứng`:""].filter(Boolean).join(" và ")}
/* ---------- 2. KHI QUÂN: a hidden pregnancy found out ---------- */
function pgKqOn(p){return !!(p&&p.preg&&!p.fake&&p.pregWk!=null)}
/* f found that p hid her pregnancy (how: a short real cause). Writes the deed once per pregnancy, gives f the pieces, tells her. */
function pgKqFound(p,f,how){if(!S||!pgKqOn(p)||!f||f===p)return"";if(f!==S&&(f.alive===false||f.out))return"";if(p===S&&S.dead)return"";
 try{deedOnce(p,"kq:"+p.pregWk,"hidepreg",null,"giấu long thai, khi quân")}catch(e){return""}
 p.kqBy=p.kqBy||{};const fk=key(f);if(p.kqBy[fk]===p.pregWk)return"";p.kqBy[fk]=p.pregWk;
 if(p===S)S.pgHW=0;const got=pgGain(f,p,chNeed(p,"kq"),"kq")||"chưa đủ chứng cứ";
 let t="";if(p===S)t=`<span class="r">${f.name} ${how} — biết ngươi giấu thai: tội khi quân giấu thai (${chTierN(S,"kq")}), ${f.name} nắm ${got}.</span>`;
 else if(f===S)t=`Ngươi ${how}: ${p.name} giấu thai — tội khi quân giấu thai (${chTierN(p,"kq")}), ngươi nắm ${got}.`;
 if(t){try{log(t)}catch(e){}}return t}
window.pgKqFound=pgKqFound;window.pgGain=pgGain;window.pgCareVisit=(p)=>pgCareVisit(p);window.pgBuyOne=(p)=>pgBuyOne(p);window.pgNpcCare=(v)=>pgNpcCare(v);
/* the found-out moments: a note written while her pregnancy just stopped being hidden (jthaiy leak / seen at Thái y viện), the book reader (jcycle) */
if(typeof noteAdd==="function"){const n0=noteAdd;noteAdd=function(id,t){const was=!!(S&&S.preg&&S.pgHW&&!S.pgAnn);const r=n0.apply(this,arguments);
 try{if(was&&S.preg&&!S.hidden&&/thai/.test(String(t||""))){const f=RV(id);if(f){S.pgHW=0;pgKqFound(S,f,/Thái y viện/.test(String(t))?"thấy ngươi sang Thái y viện":"đọc được mạch án của ngươi qua thái y")}}}catch(e){console.error("pgKq note",e)}return r};window.noteAdd=noteAdd}
/* belly showing while still hidden (j8 pregMonthP): proof for the most hostile consort; also keeps S.pgHW (hidden last time we looked) */
if(typeof pregMonthP==="function"){const m0=pregMonthP;pregMonthP=function(p){const hid=!!(p&&p.preg&&p.hidden&&!p.fake),wk0=p&&p.pregWk;const r=m0.apply(this,arguments);
 try{if(hid&&p.preg&&!p.hidden&&p.pregWk===wk0&&!(p===S&&S.pgAnn)){const L=(p===S?liveRivals(true):[S].concat(liveRivals(true))).filter(x=>x&&x!==p&&(x===S?!S.dead:x.alive&&!x.out));
  const O=L.map(x=>[x,x===S?0:hostility(x,p)]).filter(x=>x[0]===S||x[1]>=netTh(x[0],"host")).sort((a,b)=>b[1]-a[1]);/* she is offered the proof of an NPC as much as a foe is (two-way) */
  const f=O.length?O[0][0]:null;if(f&&roll(BAL.pgRd.kq.bellyP))pgKqFound(p,f,p===S?"thấy bụng ngươi đã lộ mà ngươi chưa từng báo tin":`thấy bụng ${p.name} đã lộ mà nàng chưa từng báo tin`)}
  if(p===S&&!S.hidden)S.pgHW=0}catch(e){console.error("pgKq belly",e)}return r};window.pregMonthP=pregMonthP}
/* her Tai mắt learn an NPC's secret (j78 intelAdd): a hidden pregnancy → Khi quân pieces; the true father → Tư thông pieces */
if(typeof intelAdd==="function"){const i0=intelAdd;intelAdd=function(v,f){const r=i0.apply(this,arguments);try{if(v&&v!==S&&f){
  if(f.k==="preg"&&v.hidden)pgKqFound(v,S,"nhờ tai mắt biết");
  if(f.k==="father"&&v.preg&&v.trueFather){v.fsBy=v.fsBy||{};if(v.fsBy.me!==v.pregWk){v.fsBy.me=v.pregWk;const g=pgGain(S,v,BAL.pgRd.father.ev,chOfDeed("tryst"));if(g)log(`Tai mắt biết cha thật của thai trong bụng ${v.name}: ngươi nắm thêm ${g} (tư thông).`)}}}}catch(e){console.error("pg intel",e)}return r};window.intelAdd=intelAdd}

/* ---------- monthly (host only in co-op: rivalsMonth) ---------- */
function pgBuyOne(p){/* the most hostile rival with the bạc pays off the physician who cares for p */
 if(!pgCareOn(p)||pgCareBuyer(p))return"";const L=liveRivals(true).filter(x=>x&&x!==p&&x.alive&&!x.out&&!x.coop&&(x.bac||0)>=C().buyBac);
 const O=L.map(x=>[x,hostility(x,p)]).filter(x=>x[1]>=netTh(x[0],"host")).sort((a,b)=>b[1]-a[1]);if(!O.length)return"";const a=O[0][0];
 if(!roll(C().buyP))return"";ap(a,{bac:-C().buyBac});p.pgCare.bad=key(a);try{deedAdd(a,"tycare",p,null,`mua chuộc thái y chăm thai cho ${p===S?S.name:p.name}`)}catch(e){}
 try{const D=pgDoc();if(D){D.af=D.af||{};D.af[a.id]=Math.max(D.af[a.id]||0,BAL.thy.bribeAf)}}catch(e){}
 if(p===S){const e=typeof eyes==="function"?eyes(S):0;if(e>0&&roll(Math.min(C().seeCap,C().seeP*e)))return `<span class="r">Tai mắt báo: ${pgDocN()} chăm thai cho ngươi vừa nhận bạc của ${a.name}.</span> `}
 return ""}
/* law 1: an NPC consort hires the same care = the same Vừa «ngự y chăm thai» variant of her Giữ thai set (jgthai gtNgy) */
function pgNpcCare(v){if(!pgCanCare(v)||(v.bac||0)<pgCareCost(v)||!roll(C().npcP))return"";ap(v,{bac:-pgCareCost(v)});if(typeof gtNgy==="function")gtNgy(v);else pgCareStart(v);return""}
if(typeof rivalsMonth==="function"){const r0=rivalsMonth;rivalsMonth=function(){let r=r0.apply(this,arguments);try{if(S&&!S.dead){let e="";
  for(const v of liveRivals(true))if(!v.coop){e+=pgNpcCare(v);e+=pgBuyOne(v)}
  if(!S.out)e+=pgBuyOne(S);
  /* the monthly care visit: one real result from the pool (her line in the month news; NPCs silently) */
  for(const v of liveRivals(true))if(!v.coop)pgCareVisit(v);
  if(!S.out){const t=pgCareVisit(S);if(t){const L=`${pgDocN().replace(/^./,c=>c.toUpperCase())} sang chăm thai: ${t}.`;try{log(L)}catch(x){}e+=L+" "}}
  /* the book reader (jcycle cyRead) guessed her hidden pregnancy: a real finding */
  if(S.preg&&S.hidden&&!S.pregUnk)for(const v of liveRivals(true))if(v.cyKnowMe!=null&&v.cyKnowMe===S.pregWk)pgKqFound(S,v,"tra sổ Kính sự phòng");
  if(e)r=(r||"")+e}}catch(e){console.error("pregroads month",e)}return r};window.rivalsMonth=rivalsMonth}
/* S.pgHW = her pregnancy was hidden when the week began; S.pgAnn = she announced it herself (j75 pregAnnRoad go) */
if(typeof endTurn==="function"){const e0=endTurn;endTurn=function(){try{if(S&&!S.dead){S.pgHW=S.preg&&S.hidden&&!S.fake&&!S.pregUnk?1:0;if(!S.preg)S.pgAnn=0}}catch(e){}return e0.apply(this,arguments)};window.endTurn=endTurn}
})();
