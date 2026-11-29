/* dev/test/flight-quiet-probe.js — FLIGHT-OFFLINE B: does the in-game save() stay working after N bot buổi? (iPad flight-offline restore FAIL triage)
   usage: node dev/test/flight-quiet-probe.js [dev=ipadAir] [n=5]   GAME_ROOT=<built root> */
'use strict';
const {chromium}=require('playwright');const D=require('./lib/device');
const A=Object.fromEntries(process.argv.slice(2).map(s=>{const i=s.indexOf('=');return i<0?[s,'1']:[s.slice(0,i),s.slice(i+1)]}));
const sleep=t=>new Promise(r=>setTimeout(r,t));
(async()=>{const srv=await D.serveRoot(process.env.GAME_ROOT);
 const b=await chromium.launch({proxy:process.env.HTTPS_PROXY?{server:process.env.HTTPS_PROXY,bypass:'localhost,127.0.0.1'}:undefined});
 const ctx=await D.newDeviceContext(b,A.dev||'ipadAir',{serviceWorkers:'block'});const p=await ctx.newPage();
 const errs=[];p.on('pageerror',e=>errs.push((e.stack||e.message).slice(0,500)));
 await D.openDirect(p,srv.url);await sleep(4000);if(A.origin)await p.evaluate(o=>{window.__WANT=o},A.origin);const G=()=>p;
 await p.evaluate(()=>{document.getElementById('title').hidden=true;const want=window.__WANT;for(let i=0;i<200;i++){try{nlNew()}catch(e){}start();if(S&&S.name&&(!want||S.origin&&S.origin.k===want))break}render();save()});
 const life=async n=>G().evaluate(async n=>{window.QS=window.QS||[];const out={buoi:0,dialogs:0,err:null,stuck:0};const sl=t=>new Promise(r=>setTimeout(r,t));
  const kick=()=>document.querySelectorAll('.krskip,#kload [data-kl="go"],.kmov [data-km-close],.kpod-next,#kdaytc').forEach(b=>{try{b.click()}catch(e){}});
  const drain=async()=>{kick();await sl(150);kick();for(let j=0;j<20&&Q.length&&!S.dead;j++){const m=Q[0];try{if(m.opts&&m.opts.length){const L=m.opts.map((c,i)=>c.off?-1:i).filter(i=>i>=0);chooseM(L.length?L[Math.floor(Math.random()*L.length)]:0)}else closeModal()}catch(e){Q.shift();try{showModal()}catch(e){}}out.dialogs++;await sl(150)}
   for(const x of [...document.querySelectorAll('#ov,#modal')].filter(x=>!x.hidden)){const bt=[...x.querySelectorAll('button')].find(b=>b.offsetParent&&!b.disabled);if(bt){bt.click();await sl(150)}}};
  try{for(let i=0;i<n*4&&out.buoi<n&&!S.dead;i++){await drain();const b0=S.buoi+'/'+S.turn;if(quiet)QS.push(i+':'+b0);
    try{const L=places().filter(p=>p.k&&p.k!==S.place);const pl=L[Math.floor(Math.random()*L.length)];if(pl&&Math.random()<.25){goTo(pl.k);await sl(400);await drain()}}catch(e){}
    for(const t of [...document.querySelectorAll('#tabs [data-tab]')].filter(b=>b.offsetParent)){if(Math.random()<.15){t.click();await sl(200)}}
    await drain();const nx=document.getElementById('next');if(nx&&!nx.disabled&&nx.offsetParent){nx.click()}else{out.stuck++}
    /* the buổi change is animated (day card, scene veil): wait for it like a player, answering what comes up */
    for(let w=0;w<40&&S.buoi+'/'+S.turn===b0&&!S.dead;w++){await sl(300);if(w%5===4)await drain()}
    if(S.buoi+'/'+S.turn!==b0)out.buoi++;else{try{Q.length=0;closeModal()}catch(e){}}}
   out.quietBefore=quiet;out.qseen=QS;const n0=SAVE_N;try{save()}catch(e){out.err='save '+e}out.saveN=[n0,SAVE_N];try{const d=loadSlot(SLOT);out.slotB=d&&d.S&&d.S.buoi;out.slotT=d&&d.S&&d.S.turn}catch(e){out.slotErr=String(e)}out.turn=S.turn;out.b=S.buoi;out.name=S.name;out.dead=!!S.dead;out.slot=typeof SLOT!=='undefined'?SLOT:null}catch(e){out.err=String(e&&e.stack||e).slice(0,300)}return out},n);
 const clk=()=>p.evaluate(()=>S?{y:S.year,m:S.month,tu:S.tuan,b:S.buoi,t:S.turn,name:S.name,dead:!!S.dead}:{none:1});
 for(let k=0;k<(+A.rounds||3);k++){const r=await life(+A.n||2);const c0=await clk();
  await p.reload();await sleep(5000);const tap=await p.evaluate(()=>{const b=document.querySelector('#slots [data-load]');if(!b)return 'no slot';b.click();return 'tap '+b.dataset.load});await sleep(4000);const c1=await clk();const boot=await p.evaluate(()=>{const t=document.body.innerText;return {fail:/Cửa cung chưa mở được/.test(t),origin:S&&S.origin&&S.origin.k,rank:S&&S.rank}}).catch(e=>({e:e.message}));
  const same=c0.name===c1.name&&c0.y===c1.y&&c0.m===c1.m&&c0.tu===c1.tu&&c0.b===c1.b;
  console.log((same?'SAME ':'DIFF ')+'round',k,JSON.stringify({saveN:r.saveN,slotB:r.slotB,before:c0,tap,after:c1,boot}))}
 console.log('errs',JSON.stringify(errs.slice(0,5)));await b.close();srv.close()})().catch(e=>{console.error(e);process.exit(2)});
