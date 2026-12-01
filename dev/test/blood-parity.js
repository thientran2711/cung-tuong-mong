/* E2-BLOOD-PARITY gate test (law 1 two-way): the foe-forced blood test opens / stays closed for the SAME inputs whether the mother is the player
   or an NPC consort. Matrix: child age 1/2/3 × lover's child (tf) or not × accuser trait Xảo quyệt or none × accuser's thiện cảm toward the mother
   0 / −40 / −100 with oán 0, and 0 / −40 with oán 100 (ghen 0 → danger = max(oán, −thiện cảm·affK), the same for both mothers) × motive gate real. roll() forced true inside the call. Every other rival is stripped of the
   trait. BEFORE = the LIVE formulas (her: age ≥2, Xảo quyệt + band ≥2 vs her, accuse; NPC: age ≥3, Xảo quyệt + aff ≤ ghét, frame, tf with no foe)
   evaluated on the same inputs, to show the split this branch removes.
   usage: node dev/test/blood-parity.js <root with built index.html>   → BLOOD PARITY PASS|FAIL */
require('./lib/bigpage');const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const ROOT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1000,height:755},reducedMotion:'reduce'});
 await ctx.route('http://ts.local/**',r=>{const u=decodeURIComponent(new URL(r.request().url()).pathname);const f=path.join(ROOT,u);
  if(!fs.existsSync(f)||fs.statSync(f).isDirectory())return r.fulfill({status:404,body:''});
  r.fulfill({status:200,contentType:/\.html$/.test(f)?'text/html; charset=utf-8':/\.json$/.test(f)?'application/json':'application/octet-stream',body:fs.readFileSync(f)})});
 await ctx.route(/^https?:\/\/(?!ts\.local)/,r=>/image|media|font/.test(r.request().resourceType())?r.abort():r.continue());
 const page=await ctx.newPage();const errs=[];page.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await page.goto('http://ts.local/index.html',{waitUntil:'domcontentloaded',timeout:180000});await page.waitForFunction(()=>typeof start==='function'&&typeof monthTick==='function',null,{timeout:180000});await page.waitForTimeout(1500);
 const out=await page.evaluate(()=>{try{localStorage.clear()}catch(e){}SLOT=3;try{store.set(NL_KEY,null)}catch(e){}start();try{Q.length=0}catch(e){}
  const L=liveRivals(false);const M=L[0],F=L[1];if(!M||!F)return{err:"need 2 rivals"};const has=typeof rtNgFoeTry==="function";
  let traitOn=false;const tr0=traitsOf;traitsOf=function(p){const t=tr0.apply(this,arguments).filter(x=>x!=="Xảo quyệt");return p===F&&traitOn?t.concat(["Xảo quyệt"]):t};
  try{if(typeof NET_MEMO!=="undefined"){}}catch(e){}
  const r0=roll;const rows=[];let mism=0,nOpen=0;
  for(const age of [1,2,3])for(const tf of [0,1])for(const tr of [0,1])for(const [a,o] of [[0,0],[-40,0],[-100,0],[0,100],[-40,100]]){traitOn=!!tr;
   F.ghen=0;F.oan=o;F.ro=F.ro||{};F.ro[M.id]=o;F.rel=a;F.rl=F.rl||{};F.rl[M.id]=a;
   const kS={name:"Thử nhi",alive:true,age,tf:tf?"m1":null,tfOk:0},kM={name:"Thử nhi",alive:true,age,tf:tf?"m1":null,tfOk:0};
   const sk=S.kids,mk=M.kids;S.kids=[kS];M.kids=[kM];roll=()=>true;
   let her=null,npc=null,bh=null,bn=null;
   try{
    if(has){const x=rtNgFoeTry(S);her=!!x&&x.f===F;const y=rtNgFoeTry(M);npc=!!y&&y.f===F}
    /* BEFORE (LIVE f2ad8513 formulas) */
    const fH=liveRivals(true).find(v=>netRx(v,/Xảo quyệt/)&&bandVT(v,S)>=2);bh=age>=2&&!!fH&&fH===F&&rtGate(fH,"accuse").ok;
    const fN0=liveRivals(false).find(x=>x!==M&&aff(x,M)<=netTh(x,"ghet")&&netRx(x,/Xảo quyệt/));const fN=fN0&&rtGateT(fN0,M,"frame").ok?fN0:null;bn=age>=3&&(!!fN||!!tf);
   }finally{roll=r0;S.kids=sk;M.kids=mk}
   if(has&&her!==npc)mism++;if(her)nOpen++;rows.push({age,tf,trait:tr,aff:a,oan:o,dS:danger(F,S),dM:danger(F,M),bandS:bandVT(F,S),bandM:bandVT(F,M),before:{her:bh,npc:bn},after:{her,npc}})}
  traitsOf=tr0;return{has,rows,mism,nOpen,beforeSplit:rows.filter(r=>r.before.her!==r.before.npc).length}});
 if(out.err){console.log('BLOOD PARITY FAIL',out.err);process.exit(1)}
 console.log('age tf trait aff oán | danger S/M band S/M | BEFORE her/npc | AFTER her/npc');
 for(const r of out.rows)console.log(`${r.age}   ${r.tf}  ${r.trait}    ${String(r.aff).padStart(4)} ${String(r.oan).padStart(2)} | ${r.dS}/${r.dM} ${r.bandS}/${r.bandM} | ${r.before.her?'open':'—'}/${r.before.npc?'open':'—'}${r.before.her!==r.before.npc?' ✗':''} | ${out.has?(r.after.her?'open':'—')+'/'+(r.after.npc?'open':'—')+(r.after.her!==r.after.npc?' ✗':''):'n/a'}`);
 console.log(`cases ${out.rows.length} · BEFORE split ${out.beforeSplit} · AFTER split ${out.has?out.mism:'n/a (no rtNgFoeTry)'} · AFTER open ${out.nOpen} · page errors ${errs.length}`);
 const ok=out.has&&out.mism===0&&out.nOpen>0&&!errs.length;console.log(ok?'BLOOD PARITY PASS':'BLOOD PARITY FAIL');await b.close();process.exit(ok?0:1)})();
