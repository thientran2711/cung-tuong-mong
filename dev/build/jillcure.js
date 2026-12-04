/* ================= jillcure: ILLNESS WITH A CURE ROAD (worker ILLNESS-CURE, MAIN 182; Foreman E 23:36Z, robot R2-greedy-5 b1096) =================
   Fault: «Lao phổi · nặng» (her status chip) opened a card with only «Lui» while Sức read 91–95, then «nguy kịch, không qua khỏi».
   Roots: (1) the chip had no explain text → a bare card; (2) the Hành sự door «Bắt mạch, chữa bệnh» hid the cure behind the pulse-reading
   roads (jone tier fix); (3) turning nặng / nguy kịch was only a log line, no card; (4) Sức never reads illness, so a full Sức looked safe;
   (5) jbal2 / jmort rolled death in the same month the illness turned nguy kịch (no month to act).
   This module: ONE illness card (the door's tier card, kit DOOR.card / kitHand) with the honest monthly danger line in words, opened by
   the status chip, by the door, and once by itself when the illness turns nặng or nguy kịch; NPCs take the same roads at the same prices (law 1).
   r3 (MAIN 185): Q1 the illness caps Sức tối đa by stage (BAL.illCure.sucCap, everyone); Q3 a child illness gives a sign before it can kill
   (j8 kidIllHit, BAL.kidIll): her child's card «<con> lâm bệnh» opens by itself with the odds and the roads in words (bạc «Xin thuốc» · Sủng
   «Cầu xin ngự y» · Sức «Thức trông»); NPC mothers take the same roads (jagacts2 kidAsk / kidWatch). Scan: dev/tools/kid-illness-scan.js.
   r4 (MAIN 186, Foreman F s21g): a MILD illness was HUD-only — the card now opens by itself the moment she falls ill (every catchIll path,
   any illness, nhẹ included); a cung nữ had no illness chip (j42 srvHud2), no road and false month odds → chip + Tĩnh dưỡng / Tự bốc thuốc /
   Sang Thái y viện xin thuốc + the true line (her illness neither heals nor worsens by itself). Scan: dev/tools/illness-sign-scan.js.
   Numbers: BAL.illCure (jbal2), BAL.kidIll, BAL.ag.cx2, BAL.odb.j13, BAL.illDie, BAL.mort (law 4). Words: chanceW (kèm risk words, j1). */
