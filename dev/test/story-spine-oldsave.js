/* STORY-SPINE-B old-save check: a life started on the LIVE build (no S.st.f14.ss) loads on this build and keeps the OLD story timing.
   old = <live sha>:index.html (default 265b8b62), new = ./index.html; one origin (same localStorage), direct mode (?khost=0), CDN stubbed.
   Checks: loads, same name, no ss flag, the hồi clock (S.st.M.due / dl) untouched by the load, 1 month played with no «Việc tháng» talk, no tier-renamed hồi
   choice («… · nhẹ»), no page error. Then a NEW life on this build HAS the flag (control). usage: node dev/test/story-spine-oldsave.js [liveSha] */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const http=require('http');const {execSync}=require('child_process');
const ROOT=path.join(__dirname,'..','..');const LIVE=process.argv[2]||'265b8b62';
const OLD=execSync(`git -C ${ROOT} show ${LIVE}:index.html`,{maxBuffer:1<<28});const NEW=fs.readFileSync(path.join(ROOT,'index.html'));
const PNG=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMB/axn1W0AAAAASUVORK5CYII=','base64');
let ver='old';const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];if(u==='/'||u==='/index.html'){r.setHeader('Content-Type','text/html');r.end(ver==='old'?OLD:NEW);return}
 const f=path.join(ROOT,u);if(fs.existsSync(f)&&fs.statSync(f).isFile()){r.end(fs.readFileSync(f));return}r.statusCode=404;r.end()});
