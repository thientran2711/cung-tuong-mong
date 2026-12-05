/* KIT §98 «Chọn» v2 LIFT SCAN (B-RV-1 FAIL 30/11, law 11 whole family): on EVERY Dư đồ ring person / group board (Ngự hoa viên, real consorts; TALK-MERGE sets incl.),
   EVERY plaque of EVERY board tab is tapped once (a real tap: an open act lifts with its ✓, a closed act lifts with its «vì sao»); PASS = the lifted plaque covers NO other
   plaque (the rows below make way, KK54), stays inside the stage and holds its WHOLE face (every text leaf inside its box, below the rail — LC51-B-2, B-RV-6 FAIL 1); no page error. Fold 755x1000 + iPad 1180x820.
   usage: node dev/test/kit-lift-scan.js <dev/index.html> [shotdir]   KMUT=1 → closed plaques skip the make-way (the 30/11 bug) → must FAIL */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const boot=require('./kit-ring-boot.js');const [,,SRC,OUT]=process.argv;if(OUT)fs.mkdirSync(OUT,{recursive:true});
let FILE=path.resolve(SRC);if(process.env.KMUT==='1'){let s=fs.readFileSync(FILE,'utf8');const n0=s.length;s=s.replace('makeWay(P,n);return}','return}');if(s.length===n0){console.log('KMUT: pattern not found');process.exit(2)}FILE=FILE.replace(/\.html$/,'.kmut.html');fs.writeFileSync(FILE,s)}
const ix=(a,b)=>Math.max(0,Math.min(a.r,b.r)-Math.max(a.l,b.l))*Math.max(0,Math.min(a.b,b.b)-Math.max(a.t,b.t));
(async()=>{const b=await chromium.launch();let fail=0,lifts=0;
for(const wh of (process.env.SIZES||"755x1000,1180x820").split(",")){const [W,H]=wh.split("x").map(Number);
 const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block',reducedMotion:'reduce'});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 const ck=(ok,msg)=>{if(!ok||process.env.V)console.log(`${wh} ${ok?"ok  ":"FAIL"} ${msg}`);if(!ok)fail++};
 await p.addInitScript(()=>{window.kitLiftText=()=>{const n=document.querySelector('.kpk .kpk-n.kpk-up');if(!n)return null;const k=n.querySelector('.kpk-b'),B=k.getBoundingClientRect(),rl=document.querySelector('.kpk .kpk-rail'),rb=rl?rl.getBoundingClientRect().bottom:-1e9;
  const abs=e=>{for(let x=e;x&&x!==k;x=x.parentElement)if(getComputedStyle(x).position==='absolute')return true;return false};const bad=[];
  k.querySelectorAll('*').forEach(e=>{if(e.children.length||!e.textContent.trim()||!e.getClientRects().length||getComputedStyle(e).visibility==='hidden'||abs(e))return;const r=e.getBoundingClientRect();if(r.top<B.top-1||r.bottom>B.bottom+1||r.top<rb-1)bad.push(e.textContent.trim().slice(0,24)+' '+Math.round(r.top)+'–'+Math.round(r.bottom))});
  return {box:Math.round(B.top)+'–'+Math.round(B.bottom),rail:Math.round(rb),bad}}});
 await boot(p,{url:'file://'+FILE});let boards=0,n0=0,reopen=0;
 const N=await p.evaluate(()=>kitRing.cur?kitRing.cur.slots.length:0);
 for(let si=0;si<N;si++){
  await p.evaluate(()=>{try{kitPick.destroy()}catch(e){}try{kitRing.back()}catch(e){}});await p.waitForTimeout(500);
  await p.evaluate(si=>kitRing.turnTo(si),si);await p.waitForTimeout(700);
  const fr=await p.evaluate(()=>{const R=kitRing.cur;if(!R)return null;const s=R.slots[kitRing.front()];const e=s.__g.members[0].el.getBoundingClientRect();return {x:e.left+e.width/2,y:e.top+e.height*.45,g:s.__g.members.length}});if(!fr)continue;
  await p.mouse.click(fr.x,fr.y);await p.waitForTimeout(2200);
  /* harness: a tap that lands while the ring is still settling opens no board (seen 1 run in ~4 on a loaded box) → the ring's own focus, counted */
  if(!(await p.evaluate(()=>!!document.querySelector('.kpk .kpk-n')))){reopen++;await p.evaluate(()=>{try{kitRing.focus()}catch(e){}});await p.waitForTimeout(2200)}
  /* a group board: open the first «Nói với …» (the person board inside the group) too */
  for(let pass=0;pass<(fr.g>1?2:1);pass++){
   if(pass===1){const t=await p.evaluate(()=>{const k=[...document.querySelectorAll('.kpk .kpk-b')].find(b=>/Nói với/.test(b.textContent));if(!k)return null;const r=k.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}});if(!t)break;
    await p.mouse.click(t.x,t.y);await p.waitForTimeout(500);await p.evaluate(()=>{const c=[...document.querySelectorAll('.kpk-gob')].find(b=>b.offsetParent);if(c)c.click()});await p.waitForTimeout(2200)}
   const tabs=await p.evaluate(()=>[...document.querySelectorAll('.kpk .kpk-tabs button')].length||1);
   for(let ti=0;ti<tabs;ti++){
    if(tabs>1){await p.evaluate(ti=>{const t=[...document.querySelectorAll('.kpk .kpk-tabs button')][ti];if(t)t.click()},ti);await p.waitForTimeout(900)}
    const ids=await p.evaluate(()=>[...document.querySelectorAll('.kpk .kpk-n')].map(n=>n.dataset.id));if(!ids.length)continue;boards++;
    for(const id of ids){
     await p.evaluate(()=>{try{kitPick.drop()}catch(e){}});await p.waitForTimeout(150);
     const c=await p.evaluate(id=>{const n=document.querySelector(`.kpk .kpk-n[data-id="${CSS.escape(id)}"]`);if(!n)return null;const k=n.querySelector('.kpk-b'),r=k.getBoundingClientRect();return {x:r.left+r.width*.3,y:r.top+r.height*.35}},id);if(!c)continue;
     await p.mouse.click(c.x,c.y);await p.waitForTimeout(+(process.env.LIFT_MS||1400));/* LC51-B-2: measured once the lift has settled (B-RV-6 measured 2.5 s after the tap) */
     const m=await p.evaluate(()=>{const R=e=>{const b=e.getBoundingClientRect();return {l:b.left,t:b.top,r:b.right,b:b.bottom}};const L=[...document.querySelectorAll('.kpk .kpk-n')].filter(n=>getComputedStyle(n).visibility!=='hidden'/* a plaque stepped aside (kpk-away) while the column is full */).map(n=>({n:(n.querySelector('.kfoc-t b')||{}).textContent,up:n.classList.contains('kpk-up'),off:!!(n.querySelector('.kpk-b')||{}).disabled||n.querySelector('.kpk-b').getAttribute('aria-disabled')==='true',box:R(n.querySelector('.kpk-b'))}));
      const st=kitRing.cur&&kitRing.cur.L?R(kitRing.cur.L):null;return {L,st,pk:!!kitPick.current(),tx:kitLiftText()}});
     const u=m.L.find(x=>x.up);if(!u){if(!m.pk)break;continue}n0++;lifts++;
     const lap=m.L.filter(x=>x!==u&&ix(x.box,u.box)>1).map(x=>x.n+` (${Math.round(Math.min(x.box.b,u.box.b)-Math.max(x.box.t,u.box.t))} px)`);
     ck(!lap.length,`slot ${si} tab ${ti}: lifted «${u.n}»${u.off?" (closed)":""} covers ${lap.join(", ")||"nothing"}`);
     if(m.st)ck(u.box.b<=m.st.b+1&&u.box.t>=m.st.t-1,`slot ${si} tab ${ti}: lifted «${u.n}» inside the stage (box ${Math.round(u.box.t)}–${Math.round(u.box.b)} stage ${Math.round(m.st.t)}–${Math.round(m.st.b)})`);
     /* LC51-B-2 (B-RV-6 FAIL 1, law 10): EVERY text leaf of the lifted plaque stands inside its box and below the rail (name, odds, Tốn, Được, Mất, Chứng cứ …) */
     ck(m.tx&&!m.tx.bad.length,`slot ${si} tab ${ti}: lifted «${u.n}» holds its whole face (box ${m.tx?m.tx.box:'?'} rail ${m.tx?m.tx.rail:'?'}) ${m.tx?JSON.stringify(m.tx.bad.slice(0,3)):'no lift'}`);
     if((lap.length||(m.st&&u.box.b>m.st.b+1)||(m.tx&&m.tx.bad.length))&&OUT)await p.screenshot({path:`${OUT}/${wh}-s${si}-t${ti}-${id}.png`})}}}
 }
 console.log(`${wh} boards ${boards} · plaques lifted ${n0} · harness focus ${reopen}`);ck(boards>0&&n0>0,`boards were scanned`);ck(!errs.length,`page errors ${JSON.stringify(errs)}`);await ctx.close()}
await b.close();if(process.env.KMUT==='1')try{fs.unlinkSync(FILE)}catch(e){}console.log(fail?`FAIL ${fail}`:`PASS (${lifts} lifts)`);process.exit(fail?1:0)})();
