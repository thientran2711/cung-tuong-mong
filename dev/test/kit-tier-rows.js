/* review/kit-tier-rows-r1 — KIT UNIT «tier / door row cost-gain rows» (K-HINT-BAI-GAIN · K-DOOR-CARDROW-SIGN · K-DOOR-ACTCARD-ROWS · Tốn item price).
   Family scan (law 11): EVERY door row the game builds (card mode {r,k} P5–P15 + pop-up mode, every live rival), read on the real face (kitOptFinal):
     T1 every price the row's own line writes under «tốn:» (Đức 4, Bạc 19, Chứng cứ 1, Ân tình 1 …) stands in the face's Tốn row (law 3 / OD 26/11 ~22:02Z)
     T2 no price shows as a gain: a stat the line PAYS never sits in Thành / Được as «<stat> +» (LIVE P12 «Thành: Chứng cứ +», P7 «Thành: Đức +, Bạc +»)
     T3 «nàng nắm N chứng cứ» (the target holds proof on her) never reads «Chứng cứ −» (as if SHE lost proof)
     T4 a rolled row whose line has a «hỏng:» part shows a Bại row on the face, at every hint level (law 3, OD 30/11 ~01:24Z)
     T5 a rolled row whose line has a real «kèm:» part shows a Kèm row (or a sure row its Mất row)
     T7 no stat AMOUNT as digits / number words outside Tốn (OD L2678) · T8 the TARGET's pregnancy / death never as hers (B-RV-2)
     T6 the SENT servant's risk («có khi bị đánh chết: khả năng …») never reads «mất mạng» (her life) on the face
   + unit checks of the kit hint (K-HINT-BAI-GAIN: a word-only gain on failure → «hỏng thì vẫn …» → green Bại chip) and the Tốn item field (tonIt).
   usage: node dev/test/kit-tier-rows.js <url> [shotDir] [WxH]   → exit 1 on any FAIL (SCAN_ONLY=1: print the counts, exit 0 — the before/after table).
   MUTATE=sign → the kitParse «tốn:» rule is undone (T1/T2 must FAIL) · MUTATE=bai → the hint drops the fail clause at lv 0 (T4 must FAIL) · MUTATE=tgt → the target clause spells its numbers (T7 must FAIL). */
