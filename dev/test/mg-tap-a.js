/* mg-tap-a — node dev/test/mg-tap-a.js [dev/index.html] [WxH]
   owner OD 30/11 ~02:15Z (Cắm hoa row, rules 1–2, whole family via MAIN 210): every drag board also plays by plain TAPS and says what to do.
   A (doi ve kim le tc thq hoadien): real touch tap on the thing + tap on its place moves the game on (k91Pointer tap-tap / jhd tap); the step line
     (.kgstep) names the step, switches to the «put» line while a thing is in hand, then shows «đúng …» (class ok) after a right move; the kit hand
     (.kgt-hand) shows the first move.
   B (tho kinh may thu_tam dauho): gesture kept; the step line + the kit hand (says «kéo») show the first move.
   No page errors, no scrolling panel in the game frame. */
const {chromium}=require('playwright');const path=require('path');
const URL0=process.argv[2]||'dev/index.html';const URL=/^(https?|file):/.test(URL0)?URL0:'file://'+path.resolve(URL0);const [VW,VH]=(process.argv[3]||'755x1000').split('x').map(Number);
const res=[];const ok=(c,m,x)=>{res.push(!!c);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x):''))};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:VW,height:VH},hasTouch:true});await require('./lib/veil').guard(p);const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{setInterval(()=>{document.querySelectorAll('#klife,#kload,.kmov').forEach(e=>e.remove())},60)});
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.__ctmBuilt&&typeof start==='function',null,{timeout:90000,polling:200});
 await p.evaluate(()=>{localStorage.clear();SLOT=3;document.getElementById('title').hidden=true;try{window.kitReward=function(){}}catch(e){}window.__nlInner=1;start();window.__nlInner=0;Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true});await p.waitForTimeout(1500);
 const open=async k=>{await p.evaluate(k=>{try{kg82Close()}catch(x){}playArt({art:k,title:'Thử'})},k);await p.waitForTimeout(1200);await p.evaluate(()=>document.getElementById('kg82go').click());await p.waitForTimeout(2600)};
 const st=()=>p.evaluate(()=>{const e=document.querySelector('.kgstep');const h=document.querySelector('.kgt-hand.on');const d=kg82El();const sc=[...d.querySelectorAll('*')].some(e=>e.scrollHeight>e.clientHeight+2&&getComputedStyle(e).overflowY!=='visible'&&e.clientHeight>100);return{line:e&&e.textContent,cls:e&&e.className,hand:!!h,em:h&&h.querySelector('em').textContent,scroll:sc}});
 for(const k of ['doi','ve','kim','le','tc','thq','hoadien']){await open(k);const s0=await st();const pk=await p.evaluate(()=>KG82.peek&&KG82.peek());
  ok(s0.line&&s0.hand&&!s0.scroll,`A ${k}: step line + first-move hand, no scroll`,{line:s0.line});
  const A=pk.drag[0],B=pk.drag[pk.drag.length-1];await p.touchscreen.tap(A[0],A[1]);await p.waitForTimeout(300);const s1=await st();
  if(k!=='hoadien')ok(s1.line!==s0.line,`A ${k}: a tap takes the thing in hand → the «put» line`,{line:s1.line});
  await p.touchscreen.tap(B[0],B[1]);await p.waitForTimeout(350);const s2=await st();const pk2=await p.evaluate(()=>KG82.peek&&KG82.peek());
  ok(JSON.stringify(pk2)!==JSON.stringify(pk),`A ${k}: tap-tap moves the game on`);
  if(k!=='hoadien')ok(/ok/.test(s2.cls)&&/^Đúng/.test(s2.line),`A ${k}: a right move says «đúng»`,{line:s2.line});}
 for(const k of ['tho','kinh','may','thu_tam','dauho']){await open(k);await p.waitForTimeout(300);const s0=await st();ok(s0.line&&s0.hand&&s0.em==='kéo'&&!s0.scroll,`B ${k}: step line + hand «kéo» on the first move, no scroll`,{line:s0.line,em:s0.em})}
 ok(!errs.length,'no page errors',errs);await b.close();console.log(res.every(Boolean)?'ALL OK':'FAILED');process.exit(res.every(Boolean)?0:1)})();
