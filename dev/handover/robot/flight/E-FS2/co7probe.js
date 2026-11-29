const {chromium}=require('playwright');
(async()=>{
 const out='/home/user/wt/probe/co7';require('fs').mkdirSync(out,{recursive:true});
 const ctx=await chromium.launchPersistentContext('/home/user/wt/probe/prof',{viewport:{width:1180,height:820},deviceScaleFactor:1,hasTouch:true});const b=ctx;
 const p=ctx.pages()[0]||await ctx.newPage(); const errs=[];
 p.on('pageerror',e=>errs.push('PAGEERR '+e.message)); 
 await p.goto('https://thientran2711.github.io/cung-tuong-mong/',{waitUntil:'domcontentloaded'});
 await p.waitForFunction(()=>typeof kg82Play==='function'&&typeof BAL!=='undefined',null,{timeout:180000}).catch(e=>console.log('wait fail',e.message));
 await p.waitForTimeout(5000);
 console.log('build',await p.evaluate(()=>JSON.stringify(window.CTM_BI||null)));
 const r=await p.evaluate(()=>{try{if(!document.getElementById('ov')){const d=document.createElement('div');d.id='ov';d.className='ov';document.body.appendChild(d)};kg82Play('co7',(x)=>{window.__ended=x});return 'opened'}catch(e){return 'ERR '+e.message}});
 console.log('open',r); await p.waitForTimeout(4000); await p.screenshot({path:out+'/0-open.png'});
 const state=()=>p.evaluate(()=>{const g=document.querySelector('#kg82 .goban');if(!g)return {goban:false,txt:(document.getElementById('kg82')||{}).innerText};const cs=[...g.querySelectorAll('button')];return {goban:true,filled:cs.filter(c=>c.textContent.trim()).length,disabled:cs.filter(c=>c.disabled).length,sc:(document.getElementById('kgkysc')||{}).textContent,scTitle:(document.getElementById('kgkysc')||{}).title,rect:cs.slice(0,1).map(c=>{const r=c.getBoundingClientRect();return [r.x,r.y,r.width,r.height]})}});
 console.log('state0',JSON.stringify(await state()));console.log('kg82',JSON.stringify(await p.evaluate(()=>{const k=document.getElementById('kg82');return k?{t:k.innerText.slice(0,300),btn:[...k.querySelectorAll('button')].map(b=>b.innerText.trim().slice(0,30)).slice(0,8)}:null})));
 for(const i of [24,17,25]){
  const c=await p.evaluate(i=>{const b=document.querySelectorAll('#kg82 .goban button')[i];if(!b)return null;const r=b.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2,el=document.elementFromPoint(x,y);return {x,y,hit:el===b,top:el&&(el.tagName+'.'+el.className+'#'+el.id)}},i);
  console.log('cell',i,JSON.stringify(c)); if(!c)break;
  await p.touchscreen.tap(c.x,c.y); await p.waitForTimeout(2500);
  await p.screenshot({path:out+`/tap-${i}.png`}); console.log('after',i,JSON.stringify(await state()));
 }
 console.log('errs',errs.slice(0,5)); await b.close();
})();
