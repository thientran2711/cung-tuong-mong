/* E2-HT-SEEKS-2 (RV-E2-30 item 5): how often the Emperor seeks HER per year (HT-SEEKS, jhtseek) vs the old flat tea visits (LIVE j24
   empTeaCard), and NPC seeks per consort-year, with her nights per year beside it (the tranh sủng core must not be crowded).
   Real day walk as dev/measure/conc-bot.js (Sang ngày mới, dialogs answered with the first non-exit option), seeded per life.
   Her Sủng is HELD at SUNG (set every day: the measure is «at Sủng 40 / 60 / 85»), Sức / Bạc floored, rank ≥ RANK.
   Counted on both builds by the same hooks: her = a drained card titled «Hoàng thượng đến» / «Hoàng thượng cho đón» from the empTea doors
   (approach pool AP_MK.empTea + agent day AGRUN «emp:tea» with target = her); NPC = AGRUN «emp:tea» with an NPC target.
   usage: SUNG=60 node dev/measure/hts-rate-bot.js <index.html> <lives> <months> [out.json] */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const [,,PAGE,LS,MS,OUT]=process.argv;const LIVES=+LS||10,MONTHS=+MS||12;
const SEEDRNG=`(function(){let s=(window.__seed||1)>>>0;Math.random=function(){s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}})();`;
(async()=>{const b=await chromium.launch({args:['--disable-gpu']});const lives=[];const errs=[];const t0=Date.now();
 for(let l=0;l<LIVES;l++){
  const ctx=await b.newContext({viewport:{width:755,height:1000},reducedMotion:'reduce',serviceWorkers:'block'});
  await ctx.addInitScript(`window.__seed=${(+process.env.SEED0||7000)+l*7919};`+SEEDRNG+`window.MutationObserver=class{observe(){}disconnect(){}takeRecords(){return[]}};`);
  const p=await ctx.newPage();p.setDefaultTimeout(0);await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
  p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  await p.goto('file://'+path.resolve(PAGE),{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof nfOn==='function',null,{timeout:0});await p.waitForTimeout(1500);
  const r=await p.evaluate(([M,SUNG,RANK])=>{for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}try{localStorage.clear()}catch(e){}
   SLOT=3;window.__nlInner=1;window.__bot=1;document.getElementById('title').hidden=true;window.render=function(){};
   for(let i=0;i<60;i++){start();if(!isSrv()&&!(typeof isKc==="function"&&isKc()))break}Q.length=0;
   const T={her:0,herPool:0,herDay:0,npc:0,nights:0,titles:{}};
   const ng0=night;night=function(q){q=q||S;if(q===S)T.nights++;return ng0.apply(this,arguments)};
   try{const a0=AP_MK.empTea;AP_MK.empTea=function(){T.herPool++;return a0.apply(this,arguments)}}catch(e){}
   try{const g0=AGRUN["emp:tea"];AGRUN["emp:tea"]=function(E,t){if(t===S)T.herDay++;else if(t)T.npc++;return g0.apply(this,arguments)}}catch(e){}
   const drain=(max=80)=>{for(let n=0;n<max&&Q.length;n++){const m=Q[0];if(m&&/^Hoàng thượng (đến|cho đón)$/.test(m.t||"")){T.her++;T.titles[m.t]=(T.titles[m.t]||0)+1}
     const o=m.opts||m.o;
     if(o&&o.length){let i=m.pid==="nfch"?o.findIndex(x=>x.n==="Thôi"):o.findIndex(x=>!/Cáo bệnh|Tiến cử|Thôi/.test(x.n||""));if(i<0)i=o.findIndex(x=>x.n==="Thôi");if(i<0)i=0;
      try{chooseM(i)}catch(e){Q.shift()}if(Q[0]===m)Q.shift()}else Q.shift();S.mg=0}};
   const hold=()=>{S.sung=SUNG;S.suc=Math.max(S.suc,60);S.bac=Math.max(S.bac,80);S.rank=Math.max(S.rank,RANK)};
   const endDay=()=>{const d=wk();for(let g=0;g<14&&wk()===d&&!S.dead;g++){drain();hold();S.toMorning=0;used=4;try{nextBuoi()}catch(e){}}drain()};
   let m=0,cy=0;hold();
   while(m<M&&!S.dead){const mo=S.turn;let g=0;while(S.turn===mo&&!S.dead&&g++<12)endDay();m++;cy+=liveRivals(true).length}
   return{months:m,dead:!!S.dead,T,consortMonths:cy}},[MONTHS,+process.env.SUNG||60,+process.env.RANK||2]);
  lives.push(r);await ctx.close();process.stderr.write(`life ${l+1}/${LIVES} months ${r.months} her ${r.T.her} npc ${r.T.npc}\n`)}
 await b.close();
 const s=f=>lives.reduce((a,x)=>a+f(x),0);const mo=s(x=>x.months),cm=s(x=>x.consortMonths);
 const sum={sung:+process.env.SUNG||60,lives:lives.length,months:mo,herSeeksPerYear:+(12*s(x=>x.T.her)/mo).toFixed(1),
  herDoorCallsPerYear:{pool:+(12*s(x=>x.T.herPool)/mo).toFixed(1),day:+(12*s(x=>x.T.herDay)/mo).toFixed(1)},
  npcSeeksPerConsortYear:+(12*s(x=>x.T.npc)/Math.max(1,cm)).toFixed(2),herNightsPerYear:+(12*s(x=>x.T.nights)/mo).toFixed(1),
  deaths:s(x=>x.dead?1:0),wallS:Math.round((Date.now()-t0)/1000),errs:[...new Set(errs)].slice(0,6)};
 if(OUT)fs.writeFileSync(OUT,JSON.stringify({sum,lives}));console.log(JSON.stringify(sum))})().catch(e=>{console.error(e);process.exit(1)});
