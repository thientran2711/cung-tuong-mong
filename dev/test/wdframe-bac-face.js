/* D-DATA-CD unit (d) gate — law 4 (ONE CORE: every number from BAL) + law 3 (Tốn exact) for «Giá họa trộm đồ» (j92 giahoa → wdFrame).
   The face's Tốn is the target-priced bạc actBac("giahoa",a,t) (jecon econSchemePrice = BAL.actBac.giahoa × econSchemeMul); the tap pays it in two
   pieces: the jecon wrapper the part above the base, wdFrame the base itself. The base must be READ from BAL.actBac.giahoa, never typed.
   Check: move the ONE number (BAL.actBac.giahoa → 40/55/25, as a boot with that BAL would: the jecon base __c0 follows it) and tap:
     (her) ACT.giahoa.f(S,t) over every staged target: real Bạc taken == the face actBac(...) (the Tốn row),
     (NPC, law 1) wdFrame(v,t) straight from the jwd92b monthly plant: real Bạc taken == BAL.actBac.giahoa.
   usage: node dev/test/wdframe-bac-face.js <index.html> [mutation-js]   → RESULT PASS / RESULT FAIL n
   (offline build + every http(s) aborted = the D-box CDN 403 recipe) */
const {chromium}=require('playwright');const path=require('path');const [,,HTML,MUT]=process.argv;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block'});await ctx.route(/^https?:/,r=>r.abort());
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await p.goto('file://'+path.resolve(HTML),{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function',null,{timeout:60000});await sleep(2000);
 const R=await p.evaluate((MUT)=>{try{kitRoulette=function(){};kitReward=window.kitReward=function(){}}catch(e){}try{(window.KLIFE||LIFE).off=true}catch(e){}localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();for(let i=0;i<60&&isSrv();i++)start();window.__nlInner=0;
  document.getElementById('modal').hidden=true;Q.length=0;if(MUT)(0,eval)(MUT);
  const B0=BAL.actBac.giahoa,G=ACT.giahoa;const V=liveRivals(true).filter(x=>x!==S&&!x.out&&!x.coop&&x.alive!==false);const out=[];
  const clean=(a,t)=>{a.bac=2000;t.bac=2000;S.wdFrame=null;for(const x of [a,t]){x.frA92=null;x.frT92=null;x.inv=(x.inv||[]).filter(e=>!(e&&e.gh))}Q.length=0};
  for(const base of [B0,55,25]){BAL.actBac.giahoa=base;if(G.__c0)G.__c0.bac=-base;/* = a boot with this BAL (jecon copies c at load) */
   for(const t of V.slice(0,8)){clean(S,t);const face=actBac("giahoa",S,t);const b0=S.bac;let r="";try{r=G.f(S,t)}catch(e){r="ERR "+e.message}
    out.push({who:"her",base,t:t.name,face,real:b0-S.bac,ran:!!r})}
   const a=V[0];for(const t of [S].concat(V.slice(1,4))){clean(a,t);const b0=a.bac;let r="";try{r=wdFrame(a,t)}catch(e){r="ERR "+e.message}out.push({who:"npc",base,t:t===S?"(her)":t.name,face:base,real:b0-a.bac,ran:!!r})}}
  BAL.actBac.giahoa=B0;if(G.__c0)G.__c0.bac=-B0;return out},MUT||"");
 let fail=0;console.log("| actor | BAL.actBac.giahoa | target | face Tốn Bạc | real Bạc taken | ok |");console.log("|---|---|---|---|---|---|");
 for(const r of R){if(!r.ran)continue;const ok=r.face===r.real;if(!ok)fail++;console.log(`| ${r.who} | ${r.base} | ${r.t} | ${r.face} | ${r.real} | ${ok?"PASS":"FAIL"} |`)}
 const n=R.filter(r=>r.ran).length;if(n<12){console.log(`only ${n} taps ran → FAIL`);fail++}
 if(errs.length)console.log("page errors:",errs.slice(0,4));console.log(fail?`RESULT FAIL ${fail}`:"RESULT PASS");await b.close();process.exit(fail?1:0)})().catch(e=>{console.error(e);process.exit(2)});
