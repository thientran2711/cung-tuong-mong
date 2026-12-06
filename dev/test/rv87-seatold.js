/* RV-E2-87 probe (T15 review): a re-begin right after a lost seatok (page ssv < server version, room told msv) — the T15 flush pushes the full seat copy with the stale ssv → server "seatold" lands AFTER begin cleared seatOld → seat copy frozen for the week. usage: node dev/test/rv87-seatold.js [outdir] [workerURL]; LIVE: act lost (T15) but seat ok; T15 1683d61e: act kept but seatOld sticky. */
/* coop-t15-flush (T15, E2-COOP-1): an act made less than ~1 s before a re-begin (socket drop → rejoin → COOP "start" on a page that is still
   playing) must survive. usage: node dev/test/coop-t15-flush.js [outdir] [workerURL]
   Each seat: mark her person (Danh +7, one more khắc) + render(), then re-begin after DT ms (the lobby's own COOP "start" payload).
   R1 DT=150 (inside the 1 s rolling-copy window: LIVE c3f55244 loses it) · R2 DT=1600 (control, kept on both builds) · no page error. */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const {serve,BASE}=require('./coop-serve.js');
const OUT=path.resolve(process.argv[2]||path.join(__dirname,'../../.tmp/coop-t15'));fs.mkdirSync(OUT,{recursive:true});
const WURL=process.argv[3]||'https://ctm-coop.victoria-tntt.workers.dev';
const res=[];const ok=(c,m,x)=>{res.push([!!c,m]);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x):''))};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const DCL={waitUntil:'domcontentloaded'};
async function mk(b,name,vp){const ctx=await b.newContext({viewport:{width:vp[0],height:vp[1]},deviceScaleFactor:vp[2],hasTouch:true,isMobile:vp[0]<1100,reducedMotion:'reduce'});
  await serve(ctx);await ctx.addInitScript(([u,w])=>{window.COOP_URL=u;if(w)try{localStorage.setItem('ctm-thin',String(w))}catch(e){}},[WURL,process.env.THIN?+process.env.THIN:0]);/* T15-r2: THIN=<level> asks for that thin room level (old paths below 13); none = the build default (N14h: 13) */
  const o={ctx,name,errs:[],asleep:false};
  /* o.asleep (case W): the device sleeps like a locked phone: frames dropped both ways, the socket never closed by the server side,
     and new sockets fail until it wakes (coop-sleep.js pattern) */
  await ctx.routeWebSocket(/\/api\/room\/[A-Za-z0-9]{4}\/ws/,ws=>{if(o.asleep){ws.close({code:1011,reason:'asleep'});return}const srv=ws.connectToServer();
    ws.onMessage(m=>{if(!o.asleep)try{srv.send(m)}catch(e){}});srv.onMessage(m=>{if(!o.asleep)try{ws.send(m)}catch(e){}});
    let pc=false;ws.onClose((c,r)=>{pc=true;try{srv.close({code:c,reason:r})}catch(e){}});srv.onClose((c,r)=>{if(pc||!o.asleep)try{ws.close({code:c,reason:r})}catch(e){}})});o.page=async()=>{const p=await ctx.newPage();await require('./lib/kopts').install(p);p.setDefaultTimeout(30000);p.setDefaultNavigationTimeout(120000);
    p.on('pageerror',e=>o.errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|favicon|navigator.vibrate|WebSocket/.test(m.text()))o.errs.push('console: '+m.text())});o.p=p;return p};return o}
async function until(o,fn,arg,ms=30000){try{await o.p.waitForFunction(fn,arg,{timeout:ms,polling:250});return true}catch(e){return false}}
async function tapText(o,re,ms=8000){const t0=Date.now();while(Date.now()-t0<ms){const h=await o.p.evaluateHandle(src=>{const R=new RegExp(src);
  return [...document.querySelectorAll('button,a,[role=button]')].find(b=>b.offsetParent!==null&&!b.disabled&&R.test(b.textContent.trim()))||null},re.source);
  const el=h.asElement();if(el){try{await el.click({timeout:5000});return true}catch(e){}}await sleep(250)}return false}