(function(){if(typeof illOf!=="function"||typeof ILL!=="object")return;
const IC={opened:0,alarm:0,npc:0};window.IC=IC;
const cl=(n)=>Math.max(0,Math.min(100,n));
/* Q1 (MAIN 185, r3): an illness CAPS Sức tối đa by its stage (BAL.illCure.sucCap; everyone, law 1), so the Sức she reads matches the danger.
   The jmort «mort» decline keeps its own words (no cap here). Every Sức clamp already reads sucCap (jkh), so wrapping it reaches them all. */
function illSucCap(p){const i=illOf(p);if(!i||i.mort)return 100;const C=BAL.illCure.sucCap;return C&&C[i.st]!=null?C[i.st]:100}
IC.sucCap=illSucCap;
if(typeof sucCap==="function"){const s0=sucCap;sucCap=function(p){const c=s0.apply(this,arguments);try{return Math.min(c,illSucCap(p))}catch(e){return c}};window.sucCap=sucCap}
const fit=p=>{try{if(p&&typeof p.suc==="number"){const c=sucCap(p);if(p.suc>c)p.suc=c}}catch(e){}};IC.fit=fit;
/* the cap bites the moment the illness comes or worsens (not only at the next Sức change) */
/* r4 (MAIN 186, Foreman F s21g «Tâm bệnh · nhẹ» on the HUD only): the moment SHE falls ill — any illness, any path (j13 month, jemoact mood,
   jmort grief / age, jkh, jweather, jworld …, all through catchIll) — her card opens by itself once (illAlarm, when the screen is free), mild included */
if(typeof catchIll==="function"){const c0=catchIll;catchIll=function(p){const had=!!illOf(p);const r=c0.apply(this,arguments);fit(p);
 try{if(p===S&&!had&&!S.dead&&illOf(S)){S.illAlarm=1;S.illNew=1/* NOTICE-FIX-W row 11: the first card is the Thái y naming it */;IC.alarm++;IC.fell=(IC.fell||0)+1}}catch(e){}return r};window.catchIll=catchIll}
/* the Sức tối đa row of the Sức help panel says why it is low */
try{if(typeof HXNOW==="object"&&typeof HXNOW.suc==="function"){const h0=HXNOW.suc;HXNOW.suc=function(){const R=h0.apply(this,arguments);try{if(R&&S&&illSucCap(S)<100){const r=R.find(x=>x[0]==="Sức tối đa");if(r)r[1]=`${r[1]} · vì ${illName(S).toLowerCase()}`}}catch(e){}return R}}}catch(e){}
/* the real monthly odds of an untreated illness (the same rolls as j13 illMonthP + jbal2 + jmort) */
function illMonthOdds(p){const i=illOf(p);if(!i)return null;const d=ILL[i.k];let c=0;try{c=careOdds(p)}catch(e){}
 const cure=cl(BAL.odb.j13.rbIllMonthP+c-(d.slow?BAL.illCure.slow:0))/100;
 const worse=i.st<3?(1-cure)*cl(BAL.odb.j13.rbIllMonthP_2-c/2)/100:0;
 const D3=BAL.illCure.die3,a=d.die?cl(D3*d.die)/100:0,b=d.die&&BAL.illDie?cl(D3*d.die*BAL.illDie)/100:0;let g=0;
 try{const M=BAL.mort,ag=typeof ageOf==="function"?ageOf(p):0;if(M&&M.on!==false&&M.dieAge&&d.die&&ag>M.dieAge[0])g=cl(M.dieAge[2]*d.die*(ag-M.dieAge[0])/M.dieAge[1])/100}catch(e){}
 const die3=(1-cure)*(1-(1-a)*(1-b)*(1-g));
 return{cure:Math.round(cure*100),worse:Math.round(worse*100),die3:Math.round(die3*100),deadly:!!d.die}}
IC.odds=illMonthOdds;
/* E2-REPEAT-2: her monthly death chance (%) from nguy kịch on the road she is on (st = the stage to read it at, default hers now; 0 below nguy kịch):
   a cung nữ = jface fxIllMonth (not cured × BAL.illCure.die3 × d.die, the NPC maids' roll); else j13 illMonthOdds die3 */
function illDieMo(p,st){const i=illOf(p);if(!i)return 0;const d=ILL[i.k];if(!d||!d.die)return 0;if((st||i.st)<3)return 0;
 try{if(p===S&&typeof isSrv==="function"&&isSrv()){let c=0;try{c=careOdds(p)}catch(e){}const cure=cl(BAL.odb.jface.rbFxIllMonth+c-(d.slow?BAL.illCure.slow:0));return Math.round((100-cure)*cl(BAL.illCure.die3*d.die)/100)}}catch(e){}
 if(st&&st!==i.st){const s0=i.st;i.st=st;try{return illMonthOdds(p).die3}finally{i.st=s0}}return illMonthOdds(p).die3}
IC.dieMo=illDieMo;window.illDieMo=illDieMo;
/* the danger line she reads on the illness card (words only, law 7) */
function illDanger(p){const i=illOf(p);if(!i)return"";const d=ILL[i.k];
 if(i.mort)return `${illName(p)}. Thái y nói mạch yếu dần; thuốc thang chỉ giữ được thêm ít lâu.`;
 const o=illMonthOdds(p);if(!o)return"";const P=[`${illName(p)}.`];
 const cap=illSucCap(p),capW=cap<100?`Còn bệnh thì Sức tối đa chỉ ${cap}.`:"";
 /* r4: a cung nữ is left out of the monthly illness roll (j42 srvIllWorld): her illness neither heals nor worsens by itself — say so, not month odds */
 /* E2-REPEAT (illness note, law 6): a cung nữ IS in the fx monthly roll (jface fxIllMonth: «Ngươi: kiết lỵ trở nặng») — the line prints that road's true odds */
 try{if(p===S&&typeof isSrv==="function"&&isSrv()){let c=0;try{c=careOdds(p)}catch(e){}const cure=cl(BAL.odb.jface.rbFxIllMonth+c-(d.slow?BAL.illCure.slow:0)),worse=i.st<3?Math.round((100-cure)*cl(BAL.odb.jface.rbFxIllMonth_2-c/2)/100):0;
  P.push(`Thân cung nữ không ai lo thuốc thang: không chữa, mỗi tháng tự khỏi: ${chanceW(cure)}${i.st<3?` · trở ${STG[i.st+1]}: ${chanceW(worse)}`:""}.`);
  /* E2-REPEAT-2 (foreman ruling): the fx road now really kills her (jface, as NPC maids) — the line is true and prints that road's monthly odds */
  if(d.die)P.push(i.st>=3?`Nguy kịch thì có thể không qua khỏi; mỗi tháng không qua khỏi: ${chanceW(illDieMo(p))}.`:`Đến lúc nguy kịch, mỗi tháng không qua khỏi: ${chanceW(illDieMo(p,3))}.`);
  if(capW)P.push(capW);P.push(`Phải tự chạy chữa.`);return P.join(" ")}}catch(e){}
 if(!o.deadly){P.push(`Bệnh này không nguy đến tính mạng, nhưng còn bệnh thì mỗi tháng hao Sức. Không chữa, mỗi tháng tự khỏi: ${chanceW(o.cure)}.`);if(capW)P.push(capW);return P.join(" ")}
 if(i.st<3)P.push(`Không chữa, mỗi tháng tự khỏi: ${chanceW(o.cure)} · trở ${STG[i.st+1]}: ${chanceW(o.worse)}.`);
 P.push(i.st>=3?`Mỗi tháng không qua khỏi: ${chanceW(o.die3)}.`:`Đến lúc nguy kịch, mỗi tháng không qua khỏi: ${chanceW(o.die3)}.`);
 P.push(`${capW?capW+" ":""}Nghỉ ngơi không giữ được mạng; phải chạy chữa.`);return P.join(" ")}
/* ILL-ROOT (OD 29/11 ~23:05Z, MAIN rule 2): an illness born of her mood or her life keeps its ROOT (i.root: so · buon · ghen from jemoact,
   sung · out from j13, tang from jmort); the card names the root, says whether it is still there (it brings the illness back after a cure),
   and the roads that remove it. Short form (illRootW) for NPC lines. Numbers: BAL.ea.ext.wk, BAL.illCure.root.sung, BAL.mort.griefMo (law 4). */
const ROOT_W={so:"lo âu kéo dài",buon:"buồn khổ kéo dài",ghen:"ghen tuông kéo dài",sung:"bị lạnh nhạt lâu ngày",out:"cảnh lãnh cung",tang:"tang con"};
function illRootW(p){const i=illOf(p);return i&&ROOT_W[i.root]?`do ${ROOT_W[i.root]}`:""}
function illRoot(p){const i=illOf(p);if(!i||!ROOT_W[i.root])return"";const g=i.root,me=p===S,P=[`Gốc bệnh: ${ROOT_W[g]}.`];
 if(g==="so"||g==="buon"||g==="ghen"){const X=typeof eaRootInfo==="function"?eaRootInfo(p,g):null;const wk=X?X.wk:BAL.ea.ext.wk;
  const fw={so:"lo âu",buon:"buồn",ghen:"ghen"}[g];
  P.push(`Còn ${fw} đến cực độ ${wk} tuần liền thì lại mắc, dù đã chữa khỏi.`);
  if(me&&X&&X.still!=null)P.push(X.still?`Lòng ngươi lúc này vẫn ${String(X.band).toLowerCase()}: chữa khỏi rồi vẫn dễ tái phát.`:`Lòng ngươi lúc này đã dịu: khỏi rồi thì không tái phát vì ${fw}.`);
  const A=(X&&X.acts||[]).slice(0,3).map(n=>`«${n}»`);
  P.push(`Dứt gốc: giữ lòng bình thản${A.length?` — trút lòng cho nguôi ${fw} (${A.join(", ")})`:""}, hay làm việc vui cho tâm trạng lên${i.k==="matngu"?"; thái y có phương hương an thần thì nên nhận dùng":""}.`)}
 else if(g==="sung"){const n=BAL.illCure.root.sung;P.push(`Sủng còn dưới ${n} thì dễ mắc lại.`);if(me)P.push(S.sung<n?`Sủng ngươi lúc này ${S.sung}: chữa khỏi rồi vẫn dễ tái phát.`:`Sủng ngươi đã từ ${n} trở lên: không tái phát vì bị lạnh nhạt.`);P.push(`Dứt gốc: được Hoàng thượng để mắt lại (Sủng từ ${n} trở lên).`)}
 else if(g==="out"){P.push(`Còn ở lãnh cung thì dễ mắc lại.`);if(me&&!S.out)P.push(`Ngươi đã ra khỏi lãnh cung: không tái phát vì cảnh ấy.`)}
 else if(g==="tang"){const m=BAL.mort.griefMo;P.push(`Trong ${m} tháng sau ngày mất con, lòng đau dễ sinh bệnh lại.`);if(me&&S.mortGrief>0)P.push(`Còn ${S.mortGrief} tháng nữa nỗi đau mới nguôi.`)}
 return P.join(" ")}
IC.root=illRoot;IC.rootW=illRootW;window.illRoot=illRoot;window.illRootW=illRootW;
/* the root line rides on the danger line (the door card + the chip card + the alarm all read illDanger) */
{const d0=illDanger;illDanger=function(p){const h=d0.apply(this,arguments);try{const r=illRoot(p);return r?`${h} ${r}`:h}catch(e){return h}}}
IC.danger=illDanger;window.illDanger=illDanger;
const DOOR_K="hs-thaiy";
/* the deck door row (DOOR.D: Hành sự doors; DOOR.byK reads only the talk doors DOOR.T) */
const doorRow=()=>{try{return typeof DOOR==="object"&&DOOR?((DOOR.D||[]).find(r=>r.k===DOOR_K)||(DOOR.byK&&DOOR.byK(DOOR_K))||null):null}catch(e){return null}};
/* the door card line: while she is ill, the danger line stands where «Chọn mức.» stood (the same card from the Hành sự door) */
if(typeof DOOR==="object"&&DOOR&&DOOR.card){const c0=DOOR.card;DOOR.card=function(t,h,rows,who){try{const r=doorRow();if(r&&t===r.n&&S&&illOf(S))h=`${illSeenD()} Chọn mức.`}catch(e){}return c0.call(this,t,h,rows,who)}}
/* NOTICE-FIX-W (notice-seq row 11, owner: sign → Thái y → cure): the first card after the sign (j13 ILLSIGN) opens with the physician naming the illness */
/* the Thái y line + the danger line without its own name sentence (the physician already named it) */
function illSeenD(){const a=illSeen();const d=illDanger(S);return a?a+d.replace(/^[^.]*\.\s*/,""):d}
function illSeen(){try{if(!S||!S.illNew||!illOf(S))return"";delete S.illNew;const d0=typeof docName==="function"?docName():"Thái y",d=/^Thái y/.test(d0)?d0:"Thái y "+d0;return `${d} bắt mạch xong, tâu: ngươi mắc ${illName(S).toLowerCase()}. `}catch(e){return""}}
/* the cure cards stand in the deck as soon as she falls ill (a mid-buổi illness waited for the next deal before).
   r4 (law 11, life family): a cung nữ (isSrv) had NO cure road (srvCards holds none → a bare notice). She has the roads a servant really has:
   Tĩnh dưỡng (nhẹ, no cost) · Tự bốc thuốc (nhẹ, Y thuật) · Sang Thái y viện xin thuốc (vừa, Sức) — no bạc road, so law 2 needs no match;
   she cannot summon a thái y nor plead with Sủng (no consort rank). Same BAL.illCure odds as hers (law 4). */
const SRV_WAYS=/^(Tĩnh dưỡng|Tự bốc thuốc|Sang Thái y viện xin thuốc)$/;
function illList(){const L=illCards();try{if(typeof isSrv==="function"&&isSrv())return L.filter(c=>c&&SRV_WAYS.test(c.n))}catch(e){}return L}
IC.srvWays=SRV_WAYS;
if(typeof srvCards==="function"){const s0=srvCards;srvCards=function(){const X=s0.apply(this,arguments);try{if(S&&illOf(S)&&Array.isArray(X))for(const c of illList())if(c&&!X.some(a=>a&&a.n===c.n)){c.dom="";X.push(c)}}catch(e){console.error("srv ill cards",e)}return X};window.srvCards=srvCards}
function illDeck(){if(!S||!illOf(S)||!Array.isArray(deck)||typeof illCards!=="function")return;try{for(const c of illList()){if(!c)continue;const a=deck.find(a=>a&&a.n===c.n);
 /* E2-REPEAT-2: a road already in the deck takes the fresh line + odds (the stage may have changed since the buổi began: nặng → nguy kịch adds the death risk) */
 if(!a)deck.push(c);else{if(c.x!=null)a.x=c.x;if(c.oi!=null)a.oi=c.oi}}}catch(e){console.error("illDeck",e)}}
IC.deck=illDeck;
/* ONE illness card: the door's tier rows (ONE.tierRows: nhẹ · vừa · nặng, one way per tier by the ONE pick) over the deck cards; every row runs act(i) */
function illOpen(){if(!S||S.dead||!illOf(S)||(typeof Q!=="undefined"&&Q.length))return false;IC.opened++;
 const r=doorRow();
 if(r&&typeof ONE==="object"&&ONE&&ONE.tierRows){illDeck();
  const L=[];deck.forEach((a,i)=>{if(!a||!r.re||!r.re.test(String(a.n||"")))return;let why="";try{why=String(cardWhy(a)||"")}catch(e){}
   let k=1;try{k=cardCost(a)}catch(e){}const ok=!a.done&&!a.lock&&!why&&can(k)&&(typeof canPay!=="function"||canPay(a));
   if(!ok)why=why||(a.lock&&a.t)||(typeof canPay==="function"&&!canPay(a)?"không đủ bạc":"")||(typeof whyTime==="function"?whyTime(k):"")||"chưa làm được lúc này";
   let x="";try{x=optLine(a)}catch(e){}x=x||a.x||"";/* the same kit line as jone deckM (main E-GAIN3-LIVE optLine) */
   L.push({id:"d:"+a.n,n:a.n,a,x,off:!ok,why:ok?"":why,cost:k,go:()=>{setTimeout(()=>{try{act(i)}catch(e){console.error("illOpen way",e)}},0)}})});
  const R=ONE.tierRows(r,L,"me");
  if(R.length){const sd=t=>[S.turn||0,S.buoi||0,"me",r.k,t||""].join(":");
   const rows=R.map(x=>{const o={n:x.n,x:x.x,c:x.c,hint:x.hint,ddoor:1,go:()=>{const m=ONE.pick(r,x.T,sd(x.t));if(m)ONE.runM(r,m,x.T,x.t)}};if(x.off)o.off=x.off;return o});/* same row shape as jone deckTap (main) */
   let wh=null;try{wh=typeof pMe==="function"?pMe():null}catch(e){}DOOR.card(r.n,"",rows,wh);try{showModal()}catch(e){}return true}}
 /* no deck road here (cung nữ life …): the honest card alone */
 Q.unshift({t:illName(S),h:`<p>${illSeenD()}</p>`});try{showModal()}catch(e){}return true}
IC.open=illOpen;window.illOpen=illOpen;
/* her status chip (hud2 «data-hx=ill», top bar «data-k3=ill»): the illness card, never a bare «Lui» */
window.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest('[data-hx="ill"],[data-k3="ill"]');if(!b)return;e.stopImmediatePropagation();e.preventDefault();
 try{if(typeof Q!=="undefined"&&Q.length)return;illOpen()}catch(x){console.error("ill chip",x)}},true);
