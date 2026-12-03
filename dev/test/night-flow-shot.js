/* night-flow stills (E2-NIGHT-FLOW LOOK GATE): Fold 755x1000 + iPad 1180x820, DSF 1; shots stay OUTSIDE git.
   1 the night screen (notice + chamber + set Nhẹ/Vừa/Nặng) · 2 the turned Nặng card + «Đổi người ›» · 2b its one-tap result · 2c the link's rival picker · 3 the result · 4 hidden-pregnant variant · 5 its Nhẹ result.
   usage: node dev/test/night-flow-shot.js <url> <outdir> */
const {chromium}=require('playwright');const fs=require('fs');const [,,URL,OUT]=process.argv;fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch();
 for(const [dev,w,h] of [['fold',755,1000],['ipad',1180,820]]){const ctx=await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce',serviceWorkers:'block'});const p=await ctx.newPage();p.setDefaultTimeout(0);
  await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof NSTART==='object',null,{timeout:0});await p.waitForTimeout(3000);
  const prep=async(mode)=>{await p.evaluate((mode)=>{for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}try{localStorage.clear()}catch(e){}SLOT=3;window.__nlInner=1;window.__bot=1;document.getElementById('title').hidden=true;
    for(let i=0;i<60;i++){start();if(!isSrv()&&!(typeof isKc==="function"&&isKc())&&!(window.cycOn&&cycOn(S))&&!(typeof cyTray==="function"&&cyTray(S)))break}/* RV-E2-22: a start not in kỳ nguyệt sự (else every act is locked) */Q.length=0;S.preg=0;S.pregUnk=0;S.hidden=false;S.sung=50;S.bac=200;S.ntk=null;S.ntTry=null;
    if(mode==='hid'){S.preg=1;S.pregWk=wk();S.hidden=true}
    /* E2-NIGHT-SUBLINK: she really knows 3 rivals (j61 met + named), so the Nặng card names its default person and carries «Đổi người ›» */
    {const L=liveRivals(false).filter(x=>x&&x!==S).slice(0,3);S.met=S.met||{};for(const x of L){S.met[x.id]=wk();try{k61Know(x,"gap",true,2)}catch(e){}}}
    window.__bot=0;for(const id of ['kload','kroul','klife']){const x=document.getElementById(id);if(x)x.remove()}try{render()}catch(e){}pushDil(mkP("ksp"),"Đêm thị tẩm");showModal()},mode);
   await p.waitForTimeout(1500);await p.evaluate(()=>{const x=document.getElementById('klife');if(x)x.remove()});await p.waitForTimeout(6000)};
  const shot=async n=>{await p.screenshot({path:`${OUT}/${dev}-${n}.png`});console.log('shot',dev,n)};
  await prep('plain');await shot('1-night-screen');
  /* E2-NIGHT-SUBLINK (CA-E1): 2 the Nặng card turned = its default person + the link «Đổi người ›» (KIT §101.14) · 2b ✓ = ONE tap → its result ·
     2c the link → the rival picker (default first) · 3 a pick → the result */
  const tapQ=async(sel,i=0)=>{const r=await p.evaluate(([s,i])=>{const e=[...document.querySelectorAll(s)].filter(x=>x.getClientRects().length)[i];if(!e)return null;const q=e.getBoundingClientRect();return {x:q.left+q.width/2,y:q.top+Math.min(q.height/2,40)}},[sel,i]);if(r)await p.mouse.click(r.x,r.y);return !!r};
  const CARD='#modal .opts.khand>button.kopt:not(.kosub)';
  if(await tapQ(CARD,2)){await p.waitForTimeout(1500);await shot('2-nang-turned-link');await tapQ('#modal .dlg>.khconf>.khok');await p.waitForTimeout(4000);await shot('2b-nang-one-tap-result')}
  else{await p.evaluate(()=>chooseM(2));await p.waitForTimeout(4000);await shot('2b-nang-one-tap-result')}
  await prep('plain');
  if(await tapQ(CARD,2)){await p.waitForTimeout(1500);await tapQ('#modal .dlg>.khplate .khsub')}else await p.evaluate(()=>{const i=Q[0].opts.findIndex(o=>o.subOf!=null);chooseM(i)});
  await p.waitForTimeout(2500);await shot('2c-link-rival-picker');
  await p.evaluate(()=>{const b=document.querySelector('#modal .opt, #modal .kopt');if(b)b.click()});await p.waitForTimeout(4000);await shot('3-result');
  await prep('hid');await shot('4-hidden-pregnant');
  await p.evaluate(()=>{const b=document.querySelectorAll('#modal .opt')[0];if(b)b.click();else chooseM(0)});await p.waitForTimeout(4000);await shot('5-nhe-result');
  await ctx.close()}
 await b.close()})();
