/* E2-BLOOD-PARITY probe: foe-forced blood tests per child-month, her child vs NPC mothers' children, idle play, 20 lives × N months.
   Run once on the BEFORE build root and once on the AFTER build root (same seeds). Denominator = child-months of an alive, untested child aged 2+
   (her S.kids / every rival's kids, Hoàng hậu incl.). Tests = rtStat «ng_frameMe» (hers) / «npc_ng» (NPC, foe-forced road only).
   modes: idle · foe = one rival F is Xảo quyệt, thiện cảm −100 AND oán 100 toward every mother (her incl.) every month (old and new gate both see a foe)
          · foe-aff = F Xảo quyệt, thiện cảm −100, oán 0 (the old NPC gate's case; the new gate needs danger band 2)
   usage: node dev/measure/blood-parity-probe.js <root with built index.html> <out.json> [seeds=20] [months=36] */
require('../test/lib/bigpage');const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const ROOT=process.argv[2],OUT=process.argv[3],SEEDS=+process.argv[4]||20,MON=+process.argv[5]||36;
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1000,height:755},reducedMotion:'reduce'});
 await ctx.route('http://ts.local/**',r=>{const u=decodeURIComponent(new URL(r.request().url()).pathname);const f=path.join(ROOT,u);
  if(!fs.existsSync(f)||fs.statSync(f).isDirectory())return r.fulfill({status:404,body:''});
  r.fulfill({status:200,contentType:/\.html$/.test(f)?'text/html; charset=utf-8':/\.json$/.test(f)?'application/json':'application/octet-stream',body:fs.readFileSync(f)})});
 await ctx.route(/^https?:\/\/(?!ts\.local)/,r=>/image|media|font/.test(r.request().resourceType())?r.abort():r.continue());
 const page=await ctx.newPage();const errs=[];page.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await page.goto('http://ts.local/index.html',{waitUntil:'domcontentloaded',timeout:180000});await page.waitForFunction(()=>typeof start==='function'&&typeof monthTick==='function',null,{timeout:180000});await page.waitForTimeout(2000);
 const res={root:ROOT,modes:{}};
 for(const mode of (process.env.MODES||'idle,foe,foe-aff').split(',')){const R=[];for(let s=1;s<=SEEDS;s++){R.push(await page.evaluate(([mode,seed,MON])=>{
  const mb=a=>function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const R0=Math.random;Math.random=mb(seed*7919+13);try{localStorage.clear()}catch(e){}SLOT=3;try{store.set(NL_KEY,null)}catch(e){}start();try{Q.length=0}catch(e){}
  let F=null;const tr0=traitsOf;if(mode!=="idle"){traitsOf=function(p){const t=tr0.apply(this,arguments);return p&&p===F?t.concat(["Xảo quyệt"]):t}}
  const foeSet=()=>{const L=liveRivals(true);if(!F||!L.includes(F))F=L.find(v=>!v.queen&&!(v.kids||[]).some(k=>k.alive))||L[0];if(!F)return;const o=mode==="foe"?100:0;
   F.rl=F.rl||{};F.ro=F.ro||{};for(const v of L)if(v!==F){F.rl[v.id]=BAL.linkRange.rl[0];F.ro[v.id]=o}F.rel=BAL.linkRange.rl[0];F.oan=o};
  /* foe modes: she gets one child aged 2 at the start (idle lives rarely hold a child 2+ in 3 years), a lover's child on odd seeds (both gate halves) */
  if(mode!=="idle"){S.kids=S.kids||[];S.kids.push({name:"Thử nhi",alive:true,age:2,sex:"m",tf:seed%2?"m1":null,tfOk:0})}
  const o={seed,months:0,herKm:0,npcKm:0,herT:0,npcT:0,npcLost:0,npcCleared:0,npcTf:0,herTf:0,lives1:0};
  const st0=rtStat;rtStat=function(k){if(k==="ng_frameMe")o.herT++;if(k==="npc_ng")o.npcT++;if(k==="npc_ng_oan"||k==="npc_ng_lo")o.npcLost++;return st0.apply(this,arguments)};
  for(let m=0;m<MON&&!S.dead;m++){if(mode!=="idle")foeSet();
   for(const k of (S.kids||[]))if(k.alive&&!k.tfOk&&(k.age||0)>=2){o.herKm++;if(k.tf)o.herTf++}
   for(const v of liveRivals(true))for(const k of (v.kids||[]))if(k.alive&&!k.tfOk&&(k.age||0)>=2){o.npcKm++;if(k.tf)o.npcTf++}
   try{monthTick()}catch(e){o.err=String(e).slice(0,120);break}try{Q.length=0}catch(e){}try{if(S.rt&&S.rt.ng)S.rt.ng=null/* the held test dialog is cleared with Q: reopen so the RATE per child-month is measured */}catch(e){}o.months=m+1}
  traitsOf=tr0;rtStat=st0;Math.random=R0;return o},[mode,s,MON]))}
  res.modes[mode]=R;const T=k=>R.reduce((a,r)=>a+(r[k]||0),0);
  console.log(mode,'lives',R.length,'months',T('months'),'| her child-months',T('herKm'),'(tf',T('herTf')+')','her tests',T('herT'),'| NPC child-months',T('npcKm'),'(tf',T('npcTf')+')','NPC tests',T('npcT'),'lost',T('npcLost'),'| lives with ≥1 NPC test',R.filter(r=>r.npcT).length,'errs',R.filter(r=>r.err).length)}
 res.errs=errs;fs.writeFileSync(OUT,JSON.stringify(res,null,1));console.log('page errors',errs.length);await b.close()})();