/* the alarm: the month her illness turns nặng or nguy kịch, the card opens by itself once (when the screen is free) */
if(typeof illMonth==="function"){const m0=illMonth;illMonth=function(){const i0=S&&illOf(S);const st0=i0?i0.st:0;
 const k0={};try{for(const k of (S&&S.kids)||[])if(k.alive&&illOf(k))k0[k.name]=k.ill.st}catch(e){}
 const ev=m0.apply(this,arguments);
 try{const i=S&&!S.dead&&illOf(S);if(i&&i.st>=2&&i.st>st0){S.illAlarm=1;IC.alarm++}}catch(e){}
 /* her child with an illness of the ILL book (jface): the card the month it comes or worsens (nhẹ → nặng → nguy kịch; death only from nguy kịch, a month later) */
 try{if(S&&!S.dead)for(const k of S.kids||[]){const j=k.alive&&illOf(k);if(j&&j.st>(k0[k.name]||0)){S.kidAlarm=k.name;IC.kidAlarm=(IC.kidAlarm||0)+1}}}catch(e){}
 return ev};window.illMonth=illMonth}
/* ---------- CHILD ILLNESS (MAIN 185 Q3, r3): the sign before a child illness can kill = this card (her own child), the roads in words, the odds in words ---------- */
function kidDieP(p,k){const H=BAL.kidIll.hit;const doc=p===S?S.doctor:(p&&p.doctor);let n=0;for(let r=0;r<H.r;r++){const d=H.lo+r;if((doc?Math.round(d/2):d)>=k.hp)n++}return n/H.r}
function kidDanger(k){if(!k||!k.alive)return"";const K=BAL.kidIll,X=BAL.ag.cx2,P=[];
 const j=illOf(k);
 if(j){const d=ILL[j.k];const c=careOdds(k),cure=cl(BAL.odb.jface.rbFxIllMonth+c-(d.slow?BAL.illCure.slow:0));
  P.push(`${k.name} mắc ${illName(k).toLowerCase()}. Sức khỏe con còn ${k.hp}.`);
  if(!d.die)P.push(`Bệnh này không nguy đến tính mạng. Không chữa, mỗi tháng tự khỏi: ${chanceW(cure)}.`);
  else if(j.st<3)P.push(`Không chữa, mỗi tháng tự khỏi: ${chanceW(cure)} · trở ${STG[j.st+1]}: ${chanceW(Math.round((100-cure)*cl(BAL.odb.jface.rbFxIllMonth_2-c/2)/100))}. Đến lúc nguy kịch thì có thể không qua khỏi.`);
  else P.push(`Mỗi tháng không qua khỏi: ${chanceW(Math.round((100-cure)*cl(BAL.illCure.die3*d.die)/100))}.`)}
 else if(k.kIll){P.push(`${k.name} ${k.kIll.n}. Sức khỏe con còn ${k.hp}.`);
  P.push(`Không chữa, mỗi tháng bệnh trở nặng: ${chanceW(K.worse)}; Sức khỏe con như lúc này thì mỗi tháng không qua khỏi: ${chanceW(Math.round(K.worse*kidDieP(S,k)))}. Sức khỏe con lên ${K.well} là khỏi.`)}
 else return"";
 const R=[`Thái y viện: «Xin thuốc cho ${k.name}» (Tốn bạc ${-X.kidMed.c.bac}) hay «Cầu xin ngự y cho ${k.name}» (Tốn ${spPiece("Sủng","sung",X.kidAsk.c.sung)}), Sức khỏe con +${X.kidMed.up}`,
  `trong cung: «Thức trông ${k.name}» (Tốn Sức ${-X.kidWatch.c.suc}), Sức khỏe con +${X.kidWatch.up}`];
 if(S.arts&&S.arts.y>=X.kidHeal.y)R.push(`«Chữa bệnh cho con» (Y thuật, Tốn Sức ${-X.kidHeal.c.suc}), Sức khỏe con +${X.kidHeal.up}`);
 P.push(`Đường chữa: ${R.join(" · ")}.`);return P.join(" ")}
