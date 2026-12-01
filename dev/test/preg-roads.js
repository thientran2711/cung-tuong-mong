/* review/preg-roads (owner OD 30/11 ~06:00Z «Câu 8 làm hết 3 ý đó luôn đi»): the three real roads of «Báo hay giấu thai» (jpregroads).
   REAL TAPS at Fold 755x1000 + iPad 1180x820: the card shows ONE flat set Giấu · Báo tin · Báo tin + ngự y chăm thai (law 2), each with
   Tốn / Được / Mất (law 3); tapping the Nặng road hires the named court physician (bạc spent = BAL.pgRd.care.costM × BAL.thy.cost[rank]).
   Engine checks (same page): care odds × riskX / × badX when a hostile rival buys him (deed «tycare» = Mưu hại); «khi quân giấu thai»
   when a hidden pregnancy is found (leak note, belly shown, the book reader) → deed hidepreg + the finder holds the kq pieces (chReady),
   punishment of tier vừa; NPC side (law 1): NPC care hire, her Tai mắt on an NPC's hidden pregnancy / true father; the book check
   skips a hidden pregnancy («giữ bí mật cha»).
   usage: node dev/test/preg-roads.js <index.html> [shotdir]  (shots go outside git) */
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const IDX=path.resolve(process.argv[2]||'dev/index.html'),OUT=process.argv[3]||'';
const fails=[];const T=s=>String(s||'').replace(/\s+/g,' ').trim();
const SETUP=()=>{try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;
 start();Q.length=0;S.preg=2;S.pregWk=wk()-3;S.tuan=0;S.fake=0;S.hidden=true;S.pregUnk=0;S.out=0;S.trueFather=null;S.pregMismatch=false;S.bac=500;render();renderHud2();
 const st=document.createElement('style');st.textContent='#klife,.klife,.kload,.kmov,#kroulw,.kroul,#kload,#dawn,#kdaytc{display:none!important}';document.head.appendChild(st)};
async function rowsOf(p,name){const t=await p.evaluate(()=>document.getElementById('modal').innerText);const k=t.lastIndexOf(name+'\nTốn');if(k<0)return {_:t};const L=t.slice(k).split('\n').map(x=>x.trim()).filter(Boolean);
 const o={};let cur='';for(const x of L.slice(1)){if(/^(Tốn|Được|Mất|Kèm|Ghi chú|Cần)$/.test(x)){if(o[x]!=null)break;cur=x;o[cur]='';continue}if(cur)o[cur]+=x+' '}return o}
async function lift(p,name){const b=await p.$(`#modal button.opt:has-text("${name}")`);if(!b)return false;await b.tap();await p.waitForTimeout(700);return true}
async function pick(p,name){const b=await p.$(`#modal button.opt:has-text("${name}")`);if(b){await b.tap();await p.waitForTimeout(900)}
 if(await p.evaluate(()=>Q.length&&/Báo hay giấu thai/.test(Q[0].t||''))){const c=await p.$('#modal .khconf:not([hidden]), #modal .klift .kcheck, #modal [data-khok]');if(c){await c.tap();await p.waitForTimeout(900)}}}
