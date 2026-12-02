/* F-ODB-SWEEP proof (ONE CORE law 4, behaviour-identical): runs L lives × M months of monthTick() with a SEEDED Math.random and frozen
   clocks (the f-n22-omen.js harness), and records per month: a hash of ser(), and the running list of every roll() argument VALUE.
   Moving roll(30) → roll(BAL.odb.<file>.<key>) (=30) must give the very same roll values, the same outcomes and the same saves.
   Run on LIVE and on the branch; the two JSON lines must be equal (except build-only fields: none).
   COVER=1: also lists every BAL.odb key read during the run (coverage of the moved sites; changes nothing else).
   usage: node dev/test/f-odb-sweep.js <index.html> [lives] [months]   → one JSON line {lives:[{h:[…month hashes],rolls,rh}],errors} */
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:755,height:1000},reducedMotion:'reduce',serviceWorkers:'block'})).newPage();
 const errs=[];pg.on('pageerror',e=>errs.push(e.message.slice(0,200)));await pg.route(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
 await pg.goto('file://'+path.resolve(process.argv[2]),{waitUntil:'domcontentloaded'});await pg.waitForFunction(()=>typeof start==='function');await pg.waitForTimeout(2000);
 const L=+(process.argv[3]||6),M=+(process.argv[4]||36);
 const r=await pg.evaluate(([L,M,COVER])=>{try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;
  {const D0=Date;const D=function(...a){if(!(this instanceof D))return new D0(Date.now()).toString();return a.length?new D0(...a):new D0(Date.now())};D.prototype=D0.prototype;D.UTC=D0.UTC;D.parse=D0.parse;Date=D;window.Date=D}/* new Date() reads the frozen clock too */
  try{crypto.getRandomValues=function(arr){for(let i=0;i<arr.length;i++)arr[i]=Math.floor(Math.random()*256);return arr};crypto.randomUUID=()=>'00000000-0000-4000-8000-'+Math.floor(Math.random()*1e12).toString(16).padStart(12,'0')}catch(e){}
  const H=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(36)};
  const r0=roll;let RL=[];roll=function(o){RL.push(typeof o==='number'?Math.round(o*1e6)/1e6:String(o));return r0.apply(this,arguments)};
  const out=[];const SEEN={};if(COVER)for(const m in BAL.odb){const o=BAL.odb[m];BAL.odb[m]=new Proxy(o,{get(t,k){if(typeof k==='string')SEEN[m+'.'+k]=1;return t[k]}})}
  for(let life=0;life<L;life++){let a=0x9e3779b9+life*7919;{let tk=1.7e12;Date.now=()=>(tk+=1);const pn=performance;try{pn.now=()=>(tk+=1)-1.7e12}catch(e){}}
   Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
   for(let i=0;i<60;i++){start();if(!isSrv())break}Q.length=0;quiet=true;RL=[];
   const o={h:[],ex:[],rolls:0};
   for(let m=0;m<M&&!S.dead;m++){try{monthTick()}catch(e){o.ex.push(m+':'+String(e&&e.message).slice(0,120))}Q.length=0;
    let s;try{s=JSON.stringify(ser())}catch(e){s='ser-err '+e.message}o.h.push(H(s))}
   o.rolls=RL.length;o.rh=H(RL.join(','));o.dead=!!S.dead;out.push(o)}
  roll=r0;return COVER?{out,seen:Object.keys(SEEN)}:out},[L,M,!!process.env.COVER]);
 console.log(JSON.stringify({lives:r,errors:errs.slice(0,5)}));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
