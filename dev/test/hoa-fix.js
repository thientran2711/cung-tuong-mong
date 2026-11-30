/* hoa-fix — node dev/test/hoa-fix.js [dev/index.html] [WxH]
   owner OD 30/11 ~02:15Z «game gì không biết cắm sao luôn» (Cắm hoa, jcraft_hoa.js):
   1 the rules screen shows the steps line (Chạm) AND the score rule line (Đúng: Thiên–Nhân–Địa) open before start
   2 every step works by a plain TAP (real touch taps): pick → cut (tap the stem) → set (tap the vase) → lean (tap the lit ring); a step line + «đúng / chưa đúng» each step
   3 ✓ stays off until every stem is set and leaned; a stray ✓ never judges a half vase
   4 swipe-cut and drag-to-vase still work (no path removed)
   5 a wrong-length tap says «Chưa đúng … dài quá / ngắn quá»; the hand (.kgt-hand) shows the first move of the first vase; no page errors */
const {chromium}=require('playwright');const path=require('path');
const URL0=process.argv[2]||'dev/index.html';const URL=/^(https?|file):/.test(URL0)?URL0:'file://'+path.resolve(URL0);
const [VW,VH]=(process.argv[3]||'755x1000').split('x').map(Number);
const res=[];const ok=(c,m,x)=>{res.push(!!c);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x):''))};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:VW,height:VH},hasTouch:true});await require('./lib/veil').guard(p);const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{setInterval(()=>{document.querySelectorAll('#klife,#kload').forEach(e=>e.remove())},60)});
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.__ctmBuilt&&typeof start==='function',null,{timeout:90000,polling:200});
 await p.evaluate(()=>{localStorage.clear();SLOT=3;document.getElementById('title').hidden=true;try{window.kitReward=function(){}}catch(e){}window.__nlInner=1;start();window.__nlInner=0;Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true;try{render()}catch(e){}});
 await p.waitForTimeout(2500);
 await p.evaluate(()=>{try{kg82Close()}catch(e){}startContest({art:'hoa',title:'Hội thi',onDone:()=>{}})});await p.waitForTimeout(1200);
 const r1=await p.evaluate(()=>{const t=kg82Box().querySelector('.kgr').innerText;return{tap:/chạm vạch sáng/.test(t)&&/chạm bình/.test(t)&&/vòng sáng/.test(t),rule:/Thiên cao nhất/.test(t)&&/Nhân/.test(t)&&/Địa/.test(t)}});
 ok(r1.tap&&r1.rule,'1 rules screen: steps line + Thiên–Nhân–Địa score line open before start',r1);
 await p.locator('#kg82go').tap();await p.waitForTimeout(900);
 const pk=()=>p.evaluate(()=>KG82.peek&&KG82.peek());const st=()=>p.evaluate(()=>KG82.hoaStep&&KG82.hoaStep());const msg=()=>p.evaluate(()=>KG82.hoaMsg);
 const tap=async(x,y)=>{await p.touchscreen.tap(x,y);await p.waitForTimeout(250)};
 const hand0=await p.evaluate(()=>!!document.querySelector('.kgt-hand.on'));ok(hand0&&await st()==='pick','5 first move: step «pick» + the kit hand shows it',{hand:hand0});
 let k=await pk();await tap(k.x,k.y);ok(await st()==='cut'&&(await msg()).ok,'2 tap the season flower → step cut, «đúng»');
 ok(await p.evaluate(()=>document.querySelector('#k91done').disabled),'3 ✓ is off while stems are left');
 /* a wrong-length tap: well short of the mark */
 k=await pk();const box=await p.locator('#kg82box canvas').boundingBox();
 const wrongX=await p.evaluate(()=>{return null});
 await tap(k.x-(k.x-box.x)*.35,k.y);const m1=await msg();ok(await st()==='seat'&&!m1.ok&&/ngắn quá/.test(m1.t),'5 tap short of the mark cuts there and says «Chưa đúng … ngắn quá»',m1);
 k=await pk();await tap(k.x,k.y);ok(await st()==='lean','2 tap the vase → stem set, step lean',await msg());
 k=await pk();await tap(k.x,k.y);const m2=await msg();ok(await st()==='cut'&&m2.ok,'2 tap the lit ring → leaned «đúng thế», next stem',m2);
 /* 4 swipe cut + drag carry still work on the next stem */
 k=await pk();const sw=async(pts)=>{await p.evaluate(async D=>{const el=document.querySelector('#kg82box canvas');const pe=(t,x,y)=>el.dispatchEvent(new PointerEvent(t,{clientX:x,clientY:y,pointerType:'touch',pointerId:5,isPrimary:true,bubbles:true,cancelable:true,buttons:t==='pointerup'?0:1}));pe('pointerdown',D[0][0],D[0][1]);for(let i=1;i<D.length;i++)for(let s=1;s<=8;s++){pe('pointermove',D[i-1][0]+(D[i][0]-D[i-1][0])*s/8,D[i-1][1]+(D[i][1]-D[i-1][1])*s/8);await new Promise(r=>setTimeout(r,8))}pe('pointerup',D[D.length-1][0],D[D.length-1][1])},pts);await p.waitForTimeout(250)};
 await sw([[k.x,k.y-40],[k.x,k.y+40]]);ok(await st()==='seat','4 a swipe across the stem still cuts');
 const v=await pk();const stem=await p.evaluate(()=>{return null});
 /* drag from the cut stem (left part of the cloth) into the vase mouth */
 await sw([[box.x+box.width*.12,k.y],[v.x,v.y-30]]);ok(await st()==='lean','4 dragging the cut stem into the vase still sets it');
 k=await pk();await tap(k.x,k.y);
 /* finish the vase by taps; ✓ lights only at the end */
 let guard=0;while(guard++<40){const s=await st();if(s==='done'||s==='pick'||s==='')break;k=await pk();if(!k||k.sel)break;await tap(k.x,k.y)}
 ok(await st()==='done'&&!(await p.evaluate(()=>document.querySelector('#k91done').disabled)),'3 every stem set + leaned → ✓ lights («chạm ✓ để thầy chấm»)');
 const hand1=await p.evaluate(()=>!!document.querySelector('.kgt-hand.on'));ok(!hand1,'5 the hand is gone after the first moves');
 await p.locator('#k91done').tap();await p.waitForTimeout(2200);ok(await st()==='pick','✓ judges the vase, the next vase starts');
 ok(!errs.length,'no page errors',errs);
 await b.close();console.log(res.every(Boolean)?'ALL OK':'FAILED');process.exit(res.every(Boolean)?0:1)})();
