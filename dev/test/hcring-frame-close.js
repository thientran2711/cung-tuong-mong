/* hcring-frame-close (B-UNION-1, Foreman B ruling 02/12 ~14:22Z; law 3 «a dead card under the picker», law 11 whole family, law 12 Fold + iPad).
   The Hậu cung tab person picker (jhcring: kitRing.cur.hc, a .kscn.kring layer) must NEVER stay live over a frame. Found by coop thin-g week 3: the guest's
   «Tuần mới» card (#modal) was up WITH the picker still on screen. FAMILY = every frame that can open over a Hậu cung group tab while its picker is up:
     F1 event card (Q → showModal)      F4 RACE: a card shown while the picker is still OPENING (hcOpen async, before done() sets R.hc)
     F5 a card shown by the CLASS path only (#modal un-hidden while empty, the frame drawn into it later)
     F6 RACE: the card shows while kitRing.cur has no .hc yet and .hc lands AFTER (the old hidden-flip observer reads no picker → missed it; = thin-g wk 3)
     → per case: within 900 ms the picker is closed (no kitRing.cur.hc, no live .kscn.kring) and elementFromPoint at the centre of EVERY visible button
       of the card lands inside #modal (a real tap reaches it).
     F2 kit result card (#rtoast) and F3 kit notice (Tin báo) are TOASTS, not frames (a ring act's own result shows over the ring): the picker may stay,
       the toast must be ON TOP (elementFromPoint at its centre lands inside it).
   per tab (court · rv · staff), per device. No page error.
   usage: node dev/test/hcring-frame-close.js [index.html]   exit 1 on a FAIL  (run on the build WITHOUT the fix: F4 / F5 must FAIL) */
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');const boot=require('./kit-ring-boot.js');
const ROOT=path.resolve(__dirname,'../..');const FILE=process.argv[2]||'index.html';
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p==='/')p='/'+FILE;const f=path.join(ROOT,p);if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}fs.createReadStream(f).pipe(r)});
let fail=0;const rows=[];
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const b=await chromium.launch();
for(const [W,H] of [[755,1000],[1180,820]]){const dev=W<1000?'Fold':'iPad';
 const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,serviceWorkers:'block'});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e.message||e).slice(0,200)));
 await boot(p,{url:`http://127.0.0.1:${srv.address().port}/`,hold:1});
 await p.evaluate(()=>{window.__kringOff=0;try{kitRing.close(true)}catch(e){}Q.length=0;document.getElementById('modal').hidden=true});
 const pickerUp=()=>p.evaluate(()=>{const R=kitRing.cur;const L=document.querySelector('.kscn.kring.kring-live');return !!(R&&R.hc)||!!(L&&L.getClientRects().length&&getComputedStyle(L).visibility!=='hidden')});
 const openTab=async t=>{await p.evaluate(t=>{try{kitRing.close(true)}catch(e){}window.HCR&&(HCR.off={});Q.length=0;const M=document.getElementById('modal');M.hidden=true;M.className='modal';S.mg=null;tab=t;render()},t);
  for(let i=0;i<40;i++){await p.waitForTimeout(150);if(await p.evaluate(()=>!!(kitRing.cur&&kitRing.cur.hc)))return true}return false};
 const card=()=>p.evaluate(()=>{Q.push({t:'Tuần mới',d:'Một tuần mới bắt đầu.',opts:[{t:'Được',f:()=>{}},{t:'Để sau',f:()=>{}}]});showModal()});
 const CASES={
  F1:async()=>{await card()},
  F2:async()=>{await p.evaluate(()=>kitResultCard({title:'Kết quả',ok:true,rows:[{k:'note',label:'',items:['Một việc vừa xong.']}]}))},
  F3:async()=>{await p.evaluate(()=>kitNotice({line:'Tin trong cung: có người vừa được thăng phẩm.',force:1}))},
  F4:async()=>{await p.evaluate(()=>{try{kitRing.close(true)}catch(e){}HCR.off={};HCR.busy=0;HCR.open();Q.push({t:'Tuần mới',d:'Một tuần mới bắt đầu.',opts:[{t:'Được',f:()=>{}},{t:'Để sau',f:()=>{}}]});showModal()})},
  F5:async()=>{await p.evaluate(()=>{const M=document.getElementById('modal');/* un-hidden while empty and invisible, then the frame is drawn by class only */M.style.visibility='hidden';M.hidden=false});await p.waitForTimeout(200);
   await p.evaluate(()=>{const M=document.getElementById('modal');Q.push({t:'Tuần mới',d:'Một tuần mới bắt đầu.',opts:[{t:'Được',f:()=>{}},{t:'Để sau',f:()=>{}}]});const h=M.hidden;showModal();M.hidden=h;M.style.visibility=''})},
  F6:async()=>{await p.evaluate(()=>{const R=kitRing.cur,k=R.hc;delete R.hc;Q.push({t:'Tuần mới',d:'Một tuần mới bắt đầu.',opts:[{t:'Được',f:()=>{}},{t:'Để sau',f:()=>{}}]});showModal();setTimeout(()=>{R.hc=k},50)})}};
 for(const t of ['court','rv','staff'])for(const [k,fn] of Object.entries(CASES)){
  const up0=await openTab(t);if(!up0){rows.push({dev,tab:t,case:k,picker0:false,closed:'-',taps:'-',ok:'SKIP'});continue}
  await fn();await p.waitForTimeout(900);
  const up1=await pickerUp();
  const toast=k==='F2'||k==='F3';
  const taps=await p.evaluate(toast=>{const M=document.getElementById('modal');
   if(toast){const T=[...document.querySelectorAll('#rtoast,.knotice,.kntc,[class*="notice"],[class*="toast"]')].filter(x=>x.getClientRects().length&&getComputedStyle(x).visibility!=='hidden'&&x.offsetHeight>10);
    if(!T.length)return {n:0,hit:0,host:'none'};let hit=0;const miss=[];for(const x of T){const r=x.getBoundingClientRect();const e=document.elementFromPoint(r.left+r.width/2,r.top+Math.min(r.height/2,20));if(e&&x.contains(e))hit++;else miss.push((x.id||x.className)+'→'+(e?e.className||e.tagName:'null'))}return {n:T.length,hit,host:'toast',miss}}
   const host=(M&&!M.hidden&&M.getClientRects().length)?M:null;if(!host)return {n:0,hit:0,host:'none'};
   const bs=[...host.querySelectorAll('button')].filter(b=>b.getClientRects().length&&b.offsetParent!==null);let hit=0;const miss=[];
   for(const x of bs){const r=x.getBoundingClientRect();const e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);if(e&&host.contains(e))hit++;else miss.push((x.textContent||'').trim().slice(0,20)+'→'+(e?e.className||e.tagName:'null'))}
   return {n:bs.length,hit,host:host.id||host.className,miss:miss.slice(0,3)}},toast);
  const good=toast?(taps.n>0&&taps.hit===taps.n):(!up1&&taps.n>0&&taps.hit===taps.n);if(!good)fail++;
  rows.push({dev,tab:t,case:k,picker0:true,closed:!up1,taps:taps.n?`${taps.hit}/${taps.n}`:'-',ok:good?'ok':'FAIL',miss:taps.miss&&taps.miss.join(' | ')||''});
  await p.evaluate(()=>{Q.length=0;const M=document.getElementById('modal');M.hidden=true;M.className='modal';S.mg=null;document.querySelectorAll('.knotice').forEach(x=>x.remove())})}
 /* keeper 23: no polling while no picker is open — leave the Hậu cung tabs, the guard tick must stop */
 await p.evaluate(()=>{try{kitRing.close(true)}catch(e){}tab='act';render()});await p.waitForTimeout(1300);
 const armed=await p.evaluate(()=>!!(window.HCR&&HCR.armed&&HCR.armed()));if(armed)fail++;console.log(`${armed?'FAIL':'ok  '} ${dev} guard tick stopped once no picker is open (armed=${armed})`);
 if(errs.length){fail++;console.log(`FAIL ${dev} page errors: ${errs.slice(0,3).join(' || ')}`)}
 await ctx.close()}
console.table(rows);
await b.close();srv.close();console.log(fail?`HCRING-FRAME-CLOSE FAIL (${fail})`:'HCRING-FRAME-CLOSE PASS');process.exit(fail?1:0)})().catch(e=>{console.error(e);process.exit(2)});
