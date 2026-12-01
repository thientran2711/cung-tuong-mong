/* EV-POP-CLAMP (law 3 «after the tap the result names exactly what changed», law 11 whole family; Foreman D c4 order 01/12).
   The stat labels that fly after a change (kitStatFx, KIT §57.1) must equal the REAL change of the stat AFTER every clamp (0..100, sucCap, Bạc ≥ 0).
   Found: core apply (j1) popped the asked value before its clamp → a rise past the cap / a drop past the floor flew a number that never happened
   (j7-035 «Sức +5» at a full bar; j67 ALT67 «Nhờ người quen lo liệu, không dùng bạc» Sức −28 for a real −14 at the floor).
   Parts:
   (S) STATIC family: every j*.js place that flies a stat label (popNum / coinPop / kitStatFx). Each must be in KNOWN with the reason its number is the real Δ;
       a new caller FAILS until it is checked and added (the family stays closed).
   (A) CORE: in the page, for every top-bar stat (sung danh suc sac tai tamco duc bac) and the maid's Lòng: a plain change, a rise past the cap, a drop past
       the floor, Sức above sucCap — apply(o) with a real player's screen (__bot=0, quiet off); every label the kit queues (KSF.q) is summed per stat → == Δ.
   (T) REAL TAPS: a kit card whose option rises Sức past its cap / drops Bạc past 0 / a mixed fx, tapped with the MOUSE, Fold 755x1000 + iPad 1180x820.
   usage: node dev/test/pop-clamp-scan.js [outdir] [fold,ipadAir] [index.html]   env STUB_CDN=1 STUB_CDN_PNG=<1x1 png> (offline box)
   Mutation proof: run with the LIVE build as the 3rd arg (or MUT=prepop: the page's apply is wrapped back to the asked-value pop) → must FAIL. */
const {chromium}=require('playwright');const D=require('./lib/device');const http=require('http'),fs=require('fs'),path=require('path'),os=require('os');
const ROOT=path.resolve(__dirname,'../..');const OUT=process.argv[2]||fs.mkdtempSync(path.join(os.tmpdir(),'popc-'));const DEVS=(process.argv[3]||'fold,ipadAir').split(',');const IDX=process.argv[4]||'index.html';fs.mkdirSync(OUT,{recursive:true});
let fail=0,pass=0;const ok=(c,m)=>{if(c)pass++;else fail++;console.log((c?'ok   ':'FAIL ')+m)};
/* (S) static */
const KNOWN={
 'j1.js:apply':'core apply: pops at(k)−b0[k] after every clamp (this fix)',
 'j1.js:popNum':'the printer itself',
 'j11.js:coin':'feedback("coin",{n:S.bac−b}) from the j11 apply wrapper: the real Bạc rise (src coin; jstatfx shows one of apply / coin)',
 'j11.js:coinPop':'coinPop(n) printer',
 'j76.js:sleep':'«Ngủ một đêm»: g = min(sucCap, mid+…) − s0 = the real Sức gain',
 'jagknow.js:mat':'mat: d = S.mat − before, read after the call',
 'jfx.js:card':'kfNumbers: dv = S[k] − before[k] (result card)',
 'jfx.js:coin':'feedback coin passthrough / stipend KFX.pay = p.bac − b',
 'jstatfx.js:kit':'kit sample page buttons (no game state)'};
