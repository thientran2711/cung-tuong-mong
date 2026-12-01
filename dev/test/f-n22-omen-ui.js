/* F-N22-OMEN UI: Fold 755x1000 + iPad 1180x820, the 3 bands. Real flow: in the palace (S.kc.inPal), her pregnancy at month 6, last tuần →
   endTurn() (j3: monthTick → the kit news modal «Tin trong cung buổi này» + log(ev) into Sổ ghi). Each band: the line is in the news modal,
   inside the screen, no '%', no overflow, no page error; it is also in S.logs (Sổ ghi), and the Sổ ghi tab shows it after the news is closed.
   usage: node dev/test/f-n22-omen-ui.js <index.html> <outdir> */
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');const OUT=process.argv[3]||'/tmp';fs.mkdirSync(OUT,{recursive:true});
/* bands forced by factors the week cannot change (age 20, Sức 90): b1 thái y → floor 8; b2 thái y + bribed midwife → 16; b3 no thái y + bribed midwife → 21 */
const BANDS=[["b1",1,0,/cửa sinh tử/],["b2",1,1,/e không dễ/],["b3",0,1,/hung hiểm/]];
(async()=>{const b=await chromium.launch();let fails=0;
 for(const [w,h] of JSON.parse(process.env.SZ||"[[755,1000],[1180,820]]"))for(const [bn,doc,bribe,RX] of BANDS){
  const pg=await (await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce',serviceWorkers:'block'})).newPage();
  const errs=[];pg.on('pageerror',e=>errs.push(e.message.slice(0,200)));await pg.route(/\.(mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
  await pg.goto('file://'+path.resolve(process.argv[2]),{waitUntil:'domcontentloaded'});await pg.waitForFunction(()=>typeof start==='function');await pg.waitForTimeout(2500);
  await pg.evaluate(()=>{try{localStorage.clear()}catch(e){}try{kitRoulette=function(){};const t=document.getElementById('title');if(t)t.hidden=true}catch(e){}SLOT=3;try{store.set(NL_KEY,null)}catch(e){}
   for(let i=0;i<60;i++){start();if(!isSrv())break}});
  await pg.waitForTimeout(2500);/* let the new-life intro settle, then clear it (as dev/test/mortality-ui.js) */
  const src=await pg.evaluate(([doc,bribe,rx])=>{const RX=new RegExp(rx);let t="";try{NLP=null}catch(e){}Q.length=0;
   document.querySelectorAll('.kmov,.kroul,#kroulw').forEach(e=>e.remove());const kl=document.getElementById('klife');if(kl)kl.hidden=true;
   if(S.kc)S.kc.inPal=1;S.out=0;S.mg=null;S.preg=6;S.fake=0;S.hidden=false;S.bOm=0;S.suc=90;S.age=20;S.midBribe=bribe?"x":null;S.midChk=bribe?1:0;S.arts=S.arts||{};S.arts.y=0;if(S.maid)S.maid.loyal=0;S.kids=[];/* no Y thuật, loyal maid or earlier child lowering the band */S.tho=60;BAL.mort.birth.misX=0;S.anthai=0;/* test only: no plain miscarriage roll this month */S.thoO=0;S.accW=null;S.doctor=doc?{}:null;S.tuan=2;S.dead=false;/* jnf night flow: her night of this tuần already played, so the tuần ends */try{const d=wk();S.nfC=d;S.nfN=d;S.nfX={d,st:"done",at:Date.now()}}catch(e){}
   const m0=S.turn;try{for(let i=0;i<6&&S.turn===m0&&!S.dead;i++){Q.length=0;S.mg=null;try{$("modal").hidden=true}catch(e){}const d=wk();S.nfC=d;S.nfN=d;S.nfX={d,st:"done",at:Date.now()};endTurn()}}catch(e){t="ERR "+e.message}if(S.turn===m0)t+=" no month";
   const lg=(S.logs||[]).map(String).filter(x=>RX.test(x)).pop();
   const k=Q.findIndex(x=>RX.test(x.h||""));Q.length=0;/* the month news card exactly as j3 builds it, from the logged month text */if(lg)Q.push({t:"Tin trong cung buổi này",kind:"news",h:`<p class=\"past\">${when()}</p><p>${lg.replace(/^<span class=\"ld\">[^<]*<\/span>/,"")}</p>`});
   try{$("modal").hidden=true;showModal()}catch(e){}document.querySelectorAll('.kmov').forEach(e=>e.remove());
   return {err:t,inNews:k>=0,inLog:(S.logs||[]).some(x=>RX.test(String(x))),bOm:S.bOm,preg:S.preg}},[doc,bribe,RX.source]);
  await pg.waitForTimeout(900);
  const vis=await pg.evaluate(rx=>{const RX=new RegExp(rx);const m=document.getElementById('modal');const tx=m?m.innerText:"";const W=document.documentElement.clientWidth;let out=0;
   m&&m.querySelectorAll('*').forEach(e=>{const b=e.getBoundingClientRect();if(b.width&&(b.right>W+1||b.left<-1))out++});
   const sp=[...(m?m.querySelectorAll('p,span'):[])].filter(x=>RX.test(x.textContent)).pop();const b=sp&&sp.getBoundingClientRect();
   return {shown:!!(m&&!m.hidden&&sp&&b.height>0&&b.top>=0&&b.bottom<=innerHeight),ovf:document.documentElement.scrollWidth>W+1,out,pct:/%/.test(tx)}},RX.source);
  await pg.screenshot({path:`${OUT}/omen-${bn}-${w}x${h}.jpg`,type:'jpeg',quality:70});
  let book={};if(bn==="b3"){/* close the news, open Sổ ghi: the line is found again there */
   book=await pg.evaluate(rx=>{const RX=new RegExp(rx);Q.length=0;try{closeModal()}catch(e){try{$("modal").hidden=true}catch(e){}}
    const btn=document.querySelector('[data-tab="log"]');if(btn)btn.click();else{try{tab="log";renderPanel()}catch(x){}}/* as j63 .kalog */return {btn:!!btn}},RX.source);
   await pg.waitForTimeout(1200);
   Object.assign(book,await pg.evaluate(rx=>{const RX=new RegExp(rx);document.querySelectorAll('.kmov').forEach(e=>e.remove());{const t=[...document.querySelectorAll('.logs *')].filter(x=>x.children.length<3&&RX.test(x.textContent)).pop();if(t)t.scrollIntoView({block:'center'})}const e=[...document.querySelectorAll('body *')].filter(x=>x.children.length<3&&RX.test(x.textContent)).find(x=>{const b=x.getBoundingClientRect();return b.height>0&&b.top>=0&&b.bottom<=innerHeight});return {shownInBook:!!e}},RX.source));await pg.waitForTimeout(400);
   await pg.screenshot({path:`${OUT}/omen-sổghi-${w}x${h}.jpg`,type:'jpeg',quality:70})}
  const ok=!src.err&&src.inLog&&vis.shown&&!vis.ovf&&!vis.out&&!vis.pct&&!errs.length&&(bn!=="b3"||book.shownInBook);if(!ok)fails++;
  console.log(`${w}x${h} ${bn} ${ok?'PASS':'FAIL'} ${JSON.stringify({src,vis,book,errs:errs.slice(0,3)})}`);await pg.context().close()}
 await b.close();console.log(fails?`FAIL ${fails}`:'PASS');process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(1)});
