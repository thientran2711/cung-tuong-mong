const {chromium}=require('playwright');const {autoDismissRoulette}=require('/home/user/wt/psp/dev/test/lib/roulette.js');
(async()=>{const b=await chromium.launch();
for(const DEV of ['fold','ipad']){const VP=DEV==='ipad'?{width:1180,height:820}:{width:755,height:1000};
 const ctx=await b.newContext({viewport:VP,hasTouch:DEV!=='ipad',isMobile:DEV!=='ipad',serviceWorkers:'block'});await autoDismissRoulette(ctx);
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('http://127.0.0.1:8731/index.html',{waitUntil:'domcontentloaded',timeout:180000});await p.waitForFunction(()=>typeof start==='function'&&typeof selxBanHoa==='function',null,{timeout:180000});await p.waitForTimeout(1500);
 const st=await p.evaluate(()=>{localStorage.clear();document.getElementById('title').hidden=true;start();return {kc:typeof isKc==='function'&&isKc(),orig:S.origin&&S.origin.k}});
 await p.waitForTimeout(6000);
 await p.evaluate(()=>{document.querySelectorAll('#kroul,#kroulw,#klife,.kroul,#dawn').forEach(e=>e.remove())});
 const r=await p.evaluate(()=>{const x=selxBanHoa();return {ret:String(x).slice(0,60),dead:!!S.dead}});
 for(const t of [500,3000,8000]){await p.waitForTimeout(t);await p.screenshot({path:`/home/user/wt/psp-out/probe/banhoa-${DEV}-${t}.png`});
  const v=await p.evaluate(()=>{const vis=e=>{if(!e)return false;const r=e.getBoundingClientRect();return r.width>5&&r.height>5&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).display!=='none'};
   const B=[...document.querySelectorAll('button')].filter(vis).map(b=>b.textContent.trim().slice(0,30)).filter(Boolean);return {dead:!!S.dead,modal:!document.getElementById('modal').hidden,kend:!!document.querySelector('.kend,#kend,.kend-card,.kendscr'),btns:B.slice(0,12)}});
  console.log(DEV,t,JSON.stringify(st),JSON.stringify(r),JSON.stringify(v))}
 console.log('errs',errs.slice(0,3));await ctx.close()}
 await b.close()})();
