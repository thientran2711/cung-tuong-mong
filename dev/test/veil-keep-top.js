/* veil-keep-top (VEIL-KEEP-TOP, keeper 25; Foreman E2 ticket «93-press-keep»: «Tuyển chọn» row covered by DIV#kveil.kscrv; KIT §97 law 11 whole veil family).
   ROOT (LIVE 90fafe4f): a cung nữ life waiting for her post: j42 srvPendPlace (in render()) moves S.place home → nvp while her «Tuyển chọn» card is open →
   jscrv scrvDest read a place change → the short place veil (z 9790, swallows clicks) came up OVER the open card for up to BAL.kscrv.place ms.
   Rule: a place that changes UNDER a top layer that stays the same (event dialog |q, board |v, overlay |o) is not a scene change → no veil.
   Slow line (pictures 2500 ms late, room prefetch off), sampler every 20 ms on #kveil:
   K1 an event dialog stays open while S.place changes + render(): veil 0 ms, dialog still open.
   K2 the real card: cnv life, first-life layers cleared the player way (lib/pend-open clearOpen), «Tuyển chọn» (jkc2 kc2Sel) opened by openShown and REALLY shown (held = FAIL), S.place home + render() (srvPendPlace → nvp): place really moved AND veil 0 ms.
   K3 control (not vacuous): no dialog, goTo a cold place → the place veil still comes up (painted, <= BAL.kscrv.place + fade + 300).
   usage: node dev/test/veil-keep-top.js [root=repo root] [devices=fold,ipadAir]   exit 1 on any FAIL. Mutant: root = LIVE 90fafe4f → K1 + K2 FAIL. */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const [,,ROOTA,DEVS='fold,ipadAir']=process.argv;const ROOT=path.resolve(ROOTA||path.join(__dirname,'../..'));
