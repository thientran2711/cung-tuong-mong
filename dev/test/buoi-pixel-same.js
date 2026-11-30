/* BUOI-PERF step 2 (MAIN 210): pixel-equal shots, old build vs new build, same save, same seed (law 9: a perf change inside kit parts must show NO visual change).
   usage: node dev/test/buoi-pixel-same.js <built root (new)> <old index.html> --save <save.json> [--dev fold,ipadAir] [--turns N] [--net <cdn cache dir>] [--shots <dir>]
   Per device and build: a fresh page loads the save (seeded Math.random, frozen clock), renders, then plays N buổi turns SYNCHRONOUSLY (nextBuoi, each card
   closed by its first open option) so no timer interleaves; after the board and after each turn it waits for the page to settle and takes a screenshot.
   PASS = every pair of shots byte-identical (else the differing pixel count is printed); shots are written outside git (--shots, default scratch). */
const {chromium}=require('playwright');const D=require('./lib/device');const http=require('http'),fs=require('fs'),path=require('path');
const A=process.argv.slice(2);const ROOT=path.resolve(A[0]);const OLD=A[1];const arg=(k,d)=>A.includes(k)?A[A.indexOf(k)+1]:d;
const SAVE=fs.readFileSync(arg('--save'),'utf8'),DEVS=arg('--dev','fold,ipadAir').split(','),TURNS=+arg('--turns',3),NETC=arg('--net',null),SH=arg('--shots','/tmp/buoi-pixel-same');
let VER='old';
const srvP=new Promise(res=>{const s=http.createServer((q,r)=>{const p=decodeURIComponent(new URL(q.url,'http://x').pathname);
 if(p==='/'||p==='/index.html'){r.setHeader('Content-Type','text/html; charset=utf-8');return fs.createReadStream(VER==='old'?OLD:path.join(ROOT,'index.html')).pipe(r)}
 const f=path.join(ROOT,p.replace(/^\/+/,''));if(!f.startsWith(ROOT+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end('nf')}fs.createReadStream(f).pipe(r)});
 s.listen(0,'127.0.0.1',()=>res({url:'http://127.0.0.1:'+s.address().port+'/',close:()=>s.close()}))});
const LOAD=sv=>{let s=987654321;window.__T=1796000000000;Date.now=()=>window.__T;Math.random=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 try{localStorage.setItem('ctm-notes-seen',CTM_NOTES[0].id)}catch(e){}/* the «Điều mới trong cung» notes pop on a timer when nothing else is up: not part of this check */localStorage.setItem(SK(3),sv);const d=loadSlot(3);SLOT=3;document.getElementById('title').hidden=true;deser(d);try{deal()}catch(e){}['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});render()};
const TURN=()=>{for(let j=0;j<40&&Q.length&&!S.dead;j++){const m=Q[0];try{if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()}catch(e){Q.shift()}}window.__T+=60000;try{nextBuoi()}catch(e){}};
(async()=>{const srv=await srvP;const b=await chromium.launch();fs.mkdirSync(SH,{recursive:true});let bad=0,n=0,errs=0;const out=[];
 for(const dev of DEVS){const shots={old:[],new:[]};
  for(const v of ['old','new']){VER=v;const ctx=await D.newDeviceContext(b,dev,{reducedMotion:'reduce'});
   if(NETC)await require('../measure/lib/cdn-cache').route(ctx,NETC);else await ctx.route(u=>!/^http:\/\/127\.0\.0\.1[:/]/.test(u.href)&&/^https?:/.test(u.href),r=>r.abort());
   const p=await ctx.newPage();p.on('pageerror',()=>errs++);const g=await D.openHost(p,srv.url,{timeout:120000});await g.waitForFunction(()=>window.__ctmBuilt===1&&typeof start==='function',null,{timeout:120000});
   await g.evaluate(LOAD,SAVE);for(let t=0;t<=TURNS;t++){if(t)await g.evaluate(TURN);await p.waitForTimeout(3500);const f=path.join(SH,`${dev}-${v}-${t}.png`);await p.screenshot({path:f});shots[v].push(f)}await ctx.close()}
  for(let t=0;t<=TURNS;t++){n++;const x=fs.readFileSync(shots.old[t]),y=fs.readFileSync(shots.new[t]);let d=0;
   if(!x.equals(y)){const pg=await b.newPage();d=await pg.evaluate(async([a,c])=>{const im=async s=>{const i=new Image();i.src='data:image/png;base64,'+s;await i.decode();const k=document.createElement('canvas');k.width=i.width;k.height=i.height;const q=k.getContext('2d');q.drawImage(i,0,0);return q.getImageData(0,0,i.width,i.height).data};
     const P=await im(a),Q2=await im(c);if(P.length!==Q2.length)return -1;let n=0;for(let i=0;i<P.length;i+=4)if(P[i]!==Q2[i]||P[i+1]!==Q2[i+1]||P[i+2]!==Q2[i+2])n++;return n},[x.toString('base64'),y.toString('base64')]);await pg.close()}
   if(d)bad++;out.push(`${dev} step ${t}: ${d?d+' px differ':'pixel-equal'}`)}}
 await b.close();srv.close();out.forEach(l=>console.log(l));console.log(`BUOI-PIXEL-SAME ${bad||errs?'FAIL':'PASS'} · ${n} shot pairs · ${bad} differ · page errors ${errs} · shots in ${SH}`);process.exit(bad||errs?1:0)})().catch(e=>{console.error(e);console.log('BUOI-PIXEL-SAME crashed: '+e.message);process.exit(1)});