const {chromium}=require('./lib/dlgs-off').pw('tap');const [,,URL,SHOT,SZ]=process.argv;const sleep=t=>new Promise(r=>setTimeout(r,t));
const VPS=SZ?[SZ]:['755x1000','1180x820'];
async function run(sz){const [W,H]=sz.split('x').map(Number);const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,serviceWorkers:'block'});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.addInitScript(m=>{window.__KTR_MUT=m},process.env.MUTATE||'');
 await p.goto(URL,{waitUntil:'domcontentloaded'});for(let i=0;i<300;i++){if(await p.evaluate(()=>typeof start==='function'&&!!window.__ctmBuilt).catch(()=>false))break;await sleep(300)}
 await p.evaluate(()=>{window.__bot=1;window.__awoff=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();for(let i=0;i<60&&isSrv();i++)start();window.__nlInner=0;quiet=false});await sleep(1200);
 const R=await p.evaluate(async(shot)=>{const sleep=t=>new Promise(r=>setTimeout(r,t));const C={rows:0,T1:0,T2:0,T3:0,T4:0,T5:0,T6:0,T7:0,T8:0},BAD=[];const U=[];
  const M=window.__KTR_MUT;
  if(M==="sign"){const k0=kitParse;window.kitParse=kitParse=function(x){return k0.call(this,String(x).replace(/(tốn: [^·]*)/g,m=>m.replace(/, ([\p{L}][\p{L} ]{0,20}) (\d+)/gu,", $1 =$2")))}}
  if(M==="tgt"){window.kitTgtW=kitTgtW=function(p){const t=String(p).replace(/(\d+)/g,(m,d)=>kitNumVi(d));return [t,t,t]}}/* T7 must FAIL: the story() path back */
  if(M==="bai"){const h0=kitHint;window.kitHint=kitHint=function(o,m,lv){const r=h0.apply(this,arguments);if(r&&r.hint&&(lv==null?kitHintLevel():lv)===0)r.hint=r.hint.split("; ").filter(x=>!/^hỏng thì/.test(x)).join("; ");return r}}
  const T=e=>(e?e.textContent:"").replace(/\s+/g," ").trim();
  const face=b=>{const o={};b.querySelectorAll('.kb > .kr:not(.kofold)').forEach(r=>{const l=T(r.querySelector('.krl'));o[l]=(o[l]||[]).concat([...r.querySelectorAll('.krv .ef')].map(e=>({t:T(e),c:/\bg\b/.test(e.className)?"g":/\br\b/.test(e.className)?"r":"n"})))});return o};
  const STAT=/^(Đức|Bạc|Sức|Danh|Sủng|Tâm cơ|Chứng cứ|Ân tình|Hồi môn)\s+\d+$/;
  const check=(where,n,x,b,od)=>{C.rows++;const F=face(b);const ton=(F["Tốn"]||[]).map(e=>e.t).join(" | ");const gain=(F["Thành"]||[]).concat(F["Được"]||[]).map(e=>e.t).join(", ");
   const parts=String(x||"").split(/ · (?![^<]*>)/);let lab="";const L={tốn:[],hỏng:[],kèm:[]};for(const s0 of parts){const s=s0.replace(/<[^>]*>/g,"").trim();const m=s.match(/^(tốn|thành|được|hỏng|mất|kèm)\s*:\s*/);if(m){lab=m[1];(L[lab]=L[lab]||[]).push(s.slice(m[0].length))}else if(lab&&L[lab])L[lab].push(s)}
   const paid=[].concat(...L.tốn.map(t=>t.split(/,\s*/))).map(t=>t.trim()).filter(t=>STAT.test(t));
   for(const pc of paid){if(!ton.includes(pc)){C.T1++;BAD.push(`T1 ${where} «${n}»: Tốn lacks «${pc}» (Tốn: ${ton})`)}
    const st=pc.replace(/\s+\d+$/,"");if(new RegExp("(^|, )"+st+" \\+").test(gain)){C.T2++;BAD.push(`T2 ${where} «${n}»: paid «${pc}» shown as gain «${gain}»`)}}
   const all=Object.values(F).flat().map(e=>e.t).join(" ; ");if(/nàng( ta)? (có thể )?nắm \d+ chứng cứ/.test(x)&&!/chứng cứ về (?!ta|ngươi)/.test(x)&&/(^|[\s;,])Chứng cứ −/.test(all)){C.T3++;BAD.push(`T3 ${where} «${n}»: «${all.slice(0,160)}»`)}
   {const dl=String(x).replace(/có khi bị đánh chết[^·]*/g,"");if(/mất mạng/.test(all)&&!KIT_DEADLY.test(dl)){C.T6++;BAD.push(`T6 ${where} «${n}»: the sent servant's death risk read as hers: «${all.slice(0,140)}»`)}}
   /* T7 (B-RV-2 #1, OD L2678 marks only): no stat AMOUNT as digits or number words in any row but Tốn («Sắc giảm năm–mười sáu», «Sức -mười hai», «Danh nàng -ba») */
   {const NW="\\d|một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười";const re=new RegExp("(Sắc|Sức|Danh|Sủng|Đức|Bạc|Tài)( của)?( nàng)?( ta)?\\s*(giảm|tăng|[-−+])\\s?("+NW+")");for(const [l,v] of Object.entries(F)){if(l==="Tốn")continue;const t=v.map(e=>e.t).join(", ");if(re.test(t)){C.T7++;BAD.push(`T7 ${where} «${n}» ${l}: «${t.slice(0,120)}»`)}}}
   /* T8 (B-RV-2 #2): the TARGET's pregnancy / death («(có thai: có thể động thai)», «nàng sảy thai», «nàng không chết») never reads as HERS («Có thai −−», «mất mạng») */
   {const tl=String(x).replace(/<[^>]*>/g,"");if((/\(có thai:|nàng (ta )?sảy thai/.test(tl)&&/(^|[\s;,])Có thai [+−]/.test(all))||(/nàng (ta )?không chết/.test(tl)&&/mất mạng/.test(all)&&!/(tội chết|tru di|xử tử|ban chết)/.test(tl))){C.T8++;BAD.push(`T8 ${where} «${n}»: «${all.slice(0,140)}»`)}}
   const rolled=!!od;const realF=L.hỏng.filter(t=>t&&!/^(không (được )?mất gì|Tốn công, không được gì|chỉ uổng công)/i.test(t));
   if(rolled&&realF.length&&!F["Bại"]&&!F["Mất"]){C.T4++;BAD.push(`T4 ${where} «${n}»: hỏng «${realF.join(", ").slice(0,80)}» but no Bại row`)}
   const realK=L.kèm.filter(t=>t&&!/^chờ \d+ khắc/.test(t));if(realK.length&&!F["Kèm"]&&!F["Mất"]&&!F["Bại"]){C.T5++;BAD.push(`T5 ${where} «${n}»: kèm «${realK.join(", ").slice(0,80)}» but no Kèm row`)}};
  S.rank=Math.max(S.rank,4);S.bac=600;S.duc=60;S.danh=60;S.tamco=5;/* lv 0 (vague hints): the level the face used to lose its Bại at */
  const L=liveRivals(true).filter(x=>!x.queen);const doorKs=DOOR.T.filter(r=>r.acts&&r.kinds.includes("card")).map(r=>r.k);let shots=0;
  if(L[0]){L[0].preg=Math.max(L[0].preg||0,8);L[0].hidden=false}/* B-RV-2 #2: a PREGNANT rival in the cast (her «Hãm hại · nhẹ» line holds «(có thai: có thể động thai)») */
  for(const v of L.slice(0,4)){const i=rivals.indexOf(v);try{evA(S,v,3)}catch(e){}
   for(const k of doorKs){Q.length=0;let d=null;try{d=mkP("door",{r:i,k})}catch(e){}if(!d)continue;pushDil(d,(DOOR.byK(k)||{}).n);showModal();await sleep(350);
    const QO=(Q[0]&&Q[0].opts)||[];for(const b of document.querySelectorAll('#modal button.ka[data-m]')){const o=QO[+b.dataset.m];if(!o||/^Thôi/.test(o.n||""))continue;const x=String(o.x||o.j67||"");
     const od=!!b.querySelector('.kat .kodds, :scope > .kaart .kodb');check(`${k}/${v.name.split(" ").pop()}`,String(o.n).replace(/<[^>]*>/g,"").slice(0,40),x,b,od)}
    if(shot&&shots<2&&(k==="P12"||k==="P7")){shots++;window.__ktrShot=(window.__ktrShot||[]).concat(k)}
    Q.length=0;try{closeModal()}catch(e){}}}
  /* unit: the kit hint (K-HINT-BAI-GAIN) + the face colour of its Bại chip */
  const H=(x,lv)=>kitHint({n:"x",x},null,lv).hint;
  for(const lv of [0,1,2]){const h=H("Khó lường · tốn: Bạc 40 · thành: khỏi bệnh · hỏng: lần chữa sau dễ khỏi hơn",lv);U.push([/hỏng thì vẫn lần chữa sau dễ khỏi hơn/.test(h),`K-HINT-BAI-GAIN lv${lv}: ${h}`]);
   const h2=H("Hiểm · thành: nàng bị giáng · hỏng: cần Hoàng hậu thiện cảm 55+, Hoàng hậu thiện cảm −−",lv);U.push([!/vẫn/.test(h2)&&/hỏng thì/.test(h2)&&((h2.split("hỏng thì")[1]||"").match(/thiện cảm/g)||[]).length===1,`a need is no fail gain, never a 2nd loss, fail said at lv${lv}: ${h2}`]);/* B-RV-2 #3 */
   const h3=H("Tùy duyên · tốn: 2 khắc, Chứng cứ 1 · thành: Bạc +++ · kèm: người bị bắt thì khai ra ngươi (nàng nắm 1 chứng cứ)",lv);U.push([!/Chứng cứ [+−]/.test(h3)&&/nắm 1 chứng cứ về ta/.test(h3)/* K-EVID-EXACT (kit-d-focus, Foreman D ruling 01/12): the holder phrase keeps its exact count «nàng nắm 1 chứng cứ về ta» (was «nắm chứng cứ về ta +»); B-RV-9 union */,`tốn price never a gain + holder phrase lv${lv}: ${h3}`]);
   const h4=H("Hiểm · tốn: 2 khắc, Ân tình 1 · thành: nàng trả chứng cứ · hỏng: nàng từ chối · kèm: nàng quý ngươi −−",lv);U.push([/hỏng thì nàng từ chối/.test(h4)&&/nhưng [^;]*−−/.test(h4)&&!/Chứng cứ \+/.test(h4),`D-BACK row lv${lv}: ${h4}`])}
  /* unit: the face of a hidden-outcome option (a real kit modal): Bại green fail-gain chip, Tốn item (tonIt), Tốn Ân tình */
  Q.length=0;Q.push({t:"Thử",x:"",opts:[{n:"Truyền thái y",x:"Khó lường · tốn: Bạc 40 · thành: khỏi bệnh · hỏng: lần chữa sau dễ khỏi hơn",go:()=>{}},{n:"Đem trâm đổi lại · vừa",fx:{},tonIt:["Trâm ngọc bích"],j67:"thành: món đồ về lại rương · mất: Trâm ngọc bích ra ngoài cung",go:()=>{}},{n:"Đổi chác · nhẹ",x:"Hiểm · tốn: 2 khắc, Ân tình 1 · thành: nàng trả chứng cứ · hỏng: nàng từ chối · kèm: nàng quý ngươi −−",go:()=>{}}],hideOut:true});showModal();await sleep(500);
  const bs=[...document.querySelectorAll('#modal button.ka[data-m]')];const F0=bs[0]?face(bs[0]):{},F1=bs[1]?face(bs[1]):{},F2=bs[2]?face(bs[2]):{};
  U.push([(F0["Bại"]||[]).some(e=>e.c==="g"&&/lần chữa sau dễ khỏi hơn/.test(e.t)),`face Bại green fail gain: ${JSON.stringify(F0)}`]);
  U.push([(F1["Tốn"]||[]).some(e=>/Trâm ngọc bích/.test(e.t))&&!(F1["Tốn"]||[]).some(e=>/^không$/.test(e.t)),`face Tốn item (tonIt): ${JSON.stringify(F1["Tốn"])}`]);
  U.push([(F2["Tốn"]||[]).some(e=>/Ân tình 1/.test(e.t))&&!!F2["Bại"]&&!!F2["Kèm"],`face Tốn «Ân tình 1» + Bại + Kèm: ${JSON.stringify(F2)}`]);
  /* K-HINT-ZERO-ROW (B-RV-9 REVIEW 5 FAIL 1, law 3): a rolled card whose ONLY failure piece moved 0 («Hoàng hậu thiện cảm 0», liking at its floor) keeps its Bại row with the nothing-word, at every hint level; same for a «kèm:» of 0 pieces */
  for(const lv of [0,1,2]){const hz=H("Hiểm · thành: Danh +2 · hỏng: Hoàng hậu thiện cảm 0",lv);U.push([/hỏng thì không mất gì/.test(hz)&&!/thiện cảm/.test(hz),`zero-only fail clause still says the failure lv${lv}: ${hz}`]);
   const hk=H("Có cơ · thành: Danh +2 · hỏng: Danh −1 · kèm: Thái hậu thiện cảm 0",lv);U.push([!/thiện cảm/.test(hk)&&/hỏng thì Danh −/.test(hk),`a 0-only kèm is no side effect (no Kèm row, like a line without kèm), the real Bại stays lv${lv}: ${hk}`])}
  Q.length=0;Q.push({t:"Thử 0",x:"",opts:[{n:"Tố giác",x:"Hiểm · thành: Danh +2 · hỏng: Hoàng hậu thiện cảm 0",go:()=>{}},{n:"Dò la",x:"Có cơ · thành: Danh +2 · hỏng: Danh −1 · kèm: Thái hậu thiện cảm 0",go:()=>{}}],hideOut:true});showModal();await sleep(500);
  {const bz=[...document.querySelectorAll('#modal button.ka[data-m]')];const Z0=bz[0]?face(bz[0]):{},Z1=bz[1]?face(bz[1]):{};
   U.push([!!Z0["Bại"]&&(Z0["Bại"]).length>0&&!(Z0["Bại"]).some(e=>/thiện cảm/.test(e.t)),`face Bại row kept for a 0-only failure (nothing-word): ${JSON.stringify(Z0)}`]);
   U.push([(Z0["Bại"]||[]).every(e=>e.c==="n"),`the Bại nothing-word is neutral: ${JSON.stringify(Z0["Bại"])}`]);U.push([!Z1["Kèm"]&&!!Z1["Bại"]&&!JSON.stringify(Z1).includes("thiện cảm"),`0-only kèm: no Kèm row, real Bại row: ${JSON.stringify(Z1)}`])}
  if(shot)window.__ktrShot=(window.__ktrShot||[]).concat("unit");
  return {C,BAD,U}},!!SHOT);
 if(SHOT){/* stills: the unit modal (still open) + P12 / P7 re-opened */const fs=require('fs');fs.mkdirSync(SHOT,{recursive:true});/* B-RV-2 note b: the stills wait past the first-load screen (kboot cover / #kload / title) so a reviewer sees the faces */await p.evaluate(()=>{['kload','title'].forEach(i=>{const e=document.getElementById(i);if(e)i==='kload'?e.remove():e.hidden=true});document.querySelectorAll('#kboot,.kboot,#kwait').forEach(e=>e.remove());document.documentElement.classList.remove('kboot-on')});await p.waitForTimeout(400);await p.screenshot({path:`${SHOT}/${sz}-unit.png`});
  for(const k of ["P12","P7"]){await p.evaluate(async k=>{Q.length=0;try{closeModal()}catch(e){}const v=liveRivals(true).filter(x=>!x.queen)[0];const d=mkP("door",{r:rivals.indexOf(v),k});if(d){pushDil(d,(DOOR.byK(k)||{}).n);showModal()}await new Promise(r=>setTimeout(r,600))},k);await p.screenshot({path:`${SHOT}/${sz}-${k}.png`})}}
 await b.close();return Object.assign(R,{errs})}