IC.kidDanger=kidDanger;IC.kidDieP=kidDieP;window.kidDanger=kidDanger;
function kidOpen(n){const k=(S.kids||[]).find(x=>x.alive&&x.name===n);if(!k||!(k.kIll||illOf(k)))return false;Q.unshift({t:`${k.name} lâm bệnh`,h:`<p>${kidDanger(k)}</p>`});IC.kidOpened=(IC.kidOpened||0)+1;try{showModal()}catch(e){}return true}
IC.kidOpen=kidOpen;
function alarmTick(){try{if(!S||S.dead)return;if(S.illAlarm){if(!illOf(S)){delete S.illAlarm}else{if(typeof Q!=="undefined"&&Q.length)return;delete S.illAlarm;illOpen();return}}
 if(S.kidAlarm){if(typeof Q!=="undefined"&&Q.length)return;const n=S.kidAlarm;delete S.kidAlarm;kidOpen(n)}}catch(e){console.error("ill alarm",e)}}
if(typeof render==="function"){const r0=render;render=function(){try{if(S&&illOf(S))fit(S)}catch(e){}const r=r0.apply(this,arguments);try{if(S&&(S.illAlarm||S.kidAlarm))setTimeout(alarmTick,0)}catch(e){}return r};window.render=render}
/* NPCs (law 1): a sick consort (nặng or worse) takes the best road she can pay, at her own prices (the same BAL roads as hers) */
const bestWay=p=>{const B=BAL.illCure;if((p.bac||0)>=B.tyBac)return["ty",{bac:-B.tyBac}];
 if(!p.out&&(p.sung||0)+B.cau.c.sung>=0)return["cau",B.cau.c];if(!p.out&&!p.confined&&(p.suc||0)+B.vien.c.suc>=0)return["vien",B.vien.c];return["rest",{}]};
