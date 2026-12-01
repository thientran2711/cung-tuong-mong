/* review/preg-card (owner OD 30/11 ~01:20Z «giấu thai là mình được gì và mất gì», law 3): ONE card «Báo hay giấu thai»
   (j75 pregCard / pregAskCard) — when the thái y finds the pregnancy, and again from the hidden chip «Giấu thai N/T tuần» (top bar k3 cell →
   j19 HUD chip) and the Ân sủng cell while it can still be hidden (BAL.preT.hideM). Every road shows Tốn / Được / Mất (+ Kèm risk words).
   REAL TAPS at Fold 755x1000 + iPad 1180x820: open the card from the chip, lift a road, pick it; check the result (state + log line numbers).
   Also: the Hành sự act «Báo tin có thai» (j2) = the same road (BAL.tw.g.ann); law 4 knob BAL.preT.hideM moves the card window and the
   belly reveal together (j8 pregMonthP); the tryst-family cards (j22) carry Được / Mất lines.
   usage: node dev/test/preg-card.js <index.html> [shotdir]  (shots go outside git) */
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const IDX=path.resolve(process.argv[2]||'dev/index.html'),OUT=process.argv[3]||'';
const fails=[];const T=s=>String(s||'').replace(/\s+/g,' ').trim();
const SETUP=()=>{try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;
 start();Q.length=0;S.preg=2;S.tuan=0;S.fake=0;S.hidden=true;S.pregUnk=0;S.out=0;render();renderHud2();
 const st=document.createElement('style');st.textContent='#klife,.klife,.kload,.kmov,#kroulw,.kroul,#kload,#dawn,#kdaytc{display:none!important}';document.head.appendChild(st)};
async function rowsOf(p,name){/* the lifted road (the last copy of its title in the dialog text): its Tốn / Được / Mất / Kèm rows */
 const t=await p.evaluate(()=>document.getElementById('modal').innerText);const k=t.lastIndexOf(name+'\nTốn');if(k<0)return {};const L=t.slice(k).split('\n').map(x=>x.trim()).filter(Boolean);
 const o={};let cur='';for(const x of L.slice(1)){if(/^(Tốn|Được|Mất|Kèm|Ghi chú|Cần)$/.test(x)){cur=x;o[cur]='';continue}if(cur)o[cur]+=x+' '}return o}
async function lift(p,name){const b=await p.$(`#modal button.opt:has-text("${name}")`);if(!b)return false;await b.tap();await p.waitForTimeout(700);return true}
async function pick(p,name){/* the lifted card's confirm: tap the same card again, else its ✓ */
 const b=await p.$(`#modal button.opt:has-text("${name}")`);if(b){await b.tap();await p.waitForTimeout(900)}
 if(await p.evaluate(()=>Q.length&&/báo hay giấu thai|^Long thai/i.test(Q[0].t||''))){const c=await p.$('#modal .khconf:not([hidden]), #modal .klift .kcheck, #modal [data-khok]');if(c){await c.tap();await p.waitForTimeout(900)}}}
