/* BUOI-PERF (MAIN 210): real touch «Sang buổi» on the two owner devices (law 12: Fold 755x1000 + iPad 1180x820), HOST mode, built root.
   usage: node dev/test/buoi-touch.js <built root> [--taps N]
   Per device: a new life (option-0 driver through the selection days), then N real taps on #next (Playwright touch tap); cards a turn leaves are
   closed by their first open option. Per tap: buổi advanced (or day turned), board passes run inside the tap (jroute RT_RN), wall ms.
   PASS = every tap advanced the turn, 0 page errors, the board shows the new buổi (#next enabled, label = Sang buổi / Sang ngày mới). */
const {chromium}=require('playwright');const D=require('./lib/device');const CC=require('./lib/coop-clear.js');const http=require('http'),fs=require('fs'),path=require('path');
const A=process.argv.slice(2);const ROOT=path.resolve(A[0]);const TAPS=A.includes('--taps')?+A[A.indexOf('--taps')+1]:4;
const srvP=new Promise(res=>{const s=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p==='/')p='/index.html';
 const f=path.join(ROOT,p.replace(/^\/+/,''));if(!f.startsWith(ROOT+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end('nf')}
 if(/\.html$/.test(f))r.setHeader('Content-Type','text/html; charset=utf-8');fs.createReadStream(f).pipe(r)});s.listen(0,'127.0.0.1',()=>res({url:'http://127.0.0.1:'+s.address().port+'/',close:()=>s.close()}))});