(async()=>{let fail=0;for(const sz of VPS){const R=await run(sz);console.log(`== ${sz}: rows ${R.C.rows} · T1 Tốn price missing ${R.C.T1} · T2 price as gain ${R.C.T2} · T3 holder proof as «Chứng cứ −» ${R.C.T3} · T4 no Bại ${R.C.T4} · T5 no Kèm ${R.C.T5} · T6 servant's death as «mất mạng» ${R.C.T6} · T7 stat amount as number ${R.C.T7} · T8 target pregnancy/death as hers ${R.C.T8} · page errors ${R.errs.length}`);
  R.BAD.slice(0,12).forEach(x=>console.log('  '+x));if(R.BAD.length>12)console.log(`  … +${R.BAD.length-12}`);
  R.U.forEach(([ok,m])=>{console.log(`  ${ok?'ok  ':'FAIL'} ${m}`);if(!ok)fail++});
  fail+=R.C.T1+R.C.T2+R.C.T3+R.C.T4+R.C.T5+R.C.T6+R.C.T7+R.C.T8+R.errs.length;R.errs.slice(0,3).forEach(e=>console.log('  pageerror '+e))}
 if(process.env.SCAN_ONLY){console.log('SCAN_ONLY');process.exit(0)}console.log(fail?`KIT-TIER-ROWS FAIL (${fail})`:'KIT-TIER-ROWS ALL PASS');process.exit(fail?1:0)})();