const D=require(path.join(__dirname,'lib/device'));const PO=require(path.join(__dirname,'lib/pend-open'));const BASE='http://ctm.test/';const sleep=t=>new Promise(r=>setTimeout(r,t));
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.css':'text/css'};
(async()=>{const b=await chromium.launch();let fail=0;const ok=r=>{console.log(JSON.stringify(r));if(!r.ok)fail++};
 for(const dev of DEVS.split(',')){const ctx=await D.newDeviceContext(b,dev,{});
  await ctx.route(BASE+'**',rt=>{let p=decodeURIComponent(new URL(rt.request().url()).pathname);if(p.endsWith('/'))p+='index.html';const f=path.join(ROOT,p.replace(/^\/+/,''));
   if(!fs.existsSync(f)||fs.statSync(f).isDirectory())return rt.fulfill({status:404,body:'nf'});return rt.fulfill({status:200,headers:{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'},body:fs.readFileSync(f)})});
  const L={slow:false};await ctx.route(/workers\.dev\/img\//,async rt=>{if(L.slow)await sleep(2500);rt.continue().catch(()=>{})});
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  const g=await D.openDirect(p,BASE);await g.waitForFunction(()=>typeof start==='function'&&window.KLOAD,null,{timeout:90000});
  for(let k=0;k<80;k++){const ph=await g.evaluate(()=>window.KLOAD&&KLOAD.phase);if(ph==='ask')await g.evaluate(()=>{const x=document.querySelector('[data-kl="web"]');x&&x.click()});if(ph&&ph!=='check'&&ph!=='ask')break;await sleep(500)}
  await g.evaluate(()=>{localStorage.clear();SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;Q.length=0;try{showModal()}catch(e){}render()});
  await g.waitForFunction(()=>!document.getElementById('klife')&&!document.querySelector('#kload:not(.out)'),null,{timeout:180000}).catch(()=>{});await sleep(2500);
  await g.evaluate(()=>{const R=window.__W3={eps:[],cur:null,white:0,painted:0};setInterval(()=>{const k=document.getElementById('kveil');const up=!!(k&&!k.hidden&&!k.classList.contains('out'));const n=performance.now();
   if(up){if(!R.cur)R.cur={t:n};const bg=getComputedStyle(k).backgroundImage;if(/gradient/.test(bg))R.painted++;else R.white++;R.cur.ms=n-R.cur.t}else if(R.cur){R.eps.push(R.cur);R.cur=null}},20)});
  const read=()=>g.evaluate(()=>{const R=window.__W3;const E=R.eps.concat(R.cur?[R.cur]:[]);const M=document.getElementById('modal');return{n:E.length,max:Math.round(Math.max(0,...E.map(e=>e.ms||0))),white:R.white,painted:R.painted,open:!!(M&&!M.hidden&&M.querySelector('.dlg')),place:S.place}});
  const reset=()=>g.evaluate(()=>{window.__W3.eps=[];window.__W3.cur=null;window.__W3.white=0;window.__W3.painted=0});
  const clear=()=>g.evaluate(()=>{try{KMQ.length=0;kmBusy=false;document.querySelectorAll('.kmov').forEach(e=>e.remove())}catch(e){}Q.length=0;const M=document.getElementById('modal');if(M)M.hidden=true;try{render()}catch(e){}});
  const lim=await g.evaluate(()=>{KIT_SCRV.pre=0;return (BAL.kscrv.place||0)+KIT_SCRV.fade+300});L.slow=true;
  /* K1 */
  await clear();await sleep(800);await g.evaluate(()=>{S.place='home';S.visit={k:'home',people:homePeople(),talked:false,tk:{}};render();Q.length=0;Q.push({t:'Thử lớp trên',h:'<p>Một việc đang mở.</p>',opts:[{t:'Thôi',go:()=>{}}]});showModal()});await sleep(1500);await reset();
  await g.evaluate(()=>{S.place='tyv';try{S.visit=S.visit||{};S.visit.k='tyv'}catch(e){}render()});await sleep(2500);
  {const r=await read();ok({dev,test:'K1 event dialog open, place changes under it',...r,ok:r.n===0&&r.open&&r.place==='tyv'})}
  /* K3 control */
  await clear();await sleep(800);await reset();await g.evaluate(()=>{window.j95sEntNeed=()=>false;goTo('vuon')});await sleep(4000);
  {const r=await read();ok({dev,test:'K3 control: no dialog, cold walk → place veil still comes up',...r,limit:lim,ok:r.n>0&&r.max<=lim&&r.white===0})}
  /* K2 the real card */
  await clear();L.slow=false;await g.evaluate(()=>{window.__forceOrigin='cnv';window.__nlInner=1;try{start()}finally{window.__nlInner=0;window.__forceOrigin=null}});
  await g.waitForFunction(()=>S&&S.origin&&S.origin.k==='cnv'&&!document.getElementById('klife')&&!document.querySelector('#kload:not(.out)'),null,{timeout:90000}).catch(()=>{});
  /* the player-way clear of the first-life layers (lib/pend-open clearOpen: dawn host, life cover «Vào», identity / entry cards by real taps), then the card is
     opened and WAITED for until #modal really shows it (openShown); a card that stays held = FAIL, never retried away (B-RV-17 REVIEW 16 #1) */
  const c0=await PO.clearOpen(g,60000);await g.evaluate(()=>{KIT_SCRV.pre=0});
  const shown=await PO.openShown(g,()=>{S.selx={};const d=mkP('kc2Sel',{});if(!d)return false;Q.length=0;pushDil(d,'Tuyển chọn');const D=typeof DQ!=='undefined'?DQ:null;if(D)D.user=(D.user||0)+1;try{showModal()}finally{if(D)D.user--}return true});
  const pend=await g.evaluate(()=>srvPend()?'pend':'not pend');/* read with the card up, as before (srvPend reads the open selection) */
  await sleep(300);const open0=await g.evaluate(()=>{const M=document.getElementById('modal');return{open:!!(M&&!M.hidden&&M.querySelector('.dlg')&&/Tuyển chọn/.test(M.innerText)),q:Q.length,t:Q[0]&&Q[0].t||'',kl:!!document.getElementById('klife'),hand:!!document.querySelector('#modal .khand')}});
  L.slow=true;await reset();await g.evaluate(()=>{S.place='home';S.visit={k:'home',people:homePeople(),talked:false,tk:{}};render()});await sleep(2500);
  const r=await read();const K2={k2:pend,shown,clear:c0,open0,r};
  {const {k2,shown,clear:c0,open0,r}=K2;ok({dev,test:'K2 «Tuyển chọn» open, srvPendPlace moves her under it',card:k2,shown,clearLeft:c0.left,clearTaps:c0.taps,open0,...r,ok:k2==='pend'&&shown==='shown'&&open0.open&&r.n===0&&r.open&&r.place==='nvp'})}
  if(errs.length)console.log('pageerrors',dev,errs.slice(0,4));await ctx.close()}
 await b.close();console.log(fail?`FAIL: ${fail}`:'PASS: no place veil over a top layer that stays; a plain walk still veils');process.exit(fail?1:0)})();
