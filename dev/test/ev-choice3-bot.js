/* EV-CHOICE3 robot sweep (law 2 ≤3 per card, law 11 whole game): the event bot player (dev/measure/inpage4.js, as dev/measure/evbot.js) plays real lives;
   EVERY choice card that reaches her (pid / pp / kit choice: j67 chapters, j68, j7, j70, j72, ky, festivals, world rounds …) is counted as she sees it
   (after jev3 ev3Fold, the draw path). FAIL = any card with more than BAL.ev3.max choices. Picker lists (a list of people / items to pick, m.kipOnly / kit pick)
   are not a matter with tiers and are listed apart.
   usage: node dev/test/ev-choice3-bot.js [steps=30] [seeds=3] [outjson]   (MUT=ev3off: the fold off → must FAIL) */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),http=require('http');
const STEPS=+(process.argv[2]||30),NS=+(process.argv[3]||3),OUTJ=process.argv[4]||'';
const ROOT=path.resolve(__dirname,'../..');const INP=fs.readFileSync(path.join(ROOT,'dev/measure/inpage4.js'),'utf8');
const HOOK='if(!sens)pickI=rpick(okIdx)[1];';if(!INP.includes(HOOK))throw new Error('inpage4 hook moved');
const INP2=INP.replace(HOOK,'{try{window.__ev3rec&&window.__ev3rec(m)}catch(e){}}'+HOOK);
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p==='/')p='/index.html';const f=path.join(ROOT,p);if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}fs.createReadStream(f).pipe(r)});
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const URL='http://127.0.0.1:'+srv.address().port+'/index.html?khost=0';const b=await chromium.launch();
 const ALL={};let cards=0,errs=[];
 for(let sd=1;sd<=NS;sd++){const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block',reducedMotion:'reduce'});
  await ctx.addInitScript(([s0,mut])=>{let s=s0*7919+12345;Math.random=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
   addEventListener('DOMContentLoaded',()=>{if(mut==='ev3off')try{BAL.ev3.on=false}catch(e){}})},[sd,process.env.MUT||'']);
  await ctx.route(/\.(webp|png|jpe?g|mp3|ogg|m4a|mp4|webm)(\?|$)/i,r=>r.abort());
  const p=await ctx.newPage();p.setDefaultTimeout(0);p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>window.__ctmBuilt===1&&typeof start==='function',null,{timeout:0});await p.waitForTimeout(1200);
  await p.evaluate(()=>{const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=3;window.__forceOrigin='tt'/* as evbot.js: a palace life, not the entry picker loop */;document.getElementById('title').hidden=true;start()});
  await p.waitForFunction(()=>typeof S!=='undefined'&&S&&S.name,null,{timeout:120000});await p.evaluate(()=>{document.querySelectorAll('#kroul,#kroulw').forEach(e=>e.remove())});
  await p.addScriptTag({content:INP2});
  await p.evaluate(()=>{window.__ev3={};window.__ev3n=0;window.__ev3rec=function(m){if(!m||!Array.isArray(m.opts)||!(m.pid||m.pp||(m.kit&&m.kit.kind==="choice")))return;if(m.opts.length<2)return;
   const x={opts:m.opts,mustChoose:m.mustChoose};if(typeof ev3Fold==="function")ev3Fold(x);const n=typeof ev3Count==="function"?ev3Count(x):x.opts.length;window.__ev3n++;const pick=!!(m.kipOnly||m.opts.some(o=>o&&o.ik!=null)||m.pick);
   const k=(m.pid||"")+"|"+String(m.t||"").replace(/<[^>]+>/g,"").slice(0,40);const r=window.__ev3[k]=window.__ev3[k]||{k,max:0,raw:0,n:0,pick,ex:null};r.n++;r.raw=Math.max(r.raw,typeof ev3Count==="function"?ev3Count(m):m.opts.length);if(n>r.max){r.max=n;r.ex=x.opts.map(o=>String(o.n||"").replace(/<[^>]+>/g,"").slice(0,50))}}});
  const t0=Date.now();for(let i=0;i<STEPS&&Date.now()-t0<(+process.env.SEEDMS||900000);i++){try{await p.evaluate(()=>window.__bot.step('sens',300))}catch(e){errs.push('step '+String(e.message).slice(0,100));break}}
  const R=await p.evaluate(()=>({m:window.__ev3,n:window.__ev3n}));cards+=R.n;for(const k in R.m){const a=ALL[k]=ALL[k]||{k,max:0,raw:0,n:0,pick:R.m[k].pick,ex:null};a.n+=R.m[k].n;a.raw=Math.max(a.raw,R.m[k].raw);if(R.m[k].max>a.max){a.max=R.m[k].max;a.ex=R.m[k].ex}}
  console.log(`seed ${sd}: cards ${R.n}, kinds >3 so far ${Object.values(ALL).filter(r=>r.max>3&&!r.pick).length}`);if(OUTJ)fs.writeFileSync(OUTJ,JSON.stringify(Object.values(ALL),null,1));
  await ctx.close()}
 await b.close();srv.close();const L=Object.values(ALL).sort((a,b)=>b.max-a.max);const big=L.filter(r=>r.max>3&&!r.pick),pk=L.filter(r=>r.max>3&&r.pick);
 console.log(`cards seen ${cards} · kinds ${L.length} · kinds >3 (raw, before fold) ${L.filter(r=>r.raw>3).length} · kinds >3 shown ${big.length} · pickers >3 ${pk.length} · page errors ${errs.length}`);
 for(const r of big)console.log(`  >3 ${r.k} shown ${r.max} (raw ${r.raw}, ×${r.n}): ${(r.ex||[]).join(' | ')}`);for(const r of pk)console.log(`  picker ${r.k} ${r.max}`);
 if(OUTJ)fs.writeFileSync(OUTJ,JSON.stringify(L,null,1));if(errs.length)console.log('errors',JSON.stringify(errs.slice(0,4)));
 const ok=big.length===0;console.log(ok?'ALL PASS':'FAILED');process.exit(ok?0:1)})().catch(e=>{console.error(e);process.exit(1)});
