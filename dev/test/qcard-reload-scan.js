/* qcard-reload-scan (review/b-qcard-reload, LAW 11 scan): which QUEUED CODE CARDS (a choice card whose options run code — opt.go closures —
   with no pid and no generator rk) are waiting when a STEP of time is written (Sang buổi / ngày / tuần / tháng / năm), and so are LOST on a true
   reload (jqsave: a step is written at once with the code cards left out; serQ keeps only pid / rk / data cards).
   Fault (reports/b-regate-save.md T1): «Khảo hạch tấn phong» exAsk (jexam.js) lost on a reload at a year flip.
   How: real lives (seeds × origins × devices) play buổi by buổi as a player (dev/test/save-boundary-reload.js helpers). At EVERY step, the
   instant the date changes, the cards open/waiting are listed (Q + SP13.L + EVHOLD); every one that is not saveable (jqSaveable false) is a
   code card the step write left out → it is recorded with the function that queued it (stack of the Q.push / Q.unshift that put it there).
   When a step had such a card, a TRUE reload → «Tiếp tục kiếp này» checks whether it came back (some modules remake their own card on load).
   Forced pass (SCAN_FORCE=1, default on): the windows that open these cards rarely in a short life are opened on purpose in one life per device
   (consort exam window → exAsk 1; serving-maid exam window → exAsk 2) and the step is taken with the card waiting.
   usage: node dev/test/qcard-reload-scan.js [page=index.html] [devices=fold,ipadAir] [seeds=1,2,3] [buoi=36]   env SCAN_ORIG=thd,cnv
   prints one row per code-card kind: title | queued by | steps seen | reload: back / LOST. exit 0 = no code card LOST. */
const {chromium}=require('./lib/dlgs-off').pw('tap')/* play bot: a side-line / road dialogue scene is tapped through like a player (lib/dlgs-off; LC44 restack of road-dialogue r1, law 11) */;const D=require('./lib/device');const fs=require('fs');
const [,,PAGE='index.html',DEVS='fold,ipadAir',SEEDS='1,2,3',BUOI='36']=process.argv;
const SBR=fs.readFileSync(__dirname+'/save-boundary-reload.js','utf8');
const H=eval(SBR.match(/const H=(`[\s\S]*?`);\n/)[1]);const seedInit=eval(SBR.match(/const seedInit=(seed=>\{[\s\S]*?\}\};)\n/)[1].replace(/;$/,''));
const ORIG=(process.env.SCAN_ORIG||'thd,cnv').split(',');
/* init: every card put in Q by push / unshift / splice remembers the function that queued it */
const HOOK=()=>{const W=new WeakMap();window.__qby=W;const site=()=>{const s=(new Error().stack||'').split('\n').slice(2).map(x=>x.trim());
  for(const x of s){const m=x.match(/^at (?:Object\.)?([\w$.]+) /);if(m&&!/^(Array|__|eval|Promise|async)/.test(m[1])&&!/^(Q|push|unshift|splice|tag|site)$/.test(m[1]))return m[1]}return '?'};
 const tag=a=>{try{if(typeof Q==='undefined'||!Array.isArray(Q))return;for(const m of a)if(m&&typeof m==='object'&&m.opts&&!W.has(m))W.set(m,site())}catch(e){}};
 const P=Array.prototype.push,U=Array.prototype.unshift,SP=Array.prototype.splice;
 Array.prototype.push=function(...a){try{if(typeof Q!=='undefined'&&this===Q)tag(a)}catch(e){}return P.apply(this,a)};
 Array.prototype.unshift=function(...a){try{if(typeof Q!=='undefined'&&this===Q)tag(a)}catch(e){}return U.apply(this,a)};
 Array.prototype.splice=function(...a){try{if(typeof Q!=='undefined'&&this===Q&&a.length>2)tag(a.slice(2))}catch(e){}return SP.apply(this,a)}};
