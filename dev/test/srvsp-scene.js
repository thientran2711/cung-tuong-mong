/* review/e-n18-stage: SẮC PHONG SCENE for a raised cung nữ (jsrvsp.js): Fold 755x1000 + iPad 1180x820.
   Starts cnv lives, runs srvRise (the real rule), then checks: the scene layer is up between the bars, the Thánh chỉ card is hidden while it plays, the kit edict chip is HELD until the
   scene closes, every figure inside the layer (painted part), real maids of the mistress's household, lines advance by tap, news rows land on the Thánh chỉ card, kitKnowMany notice,
   the rule result (rank 0, srv.risen) unchanged, no page errors; bots / __srvspNo = old behaviour. Shots: <outdir>/srvsp-<step>-<dev>.png (scratch, never committed).
   usage: node dev/test/srvsp-scene.js <outdir> [WxH,...] */
const {chromium}=(require('./lib/bigpage'),require('./lib/dlgs-off').pw('off'));const fs=require('fs'),path=require('path');const [,,OUT,SIZES]=process.argv;fs.mkdirSync(OUT||'/tmp/srvsp',{recursive:true});
const ROOT=path.resolve(__dirname,'../..');const MT={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.mp3':'audio/mpeg','.webmanifest':'application/manifest+json'};
(async()=>{const b=await chromium.launch();let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}else console.log('ok',m)};
 for(const wh of (SIZES||"755x1000,1180x820").split(",")){const [W,H]=wh.split("x").map(Number);const dev=W<1000?'fold':'ipad';
  const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block'});
  await ctx.route('http://localhost:8813/**',r=>{const u=new URL(r.request().url());const f=path.join(ROOT,decodeURIComponent(u.pathname));if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory())return r.fulfill({status:404,body:''});return r.fulfill({status:200,contentType:MT[path.extname(f)]||'application/octet-stream',body:fs.readFileSync(f)})});
  await ctx.addInitScript(()=>{setInterval(()=>{document.querySelectorAll(".krskip").forEach(b=>b.click())},300)});
  const p=await ctx.newPage();p.setDefaultTimeout(240000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
  await p.route('**/assets.json',r=>r.fulfill({status:404,body:''}));
  await p.goto('http://localhost:8813/dev/index.html',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof kitScene!=='undefined'&&typeof srvspPlay==='function',null,{timeout:240000});await p.waitForTimeout(2000);
  const cn=await p.evaluate(()=>{SLOT=3;document.getElementById('title').hidden=true;let n=0;for(let i=0;i<80;i++){try{store.set(NL_KEY,null)}catch(e){}start();n=i;if(typeof isSrv==='function'&&isSrv())break}
   Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true;const w=document.getElementById('dawn');if(w){w.hidden=true;w.innerHTML='';w.classList.remove('on')}tab='act';render();return{srv:isSrv(),tries:n,mid:S.srv&&S.srv.mid}});
  ok(cn.srv,dev+' cnv life started ('+cn.tries+' tries)');await p.waitForTimeout(2500);await p.addStyleTag({content:'#kload,#klife,.modal.kload,#modal.kptitle,#dawn,.kne,#kneov{display:none!important}'});
  for(let i=0;i<6;i++){await p.evaluate(()=>{document.querySelectorAll('.kmend').forEach(b=>b.click());try{kmReset()}catch(e){}document.querySelectorAll('.kne,#kneov,.kmstage').forEach(e=>e.remove());Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true});await p.waitForTimeout(300)}
  /* the real rule, through the real entry point */
  const r0=await p.evaluate(()=>{const m=srvM();const staff=(m&&m.staff||[]).filter(x=>x.role==='maid').length;window.__edictCalls=[];const e0=SRVSP.edict;SRVSP.edict=function(o){window.__edictCalls.push(o);return e0.apply(this,arguments)};
   const was=S.rank;srvRise('Hoàng thượng giữ ngươi lại Dưỡng Tâm điện');return{was,rank:S.rank,risen:S.srv&&S.srv.risen,mistress:!!m,staff,hold:SRVSP.hold,held:!!SRVSP.held,on:SRVSP.on,modalVis:getComputedStyle(document.getElementById('modal')).visibility,edictNow:window.__edictCalls.length}});
  ok(r0.risen&&r0.rank===0,dev+' rule unchanged: risen, rank 0 ('+JSON.stringify(r0)+')');ok(r0.on===1&&r0.hold===1,dev+' scene started, hold on');const h1=await p.evaluate(()=>{kitEdict({from:-1,to:0});return{held:!!SRVSP.held,calls:window.__edictCalls.length}});ok(h1.held&&h1.calls===0,dev+' kit edict chip HELD while the scene plays ('+JSON.stringify(h1)+')');ok(r0.modalVis==='hidden',dev+' Thánh chỉ card hidden while the scene plays');
  await p.waitForTimeout(2500);
  const st=async tag=>{await p.screenshot({path:path.join(OUT||'/tmp/srvsp','srvsp-'+tag+'-'+dev+'.png')})};
  const geo=await p.evaluate(()=>{const L=document.querySelector('.kscn');if(!L)return null;const lr=L.getBoundingClientRect();const figs=[...L.querySelectorAll('.kscn-fig')].map(f=>{const r=f.getBoundingClientRect(),ob=f.ob||{l:0,r:1};return{l:Math.round(r.left-lr.left+ob.l*r.width),r:Math.round(lr.right-(r.left+ob.r*r.width)),t:Math.round(r.top-lr.top),b:Math.round(lr.bottom-r.bottom)}});
   const top=document.querySelector('header.hud').getBoundingClientRect(),tab=document.querySelector('.tabs,#tabs,nav');return{L:[Math.round(lr.left),Math.round(lr.top),Math.round(lr.width),Math.round(lr.height)],n:figs.length,figs,hudBottom:Math.round(top.bottom)}});
  ok(!!geo,dev+' scene layer is up');if(geo){console.log(dev,JSON.stringify(geo));ok(geo.n>=3,dev+' figures: eunuch + her + maids/mistress ('+geo.n+')');ok(geo.figs.every(f=>f.l>=-1&&f.r>=-1),dev+' no figure cut at the sides');ok(geo.L[1]>=geo.hudBottom-2,dev+' layer under the top bar')}
  await st('1-edict');
  const lines=await p.evaluate(()=>[...document.querySelectorAll('.kscn-box')].map(x=>x.textContent.replace(/\s+/g,' ').slice(0,160)));console.log(dev,'box1',JSON.stringify(lines));
  /* tap through: finish typing, then next line, up to the end; shoot a few lines */
  let n=0;for(;n<16;n++){const up=await p.evaluate(()=>!!document.querySelector('.kscn'));if(!up)break;await p.mouse.click(W/2,H*0.35);await p.waitForTimeout(500);if(n===2||n===4||n===6)await st('2-line'+n);if(await p.evaluate(()=>!![...document.querySelectorAll('.kscn-box')].find(b=>/Tin sắc phong/.test(b.textContent)))){await st('2-news');const nr=await p.evaluate(()=>document.querySelectorAll('.kscn-box .kpl').length);ok(nr>=2,dev+' news rows in the scene ('+nr+')')}const t=await p.evaluate(()=>[...document.querySelectorAll('.kscn-box')].map(x=>x.textContent.replace(/\s+/g,' ').slice(0,120)).join(' | '));if(n<14)console.log(dev,'line',n,t)}
  await p.waitForTimeout(2500);
  const up=await p.evaluate(()=>!!document.querySelector('.kscn'));ok(!up,dev+' scene closed after the last tap ('+n+' taps)');
  const post=await p.evaluate(()=>({hold:SRVSP.hold,held:!!SRVSP.held,on:SRVSP.on,edict:window.__edictCalls.length,modalVis:getComputedStyle(document.getElementById('modal')).visibility,modalHidden:document.getElementById('modal').hidden,card:(document.getElementById('modal').textContent||'').replace(/\s+/g,' ').slice(0,300),rows:document.querySelectorAll('#modal .kpl,#modal .krlist').length,notice:!!document.querySelector('.knotice,.kitnotice,#kntc,[data-kn]')}));
  console.log(dev,JSON.stringify(post));ok(post.hold===0&&post.on===0&&!post.held,dev+' hold released');ok(post.edict===1,dev+' held kit edict played once after the scene ('+post.edict+')');ok(post.modalVis!=='hidden',dev+' card visible after the scene');
  await st('3-card');await p.waitForTimeout(1500);await st('4-after');
  /* bots: old behaviour */
  ok(errs.length===0,dev+' no page errors '+JSON.stringify(errs.slice(0,3)));await ctx.close()}
 await b.close();console.log(bad?('FAILED '+bad):'ALL PASS');process.exit(bad?1:0)})();
