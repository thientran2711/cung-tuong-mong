/* BUOI-PERF (MAIN 210): real touch «Sang buổi» on the two owner devices (law 12: Fold 755x1000 + iPad 1180x820), HOST mode, built root.
   usage: node dev/test/buoi-touch.js <built root> [--taps N]
   Per device: a new life (option-0 driver through the selection days), then N real taps on #next (Playwright touch tap); cards a turn leaves are
   closed by their first open option. Per tap: buổi advanced (or day turned), board passes run inside the tap (jroute RT_RN), wall ms.
   PASS = every tap advanced the turn, 0 page errors, the board shows the new buổi (#next enabled, label = Sang buổi / Sang ngày mới). */
const {chromium}=require('playwright');const D=require('./lib/device');const http=require('http'),fs=require('fs'),path=require('path');
const A=process.argv.slice(2);const ROOT=path.resolve(A[0]);const TAPS=A.includes('--taps')?+A[A.indexOf('--taps')+1]:4;
const srvP=new Promise(res=>{const s=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p==='/')p='/index.html';
 const f=path.join(ROOT,p.replace(/^\/+/,''));if(!f.startsWith(ROOT+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end('nf')}
 if(/\.html$/.test(f))r.setHeader('Content-Type','text/html; charset=utf-8');fs.createReadStream(f).pipe(r)});s.listen(0,'127.0.0.1',()=>res({url:'http://127.0.0.1:'+s.address().port+'/',close:()=>s.close()}))});
const NEWLIFE=()=>{try{localStorage.removeItem('hclh-opt')}catch(e){}SLOT=3;document.getElementById('title').hidden=true;for(let i=0;i<40;i++){if(i)try{store.set(NL_KEY,null)}catch(e){}start();if(!(S.origin&&S.origin.k==='cnv')&&!(window.isSrv&&isSrv()))break}
 ['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});return S.name};
const SETTLE=()=>{try{if(Q.length&&!S.dead){const m=Q[0];if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()}}catch(e){try{Q.shift()}catch(x){}}
 const ov=document.getElementById('ov');if(ov&&!ov.hidden&&!S.mg)ov.hidden=true;const n=document.getElementById('next');return (!!n&&!n.disabled&&!Q.length&&!S.dead)||!!(S&&S.dead)};
(async()=>{const srv=await srvP;const b=await chromium.launch();const fails=[];const rows=[];
 for(const dev of ['fold','ipadAir']){const ctx=await D.newDeviceContext(b,dev,{reducedMotion:'reduce'});await ctx.route(u=>!/^http:\/\/127\.0\.0\.1[:/]/.test(u.href)&&/^https?:/.test(u.href),r=>r.abort());
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));const g=await D.openHost(p,srv.url,{timeout:120000});
  await g.waitForFunction(()=>window.__ctmBuilt===1&&typeof start==='function',null,{timeout:120000});
  for(let k=0;k<20;k++){await g.evaluate(()=>{try{store.set(NL_KEY,null)}catch(e){}});await g.evaluate(NEWLIFE);await g.waitForFunction(SETTLE,null,{polling:150,timeout:240000});if(!await g.evaluate(()=>!!S.dead))break}
  for(let t=0;t<TAPS;t++){await g.waitForFunction(SETTLE,null,{polling:150,timeout:120000});if(await g.evaluate(()=>!!S.dead))break;
   const k0=await g.evaluate(()=>{window.__rn0=RT_RN;return JSON.stringify([S.turn,S.buoi])});const t0=Date.now();
   await g.locator('#next').tap();const wall=Date.now()-t0;
   const r=await g.evaluate(k0=>({moved:JSON.stringify([S.turn,S.buoi])!==k0,passes:RT_RN-window.__rn0,cards:Q.length,label:document.getElementById('next').textContent}),k0);
   rows.push({dev,tap:t,...r,wall});if(!r.moved)fails.push(`${dev} tap ${t}: buổi did not advance`)}
  await g.waitForFunction(SETTLE,null,{polling:150,timeout:120000});
  const lab=await g.evaluate(()=>{const n=document.getElementById('next');return {dis:n.disabled,t:n.textContent,dead:!!S.dead}});
  if(!lab.dead&&(lab.dis||!/^Sang (buổi|ngày mới)$/.test(lab.t)))fails.push(`${dev}: #next after the taps = «${lab.t}»${lab.dis?' (disabled)':''}`);
  if(errs.length)fails.push(`${dev}: ${errs.length} page errors: ${errs[0]}`);await ctx.close()}
 await b.close();srv.close();console.log(JSON.stringify(rows));
 console.log(fails.length?'BUOI-TOUCH FAIL · '+fails.slice(0,6).join(' | '):'BUOI-TOUCH PASS · '+['fold','ipadAir'].map(d=>d+' '+rows.filter(r=>r.dev===d).map(r=>`${r.passes}p/${r.cards}c`).join(' ')).join(' · '));process.exit(fails.length?1:0)})().catch(e=>{console.error(e);console.log('BUOI-TOUCH FAIL · crashed: '+e.message);process.exit(1)});
