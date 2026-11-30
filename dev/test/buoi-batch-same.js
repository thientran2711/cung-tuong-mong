/* BUOI-PERF step 2 (MAIN 210) equivalence test for the read-then-write batches (law 11 family: jscrv scrvLateBgs · j79 kitOdFitN · jksize kszListCols3 ·
   jph kitPhWaitMark line batch · j59 j59lay stage border).
   usage: node dev/test/buoi-batch-same.js <built root (new)> [--old-rev 3c0aca07] [--turns N] [--lives N] [--dev fold,ipadAir] [--net <cdn cache dir>]
   In ONE page of the new build, at EVERY call of a batched seat on the real game DOM: the OLD per-element code (copied from --old-rev by git show) runs
   first on the same DOM, its result is recorded and undone, then the new batch runs; the results must be equal (classes / marks / numbers it writes).
   jph + j59 (batch inside a frame callback): the game's own test hook (window.__kbpChk) checks that every box read first equals the box after the writes.
   Play: new lives (option-0 driver through the selection days), then N buổi turns as a player taps (one task per tap, frames between, every card closed).
   PASS = every check equal, 0 page errors. Last line = summary. */
const {chromium}=require('playwright');const D=require('./lib/device');const http=require('http'),fs=require('fs'),path=require('path'),{execSync}=require('child_process');
const A=process.argv.slice(2);const ROOT=path.resolve(A[0]);const arg=(k,d)=>A.includes(k)?A[A.indexOf(k)+1]:d;
const REV=arg('--old-rev','3c0aca07'),TURNS=+arg('--turns',8),LIVES=+arg('--lives',2),DEVS=arg('--dev','fold,ipadAir').split(','),NETC=arg('--net',null);
const gs=f=>execSync(`git -C ${JSON.stringify(ROOT)} show ${REV}:${f}`,{encoding:'utf8',maxBuffer:1<<26});
const cut=(src,a,b)=>{const i=src.indexOf(a);if(i<0)throw new Error('old source: no '+a);const j=src.indexOf(b,i+a.length);if(j<0)throw new Error('old source: no end '+b);return src.slice(i,j)};
const OLD=[cut(gs('dev/build/jscrv.js'),'function scrvLateBg(el){','/* WHITE-VEIL: the waiting ground').replace('function scrvLateBg(','window.OLD_scrvLateBg=function('),
 cut(gs('dev/build/j79.js'),'function kitOdFit1(b){','let kitOdRO=null').replace('function kitOdFit1(','window.OLD_kitOdFit1=function('),
 cut(gs('dev/build/jksize.js'),'function kszListCols3(root){','/* #82:').replace('function kszListCols3(','window.OLD_kszListCols3=function(')].join(';\n');
