/* E2-ROLL-PCT probe: NPC-child blood test (rtNpcMonth → rtNgNpcAuto) and her child framed (rtMonth frame) per life × month, OLD odds
   (BAL.route.ngAuto forced to the old typed 1 / .15 on the NPC side) vs NEW (BAL as built). Same seeds both modes. Also counts nun + ngự tứ losses
   (values unchanged → must match) and scans every roll(BAL.x.y) whose LIVE BAL value is a fraction (0,1).
   usage: node dev/measure/roll-pct-probe.js <root with built index.html> <out.json> [seeds=20] [months=48] */
require('../test/lib/bigpage');const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const ROOT=process.argv[2],OUT=process.argv[3],SEEDS=+process.argv[4]||20,MON=+process.argv[5]||48;
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1000,height:755},reducedMotion:'reduce'});
 await ctx.route('http://ts.local/**',r=>{const u=decodeURIComponent(new URL(r.request().url()).pathname);const f=path.join(ROOT,u);
  if(!fs.existsSync(f)||fs.statSync(f).isDirectory())return r.fulfill({status:404,body:''});
  r.fulfill({status:200,contentType:/\.html$/.test(f)?'text/html; charset=utf-8':/\.json$/.test(f)?'application/json':'application/octet-stream',body:fs.readFileSync(f)})});
 await ctx.route(/^https?:\/\/(?!ts\.local)/,r=>/image|media|font/.test(r.request().resourceType())?r.abort():r.continue());
 const page=await ctx.newPage();const errs=[];page.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await page.goto('http://ts.local/index.html',{waitUntil:'domcontentloaded',timeout:180000});await page.waitForFunction(()=>typeof start==='function'&&typeof monthTick==='function',null,{timeout:180000});await page.waitForTimeout(2000);
 const src={};for(const f of fs.readdirSync(path.join(__dirname,'../build')).filter(f=>f.endsWith('.js')&&f!=='all.js'))src[f]=fs.readFileSync(path.join(__dirname,'../build',f),'utf8');
 const balScan=await page.evaluate(src=>{const out=[];const get=p=>p.split('.').slice(1).reduce((o,k)=>o==null?o:o[k],BAL);
  for(const f in src){const s=src[f];for(const m of s.matchAll(/(?<![\w.])roll\((BAL(?:\.\w+)+)\)/g)){const v=get(m[1]);if(typeof v==='number'&&v>0&&v<1)out.push(`${f}:${s.slice(0,m.index).split('\n').length} roll(${m[1]})=${v}`)}
   for(const m of s.matchAll(/(?<![\w.])roll\(([\w.]+)\?(BAL(?:\.\w+)+):(BAL(?:\.\w+)+)\)/g))for(const k of [m[2],m[3]]){const v=get(k);if(typeof v==='number'&&v>0&&v<1)out.push(`${f}:${s.slice(0,m.index).split('\n').length} roll(..${k})=${v} (kept: percent, see table)`)}}return out},src);
 const res={balScan,modes:{}};
 for(const mode of (process.env.MODES||'old,new,old-foe,new-foe').split(',')){const R=[];for(let s=1;s<=SEEDS;s++){R.push(await page.evaluate(([mode,seed,MON])=>{
  const mb=a=>function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const R0=Math.random;Math.random=mb(seed*7919+13);try{localStorage.clear()}catch(e){}SLOT=3;try{store.set(NL_KEY,null)}catch(e){}start();try{Q.length=0}catch(e){}
  const keep=JSON.stringify(BAL.route.ngAuto);if(/^old/.test(mode))BAL.route.ngAuto={tf:1,ok:.15};
  /* -foe = the reviewer's case: one rival F is Xảo quyệt and hates every mother (a real foe ready every month) */
  let F=null;const tr0=traitsOf;if(/foe/.test(mode)){traitsOf=function(p){const t=tr0.apply(this,arguments);return p&&p===F?t.concat(["Xảo quyệt"]):t}}
  const foeSet=()=>{const L=liveRivals(false).filter(v=>!v.queen);if(!F||!L.includes(F))F=L.find(v=>!(v.kids||[]).some(k=>k.alive))||L[0];if(F){F.rl=F.rl||{};for(const v of L)if(v!==F)F.rl[v.id]=BAL.linkRange.rl[0]}};
  const o={seed,npcMonthRuns:0,rtNull:0,tfKids:0,months:0,kidMo:0,kidMoFoe:0,npcTests:0,npcLost:0,npcCleared:0,herFrames:0,nun:0,nt:0,first:null};
  const nm0=rtNpcMonth;rtNpcMonth=function(){o.npcMonthRuns++;return nm0.apply(this,arguments)};const a0=rtNgNpcAuto;rtNgNpcAuto=function(v,k){const t0=k.tfOk;const r=a0.apply(this,arguments);if(k.tfOk&&!t0){o.npcTests++;if(k.alive===false)o.npcLost++;else o.npcCleared++;if(o.first==null)o.first=o.months}return r};
  const s0=rtNgSet;rtNgSet=function(k,acc){if(acc!=="emp"&&typeof acc!=="undefined"&&acc!==S.id)o.herFrames++;return s0.apply(this,arguments)};
  const d0=dieMk;dieMk=function(v,c){if(c==="nun")o.nun++;return d0.apply(this,arguments)};
  const n0=typeof wdNtRemove==="function"?wdNtRemove:null;if(n0)wdNtRemove=function(){o.nt++;return n0.apply(this,arguments)};
  for(let m=0;m<MON&&!S.dead;m++){if(!S.rt)o.rtNull++;if(/foe/.test(mode))foeSet();for(const v of liveRivals(false)){if(v.queen)continue;for(const k of (v.kids||[]))if(k.alive&&!k.tfOk&&(k.age||0)>=3){o.kidMo++;if(k.tf)o.tfKids++;
     const foe=liveRivals(false).find(x=>x!==v&&aff(x,v)<=netTh(x,"ghet")&&netRx(x,/Xảo quyệt/));if(foe)o.kidMoFoe++}}
   try{monthTick()}catch(e){o.err=String(e).slice(0,120);break}try{Q.length=0}catch(e){}o.months=m+1}
  traitsOf=tr0;rtNpcMonth=nm0;rtNgNpcAuto=a0;rtNgSet=s0;dieMk=d0;if(n0)wdNtRemove=n0;BAL.route.ngAuto=JSON.parse(keep);Math.random=R0;return o},[mode,s,MON]))}
  res.modes[mode]=R;const T=k=>R.reduce((a,r)=>a+(r[k]||0),0);
  console.log(mode,'lives',R.length,'months',T('months'),'NPC kid-months(3+,untested)',T('kidMo'),'with foe',T('kidMoFoe'),'NPC tests',T('npcTests'),'(lost',T('npcLost'),'cleared',T('npcCleared')+')','lives with ≥1 test',R.filter(r=>r.npcTests).length,'her child framed',T('herFrames'),'tf kid-months',T('tfKids'),'rtNpcMonth runs',T('npcMonthRuns'),'months S.rt null',T('rtNull'),'nun',T('nun'),'ngự tứ lost',T('nt'),'errs',R.filter(r=>r.err).length)}
 res.errs=errs;fs.writeFileSync(OUT,JSON.stringify(res,null,1));console.log('BAL fraction scan:',balScan.length?balScan.join('\n'):'none');await b.close()})();
