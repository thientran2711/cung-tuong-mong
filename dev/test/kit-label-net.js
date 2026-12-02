/* kit-label-net (K-LABEL-NET, FOREMAN D relay 01/12 ~04:20Z from EV-POP-CLAMP review/ev-pop-clamp; law 3 + 11): when ONE stat moves in two steps
   (Sức −20 then +8: two «apply» labels) the result card's NET label (src «card», −12) is the same change a second time → the top bar read −24 for a real −12.
   jstatfx kitStatFx: a «card» item whose dv = the SUM of ≥ 2 «apply» labels of that stat in the last 2.2 s is not flown again.
   Cases (every stat key of the top bar, both signs): two steps + net card → 2 labels (BAD = 3); kept as before: one step + same card (key dedup) → 1;
   two steps + a card that is NOT their sum → 3; a net card after 2.2 s → flies; a coin path unchanged.  usage: node dev/test/kit-label-net.js [root]   MUTATE=1 → the
   net rule off (LIVE form) → must FAIL. */
const {chromium}=require('./lib/dlgs-off').pw('off');const path=require('path');
const ROOT=path.resolve(process.argv[2]||path.join(__dirname,'../..'));const {serve,BASE}=require('./coop-serve.js');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1180,height:820}});await serve(ctx,ROOT);const p=await ctx.newPage();
 await p.goto(BASE,{waitUntil:'domcontentloaded',timeout:180000});await p.waitForFunction(()=>typeof kitStatFx==='function'&&typeof KSF==='object',null,{timeout:180000});
 const R=await p.evaluate(async MUT=>{try{quiet=false}catch(e){}window.__bot=0;const log=[];KSF.q.push=function(...a){log.push(...a.map(x=>x.k+':'+x.dv+':'+x.src));return Array.prototype.push.apply(this,a)};
  if(MUT){const f0=kitStatFx;window.__mut=1;KSF.ap=new Proxy({},{get:()=>[],set:()=>true})}
  const reset=()=>{KSF.seen={};KSF.ap=MUT?KSF.ap:{};log.length=0;KSF.q.length=0};const sl=t=>new Promise(r=>setTimeout(r,t));const out=[];
  for(const k of ['sung','danh','suc','bac','duc','sac','tai']){for(const [a1,a2] of [[-20,8],[5,4],[-3,-2]]){const net=a1+a2;
   reset();kitStatFx([{k,dv:a1}],{src:'apply'});kitStatFx([{k,dv:a2}],{src:'apply'});kitStatFx([{k,dv:net}],{src:'card'});out.push({c:`${k} ${a1}/${a2} + card ${net}`,n:log.filter(x=>x.startsWith(k+':')).length,want:2});
   reset();kitStatFx([{k,dv:a1}],{src:'apply'});kitStatFx([{k,dv:a2}],{src:'apply'});kitStatFx([{k,dv:net+1}],{src:'card'});out.push({c:`${k} ${a1}/${a2} + card ${net+1} (not the sum)`,n:log.filter(x=>x.startsWith(k+':')).length,want:3})}
   reset();kitStatFx([{k,dv:-7}],{src:'apply'});kitStatFx([{k,dv:-7}],{src:'card'});out.push({c:`${k} one step −7 + card −7`,n:log.filter(x=>x.startsWith(k+':')).length,want:1})}
  reset();kitStatFx([{k:'suc',dv:-20}],{src:'apply'});kitStatFx([{k:'suc',dv:8}],{src:'apply'});await sl(2400);kitStatFx([{k:'suc',dv:-12}],{src:'card'});out.push({c:'suc −20/+8, card −12 after 2.4 s',n:log.length,want:3});
  reset();kitStatFx([{k:'bac',dv:10}],{src:'coin'});kitStatFx([{k:'bac',dv:5}],{src:'apply'});kitStatFx([{k:'bac',dv:5}],{src:'apply'});kitStatFx([{k:'bac',dv:10}],{src:'card'});out.push({c:'bac coin +10 (same key as the net) + apply 5/5 + card 10',n:log.length,want:3});
  kitStatFxSkip();return out},!!process.env.MUTATE);
 let bad=0;console.log('| case | labels | want | verdict |\n|---|---|---|---|');for(const r of R){const ok=r.n===r.want;if(!ok)bad++;console.log(`| ${r.c} | ${r.n} | ${r.want} | ${ok?'ok':'BAD'} |`)}
 await b.close();console.log(bad?`KIT-LABEL-NET FAIL ${bad} of ${R.length}`:`KIT-LABEL-NET PASS ${R.length}`);process.exit(bad?1:0)})();