IC.bestWay=bestWay;
if(typeof illMonthP==="function"){const p0=illMonthP;illMonthP=function(p){let ev="";
 try{const i=p&&p!==S&&p.alive!==false&&!p.dead&&!p.coop&&illOf(p);
  if(i&&!i.mort&&i.st>=2&&(typeof worldOn!=="function"||worldOn())&&roll(BAL.illCure.npc)){const [w,c]=bestWay(p);ap(p,c);const known=typeof illKnown==="function"&&illKnown(p);const nm=illName(p);
   const t=treat(p,w);IC.npc++;(IC.npcW=IC.npcW||{})[w]=(IC.npcW[w]||0)+1;
   if(known&&!illOf(p))ev+=`${p.name} ${w==="ty"?"truyền thái y":w==="cau"?"được ngự y chữa":w==="vien"?"xin thuốc Thái y viện":"tĩnh dưỡng"}, khỏi ${String(nm).split(" · ")[0].toLowerCase()}. `}}catch(e){console.error("ill npc",e)}
 ev+=p0.apply(this,arguments);fit(p);return ev};window.illMonthP=illMonthP}
/* r5 (law 1, Foreman E E-ILL-RATE P2): everyone else who falls ill (jface fxIllMonth: cung nữ · thái giám · ma ma · thái y · thị vệ · quan · hoàng tử / công chúa · children)
   takes a road too, at BAL.illCure.npc % a month from nặng, on the same odds (treat, BAL.illCure.way). Servants have the servant's roads (as her cung nữ life):
   Thái y viện xin thuốc (Sức) or rest — no thái y summons, no Sủng plea. Courtiers with bạc may summon a thái y (ty, bạc). A sick child of an NPC mother:
   the mother takes her kid road (BAL.ag.cx2 kidMed bạc · kidAsk Sủng · kidWatch Sức, her own prices); her child (p === S's) keeps her own card + roads. */
