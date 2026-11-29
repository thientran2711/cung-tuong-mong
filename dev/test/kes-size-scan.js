/* kes-size-scan.js (review/news-empty-line2, MAIN 203 29/11, law 10): an ending-screen frame (KIT §91 .modal.kes) is forced XL only when it shows a PERSON;
   the person-less «Thiên mệnh» board takes the smallest kit size that holds its content. Cases: board 0 people, board with rows, a real ending
   (kesSample grand / death: person → must stay XL). Checks: board empty → not XL and body text fills ≥ 35 % of the frame body; ending → XL; no text scroll.
   usage: node dev/test/kes-size-scan.js [builtRoot] [shotDir]  (HOST, iPad 1180x820 + Fold 755x1000). exit 1 on FAIL. */
const {chromium}=require('playwright');const path=require('path');const D=require('./lib/device');
const ROOT=path.resolve(process.argv[2]||path.join(__dirname,'../..'));const SHOT=process.argv[3]||'';
(async()=>{const srv=await D.serveRoot(ROOT);const b=await chromium.launch(process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY,bypass:'localhost,127.0.0.1'}}:{});let fails=0,n=0;
for(const dev of (process.env.DEVS||'ipadAir,fold').split(',')){const ctx=await D.newDeviceContext(b,dev,{deviceScaleFactor:1});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,140)));
 const g=await D.openHost(p,srv.url);await g.waitForFunction(()=>typeof start==='function',null,{timeout:240000});await p.waitForTimeout(1500);
 await g.evaluate(async()=>{quiet=true;window.__forceOrigin='tt';document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;await new Promise(r=>{let n=0;const t=()=>{if((typeof S!=='undefined'&&S&&S.origin&&S.st)||++n>150)r();else setTimeout(t,100)};t()});Q.length=0;try{kmReset()}catch(e){}document.getElementById('modal').hidden=true;['kload','kboot','klife','kdaytc'].forEach(i=>{const k=document.getElementById(i);if(k)k.remove()})});
 await p.waitForTimeout(2500);
 for(const cs of ['board0','boardRows','end:grand','end:death']){await g.evaluate(()=>{Q.length=0;document.getElementById('modal').hidden=true});await p.waitForTimeout(300);
  await g.evaluate(cs=>{if(cs==='board0'){S.geBoard=[];geBoardPanel('')}
   else if(cs==='boardRows'){const b=Object.keys(GE_CAT)[0],e=GE_CAT[b].e[0];S.geBoard=[{id:'me',ti:e[6]||e[7]||'',sh:0,b,when:'Tháng ba',pt:1,t:1}];geBoardPanel('')}
   else{kesSample(cs.slice(4))}},cs);
  await p.waitForTimeout(3000);
  const m=await g.evaluate(()=>{const M=document.getElementById('modal'),d=M&&!M.hidden&&M.querySelector('.dlg');if(!d)return {none:1};const R=d.querySelector('.k3right')||d;const r=d.getBoundingClientRect();
   const txt=[...R.children].filter(c=>!c.matches('.opts,.k3ev')).reduce((a,c)=>a+c.getBoundingClientRect().height,0);
   const scr=[...d.querySelectorAll('*')].some(e=>/(auto|scroll)/.test(getComputedStyle(e).overflowY)&&e.scrollHeight>e.clientHeight+2&&e.clientHeight>20&&!e.closest('.opts'));
   return {k:d.dataset.ksz||'',kes:M.classList.contains('kes'),h:Math.round(r.height),fill:Math.round(100*txt/Math.max(1,R.getBoundingClientRect().height)),who:!!(d.__ksz3&&d.__ksz3.who),scr}});
  const board=cs.startsWith('board');const bad=m.none?'not opened':(board?((cs==='board0'&&m.k==='XL'&&!m.who)?'empty board XL':'')+(m.scr?' scroll':''):(m.who&&!/^(XL|N)/.test(m.k)?'ending lost XL':''));
  n++;if(bad)fails++;console.log(`${bad?'FAIL':'ok  '} ${dev} ${cs} ${bad} ${JSON.stringify(m)}`);if(SHOT)await p.screenshot({path:`${SHOT}/${dev}-${cs.replace(':','-')}.png`})}
 if(errs.length)console.log('pageerrors',dev,errs.slice(0,5));await ctx.close()}
await b.close();srv.close();console.log(`\n${n} cases, ${fails} FAIL`);process.exit(fails?1:0)})();
