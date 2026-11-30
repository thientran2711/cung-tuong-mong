/* mg-tap-a — node dev/test/mg-tap-a.js [dev/index.html] [WxH]
   owner OD 30/11 ~02:15Z (Cắm hoa row, rules 1–2, whole family via MAIN 210; RV-217 r3): every drag board also plays by plain TAPS and says what to do
   in ONE line = the kit guiding line kg82Guide (no second part; the words come from kgStepT / the board's own line).
   A (doi ve kim le tc thq hoadien): a real touch tap on the thing + a tap on its place moves the game on; while a thing is in hand the line says the
     «put» step; ve / kim say «Đúng …» after a right move (same rule as the score); the kit hand shows the first move — NOT on hoadien (one-move
     board, law 5); a thing held when the board closes is dropped (KG82.inHand cleared, the next board starts clean).
   B (tho kinh may thu_tam dauho): gesture kept; the line (canvas boards; thu_tam is a DOM board: hand only) + the kit hand «kéo» show the first move. Lines ≤ 34 letters. No page errors, no scroll. */
const {chromium}=require('playwright');const path=require('path');
const URL0=process.argv[2]||'dev/index.html';const URL=/^(https?|file):/.test(URL0)?URL0:'file://'+path.resolve(URL0);const [VW,VH]=(process.argv[3]||'755x1000').split('x').map(Number);
const res=[];const ok=(c,m,x)=>{res.push(!!c);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x):''))};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:VW,height:VH},hasTouch:true});await require('./lib/veil').guard(p);const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{setInterval(()=>{document.querySelectorAll('#klife,#kload,.kmov').forEach(e=>e.remove())},60)});
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.__ctmBuilt&&typeof start==='function',null,{timeout:90000,polling:200});
 await p.evaluate(()=>{localStorage.clear();SLOT=3;document.getElementById('title').hidden=true;try{window.kitReward=function(){}}catch(e){}window.__nlInner=1;start();window.__nlInner=0;Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true});await p.waitForTimeout(1500);
 const open=async k=>{await p.evaluate(k=>{try{kg82Close()}catch(x){}playArt({art:k,title:'Thử'})},k);await p.waitForTimeout(1200);await p.evaluate(()=>document.getElementById('kg82go').click());await p.waitForTimeout(2600);
  /* the board settles first (kim folds its paper in, trays slide): the oracle's move must hold still for 400 ms */
  for(let i=0;i<20;i++){const a=await p.evaluate(()=>JSON.stringify(KG82.peek&&KG82.peek()));await p.waitForTimeout(400);const b=await p.evaluate(()=>JSON.stringify(KG82.peek&&KG82.peek()));if(a===b&&a!=='null')break}};
 const st=k=>p.evaluate(k=>{const h=document.querySelector('.kgt-hand.on');const d=kg82El();const sc=[...d.querySelectorAll('*')].some(e=>e.scrollHeight>e.clientHeight+2&&getComputedStyle(e).overflowY!=='visible'&&e.clientHeight>100);const q=kgStepT(k);return{line:q&&q.t,tone:q&&q.tone,hand:!!h,em:h&&h.querySelector('em').textContent,scroll:sc,inHand:!!KG82.inHand,dom:!!document.querySelector('.kgstep')}},k);
 for(const k of ['doi','ve','kim','le','tc','thq','hoadien']){await open(k);const s0=await st(k);const pk=await p.evaluate(()=>KG82.peek&&KG82.peek());
  ok(!s0.dom&&!s0.scroll&&(k==='hoadien'?!s0.hand:s0.hand),`A ${k}: ${k==='hoadien'?'no hand (one-move board)':'first-move hand'}, no extra DOM line, no scroll`,s0);
  if(k!=='doi'&&k!=='hoadien')ok(s0.line&&s0.line.length<=34,`A ${k}: one short kit line «${s0.line}»`);
  const A=pk.drag[0],B=pk.drag[pk.drag.length-1];await p.touchscreen.tap(A[0],A[1]);await p.waitForTimeout(300);const s1=await st(k);
  if(!['doi','hoadien'].includes(k))ok(s1.inHand&&s1.line!==s0.line,`A ${k}: a tap takes the thing in hand → the «put» line «${s1.line}»`);
  await p.touchscreen.tap(B[0],B[1]);await p.waitForTimeout(350);const s2=await st(k);const pk2=await p.evaluate(()=>KG82.peek&&KG82.peek());
  ok(JSON.stringify(pk2)!==JSON.stringify(pk)&&!s2.inHand,`A ${k}: tap-tap moves the game on`);
  if(k==='ve'||k==='kim')ok(s2.tone==='go'&&/^Đúng/.test(s2.line),`A ${k}: a right move says «Đúng …» in the line`,s2.line);}
 /* stale hand: take a thing on le, close the board, open doi */
 await open('le');{const pk=await p.evaluate(()=>KG82.peek());await p.touchscreen.tap(pk.drag[0][0],pk.drag[0][1]);await p.waitForTimeout(250);const a=await st('le');await p.evaluate(()=>kg82Close());await open('doi');const b2=await st('le');
  ok(a.inHand&&!b2.inHand,'a thing held when the board closes is dropped; the next board starts with nothing in hand')}
 for(const k of ['tho','kinh','may','thu_tam','dauho']){await open(k);await p.waitForTimeout(300);const s0=await st(k);const cv=await p.evaluate(()=>!!kg82Box().querySelector('canvas'));ok((cv?s0.line&&s0.line.length<=34:!s0.line)&&s0.hand&&s0.em==='kéo'&&!s0.scroll,`B ${k}: line + hand «kéo» on the first move, no scroll`,{line:s0.line,em:s0.em})}
 ok(!errs.length,'no page errors',errs);await b.close();console.log(res.every(Boolean)?'ALL OK':'FAILED');process.exit(res.every(Boolean)?0:1)})();
