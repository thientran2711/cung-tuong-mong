/* B-KIT-D perf A/B (QC-3 ask): 7+7 interleaved fresh pages, iPad 1180x820, CPU x4, the SAME Math.random seed per pair; 6 buổi (nextBuoi + render + 2 frames). usage: node dev/measure/kit-d-focus-ab7.js <LIVE url> <branch url> */
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const [A,B]=process.argv.slice(2);const R={A:[],B:[],At:[],Bt:[]};
for(let i=0;i<7;i++)for(const [k,u] of (i%2?[['B',B],['A',A]]:[['A',A],['B',B]])){const p=await b.newPage({viewport:{width:1180,height:820}});
 await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|m4a|mp4|webm)(\?|$)/,r=>r.abort());await p.route(/workers\.dev/,r=>r.abort());
 await p.addInitScript(s=>{let x=s;Math.random=()=>{x=(x*1103515245+12345)%2147483648;return x/2147483648}},1000+i);
 await p.goto(u+'?khost=0');await p.waitForFunction(()=>typeof start==='function',null,{timeout:120000});await p.waitForTimeout(1000);
 const cdp=await p.context().newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});await cdp.send('Performance.enable');
 await p.evaluate(()=>{document.getElementById('title').hidden=true;if(typeof kc2SelOn==='function')kc2SelOn=()=>false;start();Q.length=0});
 const m0=(await cdp.send('Performance.getMetrics')).metrics.find(m=>m.name==='TaskDuration').value;
 const T=await p.evaluate(async()=>{const t0=performance.now();for(let i=0;i<6&&!S.dead;i++){Q.length=0;try{nextBuoi()}catch(e){endTurn()}Q.length=0;render();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))}return Math.round(performance.now()-t0)});
 const m1=(await cdp.send('Performance.getMetrics')).metrics.find(m=>m.name==='TaskDuration').value;R[k].push(T);R[k+'t'].push(Math.round((m1-m0)*1000));await p.close()}
const med=a=>{const s=[...a].sort((x,y)=>x-y);return s[s.length>>1]};console.log(JSON.stringify(R));console.log(`median wall A(LIVE) ${med(R.A)} B(branch) ${med(R.B)} · task ms A ${med(R.At)} B ${med(R.Bt)}`);await b.close()})();
