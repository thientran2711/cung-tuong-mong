/* F-TUT zero-visual-change check: the same sổ (dump save), every tour step's kitCoach drawn the same way on two builds → geometry of hole / card / tap blockers / marks + a screenshot each */
const {chromium}=require('playwright');const fs=require('fs');const [,,BASE,VP,OUT]=process.argv;fs.mkdirSync(OUT,{recursive:true});
const D=JSON.parse(fs.readFileSync(''+(process.env.DUMP||'ktut-loop-dump-full.json')+'','utf8'));const V={fold:[755,1000],ipad:[1180,820]}[VP];
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:V[0],height:V[1]},serviceWorkers:'block',reducedMotion:'reduce'});
 await ctx.addInitScript(()=>{let s=11;Math.random=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646};const t0=1796060000000;Date.now=()=>t0+Math.floor(performance.now())});
 const p=await ctx.newPage();p.setDefaultTimeout(0);
 await p.goto(BASE+'/',{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof deser==='function',null,{timeout:0});
 await p.evaluate(ls=>{localStorage.clear();for(const k in ls)localStorage.setItem(k,ls[k]);localStorage.setItem('hclh-tut-test','1')},D.ls);await p.reload({waitUntil:'domcontentloaded'});
 await p.waitForFunction(()=>typeof deser==='function'&&document.querySelector('#slots button[data-load="1"]'),null,{timeout:0});await p.waitForTimeout(1500);
 await p.evaluate(()=>{for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}document.querySelector('#slots button[data-load="1"]').click()});await p.waitForTimeout(4000);
 await p.evaluate(()=>{Q.length=0;showModal();S.buoi=0;used=0;render()});await p.addStyleTag({content:'*{animation:none!important;transition:none!important} canvas{visibility:hidden!important}'});await p.waitForTimeout(1500);
 const n=await p.evaluate(()=>KTUT_STEPS.length);
 for(let i=0;i<n;i++){const id=await p.evaluate(i=>{const s=KTUT_STEPS[i];if(s.when&&!s.when())return null;try{s.prep&&s.prep(false)}catch(e){}return s.id},i);if(!id)continue;await p.waitForTimeout(1500);
  await p.evaluate(i=>{const s=KTUT_STEPS[i];kitCoach({person:true,title:typeof s.title==='function'?s.title():s.title,sub:'lời dặn',html:typeof s.html==='function'?s.html():s.html,target:s.target,pad:s.pad,interact:s.interact,marks:s.marks,side:s.side,big:s.big,btns:[{k:'skip',t:'Bỏ qua lời dặn',alt:true},{k:'next',t:'Tiếp'}]})},i);
  await p.waitForTimeout(900);
  const g=await p.evaluate(()=>{const R=e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height].map(Math.round).join(',')};const k=document.getElementById('ktut');const h=k.querySelector('.ktut-hole');
   return {hole:h&&!h.hidden?R(h):'-',card:R(k.querySelector('.ktut-card')),blks:[...k.querySelectorAll('.ktut-blk')].map(R).join(';'),marks:[...k.querySelectorAll('.ktut-mark')].map(R).join(';'),dim:!!k.querySelector('.ktut-dim'),say:k.querySelector('.ktut-say').innerHTML.length}});
  await p.screenshot({path:`${OUT}/${String(i).padStart(2,'0')}-${id}.png`});console.log(JSON.stringify({i,id,...g}));await p.evaluate(()=>kitCoachOff())}
 await b.close()})();
