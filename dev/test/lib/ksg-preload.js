/* dev/test/lib/ksg-preload.js — KIT SIZE GUARD measuring hook (node -r). Wraps playwright so that a frame-case driver that already opens every
   frame kind (kit-conform.js / end-fit-scan.js, unchanged) measures every person figure on screen right before its own check reads the frame.
   Env: KSG_OUT (jsonl file, one row per figure), KSG_DEV (device label). The driver's `check` is the evaluate whose function holds KIT_BLOCK;
   the case name comes from its KC_V line («.. <name>»). */
const pw=require('playwright');const fs=require('fs');const M=require('./ksg-measure');
const OUT=process.env.KSG_OUT;let cur='?',seq=0;
const ol=console.log;console.log=function(){if(arguments[0]==='..'){cur=String(arguments[1]);return}return ol.apply(console,arguments)};
const wrapP=(p,vp)=>{const ev=p.evaluate.bind(p);let busy=false;const shot0=p.screenshot.bind(p);
 /* KSG_SHOTS=<dir>: one screen shot per measured frame (scratch only, never git) so a reviewer LOOKS at what the numbers say */
 const look=async(r,nm)=>{if(process.env.KSG_SHOTS&&r&&r.rows&&r.rows.length){try{fs.mkdirSync(process.env.KSG_SHOTS,{recursive:true});await shot0({path:process.env.KSG_SHOTS+'/'+vp+'-'+String(nm).replace(/[^\w.-]+/g,'_')+'.png'})}catch(e){}}};
 p.evaluate=async function(fn,arg){if(!busy&&typeof fn==='function'&&/KIT_BLOCK/.test(fn.toString())){busy=true;try{const r=await ev(M.MEASURE,{name:cur,seq:++seq});await look(r,cur);
   if(OUT&&r&&r.rows)for(const x of r.rows)fs.appendFileSync(OUT,JSON.stringify(Object.assign({dev:vp},x))+'\n')}catch(e){if(OUT)fs.appendFileSync(OUT,JSON.stringify({dev:vp,name:cur,err:String(e.message||e).slice(0,160)})+'\n')}busy=false}
  return ev(fn,arg)};
 /* a driver that LOOKS at a screen (kit-focus-fig.js …) is measured right before each of its screenshots; case = the shot name */
 const sh=p.screenshot.bind(p);p.screenshot=async function(o){if(!busy){busy=true;const nm='shot:'+String(o&&o.path||'').split('/').pop().replace(/\.png$/,'');try{const r=await ev(M.MEASURE,{name:nm,seq:++seq});if(OUT&&r&&r.rows)for(const x of r.rows)fs.appendFileSync(OUT,JSON.stringify(Object.assign({dev:vp},x))+'\n')}catch(e){}busy=false}return sh(o)};
 return p};
const L=pw.chromium.launch.bind(pw.chromium);
pw.chromium.launch=async function(){const b=await L.apply(null,arguments);const nc=b.newContext.bind(b);
 b.newContext=async function(o){const c=await nc.apply(null,arguments);const vp=o&&o.viewport?o.viewport.width+'x'+o.viewport.height:'?';const np=c.newPage.bind(c);/* ONE life on every build (unit vs LIVE): Math.random seeded (KSG_SEED, default 7) so the same cards / people / frames open; a unit that changes what opens shows as a new row, never a coin toss */
  await c.addInitScript(sd=>{let a=sd>>>0;Math.random=function(){a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}},+(process.env.KSG_SEED||7));
  if(process.env.KSG_MUT_CSS)await c.addInitScript(css=>{const f=()=>{if(!document.head)return setTimeout(f,20);const st=document.createElement('style');st.id='ksg-mutant';st.textContent=css;document.head.appendChild(st)};f()},process.env.KSG_MUT_CSS);/* KSG_MUTANT: a typed figure size, the guard must go RED */
  c.newPage=async function(){return wrapP(await np.apply(null,arguments),vp)};return c};return b};
