/* B-PLAYSTOP-PUNISH fast probe (scratch, not a gate): forced punishment state, then N buổi with JS clicks; logs page errors + stalls.
   usage: node pprobe.js <url> <scenario> <dev fold|ipad> <seed> <buoi> */
const {chromium}=require('playwright');const {autoDismissRoulette}=require('/home/user/wt/psp/dev/test/lib/roulette.js');
const [,,URL,SC,DEV='fold',SEED='1',NB='300']=process.argv;const VP=DEV==='ipad'?{width:1180,height:820}:{width:755,height:1000};
const SCN={
 cold:()=>{cold('Bị vu cáo dùng bùa ếm');render()},
 phe:()=>{cold('mưu hại hoàng tự',null,'phe');render()},
 conf:()=>{punish(S,'phạm cung quy',1);render()},
 confaway:()=>{try{goTo(Object.keys(PLACES||{}).find(k=>k!=='home'&&k!=='lc')||'vuon')}catch(e){};punish(S,'phạm cung quy',1);render();return S.place},
 demo:()=>{S.rank=3;demote(S,'thất lễ');render()},
 hh:()=>{let q=queenP();if(!q||q===S){q=liveRivals(true).find(x=>!x.out);q.queen=true;q.rank=6}for(const k of ['cutpay','conf','judge'])hhAct(q,S,k);render()},
 fall:()=>{const v=liveRivals(true).find(x=>!x.queen&&!x.out);ACTX={a:v,pen:0};S.rank=2;fall(S,'bị tố');ACTX={a:null,pen:0};render()},
 winterdie:()=>{cold('Bị vu cáo');S.suc=22;S.month=10;S.preg=0;render();return 'suc='+S.suc+' m='+S.month},
 deathwatch:()=>{S.suc=12;render()},
 lowsuc:()=>{cold('Bị vu cáo');S.suc=8;render()},
};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:VP,hasTouch:DEV!=='ipad',isMobile:DEV!=='ipad',serviceWorkers:'block'});await autoDismissRoulette(ctx);
 const p=await ctx.newPage();await p.route(/\.(mp3|ogg|m4a|mp4|webm|wav|webp|png|jpg)(\?|$)/,r=>r.abort());const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)+' @'+(e.stack||'').split('\n')[1]));
 await p.goto(URL,{waitUntil:'domcontentloaded',timeout:180000});await p.waitForFunction(()=>typeof start==='function'&&typeof nextBuoi==='function',null,{timeout:180000});await p.waitForTimeout(1500);
 await p.evaluate(seed=>{window.__bot=1;let s=+seed||1;Math.random=()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296};localStorage.clear();document.getElementById('title').hidden=true;for(let i=0;i<60;i++){try{nlNew()}catch(e){}start();if(!isSrv())break}Q.length=0;document.getElementById('modal').hidden=true;document.querySelectorAll('#kload,#kroul,#kroulw,#klife,.kroul,#dawn').forEach(e=>e.remove());render()},SEED);
 await p.waitForTimeout(1200);
 /* drain to first quiet page */
 const step=async()=>p.evaluate(()=>{const vis=e=>{const r=e.getBoundingClientRect();return r.width>3&&r.height>3&&getComputedStyle(e).visibility!=='hidden'};
   document.querySelectorAll('#kroul,#kroulw,#dawn').forEach(e=>e.remove());
   const lay=[...document.querySelectorAll('.kmov,.kscn,#kpop,.kpop,#modal:not([hidden]),#ov:not([hidden])')].filter(vis);
   const L=lay[lay.length-1];
   if(L){const B=[...L.querySelectorAll('button,[data-km-close]')].filter(b=>vis(b)&&!b.disabled&&!/Xuất gia|tự vẫn|Trốn|Chuyển kiếp|Kiếp mới|bỏ trốn/i.test(b.textContent));
     const x=B.find(b=>/kit-x|mclose/.test(b.className))||B.find(b=>/^(Đã rõ|Tạ ơn|Bước vào|Đóng|Lui|Tiếp|Nhận|Để sau)$/.test(b.textContent.trim()))||B[Math.floor(Math.random()*B.length)];
     if(x){x.click();return {k:'tap',t:(x.textContent||x.className).trim().slice(0,40),lay:L.id||L.className.split(' ')[0]}}
     if(/kmov|kscn/.test(L.className)){L.click();(L.querySelector('.kscn-veil')||L).click();return {k:'tapLayer',lay:L.className.split(' ')[0]}}return {k:'nobtn',lay:L.id||L.className.split(' ')[0],q:Q.length,txt:L.textContent.slice(0,120)}}
   const nx=document.getElementById('next');if(S.dead)return {k:'dead'};
   if(nx.disabled)return {k:'nextdis',q:Q.length,mg:S.mg,qt:Q.slice(0,3).map(m=>m.t)};
   nx.click();return {k:'next',clk:[S.year,S.turn,S.buoi].join('.')}});
 for(let i=0;i<40;i++){const r=await step();if(r.k==='next'||r.k==='nextdis')break;await p.waitForTimeout(150)}
 const r0=await p.evaluate(SC=>{const f=eval('('+SC+')');let ret;try{ret=f()}catch(e){ret='ERR '+e.message}return {ret:String(ret),out:S.out,conf:S.confined,rank:S.rank,place:S.place}},SCN[SC].toString());
 await p.evaluate(()=>{window.__seen=[];const q0=Q.push;Q.push=function(...a){for(const m of a)try{window.__seen.push([S.year+'.'+S.turn+'.'+S.buoi,m&&m.t,S.suc])}catch(e){}return q0.apply(this,a)}});console.log('SCEN',SC,JSON.stringify(r0));
 const dayq=[];let lastClk='',same=0,trace=[],stalls=[],outLeft=null,confLeft=null,nb=0;const t0=Date.now();
 for(let i=0;i<NB*12&&Date.now()-t0<20*60e3;i++){const r=await step();trace.push(r);if(trace.length>30)trace.shift();
  if(r.k==='dead'){console.log('DEAD at step',i);break}
  const st=await p.evaluate(()=>({clk:[S.year,S.turn,S.buoi].join('.'),out:S.out,conf:S.confined,ended:!!document.querySelector('.kend,#kend')||S.dead}));
  if(st.clk!==lastClk){lastClk=st.clk;same=0;nb++}else same++;
  if(outLeft==null&&r0.out&&!st.out)outLeft=nb;if(confLeft==null&&r0.conf&&!st.conf)confLeft=nb;
  if(r.k==='nextdis'&&r.q>0){if(!r0.dq)r0.dq=Date.now();if(Date.now()-r0.dq>2500){dayq.push({at:nb,qt:r.qt});r0.dq=0;await p.evaluate(()=>{try{const m=Q[0];if(m&&m.pid==='nfch'&&m.opts){let i=m.opts.findIndex(o=>o&&o.n==='Thôi');if(i<0)i=m.opts.length-1;chooseM(i);if(Q[0]===m)Q.shift()}else showModal();render()}catch(e){}})}}else r0.dq=0;
  if(same>0&&same%20===0&&r.k==='next'){const qq=await p.evaluate(()=>{const n=Q.length,t=Q[0]&&Q[0].t;if(n&&document.getElementById('modal').hidden){try{showModal();render()}catch(e){}}return n?t:''});if(qq)dayq.push({at:nb,qt:['hiddenQ+next enabled: '+qq]})}
  if(same===60&&r.k==='next'){const dg=await p.evaluate(()=>{const o={buoi:S.buoi,B4L:typeof B4L!=='undefined'?B4L:null,mg:S.mg,q:Q.length,turn:S.turn,tuan:S.tuan,srv:typeof isSrv==='function'&&isSrv(),succ:!!(S.succ&&S.succ.on),dayq:typeof window.dqHeld==='function'?dqHeld():null};const errs=[];const ce=console.error;console.error=(...a)=>errs.push(a.map(String).join(' ').slice(0,200));try{nextBuoi()}catch(e){errs.push('THROW '+e.message+' '+(e.stack||'').split('\n').slice(1,4).join(' | '))}console.error=ce;o.after={buoi:S.buoi,turn:S.turn,q:Q.length,qt:Q.map(m=>m.t),modal:!document.getElementById('modal').hidden};o.errs=errs;let sv=null;try{sv=localStorage.getItem('hclh-save-v2-'+(localStorage.getItem('hclh-slot')||1))}catch(e){}o.sv=sv;return o});require('fs').writeFileSync(`/home/user/wt/psp-out/probe/diag-${SC}-${DEV}-${SEED}-${nb}.json`,JSON.stringify(dg));console.log('DIAG',JSON.stringify({...dg,sv:dg.sv?dg.sv.length:0}).slice(0,1500))}
  if(same===60){stalls.push({at:nb,trace:trace.slice(-8)});await p.screenshot({path:`/home/user/wt/psp-out/probe/stall-${SC}-${DEV}-${SEED}-${nb}.png`})}
  if(same>200){console.log('STALL GIVE UP');break}
  if(nb>=+NB)break;await p.waitForTimeout(r.k==='next'?120:60)}
 const fin=await p.evaluate(()=>({seen:(window.__seen||[]).filter(x=>/kiệt|Sức|chết|Lãnh|bệnh|ốm/i.test(x[1]||'')).slice(-12),dieK:S.dieK,ending:(document.querySelector('.kend,#kend,.kend-card')||{}).textContent&&document.querySelector('.kend,#kend,.kend-card').textContent.slice(0,200),clk:[S.year,S.turn,S.buoi].join('.'),out:S.out,conf:S.confined,rank:S.rank,dead:!!S.dead,place:S.place}));
 console.log(JSON.stringify({SC,DEV,SEED,nb,dayq:dayq.length,dayqT:[...new Set(dayq.map(d=>d.qt&&d.qt[0]))].slice(0,6),outLeft,confLeft,fin,stalls:stalls.map(s=>({at:s.at,trace:s.trace})),errs:[...new Set(errs)].slice(0,8)}));
 await b.close()})().catch(e=>{console.error(e);process.exit(1)});
