const { chromium } = require('playwright'); const fs=require('fs');
const [,,out]=process.argv; const KP=eval('('+fs.readFileSync('kp.txt','utf8')+')');
(async()=>{
 const ctx=await chromium.launchPersistentContext('/tmp/claude-0/s/probe/prof-lpd',{viewport:{width:1180,height:820},deviceScaleFactor:1,serviceWorkers:'block'});
 const p=ctx.pages()[0]||await ctx.newPage();
 await p.goto('https://thientran2711.github.io/cung-tuong-mong/',{waitUntil:'load',timeout:120000}); await p.waitForTimeout(8000);
 const tapText=async re=>{const r=await p.evaluate(src=>{const R=new RegExp(src,'i');const b=[...document.querySelectorAll('button')].find(x=>x.offsetParent&&R.test(x.innerText.replace(/\s+/g,' ')));if(!b)return null;const q=b.getBoundingClientRect();return [q.x+q.width/2,q.y+q.height/2]},re); if(r){await p.mouse.click(r[0],r[1]);return true}return false};
 for(let i=0;i<12;i++){ for(const re of ['^Đã hiểu$','^Tiếp tục kiếp này','^Chơi một mình']) if(await tapText(re)) break; await p.waitForTimeout(2500);
   const k=await p.evaluate(KP); if(k&&k.opts.some(o=>/kopt/.test(o.cls))){ fs.writeFileSync(out+'.json',JSON.stringify(k,null,1)); await p.screenshot({path:out+'.png'}); console.log('CAP',k.title); break } }
 await ctx.close();
})();
