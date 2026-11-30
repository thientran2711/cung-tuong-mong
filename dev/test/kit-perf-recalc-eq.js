/* K-PERF-RECALC (KIT §106.4 / §106.5 / tabs kitPreRow): the marks that replaced the costly :has rules must equal what the old :has selectors match,
   at every moment. usage: node dev/test/kit-perf-recalc-eq.js <built root> --save <save.json> [--dev fold,ipadAir] [--turns 6]
   Per device: load the save (seeded), then each buổi turn + every main tab + each card on the way; after every step (and on each animation frame
   for 1 s after it) compare: body.kbh-<k> vs body.matches(':has(<KIT_BODYHAS[k]>)'), #panel .kpre-row vs #panel *:has(+ .kcattabs),*:has(+ .kinv),
   and under a veil: every running CSS animation inside a covered part has a .kcov-a host. PASS = 0 mismatches, 0 page errors. */
const {chromium}=require('playwright');const D=require('./lib/device');const http=require('http'),fs=require('fs'),path=require('path');
const A=process.argv.slice(2);const ROOT=path.resolve(A[0]);const arg=(k,d)=>A.includes(k)?A[A.indexOf(k)+1]:d;
const SAVE=fs.readFileSync(arg('--save'),'utf8'),DEVS=arg('--dev','fold,ipadAir').split(','),TURNS=+arg('--turns',6);
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p==='/')p='/index.html';const f=path.join(ROOT,p.replace(/^\/+/,''));
 if(!f.startsWith(ROOT+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end('nf')}if(f.endsWith('.html'))r.setHeader('Content-Type','text/html; charset=utf-8');fs.createReadStream(f).pipe(r)});
const PROBE=()=>{window.__EQ={n:0,bad:[]};const chk=tag=>{const E=window.__EQ;E.n++;const b=document.body;
  for(const k in KIT_BODYHAS){const want=b.matches(':has('+KIT_BODYHAS[k]+')'),got=b.classList.contains('kbh-'+k);if(want!==got&&E.bad.length<40)E.bad.push(tag+' kbh-'+k+' want '+want)}
  const P=document.getElementById('panel');if(P){const w=new Set(P.querySelectorAll('*:has(+ .kcattabs),*:has(+ .kinv)')),g=new Set(P.querySelectorAll('.kpre-row'));
   if(w.size!==g.size||[...w].some(e=>!g.has(e)))E.bad.length<40&&E.bad.push(tag+' kpre-row want '+w.size+' got '+g.size)}
  if(/\+1s$/.test(tag)&&document.documentElement.classList.contains('kcov'))for(const u of document.querySelectorAll('#game>.kcov-u'))for(const a of u.getAnimations({subtree:true})){
   if(!(a instanceof CSSAnimation)||a.playState!=='running')continue;const t=a.effect&&a.effect.target;if(!t||!t.classList.contains('kcov-a'))E.bad.length<40&&E.bad.push(tag+' running under veil '+a.animationName)}};
 window.__EQchk=chk;let f=0;const loop=()=>{chk('raf');if(++f<60)requestAnimationFrame(loop)};window.__EQburst=()=>{f=0;requestAnimationFrame(loop)}};
const LOAD=sv=>{let s=987654321;Math.random=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 try{localStorage.setItem('ctm-notes-seen',CTM_NOTES[0].id)}catch(e){}localStorage.setItem(SK(3),sv);const d=loadSlot(3);SLOT=3;document.getElementById('title').hidden=true;deser(d);try{deal()}catch(e){}try{render()}catch(e){}};
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+srv.address().port+'/';const b=await chromium.launch();let bad=[],n=0,errs=[];
 for(const dev of DEVS){const ctx=await D.newDeviceContext(b,dev);await ctx.route(u=>!/^http:\/\/127\.0\.0\.1[:/]/.test(u.href)&&/^https?:/.test(u.href),r=>r.abort());
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(dev+': '+e.message));const g=await D.openHost(p,url,{timeout:120000});await g.waitForFunction(()=>window.__ctmBuilt===1&&typeof start==='function',null,{timeout:120000});
  await g.evaluate(LOAD,SAVE);await g.evaluate(PROBE);
  const step=async(tag,fn)=>{try{await g.evaluate(fn)}catch(e){}await g.evaluate(t=>{__EQchk(t);__EQburst()},tag);await p.waitForTimeout(1200);await g.evaluate(t=>__EQchk(t+'+1s'),tag)};
  const tabs=await g.evaluate(()=>[...document.querySelectorAll('[data-tab]')].map(e=>e.dataset.tab).filter((v,i,a)=>v&&a.indexOf(v)===i).slice(0,12));
  for(let t=0;t<TURNS;t++){
   for(const tb of tabs)await step(dev+' t'+t+' tab '+tb,x=>{const e=document.querySelector(`[data-tab="${x}"]`);if(e)e.click()});
   for(let j=0;j<12;j++){const has=await g.evaluate(()=>Q.length>0&&!S.dead);if(!has)break;await step(dev+' t'+t+' card'+j,()=>{const m=Q[0];if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()})}
   await step(dev+' t'+t+' nextBuoi',()=>{nextBuoi()})}
  const E=await g.evaluate(()=>window.__EQ);n+=E.n;bad=bad.concat(E.bad.map(x=>dev+' '+x));await ctx.close()}
 await b.close();srv.close();bad.slice(0,30).forEach(l=>console.log('MISMATCH '+l));errs.slice(0,5).forEach(l=>console.log('PAGEERROR '+l));
 console.log(`KIT-PERF-RECALC-EQ ${bad.length||errs.length?'FAIL':'PASS'} · ${n} checks · ${bad.length} mismatches · page errors ${errs.length}`);process.exit(bad.length||errs.length?1:0)})().catch(e=>{console.error(e);process.exit(2)});
