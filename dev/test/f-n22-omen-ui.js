/* F-N22-OMEN UI: the omen line in the month news at Fold 755x1000 + iPad 1180x820. Her pregnancy at month 6, Sức 20, age 40, no thái y
   → the month ends → the line («hung hiểm» band) must be visible on screen, no '%', no horizontal overflow, no page error.
   usage: node dev/test/f-n22-omen-ui.js <index.html> <outdir> */
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');const OUT=process.argv[3]||'/tmp';fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch();let fails=0;
 for(const [w,h] of [[755,1000],[1180,820]]){const pg=await (await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce',serviceWorkers:'block'})).newPage();
  const errs=[];pg.on('pageerror',e=>errs.push(e.message.slice(0,200)));await pg.route(/\.(mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
  await pg.goto('file://'+path.resolve(process.argv[2]),{waitUntil:'domcontentloaded'});await pg.waitForFunction(()=>typeof start==='function');await pg.waitForTimeout(2500);
  await pg.evaluate(()=>{try{localStorage.clear()}catch(e){}try{kitRoulette=function(){};const t=document.getElementById('title');if(t)t.hidden=true}catch(e){}SLOT=3;try{store.set(NL_KEY,null)}catch(e){}for(let i=0;i<60;i++){start();if(!isSrv())break}Q.length=0;try{NLP=null}catch(e){}/* as dev/test/mortality-ui.js */
   S.preg=6;S.fake=0;S.hidden=false;S.bOm=0;S.suc=20;S.age=40;S.doctor=null;S.tuan=TUAN.length-1;S.buoi=3;try{render()}catch(e){}});
  await pg.waitForTimeout(500);
  await pg.waitForTimeout(2500);/* let the new-life intro (klife, Kiếp card, motion layer) settle, then clear it */
  const r=await pg.evaluate(()=>{let t="",ev="";try{NLP=null}catch(e){}document.querySelectorAll('.kmov,.kroul,#kroulw').forEach(e=>e.remove());const kl=document.getElementById('klife');if(kl)kl.hidden=true;/* monthTick() directly (as dev/test/mortality.js), then the month news exactly as j3 endTurn shows it */
   try{Q.length=0;ev=monthTick()||"";Q.length=0;Q.push({t:"Tin trong cung buổi này",kind:"news",h:`<p class="past">${when()}</p><p>${ev}</p>`});showModal();render();document.querySelectorAll('.kroul,#kroulw').forEach(e=>e.remove());const kl=document.getElementById('klife');if(kl)kl.hidden=true/* the new-life intro scene of start() */}catch(e){t="ERR "+e.message}
   return {err:t,inNews:/hung hiểm/.test(ev),bOm:S.bOm,preg:S.preg}});
  await pg.waitForTimeout(1200);
  const vis=await pg.evaluate(()=>{const m=document.getElementById('modal');const tx=m?m.innerText:"";const W=document.documentElement.clientWidth;let out=0;
   m&&m.querySelectorAll('*').forEach(e=>{const b=e.getBoundingClientRect();if(b.width&&(b.right>W+1||b.left<-1))out++});
   const sp=[...(m?m.querySelectorAll('span.r'):[])].find(x=>/hung hiểm/.test(x.textContent));const b=sp&&sp.getBoundingClientRect();
   return {mt:tx.slice(0,120),hid:m&&m.hidden,shown:!!(m&&!m.hidden&&sp&&b.height>0&&b.top>=0&&b.bottom<=innerHeight),box:b&&[b.left,b.top,b.right,b.bottom].map(Math.round),ovf:document.documentElement.scrollWidth>W+1,out,pct:/%/.test(tx)}});
  const top=await pg.evaluate(()=>{const m=document.getElementById('modal');const b=m.getBoundingClientRect();let e=document.elementFromPoint(innerWidth/2,innerHeight/2);const L=[];while(e&&L.length<4){L.push(e.tagName+'#'+e.id+'.'+String(e.className).slice(0,30));e=e.parentElement}return L.join('<')});console.log('top',top);await pg.screenshot({path:`${OUT}/omen-${w}x${h}.jpg`,type:'jpeg',quality:70});
  const ok=!r.err&&r.inNews&&vis.shown&&!vis.ovf&&!vis.out&&!vis.pct&&!errs.length;if(!ok)fails++;
  console.log(`${w}x${h} ${ok?'PASS':'FAIL'} ${JSON.stringify({r,vis,errs:errs.slice(0,3)})}`)}
 await b.close();console.log(fails?`FAIL ${fails}`:'PASS');process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(1)});
