/* news-empty-line-scan.js (review/news-empty-line, MAIN 203 29/11, LAW 11 family): «Tin chờ người sai đi» showed «Lúc này không còn việc để chọn /
   Đóng thẻ này…» (j3 kitModalEmptyPut) under its own «Không có ai đang đi việc.». Every panel whose ONLY option is the close one (KK56 «Đóng» = frame ✕):
   every kitStatusIcon panel, the Mệnh truyện / board panels (kitGoalDetail, geBoardPanel), generic close-only kitPanels of every info kind — must show NO
   empty note and keep a way out (✕ or a button). CONTROL: a card whose real options are ALL locked (off / not affordable) must still show the note.
   usage: node dev/test/news-empty-line-scan.js [builtRoot] [shotDir]   (HOST mode, iPad 1180x820 + Fold 755x1000). exit 1 on FAIL. */
const {chromium}=require('playwright');const path=require('path');const D=require('./lib/device');
const ROOT=path.resolve(process.argv[2]||path.join(__dirname,'../..'));const SHOT=process.argv[3]||'';
const DEVS=(process.env.DEVS||'ipadAir,fold').split(',');
(async()=>{const srv=await D.serveRoot(ROOT);const b=await chromium.launch(process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY,bypass:'localhost,127.0.0.1'}}:{});let fails=0,n=0;
for(const dev of DEVS){const ctx=await D.newDeviceContext(b,dev,{deviceScaleFactor:1});
 await ctx.addInitScript(()=>{let s=7;Math.random=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,140)));
 const g=await D.openHost(p,srv.url);await g.waitForFunction(()=>typeof start==='function',null,{timeout:240000});await p.waitForTimeout(1500);
 await g.evaluate(async()=>{quiet=true;window.__forceOrigin='tt';document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;await new Promise(r=>{let n=0;const t=()=>{if((typeof S!=='undefined'&&S&&S.origin&&S.st)||++n>150)r();else setTimeout(t,100)};t()});Q.length=0;try{kmReset()}catch(e){}document.getElementById('modal').hidden=true;['kload','kboot','klife','kdaytc'].forEach(i=>{const k=document.getElementById(i);if(k)k.remove()})});
 await p.waitForTimeout(2500);
 const cases=await g.evaluate(()=>{const L=[];try{for(const id of kitStatusIcon.items())L.push('status:'+id)}catch(e){}
  if(typeof kitGoalDetail==='function')L.push('goal');if(window.geBoardPanel)L.push('board');
  for(const k of ['info','notice','result','rule','news'])L.push('close:'+k);L.push('control:alloff');L.push('control:poor');return L});
 for(const cs of cases){await g.evaluate(()=>{Q.length=0;document.getElementById('modal').hidden=true});await p.waitForTimeout(200);
  const opened=await g.evaluate(cs=>{try{
   if(cs.startsWith('status:')){kitStatusIcon.open(cs.slice(7));return true}
   if(cs==='goal'){kitGoalDetail();return true}
   if(cs==='board'){const r=window.geBoardPanel('');if(r&&typeof r==='object'){kitPanel(r,true);showModal()}return true}
   if(cs.startsWith('close:')){kitPanel({kind:cs.slice(6),title:'Thử '+cs.slice(6),sections:[{h:'',html:'<p>Không có ai đang đi việc.</p>'}],opts:[{n:'Đóng',fx:{},nav:1,go:()=>{}}]},true);showModal();return true}
   if(cs==='control:alloff'){Q.unshift({t:'Việc khóa',h:'<p>Các việc đều đã khóa.</p>',opts:[{n:'Đi Ngự hoa viên',fx:{},off:1,go:()=>{}},{n:'Đi Nội vụ phủ',fx:{},off:1,go:()=>{}},{n:'Thôi',fx:{}}]});showModal();return true}
   if(cs==='control:poor'){Q.unshift({t:'Việc tốn bạc',h:'<p>Không đủ bạc.</p>',opts:[{n:'Mua lụa',fx:{bac:-(S.bac+999)},go:()=>{}},{n:'Thôi',fx:{}}]});showModal();return true}
  }catch(e){return 'err '+e.message}return false},cs);
  await p.waitForTimeout(1200);
  const meas=()=>g.evaluate(()=>{const M=document.getElementById('modal');if(!M||M.hidden)return {none:1};const vis=e=>e&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden';
   const empty=[...M.querySelectorAll('.kempty')].filter(vis).length;const x=[...M.querySelectorAll('.kx,[data-kx],.kclose,button[aria-label="Đóng"]')].filter(vis).length;
   const btns=[...M.querySelectorAll('button')].filter(vis).map(b=>b.textContent.trim().slice(0,20)).filter(Boolean);return {t:(Q[0]&&Q[0].t)||'',empty,x,btns:btns.slice(0,6),mr:document.getElementById('mr').textContent.trim()}});
  let m=await meas();if(m.none){await p.waitForTimeout(2500);m=await meas()}/* a cold panel may open after its veil */
  const ctrl=cs.startsWith('control:');const bad=m.none?(opened===true&&!cs.startsWith('board')?'not opened':''):ctrl?(m.empty?'':'note missing'):(m.empty?'stray note':'')+((m.x||m.btns.length)?'':' no way out')+(/^Đã (hiểu|rõ)$/.test(m.mr)?' close-only card':'');
  n++;if(bad)fails++;console.log(`${bad?'FAIL':'ok  '} ${dev} ${cs} ${bad} ${JSON.stringify(m)}`);
  if(SHOT&&!m.none){await g.waitForFunction(()=>{const v=document.getElementById('kveil');return !v||v.hidden},null,{timeout:15000}).catch(()=>{});await p.waitForTimeout(400)}/* RV-202 nit: the still is taken after the screen veil is gone */
  if(SHOT&&!m.none)await p.screenshot({path:`${SHOT}/${dev}-${cs.replace(/[:]/g,'-')}.png`})}
 if(errs.length)console.log('pageerrors',dev,errs.slice(0,5));await ctx.close()}
await b.close();srv.close();console.log(`\n${n} cases, ${fails} FAIL`);process.exit(fails?1:0)})();