const NEWLIFE=()=>{try{localStorage.removeItem('hclh-opt')}catch(e){}SLOT=3;document.getElementById('title').hidden=true;for(let i=0;i<40;i++){if(i)try{store.set(NL_KEY,null)}catch(e){}start();if(!(S.origin&&S.origin.k==='cnv')&&!(window.isSrv&&isSrv()))break}
 ['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});return S.name};
const SETTLE=()=>{try{if(Q.length&&!S.dead){const m=Q[0];if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()}}catch(e){try{Q.shift()}catch(x){}}
 const ov=document.getElementById('ov');if(ov&&!ov.hidden&&!S.mg)ov.hidden=true;['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});/* the life-start / new-day shows (roulette, dawn) are not what this test taps */const n=document.getElementById('next');return (!!n&&!n.disabled&&!Q.length&&!S.dead)||!!(S&&S.dead)};
(async()=>{const srv=await srvP;const b=await chromium.launch();const fails=[];const rows=[];
 for(const dev of ['fold','ipadAir']){const ctx=await D.newDeviceContext(b,dev,{reducedMotion:'reduce'});await ctx.route(u=>!/^http:\/\/127\.0\.0\.1[:/]/.test(u.href)&&/^https?:/.test(u.href),r=>r.abort());
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));const g=await D.openHost(p,srv.url,{timeout:120000});
  await g.waitForFunction(()=>window.__ctmBuilt===1&&typeof start==='function',null,{timeout:120000});await g.evaluate(()=>{const h0=window.renderHUD;window.renderHUD=function(){window.__rbReal=(window.__rbReal||0)+1;return h0.apply(this,arguments)}});/* board passes really drawn (inner j6 HUD step), same count as buoi-render-once */
  for(let k=0;k<20;k++){await g.evaluate(()=>{try{store.set(NL_KEY,null)}catch(e){}});await g.evaluate(NEWLIFE);await g.waitForFunction(SETTLE,null,{polling:150,timeout:240000});if(!await g.evaluate(()=>!!S.dead))break}
  for(let t=0;t<TAPS;t++){await g.waitForFunction(SETTLE,null,{polling:150,timeout:120000});if(await g.evaluate(()=>!!S.dead))break;
   let k0,t0;
   for(let a=0;;a++){await g.evaluate(()=>['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()}));for(let k=0;k<12;k++){if(await CC.tap({p:g}).catch(()=>'')!=='x')break;await g.waitForTimeout(250)}/* the one shared «a player taps it away» step (lib/coop-clear: roulette Bỏ qua, podium Tiếp, kit scenes, dialogue lines) */
    for(let k=0;k<12;k++){/* whatever covers «Sang buổi» (a life-start show, a reward scene, the podium, an info card's catcher): its own button, tapped like a player; none → removed */
     const w=await g.evaluate(()=>{document.querySelectorAll('[data-bt]').forEach(e=>e.removeAttribute('data-bt'));const n=document.getElementById('next');const r=n.getBoundingClientRect();const e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);if(!e||e===n||n.contains(e))return '';
      if(e.id==='kxcatch'){e.setAttribute('data-bt','1');return 'catch'}let top=e;while(top.parentElement&&top.parentElement!==document.body)top=top.parentElement;
      const b=[...top.querySelectorAll('.kmend,button,[role=button]')].reverse().find(x=>x.offsetParent&&!x.disabled&&/Bỏ qua|Tiếp|Xong|Đóng|Về|Vào|Nhận|Bắt đầu|✕|^$/.test((x.textContent||'').trim()));if(b){b.setAttribute('data-bt','1');return 'btn:'+(top.id||top.className)}top.remove();return 'removed:'+(top.id||top.className)});
     if(!w)break;if(w==='catch'||w.startsWith('btn'))await g.locator('[data-bt="1"]').first().tap({timeout:3000,force:w==='catch'}).catch(()=>{});await g.waitForTimeout(250)}
    await g.waitForFunction(SETTLE,null,{polling:150,timeout:60000});k0=await g.evaluate(()=>{window.__rn0=window.__rbReal||0;return JSON.stringify([S.turn,S.buoi])});t0=Date.now();try{await g.locator('#next').tap({timeout:6000});break}catch(e){if(a>=4)throw e}}/* a show (roulette) the game opens a moment later is removed and the tap tried again */const wall=Date.now()-t0;
   const r=await g.evaluate(k0=>({moved:JSON.stringify([S.turn,S.buoi])!==k0,passes:(window.__rbReal||0)-window.__rn0,cards:Q.length,label:document.getElementById('next').textContent}),k0);
   for(let w=0;w<60&&!r.moved;w++){/* «Sang ngày mới»: the night runs its scenes first; the day turns when she has tapped them */await CC.tap({p:g}).catch(()=>'');await g.evaluate(()=>{try{if(Q.length&&!S.dead){const m=Q[0];if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()}}catch(e){}});await g.waitForTimeout(400);r.moved=await g.evaluate(k0=>JSON.stringify([S.turn,S.buoi])!==k0,k0);r.late=1}
   rows.push({dev,tap:t,...r,wall});if(!r.moved)fails.push(`${dev} tap ${t}: buổi did not advance`)}
  await g.waitForFunction(SETTLE,null,{polling:150,timeout:120000});
  const lab=await g.evaluate(()=>{const n=document.getElementById('next');return {dis:n.disabled,t:n.textContent,dead:!!S.dead}});
  if(!lab.dead&&(lab.dis||!/^Sang (buổi|ngày mới)$/.test(lab.t)))fails.push(`${dev}: #next after the taps = «${lab.t}»${lab.dis?' (disabled)':''}`);
  if(errs.length)fails.push(`${dev}: ${errs.length} page errors: ${errs[0]}`);await ctx.close()}
 await b.close();srv.close();console.log(JSON.stringify(rows));
 console.log(fails.length?'BUOI-TOUCH FAIL · '+fails.slice(0,6).join(' | '):'BUOI-TOUCH PASS · '+['fold','ipadAir'].map(d=>d+' '+rows.filter(r=>r.dev===d).map(r=>`${r.passes}p/${r.cards}c`).join(' ')).join(' · '));process.exit(fails.length?1:0)})().catch(e=>{console.error(e);console.log('BUOI-TOUCH FAIL · crashed: '+e.message);process.exit(1)});
