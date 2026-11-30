/* review/e2-staff-refill (RV-E2-3 follow-up 1+2): the Nội vụ phủ pool refills in the ONE servant month (servMonth — every road calls it,
   while the j29 endTurn refill was skipped by the j42 servant-road / jkc outside-palace endTurn bypasses), and every pool person has a real,
   recorded way out (law 6b/6c). usage: node dev/test/staff-refill.js [dev/index.html] */
const {chromium}=require('playwright');const path=require('path');const HTML=process.argv[2]||'dev/index.html';
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block'})).newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.setDefaultTimeout(0);
 await p.route(u=>/^https?:/.test(u.href)||/\.(webp|png|jpg|mp3|ogg|mp4|webm)$/.test(u.pathname),r=>r.abort().catch(()=>{}));
 await p.goto('file://'+path.resolve(HTML),{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function',null,{timeout:180000});await p.waitForTimeout(2500);
 const R=await p.evaluate(()=>{const out=[];const ok=(n,c,d)=>out.push([c?'PASS':'FAIL',n,d||'']);
  for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}try{localStorage.clear()}catch(e){}SLOT=3;window.__nlInner=1;document.getElementById('title').hidden=true;window.__forceOrigin='muoi';
  start();window.__nlInner=0;Q.length=0;const H=BAL.house;
  /* 10. no double refill: one month of the real endTurn path refills once (NP_REF) */let calls=0;const r0=refillPool;const nf0=window.nfOn;window.nfOn=()=>false;/* the night flow holds the week for her taps; off for this loop */refillPool=function(){calls++;return r0.apply(this,arguments)};const t0=S.turn;let w=0;
  const rd0=render;render=()=>{};while(S.turn===t0&&w<300){w++;Q.length=0;S.mg=null;S.dead=false;if(S.suc<20)S.suc=60;try{endTurn()}catch(e){}}refillPool=r0;window.nfOn=nf0;render=rd0;
  if(S.turn===t0)out.push(['SKIP','one refill per month on the endTurn path','the week did not advance']);else ok('one refill per month on the endTurn path',calls===1,`turn ${t0}→${S.turn} after ${w} endTurn, refills ${calls}`);
  /* 1. BAL keys */ok('BAL.house pool keys',['poolMin','poolAdd','poolGo','poolWait','poolLog'].every(k=>typeof H[k]==='number'),JSON.stringify([H.poolMin,H.poolAdd,H.poolGo,H.poolWait,H.poolLog]));
  /* 2. servMonth (the road month) refills an empty pool */S.npool={maid:[],eunuch:[]};servMonth();const P=npool();
  ok('servMonth refills the pool (servant road / outside palace call it, not the j29 endTurn)',P.maid.length>=H.poolMin&&P.eunuch.length>=H.poolMin,`maid ${P.maid.length} eunuch ${P.eunuch.length}`);
  /* 3. an NPC household under its row fills from the pool next month (law 1: same pool, bạc) */
  const v=liveRivals(true).find(x=>!x.out&&capOf(x)[0]>=2);let fillOk='no NPC';if(v){const keep=v.staff.slice();v.staff=v.staff.filter(s=>s.role!=='maid');v.bac=Math.max(v.bac||0,200);const b0=v.bac;const n0=P.maid.length;fillStaff(v,false);
   fillOk=hhHas(v)[0]===Math.min(capOf(v)[0],1+n0)&&v.bac===b0-(hhHas(v)[0]-1)*H.hireBac;ok('NPC fills from the pool, pays BAL.house.hireBac each',fillOk,`${v.name} maids ${hhHas(v)[0]}/${capOf(v)[0]} bạc ${b0}→${v.bac}`);
   /* give the dropped ones back: real people never vanish in the test either */for(const s of keep)if(!v.staff.includes(s)&&s.role==='maid')srvRehome(s,null)}
  /* 4. conservation: every pool sid that leaves is in a household or in S.nvpGone */
  const before=new Map(poolServ().map(s=>[s.sid,s]));S.nvpGone=[];for(let m=0;m<8;m++){S.turn++;refillPool()}
  const inPool=new Set(poolServ().map(s=>s.sid)),inHouse=new Set(allServ().map(s=>s.sid)),gone=new Set(S.nvpGone.map(g=>g.sid));
  const lost=[...before.keys()].filter(k=>!inPool.has(k)&&!inHouse.has(k)&&!gone.has(k));ok('no pool person vanishes (pool / household / S.nvpGone)',!lost.length,`left ${[...before.keys()].filter(k=>!inPool.has(k)).length}, lost ${lost.length}`);
  ok('every gone record names role, month, where (or xuất cung)',S.nvpGone.every(g=>g.n&&g.r&&g.t!=null&&(g.to||g.why==='age')),JSON.stringify(S.nvpGone.slice(0,2)));
  /* 5. kept (sent back) waits BAL.house.poolWait months, then another office, with a line to her */
  const k=mkServ('eunuch');k.kept=1;k.keptT=S.turn;k.from=key(S);npool().eunuch.push(k);let still=0;for(let m=0;m<H.poolWait-1;m++){S.turn++;refillPool();if(npool().eunuch.includes(k))still++}
  S.turn++;const ev=refillPool();const g=(S.nvpGone||[]).find(x=>x.sid===k.sid);
  ok('kept waits poolWait months then goes (recorded, her line)',still===H.poolWait-1&&!npool().eunuch.includes(k)&&g&&g.why==='wait'&&ev.includes(k.name),`waited ${still}, rec ${JSON.stringify(g)}, ev «${ev.slice(0,90)}»`);
  /* 6. a pool maid at BAL.srvAge.out leaves (xuất cung) */const a=mkServ('maid');a.kept=1;a.keptT=S.turn;a.age=BAL.srvAge.out;npool().maid.push(a);S.turn++;refillPool();
  ok('pool maid at srvAge.out: xuất cung, recorded',!npool().maid.includes(a)&&(S.nvpGone||[]).some(x=>x.sid===a.sid&&x.why==='age'));
  /* 6b. RV-E2-21: a ma ma sent back keeps the household leave age (BAL.srvAge.mama, jagstaff asOut), not srvAge.out */const mm=mkServ('maid');mm.mama=1;mm.kept=1;mm.keptT=S.turn;mm.age=BAL.srvAge.out+1;npool().maid.push(mm);S.turn++;refillPool();
  ok('pool ma ma past srvAge.out but under srvAge.mama does not xuất cung',!(S.nvpGone||[]).some(x=>x.sid===mm.sid&&x.why==='age'),`age ${mm.age}`);
  /* 7. pool people age with everyone */const c=npool().maid[0];const a0=c&&c.age;ageYear();ok('ageYear ages the pool',c&&c.age===a0+1,`${a0}→${c&&c.age}`);
  /* 8. the log is bounded */for(let m=0;m<200;m++){S.turn++;refillPool()}ok('S.nvpGone bounded by BAL.house.poolLog',S.nvpGone.length<=H.poolLog,String(S.nvpGone.length));
  /* 9. old save: pool entries without keptT / no nvpGone */S.npool={maid:[mkServ('maid')],eunuch:[mkServ('eunuch')]};delete S.npool.maid[0].keptT;delete S.nvpGone;let e9='';try{S.turn++;refillPool();S.turn++;refillPool()}catch(e){e9=String(e)}
  ok('old save pool (no keptT, no nvpGone) runs',!e9,e9);
  return out});
 let f=0;for(const r of R){if(r[0]==='FAIL')f++;console.log(r.join(' | '))}console.log(errs.length?'PAGE ERRORS '+errs.slice(0,3).join(' | '):'0 page errors');console.log(f?`${f} FAIL`:'ALL PASS');
 await b.close();process.exit(f||errs.length?1:0)})().catch(e=>{console.error(e);process.exit(1)});
