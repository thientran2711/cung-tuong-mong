/* F-TUT replay helper: load the s22 #ktut dump save on a build, real touch, report the state */
const {chromium}=require('playwright');const fs=require('fs');
const [,,BASE,VP,OUT]=process.argv;const D=JSON.parse(fs.readFileSync(''+(process.env.DUMP||'ktut-loop-dump-full.json')+'','utf8'));
const V={fold:{w:755,h:1000,q:''},ipad:{w:1180,h:820,q:''},cover:{w:452,h:1158,q:'?khost=1&krot=1'}}[VP];
module.exports=async function(){const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:V.w,height:V.h},hasTouch:true,isMobile:false,serviceWorkers:'block'});
 const p=await ctx.newPage();p.setDefaultTimeout(60000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 const url=BASE+'/'+V.q;await p.goto(url,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof deser==='function',null,{timeout:0});
 await p.evaluate(ls=>{localStorage.clear();for(const k in ls)localStorage.setItem(k,ls[k]);localStorage.setItem('hclh-tut-test','1')},D.ls);
 await p.reload({waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof deser==='function'&&document.querySelector('#slots button[data-load="1"]'),null,{timeout:0});await p.waitForTimeout(2000);
 return {b,p,errs,V}};
