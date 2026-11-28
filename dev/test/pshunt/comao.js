/* repro: lãnh cung, fallen consort person view, plaque «Đưa cơm áo» → real tap → «Chọn»/✓ real tap → does anything happen? */
const closeM=async p=>{for(let i=0;i<8;i++){const c=await p.evaluateHandle(()=>[...document.querySelectorAll('.kmov [data-km-close],.kmov button,#modal button')].find(b=>b.getBoundingClientRect().width>5&&/Đã hiểu|Bước vào|Nhận|Đã rõ/.test(b.textContent))||null);if(!(await c.evaluate(e=>!!e)))break;const r=await c.boundingBox();await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);await p.waitForTimeout(1200)}};
const {chromium}=require('playwright');const {autoDismissRoulette}=require('/home/user/wt/psp/dev/test/lib/roulette.js');
const [,,URL,DEV='fold']=process.argv;const VP=DEV==='ipad'?{width:1180,height:820}:{width:755,height:1000};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:VP,hasTouch:true,isMobile:DEV!=='ipad',serviceWorkers:'block'});await autoDismissRoulette(ctx);
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(URL,{waitUntil:'domcontentloaded',timeout:180000});await p.waitForFunction(()=>typeof start==='function'&&typeof dfOpen==='function',null,{timeout:180000});await p.waitForTimeout(1500);
 await p.evaluate(()=>{window.__kringOff=1;localStorage.clear();document.getElementById('title').hidden=true;for(let i=0;i<60;i++){try{nlNew()}catch(e){}start();if(!isSrv())break}Q.length=0;document.getElementById('modal').hidden=true;document.querySelectorAll('#kload,#kroul,#kroulw,#klife,.kroul,#dawn').forEach(e=>e.remove());
  const v=liveRivals(true).find(x=>!x.queen);v.out=1;cold('Bị vu cáo');Q.length=0;document.getElementById('modal').hidden=true;S.bac=300;render()});
 await p.waitForTimeout(2000);
 for(let i=0;i<8;i++){const c=await p.evaluateHandle(()=>[...document.querySelectorAll('.kmov [data-km-close],.kmov button,#modal button')].find(b=>b.getBoundingClientRect().width>5&&/Đã hiểu|Bước vào|Nhận|Đã rõ/.test(b.textContent))||null);if(!(await c.evaluate(e=>!!e)))break;const r=await c.boundingBox();await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);await p.waitForTimeout(1200)}
 const ppl=await p.evaluate(()=>curPeople().map((x,i)=>i+':'+x.kind+':'+(x.name||'')));console.log('people',ppl.join(' | '));
 const fi=await p.evaluate(()=>curPeople().findIndex(x=>x.kind==='fallen'));
 const tok=await p.evaluateHandle(fi=>{const L=[...document.querySelectorAll('#tokens .tok')].filter(e=>e.getBoundingClientRect().width>10&&!e.classList.contains('me'));return L.find(e=>/Phế|phi|tần/i.test(e.textContent))||L[0]},fi);
 const bb=await tok.boundingBox();console.log('tok',bb&&Math.round(bb.x),bb&&Math.round(bb.y),await tok.evaluate(e=>e.textContent.slice(0,40)));
 if(bb)await p.touchscreen.tap(bb.x+bb.width/2,bb.y+bb.height/2);await p.waitForTimeout(1800);
 await p.waitForTimeout(3000);await closeM(p);
 let foc=await p.evaluate(()=>!!(window.DF&&DF.F));if(!foc){await p.evaluate(fi=>dfOpen(fi),fi);await p.waitForTimeout(1500)}
 await p.waitForTimeout(2500);await closeM(p);await p.screenshot({path:`/home/user/wt/psp-out/probe/comao-${DEV}-1.png`});
 const pl=await p.evaluateHandle(()=>[...document.querySelectorAll('.kfoc *')].filter(e=>e.children.length<8&&/Đưa cơm áo/.test(e.textContent)&&e.getBoundingClientRect().width>20).sort((a,b)=>a.textContent.length-b.textContent.length)[0]||null);
 const has=await pl.evaluate(e=>!!e);console.log('plaque Đưa cơm áo shown:',has);
 if(has){const r=await pl.boundingBox();await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);await p.waitForTimeout(1500);await closeM(p);await p.screenshot({path:`/home/user/wt/psp-out/probe/comao-${DEV}-2.png`});
  const s0=await p.evaluate(()=>({bac:S.bac,duc:S.duc,khac:typeof used!=='undefined'?used:null}));
  const ok=await p.evaluateHandle(()=>{const L=[...document.querySelectorAll('button,[role=button],.khok,.kpk-gob,[class*=go]')].filter(b=>{const r=b.getBoundingClientRect();return r.width>5&&r.width<80&&/✓/.test(b.textContent)&&getComputedStyle(b).visibility!=='hidden'});return L[0]||null});
  const okb=await ok.evaluate(e=>e&&(e.className+' «'+e.textContent+'» '+(e.getAttribute('aria-label')||'')));console.log('confirm button',okb);
  if(okb){const r2=await ok.boundingBox();await p.touchscreen.tap(r2.x+r2.width/2,r2.y+r2.height/2);await p.waitForTimeout(2500);await p.screenshot({path:`/home/user/wt/psp-out/probe/comao-${DEV}-3.png`})}
  {const bq=await p.evaluateHandle(()=>[...document.querySelectorAll('button,[role=button],div')].filter(b=>/^\s*Bỏ qua/.test(b.textContent)&&b.getBoundingClientRect().width>20&&b.getBoundingClientRect().width<300).pop()||null);if(await bq.evaluate(e=>!!e)){const r3=await bq.boundingBox();await (DEV==='ipad'?p.mouse.click(r3.x+r3.width/2,r3.y+r3.height/2):p.touchscreen.tap(r3.x+r3.width/2,r3.y+r3.height/2));await p.waitForTimeout(3000);await p.screenshot({path:`/home/user/wt/psp-out/probe/comao-${DEV}-4.png`})}}
  const s1=await p.evaluate(()=>({bac:S.bac,duc:S.duc,khac:typeof used!=='undefined'?used:null,q:Q.length,modal:!document.getElementById('modal').hidden}));console.log('before',JSON.stringify(s0),'after',JSON.stringify(s1))}
 console.log('errs',errs.slice(0,3));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