const srvP=new Promise(res=>{const s=http.createServer((q,r)=>{const p=decodeURIComponent(new URL(q.url,'http://x').pathname);
 const f=path.join(ROOT,(p==='/'?'index.html':p).replace(/^\/+/,''));if(!f.startsWith(ROOT+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end('nf')}
 if(/\.html$/.test(f))r.setHeader('Content-Type','text/html; charset=utf-8');fs.createReadStream(f).pipe(r)});s.listen(0,'127.0.0.1',()=>res({url:'http://127.0.0.1:'+s.address().port+'/',close:()=>s.close()}))});
/* in-page: wrap the three seats (old first, record, undo, new, compare) */
const WRAP=old=>{(0,eval)(old);const C=window.__kbpChk={};const st=k=>C[k]=C[k]||{n:0,bad:0,ex:[]};const bad=(k,m)=>{const s=st(k);s.bad++;if(s.ex.length<5)s.ex.push(m)};
 const n0=window.kszListCols3;window.kszListCols3=function(root){const F=[...(root||document).querySelectorAll('.kfacts')];const snap=F.map(f=>f.getAttribute('data-kcols'));
  const set=v=>F.forEach((f,i)=>{if(f.getAttribute('data-kcols')===v[i])return;if(v[i]==null)f.removeAttribute('data-kcols');else f.setAttribute('data-kcols',v[i])});
  window.OLD_kszListCols3(root);const o=F.map(f=>f.getAttribute('data-kcols'));set(snap);const r=n0.apply(this,arguments);const n=F.map(f=>f.getAttribute('data-kcols'));
  st('kszListCols3').n++;if(JSON.stringify(o)!==JSON.stringify(n))bad('kszListCols3',JSON.stringify(o)+' vs '+JSON.stringify(n));return r};
 const n1=window.kitOdFitN;window.kitOdFitN=function(list){const L=[...list];const kat=b=>b.querySelector('.kat');
  const take=()=>L.map(b=>({c:b.className,r:b.__kodRoom,t:b.__kodTxt,n:b.__kodN,w:(kat(b)||{}).__kodW}));const put=v=>L.forEach((b,i)=>{if(b.className!==v[i].c)b.className=v[i].c;/* only real changes: a no-op class write is a mutation record the late guard reacts to */b.__kodRoom=v[i].r;b.__kodTxt=v[i].t;b.__kodN=v[i].n;const k=kat(b);if(k)k.__kodW=v[i].w});
  const snap=take();for(const b of L)window.OLD_kitOdFit1(b);const o=take();put(snap);const r=n1.apply(this,arguments);const n=take();
  st('kitOdFitN').n+=L.length;L.forEach((b,i)=>{const a=o[i],z=n[i];const eq=a.c===z.c&&a.t===z.t&&a.w===z.w&&a.n===z.n&&((a.r==null&&z.r==null)||Math.abs(a.r-z.r)<1e-9);if(!eq)bad('kitOdFitN',JSON.stringify(a)+' vs '+JSON.stringify(z))});return r};
 const n2=window.scrvLateBgs;window.scrvLateBgs=function(els){const L=[...new Set(els)];const g=()=>(0,eval)('SCRV_GND');
  const take=()=>({e:L.map(e=>({c:e.className&&e.className.baseVal!=null?e.className.baseVal:e.className,b:e.__scrvB})),late:KIT_SCRV.stat.late,gnd:g(),css:document.documentElement.style.getPropertyValue('--kscrv-gnd')});
  const snap=take();for(const e of els)window.OLD_scrvLateBg(e);const o=take();
  L.forEach((e,i)=>{if(e.className&&e.className.baseVal!=null){if(e.className.baseVal!==snap.e[i].c)e.className.baseVal=snap.e[i].c}else if(e.className!==snap.e[i].c)e.className=snap.e[i].c;e.__scrvB=snap.e[i].b});KIT_SCRV.stat.late=snap.late;(0,eval)('SCRV_GND='+JSON.stringify(snap.gnd));
  {const de=document.documentElement.style;if(de.getPropertyValue('--kscrv-gnd')!==snap.css){if(snap.css)de.setProperty('--kscrv-gnd',snap.css);else de.removeProperty('--kscrv-gnd')}}
  const r=n2.apply(this,arguments);const n=take();st('scrvLateBgs').n+=L.length;if(JSON.stringify(o)!==JSON.stringify(n))bad('scrvLateBgs',JSON.stringify(o).slice(0,300)+' vs '+JSON.stringify(n).slice(0,300));return r}};
const NEWLIFE=()=>{try{localStorage.removeItem('hclh-opt')}catch(e){}SLOT=3;document.getElementById('title').hidden=true;for(let i=0;i<40;i++){if(i)try{store.set(NL_KEY,null)}catch(e){}start();if(!(S.origin&&S.origin.k==='cnv')&&!(window.isSrv&&isSrv()))break}
 ['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});return S.name};
const SETTLE=()=>{try{if(Q.length&&!S.dead){const m=Q[0];if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()}}catch(e){try{Q.shift()}catch(x){}}
 const n=document.getElementById('next');return (!!n&&!n.disabled&&!Q.length&&!S.dead)||!!(S&&S.dead)};
const PLAY=async turns=>{const task=f=>new Promise(r=>setTimeout(()=>{try{f()}catch(e){}r()},0));const fr=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 for(let t=0;t<turns&&!S.dead;t++){await task(()=>nextBuoi());await fr();await new Promise(r=>setTimeout(r,250));
  for(let j=0;j<40&&Q.length&&!S.dead;j++){await task(()=>{const m=Q[0];if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()});await fr();await new Promise(r=>setTimeout(r,250))}}
 await new Promise(r=>setTimeout(r,1500));return true};
(async()=>{const srv=await srvP;const b=await chromium.launch();const tot={};let errs=0;const ex=[];
 for(const dev of DEVS)for(let L=0;L<LIVES;L++){const ctx=await D.newDeviceContext(b,dev,{reducedMotion:'reduce'});
  if(NETC)await require('../measure/lib/cdn-cache').route(ctx,NETC);else await ctx.route(u=>!/^http:\/\/127\.0\.0\.1[:/]/.test(u.href)&&/^https?:/.test(u.href),r=>r.abort());
  const p=await ctx.newPage();const pe=[];p.on('pageerror',e=>pe.push(e.message));const g=await D.openHost(p,srv.url,{timeout:120000});await g.waitForFunction(()=>window.__ctmBuilt===1&&typeof start==='function',null,{timeout:120000});
  await g.evaluate(WRAP,OLD);
  for(let k=0;k<20;k++){await g.evaluate(()=>{try{store.set(NL_KEY,null)}catch(e){}});await g.evaluate(NEWLIFE);await g.waitForFunction(SETTLE,null,{polling:150,timeout:240000});if(!await g.evaluate(()=>!!S.dead))break}
  await g.evaluate(PLAY,TURNS);const C=await g.evaluate(()=>JSON.parse(JSON.stringify(window.__kbpChk||{})));
  for(const [k,v] of Object.entries(C)){const t=tot[k]=tot[k]||{n:0,bad:0};t.n+=v.n;t.bad+=v.bad;for(const e of (v.ex||[]))if(ex.length<12)ex.push(dev+' '+k+': '+e)}
  errs+=pe.length;console.log(`${dev} life ${L}: `+Object.entries(C).map(([k,v])=>`${k} ${v.n}/${v.bad} bad`).join(' · ')+` · page errors ${pe.length}`+(pe.length?' '+pe.slice(0,2).join(' | '):''));await ctx.close()}
 await b.close();srv.close();ex.forEach(e=>console.log('  BAD '+e));
 const bad=Object.values(tot).reduce((a,v)=>a+v.bad,0);const ok=bad===0&&errs===0&&Object.keys(tot).length>0;
 console.log(`BUOI-BATCH-SAME ${ok?'PASS':'FAIL'} · old ${REV} · ${DEVS.join('+')} × ${LIVES} lives × ${TURNS} turns · `+Object.entries(tot).map(([k,v])=>`${k} ${v.n} checked ${v.bad} bad`).join(' · ')+` · page errors ${errs}`);process.exit(ok?0:1)})().catch(e=>{console.error(e);console.log('BUOI-BATCH-SAME crashed: '+e.message);process.exit(1)});
