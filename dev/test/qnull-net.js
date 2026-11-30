/* qnull-net.js (d-ps-heir, flight play-stopper 28/11): a null / non-object card in the notice queue Q must never wedge the game.
   Bug (LIVE fc921460, Fold kids-grow run): the jdc festival dress gate (removed by review/event-cull) borrow failed → Q.unshift(dcGateK(k)) with dcGateK = null → j3 showModal threw
   on m.cls (every later draw: jrf «RF modal», jdayq «dayq mine / wake»), j68 evGate on m.__seen → no dialog, «Chờ tin» greyed for ever.
   Family scan of the call sites: dev/test/qnull-scan.py. Net: jnolock kitQClean (outer showModal + evGate).
   Each case on a fresh page (a held draw — jrf result card, jdayq own screen — is a person's wait, not this bug):
   1 null ahead of a real card → no throw, the real card is next · 2 only a null → the queue empties, no throw · 3 undefined + a string ahead of a
   real card · 4 the dry evGate (jspread at a buổi change) with a null does not throw · 5 save→load with a null in Q, then a draw.
   usage: node dev/test/qnull-net.js <url>   (exit 0 = all pass; LIVE fc921460: cases 1–4 FAIL) */
const {chromium}=require('playwright');const URL=process.argv[2]||'http://127.0.0.1:8765/index.html';
const CASES={
 1:`Q.push(null,{t:"Thẻ thật",h:"<p>x</p>",must:1,kind:"news"});showModal();render();return Q.length===1&&Q[0].t==="Thẻ thật"`,
 2:`Q.push(null);showModal();render();return Q.length===0`,
 3:`Q.push(undefined,"x",{t:"Thẻ hai",h:"<p>y</p>",must:1,kind:"news"});showModal();render();return Q.length===1&&Q[0].t==="Thẻ hai"`,
 4:`Q.push(null,{t:"Thẻ ba",h:"<p>z</p>",must:1,kind:"news"});evGate(1);return true`,
 5:`Q.push(null,{t:"Thẻ bốn",h:"<p>w</p>",must:1,kind:"news"});const s=JSON.parse(JSON.stringify(ser()));deser(s);showModal();render();return Q.every(m=>m&&typeof m==="object")`};
(async()=>{const b=await chromium.launch();let fails=0;
 for(const vp of [{width:755,height:1000},{width:1180,height:820}])for(const k of Object.keys(CASES)){
  const ctx=await b.newContext({viewport:vp,serviceWorkers:'block'});const p=await ctx.newPage();const errs=[];
  p.on('pageerror',e=>errs.push(e.message.slice(0,140)));p.on('console',m=>{if(m.type()==='error'&&/cls|__seen/.test(m.text()))errs.push('console: '+m.text().split('\n')[0].slice(0,140))});
  await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof deser==='function',null,{timeout:180000});await p.waitForTimeout(1500);
  const r=await p.evaluate(src=>{for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}try{localStorage.clear()}catch(e){}SLOT=3;window.__nlInner=1;document.getElementById('title').hidden=true;
   for(let i=0;i<60;i++){start();if(!isSrv())break}Q.length=0;$('modal').hidden=true;
   try{return {ok:!!(new Function(src))(),q:Q.map(m=>m===null?'null':typeof m==='object'?m.t:String(m))}}catch(e){return {ok:false,e:String(e).slice(0,140)}}},CASES[k]);
  const ok=r.ok&&!errs.length;if(!ok)fails++;console.log((ok?'ok  ':'FAIL')+` case ${k} ${vp.width}x${vp.height} `+JSON.stringify(r)+(errs.length?' errs '+JSON.stringify(errs.slice(0,2)):''));await ctx.close()}
 await b.close();console.log('fails: '+fails);process.exit(fails?1:0)})();