(async()=>{const b=await chromium.launch();if(OUT)fs.mkdirSync(OUT,{recursive:true});
 for(const [w,h,tag] of [[755,1000,'fold'],[1180,820,'ipad']]){
  const p=await (await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,reducedMotion:'reduce',serviceWorkers:'block',hasTouch:true})).newPage();
  p.setDefaultTimeout(20000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));const F=x=>fails.push(tag+': '+x);
  let ok=false;for(let t=0;t<8&&!ok;t++){await p.goto('file://'+IDX,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function');await p.waitForTimeout(2000);
   await p.evaluate(SETUP);ok=await p.waitForSelector('#k3tt [data-k3="preg"]',{state:'attached',timeout:6000}).then(()=>p.evaluate(()=>!isSrv()&&!!(S.court&&S.court.ty))).catch(()=>false)}
  if(!ok){F('setup: no consort start in 8 loads');await p.close();continue}await p.waitForTimeout(400);
  /* (1) the card: one flat set of 3 */
  let r=await p.evaluate(()=>{Q.length=0;S.pregUnk=1;S.pregDisc=0;pregFind();showModal();return {t:Q[0]&&Q[0].t,n:(Q[0]&&Q[0].opts||[]).map(o=>o.n),cost:pgCareCost(S),thy:BAL.thy.cost[Math.max(0,Math.min(7,rkOf(S)))],m:BAL.pgRd.care.costM}});
  await p.waitForTimeout(800);
  if(r.t!=='Báo hay giấu thai')F('card title '+r.t);if(JSON.stringify(r.n)!=='["Giấu thai","Báo tin cho Hoàng thượng","Báo tin, xin ngự y chăm thai"]')F('roads '+JSON.stringify(r.n));
  if(r.cost!==Math.round(r.thy*r.m))F(`care cost ${r.cost} ≠ ${r.thy}×${r.m}`);const cost=r.cost;
  await lift(p,'Giấu thai');let R=await rowsOf(p,'Giấu thai');
  if(!/kẻ ác chưa biết/.test(R['Được']||''))F('Giấu Được: '+JSON.stringify(R).slice(0,300));
  if(!/lỡ phần thưởng báo tin/.test(T(R['Mất']))||!/khi quân giấu thai \(bị /.test(T(R['Mất'])+T(R['Kèm'])))F('Giấu Mất/Kèm (want «khi quân giấu thai (bị …)»): '+JSON.stringify(R).slice(0,400));
  {const cut=await p.evaluate(()=>{const e=document.querySelector('#modal .khbc');return e?e.scrollHeight-e.clientHeight:0});if(cut>2)F('Giấu: lifted plate cut by '+cut+'px')}
  if(OUT)await p.screenshot({path:`${OUT}/${tag}-hide.png`});
  await lift(p,'Báo tin, xin ngự y chăm thai');R=await rowsOf(p,'Báo tin, xin ngự y chăm thai');
  if(!new RegExp(`Bạc\\s*-?${cost}`).test(T(R['Tốn'])))F('Nặng Tốn: '+JSON.stringify(R).slice(0,300));
  if(!/chăm thai: rủi ro động thai còn một nửa/.test(T(R['Được']))||!/Sủng/.test(T(R['Được'])))F('Nặng Được: '+JSON.stringify(R).slice(0,400));
  if(!/ông bị mua chuộc thì thai dễ sảy \(khả năng/.test(T(R['Kèm'])+T(R['Mất']))||!/phi tần ghen/.test(T(R['Mất'])))/* the event card folds «kèm» risks into Mất */F('Nặng Mất/Kèm: '+JSON.stringify(R).slice(0,400));
  if(OUT)await p.screenshot({path:`${OUT}/${tag}-care.png`});
  /* overflow: the lifted plate must not cut its rows (iPad plate height is fixed) */
  const cut=await p.evaluate(()=>{const e=document.querySelector('#modal .khbc');return e?e.scrollHeight-e.clientHeight:0});if(cut>2)F('lifted plate cut by '+cut+'px');
  /* pick the Nặng road by real taps */
  const b0=await p.evaluate(()=>S.bac);await pick(p,'Báo tin, xin ngự y chăm thai');
  r=await p.evaluate(()=>({q:Q.length&&Q[0].t,hid:S.hidden,bac:S.bac,care:pgCareOn(S),x:pgCareX(S),rx:BAL.pgRd.care.riskX,lg:S.logs.slice(0,8).join(' | ').replace(/<[^>]*>/g,''),doc:pgDocN()}));
  if(r.q==='Báo hay giấu thai')F('Nặng: card did not close');if(r.hid)F('Nặng: still hidden');if(!r.care)F('Nặng: no care');if(r.x!==r.rx)F(`care odds × ${r.x} (want ${r.rx})`);
  /* RV-E2-9: the first visit's pool can be empty (gtNgy gives this month's an thai itself; Sức 100; no tainted gift) → «ngay hôm ấy» is optional */
  if(b0-r.bac!==cost)F(`Nặng bạc ${b0} → ${r.bac} (want −${cost})`);if(!/canh giữ long thai: thái y .* nhận chăm thai đến ngày sinh, rủi ro động thai còn một nửa(; ngay hôm ấy ông [^.]+)?\. Canh giữ bậc vừa/.test(r.lg))F('Nặng log: '+r.lg.slice(0,300));
  if(!/thái y \S/.test(r.doc))F('physician not named after hiring: '+r.doc);
  await p.evaluate(()=>{Q.length=0;try{modalOff()}catch(e){}render();renderHud2()});await p.waitForTimeout(500);
  if(!await p.evaluate(()=>/Ngự y chăm thai/.test(document.body.innerHTML)))F('no «Ngự y chăm thai» chip after hiring');
  if(OUT)await p.screenshot({path:`${OUT}/${tag}-after.png`});
  /* (2) engine: buy, khi quân, father, NPC side */
  r=await p.evaluate(()=>{const f=[];const r0=roll;const B=BAL.pgRd;
   const V=liveRivals(true).filter(x=>!x.queen&&x.alive!==false&&!x.out);const v=V[0],u=V[1];
   for(const x of liveRivals(true)){x.bac=0;x.preg=0;x.hidden=false;x.pgCare=null}
   /* buy: v hostile with the bạc */
   v.ghen=400;v.bac=500;S.preg=2;roll=()=>true;const bc=B.care.buyBac,vb=v.bac;try{pgBuyOne(S)}finally{roll=r0}
   if(!S.pgCare||S.pgCare.bad!==v.id)f.push('buy: care not bought by the hostile rival '+JSON.stringify(S.pgCare));
   if(pgCareX(S)!==B.care.badX)f.push('bought odds × '+pgCareX(S));if(vb-v.bac<bc)f.push(`buyer bạc ${vb} → ${v.bac}`);
   if(!(v.wrongs||[]).some(d=>d.k==="tycare"&&d.t==="me"))f.push('no tycare deed on the buyer');if(chOfDeed("tycare")!=="mh")f.push('tycare charge '+chOfDeed("tycare"));
   /* one button, many real results (law 2): honest care visits pick from the pool; each result changes real state */
   {S.pgCare={w:S.pregWk,at:wk()};S.court.ty.af=S.court.ty.af||{};for(const x of liveRivals(true))S.court.ty.af[x.id]=0;S.doctor=1;/* an honest physician (the buy test above bought him) */if(pgCareBuyer(S))f.push('pool: still bought');const seen=new Set();for(let i=0;i<40;i++){S.anthai=0;S.suc=50;const it=IT.tuithom?{k:"tuithom",t:"xa",by:v.id}:null;if(it&&i%2)S.inv.push(it);
     const e0=evG(S,v),t=pgCareVisit(S);if(/an thai/.test(t)){seen.add("an");if(!S.anthai)f.push('pool an thai: anthai not set')}else if(/Sức 50 →/.test(t)){seen.add("suc");if(S.suc<=50)f.push('pool suc: no gain')}
     else if(/tẩm xạ hương/.test(t)){seen.add("xa");if(S.inv.includes(it))f.push('pool xa: item not taken');const m=/nắm thêm (\d+) chứng cứ/.exec(t);if(m&&evG(S,v)-e0!==+m[1])f.push('pool xa: line says '+m[1]+' pieces, got '+(evG(S,v)-e0))}else f.push('pool: unknown result '+t);
     if(it){const k=S.inv.indexOf(it);if(k>=0)S.inv.splice(k,1)}}
    if(seen.size<3)f.push('pool: only '+[...seen].join(',')+' seen in 40 visits');S.pgCare=null;S.doctor=0}
   /* a bought physician gives no visit result */{S.pgCare={w:S.pregWk,at:wk(),bad:v.id};if(pgCareVisit(S))f.push('bought physician still gave a result');S.pgCare=null}
   /* khi quân: a leak note while hidden */
   S.pgCare=null;S.hidden=true;S.pgAnn=0;S.pgHW=1;S.pregWk=wk()-4;S.dkeys=[];S.kqBy={};
   S.hidden=false;noteAdd(v.id,"nhờ thái y mà biết ngươi đang mang thai");
   if(!(S.wrongs||[]).some(d=>d.k==="hidepreg"))f.push('leak: no hidepreg deed');const c1=chReady(v,S);if(c1!=="kq")f.push('leak: finder ready charge '+c1+' (have '+chHave(v,S,"kq")+'/'+chNeed(S,"kq")+')');
   if(!/biết ngươi giấu thai: tội khi quân giấu thai \(vừa\)/.test(S.logs.slice(0,4).join(' ').replace(/<[^>]*>/g,'')))f.push('leak log: '+S.logs[0]);
   if(!/giáng|cấm túc/.test(chPunTxt(S,"kq")))f.push('kq punishment '+chPunTxt(S,"kq"));
   /* announced by herself: no charge from a later note */
   const n0=(S.wrongs||[]).length;S.pgAnn=1;S.pgHW=1;noteAdd(u.id,"biết ngươi đang mang thai");if((S.wrongs||[]).length!==n0)f.push('announced: a deed was still written');S.pgAnn=0;
   /* belly shown while hidden → the most hostile consort holds the pieces */
   S.dkeys=[];S.kqBy={};S.wrongs=(S.wrongs||[]).filter(d=>d.k!=="hidepreg");u.ghen=500;u.evm=u.evm||{};const ev0=evG(u,S);
   S.preg=BAL.preT.hideM;S.hidden=true;S.pgHW=1;B.kq.bellyP=100;const rr=roll;roll=x=>x===100;try{pregMonthP(S)}finally{roll=rr}B.kq.bellyP=60;
   if(S.hidden)f.push('belly: still hidden');if(!(S.wrongs||[]).some(d=>d.k==="hidepreg"))f.push('belly: no deed');if(evG(u,S)<=ev0)f.push('belly: the foe got no pieces');
   /* «giữ bí mật cha»: the book is not checked while hidden */
   const m=(S.men||[]).find(x=>x.alive)||null;S.preg=2;S.pregWk=wk()-3;S.trueFather=m?m.id:"x";S.pregMismatch=true;S.hidden=true;S.pregUnk=0;
   for(const x of liveRivals(true)){x.cyKnowMe=null}const e0=liveRivals(true).map(x=>evG(x,S)).join();roll=()=>true;const nw=npcWhy;npcWhy=(k,o)=>k==="kspCheck"?(o.C&&o.C.length?{who:o.C[0]}:null):nw(k,o);
   try{affairMonth()}finally{roll=r0;npcWhy=nw}const e1=liveRivals(true).map(x=>evG(x,S)).join();if(e0!==e1)f.push('hidden: the book was still checked');
   S.hidden=false;npcWhy=(k,o)=>k==="kspCheck"?(o.C&&o.C.length?{who:o.C[0]}:null):nw(k,o);let e2;try{affairMonth()}finally{npcWhy=nw}e2=liveRivals(true).map(x=>evG(x,S)).join();if(e2===e1)f.push('known: the book check found nothing');
   if(!/giữ kín cha đứa bé/.test((S.hidden=true,(pregAskCard().opts||[{}])[0].x||"")))f.push('Giấu Được: no father line when a lover fathered it');
   /* NPC side (law 1): care hire, her Tai mắt learn the hidden pregnancy / the father */
   S.preg=0;S.trueFather=null;S.pregMismatch=false;
   for(const x of liveRivals(true)){x.ghen=0}
   Object.assign(u,{preg:2,pregWk:wk()-3,fake:0,hidden:false,pregUnk:0,out:0,bac:500,pgCare:null});roll=()=>true;try{pgNpcCare(u)}finally{roll=r0}const ub=u.bac;
   if(!pgCareOn(u))f.push('NPC did not hire care');else if(500-ub!==pgCareCost(u))f.push('NPC care bạc '+(500-ub));
   Object.assign(u,{hidden:true,dkeys:[],kqBy:{}});intelAdd(u,{k:"preg",kind:"secret",txt:"x"},{by:"me",how:"t"});
   if(!(u.wrongs||[]).some(d=>d.k==="hidepreg"))f.push('NPC hidden: no deed');if(chReady(S,u)!=="kq")f.push('NPC hidden: she is not ready to accuse kq ('+chHave(S,u,"kq")+'/'+chNeed(u,"kq")+') ready '+chReady(S,u));
   /* E2-NIGHT-FLOW-2 (RV-E2-22 item 2, law 6a): the khi quân pieces go to «kq» even when she also holds a NEWER deed of another charge
      (a random NPC with a tư thông deed after the hidden pregnancy took them: «not ready to accuse kq (0/3)», flaky by world) */
   {S.evc={};S.evq={};u.ev=0;Object.assign(u,{wrongs:[],dw:0,dws:0,schemes:0,dkeys:[],kqBy:{}});deedOnce(u,"kq:"+u.pregWk,"hidepreg",null,"giấu long thai, khi quân");deedAdd(u,"tryst",null,null,"tư thông");
    S.intel[u.id]=[];intelAdd(u,{k:"preg",kind:"secret",txt:"x"},{by:"me",how:"t"});if(chReady(S,u,"kq")!=="kq")f.push('NPC hidden + newer tư thông deed: kq pieces went elsewhere ('+chHave(S,u,"kq")+'/'+chNeed(u,"kq")+') '+JSON.stringify(chStore(S,u)))}
   const mm=(S.men||[]).find(x=>x.alive);if(mm){Object.assign(u,{trueFather:mm.id,affair:mm.id});if(!j78facts(u).some(x=>x.k==="father"))f.push('no j78 father fact');}
   return f});
  r.forEach(F);
  /* (3) the Hành sự act once the pregnancy is known and no care yet */
  r=await p.evaluate(()=>{Q.length=0;S.preg=2;S.pregWk=wk()-3;S.hidden=false;S.pregUnk=0;S.fake=0;S.pgCare=null;S.bac=500;deal();const a=deck.find(x=>x.n==="Canh giữ long thai · vừa");return a?{c:a.c,x:a.x,cc:pgCareCost(S),solo:deck.some(x=>x.n==="Xin ngự y chăm thai")}:null});
  /* E2-N3-THAI-3 (law 2): the care is the Vừa variant «ngự y chăm thai» of the Giữ thai set, no standalone «Xin ngự y chăm thai» card */
  if(!r)F('no «Canh giữ long thai · vừa» act');else if(r.solo||r.c.bac!==-r.cc||!/kèm: ông bị mua chuộc thì thai dễ sảy/.test(r.x))F('act '+JSON.stringify(r));
  if(errs.length)F('page errors: '+errs.join(' / '));
  await p.close()}
 await b.close();
 if(fails.length){console.log('FAIL\n'+fails.join('\n'));process.exit(1)}console.log('PASS preg-roads (Fold 755x1000 + iPad 1180x820, real taps + engine)')})();
