/* F-ODDS-LADDER (law 4 + law 7 + law 11; OD:L221 kept, VANPHONG l.66–68): two scales, one core each.
   1. chanceLvl reads BAL.odds.side and gives the SAME word as the old typed cuts (8/18/35/60) for every input (−20…200 step .01, NaN, null…).
   2. the HUD side-chance cells (Có thai (năm), Lật thẻ, Hiểm sinh nở) read the same words as before.
   3. the kit sample page / sample popups that typed old ladder words (Khá chắc, Chắc, Liều, Khó) now print KIT_ODDS words: no old word left on
      screen, the new word present (kit page §28.6h, §6.3 sample, jopic person card, kitPick demo; popups event · long · personopt · timed).
   Fold 755x1000 + iPad 1180x820; shots of the touched frames.   usage: node dev/test/f-odds-ladder.js <index.html> <outdir> */
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');const OUT=process.argv[3]||'/tmp';fs.mkdirSync(OUT,{recursive:true});
const OLD=/(^|[>"`\n·] ?)(Khá chắc|Chắc|Liều|Khó) · /;
(async()=>{const b=await chromium.launch();let fails=0;const res={};
 for(const [w,h] of [[755,1000],[1180,820]]){const pg=await (await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce',serviceWorkers:'block'})).newPage();
  const errs=[];pg.on('pageerror',e=>errs.push(e.message.slice(0,200)));await pg.route(/\.(mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
  await pg.goto('file://'+path.resolve(process.argv[2]),{waitUntil:'domcontentloaded'});await pg.waitForFunction(()=>typeof start==='function');await pg.waitForTimeout(2500);
  await pg.evaluate(()=>{try{localStorage.clear()}catch(e){}try{kitRoulette=function(){};const t=document.getElementById('title');if(t)t.hidden=true}catch(e){}SLOT=3;try{store.set(NL_KEY,null)}catch(e){}for(let i=0;i<60;i++){start();if(!isSrv())break}});
  await pg.waitForTimeout(2500);
  const core=await pg.evaluate(()=>{const f=[];const old=n=>n<=0?"Không có":n<8?"Rất thấp":n<18?"Thấp":n<35?"Vừa":n<60?"Cao":"Rất cao";
   const xs=[NaN,undefined,null,"",Infinity,-Infinity];for(let x=-20;x<=200;x+=0.01)xs.push(Math.round(x*100)/100);
   for(const x of xs){if(chanceLvl(x)!==old(x))f.push('chanceLvl '+x);if(chanceW(x)!==(x<=0?"không có khả năng":"khả năng "+old(x).toLowerCase()))f.push('chanceW '+x)}
   if(JSON.stringify(BAL.odds.side)!=="[8,18,35,60]")f.push('BAL.odds.side '+JSON.stringify(BAL.odds.side));
   const src=[...document.scripts].map(s=>s.text).join('\n');if(/n<8\?"Rất thấp"/.test(src))f.push('typed cuts left');
   S.preg=7;S.fake=0;const hud={con:seasonConcW(),dem:chanceLvl(nightCh()),birth:chanceLvl(Math.round(birthRisk(S)))};S.preg=0;
   return {f:f.slice(0,5),n:xs.length,hud}});
  const shots=[];const page=await pg.evaluate(()=>{document.querySelectorAll('.kmov,.kroul,#kroulw').forEach(e=>e.remove());const kl=document.getElementById('klife');if(kl)kl.hidden=true;Q.length=0;try{$("modal").hidden=true}catch(e){}
   kitSamplePage();const pg=document.getElementById('kitpage');return {open:!!(pg&&!pg.hidden)}});
  await pg.waitForTimeout(1500);
  /* kit page sections */
  const secs=[["kp-286h",/Gia thanh \+2/],["kp-opic",/Sai đi dò la/]];const kp={};
  for(const [nm,rx] of secs){const r=await pg.evaluate(rx=>{const RX=new RegExp(rx);const pg=document.getElementById('kitpage');const els=[...pg.querySelectorAll('*')].filter(e=>e.children.length<4&&RX.test(e.textContent)&&e.offsetHeight>0);
     const e=els[0];if(!e)return {found:false};e.scrollIntoView({block:'center'});const box=e.closest('section,.kpsec,.kps,div');const t=(box&&box.parentElement?box.parentElement:box).innerText;
     return {found:true,old:/(Khá chắc|Liều) · |(^|\n)Chắc · /.test(t),hasNew:/(Mong manh|Hiểm|Khó lường|Tùy duyên|Có cơ|Vững|Rất vững)/.test(t)}},rx.source);
   await pg.waitForTimeout(300);await pg.screenshot({path:`${OUT}/${nm}-${w}x${h}.jpg`,type:'jpeg',quality:65});kp[nm]=r}
  /* kitPick demo (jkpick: word KIT_ODDS[5]) */
  /* kitPick demo plaques show names only (the word field is data): check the field is KIT_ODDS, not typed; jksize frame-size fixture «Độ tin» likewise */
  kp.pick=await pg.evaluate(()=>{const b=document.querySelector('#kitpage [data-kpkd="2"]');if(!b)return {found:false};b.scrollIntoView({block:'center'});b.click();const src=[...document.scripts].map(s=>s.text).join('\n');
   return {found:true,hasNew:/word:KIT_ODDS\[5\]/.test(src)&&!/word:"Vững"/.test(src),fix63:/\["Độ tin",KIT_ODDS\[4\],"t"\]/.test(src)&&!/"Độ tin","Khá chắc"/.test(src)}});
  await pg.waitForTimeout(500);await pg.screenshot({path:`${OUT}/kp-pick-${w}x${h}.jpg`,type:'jpeg',quality:65});
  /* sample popups */
  const pops={};for(const k of ["event","long","personopt","timed"]){
   const r=await pg.evaluate(k=>{Q.length=0;try{$("modal").hidden=true}catch(e){}let ok=false;try{ok=kitPopSample(k)!==false}catch(e){return {err:e.message}}const m=document.getElementById('modal');const t=m&&!m.hidden?m.innerText:"";
     return {ok,open:!!t,old:/(Khá chắc|Liều|Khó) · |(^|\n)Chắc · /.test(t),hasNew:/(Mong manh|Hiểm|Khó lường|Tùy duyên|Có cơ|Vững|Rất vững)/.test(t),ovf:document.documentElement.scrollWidth>innerWidth+1}},k);
   await pg.waitForTimeout(700);if(k==="event"||k==="timed")await pg.screenshot({path:`${OUT}/pop-${k}-${w}x${h}.jpg`,type:'jpeg',quality:65});pops[k]=r;
   await pg.evaluate(()=>{try{closeModal()}catch(e){}try{$("modal").hidden=true}catch(e){}Q.length=0;const p=document.getElementById('kitpage');if(p)p.hidden=false})}
  const bad=[...core.f];for(const [k,v] of Object.entries(kp))if(!v.found||v.old||v.hasNew===false||v.fix63===false)bad.push('kitpage '+k+' '+JSON.stringify(v));
  for(const [k,v] of Object.entries(pops))if(v.err||!v.open||v.old||(!v.hasNew&&k!=="long"/* the 16-row list shows names; its rows' hint text is checked by «old» */)||v.ovf)bad.push('pop '+k+' '+JSON.stringify(v));
  if(errs.length)bad.push('errors '+errs.slice(0,2).join(' | '));if(bad.length)fails++;
  console.log(`${w}x${h} ${bad.length?'FAIL':'PASS'} inputs ${core.n} hud ${JSON.stringify(core.hud)} kit ${JSON.stringify(kp)} pops ${JSON.stringify(pops)} ${bad.join(' ; ')}`)}
 await b.close();console.log(fails?`FAIL ${fails}`:'PASS');process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(1)});
