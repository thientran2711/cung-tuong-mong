/* BUOI-PERF (MAIN 210) like-for-like A/B: the SAME save played the SAME way on two builds, so a perf change is not hidden by what the turn holds
   (the buổi cost is driven by the cards a turn leaves: 0-card 1.4–2.4 s, 2-card 4–7 s on iPad CPU 4x — random lives make 5-run A/Bs noisy).
   usage: node dev/measure/buoi-replay-ab.js <built root (new)> <old index.html (live)> [--turns N] [--lives N] [--reps N] [--cpu N] [--dev ipadAir|fold]
   Per life: the LIVE build starts a new life (option-0 driver through the selection days) and saves it. Then, reps times alternating LIVE / new, a fresh
   page loads that save, seeds Math.random and freezes Date (same content on both builds), and plays N buổi turns as a player does: one task per tap
   (nextBuoi in a setTimeout), each card a turn leaves closed by its first open option in its own task, two frames painted between steps.
   Measured over the whole play (CDP Performance): TaskDuration, ScriptDuration, LayoutCount / LayoutDuration, RecalcStyleCount / RecalcStyleDuration,
   wall ms; plus board passes (j6 renderHUD) and a hash of ser() at the end (must match: same game on both builds, else the row is flagged).
   Output: one row per life (medians of the reps) + the pooled median delta. Nothing is gated; it is a measuring tool. */
