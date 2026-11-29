/* dev/test/flight-selx-reload.js — FLIGHT B (MAIN 201): close/reopen the game at every card between the day-2 contest and the edict of a tuyển tú opening;
   after each reopen «Tiếp tục», then finish the opening. FAIL if S.rank is ever not a number, the boot shows «Cửa cung chưa mở được», or a page error.
   Cards are answered through the game's own chooseM / closeModal (never by clearing the queue). usage: node dev/test/flight-selx-reload.js [dev=ipadAir] [origin=tt] [seed=1] */
'use strict';const {chromium}=require('playwright');const D=require('./lib/device');const sleep=t=>new Promise(r=>setTimeout(r,t));
const A=Object.fromEntries(process.argv.slice(2).map(s=>{const i=s.indexOf('=');return i<0?[s,'1']:[s.slice(0,i),s.slice(i+1)]}));
(async()=>{const srv=await D.serveRoot(process.env.GAME_ROOT);const b=await chromium.launch({proxy:{server:process.env.HTTPS_PROXY,bypass:'localhost,127.0.0.1'}});
 const ctx=await D.newDeviceContext(b,A.dev||'ipadAir',{serviceWorkers:'block'});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push((e.stack||e.message).slice(0,300)));
 await D.openDirect(p,srv.url);await sleep(4000);
 const mk=await p.evaluate(o=>{document.getElementById('title').hidden=true;for(let i=0;i<300;i++){try{nlNew()}catch(e){}start();if(S&&S.name&&S.origin&&S.origin.k===o)break}render();save();return{name:S.name,o:S.origin.k,rank:S.rank}},A.origin||'tt');
 console.log('life',JSON.stringify(mk));
 const step=()=>p.evaluate(()=>{document.querySelectorAll('.krskip,#kload [data-kl="go"],.kmov [data-km-close],.kpod-next,#kdaytc').forEach(b=>{try{b.click()}catch(e){}});const m=Q[0];const t=m?String(m.t||''):'';let did='';
   try{if(m){if(m.opts&&m.opts.length){const L=m.opts.map((c,i)=>c.off?-1:i).filter(i=>i>=0);const k=L.length?L[Math.floor(Math.random()*L.length)]:0;chooseM(k);did='ch'+k}else{closeModal();did='close'}}
   else{const bt=[...document.querySelectorAll('#ov button,#modal button')].find(b=>b.offsetParent&&!b.disabled);if(bt){bt.click();did='btn'}else{const nx=document.getElementById('next');if(nx&&!nx.disabled&&nx.offsetParent){nx.click();did='next'}else{const r=document.querySelector('.kpm-row.sel')||document.querySelector('.kpm-row');if(r&&r.offsetParent){r.click();did='place'}}}}}catch(e){did='ERR '+e}
   return{t,did,rank:S.rank,rt:typeof S.rank,dead:S.dead,step:S.selx&&S.selx.step,tn:document.body.innerText.includes('Tú nữ')}});
 const reopen=async()=>{await p.evaluate(()=>{try{save()}catch(e){}});await p.reload();await sleep(5000);
   const bt=await p.evaluate(()=>({fail:/Cửa cung chưa mở được/.test(document.body.innerText)}));
   const tp=await p.evaluate(()=>{const b=document.querySelector('#slots [data-load]');if(!b)return false;b.click();return true});await sleep(3500);
   const st=await p.evaluate(()=>({rank:S&&S.rank,rt:typeof (S&&S.rank),q:Q[0]&&String(Q[0].t).slice(0,30),step:S&&S.selx&&S.selx.step})).catch(e=>({e:e.message}));return{bt,tp,st}};
 let phase=0,bad=0,reopens=0,done=false,idle=0;
 for(let i=0;i<400&&!done;i++){const r=await step();await sleep(250);if(!r.did){idle++;if(idle===5){await p.screenshot({path:(process.env.SHOT||'/tmp')+'/stuck-'+(A.dev||'')+'.png'});console.log('STUCK',JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('button,[data-act],[data-k]')].filter(b=>b.offsetParent).map(b=>(b.id||b.className||'').toString().slice(0,20)+':'+b.textContent.trim().slice(0,20)).slice(0,30))))}}else idle=0;
  if(/Ngày thứ hai|Điện tuyển|Sân chờ/.test(r.t))phase=1;
  const nan=r.rt!=='number'||r.rank!==r.rank;
  if(phase===1||nan||i%40===39)console.log(i,JSON.stringify(r).slice(0,200));
  if(nan){bad++;console.log('NAN at',i);break}
  if(r.dead){console.log('dead at',i,r.t);break}
  if(phase===1){const o=await reopen();reopens++;console.log('  reopen',JSON.stringify(o));if(o.bt.fail||!o.tp||o.st.rt!=='number'||o.st.rank!==o.st.rank){bad++;console.log('REOPEN BAD');break}}
  if(/Tin sắc phong|Phân cung|Nhập cung$/.test(r.t)&&phase===1){done=true}}
 const fin=await p.evaluate(()=>({rank:S.rank,rt:typeof S.rank,name:S.name,dead:S.dead}));
 console.log((bad||errs.length?'FAIL':'PASS'),JSON.stringify({reopens,done,fin,errs:errs.slice(0,3)}));await b.close();srv.close();process.exit(bad?1:0)})().catch(e=>{console.error(e);process.exit(2)});
