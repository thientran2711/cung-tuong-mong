/* D-DATA-D-FIX gate (sibling of wdframe-bac-face) — law 3 (Tốn exact) + law 4 (ONE CORE) + law 1 (her + NPC) for the pet-sniff pay path.
   jpet petWrapAct wraps «Hạ độc» / «Hạ độc dần» / «Hạ độc con nàng» AFTER jecon (assemble order), so when the target's pet sniffs the food
   the wrapper returns before jecon's f: the cost it pays itself must be the card face, read from BAL, never typed (RV-D-36 FAIL 1: 94/78/68/62 → 40).
   Check: force the sniff (petSniff → a line), move the ONE number per act (as a boot with that BAL would; jecon's base copy __c0 follows it) and tap:
     slowpoison: real Bạc taken == face actBac("slowpoison",a,t)   (BAL.actBac.slowpoison 40 / 55 / 25)
     poison:     real Bạc taken == face actBac("poison",a,t) (the thạch tín, jbal2 BAL.poisonBac 20 / 30 / 10, priced by jecon)
                 AND real Đức taken == face -ACT.poison.c.duc        (BAL.actDuc.poison 10 / 14 / 6; jbal2 copies c at load, so the boot copy follows)
     kpoison:    real Đức taken == face -ACT.kpoison.c.duc          (BAL.eff.j8.kpoisonCost -20 / -28 / -12)
   for her (S → every staged rival) and for an NPC (law 1: rival → her and → other rivals). An NPC may take a hire / Tâm cơ road first
   (jtamco econRoadPay, paid on its own, outside the act price): what econRoadPay takes is measured and set apart from the act's own pay.
   usage: node dev/test/petsniff-cost-face.js <index.html> [mutation-js]   → RESULT PASS / RESULT FAIL n
   (offline build + every http(s) aborted = the D-box CDN 403 recipe) */
