/* f-origin: SHORT robot lives per origin (OD:L1485 restore; brief: «robot life sample per origin before/after: short lives, a few buổi each:
   start screen stats + first choices»). For every player origin × SEEDS seeds it starts a forced new life (same seeds on both builds), lets the
   sensible bot (dev/measure/inpage5.js + inty.js) play BUOI buổi, and records: the start stats, the stats after, rank, the first log lines
   (her first choices / results) and the bot's act counts.
   node dev/measure/forigin-life.js <index.html> <out.json> [SEEDS=3] [BUOI=8] */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const G=path.resolve(process.argv[2]),OUT=process.argv[3],SEEDS=+process.argv[4]||3,BUOI=+process.argv[5]||8,M=__dirname;
const K=['sac','tai','tamco','duc','suc','danh','sung','bac','th','hh','rank'];
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'});
 const p=await ctx.newPage();await p.route(/\.(webp|png|jpg|mp3|ogg)$/,r=>r.abort());const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
/* a FRESH page per life (a scene / overlay of the last life never blocks the next one) */
 const boot=async()=>{await p.goto('file://'+G);await p.waitForTimeout(700);await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(700);
  await p.evaluate(()=>document.querySelector('#slots button[data-new="1"]').click());await p.waitForTimeout(600);
  await p.evaluate(()=>{window.__realStart=start});
  await p.evaluate(fs.readFileSync(path.join(M,'inpage5.js'),'utf8'));await p.evaluate(fs.readFileSync(path.join(M,'inty.js'),'utf8'));
  await p.evaluate(()=>{start=function(){window.__forceOrigin=window.__myO;try{return window.__realStart()}finally{window.__forceOrigin=undefined}}})};
 await boot();
 const ks=await p.evaluate(()=>ORIGINS.map(o=>o.k).concat(Object.keys(ORIGIN_BR)));const out={};
 for(const k of ks){out[k]=[];for(let s=0;s<SEEDS;s++){await boot();
  const r=await p.evaluate(([k,s,K,BUOI])=>{try{store.set(NL_KEY,{seed:((s+11)*2654435761)>>>0||1,at:0})}catch(e){}window.__myO=k;window.__acts={};
   Q=[];start();const snap=()=>Object.fromEntries(K.map(x=>[x,x==='duc'&&typeof ducOf==='function'?ducOf(S):S[x]]));const st=snap();const L0=(S.logs||[]).length;
   window.__lifeB=0;let it=0;while(window.__lifeB<BUOI&&!S.dead&&it<4000){window.__bot.step('sens',1);it++}
   const strip=x=>String(typeof x==='string'?x:(x&&x.t)||'').replace(/<[^>]+>/g,'').slice(0,140);
   return{seed:s,road:S.st&&S.st.f14&&S.st.f14.road,start:st,after:snap(),buoi:window.__lifeB,dead:!!S.dead,it,acts:window.__acts,first:(S.logs||[]).slice(L0).slice(-12).map(strip)}},[k,s,K,BUOI]);
  out[k].push(r);process.stdout.write(k+s+' ')}}
 fs.writeFileSync(OUT,JSON.stringify({errs,out}));console.log('\nPAGEERR',errs.length,errs.slice(0,3));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