const shot=async(o,n)=>{try{await o.p.screenshot({path:`${OUT}/${n}.png`,timeout:120000})}catch(e){console.log('shot failed',n,e.message.split('\n')[0])}};
/* close the normal game's dialogs (any button that only reads / takes the first road), end mini games: the test's own player */
async function clear(o,n=25){for(let i=0;i<n;i++){const st=await require('./lib/coop-clear.js').first(o,()=>{
   
   const bk=[...document.querySelectorAll('.kbk-x,.kbk-bar button')].find(x=>x.offsetParent!==null&&(/^Lui$/.test(x.textContent.trim())||/^(Lui|Đóng)$/.test(x.getAttribute('aria-label')||'')));if(bk){bk.click();return'x'}
   const m=document.getElementById('modal');if(!m||m.hidden)return typeof S!=='undefined'&&S&&S.mg?'mg':'';const all=[...m.querySelectorAll('button:not([disabled])')].filter(x=>x.offsetParent!==null);const b=all.find(x=>/^Nhận thân phận/.test(x.textContent.trim()))||all.find(x=>!x.dataset.kcp&&/Nhận thân phận|Nhập cung|Tiến cung|Vào cung/.test(x.textContent))||m.querySelector('#mr button:not([disabled]),.k3foot button:not([disabled])')||(__koptsOn(m,':not([data-kcp])')[0]||null)||m.querySelector('.kbk-x,[aria-label="Đóng"]')||[...m.querySelectorAll('.dlg .kit-x')].find(x=>x.offsetParent!==null);if(b){__koptGo(b);return'x'}return'stuck'}).catch(()=>'err');
  if(st==='mg'){await o.p.evaluate(()=>{try{S.mg=null;render()}catch(e){}});continue}
  if(st!=='x')return st;await sleep(200)}return'many'}
const K=o=>o.p.evaluate(()=>({k:COOPW.tm.myKey(),rk:COOPW.tm.roomKey(),v:COOPW.tm.view(),bend:COOPW.bend,pend:COOPW.pend,pb:!!COOPW.pendBuoi,Q:Q.length,mg:!!S.mg,next:document.getElementById('next').textContent,chip:(document.getElementById('kctm')||{}).textContent||'',chipOn:!!(document.getElementById('kctm')&&!document.getElementById('kctm').hidden)}));
const press1=o=>o.p.evaluate(()=>{const b=document.getElementById('next');if(!b||b.disabled)return false;b.click();return true});
async function press(o,ms=20000){const t0=Date.now();while(Date.now()-t0<ms){if(await press1(o))return true;await clear(o);await sleep(300)}return false}
const setTm=(o,t)=>o.p.evaluate(t=>{Object.assign(BAL.coopTm,t)},t);
const reset=o=>o.p.evaluate(()=>COOPW.tm.reset());
/* wait until a seat has moved past key k (its own buổi, or its week end is out) */
const past=(o,k,ms)=>until(o,k=>COOPW.tm.myKey()!==k||COOPW.pend||COOPW.sent===(COOP.state.week||0),k,ms);
async function bothPast(A,B,k,ms){const t0=Date.now();while(Date.now()-t0<ms){const a=await A.p.evaluate(k=>COOPW.tm.myKey()!==k,k),b=await B.p.evaluate(k=>COOPW.tm.myKey()!==k,k);if(a&&b)return Date.now()-t0;await sleep(250)}return -1}
async function join(B,code){await B.page();await B.p.goto(BASE+'?room='+code,DCL);await B.p.waitForTimeout(3000);await tapText(B,/^Vào phòng|^Tiếp tục/,4000)}

