/* topbar-box-relay-perf (K-TB-FIT-RELAY, T17): boxPaint calls (= reads of #kntbox's rect, one per paint that reaches the spot check) + main-thread ms (CDP TaskDuration) for the same busy script,
   LIVE vs branch. Script: life started, one sticky notice, 40 x (weather word change + render + 2 frames), then 20 forced text re-lays. usage: node dev/measure/topbar-box-relay-perf.js <url> [WxH] [runs] */
const {chromium}=require('playwright');const [,,URL,SZ='412x1058',RUNS='6']=process.argv;const sleep=t=>new Promise(r=>setTimeout(r,t));
(async()=>{const b=await chromium.launch();const [W,H]=SZ.split('x').map(Number);const res=[];
 for(let k=0;k<+RUNS;k++){const ctx=await b.newContext({viewport:{width:W,height:H},hasTouch:true,isMobile:W<1100,serviceWorkers:'block'});const p=await ctx.newPage();
  await p.goto(URL+'?khost=0',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&window.__ctmBuilt===1,null,{timeout:120000});
  await p.evaluate(()=>{const kl=document.getElementById('kload');if(kl)kl.remove();localStorage.clear();SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0});await sleep(4000);
  await p.evaluate(async()=>{Q.length=0;kitNotice({id:'pf',kind:'tin',line:'t',text:'t',sticky:true});render();await document.fonts.ready});await sleep(1500);
  const cdp=await ctx.newCDPSession(p);await cdp.send('Performance.enable');const m0=(await cdp.send('Performance.getMetrics')).metrics.find(x=>x.name==='TaskDuration').value;
  const calls=await p.evaluate(async()=>{let n=0;const o=Element.prototype.getBoundingClientRect;Element.prototype.getBoundingClientRect=function(){if(this.id==='kntbox')n++;return o.call(this)};
   const f=()=>new Promise(r=>requestAnimationFrame(r));const keys=Object.keys(WX_BUOI);
   for(let i=0;i<40;i++){S.buoi=i%4;S.wx.b=keys[i%keys.length];S.wx.n=WX_BUOI[S.wx.b][S.buoi][0];render();await f();await f()}
   const tw=document.createTreeWalker(document.querySelector('header.hud'),NodeFilter.SHOW_TEXT);const nd=[];let t;while((t=tw.nextNode()))if(t.nodeValue.trim()&&!t.parentElement.closest('#kntbox'))nd.push(t);
   for(let i=0;i<20;i++){const x=nd[i%nd.length];x.nodeValue=x.nodeValue+'.';await f();await f()}
   Element.prototype.getBoundingClientRect=o;return n});
  const m1=(await cdp.send('Performance.getMetrics')).metrics.find(x=>x.name==='TaskDuration').value;res.push([calls,Math.round((m1-m0)*1000)]);await ctx.close()}
 await b.close();console.log(SZ,'calls',res.map(r=>r[0]).join(','),'· main-thread ms',res.map(r=>r[1]).join(','),'· mean calls',(res.reduce((a,r)=>a+r[0],0)/res.length).toFixed(1),'· mean ms',(res.reduce((a,r)=>a+r[1],0)/res.length).toFixed(0))})();
