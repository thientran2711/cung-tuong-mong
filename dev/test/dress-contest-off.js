/* dress-contest-off (owner 28/11 ~19:02Z «Bỏ thi mặc đồ theo màu gì đó đi, hiện tại phần thi đó chả hiểu để làm gì»; MAIN 191 → DRESS-FIX2)
   node dev/test/dress-contest-off.js [dev/index.html] — Fold 755×1000 + iPad 1180×820:
   (1) 18 endTurn steps (the jts week hook) from months 3 and 9: no «Hội phối đồ…» card ever queued, no S.ts.dress, no log line naming it;
   (2) an OLD SAVE holding the call card (rk tsDressAnn) + the contest card (rk tsDress) + a plain copy + S.ts.dress + a piece BORROWED for it
       (dcBorrow why "ts") → after the save round trip (ser → deser): no such card, no «việc đã qua» line for it, the piece is back in the lender's chest
       (the one loan return), nothing of it in hers; no page error;
   (3) the item card (kitItemDetailRows) has no «Hợp đề» row; the removed functions are gone (TS_THEME, tsDressAnnounce, tsMkScoutOpts, luxThemeTags). */
const {chromium}=require('./lib/dlgs-off').pw('tap');/* play bot: a side-line dialogue scene is tapped through like a player (lib/dlgs-off.js) */const path=require('path');
const U0=process.argv[2]||'dev/index.html';const URL=/^(https?|file):/.test(U0)?U0:'file://'+path.resolve(U0);
const res=[];const ok=(c,m,x)=>{res.push(!!c);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x):''))};
(async()=>{const b=await chromium.launch();
 for(const [W,H,tag] of [[755,1000,'fold'],[1180,820,'ipad']]){const ctx=await b.newContext({viewport:{width:W,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof endTurn==='function');await p.waitForTimeout(2500);
  await p.evaluate(()=>{localStorage.clear();SLOT=3;document.getElementById('title').hidden=true;for(let n=0;n<10;n++){localStorage.clear();try{store.set(NL_KEY,null)}catch(e){}start();if(!(typeof isSrv==="function"&&isSrv()))break}Q.length=0;document.getElementById('modal').hidden=true;try{render()}catch(e){}});
  await p.waitForTimeout(3000);
  /* (3) removed functions / item card */
  const g=await p.evaluate(()=>({TS_THEME:typeof TS_THEME,ann:typeof tsDressAnnounce,scout:typeof tsMkScoutOpts,tags:typeof luxThemeTags,kid:typeof kidThemes,
   row:(()=>{try{const e=S.inv.find(e=>e&&IT[e.k]);return e&&typeof kitItemDetailRows==="function"?/Hợp đề/.test(kitItemDetailRows({k:e.k,e})||""):null}catch(x){return 'err '+x.message}})()}));
  ok(g.TS_THEME==='undefined'&&g.ann==='undefined'&&g.scout==='undefined'&&g.tags==='undefined'&&g.kid==='undefined',`${tag}: contest code gone`,g);
  ok(g.row!==true&&typeof g.row!=='string',`${tag}: item card has no «Hợp đề» row`,g.row);
  /* (1) real weeks across both contest months */
  const r1=await p.evaluate(()=>{const seen=[],logs=[];const L0=(typeof LOG!=="undefined"&&Array.isArray(LOG))?LOG.length:0;let n=0;
   for(const m0 of [3,9]){S.month=m0;S.tuan=0;for(let i=0;i<9&&!S.dead;i++){Q.length=0;try{endTurn()}catch(e){seen.push('ERR '+e.message)}n++;for(const q of Q)if(/phối đồ/i.test(String(q.t||"")))seen.push(q.t);if(S.ts&&S.ts.dress)seen.push('S.ts.dress')}}
   let lg="";try{lg=document.getElementById('log')?document.getElementById('log').textContent:""}catch(e){}
   Q.length=0;document.getElementById('modal').hidden=true;return{n,months:S.month!==0,seen,logHit:/phối đồ/i.test(lg),dead:!!S.dead}});
  ok(r1.n>=10&&r1.months&&!r1.seen.length&&!r1.logHit,`${tag}: real weeks through months 3–4 and 9–10: no «Hội phối đồ» card / đề / log`,r1);
  /* (2) an old save holding the cards + the đề + a borrowed piece */
  const r2=await p.evaluate(()=>{const out={};S.ts=S.ts||{};S.ts.dress={th:"phu",m:S.month,y:S.year};S.ts.borrow=1;
   const v=(liveRivals(true)||[]).find(v=>!v.coop&&Array.isArray(v.inv)&&v.inv.some(e=>e&&IT[e.k]&&(typeof dcFree!=="function"||dcFree(e))));out.lender=v?v.name:null;
   let k=null;if(v&&typeof dcBorrow==="function"){const e=v.inv.find(e=>e&&IT[e.k]&&(typeof dcFree!=="function"||dcFree(e)));k=e.k;out.lent=!!dcBorrow(S,v,e,{due:(typeof dcWk==="function"?dcWk():0)+3,why:"ts",chest:1,aff:false})}
   out.hadTs=S.inv.some(e=>e&&e.bor&&e.bor.why==="ts");
   const s=JSON.parse(JSON.stringify(ser()));s.P=(s.P||[]).concat([{t:"Hội phối đồ: báo đề",rk:"tsDressAnn",ra:["phu",S.month]},{t:"Hội phối đồ · Phú quý",rk:"tsDress",ra:["phu",S.month,S.year]},{t:"Hội phối đồ: báo đề",h:"<p>Hoàng hậu truyền: trung tuần tháng sau mở hội phối đồ.</p>"}]);
   const logBefore=document.getElementById('log')?document.getElementById('log').innerHTML.length:0;
   Q.length=0;deser(s);try{render()}catch(e){}
   const lg=document.getElementById('log')?document.getElementById('log').textContent:"";
   const v2=v?(liveRivals(true)||[]).find(x=>x.name===v.name):null;
   Object.assign(out,{q:Q.map(q=>q.t).filter(t=>/phối đồ/i.test(String(t||""))),dress:!!(S.ts&&S.ts.dress),tsLoan:S.inv.some(e=>e&&e.bor&&e.bor.why==="ts"),
    back:v2&&k?v2.inv.some(e=>e&&e.k===k&&!e.bor):null,lapse:/Hội phối đồ[^»]*»: việc đã qua/.test(lg)});return out});
  ok(r2.lent&&r2.hadTs,`${tag}: old save set up (a piece borrowed for the contest from ${r2.lender})`,r2);
  ok(!r2.q.length&&!r2.dress&&!r2.lapse,`${tag}: old save → no contest card, no đề, no «việc đã qua» line`,r2);
  ok(!r2.tsLoan&&r2.back===true,`${tag}: old save → the borrowed piece went home to its lender (one loan return)`,{tsLoan:r2.tsLoan,back:r2.back});
  /* (2b) the old save PLAYS ON: the card was the shown dialog (mid-event) when saved → load, real weeks go on, dialogs open and close */
  /* (2b) the card was the SHOWN dialog when the save was written (mid-event): the save loads exactly like the same save without it
     (same queue, same clock, same chest), no error. Stepping on after the load is covered by the coregates robot slices (noise-day,
     button-crawl): this harness's fresh life stands on «Sân chờ» (the selection), on LIVE as here. */
  const r3=await p.evaluate(()=>{const base=JSON.stringify(ser());const st=()=>({q:Q.map(q=>q.t),clk:[S.year,S.month,S.tuan,S.buoi],inv:(S.inv||[]).length,err:null});
   const A=JSON.parse(base);Q.length=0;deser(A);const a=st();
   const B=JSON.parse(base);B.P=[{t:"Hội phối đồ: báo đề",rk:"tsDressAnn",ra:["thanh",S.month]},{t:"Hội phối đồ · Thanh nhã",rk:"tsDress",ra:["thanh",S.month,S.year]}].concat(B.P||[]);
   Q.length=0;let b;try{deser(B);showModal();b=st()}catch(e){b={err:e.message}}const shown=document.getElementById('modal').hidden?null:(Q[0]&&Q[0].t);Q.length=0;document.getElementById('modal').hidden=true;
   return{a,b,shown,same:JSON.stringify(a)===JSON.stringify(b)}});
  ok(r3.same&&!/phối đồ/i.test(String(r3.shown||"")),`${tag}: old save with the card on screen (mid-event) loads exactly like the save without it`,r3);
  await p.waitForTimeout(500);
  ok(!errs.length,`${tag}: no page errors`,errs.slice(0,3));
  await ctx.close()}
 await b.close();const f=res.filter(x=>!x).length;console.log(f?`FAIL ${f}/${res.length}`:`PASS ${res.length}`);process.exit(f?1:0)})();