const CODEJS=`(()=>{const t=m=>String(m&&(m.t||m.title||m.pid)||'').replace(/<[^>]+>/g,'').slice(0,48);const out=[];
 const L=[...Q.map(m=>['Q',m]),...(typeof SP13!=='undefined'?SP13.L.map(x=>['SP13',x.m]):[]),...(typeof EVHOLD!=='undefined'?EVHOLD.map(h=>['EVHOLD',h.m]):[])];
 for(const [w,m] of L){if(!m||!m.opts||!m.opts.length||m.nl)continue;if(typeof jqSaveable==='function'&&jqSaveable(m))continue;out.push({t:t(m),by:(window.__qby&&window.__qby.get(m))||'?',w,err:m.__rkErr||'',len:m.__rkLen||0})}return out})()`;
const ALLJS=`(()=>{const t=m=>String(m&&(m.t||m.title||m.pid)||'').replace(/<[^>]+>/g,'').slice(0,48);return [...Q,...(typeof SP13!=='undefined'?SP13.L.map(x=>x.m):[]),...(typeof EVHOLD!=='undefined'?EVHOLD.map(h=>h.m):[])].filter(m=>m&&m.opts&&m.opts.length&&!m.nl).map(t)})()`;
/* the step: tap «Sang …»; answer as a player until the date changes; from that instant nothing is answered (flipcards of save-unseen-lists) */
const STEPJS=`(async()=>{const sl=t=>new Promise(r=>setTimeout(r,t));const tap=()=>{used=BAL.time.khac;const n=document.getElementById('next');n.disabled=false;n.click()};
 const k0=__sbr.key();const b0=__sbr.busy;__sbr.busy=function(){if(__sbr.key()!==k0)throw 'flip';return b0.call(this)};
 tap();try{for(let i=0;i<240&&__sbr.key()===k0;i++){await __sbr.settle1();await sl(250);if(i%12===11&&__sbr.key()===k0&&!b0.call(__sbr))tap()}}catch(e){if(e!=='flip')throw e}finally{__sbr.busy=b0}
 for(let i=0;i<120&&((typeof SP13!=='undefined'&&SP13.nb)||__sbr.dawn()||!!document.querySelector('.kmov:not(.km-out) button,#kmrew button'));i++){
  if(__sbr.dawn()){const d=document.getElementById('dawn');const bt=[...d.querySelectorAll('button')].filter(x=>__sbr.vis(x));if(bt.length)bt[bt.length-1].click();else{d.classList.remove('on');d.hidden=true}}
  const sc=document.querySelector('.kmov:not(.km-out) button,#kmrew button');if(sc)sc.click();await sl(100)}
 await sl(600);return {k0,key:__sbr.key(),dead:!!S.dead}})()`;
/* forced windows (test setup only): open the exam window as exTick / exSrvOpen do, then the step is taken with the card waiting */
const FORCE={/* the window opens at the next tuần tick (exTick), exactly as in play: «Khảo hạch tấn phong» queued BY THE STEP */
 exam1:`(()=>{try{const e=exS(S);const k0=__sbr.key();const el=exElig;exElig=p=>p===S?__sbr.key()!==k0:el(p);e.pass=0;e.pend=0;e.w0=e.w1=null;e.cd=0;delete e.rem;return 'armed'}catch(x){return 'ERR '+x.message}})()`,
 /* the window's last tuần: the same card again (last=1) at the tuần tick */
 exam1last:`(()=>{try{const e=exS(S);const el=exElig;exElig=p=>p===S?true:el(p);e.pass=0;e.pend=0;e.to=e.to||(S.rank||0)+1;e.cd=0;const w=wk();e.w0=w;e.w1=w+1;delete e.rem;return 'armed'}catch(x){return 'ERR '+x.message}})()`};
