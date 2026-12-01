/* b-chain CA-B3 (MAIN 217, chain-audit 30/11 §11): KIT §107 kitSangNay «Sáng nay» — ONE morning card. Real day turn in the page (UI mode, not a bot).
   S1 after «Sang ngày mới» (tối, last tuần of a month): the FIRST card is «Sáng nay» (kind news); the Tuần lục book did NOT open by itself (#dawn off)
   S2 the news cards of the turn are folded inside it (.ksn-fold rows), none waits as its own card; no 1-option «không đổi gì» filler waits as a card
   S3 the reward boxes of the turn are held into it (no km-reward scene queued); its strip shows kitItem tiles
   S4 the book on demand: the card row «Mở sổ» and the stage rail «Tuần lục» are there; kbkWeekOpen() opens the book (#dawn .kbk)
   S5 a hosted choice: when the day has a plain choice card, its options are the card's options and a pick plays THAT card (its title in the log)
   S6 OFF switch (BAL.sangNay.on=false): the old morning (the book opens by itself) — exactly as LIVE
   usage: node dev/test/b-chain-ca3.js [url]   Exit 1 on any FAIL. */
const {chromium}=require('playwright');const path=require('path');const sleep=t=>new Promise(r=>setTimeout(r,t));
const URL=process.argv[2]||'file://'+path.resolve(__dirname,'../../index.html');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block',reducedMotion:'reduce'});const p=await ctx.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.setDefaultTimeout(0);
 await p.route(/\.(mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
 await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof nfOn==='function',null,{timeout:0});await sleep(2500);
 const turn=async(on)=>{await p.evaluate(on=>{for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}try{localStorage.clear()}catch(e){}SLOT=3;window.__nlInner=1;
   for(let i=0;i<60;i++){start();if(!isSrv()&&!(typeof isKc==="function"&&isKc())&&!(window.cycOn&&cycOn(S)))break}window.__nlInner=0;quiet=false;window.__bot=0;Q.length=0;S.rank=3;palFix();Q.length=0;S.palCer=0;document.getElementById('title').hidden=true;
   if(BAL.sangNay)BAL.sangNay.on=on;window.__j95sEntOff=1},on);await sleep(2500);
  /* settle the new life's own opening scenes (gift box, edicts) before the test turn */
  for(let k=0;k<6;k++){await p.evaluate(()=>{Q.length=0;try{while(KMQ.length)KMQ.shift()}catch(e){}try{kmBusy=false}catch(e){}document.querySelectorAll('.kmov').forEach(e=>e.remove());const M=document.getElementById('modal');if(M)M.hidden=true;const d=document.getElementById('dawn');if(d){d.hidden=true;d.classList.remove('on')}});await sleep(700)}
  await p.evaluate(()=>{
   /* the night passes alone (no tablet, no attack card): the lonely-night morning every run */
   S.tuan=2;S.buoi=B4L;used=4;S.cyb=Object.assign(S.cyb||{},{lie:wk(),rk:wk(),rv:"lui"});S.tonight=null;try{nfOn=()=>false}catch(e){}window.__d0=wk();render();
   try{nextBuoi()}catch(e){window.__terr=e.message}});await sleep(1500);
  /* the night passes: tap its scenes away like a player (a scene button / the scene; a night choice = «Thôi» / «Cáo bệnh»), until the day turns */
  for(let k=0;k<40;k++){const st=await p.evaluate(()=>{if(wk()!==window.__d0)return 'turned';const dw=document.getElementById('dawn');if(dw&&!dw.hidden&&dw.classList.contains('on')){const bt=[...dw.querySelectorAll('button')].find(x=>x.offsetParent);if(bt)bt.click();else dw.click();return 'dawn'}const km=[...document.querySelectorAll('.kmov:not(.km-out)')].find(e=>e.getBoundingClientRect().width>4);
    if(km){const bt=[...km.querySelectorAll('button')].find(x=>x.offsetParent);if(bt)bt.click();else km.click();return 'km'}
    const m=Q[0];if(m&&!document.getElementById('modal').hidden&&m.opts&&m.opts.length){let i=m.opts.findIndex(o=>/Thôi|Cáo bệnh/.test(o.n||""));if(i<0)i=m.opts.findIndex(o=>!o.off);try{chooseM(i<0?0:i)}catch(e){Q.shift()}return 'opt'}
    if(m&&!document.getElementById('modal').hidden){try{closeModal()}catch(e){Q.shift()}return 'close'}
    const ov=document.getElementById('ov');if(ov&&!ov.hidden){const x=[...ov.querySelectorAll('button')].find(b=>b.offsetParent);if(x)x.click();return 'ov'}
    if(!Q.length&&!document.querySelector('.kmov:not(.km-out)')&&(window.__rep=(window.__rep||0)+1)%3===0){used=4;S.buoi=B4L;try{nextBuoi()}catch(e){}return 'repress'}/* a press that did not turn the day (a khắc given back): press again, as she would */
    return 'wait'});if(st==='turned')break;await sleep(900)}
  await sleep(2000);
  return p.evaluate(()=>{const o={};o.dbg=[wk(),window.__d0,S.buoi,used,typeof dqOldPending==='function'&&dqOldPending(),typeof kmBusy!=='undefined'&&kmBusy,Q.length,S.mg,document.querySelectorAll('.kmov:not(.km-out)').length].join(',');o.turned=wk()!==window.__d0;o.err=window.__terr||"";const m=Q[0];o.first=m&&m.t;o.kind=m&&m.kind;o.sn=!!(m&&m.__sn);
   const d=document.getElementById('dawn');o.dawnOn=!!(d&&!d.hidden&&d.classList.contains('on')&&d.querySelector('.kbk,.kne'));o.itemsN=window.SN?SN.rew.reduce((a,s)=>a+((s.items||[]).length),0):0;
   o.newsLeft=Q.filter(x=>x&&!x.__sn&&(typeof dqIsNews==="function"?dqIsNews(x):x.kind==="news")).length;
   o.fillLeft=Q.filter(x=>x&&Array.isArray(x.opts)&&x.opts.length===1&&/không đổi gì/.test(String(x.opts[0].hint||""))).length;
   o.Q=Q.map(x=>x&&x.t);o.snStat=window.SN&&SN.last;o.kmq=typeof KMQ!=="undefined"?KMQ.length:-1;o.host=!!(m&&m.__snC);o.hostT=m&&m.__snC&&m.__snC.t;o.opts=m&&m.opts?m.opts.map(x=>x.n):[];
   o.week=!!(window.__kbkWeek&&window.__kbkWeek.wk===wk());
   try{const r=(window.kitStageRail&&kitStageRail.list?kitStageRail.list():[]);o.rail=r.some?r.some(x=>x.id==="tuanluc"):null}catch(e){o.rail=null}
   return o})};
 const Q0sn=B=>(B.Q||[]).includes('Sáng nay');const res=[];const ok=(c,m)=>res.push((c?'ok   ':'FAIL ')+m);
 const A=await turn(true);console.log('ON',JSON.stringify(A).slice(0,700));
 ok(A.turned&&!A.err,`the day turned (${A.err||'no error'})`);
 ok(A.sn&&A.first==="Sáng nay"&&A.kind==="news",`S1 first card «Sáng nay» (news): ${A.first}`);
 ok(!A.dawnOn,'S1 the Tuần lục book did not open by itself');
 ok(A.newsLeft===0,`S2 no news card waits on its own: ${A.newsLeft} (folded ${A.snStat&&A.snStat.news})`);
 ok(A.fillLeft===0,`S2 no «không đổi gì» filler card: ${A.fillLeft}`);
 ok(A.snStat&&A.snStat.rew>=1,`S3 reward boxes held into the card: ${A.snStat&&A.snStat.rew} (${A.snStat&&A.snStat.items})`);
 /* DOM of the card + book on demand + hosted pick */
 const D=await p.evaluate(async()=>{const o={};try{showModal()}catch(e){}await new Promise(r=>setTimeout(r,1200));const M=document.getElementById('modal');
  o.title=document.getElementById('mt').textContent;o.folds=M.querySelectorAll('.ksn-fold').length;o.tiles=M.querySelectorAll('.ksn-gifts .kitem,.ksn-gifts [class*="kit"]').length;o.book=!!M.querySelector('[data-snbook]');
  const bk=M.querySelector('[data-snbook]');if(bk){bk.click();await new Promise(r=>setTimeout(r,1500));const d=document.getElementById('dawn');o.bookOpen=!!(d&&!d.hidden&&d.querySelector('.kbk'));
   try{const x=d&&d.querySelector('.kbk-x');if(x)x.click()}catch(e){}await new Promise(r=>setTimeout(r,800))}
  const m=Q[0];if(m&&m.__sn&&m.__snC){const C=m.__snC;const i=m.opts.findIndex(x=>!x.off&&!(x.fx&&x.fx.bac&&S.bac+x.fx.bac<0));const s0=S.logSeq||0;chooseM(i<0?0:i);
   o.picked=m.opts[i<0?0:i].n;o.after=Q.map(x=>x&&x.t);o.snGone=!Q.includes(m);o.hostGone=!Q.includes(C);o.log=(S.logs||[]).map(x=>String(x).replace(/<[^>]+>/g,"")).find(x=>x.includes(o.picked))||"";o.hostT=C.t}
  return o});
 console.log('DOM',JSON.stringify(D).slice(0,600));
 ok(D.title==="Sáng nay"&&D.folds===A.snStat.news,`S2 folded news rows in the card: ${D.folds}`);
 ok(A.itemsN?D.tiles>=1:D.tiles===0,`S3 gift strip tiles: ${D.tiles} (items held ${A.itemsN})`);
 ok(D.book&&D.bookOpen,`S4 «Mở sổ» opens the week book on demand: ${D.bookOpen}`);
 ok(A.week,'S4 today\'s book is kept for the rail «Tuần lục»');
 if(A.host)ok(D.snGone&&D.hostGone&&D.log&&D.log.includes(String(D.hostT).replace(/[.:]\s*$/,"")),`S5 hosted «${D.hostT}»: pick «${D.picked}» played that card (log «${String(D.log).slice(0,90)}»)`);
 else ok(true,'S5 no plain choice card this morning (nothing hosted)');
 const B=await turn(false);console.log('OFF',JSON.stringify(B).slice(0,400));
 ok(B.turned&&!B.sn&&!Q0sn(B),`S6 off switch: no «Sáng nay» card, the old morning (dawn pictures / book on screen ${B.dawnOn}, cards ${JSON.stringify(B.Q)})`);
 ok(!errs.length,'page errors: '+errs.length+(errs.length?' '+errs.slice(0,3).join(' | '):''));
 console.log(res.join('\n'));const f=res.filter(x=>x.startsWith('FAIL')).length;console.log(f?`b-chain-ca3: ${f} FAIL`:'b-chain-ca3: PASS');await b.close();process.exit(f?1:0)})();
