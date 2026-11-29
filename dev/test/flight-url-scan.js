/* dev/test/flight-url-scan.js — FLIGHT-OFFLINE A3: every picture / sound URL the game asks for must be a real file.
   Fresh new life on the BUILT root (service worker blocked = the first-visit / robot path, where nothing rewrites a bad URL for us), then for every
   season (month 1/4/7/10) × buổi × place the game can show: walk there, render the stage + the Dư đồ map, wait for the pictures.
   FAIL on: a request to the site origin for «/https://…» (an absolute CDN URL with a «/» in front), any same-origin «img/…» request (pictures live on the CDN),
   any 404 from the CDN. Each bad URL is printed with the JS stack that asked for it (CDP initiator).
   usage: node dev/test/flight-url-scan.js [dev=fold] */
'use strict';
const {chromium}=require('playwright');const D=require('./lib/device');
const A=Object.fromEntries(process.argv.slice(2).map(s=>{const i=s.indexOf('=');return i<0?[s,'1']:[s.slice(0,i),s.slice(i+1)]}));
const sleep=t=>new Promise(r=>setTimeout(r,t));let fails=0;const ok=(c,m,x)=>{console.log((c?'PASS ':'FAIL ')+m+(x!==undefined?' · '+JSON.stringify(x).slice(0,2500):''));if(!c)fails++};
(async()=>{const srv=await D.serveRoot(process.env.GAME_ROOT);
 const b=await chromium.launch({proxy:process.env.HTTPS_PROXY?{server:process.env.HTTPS_PROXY,bypass:'localhost,127.0.0.1'}:undefined});
 const ctx=await D.newDeviceContext(b,A.dev||'fold');const p=await ctx.newPage();
 const cdp=await ctx.newCDPSession(p);await cdp.send('Network.enable');
 const INIT=new Map();const st=x=>x&&x.stack?x.stack.callFrames.slice(0,5).map(f=>(f.functionName||'(anon)')+':'+(f.lineNumber+1)).join(' < '):(x&&x.type)||'';
 cdp.on('Network.requestWillBeSent',e=>{INIT.set(e.request.url,st(e.initiator))});
 const bad=new Map();const add=(u,why)=>{if(!bad.has(u))bad.set(u,{why,init:INIT.get(u)||'',n:0});bad.get(u).n++};
 const origin=srv.url.replace(/\/$/,'');
 ctx.on('request',q=>{const u=q.url();if(u.startsWith(origin+'/https:')||u.startsWith(origin+'/http:'))add(u.slice(origin.length),'leading-slash');else if(u.startsWith(origin+'/img/'))add(u.slice(origin.length),'same-origin img/')});
 ctx.on('response',r=>{const u=r.url();if(/ctm-img\.victoria-tntt\.workers\.dev/.test(u)&&r.status()===404)add(u.replace(/^https:\/\/[^/]+/,'').replace(/\?.*$/,''),'cdn 404')});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await D.openDirect(p,srv.url);await sleep(3000);
 const plan=await p.evaluate(()=>{try{document.getElementById('title').hidden=true;for(let i=0;i<10;i++){try{nlNew()}catch(e){}start();if(S&&S.name)break}Q.length=0;render();
   return {places:places().map(x=>x.k).filter(Boolean),buoi:typeof BUOI!=='undefined'?BUOI.length:3}}catch(e){return{err:String(e)}}});
 console.log('plan',JSON.stringify(plan));
 for(const mo of [1,4,7,10])for(let bu=0;bu<(plan.buoi||3);bu++){
  await p.evaluate(([mo,bu,pl])=>{try{S.month=mo;S.buoi=bu;Q.length=0;try{closeModal()}catch(e){}
    for(const k of pl){try{goTo(k);Q.length=0;closeModal()}catch(e){}try{render()}catch(e){}}
    try{goTo('home')}catch(e){}Q.length=0;try{closeModal()}catch(e){}
    const mt=document.querySelector('#tabs [data-tab="map"],#tabs [data-tab="du"]');if(mt)mt.click();render()}catch(e){}
    /* the idle neighbour-room prefetch (jscrv 97.7) — the path that doubled the CDN base */try{if(typeof scrvPrefetch==='function')scrvPrefetch()}catch(e){}},[mo,bu,plan.places||[]]);
  await sleep(5000)}
 await sleep(4000);
 const L=[...bad.entries()].map(([u,v])=>({u,why:v.why,n:v.n,init:v.init}));
 const ls=L.filter(x=>x.why==='leading-slash'),so=L.filter(x=>x.why==='same-origin img/'),c4=L.filter(x=>x.why==='cdn 404');
 ok(!ls.length,'no «/https://…» request (absolute CDN URL with a leading slash)',ls.slice(0,25));
 ok(!so.length,'no same-origin img/ request (pictures live on the CDN)',so.slice(0,25));
 ok(!c4.length,'no CDN 404',c4.slice(0,25));
 ok(!errs.length,'no page error',errs.slice(0,8));
 /* offline art list (FLIGHT-OFFLINE A1): the CDN index out of reach (as in the plane) → KIT_CDNHAVE still knows the paintings (from assets.json) */
 {const c2=await D.newDeviceContext(b,A.dev||'fold');await c2.route(/_index\.json/,r=>r.abort('internetdisconnected'));const p2=await c2.newPage();await D.openDirect(p2,srv.url);
  let n=0;for(let i=0;i<40&&!n;i++){await sleep(500);n=await p2.evaluate(()=>typeof KIT_CDNHAVE!=='undefined'&&KIT_CDNHAVE?KIT_CDNHAVE.size:0).catch(()=>0)}
  ok(n>1000,'CDN index unreachable: the art list still fills (from assets.json)',{size:n});
  /* «Tải hết» order: every sound (CDN + site audio/) before any picture, so a half-done download never leaves her without music */
  const ord=await p2.evaluate(async()=>{try{await CTM_OFFLINE.plan();const L=CTM_OFFLINE.list().map(f=>f[0]);const au=L.map((x,i)=>[x,i]).filter(([x])=>/^audio\/.*\.mp3$/.test(x)||/\/audio\//.test(x));const firstPic=L.findIndex(x=>!/audio\//.test(x));return{n:L.length,audio:au.length,lastAudio:au.length?au[au.length-1][1]:-1,firstPic}}catch(e){return{err:String(e)}}});
  ok(ord.audio>30&&ord.lastAudio<ord.firstPic,'«Tải hết» brings every sound before any picture',ord);await c2.close()}
 console.log(fails?'FLIGHT-URL-SCAN FAIL '+fails:'FLIGHT-URL-SCAN ALL PASS');await b.close();srv.close();process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(2)});
