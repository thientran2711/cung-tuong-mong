/* dev/test/flight-mem.js — FLIGHT-OFFLINE A4: does a long flight session grow the tab until it crashes?
   One fresh life on the BUILT root, real render (direct mode, Fold 755x1000 dpr 2.625 or iPad), played by the same in-page loop as flight-offline.js
   (answer every card, walk to a place half the time, open tabs, «Sang buổi»), renderer RSS (/proc, dev/measure/renderer-mem-lib procs) +
   JS heap + DOM nodes + listeners sampled every EVERY buổi. Prints one row per sample and the slope (MB per 100 buổi) over the second half.
   usage: node dev/test/flight-mem.js [dev=fold] [buoi=300] [every=20] */
'use strict';
const {chromium}=require('./lib/boot-life').pw(require('./lib/dlgs-off').pw('tap'))/* boot-life: every life starts sync (__lifeStart, lib/boot-life.js) *//* play bot: a side-line / road dialogue scene is tapped through like a player (lib/dlgs-off; review road-dialogue r1, law 11) */;const D=require('./lib/device');const {procs}=require('../measure/renderer-mem-lib');
const A=Object.fromEntries(process.argv.slice(2).map(s=>{const i=s.indexOf('=');return i<0?[s,'1']:[s.slice(0,i),s.slice(i+1)]}));
const DEV=A.dev||'fold',NB=+(A.buoi||300),EV=+(A.every||20);const sleep=t=>new Promise(r=>setTimeout(r,t));
(async()=>{const srv=await D.serveRoot(process.env.GAME_ROOT);
 const b=await chromium.launch({proxy:process.env.HTTPS_PROXY?{server:process.env.HTTPS_PROXY,bypass:'localhost,127.0.0.1'}:undefined});
 const ctx=await D.newDeviceContext(b,DEV);const p=await ctx.newPage();const errs=[];let crash=0;p.on('pageerror',e=>errs.push(e.message));p.on('crash',()=>crash++);
 const cdp=await ctx.newCDPSession(p);await D.openDirect(p,srv.url);await sleep(5000);
 await p.evaluate(()=>{document.getElementById('title').hidden=true;for(let i=0;i<10;i++){try{nlNew()}catch(e){}__lifeStart();if(S&&S.name)break}Q.length=0;render()});
 const rows=[];let done=0;
 while(done<NB&&!crash){const r=await p.evaluate(async n=>{const out={buoi:0,stuck:0};const sl=t=>new Promise(r=>setTimeout(r,t));
   
   const kick=()=>document.querySelectorAll('.krskip,#kload [data-kl="go"],.kmov [data-km-close],.kpod-next,#kdaytc').forEach(b=>{try{b.click()}catch(e){}});
  const drain=async()=>{kick();await sl(150);kick();for(let j=0;j<20&&Q.length&&!S.dead;j++){const m=Q[0];try{if(m.opts&&m.opts.length){const L=m.opts.map((c,i)=>c.off?-1:i).filter(i=>i>=0);chooseM(L.length?L[Math.floor(Math.random()*L.length)]:0)}else closeModal()}catch(e){Q.shift();try{showModal()}catch(e){}}await sl(120)}
    for(const x of [...document.querySelectorAll('#ov,#modal')].filter(x=>!x.hidden)){const bt=[...x.querySelectorAll('button')].find(b=>b.offsetParent&&!b.disabled);if(bt){bt.click();await sl(120)}}};
   for(let i=0;i<n*6&&out.buoi<n&&!S.dead;i++){await drain();const b0=S.buoi+'/'+S.turn;
    try{const L=places().filter(p=>p.k&&p.k!==S.place);const pl=L[Math.floor(Math.random()*L.length)];if(pl&&Math.random()<.5){goTo(pl.k);await sl(400);await drain()}}catch(e){}
    for(const t of [...document.querySelectorAll('#tabs [data-tab]')].filter(b=>b.offsetParent)){if(Math.random()<.3){t.click();await sl(150)}}
    const nx=document.getElementById('next');if(nx&&!nx.disabled&&nx.offsetParent)nx.click();else{out.stuck++;try{Q.length=0;closeModal()}catch(e){}try{endTurn()}catch(e){}}
    await sl(700);await drain();if(S.buoi+'/'+S.turn!==b0)out.buoi++}
   out.dead=!!S.dead;out.year=S.year;out.turn=S.turn;out.heap=performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576):null;out.nodes=document.getElementsByTagName('*').length;return out},EV).catch(e=>({err:e.message}));
  if(r.err){console.log('ERR',r.err);break}done+=r.buoi;let dc={};try{dc=await cdp.send('Memory.getDOMCounters')}catch(e){}const ps=procs();
  const row={b:done,year:r.year,turn:r.turn,stuck:r.stuck,rend:ps.renderer,gpu:ps.gpu,heap:r.heap,nodes:r.nodes,docs:dc.documents,lst:dc.jsEventListeners};rows.push(row);console.log(JSON.stringify(row));
  if(r.dead){console.log('life ended at',done);break}if(!r.buoi){console.log('no progress');break}}
 const h=rows.slice(Math.floor(rows.length/2));const sl=h.length>1?(h[h.length-1].rend-h[0].rend)/Math.max(1,h[h.length-1].b-h[0].b)*100:null;
 console.log('FLIGHT-MEM',JSON.stringify({dev:DEV,buoi:done,crash,rendStart:rows[0]&&rows[0].rend,rendEnd:rows.length&&rows[rows.length-1].rend,rendMax:Math.max(...rows.map(r=>r.rend)),slopeMBper100:sl&&Math.round(sl),heapEnd:rows.length&&rows[rows.length-1].heap,errs:errs.slice(0,5)}));
 await b.close();srv.close()})().catch(e=>{console.error(e);process.exit(2)});