const staffWay=(p,kd)=>{const B=BAL.illCure,srv=(BAL.staffRoad.srv||[]).includes(kd);if(!srv&&(p.bac||0)>=B.tyBac)return["ty",{bac:-B.tyBac}];
 if(!p.confined&&!p.out&&(typeof p.suc!=="number"||p.suc+B.vien.c.suc>=0))return["vien",typeof p.suc==="number"?B.vien.c:{}];return["rest",{}]};
IC.staffWay=staffWay;
const momWay=v=>{const X=BAL.ag.cx2;const can=c=>(typeof agcCan!=="function"||agcCan(v,c))&&!(c.sung<0&&(v.sung||0)+c.sung<0);
 if(can(X.kidMed.c))return["kidMed","vien"];if(!v.out&&can(X.kidAsk.c))return["kidAsk","cau"];if(can(X.kidWatch.c))return["kidWatch","rest"];return null};
IC.momWay=momWay;
IC.staffRoad=function(p,kd,i){try{if(!p||p===S||!i||i.mort||i.st<2||p.coop)return;if(typeof worldOn==="function"&&!worldOn())return;if(!roll(BAL.illCure.npc))return;
  const nm=typeof fxName==="function"?fxName(p):p.name,dn=ILL[i.k].n.toLowerCase(),seen=typeof fxSeen==="function"&&fxSeen(p);
  if(kd==="kid"){const v=KIT_FACEFX.owner(p);if(!v||v===S||v.alive===false||v.coop||typeof kidCure!=="function")return;const m=momWay(v);if(!m)return;const X=BAL.ag.cx2[m[0]];
   if(typeof agcPay==="function")agcPay(v,X.c);kidCure(p,X.up,m[1]);IC.staff++;(IC.staffW=IC.staffW||{})["kid:"+m[0]]=(IC.staffW["kid:"+m[0]]||0)+1;if(seen&&!illOf(p))log(`${v.name} chạy chữa cho ${nm}, khỏi ${dn}.`);return}
  const [w,c]=staffWay(p,kd);if(Object.keys(c).length)ap(p,c);treat(p,w);IC.staff++;(IC.staffW=IC.staffW||{})[w]=(IC.staffW[w]||0)+1;
  if(seen&&!illOf(p))log(`${nm} ${w==="ty"?"mời thái y":w==="vien"?"sang Thái y viện xin thuốc":"tĩnh dưỡng"}, khỏi ${dn}.`)}catch(e){console.error("ill staff",e)}};
IC.staff=0;
})();
