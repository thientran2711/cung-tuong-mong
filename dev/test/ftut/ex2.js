/* F-TUT replay on host mode (iframe #krotf, may be rotated): evaluate inside the game frame, REAL touch at the element's page box centre */
const {chromium}=require('playwright');const fs=require('fs');
const [,,BASE,VP,OUT,STEPS]=process.argv;const D=JSON.parse(fs.readFileSync(''+(process.env.DUMP||'ktut-loop-dump-full.json')+'','utf8'));
const V={fold:{w:755,h:1000},ipad:{w:1180,h:820},cover:{w:452,h:1158}}[VP];
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:V.w,height:V.h},hasTouch:true,isMobile:V.w<1100,serviceWorkers:'block'});
 const p=await ctx.newPage();p.setDefaultTimeout(120000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await p.goto(BASE+'/?khost=1&krot=1',{waitUntil:'domcontentloaded',timeout:0});
 await p.evaluate(ls=>{localStorage.clear();for(const k in ls)localStorage.setItem(k,ls[k]);localStorage.setItem('hclh-tut-test','1')},D.ls);
 await p.reload({waitUntil:'domcontentloaded'});
 const fr=async()=>{for(let i=0;i<600;i++){const f=p.frames().find(f=>f!==p.mainFrame());if(f){try{if(await f.evaluate(()=>typeof deser==='function'))return f}catch(e){}}await p.waitForTimeout(500)}throw new Error('no frame')};
 let F=await fr();await p.waitForTimeout(2500);
 const tapBy=async(src,arg)=>{const ok=await F.evaluate(([src,arg])=>{document.querySelectorAll('[data-ftt]').forEach(e=>e.removeAttribute('data-ftt'));const e=(new Function('arg','return ('+src+')(arg)'))(arg);if(!e)return false;e.setAttribute('data-ftt','1');return true},[src,arg]);if(!ok)return false;const h=await F.$('[data-ftt]');const bb=await h.boundingBox();if(process.env.DBG)console.log('bb',JSON.stringify(bb));if(!bb)return false;await p.touchscreen.tap(bb.x+bb.width/2,bb.y+bb.height/2);await p.waitForTimeout(1200);return true};
 const byText=`re=>{const R=new RegExp(re);const vis=e=>e&&e.getClientRects().length;const hit=e=>{const q=e.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return !!h&&(h===e||e.contains(h))};return [...document.querySelectorAll('button,[data-kglink]')].filter(e=>vis(e)&&hit(e)).find(e=>R.test((e.textContent||'').trim().replace(/\\s+/g,' ')))||null}`;
 const bySel=`q=>[...document.querySelectorAll(q)].find(e=>e.getClientRects().length&&!e.hidden)||null`;
 const drainPick=`()=>{if(!Q.length)return null;const vis=e=>e&&e.getClientRects().length;const hit=e=>{const q=e.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return h&&(h===e||e.contains(h))};const c=[...document.querySelectorAll('#modal .kit-x,#modal .opt,#modal .kbtn,#rtoast button,button.kit-x')].filter(e=>vis(e)&&hit(e)&&!e.disabled);return c.find(e=>e.classList.contains('kit-x'))||c[0]||null}`;
 const st=()=>F.evaluate(()=>(typeof S==="undefined"||!S)?{noS:1}:({Q:Q.map(m=>m.t),place:S.place,buoi:S.buoi,used,ktut:!!document.querySelector('#ktut:not([hidden]) .ktut-card')}));
 let i=0;for(const s of STEPS.split(' ;; ').filter(Boolean)){i++;let ok;
  if(s.startsWith('EVAL:'))ok=await F.evaluate(s.slice(5));else if(s.startsWith('UNTIL:')){ok=0;for(let n=0;n<720;n++){try{if(await F.evaluate(s.slice(6))){ok=1;break}}catch(e){}await p.waitForTimeout(500);try{F=await fr()}catch(e){}}}else if(s.startsWith('PTAP:')){const [x,y]=s.slice(5).split(',').map(Number);await p.touchscreen.tap(x,y);await p.waitForTimeout(800);ok=1}else if(s.startsWith('WAIT:')){await p.waitForTimeout(+s.slice(5));ok=1}
  else if(s.startsWith('SEL:'))ok=await tapBy(bySel,s.slice(4));
  else if(s==='DRAIN'){ok=0;for(let n=0;n<20;n++){if(!await tapBy(drainPick,null))break;ok++}}
  else ok=await tapBy(byText,s);
  try{F=await fr()}catch(e){}
  await p.screenshot({path:OUT+'-'+i+'.png'});console.log(i,s.slice(0,40),'->',JSON.stringify(ok),JSON.stringify(await st()))}
 console.log('errs',JSON.stringify(errs));await b.close()})();
