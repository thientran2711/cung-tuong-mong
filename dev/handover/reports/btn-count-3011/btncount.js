/* BTN-COUNT 30/11 (audit only): per device, per screen, count every tappable thing the player SEES at once (outermost clickable, on-screen),
   split into ACT (an action with a cost/odds card) vs NAV (tabs, nav, close, list rows). Person pop-ups: real click on [data-p], every pop-up tab.
   usage: node btncount.js <repo root> <out.json> */
const fs=require('fs');const path=require('path');const {chromium}=require('playwright');const ROOT=process.argv[2],OUT=process.argv[3];
const src=fs.readFileSync(path.join(ROOT,'dev/test/act-audit.js'),'utf8');const LIB=src.match(/const LIB=String\.raw`([\s\S]*?)`;\n\(async/)[1];
const COUNT=`(root)=>{for(const id of ['klife','title']){const k=document.getElementById(id);if(k)k.style.display='none'}root=root||document.body;const W=innerWidth,H=innerHeight;const sel='button,a[href],[onclick],[data-p],.pct,[role=button],summary,select,input[type=range]';
 const all=[...root.querySelectorAll(sel)].filter(e=>{if(e.disabled&&!e.classList.contains('kdis'))return true;const r=e.getBoundingClientRect();if(r.width<4||r.height<4)return false;
  const cs=getComputedStyle(e);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity===0)return false;return r.bottom>0&&r.right>0&&r.top<H&&r.left<W});
 const top=all.filter(e=>!all.some(o=>o!==e&&o.contains(e)));
 const T=e=>{const k=e.querySelector&&e.querySelector('.kan');return ((k?k.textContent:e.textContent)||e.getAttribute('aria-label')||e.title||'').replace(/\\s+/g,' ').trim().slice(0,40)};
 const isAct=e=>e.matches('button.ka,button.opt,button.card,.kact,[data-kact]')||!!e.querySelector('.kan,.kodm,.kr-ton');
 const act=top.filter(isAct).map(T),nav=top.filter(e=>!isAct(e)).map(T);return {n:top.length,act,nav}}`;
const DEV=[["fold",755,1000,true],["ipad",1180,820,false]];
(async()=>{const b=await chromium.launch();const RES={};
 for(const [dn,W,H,mob] of DEV){const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:mob,reducedMotion:'reduce',serviceWorkers:'block'});
  const p=await ctx.newPage();const perr=[];p.on('pageerror',e=>perr.push(e.message.slice(0,160)));
  await p.route(/\.(mp3|ogg|m4a|mp4|webm)(\?|$)/i,r=>r.abort());
  await p.goto('file://'+ROOT+'/index.html',{waitUntil:'load',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof deser==='function',null,{timeout:0});await p.waitForTimeout(2500);
  await p.evaluate(LIB);await p.addStyleTag({content:'#klife,#title,.km-edict{display:none !important}'});await p.evaluate('window.__BC='+COUNT);const rows=[];
  for(const sc of ['cao','hh','dau']){
   const SF=await p.evaluate(sc=>{AA.scen(sc);return AA.surfaces()},sc);
   for(const sf of SF){for(const bu of (sf.place?[0,2]:[0])){
    const r=await p.evaluate(([sf,bu])=>{AA.restore(1+bu);S.buoi=bu;used=0;AA.show(sf);const T0=document.getElementById("title");if(T0)T0.hidden=true;const c=__BC();
      const ppl=sf.place?(curPeople()||[]).map((q,i)=>({i,k:(q.kind||"?")+(q.kind==="rival"&&q.ref&&q.ref.queen?"(HH)":""),n:q.name||""})):[];return {c,ppl}},[sf,bu]);
    rows.push({dev:dn,sc,screen:sf.place?'Dư đồ › '+sf.place+' (buổi '+bu+')':'tab '+sf.id,n:r.c.n,act:r.c.act,nav:r.c.nav});
    for(const q of r.ppl){
     const ok=await p.evaluate(([sf,bu])=>{AA.restore(1+bu);S.buoi=bu;used=0;AA.show(sf);const T0=document.getElementById("title");if(T0)T0.hidden=true;popIdx=null;renderStage&&renderStage();return 1},[sf,bu]);
     try{await p.locator(`[data-p="${q.i}"]`).first().click({timeout:2000,force:true})}catch(e){await p.evaluate(i=>{const e=document.querySelector(`[data-p="${i}"]`);e&&e.click()},q.i)}
     await p.waitForTimeout(350);
     const pr=await p.evaluate(async()=>{const box=[...document.querySelectorAll('.pcpop,.kfocus,[class*="kitFocus"],[class*="kfoc"],#popw')].find(x=>x&&x.getClientRects().length&&x.querySelector('button'));if(!box)return null;
      const tabs=[...box.querySelectorAll('.pctabs .pct')];const first=__BC();const per=[];
      for(const t of tabs){t.click();await new Promise(r=>setTimeout(r,120));const c=__BC(box);per.push({t:t.textContent.replace(/\s+/g,' ').trim(),act:c.act})}
      return {first,per}});
     if(!pr)continue;const allAct=[...new Set(pr.per.flatMap(x=>x.act).concat(pr.first.act))];
     rows.push({dev:dn,sc,screen:'chạm '+q.k+' @ '+sf.place,who:q.n,n:pr.first.n,act:pr.first.act,nav:pr.first.nav,tabs:pr.per,actAllTabs:allAct})}}}}
  RES[dn]={perr,rows};await ctx.close()}
 fs.writeFileSync(OUT,JSON.stringify(RES));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