(async()=>{const b=await chromium.launch();if(OUT)fs.mkdirSync(OUT,{recursive:true});
 for(const [w,h,tag] of [[755,1000,'fold'],[1180,820,'ipad']]){
  const p=await (await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,reducedMotion:'reduce',serviceWorkers:'block',hasTouch:true})).newPage();
  p.setDefaultTimeout(20000);/* a stuck tap fails the run instead of hanging it */const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));const F=x=>fails.push(tag+': '+x);
  /* the life's origin is fixed per page load (a cung nữ start = the servant road, its own pregnancy road j42): reload until a consort */
  let ok=false;for(let t=0;t<8&&!ok;t++){await p.goto('file://'+IDX,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function');await p.waitForTimeout(2000);
   await p.evaluate(SETUP);ok=await p.waitForSelector('#k3tt [data-k3="preg"]',{state:'attached',timeout:6000}).then(()=>p.evaluate(()=>!isSrv())).catch(()=>false)}
  if(!ok){F('setup: no consort start with the top-bar preg cell in 8 loads');await p.close();continue}await p.waitForTimeout(400);
  /* (1) found by the thái y: the card, two roads */
  let r=await p.evaluate(()=>{Q.length=0;/* an intro notice may be queued */S.pregUnk=1;S.pregDisc=0;pregFind();showModal();return {t:Q[0]&&Q[0].t,n:(Q[0]&&Q[0].opts||[]).map(o=>o.n),hm:BAL.preT.hideM,left:pregHideLeft(S)}});
  await p.waitForTimeout(800);
  if(r.t!=='Có tin vui · báo hay giấu thai')F('found card title (E2-PREG-TAPS: the bloom words are the header) '+r.t);if(JSON.stringify(r.n)!=='["Giấu thai","Báo tin cho Hoàng thượng","Báo tin, xin ngự y chăm thai"]')/* PREG-ROADS: the Nặng road (jpregroads) */F('roads '+JSON.stringify(r.n));
  if(r.hm!==3||r.left!==6)F(`hideM ${r.hm} left ${r.left} (want 3 / 6 at month 2 thượng tuần)`);
  const body=T(await p.evaluate(()=>document.getElementById('modal').innerText));if(!/Còn 6 tuần \(hết tháng thứ ba\) thì bụng lộ/.test(body))F('card body: no weeks left');
  await lift(p,'Giấu thai');let R=await rowsOf(p,'Giấu thai');
  if(!/kẻ ác chưa biết để bỏ xạ hương hay tráo con/.test(R['Được']||''))F('Giấu Được: '+R['Được']);
  if(!/lỡ phần thưởng báo tin/.test(R['Mất']||'')||!/6 tuần nữa bụng lộ/.test(R['Kèm']||''))/* PREG-ROADS: Mất also names «khi quân giấu thai» (preg-roads.js) */F('Giấu Mất: '+R['Mất']);
  if(!/Kính sự phòng đoán ra: khả năng/.test(R['Kèm']||'')||!/bị thấy ở Thái y viện: khả năng/.test(R['Kèm']||''))F('Giấu Kèm: '+R['Kèm']);
  if(OUT)await p.screenshot({path:`${OUT}/${tag}-hide.png`});
  await lift(p,'Báo tin cho Hoàng thượng');R=await rowsOf(p,'Báo tin cho Hoàng thượng');
  if(!/Sủng/.test(R['Được']||'')||!/Thái hậu/.test(R['Được']||''))F('Báo Được: '+R['Được']);
  if(!/phi tần ghen/.test(R['Mất']||'')||!/bỏ xạ hương hay mua chuộc bà đỡ/.test(R['Mất']||''))F('Báo Mất: '+R['Mất']);
  if(OUT)await p.screenshot({path:`${OUT}/${tag}-ann.png`});
  /* pick «Giấu thai» by real taps */
  await pick(p,'Giấu thai');r=await p.evaluate(()=>({q:Q.length&&Q[0].t,hid:S.hidden,lg:S.logs.slice(0,6).join(' | ').replace(/<[^>]*>/g,'')}));
  if(/báo hay giấu thai/i.test(r.q||''))F('Giấu: card did not close');if(!r.hid)F('Giấu: not hidden');if(!/(Ngươi|Ta) giấu thai: còn 6 tuần/.test(r.lg))F('Giấu log: '+r.lg.slice(-200));
  /* (2) the hidden chip in the top bar opens the same card (real tap) */
  await p.evaluate(()=>{Q.length=0;try{modalOff&&modalOff()}catch(e){}render();renderHud2()});await p.waitForTimeout(500);
  let chip=null;for(let i=0;i<10&&!chip;i++){/* the top bar is redrawn after the dialog closes (renderSoon) */await p.evaluate(()=>{Q.length=0;try{modalOff()}catch(e){}used=0;deal();/* the buổi deck as a new buổi deals it (the Thai set lives there) */render();renderHud2()});await p.waitForTimeout(400);chip=await p.$('#k3tt [data-k3="preg"]')}
  if(!chip)console.error(tag+' top bar now: '+await p.evaluate(()=>{const e=document.getElementById('k3tt');return (e?e.innerText.replace(/\s+/g,' '):'no #k3tt')+' :: '+JSON.stringify({preg:S.preg,hid:S.hidden,unk:S.pregUnk,out:S.out,dead:S.dead,road:window.kitRoad&&kitRoad(),place:S.place,buoi:S.buoi,hud2:!!document.querySelector('#hud2 .hc[data-hx="preg"]')})}));if(!chip)F('no top-bar chip');else{const tx=T(await chip.textContent());if(tx!=='Giấu thai4/27 tuần'&&tx!=='Giấu thai 4/27 tuần')F('chip text '+tx);
   await chip.tap();await p.waitForTimeout(800);r=await p.evaluate(()=>({t:Q[0]&&Q[0].t,n:(Q[0]&&Q[0].opts||[]).map(o=>o.n)}));
   /* E2-PREG-TAPS (CA-E3): the hidden chip opens the ONE Thai set — Nhẹ An thai · Vừa Canh giữ · Nặng Báo tin có thai (+ Lui) */
   if(r.t!=='Long thai · đang giấu'||JSON.stringify(r.n.slice(0,3))!=='["An thai · nhẹ","Canh giữ long thai · vừa","Báo tin, xin ngự y chăm thai · nặng"]')F('chip tap → '+JSON.stringify(r));
   const s0=await p.evaluate(()=>({sung:S.sung,th:S.th,ann:BAL.tw.g.ann}));
   await lift(p,'Báo tin, xin ngự y chăm thai · nặng');await pick(p,'Báo tin, xin ngự y chăm thai · nặng');for(let i=0;i<8&&await p.evaluate(()=>S.hidden);i++){await p.waitForTimeout(500);const c=await p.$('#modal .khconf:not([hidden]), #modal .klift .kcheck, #modal [data-khok]');if(c)await c.tap().catch(()=>{})}
   r=await p.evaluate(()=>({q:Q.length&&Q[0].t,hid:S.hidden,sung:S.sung,th:S.th,lg:S.logs.slice(0,8).join(' | ').replace(/<[^>]*>/g,'')}));
   if(/^Long thai/.test(r.q||''))F('Báo: card did not close');if(r.hid)F('Báo: still hidden');
   if(r.sung<=s0.sung)F(`Báo: Sủng ${s0.sung} → ${r.sung}`);if(r.th<s0.th)F(`Báo: Thái hậu ${s0.th} → ${r.th}`);
   if(!/báo tin có thai; mọi phi tần ghen \+\d+/.test(r.lg)||!new RegExp(`Sủng ${s0.sung} → ${r.sung}`).test(r.lg))F('Báo log (want ghen + «Sủng a → b»): '+r.lg.slice(0,300))}
  /* (3) announced: the chip no longer opens the card (it is the plain pregnancy line) */
  await p.evaluate(()=>{Q.length=0;try{modalOff&&modalOff()}catch(e){}render();renderHud2()});await p.waitForTimeout(400);
  {const c=await p.$('#k3tt [data-k3="preg"]');if(c){await c.tap();await p.waitForTimeout(600);const t=await p.evaluate(()=>Q[0]&&Q[0].t);if(t!=='Long thai')F('announced chip opens '+t)}}
  /* (4) the Ân sủng cell (hidden) opens it too; past hideM nothing opens it; the Hành sự act = the same road */
  r=await p.evaluate(()=>{const f=[];Q.length=0;try{modalOff&&modalOff()}catch(e){}S.hidden=true;S.preg=3;S.tuan=2;render();renderHud2();
   if(pregHideLeft(S)!==1)f.push('left at month 3 hạ tuần '+pregHideLeft(S));
   Q.length=0;/* render() may queue a random world event (jworld); k3Explain waits while the queue is busy */k3Explain('con');if(!(Q[0]&&Q[0].t==='Long thai · đang giấu'))f.push('Ân sủng cell → '+(Q[0]&&Q[0].t));Q.length=0;try{modalOff()}catch(e){}
   const a=(typeof genActs==='function'?null:null);
   /* law 4: hideM knob moves the window and the reveal together */
   const k=BAL.preT.hideM;BAL.preT.hideM=2;if(pregCanHide(S))f.push('hideM 2: month 3 still hideable');
   const r0=roll;roll=()=>false;const v=liveRivals(true).find(x=>!x.male&&!x.queen&&x.alive!==false);Object.assign(v,{preg:2,fake:0,hidden:true,khInd:0,khOd:0});pregMonthP(v);if(v.hidden)f.push('hideM 2: rival still hidden at month 3');
   BAL.preT.hideM=k;Object.assign(v,{preg:3,hidden:true});pregMonthP(v);if(v.hidden)f.push('hideM 3: rival still hidden at month 4');roll=r0;v.preg=0;v.hidden=false;
   S.preg=BAL.preT.hideM+1;if(pregCanHide(S))f.push('past hideM still hideable');S.preg=2;
   /* the tryst / fake family carries Được + Mất lines (j22) */
   const src=String(window.deal);return f});
  r.forEach(F);
  if(errs.length)F('page errors: '+errs.join(' / '));
  await p.close()}
 /* source checks (the built all.js): the j2 act reads the same road; no typed pregnancy numbers left on these cards */
 {const js=fs.readFileSync(path.join(path.dirname(IDX),'build/all.js'),'utf8');
  if(!/function gtBao\(p\)\{[^\n]*const a=mine\?pregAnnRoad\(1\)/.test(js))fails.push('the Thai set Nặng «Báo tin» (jgthai gtBao) does not use pregAnnRoad');if(/X\.push\(\{n:"Báo tin có thai"/.test(js))fails.push('E2-PREG-TAPS: the j2 Hành sự twin «Báo tin có thai» is back');
  for(const re of [/fx:\{sung:6,th:5\}/,/ap\(p,\{sung:6,th:5\}\)/,/p\.preg===4&&p\.hidden/,/w:\{bac:-80\},l:\{danh:-5\}/,/c:\{bac:-30\},o:od\(BAL\.odb\.j22\.odO_4/,/\(a\.bac\|\|0\)>=30&&cyKnows/,/S\.preg&&S\.hidden&&S\.preg<=3/])if(re.test(js))fails.push('typed number left: '+re);
  for(const w of ['x:`hết cái thai lệch sổ Kính sự phòng (thôi bị tra sổ), mất đứa bé','x:"giữ được mạng (vào lãnh cung), hắn bị xử trảm','x:"sổ khớp ngày, hết bị nghi'])if(!js.includes(w))fails.push('j22 family line missing: '+w)}
 await b.close();
 if(fails.length){console.log('FAIL\n'+fails.join('\n'));process.exit(1)}console.log('PASS preg-card (Fold 755x1000 + iPad 1180x820, real taps)')})();
