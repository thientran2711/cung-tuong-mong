/* loan-rule (event-cull, owner 30/11 ~02:55Z «bỏ cái phần thi mà liên quan tới mấy cái màu quần áo đó»): the colour / season DRESS CODE is GONE,
   THE ONE LOAN RULE (jdc.js, law 6c) stays. Was dresscode-loans.js (r4 E30b loan book), now without festival gates.
   Checks: (1) no dress-code function / BAL.dc / card left — a full year of real endTurns queues no «Y phục dự», «Áo trái mùa», «Sang mùa mới», «xin mượn trâm»
   card; (2) a piece lent to an NPC (dcBorrow, the road jevb «Cho mượn» uses) really moves, cannot be sold, shows «Mượn của …», and comes home EXACTLY
   once on every path (nothing / moved to a third chest / confiscated into the ledger box / vanished) after real endTurns, book empty; (3) an old save
   whose queue holds a «dcGate» card loads with no error and the card is dropped.
   usage: node dev/test/loan-rule.test.js [dev/index.html]   → exit 1 on FAIL or page error */
const path=require('path');const {chromium}=require('./lib/dlgs-off').pw('off');/* checks cards / screens: side-line dialogue scenes off (lib/dlgs-off.js) */
const HTML=process.argv[2]||'dev/index.html';let fail=0;const ck=(n,c,x)=>{console.log((c?'ok  ':'FAIL')+' '+n+(x!==undefined?' · '+JSON.stringify(x):''));if(!c)fail++};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:755,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.on('console',m=>{if(m.type()==='error'&&/^dc|dcReturn|dcLedger|dcTurn/.test(m.text()))errs.push('console: '+m.text().slice(0,200))});
 await p.route(u=>/^https?:/.test(u.href),r=>r.abort());await p.goto('file://'+path.resolve(HTML),{waitUntil:'domcontentloaded'});
 await p.waitForFunction(()=>typeof start==='function'&&typeof deser==='function',null,{timeout:120000});await p.waitForTimeout(1200);
 await p.evaluate(async()=>{let sd=20261120;Math.random=()=>{sd=(sd*16807)%2147483647;return (sd-1)/2147483646};try{localStorage.clear()}catch(e){}document.getElementById('title').hidden=true;
  for(let i=0;i<12;i++){window.S0=typeof S!=='undefined'?S:null;try{store.set(NL_KEY,null)}catch(e){}start();for(let j=0;j<300&&!(typeof S!=='undefined'&&S&&S!==window.S0&&S.origin);j++)await new Promise(r=>setTimeout(r,100));if(S.origin.k!=='cnv'&&!isSrv()&&!S.out)break}
  document.querySelectorAll('.kroul,#kload').forEach(e=>e.remove());Q.length=0;used=0;S.suc=90;try{closeModal()}catch(e){}});

 /* time moves by the robot bot (dev/measure inpage6 + inbal, as evbudget / eventcull runs): a bare endTurn() no longer ends the tuần (the night must be played) */
 await p.evaluate(`window.__servPolicy='';window.__aff=0;window.__balO=null;window.__fairO=null;window.__q72O=null;window.__xO=null;window.__q72off=1`);
 for(const f of ['inpage6.js','inbal.js'])await p.evaluate(require('fs').readFileSync(path.join(__dirname,'..','measure',f),'utf8'));
 await p.evaluate(()=>{window.__adv=(n)=>{const t=dcWk()+n;for(let i=0;i<1500&&dcWk()<t&&!S.dead;i++)window.__bot.step('sens',20);return dcWk()>=t}});
 /* (1) the dress code is gone */
 const gone=await p.evaluate(async()=>{const names=['dcStat','dcGateItem','dcWeek','dcRobe','dcShows','dcOffSeason','dcFestNow','dcCutPhan','dcRefused','dcItemRows','dcNpcFest','dcLenders','dcOwnFit','dcEnter'];
  const left=names.filter(n=>typeof window[n]==='function'||(()=>{try{return typeof eval(n)==='function'}catch(e){return false}})());
  const seen=[];const sm0=showModal;showModal=function(){try{for(const m of Q)if(m&&m.t)seen.push(String(m.t))}catch(e){}return sm0.apply(this,arguments)};
  const cm0=chooseM;chooseM=function(){try{const m=Q[0];if(m&&m.t)seen.push(String(m.t))}catch(e){}return cm0.apply(this,arguments)};for(let i=0;i<12&&!S.dead;i++){try{if(!window.__adv(1))break}catch(x){seen.push('ERR '+x);break}}showModal=sm0;chooseM=cm0;
  const bad=seen.filter(t=>/^Y phục dự|Áo trái mùa|Sang mùa mới|xin mượn trâm|^ERR/.test(t));
  return{left,bal:typeof BAL.dc,loan:JSON.stringify(BAL.loan),bad:[...new Set(bad)].slice(0,5),n:seen.length,dead:!!S.dead}});
 ck('no dress-code function left',!gone.left.length,gone.left);ck('BAL.dc gone, BAL.loan is the one loan table',gone.bal==='undefined'&&/use/.test(gone.loan),[gone.bal,gone.loan]);
 ck(`12 tuần of real play (robot): no dress-code card (${gone.n} cards seen)`,!gone.bad.length,gone.bad);
 /* (2) THE LOAN BOOK — a lent piece comes home on every path, exactly once */
 const lb=await p.evaluate(()=>{const out=[];const R=()=>rivals.filter(v=>v&&v.alive&&!v.out&&!v.confined&&!v.coop);let n=0;
  const k=Object.keys(WD_ITEMS).find(k=>WD_ITEMS[k].sl==='tram'&&!WD_ITEMS[k].nt);
  for(const how of ['none','move','box','gone'])for(let rep=0;rep<1;rep++){n++;S.out=0;S.confined=0;S.dead=false;Q.length=0;
   const v=R()[rep%Math.max(1,R().length)];if(!v){out.push({how,skip:1});continue}const tg='lb'+n;const e0={k,from:'emp',tg};S.inv.push(e0);
   const ok0=dcBorrow(v,S,e0,{why:'ev',aff:false});
   const where=()=>{const L=[];for(const p of [S].concat(rivals.filter(x=>!x.coop))){const w=wdOf(p);if(w.tram&&w.tram.tg===tg)L.push((p===S?'me':p.id)+':w');for(const e of p.inv||[])if(e&&e.tg===tg)L.push((p===S?'me':p.id)+':i')}
    for(const x of (S.il&&S.il.box)||[])if(x&&x.e&&(x.e.tg===tg))L.push('box');for(const c of S.lost||[])if(c&&c.e&&c.e.tg===tg&&c.st!=='done')L.push('lost:'+c.st+':'+c.own);return L};
   const lent=where().join();const w=wdOf(v);const held=w.tram&&w.tram.tg===tg?w.tram:(v.inv||[]).find(e=>e&&e.tg===tg);
   const ix=(v.inv||[]).indexOf(held);const sell=typeof wdSell==='function'&&ix>=0?wdSell(v,ix):'';
   let row='';try{row=(typeof dcLoanRow==='function'&&held?dcLoanRow(held)||[]:[]).join(' ')}catch(x){}
   const take=()=>{if(w.tram===held)w.tram=null;else{const i=v.inv.indexOf(held);if(i>=0)v.inv.splice(i,1)}};
   if(held&&how==='move'){const u=R().find(x=>x!==v);take();dcInv(u).push(held)}
   if(held&&how==='box'){take();ilS().box.push({e:held,at:'nvp',why:'test',own:v.id,w:0})}
   if(held&&how==='gone'){take()}
   let adv=false;try{adv=window.__adv(2)}catch(x){out.push({how,err:String(x)})}
   if(S.dead||!adv){out.push({how,skip:1,dead:!!S.dead});if(S.dead)break;continue}const L=where();
   out.push({how,ok0,lent,row,sell:String(sell||'').slice(0,40),after:L.join(),ok:ok0&&/^\d+:/.test(lent)&&/Mượn/.test(row)&&(()=>{const phys=L.filter(x=>!/^lost:/.test(x)),cs=L.filter(x=>/^lost:/.test(x));
    if(cs.length)return cs.length===1&&/:me$/.test(cs[0])&&(phys.length===0?/^lost:lost/.test(cs[0]):phys.length===1);return phys.length===1&&/^me:/.test(phys[0])})()&&!((S.dcLent||[]).some(r=>r.e&&r.e.tg===tg))})}
  return out});
 {const bad=lb.filter(x=>!x.skip&&!x.ok);ck(`loan book: lent piece moves, shows «Mượn của …», home exactly once on every path (${lb.filter(x=>x.ok).length}/${lb.filter(x=>!x.skip).length})`,!bad.length&&lb.filter(x=>x.ok).length>=3,bad.slice(0,4))}
 /* (3) old save with a queued «dcGate» card */
 const os=await p.evaluate(()=>{try{const d=ser();d.Q=[{t:'Y phục dự Tết Nguyên đán',rk:'dcGate',ra:['newyear'],opts:[{n:'x'}]}].concat(d.Q||[]);d.S=Object.assign({},d.S,{dcF:{key:'1-newyear',ch:null},dcNk:'x',dcSw:3});
  quiet=true;deser(JSON.parse(JSON.stringify(d)));quiet=false;try{showModal()}catch(e){return{err:String(e)}}return{q:Q.map(m=>m&&m.t).filter(t=>/Y phục dự/.test(t||'')).length}}catch(e){return{err:String(e)}}});
 ck('old save with a «dcGate» card loads, card dropped',!os.err&&os.q===0,os);
 ck('no page errors',!errs.length,errs.slice(0,4));
 console.log(fail?`loan-rule: ${fail} FAIL`:'loan-rule: ALL PASS');await b.close();process.exit(fail?1:0)})().catch(e=>{console.error(e);process.exit(2)});
