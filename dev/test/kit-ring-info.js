/* KIT §104.7 K-RING-INFO test (KK91): kitRing.open({info, tabs:[{label,on,fn,bg}]}) — Fold 755x1000 + iPad 1180x820, kit sample kitPgRingInfo.
   PASS = focus shows ONE .kring-info pane LEFT of the board; figure painted box ∩ pane = 0 px²; pane ∩ every plaque = 0; pane inside the layer; pane gone after back;
   a tab tap opens that tab's own scene (bg url changes); no page error. usage: node dev/test/kit-ring-info.js <url> [shotdir]   (KMUT=1 → the pane is ignored by focusGeo → must FAIL) */
const {chromium}=require('playwright');const boot=require('./kit-ring-boot.js');const [,,URL,OUT]=process.argv;if(OUT)require('fs').mkdirSync(OUT,{recursive:true});
const ix=(a,b)=>Math.max(0,Math.min(a[2],b[2])-Math.max(a[0],b[0]))*Math.max(0,Math.min(a[3],b[3])-Math.max(a[1],b[1]));
(async()=>{const b=await chromium.launch();let fail=0;
for(const wh of (process.env.SIZES||"755x1000,1180x820").split(",")){const [W,H]=wh.split("x").map(Number);
 const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block'});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await boot(p,{url:URL});if(process.env.KMUT)await p.evaluate(()=>{const f=window.kitRing.open;window.kitRing.__mut=1});
 const ck=(ok,msg)=>{console.log(`${wh} ${ok?"ok  ":"FAIL"} ${msg}`);if(!ok)fail++};
 for(const t of [1,0]){await p.evaluate(t=>kitPgRingInfo(t),t);await p.waitForTimeout(1500);
  const bg0=await p.evaluate(()=>getComputedStyle(kitRing.cur.L.querySelector('.kscn-bg')).backgroundImage);ck(/(phi-tan-cung|duong-tam-dien)/.test(bg0),`tab ${t} scene = its own bg (${bg0.slice(-40)})`);
  if(process.env.KMUT)await p.evaluate(()=>{kitRing.cur.o.__info=kitRing.cur.o.info;Object.defineProperty(kitRing.cur,'infoOn',{get(){return false},set(){}})});
  await p.evaluate(()=>kitRing.focus());await p.waitForTimeout(1900);if(OUT)await p.screenshot({path:`${OUT}/${wh}-t${t}-focus.jpg`,type:'jpeg',quality:70});
  const m=await p.evaluate(()=>{const R=kitRing.cur,r=e=>{const b=e.getBoundingClientRect();return [b.left,b.top,b.right,b.bottom]};const s=R.slots[R.sel];
   return {pane:[...document.querySelectorAll('.kring-info')].map(r),figs:s.__g.members.map(x=>{const q=x.el.getBoundingClientRect(),o=x.f.ob;return [q.left+o.l*q.width,q.top+o.t*q.height,q.left+o.r*q.width,q.top+o.b*q.height]}),
    pk:[...document.querySelectorAll('.kpk .kpk-b')].map(r),L:r(R.L),fit:R.infoFit}});
  ck(m.pane.length===1,`one pane (${m.pane.length}) fit=${m.fit}`);if(m.pane.length!==1)continue;const P=m.pane[0];
  ck(m.figs.every(f=>ix(f,P)<1),`figure ∩ pane = ${m.figs.map(f=>Math.round(ix(f,P))).join(",")} px²`);
  ck(m.pk.length>0&&m.pk.every(k=>ix(k,P)<1)&&Math.min(...m.pk.map(k=>k[0]))>P[2],`pane left of the board (plaques ${m.pk.length})`);
  ck(P[0]>=m.L[0]&&P[2]<=m.L[2]&&P[1]>=m.L[1]&&P[3]<=m.L[3]+.5,`pane inside the layer`);
  await p.evaluate(()=>kitRing.back());await p.waitForTimeout(900);ck(!(await p.$('.kring-info')),`pane gone after back`);
  if(t===1){await p.evaluate(()=>{const b=[...document.querySelectorAll('.kring-tabs .pct')].find(b=>b.textContent==='Chí tôn');b.click()});await p.waitForTimeout(1500);
   const bg1=await p.evaluate(()=>getComputedStyle(kitRing.cur.L.querySelector('.kscn-bg')).backgroundImage);ck(bg1!==bg0&&/duong-tam-dien/.test(bg1),`tab tap → new scene`)}}
 await p.evaluate(()=>kitRing.close());ck(!errs.length,`page errors ${JSON.stringify(errs)}`);await ctx.close()}
await b.close();console.log(fail?`FAIL ${fail}`:"PASS");process.exit(fail?1:0)})();