async function life(b,dev,url,seed,orig,nB,force){const ctx=await D.newDeviceContext(b,dev,{serviceWorkers:'block'});await ctx.addInitScript(seedInit,seed);await ctx.addInitScript(HOOK);
 await ctx.route(/\.(webp|png|jpg|jpeg|mp3|ogg|m4a|mp4|webm)(\?|$)/,r=>r.abort());const p=await ctx.newPage();p.setDefaultTimeout(300000);const pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,160)));
 const open=async()=>{await D.openDirect(p,url);await p.waitForFunction(()=>typeof deser==='function'&&typeof start==='function'&&document.querySelector('#slots button'));await p.waitForTimeout(1200);await p.evaluate(H);
  await p.evaluate(()=>{for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}if(typeof kc2SelOn==='function')kc2SelOn=()=>false})};
 const rows=[];let reloads=0;
 try{await open();await p.evaluate(async o=>{__sbr.newLife(o);await __sbr.settle()},orig);
  for(let i=0;i<nB;i++){if(force&&i===0){const f=await p.evaluate(FORCE[force]);rows.push({forced:force,ok:f})}
   const st=await p.evaluate(STEPJS);if(st.dead)break;const code=await p.evaluate(CODEJS);
   if(code.length){let back=null;if(reloads<6){reloads++;const before=await p.evaluate(ALLJS);await p.reload({waitUntil:'domcontentloaded'});await open();
     const c=await p.evaluate(()=>{const x=document.querySelector('#slots button[data-load="1"]');if(x&&/Tiếp tục kiếp này/.test(x.textContent)){x.click();return true}return false});
     if(c){await p.waitForTimeout(2500);const after=await p.evaluate(ALLJS);back=code.map(x=>{const j=after.indexOf(x.t);if(j>=0){after.splice(j,1);return true}return false})}else back=code.map(()=>'NO-CONT');void before}
    code.forEach((x,j)=>rows.push(Object.assign({dev,seed,orig,step:st.k0+' → '+st.key,back:back?back[j]:'not reloaded'},x)))}
   await p.evaluate(async()=>{await __sbr.settle()})}}
 catch(e){rows.push({err:String(e&&e.message||e).slice(0,200),dev,seed,orig})}finally{await ctx.close()}
 return {rows,pe}}
(async()=>{const srv=await D.serveRoot();const b=await chromium.launch();const url=srv.url+PAGE;const all=[];const pes=[];
 const jobs=[];for(const dev of DEVS.split(','))for(const s of SEEDS.split(',').map(Number))for(const o of ORIG)jobs.push([dev,s,o,+BUOI,null]);
 if(process.env.SCAN_FORCE!=='0')for(const dev of DEVS.split(','))for(const f of Object.keys(FORCE))jobs.push([dev,1,'thd',8,f]);
 for(const [dev,s,o,n,f] of jobs){const r=await life(b,dev,url,s,o,n,f);all.push(...r.rows.map(x=>Object.assign(x,f?{force:f}:{})));pes.push(...r.pe.map(e=>dev+' s'+s+' '+o+': '+e));
  console.log(`life ${dev} s${s} ${o}${f?' force '+f:''}: ${r.rows.filter(x=>x.t).length} code card(s) at steps${r.rows.filter(x=>x.err).map(x=>' ERROR '+x.err).join('')}${r.rows.filter(x=>x.forced).map(x=>' forced='+x.ok).join('')}`)}
 const K={};for(const x of all.filter(x=>x.t)){const k=x.t.replace(/\d+/g,'#')+' | '+x.by;const o=K[k]=K[k]||{n:0,back:0,lost:0,un:0,where:new Set(),ex:[]};o.n++;if(x.back===true)o.back++;else if(x.back===false||x.back==='NO-CONT')o.lost++;else o.un++;o.where.add(x.w);if(o.ex.length<2)o.ex.push(`${x.dev} s${x.seed} ${x.orig}${x.force?' ['+x.force+']':''} ${x.step}`)}
 console.log('\n| code card (title) | queued by | list | at steps | reload: back | reload: LOST | not reloaded | example |\n|---|---|---|---|---|---|---|---|');
 for(const [k,o] of Object.entries(K).sort((a,b)=>b[1].lost-a[1].lost||b[1].n-a[1].n)){const [t,by]=k.split(' | ');console.log(`| ${t} | ${by} | ${[...o.where].join(',')} | ${o.n} | ${o.back} | ${o.lost} | ${o.un} | ${o.ex.join(' ; ')} |`)}
 const lost=Object.values(K).reduce((a,o)=>a+o.lost,0);
 console.log(`\nQCARD-SCAN ${lost?'LOST '+lost:'PASS: no code card lost'} · kinds ${Object.keys(K).length} · lives ${jobs.length} · page ${PAGE}${pes.length?' · pageerror '+pes.length+': '+pes.slice(0,3).join(' | '):''}`);
 await b.close();srv.close();process.exit(lost?1:0)})().catch(e=>{console.error(e);process.exit(2)});
