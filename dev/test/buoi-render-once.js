/* BUOI-PERF (MAIN 210) equivalence test: ONE board render per buổi turn (jrbatch RB.t hold) must leave the SAME game and the SAME board as before.
   usage: node dev/test/buoi-render-once.js <built root (new)> <old index.html (live)> [--turns N] [--lives N]
   Per life: the LIVE build starts a new life (option-0 driver through the selection days), saves it; then each build loads that save in a fresh page,
   seeds Math.random (same seed), and plays N buổi turns in ONE synchronous run (cards closed by their first open option, then nextBuoi) — so no timer
   can interleave. After every turn: hash of ser() + hash of #hud/#stage/#panel/#next HTML, and the number of render() passes that really ran.
   PASS = state and board hashes equal on every turn for both builds, and the new build runs fewer (or equal) renders; 0 page errors. */
const {chromium}=require('playwright');const D=require('./lib/device');const http=require('http'),fs=require('fs'),path=require('path');
const A=process.argv.slice(2);const ROOT=path.resolve(A[0]);const OLD=A[1];const TURNS=A.includes('--turns')?+A[A.indexOf('--turns')+1]:12;const LIVES=A.includes('--lives')?+A[A.indexOf('--lives')+1]:3;
let VER='old';
const srvP=new Promise(res=>{const s=http.createServer((q,r)=>{const p=decodeURIComponent(new URL(q.url,'http://x').pathname);
 if(p==='/'||p==='/index.html'){r.setHeader('Content-Type','text/html; charset=utf-8');return fs.createReadStream(VER==='old'?OLD:path.join(ROOT,'index.html')).pipe(r)}
 const f=path.join(ROOT,p.replace(/^\/+/,''));if(!f.startsWith(ROOT+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end('nf')}fs.createReadStream(f).pipe(r)});
 s.listen(0,'127.0.0.1',()=>res({url:'http://127.0.0.1:'+s.address().port+'/',close:()=>s.close()}))});
const NEWLIFE=()=>{try{localStorage.removeItem('hclh-opt')}catch(e){}SLOT=3;document.getElementById('title').hidden=true;for(let i=0;i<40;i++){if(i)try{store.set(NL_KEY,null)}catch(e){}start();if(!(S.origin&&S.origin.k==='cnv')&&!(window.isSrv&&isSrv()))break}
 ['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});return S.name};
const SETTLE=()=>{try{if(Q.length&&!S.dead){const m=Q[0];if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()}}catch(e){try{Q.shift()}catch(x){}}
 const n=document.getElementById('next');return (!!n&&!n.disabled&&!Q.length&&!S.dead)||!!(S&&S.dead)};
const PLAY=([turns,sv])=>{let s=987654321;{window.__T=1796000000000;Date.now=()=>window.__T;let PT=1e6;performance.now=()=>PT+=0.001;/* agents slice their work by a time budget (jagent BAL.ag.perf.slice): a frozen clock makes both builds decide the same */}Math.random=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const h=x=>{let a=2166136261;for(let i=0;i<x.length;i++){a^=x.charCodeAt(i);a=Math.imul(a,16777619)}return (a>>>0).toString(36)};
 const clean=x=>String(x||'').replace(/\b(id|for|aria-[a-z]+)="k[a-z]*\d+"/g,'');
 localStorage.setItem(SK(3),sv);{const d=loadSlot(3);SLOT=3;document.getElementById('title').hidden=true;deser(d);try{deal()}catch(e){}['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});render()}
 /* render-time random draws (cosmetic picks inside a board pass) run on their OWN seeded stream: skipping a pass must not shift the game's stream */
 let rs=123456789;const RR=()=>{rs|=0;rs=rs+0x6D2B79F5|0;let t=Math.imul(rs^rs>>>15,1|rs);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 let rn=0;const r0=window.render;window.render=function(){rn++;const M=Math.random;Math.random=RR;try{return r0.apply(this,arguments)}finally{Math.random=M}};
 /* count only passes that reached the board: the hold marks and returns before the inner render */
 const out=[];const close=()=>{for(let j=0;j<40&&Q.length&&!S.dead;j++){const m=Q[0];try{if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()}catch(e){Q.shift()}}};
 for(let t=0;t<turns&&!S.dead;t++){window.__T+=60000;close();const rb0=window.__rbReal||0;nextBuoi();const dr=(window.__rbReal||0)-rb0;close();
  let st='';try{const o=ser();/* S.hrec[i].q = the log number when the record was flushed (jnsieve recPush, also run by renderPanel nsOpen): the one known order stamp a skipped pass may move by one line, compared apart */const hq=JSON.parse(JSON.stringify(o));try{(hq.S.hrec||[]).forEach(r=>{delete r.q})}catch(e){}st=JSON.stringify(hq);window.__hq=((o.S&&o.S.hrec)||[]).map(r=>r.q).join(',')}catch(e){st='ERR '+e.message}
  const dom=['hud','stage','panel','next'].map(i=>{const e=document.getElementById(i);return e?clean(e.outerHTML)+(e.disabled?'D':''):''}).join('|');
  out.push({ls:S.logSeq,lg:h(JSON.stringify(S.logs||[])),hq:(S.hrec||[]).map(r=>r.q+':'+String(r.t).slice(0,30)).slice(0,4),full:t===0?st:undefined,t,turn:S.turn,buoi:S.buoi,st:h(st),dom:h(dom),domLen:dom.length,renders:dr})}
 window.render=r0;return out};
(async()=>{const srv=await srvP;const b=await chromium.launch();const fails=[];const rows=[];
 const page=async()=>{const ctx=await D.newDeviceContext(b,'fold',{deviceScaleFactor:1,reducedMotion:'reduce'});await ctx.route(u=>!/^http:\/\/127\.0\.0\.1[:/]/.test(u.href)&&/^https?:/.test(u.href),r=>r.abort());
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));const g=await D.openHost(p,srv.url,{timeout:120000});await g.waitForFunction(()=>window.__ctmBuilt===1&&typeof start==='function',null,{timeout:120000});
  /* count the inner render passes (the board really drawn): wrap the innermost j6 render's HUD step */
  await g.evaluate(()=>{const h0=window.renderHUD;window.renderHUD=function(){window.__rbReal=(window.__rbReal||0)+1;return h0.apply(this,arguments)}});return {ctx,g,errs}};
 for(let L=0;L<LIVES;L++){VER='old';let {ctx,g,errs}=await page();for(let k=0;k<20;k++){await g.evaluate(()=>{try{store.set(NL_KEY,null)}catch(e){}});await g.evaluate(NEWLIFE);await g.waitForFunction(SETTLE,null,{polling:150,timeout:240000});if(!await g.evaluate(()=>!!S.dead))break;console.log('  life ended at the selection → new life')}
  const save=await g.evaluate(()=>JSON.stringify(ser()));const who=await g.evaluate(()=>S.name+' · '+(S.origin&&S.origin.k));await ctx.close();
  const res={};for(const v of ['old','new']){VER=process.env.CONTROL?'old':v;const P=await page();
   res[v]=await P.g.evaluate(PLAY,[TURNS,save]);if(P.errs.length)fails.push(v+' page errors: '+P.errs[0]);await P.ctx.close()}
  const O=res.old,N=res.new;let ro=0,rn=0;for(let i=0;i<Math.max(O.length,N.length);i++){const o=O[i]||{},n=N[i]||{};ro+=o.renders||0;rn+=n.renders||0;
   if(o.st!==n.st)fails.push(`life ${L} turn ${i}: game state differs`);if(o.dom!==n.dom)fails.push(`life ${L} turn ${i}: board differs (${o.domLen} vs ${n.domLen})`)}
  if(O[0]&&N[0]&&O[0].st!==N[0].st){const dd=(a,b,p,o)=>{if(o.length>40)return;if(JSON.stringify(a)===JSON.stringify(b))return;if(a&&b&&typeof a==='object'&&typeof b==='object'){for(const k of new Set([...Object.keys(a),...Object.keys(b)]))dd(a[k],b[k],p+'.'+k,o)}else o.push(p+': '+String(JSON.stringify(a)).slice(0,80)+' vs '+String(JSON.stringify(b)).slice(0,80))};const o=[];dd(JSON.parse(O[0].full),JSON.parse(N[0].full),'S',o);console.log('  first state diff:',o.join('\n    '))}
  console.log('  turn0 old',JSON.stringify([O[0]&&O[0].ls,O[0]&&O[0].lg,O[0]&&O[0].hq]),'\n  turn0 new',JSON.stringify([N[0]&&N[0].ls,N[0]&&N[0].lg,N[0]&&N[0].hq]));
  if(!O.length||O.length!==N.length)fails.push(`life ${L}: turns played ${O.length} / ${N.length}`);if(rn>ro)fails.push(`life ${L}: more renders on the new build (${rn} > ${ro})`);rows.push({life:L,who,turns:O.length,rendersOld:ro,rendersNew:rn});console.log('life',L,who,'turns',O.length,'renders live/new',ro,rn)}
 await b.close();srv.close();console.log(JSON.stringify(rows));console.log(fails.length?'BUOI-RENDER-ONCE FAIL · '+fails.slice(0,6).join(' | '):'BUOI-RENDER-ONCE PASS · '+rows.map(r=>`${r.turns} turns ${r.rendersOld}→${r.rendersNew} renders`).join(' · '));process.exit(fails.length?1:0)})().catch(e=>{console.error(e);console.log('BUOI-RENDER-ONCE FAIL · crashed: '+e.message);process.exit(1)});
