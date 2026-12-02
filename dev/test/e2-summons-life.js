/* E2-SUMMONS-2 robot maid lives (RV-E2-60 items 1 + 3): usage node dev/test/e2-summons-life.js [dev/index.html] [seeds=1,2,3] [weeks=6]   exit 1 on FAIL
   A fresh cung nữ life per seed (Math.random seeded before the game loads), Sang buổi loop (nextBuoi) for N tuần. Every card in Q is answered by its
   first open option, EXCEPT her once-cards (S.ordQ answer cards, jsummon smShow): every 2nd one is closed with the kit ✕ «Để sau» so the deadline
   road runs too. Every order that leaves S.ordQ must leave by ONE named road: answered by her tap · «Quá hạn không đáp …: coi như Từ chối — cost»
   · «… không còn nữa: <why>» · re-queued («Chưa đi được»). SILENT = left with none of these → must be 0 (seed 3 incl.: 5/5 «Việc chủ sai» on 219d236b).
   Also: no forced (mustChoose) answer card; each order's card shown at most once; once-cards per tuần / per buổi counted. */
const {chromium}=require('./lib/dlgs-off').pw('off');const path=require('path');const U0=process.argv[2]||'dev/index.html';const URL=/^(https?|file):/.test(U0)?U0:'file://'+path.resolve(U0);
const SEEDS=(process.argv[3]||'1,2,3').split(',').map(Number),WEEKS=+(process.argv[4]||6);
const res=[];const ok=(c,m,x)=>{res.push(!!c);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x).slice(0,900):''))};
(async()=>{const b=await chromium.launch();const T=[];
 for(const seed of SEEDS){const p=await b.newPage({viewport:{width:755,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.route(/\.(webp|png|jpg|mp3|ogg|mp4|webm)$/,r=>r.abort());
  await p.addInitScript(sd=>{let s=sd>>>0||1;Math.random=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};addEventListener('DOMContentLoaded',()=>{try{BAL.stp.on=0;BAL.evc.on=0}catch(e){}})},seed*7919);
  await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==="function"&&typeof BAL==="object",null,{timeout:90000});
  const r=await p.evaluate(W=>{const o={seed:0,srv:false,drops:0,ans:0,late:0,gone:0,requeue:0,silent:[],forced:0,shownTwice:0,cardsWk:{},cardsBuoi:{},later:0,lines:[],errs:[]};try{
   localStorage.clear();document.getElementById('title').hidden=true;for(let k=0;k<60;k++){window.__nlInner=1;start();window.__nlInner=0;if(isSrv())break}o.srv=isSrv();if(!o.srv)return o;Q.length=0;S.mg=0;window.__bot=1;
   const why={};/* id → the road it left by */const shown={};
   const d0=ptOrdDrop;ptOrdDrop=function(x){const had=x&&Array.isArray(S.ordQ)&&S.ordQ.some(z=>z===x||z.id===x.id);const r=d0.apply(this,arguments);if(had){o.drops++;const id=x.id;Promise.resolve().then(()=>{})/* road checked at the end of the step */;(window.__dropped=window.__dropped||[]).push({id,n0:S.logSeq||0,tap:window.__tapOrd!=null&&window.__tapOrd===id})}return r};
   const logs=n=>(S.logs||[]).slice(0,Math.max(0,(S.logSeq||0)-n)).map(l=>String(l&&l.h||l).replace(/<[^>]*>/g,""));
   const wk0=wk();let step=0,n=0;
   while(wk()-wk0<W&&step++<W*30&&!S.dead){const n0=S.logSeq||0;window.__dropped=[];
    /* answer what is up */let g=0;while(Q.length&&g++<12){const m=Q[0];if(m.smOrd){if(shown[m.smOrd])o.shownTwice++;shown[m.smOrd]=1;const k=`${wk()}`,kb=`${wk()}:${bid()}`;o.cardsWk[k]=(o.cardsWk[k]||0)+1;o.cardsBuoi[kb]=(o.cardsBuoi[kb]||0)+1}
     if(m.mustChoose&&m.smOrd)o.forced++;try{ev3Fold(m)}catch(e){}
     const ci=kitCancelIx(m);if(m.smOrd&&ci>=0&&(++n)%2===0){o.later++;window.__tapOrd=null;chooseM(ci);continue}
     const i=(m.opts||[]).findIndex((c,j)=>c&&j!==ci&&!c.off&&!(c.fx&&c.fx.bac&&S.bac+c.fx.bac<0)&&!optWeak(c));window.__tapOrd=i>=0?(m.smOrd||null):null;if(i>=0)chooseM(i);else if(ci>=0)chooseM(ci);else{Q.shift()}window.__tapOrd=null}
    try{nextBuoi()}catch(e){o.errs.push(String(e).slice(0,120))}
    /* every drop of this step must have its road */
    const L=logs(n0);for(const d of window.__dropped){const back=(S.ordQ||[]).some(z=>z.id===d.id);if(back){o.requeue++;continue}if(d.tap){o.ans++;continue}}
    const lateN=L.filter(l=>/Quá hạn không đáp .+: coi như Từ chối — /.test(l)).length,goneN=L.filter(l=>/không còn nữa: .+Không tính là từ chối/.test(l)).length;o.late+=lateN;o.gone+=goneN;
    const quiet=window.__dropped.filter(d=>!d.tap&&!(S.ordQ||[]).some(z=>z.id===d.id)).length;if(quiet>lateN+goneN)o.silent.push({wk:wk(),b:bid(),quiet,lateN,goneN,L:L.filter(l=>/lệnh|lời|việc|sai/i.test(l)).slice(0,4)});
    L.filter(l=>/Quá hạn không đáp|không còn nữa:/.test(l)).forEach(l=>{if(o.lines.length<6)o.lines.push(l)})}
   o.sm=Object.assign({},SM.stat);o.weeks=wk()-wk0}catch(e){o.err=String(e.stack).slice(0,400)}return o},WEEKS);
  r.seed=seed;r.pageErrs=errs.slice(0,3);T.push(r);await p.close()}
 for(const r of T){const mw=Math.max(0,...Object.values(r.cardsWk||{})),mb=Math.max(0,...Object.values(r.cardsBuoi||{}));
  console.log(`seed ${r.seed}: weeks ${r.weeks} · shown ${r.sm&&r.sm.shown} · ✕ later ${r.later} · answered ${r.ans} · late (Từ chối + line) ${r.late} · gone (line) ${r.gone} · requeue ${r.requeue} · moved ${r.sm&&r.sm.moved} · SILENT ${r.silent.length} · forced ${r.forced} · twice ${r.shownTwice} · max/tuần ${mw} · max/buổi ${mb}`);
  if(r.lines.length)console.log('   lines: '+r.lines.join(' || ').slice(0,700));
  ok(r.srv&&!r.err&&r.weeks>=WEEKS-1,`seed ${r.seed}: a maid life ran ${r.weeks} tuần`,{err:r.err,errs:r.errs});
  ok(!r.silent.length,`seed ${r.seed}: no order vanished silently`,r.silent.slice(0,3));
  ok(!r.forced&&!r.shownTwice,`seed ${r.seed}: no forced answer card, each order's card shown once at most`,{forced:r.forced,twice:r.shownTwice});
  ok(!r.pageErrs.length,`seed ${r.seed}: no page errors`,r.pageErrs)}
 await b.close();const f=res.filter(x=>!x).length;console.log(f?`FAIL ${f}`:'ALL PASS');process.exit(f?1:0)})();
