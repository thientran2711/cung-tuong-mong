/* BUOI-PERF step 2 (MAIN 210): WHO forces the style recalcs / layouts of a buổi turn, and WHO dirtied them.
   usage: node dev/measure/buoi-force-trace.js <built root (new)> <old index.html> [--turns N] [--lives N] [--cpu N] [--dev ipadAir|fold] [--top N] [--save file] [--out dir]
   Same save on both builds (LIVE makes the life, as buoi-replay-ab.js: seeded Math.random, frozen Date / performance.now, one task per tap).
   A CDP trace (devtools.timeline + .stack) is taken over the N turns. Per build it prints:
     READERS  forced UpdateLayoutTree (style recalc) / Layout events grouped by the JS frame that forced them (count, ms)
     WRITERS  for each forced event, the style / layout invalidations (ScheduleStyleRecalculation / InvalidateLayout) since the previous one
              of that kind, grouped writer -> reader (count, ms of the forced events they caused, split evenly between the distinct writers)
     totals   forced vs frame (unforced) recalc / layout counts and ms.
   Nothing is gated; it is a measuring tool. --save writes the life's save so a later run can reuse it (--load file). */
const {chromium}=require('playwright');const D=require('../test/lib/device');const http=require('http'),fs=require('fs'),path=require('path');
const A=process.argv.slice(2);const ROOT=path.resolve(A[0]);const OLD=A[1];const arg=(k,d)=>A.includes(k)?A[A.indexOf(k)+1]:d;
const TURNS=+arg('--turns',8),LIVES=+arg('--lives',1),CPU=+arg('--cpu',4),DEV=arg('--dev','ipadAir'),TOP=+arg('--top',25),OUT=arg('--out',null),LOADF=arg('--load',null),SAVEF=arg('--save',null);
const ONLY=arg('--only','old,new').split(',');const NETC=arg('--net',null);/* --net <cache dir>: CDN pictures through the disk cache (lib/cdn-cache.js) */
let VER='old';
const srvP=new Promise(res=>{const s=http.createServer((q,r)=>{const p=decodeURIComponent(new URL(q.url,'http://x').pathname);
 if(p==='/'||p==='/index.html'){r.setHeader('Content-Type','text/html; charset=utf-8');return fs.createReadStream(VER==='old'?OLD:path.join(ROOT,'index.html')).pipe(r)}
 const f=path.join(ROOT,p.replace(/^\/+/,''));if(!f.startsWith(ROOT+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end('nf')}fs.createReadStream(f).pipe(r)});
 s.listen(0,'127.0.0.1',()=>res({url:'http://127.0.0.1:'+s.address().port+'/',close:()=>s.close()}))});
const NEWLIFE=()=>{try{localStorage.removeItem('hclh-opt')}catch(e){}SLOT=3;document.getElementById('title').hidden=true;for(let i=0;i<40;i++){if(i)try{store.set(NL_KEY,null)}catch(e){}start();if(!(S.origin&&S.origin.k==='cnv')&&!(window.isSrv&&isSrv()))break}
 ['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});return S.name};
const SETTLE=()=>{try{if(Q.length&&!S.dead){const m=Q[0];if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()}}catch(e){try{Q.shift()}catch(x){}}
 const n=document.getElementById('next');return (!!n&&!n.disabled&&!Q.length&&!S.dead)||!!(S&&S.dead)};
const LOAD=sv=>{let s=987654321;window.__T=1796000000000;Date.now=()=>window.__T;{let PT=1e6;performance.now=()=>PT+=0.001}Math.random=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 localStorage.setItem(SK(3),sv);const d=loadSlot(3);SLOT=3;document.getElementById('title').hidden=true;deser(d);try{deal()}catch(e){}['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});render();
 const h0=window.renderHUD;window.__rp=0;window.renderHUD=function(){window.__rp++;return h0.apply(this,arguments)}};
const PLAY=async turns=>{const task=f=>new Promise(r=>setTimeout(()=>{try{f()}catch(e){}r()},0));const fr=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 let cards=0;for(let t=0;t<turns&&!S.dead;t++){window.__T+=60000;await task(()=>nextBuoi());await fr();
  for(let j=0;j<40&&Q.length&&!S.dead;j++){cards++;await task(()=>{const m=Q[0];if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()});await fr()}}
 await new Promise(r=>setTimeout(r,400));const h=x=>{let a=2166136261;for(let i=0;i<x.length;i++){a^=x.charCodeAt(i);a=Math.imul(a,16777619)}return (a>>>0).toString(36)};
 let st='';try{const o=JSON.parse(JSON.stringify(ser()));try{(o.S.hrec||[]).forEach(r=>{delete r.q})}catch(e){}st=h(JSON.stringify(o))}catch(e){st='ERR'}return {cards,passes:window.__rp,st}};
const CATS=['devtools.timeline','disabled-by-default-devtools.timeline','disabled-by-default-devtools.timeline.stack','v8.execute'].concat(A.includes('--inv')?['disabled-by-default-devtools.timeline.invalidationTracking']:[]).concat(A.includes('--sel')?['disabled-by-default-blink.debug']:[]);/* --sel: CSS selector stats (time per selector in every style recalc) *//* --inv: per-node invalidations (who dirtied WHAT) in the --out json (key I) */
const fname=f=>f?((f.functionName||'(anon)')+':'+f.lineNumber):'(no js)';
/* the innermost frame that is not a generic helper (forEach callbacks keep their own name) */
const who=st=>{if(!st||!st.length)return null;return fname(st[0])};
const chain=st=>st&&st.length?st.slice(0,4).map(fname).join(' < '):'';
function analyse(ev){
 /* main thread of the game = thread with the most UpdateLayoutTree events */
 const cnt={};for(const e of ev)if(e.name==='UpdateLayoutTree'||e.name==='Layout')cnt[e.pid+':'+e.tid]=(cnt[e.pid+':'+e.tid]||0)+1;
 const main=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0];const E=ev.filter(e=>e.pid+':'+e.tid===main).sort((a,b)=>a.ts-b.ts);
 const open={};const ops=[];/* {kind,ts,dur,stack} */
 for(const e of E){const k=e.name==='UpdateLayoutTree'?'style':e.name==='Layout'?'layout':null;
  const elc=e=>{const a=e.args||{};return a.elementCount!=null?a.elementCount:(a.beginData&&a.beginData.dirtyObjects!=null?a.beginData.dirtyObjects:(a.endData&&a.endData.elementCount)||0)};
  if(k){if(e.ph==='X')ops.push({kind:k,ts:e.ts,dur:e.dur||0,el:elc(e),stack:(e.args&&e.args.beginData&&e.args.beginData.stackTrace)||null});
   else if(e.ph==='B'){open[k]={ts:e.ts,el:elc(e),stack:(e.args&&e.args.beginData&&e.args.beginData.stackTrace)||null}}
   else if(e.ph==='E'&&open[k]){ops.push({kind:k,ts:open[k].ts,dur:e.ts-open[k].ts,el:elc(e)||open[k].el||0,stack:open[k].stack});open[k]=null}continue}
  if(/InvalidationTracking$/.test(e.name)){const d=(e.args&&e.args.data)||{};ops.push({kind:'inv',ts:e.ts,dur:0,nm:e.name.replace('InvalidationTracking',''),node:d.nodeName||'',reason:d.reason||(d.invalidationSet&&'set')||'',sel:(d.invalidatedSelectors||[]).slice(0,3).join(' | ')||(d.invalidationList?JSON.stringify(d.invalidationList).slice(0,160):''),stack:d.stackTrace||null});continue}
  if(e.name==='ScheduleStyleRecalculation'||e.name==='InvalidateLayout'){const st=e.args&&e.args.data&&e.args.data.stackTrace;ops.push({kind:e.name==='InvalidateLayout'?'invL':'invS',ts:e.ts,dur:0,stack:st||null})}}
 const SEL={};for(const e of E){if(e.name!=='SelectorStats')continue;const T=(e.args&&(e.args.selector_stats||e.args.data&&e.args.data.selector_stats)||{}).selector_timings||[];for(const t of T){const x=SEL[t.selector]=SEL[t.selector]||{us:0,att:0,match:0,rej:0};x.us+=t['elapsed (us)']!=null?t['elapsed (us)']:(t.elapsed||0);x.att+=t.match_attempts||0;x.match+=t.match_count||0;x.rej+=t.fast_reject_count||0}}
 const tasks=E.filter(e=>e.name==='RunTask'&&e.ph==='X').map(e=>[e.ts,e.ts+(e.dur||0)]);ops.sort((a,b)=>a.ts-b.ts);let ti=0;for(const o of ops){while(ti<tasks.length&&tasks[ti][1]<o.ts)ti++;o.task=ti<tasks.length&&tasks[ti][0]<=o.ts?ti:-1}
 const R={style:{},layout:{}},W={style:{},layout:{}},T={style:{f:0,fms:0,u:0,ums:0},layout:{f:0,fms:0,u:0,ums:0}};const pend={style:new Set(),layout:new Set()};
 for(const o of ops){if(o.kind==='inv')continue;if(o.kind==='invS'){pend.style.add(who(o.stack)||'(no js)');continue}if(o.kind==='invL'){pend.layout.add(who(o.stack)||'(no js)');continue}
  const ms=o.dur/1000;const t=T[o.kind];const r=who(o.stack);
  t.el=(t.el||0)+(o.el||0);if(r){t.f++;t.fms+=ms;const x=R[o.kind][r]=R[o.kind][r]||{n:0,ms:0,el:0,ch:{}};x.n++;x.ms+=ms;x.el+=o.el||0;const c=chain(o.stack);x.ch[c]=(x.ch[c]||0)+1;
   const ws=[...pend[o.kind]];const share=ms/Math.max(1,ws.length);for(const w of ws){const key=w+'  ->  '+r;const y=W[o.kind][key]=W[o.kind][key]||{n:0,ms:0};y.n++;y.ms+=share}}
  else{t.u++;t.ums+=ms}
  pend[o.kind].clear()}
 const L=ops.filter(o=>o.kind!=='invL').map(o=>o.kind==='invS'?{k:'invS',ts:o.ts,task:o.task,c:chain(o.stack)}:o.kind==='inv'?{k:'inv',ts:o.ts,task:o.task,nm:o.nm,node:o.node,reason:o.reason,sel:o.sel,c:chain(o.stack)}:({k:o.kind,ts:o.ts,ms:+(o.dur/1000).toFixed(2),el:o.el||0,task:o.task,r:who(o.stack),c:chain(o.stack)}));
 return {R,W,T,L,SEL}}
async function trace(cdp){const chunks=[];let done;const fin=new Promise(r=>done=r);
 cdp.on('Tracing.dataCollected',d=>{for(const e of d.value)chunks.push(e)});cdp.on('Tracing.tracingComplete',()=>done());
 await cdp.send('Tracing.start',{traceConfig:{includedCategories:CATS,recordMode:'recordContinuously'},transferMode:'ReportEvents'});
 return async()=>{await cdp.send('Tracing.end');await fin;return chunks}}
const pr=(title,obj,top)=>{const rows=Object.entries(obj).sort((a,b)=>b[1].ms-a[1].ms).slice(0,top);console.log('  '+title);for(const [k,v] of rows)console.log(`    ${String(v.n).padStart(5)}  ${v.ms.toFixed(0).padStart(6)} ms`+(v.el!=null?`  ${String(v.el).padStart(7)} el`:'')+`  ${k}`+(v.ch?'\n             e.g. '+Object.entries(v.ch).sort((a,b)=>b[1]-a[1])[0][0]:''))};
(async()=>{const srv=await srvP;const b=await chromium.launch();
 const page=async()=>{const ctx=await D.newDeviceContext(b,DEV,{reducedMotion:'reduce'});if(NETC)await require('./lib/cdn-cache').route(ctx,NETC);else await ctx.route(u=>!/^http:\/\/127\.0\.0\.1[:/]/.test(u.href)&&/^https?:/.test(u.href),r=>r.abort());
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));const g=await D.openHost(p,srv.url,{timeout:120000});await g.waitForFunction(()=>window.__ctmBuilt===1&&typeof start==='function',null,{timeout:120000});return {ctx,p,g,errs}};
 const all=[];
 for(let L=0;L<LIVES;L++){let save;
  if(LOADF&&L===0)save=fs.readFileSync(LOADF,'utf8');else{VER='old';const P=await page();for(let k=0;k<20;k++){await P.g.evaluate(()=>{try{store.set(NL_KEY,null)}catch(e){}});await P.g.evaluate(NEWLIFE);await P.g.waitForFunction(SETTLE,null,{polling:150,timeout:240000});if(!await P.g.evaluate(()=>!!S.dead))break}
   save=await P.g.evaluate(()=>JSON.stringify(ser()));await P.ctx.close();if(SAVEF)fs.writeFileSync(SAVEF+(L?'.'+L:''),save)}
  for(const v of ONLY){VER=v;const Q=await page();const cdp=await Q.ctx.newCDPSession(Q.p);if(CPU>1)await cdp.send('Emulation.setCPUThrottlingRate',{rate:CPU});
   await Q.g.evaluate(LOAD,save);await new Promise(x=>setTimeout(x,1500));const stop=await trace(cdp);const t0=Date.now();const out=await Q.g.evaluate(PLAY,TURNS);const wall=Date.now()-t0;const ev=await stop();
   const a=analyse(ev);all.push({life:L,v,out,wall,T:a.T});
   console.log(`\n=== life ${L} · ${v} · cards ${out.cards} · passes ${out.passes} · state ${out.st} · wall ${wall} ms · errors ${Q.errs.length}`);
   for(const k of ['style','layout']){const t=a.T[k];console.log(` ${k.toUpperCase()}: forced ${t.f} / ${t.fms.toFixed(0)} ms · frame ${t.u} / ${t.ums.toFixed(0)} ms · elements ${t.el||0}`);pr('READERS (forced, by innermost JS frame)',a.R[k],TOP);pr('WRITER -> READER',a.W[k],TOP)}
   if(Object.keys(a.SEL).length){const S=Object.entries(a.SEL).sort((p,q)=>q[1].us-p[1].us);const tot=S.reduce((x,y)=>x+y[1].us,0);console.log(` SELECTORS: ${S.length} selectors · ${(tot/1000).toFixed(0)} ms matching`);for(const [k,v] of S.slice(0,TOP))console.log(`    ${(v.us/1000).toFixed(1).padStart(7)} ms  att ${String(v.att).padStart(8)}  match ${String(v.match).padStart(7)}  ${k.slice(0,200)}`)}
   if(OUT){fs.mkdirSync(OUT,{recursive:true});fs.writeFileSync(path.join(OUT,`force-${L}-${v}.json`),JSON.stringify(a))}
   await Q.ctx.close()}}
 await b.close();srv.close();console.log('\nBUOI-FORCE-TRACE '+all.map(x=>`L${x.life}/${x.v}: cards ${x.out.cards} st ${x.out.st} style f${x.T.style.f}/${x.T.style.fms.toFixed(0)}ms u${x.T.style.u}/${x.T.style.ums.toFixed(0)}ms layout f${x.T.layout.f}/${x.T.layout.fms.toFixed(0)}ms u${x.T.layout.u}/${x.T.layout.ums.toFixed(0)}ms`).join(' | '))})().catch(e=>{console.error(e);console.log('BUOI-FORCE-TRACE crashed: '+e.message);process.exit(1)});