const NEWLIFE=()=>{try{localStorage.removeItem('hclh-opt')}catch(e){}SLOT=3;document.getElementById('title').hidden=true;for(let i=0;i<40;i++){if(i)try{store.set(NL_KEY,null)}catch(e){}window.__forceOrigin=window.__forceOrigin||'cn';window.__nlInner=1;try{start()}finally{window.__nlInner=0}if(!(S.origin&&S.origin.k==='cnv')&&!(window.isSrv&&isSrv()))break}
 ['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});return S.name};
const BUOI=async(mode)=>{let slept=0,cards=0;const sl=t=>{slept+=t;return new Promise(r=>setTimeout(r,t))};
 /* sangbuoi-held r3: buoiMs = the game's work, not this tool's pacing: the sleeps it asks for (40 ms per card it closes, 200 ms per look) are taken out
    (a sleep stretched by a long task still counts — only the asked-for time is removed). The fixed tap runs the whole wrapped turn, which queues the
    cards LIVE's bare tap skipped (agents, events, «Trong cung vừa qua» …): at 40 ms each the tool's own pacing alone made the gap. cards = closed after the turn. */

 /* sangbuoi-held r3: finish what the new life left on screen (#ov intro, roulette / podium, a queued scene) BEFORE the clock starts — LIVE's bare tap
    turned the buổi UNDER that screen (~160 ms) while the fixed tap holds it (flight rule) and waited ~1.2 s here: buoiMs timed the screen, not the turn
    (probe: live auto-advance 1206 ms = new tap 1489 ms, held 4/4; live tap 163 ms, held 0/4). Untimed, both builds then time the same turn. */
 const pend=()=>{const ov=document.getElementById('ov');return (ov&&!ov.hidden&&!S.mg)||!!document.querySelector('[id^="kroul"],.kroul-ov,#kpodov,.kmov:not(.km-out)')||(typeof KMQ!=='undefined'&&KMQ.length)||Q.length};
 for(let i=0;i<30&&pend()&&!S.dead;i++){const ov=document.getElementById('ov');if(ov&&!ov.hidden&&!S.mg)ov.hidden=true;document.querySelectorAll('[id^="kroul"],.kroul-ov,#kpodov').forEach(e=>e.remove());try{kmPump()}catch(e){}
  const kb=[...document.querySelectorAll('.kmov:not(.km-out) button,#kmrew button,#kpodov button')].find(b=>b.getClientRects().length&&!b.disabled)||document.querySelector('.kmov:not(.km-out)');if(kb)kb.click();
  for(let j=0;j<12&&Q.length&&!S.dead;j++){const m=Q[0];try{if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()}catch(e){Q.shift()}await sl(40)}await sl(250)}
 const k0=JSON.stringify([S.turn,S.buoi,S.month,S.year]);slept=0;const t0=performance.now();
 for(let i=0;i<40;i++){for(let j=0;j<12&&Q.length&&!S.dead;j++){const m=Q[0];try{if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()}catch(e){Q.shift()}await sl(40)}
  const n=document.getElementById('next');if(n&&!n.disabled){if(mode==='global')nextBuoi();else n.click();await sl(300);break}await sl(200)}
 /* sangbuoi-held r2: «Sang buổi» runs the full wrapped turn, so a tap while the old buổi's big moment is pending (a mini-game screen #ov still open,
    a motion scene queued) is HELD until it is done (jdayq flight rule) — finish what is on screen like a player, the held turn then runs */
 for(let i=0;i<60&&JSON.stringify([S.turn,S.buoi,S.month,S.year])===k0&&!S.dead;i++){const ov=document.getElementById('ov');if(ov&&!ov.hidden&&!S.mg)ov.hidden=true;
  /* the roulette / podium screens are removed here as NEWLIFE does (a later one may open with the first buổi) */document.querySelectorAll('[id^="kroul"],.kroul-ov,#kpodov').forEach(e=>e.remove());try{kmPump()}catch(e){}
  const kb=[...document.querySelectorAll('.kmov:not(.km-out) button,#kmrew button,#kpodov button')].find(b=>b.getClientRects().length&&!b.disabled)||document.querySelector('.kmov:not(.km-out)');if(kb)kb.click();
  for(let j=0;j<12&&Q.length&&!S.dead;j++){const m=Q[0];try{if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()}catch(e){Q.shift()}await sl(40)}await sl(200)}
 for(let j=0;j<40&&Q.length&&!S.dead;j++){cards++;const m=Q[0];try{if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()}catch(e){Q.shift()}await sl(40)}
 return {ms:Math.round(performance.now()-t0-slept),wall:Math.round(performance.now()-t0),slept,cards,moved:JSON.stringify([S.turn,S.buoi,S.month,S.year])!==k0,dead:!!S.dead}};
/* the BUOI driver above is dev/tools/quickcheck.js's own (copied: not exported); WATCH counts STORY-SPINE screens */
const WATCH=()=>{if(window.__ssW)return;window.__ssW=1;const seen=window.__ssSeen={ss1:0,tier:0};const c0=window.chooseM;window.chooseM=function(){try{const m=Q[0];if(m&&m.pid==='ss1')seen.ss1++;if(m&&m.pid==='j67'&&(m.opts||[]).some(o=>/ · (nhẹ|vừa|nặng)$/.test(o.n)))seen.tier++}catch(e){}return c0.apply(this,arguments)}};
const STEP_OLD=()=>{try{const seen=window.__ssSeen=window.__ssSeen||{ss1:0,tier:0};for(let j=0;j<6&&Q.length&&!S.dead;j++){const m=Q[0];if(m.pid==='ss1')seen.ss1++;if(m.pid==='j67'&&(m.opts||[]).some(o=>/ · (nhẹ|vừa|nặng)$/.test(o.n)))seen.tier++;
  if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()}
 if(S.dead&&S.fate==='Bị ban hoa, xuất cung')return 'banhoa';if(!Q.length&&!S.dead&&!S.mg)nextBuoi()}catch(e){try{Q.shift()}catch(x){}}return S.turn};
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const url=`http://127.0.0.1:${srv.address().port}/?khost=0`;const b=await chromium.launch();const R={pass:true,why:[]};const no=(c,w)=>{if(!c){R.pass=false;R.why.push(w)}};
 const ctx=await b.newContext({viewport:{width:755,height:1000}});await ctx.route(/workers\.dev\//,r=>/\.json/.test(r.request().url())?r.fulfill({status:200,contentType:'application/json',body:'{"files":[]}'}):r.fulfill({status:200,contentType:'image/png',body:PNG}));
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await p.goto(url);await p.waitForFunction(()=>window.__ctmBuilt===1,null,{timeout:120000});
 let t=null;const T1=Date.now();for(let life=0;life<20&&Date.now()-T1<480000;life++){await p.evaluate(NEWLIFE);let r=null;for(let i=0;i<80;i++){const x=await p.evaluate(BUOI);r=await p.evaluate(()=>S.dead&&S.fate==='Bị ban hoa, xuất cung'?'banhoa':S.turn);if(r==='banhoa'||x.dead||(typeof r==='number'&&r>=0))break}if(r!=='banhoa'){t=r;break}}
 const st0=await p.evaluate(()=>({dbg:{buoi:S.buoi,mg:!!S.mg,q:Q.map(m=>m.pid+':'+m.t).slice(0,3),sel:!!(S.selx2&&S.selx2.days),kc:S.kc?S.kc.inPal:null,next:(document.getElementById('next')||{}).disabled},name:S.name,turn:S.turn,f14:!!(S.st&&S.st.f14),ss:!!(S.st&&S.st.f14&&S.st.f14.ss),M:S.st.M?{a:S.st.M.a,i:S.st.M.i,due:S.st.M.due,dl:S.st.M.dl}:null,ms:S.st.ms?S.st.ms.id:null}));
 await p.evaluate(()=>localStorage.setItem(SK(3),JSON.stringify(ser())));R.oldErr=errs.splice(0).slice(0,3);
 ver='new';await p.goto(url);await p.waitForFunction(()=>window.__ctmBuilt===1,null,{timeout:120000});
 const ld=await p.evaluate(()=>{try{const d=loadSlot(3);if(!d)return{ok:false};SLOT=3;document.getElementById('title').hidden=true;deser(d);try{deal()}catch(e){}['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});render();
  return{ok:true,name:S.name,ss:!!(S.st.f14&&S.st.f14.ss),hasSS:typeof spineOn==='function',season:typeof ssOn==='function'&&/stip/.test(String(ssOn)),on:typeof spineOn==='function'&&spineOn(),M:S.st.M?{a:S.st.M.a,i:S.st.M.i,due:S.st.M.due,dl:S.st.M.dl}:null}}catch(e){return{ok:false,err:e.message}}});
 no(ld.ok,'load failed '+ld.err);no(ld.name===st0.name,'name changed');no(!ld.ss&&!ld.on,'old save got the STORY-SPINE flag');no(ld.hasSS,'new build has no jss (build the root index.html first: bash dev/site/build_site.sh)');no(ld.season,'jseason ssOn was overwritten');no(JSON.stringify(ld.M)===JSON.stringify(st0.M),'hồi clock changed by the load');
 await p.evaluate(WATCH);const t1=await p.evaluate(()=>S.turn);const T0=Date.now();for(let i=0;i<200&&Date.now()-T0<480000;i++){/* ≤ 8 min: a slow box still ends; the checks are flag / screens / errors */const x=await p.evaluate(BUOI);const r=await p.evaluate(()=>S.turn);if(x.dead||r>=t1+1)break}
 const after=await p.evaluate(()=>({turn:S.turn,dead:S.dead,seen:window.__ssSeen,ss:!!(S.st.f14&&S.st.f14.ss)}));
 no(!after.seen||(after.seen.ss1===0&&after.seen.tier===0),'old save showed STORY-SPINE screens '+JSON.stringify(after.seen));no(!after.ss,'flag appeared later');
 R.newErr=errs.splice(0).slice(0,5);no(!R.newErr.length,'page errors on the new build');
 /* control: a NEW life on this build is a STORY-SPINE life */
 await p.evaluate(NEWLIFE);const nl=await p.evaluate(()=>({ss:!!(S.st.f14&&S.st.f14.ss),plan:S.st.ch&&S.st.ch.plan.slice(0,4)}));no(nl.ss,'new life has no flag');
 Object.assign(R,{old:st0,load:ld,after,newLife:nl});console.log(JSON.stringify(R,null,1));console.log(`STORY-SPINE OLDSAVE ${R.pass?'PASS':'FAIL'}${R.why.length?' · '+R.why.join(' · '):''}`);
 await b.close();srv.close();process.exit(R.pass?0:1)})().catch(e=>{console.error(e);process.exit(1)});