function staticScan(){const B=path.join(ROOT,'dev/build');const rows=[];for(const f of fs.readdirSync(B).filter(f=>/^j.*\.js$/.test(f))){const L=fs.readFileSync(path.join(B,f),'utf8').split('\n');
  L.forEach((l,i)=>{if(!/\b(popNum|coinPop|kitStatFx)\(/.test(l))return;if(/function (popNum|coinPop|kitStatFx)\(/.test(l)&&!/pops/.test(l))return;
   let key=null;if(f==='j1.js')key=/pops\.(map|forEach)/.test(l)?'j1.js:apply':/function popNum/.test(l)?'j1.js:popNum':null;
   else if(f==='j11.js')key=/k==="coin"/.test(l)?'j11.js:coin':/function coinPop/.test(l)?'j11.js:coinPop':null;
   else if(f==='j76.js')key=/popNum\("suc",g\)/.test(l)?'j76.js:sleep':null;else if(f==='jagknow.js')key=/popNum\("mat",d/.test(l)?'jagknow.js:mat':null;
   else if(f==='jfx.js')key=/src:"card"/.test(l)?'jfx.js:card':/coinPop/.test(l)?'jfx.js:coin':null;else if(f==='jstatfx.js')key=/onclick=|function kitStatFx|kitStatFx\(items/.test(l)?'jstatfx.js:kit':null;
   rows.push({f,line:i+1,key,txt:l.trim().slice(0,110)})})}return rows}
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p==='/')p='/'+IDX;const f=path.join(ROOT,p);if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}fs.createReadStream(f).pipe(r)});
(async()=>{
 const S0=staticScan();const unk=S0.filter(r=>!r.key||!KNOWN[r.key]);console.log('STATIC label callers:');for(const r of S0)console.log(`  ${r.f}:${r.line} ${r.key||'??'} — ${r.key&&KNOWN[r.key]||'UNCHECKED'}`);
 ok(S0.some(r=>r.key==='j1.js:apply')&&unk.length===0,`static: every label caller is a checked real-Δ path (${S0.length} sites, unchecked ${unk.map(r=>r.f+':'+r.line).join(' ')})`);
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));const b=await chromium.launch();
 for(const dev of DEVS){const ctx=await D.newDeviceContext(b,dev,{deviceScaleFactor:1});
  if(process.env.STUB_CDN){const PX=fs.readFileSync(process.env.STUB_CDN_PNG||path.join(os.tmpdir(),'px.png'));await ctx.route(/127\.0\.0\.1:\d+\/img\/.*\.(webp|png|jpe?g)/i,r=>r.fulfill({status:200,contentType:'image/png',body:PX}));await ctx.route(/workers\.dev\//,r=>/\.(webp|png|jpe?g|gif)(\?|$)/i.test(r.request().url())?r.fulfill({status:200,contentType:'image/png',body:PX}):r.fulfill({status:404,body:''}))}
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e.message).slice(0,160)));
  await D.openDirect(p,'http://127.0.0.1:'+srv.address().port+'/',{timeout:180000});await p.waitForFunction(()=>window.__ctmBuilt===1&&typeof start==='function',null,{timeout:180000});
  if(process.env.STUB_CDN)await p.evaluate(()=>{window.figFor=o=>o?'img/stub-fig.png':''});
  /* a fresh ranked consort's life (as ev-choice3-scan life0, short) */
  await p.evaluate(()=>{SLOT=3;document.getElementById('title').hidden=true;for(let i=0;i<30;i++){try{store.set(NL_KEY,null)}catch(e){}start();if(typeof S!=='undefined'&&S&&!(typeof isSrv==='function'&&isSrv())&&(S.rank|0)>=1)break}
   try{BAL.stp.on=0;BAL.evc.on=0}catch(e){}if(!S.maid){try{fillStaff(S,true)}catch(e){}const mm=(S.staff||[]).find(x=>x&&x.role!=="eunuch");if(mm)S.maid=mm}});
  await p.waitForTimeout(1500);await p.addStyleTag({content:'#kload,#klife,.modal.kload,#dawn,.kne,#kneov,#kroul,#kroulw,#kcourt,.kroul{display:none!important}'});
  if(process.env.MUT==='prepop')await p.evaluate(()=>{/* mutation: pop the ASKED value (the old behaviour) — the scan must FAIL */const a0=apply;apply=function(o){const q=quiet;quiet=true;let r;try{r=a0.apply(this,arguments)}finally{quiet=q}if(!quiet)for(const k in o)if(o[k]&&(NAMES[k]||k==="maid"))popNum(k,o[k],0);return r}});
  /* the recorder: every label the kit queues (not a dialog-wait re-queue) */
  await p.evaluate(()=>{window.__lab=[];const q=KSF.q;q.push=function(...a){try{for(const it of a)if(!it.wait)window.__lab.push({k:it.k,dv:+it.dv||0})}catch(e){}return Array.prototype.push.apply(this,a)}});
  /* (A) core sweep */
  const A=await p.evaluate(()=>{const R=[];const K=["sung","danh","suc","sac","tai","tamco","duc","bac","maid"];const get=k=>k==="maid"?S.maid.loyal:(S[k]||0);const set=(k,v)=>{if(k==="maid")S.maid.loyal=v;else S[k]=v};
   const cap=k=>k==="bac"?1e9:k==="suc"?sucCap(S):100;
   for(const k of K){if(k==="maid"&&!S.maid)continue;for(const [cs,start,dv] of [["plain",50,5],["plain−",50,-5],["past cap",cap(k)-2,10],["past floor",3,-10],["at cap",cap(k),4],["at floor",0,-4]]){if(k==="bac"&&/cap/.test(cs))continue;
     const st=Math.max(0,Math.min(start,cap(k)));set(k,st);const bt=window.__bot,qt=quiet;window.__bot=0;quiet=false;try{kitStatFxSkip();KSF.seen={}}catch(e){}window.__lab=[];const b=get(k);
     try{apply({[k]:dv})}catch(e){R.push({k,cs,err:String(e.message)});continue}finally{window.__bot=bt;quiet=qt}const d=get(k)-b;const lab=window.__lab.filter(x=>x.k===k).reduce((a,x)=>a+x.dv,0);R.push({k,cs,start:st,ask:dv,d,lab})}}
   /* Sức above sucCap (a direct write left it over the cap): any apply clamps it — the label must say what really moved */
   S.suc=Math.min(100,sucCap(S)+10);{const bt=window.__bot;window.__bot=0;quiet=false;try{kitStatFxSkip();KSF.seen={}}catch(e){}window.__lab=[];const b=S.suc;apply({suc:-3});window.__bot=bt;const d=S.suc-b;R.push({k:"suc",cs:"over sucCap",start:b,ask:-3,d,lab:window.__lab.filter(x=>x.k==="suc").reduce((a,x)=>a+x.dv,0)})}
   try{kitStatFxSkip()}catch(e){}return R});
  const bad=A.filter(r=>r.err||r.lab!==r.d);console.log(`${dev} core sweep (stat · case · start · asked → real Δ / labels):`);for(const r of A)console.log(`  ${r.lab!==r.d||r.err?'✗':'✓'} ${r.k} · ${r.cs} · ${r.start} · ${r.ask} → Δ ${r.d} / lab ${r.lab}${r.err?' ERR '+r.err:''}`);
  ok(A.length>40&&bad.length===0,`${dev} core apply: labels == real Δ after clamp (${A.length} cases, ${bad.length} wrong)`);
  /* (T) real taps on a kit card */
  const T=[];for(const [nm,fx,prep] of [["Sức past cap",{suc:12},"suc"],["Bạc past 0",{bac:-40},"bac"],["mixed",{suc:-6,danh:3,bac:-5},"mix"]]){
   const pos=await p.evaluate(([nm,fx,prep])=>{Q.length=0;if(prep==="suc")S.suc=sucCap(S)-3;if(prep==="bac")S.bac=25;if(prep==="mix"){S.suc=Math.min(sucCap(S),40);S.danh=50;S.bac=200}
     /* the kit draws a «poor» Bạc option disabled; the past-0 case is a cost she can pay (25) plus a rise of the floor test via a go */const o=prep==="bac"?{n:nm,fx:{bac:-25},go:()=>apply({bac:-15})}:{n:nm,fx};
     Q.unshift({t:"Thử nhãn",h:"<p>Thử</p>",opts:[o,{n:"Thôi",fx:{}}],mustChoose:true});window.__bot=0;quiet=false;try{kitStatFxSkip();KSF.seen={}}catch(e){}/* a player tap (jdayq holds a card the game posts while a view is up) */try{DQ.user=(DQ.user||0)+1}catch(e){}try{document.querySelectorAll('#kroul,#kroulw,#kpodov,.kmov,#kmrew').forEach(e=>e.remove());if(typeof kmBusy!=="undefined")kmBusy=false}catch(e){}showModal();try{DQ.user--}catch(e){}window.__lab=[];window.__b0={suc:S.suc,bac:S.bac,danh:S.danh};
     const btn=[...document.querySelectorAll('#modal .opt')].find(x=>x.offsetParent!==null&&+x.getAttribute('data-m')===0);if(!btn)return null;btn.scrollIntoView({block:'center'});const R=btn.getBoundingClientRect();return{x:R.x+R.width/2,y:R.y+R.height/2}},[nm,fx,prep]);
   if(!pos){T.push({nm,err:'no button'});continue}await p.mouse.click(pos.x,pos.y);await p.waitForTimeout(700);
   const gob=p.locator('.kpk-gob:visible');if(await gob.count()){const gb=await gob.first().boundingBox();if(gb)await p.mouse.click(gb.x+gb.width/2,gb.y+gb.height/2);await p.waitForTimeout(700)}
   T.push(await p.evaluate(nm=>{const b0=window.__b0,r={nm};for(const k of ["suc","bac","danh"]){r[k]={d:(S[k]||0)-b0[k],lab:window.__lab.filter(x=>x.k===k).reduce((a,x)=>a+x.dv,0)}}window.__bot=1;Q.length=0;try{showModal()}catch(e){}return r},nm))}
  for(const r of T)console.log(`  tap ${JSON.stringify(r)}`);const tb=T.filter(r=>r.err||["suc","bac","danh"].some(k=>r[k].d!==r[k].lab));
  ok(T.length===3&&tb.length===0&&T.some(r=>!r.err&&(r.suc.d||r.bac.d)),`${dev} real taps (mouse): labels == real Δ (${tb.map(r=>r.nm).join(' | ')})`);
  ok(errs.length===0,`${dev} no page errors ${JSON.stringify(errs.slice(0,3))}`);await ctx.close()}
 await b.close();srv.close();console.log(fail?`FAILED ${fail} (pass ${pass})`:`ALL PASS ${pass}`);process.exit(fail?1:0)})().catch(e=>{console.error(e);process.exit(2)});
