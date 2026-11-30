/* night-tray stills (review/night-tray): her cycle tuần, the played night outside her cycle, her card turned → the tray scene final still.
   usage: node dev/test/night-tray-shot.js <url> <outdir>   (Fold 755x1000 + iPad 1180x820, DSF 1; shots stay OUTSIDE git) */
const {chromium}=require('playwright');const [,,URL,OUT]=process.argv;
(async()=>{const b=await chromium.launch();
 for(const [nm,w,h] of [["fold",755,1000],["ipad",1180,820]]){const ctx=await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce',serviceWorkers:'block'});
  await ctx.addInitScript(()=>{let a=777;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}});
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.setDefaultTimeout(0);
  await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof ldRoll==='function',null,{timeout:0});await p.waitForTimeout(2500);
  const info=await p.evaluate(()=>{for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}try{localStorage.clear()}catch(e){}window.__nlInner=1;window.__bot=1;document.getElementById('title').hidden=true;
   for(let i=0;i<60;i++){start();if(!isSrv()&&!(typeof isKc==="function"&&isKc()))break}Q.length=0;S.age=20;S.preg=0;
   const nc=nightCh;nightCh=function(q){q=q||S;const c=nc.apply(this,arguments);return q===S?(c>0?c*50:0):c};let hit=null;
   const f0=flip;flip=function(){const r=f0.apply(this,arguments);try{const L=ldNow(),d=S.nightWhy;if(!hit&&L&&L.p>=0&&d&&d.wk===wk()&&d.pick==="me"){const cd=cycleDaysOf(S,null,0)||[];if(cd.some(x=>Math.floor((x-1)/10)===S.tuan))hit={wk:wk(),day:L.days[L.p].d,cd,me:(cfDeckOf(d).find(c=>c.id==="me")||{}).bar}}}catch(e){}return r};
   const drain=()=>{for(let n=0;n<80&&Q.length;n++){const m=Q[0];const o=m.opts||m.o;if(o&&o.length){let i=m.pid==="nfch"?o.findIndex(x=>x.n==="Thôi"):m.pid==="cyrep"?0:o.findIndex(x=>!/Cáo bệnh|Tiến cử|Thôi/.test(x.n||""));if(i<0)i=0;try{chooseM(i)}catch(e){Q.shift()}if(Q[0]===m)Q.shift()}else Q.shift();S.mg=0}};
   for(let d=0;d<30&&!hit;d++){const w=wk();for(let g=0;g<14&&wk()===w&&!hit;g++){drain();S.toMorning=0;used=4;S.buoi=B4L;nextBuoi()}if(!hit)drain();S.preg=0}
   nightCh=nc;flip=f0;window.__bot=0;for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}try{render()}catch(e){}try{document.querySelectorAll('.kmov').forEach(e=>e.remove())}catch(e){}if(typeof KMQ!=="undefined"&&Array.isArray(KMQ))KMQ.length=0;
   const plan=cfPlanOf();const deck=cfDeckOf(S.nightWhy);
   kitCardFlip({deck,pick:plan.pick,turned:plan.turned,night:plan.night,resHTML:cfResHTML(plan,plan),seal:!plan.pending});return {hit,plan,n:deck.length,bars:deck.filter(c=>c.bar).map(c=>c.id)}});
  await p.waitForTimeout(4000);await p.mouse.click(w/2,h/2);await p.waitForTimeout(2500);
  await p.screenshot({path:`${OUT}/${nm}.png`});console.log(nm,JSON.stringify(info),"errs",errs.length,errs.slice(0,2).join("|"));await ctx.close()}
 await b.close()})();
