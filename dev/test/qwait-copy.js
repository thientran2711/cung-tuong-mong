/* qwait-copy (coop-thin-g-relive-r1, law 11 — the card WAIT-FLAG family): a card that waits a moment before it shows (the visitor's face preload:
   jgreet «fc» ≤ 4 s, jdfv «df» ≤ BAL.df.faceWaitMs) must never stay hidden for ever because it was COPIED while it waited.
   Before: the wait lived on the card (m.__fcW / m.__dfWait = 1) and its only end was a timer bound to that one object; a copy (save + reload,
   the co-op seat queue / snapshot) kept «1» with no timer → every showModal returned at that gate (week-wait A1: host Q «Có người đến» + 2, #modal
   hidden, his week end held for ever). Now (j3 QWAIT) the wait lives with the live object only.
   Cases (solo page, the face URL never answers so the wait is real):
     1 the live card waits (hidden), then shows by itself within the wait bound
     2 a COPY made while the original waits (Object.assign) shows by itself within the bound
     3 an OLD-SAVE card that carries __fcW:1 / __dfWait:1 as data shows by itself within the bound
   usage: python3 dev/build/assemble.py && node dev/test/qwait-copy.js   Exit 1 on any FAIL. */
const {chromium}=require('playwright');const {serve,BASE}=require('./coop-serve.js');
const res=[];const ok=(c,m,x)=>{res.push(!!c);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x).slice(0,600):''));return !!c};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},deviceScaleFactor:1,reducedMotion:'reduce',serviceWorkers:'block'});
 await serve(ctx);await ctx.route('http://hang.local/**',()=>{}/* never answers: the face preload really waits */);
 const errs=[];let p=null;/* one fresh game per case: the queue gates drop a repeat visitor card in one game */
 const fresh=async()=>{if(p)await p.close();p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.setDefaultTimeout(120000);
  await p.goto(BASE,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof render==='function'&&typeof qWait==='function');await sleep(2500);
  await p.evaluate(()=>{const kl=document.getElementById('kload');if(kl)kl.remove();window.__forceOrigin='thd';SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;quiet=false;Q.length=0;deal();render()});await sleep(3000);
  /* seat 5 (law 11, the LIVE 6854d716 look-family root): the new life's own scene (#klife life-load, the dialog's klifewait) may still be up after
     the 3 s; the case's card must not be put under it (its showModal is held there, no face wait starts → «noWait»). Wait it out like a player */
  await p.waitForFunction(()=>!document.getElementById('klife')&&!document.getElementById('modal').classList.contains('klifewait'),null,{timeout:20000,polling:100}).catch(()=>{})};
 const put=(mode,ix)=>p.evaluate(([mode,ix])=>{try{kmReset()}catch(e){}document.querySelectorAll('.kmov').forEach(e=>e.remove());Q.length=0;const M=document.getElementById('modal');M.hidden=true;window.__e68off=1;
   const VV=liveRivals(true).filter(x=>!x.queen);let v=null,m=null;/* the first visitor whose face preload really starts (a card about a person the queue gates skip, or a face already cached, never waits): that wait is the case's precondition */
   for(let j=ix;j<VV.length&&!m;j++){v=VV[j];/* seat 5: a visitor already BESIDE her (jplrule plArrFix: «Người bên cạnh», no arrival, no face wait) is shown at once and then gates every later visitor card of this game — never the case's visitor (start positions are random) */if(typeof plWith==='function'&&plWith(v))continue;window.kitFigOf=()=>'http://hang.local/fig-'+v.id+'-'+Date.now()+'.webp';
   const c={t:'Có người đến',who:pv(v),stage:[v],h:`<p>${v.name} đến thăm.</p>`,opts:[{n:'Nhịn',fx:{duc:2},x:'giữ lễ',go:()=>{}}]};
   if(mode==='old')Object.assign(c,{__fcW:1,__dfWait:1});
   Q.length=0;M.hidden=true;Q.unshift(c);window.DQ&&(DQ.user=(DQ.user||0)+1);try{showModal()}finally{window.DQ&&DQ.user--}if(M.hidden&&qWait(c,'fc')===1)m=c;else if(mode==='old'&&!M.hidden&&Q[0]===c)m=c/* seat 3: case 3 needs only HER card in the queue — shown at once (no wait) or after the wait both prove the old-save flags are ignored (was: no visitor waited → no card → FAIL noWait) */}
   if(!m)return{hid0:false,noWait:VV.length};
   const r={hid0:M.hidden,fc:qWait(m,'fc')};
   if(mode==='copy'){const c=Object.assign({},m);Q[0]=c;window.DQ&&(DQ.user=(DQ.user||0)+1);try{showModal()}finally{window.DQ&&DQ.user--}r.copyHid=M.hidden;window.__qwc=c}
   window.__qwm=m;return r},[mode,ix]);
 const shown=(ms)=>p.waitForFunction(()=>!document.getElementById('modal').hidden&&Q[0]&&Q[0].t==='Có người đến',null,{timeout:ms,polling:200}).then(()=>true).catch(()=>false);
 {await fresh();const r=await put('live',1);ok(r.hid0&&r.fc===1,'1: the live visitor card waits for her face (hidden, wait «fc» 1)',r);ok(await shown(6500),'1: … and shows by itself within the wait bound')}
 {await fresh();const r=await put('copy',1);ok(r.copyHid,'2: a copy made while the original waits starts its own wait',r);
  ok(await shown(6500),'2: the COPY shows by itself within the wait bound (was: hidden for ever, its __fcW 1 had no timer)');
  ok(await p.evaluate(()=>Q[0]===window.__qwc),'2: the card on screen is the copy')}
 {await fresh();const r=await put('old',1);ok(await shown(6500),'3: an old-save card carrying __fcW:1 / __dfWait:1 as data shows by itself',r)}
 ok(!errs.length,'no page errors',errs.slice(0,3));
 const f=res.filter(x=>!x).length;console.log(`\n${res.length-f}/${res.length} ok`+(f?` — ${f} FAIL`:' — PASS'));await b.close();process.exit(f?1:0)})().catch(e=>{console.error(e);process.exit(2)});
