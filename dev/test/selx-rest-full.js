/* PLAYSTOP-DAYQ (E-FS2 19:50Z, law 3): «Nghỉ một lát» on a selection day (jselxday selxFree) at FULL Sức is dimmed with its reason; below full it is live.
   usage: node dev/test/selx-rest-full.js <url of index.html>   (LIVE b9ec6aa2: FAIL — the full-Sức card is live and does nothing) */
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});
await p.route('**/assets.json',r=>r.fulfill({status:404,body:''}));await p.goto(process.argv[2]);await p.waitForFunction(()=>typeof start==='function'&&window.DQ,null,{timeout:240000});await p.waitForTimeout(2000);
const r=await p.evaluate(()=>{document.getElementById('title').hidden=true;for(let i=0;i<60;i++){try{store.set(NL_KEY,null)}catch(e){}start();if(selxDaysFit())break}
 const out=[];for(const full of [true,false]){try{if(!S.selx2){S.selx={};S.selx2={v:SELX_V};try{selxDay1()}catch(e){}}S.suc=full?sucCap(S):Math.max(0,sucCap(S)-30);Q.length=0;selxFree();const m=Q[Q.length-1];const o=(m&&m.opts||[]).find(c=>/Nghỉ một lát/.test(c.n));out.push({full,t:m&&m.t,off:o?o.off:'no card'})}catch(e){out.push('err '+e.message)}}return out});
console.log(JSON.stringify(r));const ok=Array.isArray(r)&&r[0]&&r[0].off&&r[0].off.why&&r[1]&&!r[1].off;console.log(ok?'SELX-REST: PASS':'SELX-REST: FAIL');await b.close();process.exit(ok?0:1)})();
