/* review/conc-up (owner 29/11 «Cho tỉ lệ mang thai cao lên 1 chút đi»): her REAL conception odds after every wrapper (BAL.conc, emp.fert,
   cycle, ledger concF, jdh, jmort…), her nights per year by rank, conceptions + births per life for her and the NPC consorts.
   Real day walk, the same as ledger-bot.js (tối → Sang ngày mới, dialogs answered with the first non-exit option).
   Stats floored like ledger-bot (Sủng ≥ SUNG, Danh 15, Sức 60, Đức 55, Bạc 80, rank ≥ RANK). Seeded (SEED0).
   env BALJ='{"conc":.5}' merges into BAL, BALCB='{"base":10}' into BAL.conceive.
   usage: node dev/measure/conc-bot.js <index.html> <lives> <months> <out.json> */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const [,,PAGE,LS,MS,OUT]=process.argv;const LIVES=+LS||4,MONTHS=+MS||24;
const SEEDRNG=`(function(){let s=(window.__seed||1)>>>0;Math.random=function(){s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}})();`;
(async()=>{const b=await chromium.launch({args:['--disable-gpu']});const lives=[];const errs=[];const t0=Date.now();
 for(let l=0;l<LIVES;l++){
  const ctx=await b.newContext({viewport:{width:755,height:1000},reducedMotion:'reduce',serviceWorkers:'block'});
  await ctx.addInitScript(`window.__seed=${(+process.env.SEED0||7000)+l*7919};`+SEEDRNG+`window.MutationObserver=class{observe(){}disconnect(){}takeRecords(){return[]}};`);
  const p=await ctx.newPage();p.setDefaultTimeout(0);await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
  p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  await p.goto('file://'+path.resolve(PAGE),{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof nfOn==='function',null,{timeout:0});await p.waitForTimeout(1500);
  if(process.env.BALJ)await p.evaluate(`Object.assign(BAL,${process.env.BALJ})`);
  if(process.env.BALJS)await p.evaluate(process.env.BALJS);/* conc-up3: any BAL statement, e.g. 'BAL.nt.concF=.3;BAL.cyc.fert.peak=2.5' */
  if(process.env.BALCB)await p.evaluate(`BAL.conceive=Object.assign(BAL.conceive||{},${process.env.BALCB})`);
  const r=await p.evaluate(([M,SUNG,RANK])=>{for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}try{localStorage.clear()}catch(e){}
   SLOT=3;window.__nlInner=1;window.__bot=1;document.getElementById('title').hidden=true;window.render=function(){};
   for(let i=0;i<60;i++){start();if(!isSrv()&&!(typeof isKc==="function"&&isKc()))break}Q.length=0;
   const T={meN:0,meCh:0,meP:0,npcN:0,npcCh:0,npcP:0,rkN:{},rkM:{},shown:{}};
   const ng0=night;night=function(q){q=q||S;if(q.preg)return ng0.apply(this,arguments);const me=q===S;let c=0;try{c=conceiveCh(q)}catch(e){}
     const r=ng0.apply(this,arguments);if(me){T.meN++;T.meCh+=c;if(S.preg)T.meP++;const k=S.rank;T.rkN[k]=(T.rkN[k]||0)+1;try{const w=chanceLvl(c);T.shown[w]=(T.shown[w]||0)+1}catch(e){}}
     else{T.npcN++;T.npcCh+=c;if(q.preg)T.npcP++}return r};
   const drain=(max=80)=>{for(let n=0;n<max&&Q.length;n++){const m=Q[0];const o=m.opts||m.o;
     if(o&&o.length){let i=m.pid==="nfch"?o.findIndex(x=>x.n==="Thôi"):o.findIndex(x=>!/Cáo bệnh|Tiến cử|Thôi/.test(x.n||""));if(i<0)i=o.findIndex(x=>x.n==="Thôi");if(i<0)i=0;
      try{chooseM(i)}catch(e){Q.shift()}if(Q[0]===m)Q.shift()}else Q.shift();S.mg=0}};
   const floor=()=>{S.sung=Math.max(S.sung,SUNG);S.danh=Math.max(S.danh,15);S.suc=Math.max(S.suc,60);S.duc=Math.max(S.duc,55);S.bac=Math.max(S.bac,80);S.rank=Math.max(S.rank,RANK)};
   const endDay=()=>{const d=wk();for(let g=0;g<14&&wk()===d&&!S.dead;g++){drain();floor();S.toMorning=0;used=4;S.buoi=B4L;try{nextBuoi()}catch(e){}}drain()};
   const seen=new Set(allKids().map(([k])=>k));let meB=0,npcB=0,cy=0,m=0;
   /* conc-up3: losses (pregnant last month, not now, no new child), childbirth deaths, sons born in the run alive at the end, kids by year */
   const ext={loss:0,meLoss:0,birthDeathNpc:0,birthDeathMe:0,bornAlive:0,sonsAlive:0,kidsByYr:[]};const pv=new Map();const born=[];
   const dm0=dieMk;dieMk=function(p,k){if(k==="birth"&&p&&p.dieK==null)ext.birthDeathNpc++;return dm0.apply(this,arguments)};
   const die0=die;die=function(w){if(/Khó sinh|băng huyết/.test(String(w)))ext.birthDeathMe++;return die0.apply(this,arguments)};
   while(m<M&&!S.dead){const mo=S.turn;let g=0;while(S.turn===mo&&!S.dead&&g++<12)endDay();m++;T.rkM[S.rank]=(T.rkM[S.rank]||0)+1;cy+=liveRivals(true).length;
    const nb=new Set();allKids().forEach(([k,v])=>{if(!seen.has(k)){seen.add(k);born.push(k);nb.add(v||S);if(v)npcB++;else meB++}});
    [S].concat(rivals||[]).forEach(q=>{const was=pv.get(q);if(was&&!q.preg&&!nb.has(q)&&q.alive!==false&&!(q===S&&S.dead)){ext.loss++;if(q===S)ext.meLoss++}pv.set(q,!!q.preg)});
    if(m%12===0)ext.kidsByYr.push(born.filter(k=>k.alive!==false).length)}
   ext.bornAlive=born.filter(k=>k.alive!==false).length;ext.sonsAlive=born.filter(k=>k.alive!==false&&k.sex==="m").length;
   return{months:m,dead:!!S.dead,T,meB,npcB,consortMonths:cy,ageEnd:S.age,kidsAlive:allKids().filter(([k])=>k.alive).length,ext}},[MONTHS,+process.env.SUNG||25,+process.env.RANK||2]);
  lives.push(r);await ctx.close();process.stderr.write(`life ${l+1}/${LIVES} months ${r.months}\n`)}
 await b.close();
 const s=f=>lives.reduce((a,x)=>a+f(x),0);const mo=s(x=>x.months),cm=s(x=>x.consortMonths);const rkN={},rkM={},shown={};
 lives.forEach(x=>{for(const k in x.T.rkN)rkN[k]=(rkN[k]||0)+x.T.rkN[k];for(const k in x.T.rkM)rkM[k]=(rkM[k]||0)+x.T.rkM[k];for(const k in x.T.shown)shown[k]=(shown[k]||0)+x.T.shown[k]});
 const nYr={};for(const k in rkM)nYr[k]=+(12*(rkN[k]||0)/rkM[k]).toFixed(1);
 const sum={lives:lives.length,months:mo,herNightsPerYear:+(12*s(x=>x.T.meN)/mo).toFixed(1),herNightsPerYearByRank:nYr,
  herMeanChancePerNight:+(s(x=>x.T.meCh)/Math.max(1,s(x=>x.T.meN))).toFixed(2),herConceivedPer100Nights:+(100*s(x=>x.T.meP)/Math.max(1,s(x=>x.T.meN))).toFixed(1),herShownWord:shown,
  herConceptionsPerYear:+(12*s(x=>x.T.meP)/mo).toFixed(2),herBirthsPerYear:+(12*s(x=>x.meB)/mo).toFixed(2),
  npcNightsPerConsortYear:+(12*s(x=>x.T.npcN)/cm).toFixed(1),npcMeanChancePerNight:+(s(x=>x.T.npcCh)/Math.max(1,s(x=>x.T.npcN))).toFixed(2),
  npcConceivedPer100Nights:+(100*s(x=>x.T.npcP)/Math.max(1,s(x=>x.T.npcN))).toFixed(1),npcConceptionsPerConsortYear:+(12*s(x=>x.T.npcP)/cm).toFixed(3),
  npcBirthsPerYearPalace:+(12*s(x=>x.npcB)/mo).toFixed(2),kidsAliveEnd:+(s(x=>x.kidsAlive)/lives.length).toFixed(1),deaths:s(x=>x.dead?1:0),lossPerYearPalace:+(12*s(x=>x.ext.loss)/mo).toFixed(2),herLossPerYear:+(12*s(x=>x.ext.meLoss)/mo).toFixed(2),
  birthDeathsNpc:s(x=>x.ext.birthDeathNpc),birthDeathsMe:s(x=>x.ext.birthDeathMe),bornAliveEndPerLife:+(s(x=>x.ext.bornAlive)/lives.length).toFixed(1),sonsAliveEndPerLife:+(s(x=>x.ext.sonsAlive)/lives.length).toFixed(1),
  bornAliveByYear:(()=>{const a=[];for(let y=0;;y++){const v=lives.filter(x=>x.ext.kidsByYr[y]!=null);if(!v.length)break;a.push(+(v.reduce((t,x)=>t+x.ext.kidsByYr[y],0)/v.length).toFixed(1))}return a})(),wallS:Math.round((Date.now()-t0)/1000),errs:errs.slice(0,6)};
 if(OUT)fs.writeFileSync(OUT,JSON.stringify({sum,lives}));console.log(JSON.stringify(sum))})().catch(e=>{console.error(e);process.exit(1)});