const {chromium}=require('playwright');const path=require('path');const [,,HTML,MUT]=process.argv;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block'});await ctx.route(/^https?:/,r=>r.abort());
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await p.goto('file://'+path.resolve(HTML),{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function',null,{timeout:60000});await sleep(2000);
 let R=await p.evaluate((MUT)=>{try{kitRoulette=function(){};kitReward=window.kitReward=function(){}}catch(e){}try{(window.KLIFE||LIFE).off=true}catch(e){}localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();for(let i=0;i<60&&isSrv();i++)start();window.__nlInner=0;
  document.getElementById('modal').hidden=true;Q.length=0;if(MUT)(0,eval)(MUT);
  const SN0=window.petSniff;window.petSniff=function(a,t){return t?"(sniffed) ":""};
  const V=liveRivals(true).filter(x=>x!==S&&!x.out&&!x.coop&&x.alive!==false);const out=[];
  const B={slow:BAL.actBac.slowpoison,poi:BAL.actDuc.poison,pb:BAL.poisonBac,kp:BAL.eff.j8.kpoisonCost};const SP=ACT.slowpoison,PO=ACT.poison;
  const set=(i)=>{BAL.actBac.slowpoison=[B.slow,55,25][i];if(SP.__c0)SP.__c0.bac=-BAL.actBac.slowpoison;BAL.actDuc.poison=[B.poi,14,6][i];BAL.poisonBac=[B.pb,30,10][i];
   if(PO.__c0){PO.__c0.bac=-BAL.poisonBac;PO.__c0.duc=-BAL.actDuc.poison}const dd=Object.getOwnPropertyDescriptor(PO.c,"duc");if(dd&&"value" in dd)PO.c.duc=-BAL.actDuc.poison;/* = a boot with this BAL */
   BAL.eff.j8.kpoisonCost=[B.kp,-28,-12][i]};
  let RP=0;const RP0=window.econRoadPay;if(RP0)window.econRoadPay=function(a){const b0=a.bac;try{return RP0.apply(this,arguments)}finally{RP+=b0-a.bac}};
  const clean=(a,t)=>{a.bac=2000;a.duc=60;t.bac=2000;t.duc=60;Q.length=0};
  const tap=(who,k,a,t)=>{clean(a,t);const fb=k==="kpoison"?0:actBac(k,a,t),fd=k==="slowpoison"?0:-ACT[k].c.duc;const b0=a.bac,d0=a.duc,sch=a.schemes||0;let r="";RP=0;
   try{r=ACT[k].f(a,t)}catch(e){r="ERR "+e.message}
   out.push({who,k,base:k==="slowpoison"?BAL.actBac.slowpoison:k==="poison"?BAL.actDuc.poison+"/"+BAL.poisonBac:BAL.eff.j8.kpoisonCost,t:t===S?"(her)":t.name,face:fb+"b "+fd+"đ",real:(b0-a.bac-RP)+"b "+(d0-a.duc)+"đ",road:RP,sniffed:/\(sniffed\)/.test(r||""),schemes:(a.schemes||0)-sch})};
  for(let i=0;i<3;i++){set(i);
   for(const k of ["slowpoison","poison","kpoison"]){for(const t of V.slice(0,5))tap("her",k,S,t);const a=V[0];for(const t of [S].concat(V.slice(1,3)))tap("npc",k,a,t)}}
  set(0);
  /* full face (the card's Tốn row = actCSee(actCAt): c at this pair + the jtruth/jcover deed-hook Đức, paid at runAct level outside the wrapper) through runAct, her
     (an NPC's runAct outside its own turn returns nothing in this harness; the NPC pay path is the ACT.f section above) */
  for(const k of ["slowpoison","poison","kpoison"]){const tg=[[S,V[0]],[S,V[1]],[S,V[2]],[S,V[3]]];for(const [a,t] of tg){clean(a,t);const CAt=typeof actCAt==="function"?actCAt:(k,a,t)=>Object.assign({},ACT[k].c,{bac:-actBac(k,a,t)}),CS=typeof actCSee==="function"?actCSee:(k,c)=>c;/* older builds (LIVE) */const c=CS(k,CAt(k,a,t))||{};/* the card printer: jecon actCAt (price at this pair) + actCSee */
   const fb=-(c.bac||0),fd=-(c.duc||0);const b0=a.bac,d0=a.duc;let r="";RP=0;try{r=runAct(a,t,k)}catch(e){r="ERR "+e.message}
   if(!/\(sniffed\)/.test(r||"")){out.push({skip:1,who:"her runAct",k,t:t.name,r:String(r||"").replace(/<[^>]+>/g,"").slice(0,120),real:(b0-a.bac)+"b "+(d0-a.duc)+"đ"});continue}
   out.push({who:(a===S?"her":"npc")+" runAct",k,base:"cur",t:t===S?"(her)":t.name,face:fb+"b "+fd+"đ",real:(b0-a.bac-RP)+"b "+(d0-a.duc)+"đ",road:RP,sniffed:/\(sniffed\)/.test(r||""),schemes:1})}}
  window.petSniff=SN0;if(RP0)window.econRoadPay=RP0;return out},MUT||"");
 let fail=0;console.log("| actor | act | BAL base | target | face Tốn (bạc/đức) | real taken (act part) | road paid apart | sniffed | ok |");console.log("|---|---|---|---|---|---|---|---|---|");
 for(const r of R.filter(r=>r.skip))console.log(`INFO not run (the act never reached its f in this harness, not a pet-sniff tap): ${r.k} → ${r.t}: «${r.r}» taken ${r.real}`);
 for(const k of ["slowpoison","poison","kpoison"])if(R.filter(r=>!r.skip&&r.k===k&&/runAct/.test(r.who)).length<2){console.log(`runAct ${k}: fewer than 2 taps ran → FAIL`);fail++}
 R=R.filter(r=>!r.skip);
 for(const r of R){const ok=r.sniffed&&r.face===r.real&&r.schemes===1;if(!ok)fail++;console.log(`| ${r.who} | ${r.k} | ${r.base} | ${r.t} | ${r.face} | ${r.real} | ${r.road} | ${r.sniffed?"yes":"NO"} | ${ok?"PASS":"FAIL"} |`)}
 const n=R.length;if(n<72){console.log(`only ${n} taps → FAIL`);fail++}
 for(const k of ["slowpoison","poison","kpoison"])console.log(`${k} face≠real: ${R.filter(r=>r.k===k&&r.face!==r.real).length} / ${R.filter(r=>r.k===k).length}`);
 if(errs.length)console.log("page errors:",errs.slice(0,4));console.log(fail?`RESULT FAIL ${fail}`:"RESULT PASS");await b.close();process.exit(fail?1:0)})().catch(e=>{console.error(e);process.exit(2)});