(async()=>{/* a local Worker (wrangler dev on 127.0.0.1) needs Chromium's private-network block off: the test page is http://ctm.local */
 const b=await chromium.launch(/\/\/(127\.0\.0\.1|localhost)[:/]/.test(WURL)?{args:['--disable-features=BlockInsecurePrivateNetworkRequests,PrivateNetworkAccessSendPreflights,LocalNetworkAccessChecks']}:{});
 let A=await mk(b,'host',[755,1000,2]),B=await mk(b,'guest',[1180,820,1]);const ALL=[A,B];
 await A.page();await A.p.goto(BASE,DCL);await A.p.waitForTimeout(3000);
 ok(await tapText(A,/^(Chơi cùng bạn|Cùng hảo hữu)/),'A: Cùng hảo hữu');await A.p.waitForTimeout(600);
 ok(await tapText(A,/^(Mời bạn|Mời hảo hữu)/),'A: Mời hảo hữu');
 ok(await until(A,()=>COOP.code&&COOP.seat==='a'),'A has a room');const code=await A.p.evaluate(()=>COOP.code);console.log('room',code);
 ok(await A.p.evaluate(()=>{const r=document.querySelector('#modal .kctmlen');return !!r&&/Mỗi buổi tối đa/.test(r.textContent)&&/✓ 5 phút/.test(r.textContent)}),'lobby: host sees Mỗi buổi tối đa 3 / 5 / 8 phút (5 chosen)');
 await join(B,code);
 ok(await until(B,()=>COOP.seat==='b'&&!COOP.frozen,null,60000),'B in seat b');
 {const t0=Date.now();while(Date.now()-t0<90000){await clear(A);await clear(B);const a=await A.p.evaluate(()=>!!(window.COOPW&&COOPW.on&&COOPW.base&&typeof S!=='undefined'&&S)),c=await B.p.evaluate(()=>!!(window.COOPW&&COOPW.on&&COOPW.base&&typeof S!=='undefined'&&S));if(a&&c)break;await sleep(500)}}
 /* both through Luân hồi (the roulette, then Nhận thân phận) and into the game */
 {const inGame=o=>o.p.evaluate(()=>!!(COOPW.on&&typeof S!=='undefined'&&S&&!COOPW.inLife&&document.getElementById('title').hidden&&!document.getElementById('kroul')&&document.getElementById('next').offsetParent)).catch(()=>false);
  const t0=Date.now();while(Date.now()-t0<150000){await clear(A);await clear(B);if(await inGame(A)&&await inGame(B))break;await sleep(700)}
  const dbg=o=>o.p.evaluate(()=>({on:COOPW.on,S:typeof S!=='undefined'&&!!S,inLife:COOPW.inLife,title:document.getElementById('title').hidden,roul:!!document.querySelector('[id^="kroul"],.kroul-ov'),next:!!document.getElementById('next').offsetParent,M:!document.getElementById('modal').hidden&&document.getElementById('mt').textContent})).catch(e=>e.message);
  ok(await inGame(A)&&await inGame(B),'both chose their thân phận and are in the game',[await dbg(A),await dbg(B)])}
 for(let i=0;i<4;i++){await clear(A);await clear(B);await sleep(400)}
 const mark=o=>o.p.evaluate(()=>{S.danh=(S.danh||0)+7;used=(used||0)+1;try{render()}catch(e){}return {danh:S.danh,u:used}});
 const rebegin=o=>o.p.evaluate(()=>{const s=COOP.state;COOP.emit("start",{room:s.room,you:s.you,host:s.you==="a",week:s.week,state:s.C})});
 const now=o=>o.p.evaluate(()=>({danh:S.danh,u:used,dead:!!S.dead}));
 const sv=o=>o.p.evaluate(()=>COOPW.seatVer());
 for(const [o,nm] of [[B,'guest'],[A,'host']]){
  await clear(o);await sleep(4500);const v0=await sv(o);
  /* a seatok lost in the socket drop: the server holds cur, the page still cur-1; the rejoin's "room" told the page msv=cur */
  await o.p.evaluate(()=>{const c=COOPW.seatVer().ssv;COOP.state.msv=c;COOPW.ssv=c-1});
  /* E2-COOP-1 (T15 fix round): a life turn (COOPW trace «endmark») landing between the mark and the re-begin ends the life the act was
     made in — the flush rightly skips it (same on LIVE); that try is void, not a seat-version fault → one more try (seen 1 in 12 runs) */
  let m,tl;for(let t=0;t<3;t++){tl='rv87-mark-'+t+'-'+Date.now();await o.p.evaluate(k=>COOPW.tr.push(k),tl);m=await mark(o);await sleep(150);await rebegin(o);await sleep(3000);
   const turned=await o.p.evaluate(k=>{const i=COOPW.tr.indexOf(k);return i<0||COOPW.tr.slice(i).some(x=>/^endmark/.test(x))},tl);
   if(!turned)break;console.log('   info RV87 '+nm+': a life turned around the act (endmark) — try again');await clear(o);await sleep(4500);
   await o.p.evaluate(()=>{const c=COOPW.seatVer().ssv;COOP.state.msv=c;COOPW.ssv=c-1})}
  /* E2-COOP-1 (T15 fix round): read her person BEFORE clear() — clear() takes a card's first road, which can move Danh or end the buổi
     (seen: danh 45→47 u1, and 40→28 u0 after clear on a kept act) */
  const n=await now(o);await clear(o);const v1=await sv(o);ok(n.danh===m.danh,'RV87 '+nm+': act kept',{m,n});
  ok(!v1.old,'RV87 '+nm+': seat copy NOT marked old after the re-begin (server keeps taking her copy)',{v0,v1});
  /* T15-r2 (on N14h): at level 13 the GUEST writes no server seat copy (part G #5, jcoopworld gG(): snapSave keeps her LOCAL copy only) →
     her later act must survive the next re-begin from that local copy instead; the host (and a guest below 13) still pushes (ssv moves) */
  const g13=await o.p.evaluate(()=>!!(COOPW.gW&&COOPW.gW()&&COOP.seat!=='a'));
  if(!g13){await mark(o);await sleep(5000);const v2=await sv(o);ok(v2.ssv>v1.ssv,'RV87 '+nm+': a later act reaches the server seat copy (ssv moves)',{v1,v2})}
  else{const m2=await mark(o);await sleep(1600);const v2=await sv(o);await rebegin(o);await sleep(3000);const n2=await now(o);
   ok(v2.ssv===v1.ssv&&n2.danh===m2.danh,'RV87 '+nm+' (level 13, no seat copy by design): a later act survives the next re-begin from her local copy',{v1,v2,m2,n2})}}
 ok(!A.errs.length&&!B.errs.length,'no page error',[A.errs.slice(0,3),B.errs.slice(0,3)]);
 const f=res.filter(r=>!r[0]).length;console.log(f?`FAIL ${f}`:`ALL PASS (${res.length})`);await b.close();process.exit(f?1:0)
})().catch(e=>{console.error(e);process.exit(2)});