const {chromium}=require('playwright');const D=require('../test/lib/device');const http=require('http'),fs=require('fs'),path=require('path');
const A=process.argv.slice(2);const ROOT=path.resolve(A[0]);const OLD=A[1];const arg=(k,d)=>A.includes(k)?A[A.indexOf(k)+1]:d;
const NETC=arg('--net',null);/* --net <cache dir>: CDN pictures through the disk cache (lib/cdn-cache.js), as a player's device with the SW cache */const TURNS=+arg('--turns',8),LIVES=+arg('--lives',3),REPS=+arg('--reps',2),CPU=+arg('--cpu',4),DEV=arg('--dev','ipadAir');
let VER='old';
const srvP=new Promise(res=>{const s=http.createServer((q,r)=>{const p=decodeURIComponent(new URL(q.url,'http://x').pathname);
 if(p==='/'||p==='/index.html'){r.setHeader('Content-Type','text/html; charset=utf-8');return fs.createReadStream(VER==='old'?OLD:path.join(ROOT,'index.html')).pipe(r)}
 const f=path.join(ROOT,p.replace(/^\/+/,''));if(!f.startsWith(ROOT+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end('nf')}fs.createReadStream(f).pipe(r)});
 s.listen(0,'127.0.0.1',()=>res({url:'http://127.0.0.1:'+s.address().port+'/',close:()=>s.close()}))});
const NEWLIFE=()=>{try{localStorage.removeItem('hclh-opt')}catch(e){}SLOT=3;document.getElementById('title').hidden=true;for(let i=0;i<40;i++){if(i)try{store.set(NL_KEY,null)}catch(e){}start();if(!(S.origin&&S.origin.k==='cnv')&&!(window.isSrv&&isSrv()))break}
 ['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});return S.name};
const SETTLE=()=>{try{if(Q.length&&!S.dead){const m=Q[0];if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()}}catch(e){try{Q.shift()}catch(x){}}
 const n=document.getElementById('next');return (!!n&&!n.disabled&&!Q.length&&!S.dead)||!!(S&&S.dead)};
const LOAD=sv=>{let s=987654321;window.__T=1796000000000;Date.now=()=>window.__T;{let PT=1e6;performance.now=()=>PT+=0.001}/* agents slice their work by a time budget (jagent BAL.ag.perf.slice): a frozen clock makes both builds decide the same (as buoi-render-once) */Math.random=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 localStorage.setItem(SK(3),sv);const d=loadSlot(3);SLOT=3;document.getElementById('title').hidden=true;deser(d);try{deal()}catch(e){}['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});render();
 const h0=window.renderHUD;window.__rp=0;window.renderHUD=function(){window.__rp++;return h0.apply(this,arguments)}};
const PLAY=async turns=>{const task=f=>new Promise(r=>setTimeout(()=>{try{f()}catch(e){}r()},0));const fr=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 let cards=0;for(let t=0;t<turns&&!S.dead;t++){window.__T+=60000;await task(()=>nextBuoi());await fr();
  for(let j=0;j<40&&Q.length&&!S.dead;j++){cards++;await task(()=>{const m=Q[0];if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()});await fr()}}
 await new Promise(r=>setTimeout(r,400));const h=x=>{let a=2166136261;for(let i=0;i<x.length;i++){a^=x.charCodeAt(i);a=Math.imul(a,16777619)}return (a>>>0).toString(36)};
 let st='';try{const o=JSON.parse(JSON.stringify(ser()));try{(o.S.hrec||[]).forEach(r=>{delete r.q})}catch(e){}st=h(JSON.stringify(o))}catch(e){st='ERR'}return {cards,passes:window.__rp,st,turn:S.turn,buoi:S.buoi}};
const med=a=>{a=a.slice().sort((x,y)=>x-y);return a.length?a[(a.length-1)>>1]:0};
(async()=>{const srv=await srvP;const b=await chromium.launch();const rows=[];
 const page=async()=>{const ctx=await D.newDeviceContext(b,DEV,{reducedMotion:'reduce'});if(NETC)await require('./lib/cdn-cache').route(ctx,NETC);else await ctx.route(u=>!/^http:\/\/127\.0\.0\.1[:/]/.test(u.href)&&/^https?:/.test(u.href),r=>r.abort());
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));const g=await D.openHost(p,srv.url,{timeout:120000});await g.waitForFunction(()=>window.__ctmBuilt===1&&typeof start==='function',null,{timeout:120000});return {ctx,p,g,errs}};
 for(let L=0;L<LIVES;L++){VER='old';let P=await page();for(let k=0;k<20;k++){await P.g.evaluate(()=>{try{store.set(NL_KEY,null)}catch(e){}});await P.g.evaluate(NEWLIFE);await P.g.waitForFunction(SETTLE,null,{polling:150,timeout:240000});if(!await P.g.evaluate(()=>!!S.dead))break}
  const save=await P.g.evaluate(()=>JSON.stringify(ser()));const who=await P.g.evaluate(()=>S.name+' · '+(S.origin&&S.origin.k));await P.ctx.close();
  const R={old:[],new:[]};for(let r=0;r<REPS;r++)for(const v of ['old','new']){VER=v;const Q=await page();const cdp=await Q.ctx.newCDPSession(Q.p);if(CPU>1)await cdp.send('Emulation.setCPUThrottlingRate',{rate:CPU});await cdp.send('Performance.enable');
   await Q.g.evaluate(LOAD,save);await new Promise(x=>setTimeout(x,1500));const gm=async()=>{const {metrics}=await cdp.send('Performance.getMetrics');const o={};for(const m of metrics)o[m.name]=m.value;return o};
   const m0=await gm();const t0=Date.now();const out=await Q.g.evaluate(PLAY,TURNS);const wall=Date.now()-t0;const m1=await gm();const d=k=>m1[k]-m0[k];
   R[v].push({wall,task:Math.round(d('TaskDuration')*1000),script:Math.round(d('ScriptDuration')*1000),lay:d('LayoutCount'),layMs:Math.round(d('LayoutDuration')*1000),rs:d('RecalcStyleCount'),rsMs:Math.round(d('RecalcStyleDuration')*1000),...out,errs:Q.errs.length});await Q.ctx.close()}
  const sum=v=>{const x=R[v];const o={};for(const k of ['wall','task','script','lay','layMs','rs','rsMs','passes','cards'])o[k]=med(x.map(y=>y[k]));o.st=[...new Set(x.map(y=>y.st))].join('/');o.errs=x.reduce((a,y)=>a+y.errs,0);return o};
  const row={life:L,who,old:sum('old'),new:sum('new')};row.same=row.old.st===row.new.st&&!row.old.st.includes('/');rows.push(row);
  console.log(`life ${L} ${who} · ${row.same?'same game':'GAME DIFFERS'} · cards ${row.old.cards}/${row.new.cards} · task ms ${row.old.task}→${row.new.task} · script ${row.old.script}→${row.new.script} · layout ${row.old.lay}/${row.old.layMs}ms→${row.new.lay}/${row.new.layMs}ms · style ${row.old.rs}/${row.old.rsMs}ms→${row.new.rs}/${row.new.rsMs}ms · passes ${row.old.passes}→${row.new.passes} · errors ${row.old.errs}/${row.new.errs}`)}
 await b.close();srv.close();const ok=rows.filter(r=>r.same).length?rows.filter(r=>r.same):rows.filter(r=>r.old.cards===r.new.cards);/* no same-game life: fall back to lives with the same cards count */const dl=k=>ok.length?Math.round(med(ok.map(r=>r.new[k]-r.old[k]))):0;
 console.log(JSON.stringify(rows));console.log(`BUOI-REPLAY-AB · ${rows.filter(r=>r.same).length}/${rows.length} lives same game · delta over ${ok.length} lives (same game, else same cards count) · median per-life delta new−live: task ${dl('task')} ms · script ${dl('script')} ms · layout ${dl('layMs')} ms · style ${dl('rsMs')} ms · passes ${dl('passes')}`)})().catch(e=>{console.error(e);console.log('BUOI-REPLAY-AB crashed: '+e.message);process.exit(1)});
