/* coop-t16-br2 (T16 F4 br-2, RV-E2-87; E2-COOP-3): CLASSIFY the br-2 STUCK on the LIVE base (T14 on LIVE e38698cd): guest #modal «Kỳ ngộ»
   waiting under her OWN open person view (.kfoc kfoc-still «Giao thiệp …»), Q ["kyngo"], «Đợi hảo hữu». Forced state, both seats: her person view
   open (dfOpen) + a card. (1) the SHARED BOT alone (lib/coop-clear, COOP_LIB=<copy of LIVE's lib/coop-clear.js> = the bot as on LIVE / T16 9810bfc4) — does it
   ever answer the card? (2) REAL taps only (page.mouse at the on-top element: the view's ✕, then the card's option) — does a player get out?
   (3) the bot with step 4b-x (ported from N14h 31f8767c, DAYQ-3: a card waits while her view is open → she leaves the view). Class rule (FOREMAN):
   real taps exit + old bot loops = HARNESS (fix in T16: 4b-x); real taps do not exit = GAME ticket. Port of coop-n14h-qpaint's real-tap case.
   usage: node dev/test/coop-t16-br2.js [outdir] [workerURL] */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const {serve,BASE}=require('./coop-serve.js');
const OUT=path.resolve(process.argv[2]||path.join(__dirname,'../../.tmp/coop-n14h-qpaint'));fs.mkdirSync(OUT,{recursive:true});
const WURL=process.argv[3]||'https://ctm-coop.victoria-tntt.workers.dev';
const res=[];const ok=(c,m,x)=>{res.push([!!c,m]);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x):''))};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const DCL={waitUntil:'domcontentloaded'};
const BOTLIB=require(process.env.COOP_LIB?path.resolve(process.env.COOP_LIB):'./lib/coop-clear.js');
async function mk(b,name,vp){const ctx=await b.newContext({viewport:{width:vp[0],height:vp[1]},deviceScaleFactor:vp[2],hasTouch:true,isMobile:vp[0]<1100,reducedMotion:'reduce'});
  await serve(ctx);await ctx.addInitScript(u=>{window.COOP_URL=u},WURL);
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

(async()=>{
 const b=await chromium.launch(/\/\/(127\.0\.0\.1|localhost)[:/]/.test(WURL)?{args:['--disable-features=BlockInsecurePrivateNetworkRequests,PrivateNetworkAccessSendPreflights,LocalNetworkAccessChecks']}:{});
 let A=await mk(b,'host',[755,1000,2]),B=await mk(b,'guest',[1180,820,1]);
 await A.page();await A.p.goto(BASE,DCL);await A.p.waitForTimeout(3000);
 ok(await tapText(A,/^(Chơi cùng bạn|Cùng hảo hữu)/),'A: Cùng hảo hữu');await A.p.waitForTimeout(600);ok(await tapText(A,/^(Mời bạn|Mời hảo hữu)/),'A: Mời hảo hữu');
 ok(await until(A,()=>COOP.code&&COOP.seat==='a'),'A has a room');const code=await A.p.evaluate(()=>COOP.code);console.log('room',code);
 await join(B,code);ok(await until(B,()=>COOP.seat==='b'&&!COOP.frozen,null,60000),'B in seat b');
 {const inGame=o=>o.p.evaluate(()=>!!(COOPW.on&&typeof S!=='undefined'&&S&&!COOPW.inLife&&document.getElementById('title').hidden&&!document.getElementById('kroul')&&document.getElementById('next').offsetParent)).catch(()=>false);
  const t0=Date.now();while(Date.now()-t0<150000){await clear(A);await clear(B);if(await inGame(A)&&await inGame(B))break;await sleep(700)}
  ok(await inGame(A)&&await inGame(B),'both in the game')}
 for(let i=0;i<4;i++){await clear(A);await clear(B);await sleep(400)}
 /* a held wait with a card nobody painted: push the card silently (as a lifted showModal gate leaves it), hide #modal, raise the flag */
 const idle=async o=>{for(let i=0;i<30;i++){await clear(o);if(await o.p.evaluate(()=>{const M=document.getElementById('modal');return !!(M&&M.hidden)&&!Q.length&&!document.body.classList.contains('kscn-on')&&!(typeof kitDialogOpen==='function'&&kitDialogOpen())&&!(S&&S.mg)}))return true;/* a scene / dialog / game on screen is a real gate (the player sees it): a case starts only from a free screen */await sleep(500)}return false};
 /* FOREMAN E2 c4 (N14h ruling proof): the RED STATE of the L13 e2e reds = her own jdfv person view open (.kfoc) + a card waiting. The player
    path: with REAL taps only (page.mouse at the on-top element's centre, never a programmatic click) she answers the card — the card on top
    (the view under the veil, #game>.kcov-u) → its option; or the card held while her view is open (DAYQ-3) → the view's ✕ (on top), then the
    option — and then the room's week advances on BOTH seats. */
 const onTopAt=(o,sel)=>o.p.evaluate(sel=>{for(const e of document.querySelectorAll(sel)){if(e.offsetParent===null&&getComputedStyle(e).position!=='fixed')continue;const r=e.getBoundingClientRect();if(!r.width||!r.height)continue;
   const x=r.x+r.width/2,y=r.y+r.height/2;const h=document.elementFromPoint(x,y);if(h&&(e===h||e.contains(h)))return {x,y,t:e.textContent.trim().slice(0,20)}}return null},sel);
 for(const [o,nm] of [[B,'guest'],[A,'host']]){await idle(o);
  let v=null;for(let at=0;at<3&&!(v&&v.view);at++){if(at){await idle(o);await sleep(1500)}v=await o.p.evaluate(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));try{const P=curPeople();for(let i=0;i<P.length;i++){if(!(typeof dfHasFig==='function'&&dfHasFig(i)))continue;if(!dfOpen(i))continue;await sl(1500);if(document.querySelector('.kfoc:not(.kfoc-closing)'))break}}catch(e){return {err:String(e)}}await sl(300);return {view:!!document.querySelector('.kfoc:not(.kfoc-closing)'),df:!!(typeof DF==='object'&&DF.F),on:typeof dfViewOn==='function'&&dfViewOn()}})}
  if(!v.view){console.log(`   info ${nm}: setup — her person view did not open`,JSON.stringify(v));ok(false,`${nm}: red state set up (her own person view open)`,v);continue}
  const w0=await o.p.evaluate(()=>COOP.state.week||0);
  await o.p.evaluate(()=>{Q.push({t:'Thẻ thử N14h',h:'<p>Thẻ thử (view).</p>',opts:[{n:'Thôi',fx:{},x:''}]});showModal()});await sleep(1500);
  const st0=await o.p.evaluate(()=>{const f=document.querySelector('.kfoc:not(.kfoc-closing)');const M=document.getElementById('modal');return {cov:!!(f&&window.kitUnderCover&&kitUnderCover(f)),modal:!!M&&!M.hidden,Q:Q.length}});
  /* (1)/(3) the shared bot alone, up to 40 clear() rounds: answered? (COOP_LIB=<file> → another lib, e.g. LIVE's) */
  let botAns=false,botN=0;for(;botN<40&&!botAns;botN++){await BOTLIB.first(o,()=>{const m=document.getElementById('modal');if(!m||m.hidden)return'';const b=[...m.querySelectorAll('button:not([disabled])')].find(x=>x.offsetParent!==null);if(b){b.click();return'x'}return''});await sleep(250);/* the bot = the lib + every bot's own card step (first visible card button) */botAns=await o.p.evaluate(()=>!Q.some(m=>m&&m.t==='Thẻ thử N14h'))}
  const kx=await o.p.evaluate(()=>({kfocXN:window.__kfocXN||0,kpkN:window.__kpkN||0,kfocN:window.__kfocN||0,view:!!document.querySelector('.kfoc:not(.kfoc-closing)')}));
  ok(process.env.COOP_LIB?true:botAns,`${nm}: the shared bot ${process.env.COOP_LIB?'(lib '+require('path').basename(process.env.COOP_LIB)+')':'(this branch, with step 4b-x)'} ${botAns?'answers':'does NOT answer'} the card in ${botN} rounds`+(process.env.COOP_LIB?' (info)':''),{botAns,botN,kx});
  if(botAns){/* the bot left: put the red state back for the real-tap proof */
   await o.p.evaluate(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));try{const P=curPeople();for(let i=0;i<P.length;i++){if(!(typeof dfHasFig==='function'&&dfHasFig(i)))continue;if(!dfOpen(i))continue;await sl(1500);if(document.querySelector('.kfoc:not(.kfoc-closing)'))break}}catch(e){}
    Q.push({t:'Thẻ thử N14h',h:'<p>Thẻ thử (view).</p>',opts:[{n:'Thôi',fx:{},x:''}]});showModal()});await sleep(1500)}
  const taps=[];let answered=false;
  for(let k=0;k<8&&!answered;k++){let t=await onTopAt(o,'#modal button:not([disabled])');let what='option';
   if(!t){t=await onTopAt(o,'.kfoc .kfoc-x');what='view ✕'}
   if(!t){await sleep(800);continue}
   await o.p.mouse.click(t.x,t.y);taps.push(what+':'+t.t);await sleep(1200);
   answered=await o.p.evaluate(()=>!Q.some(m=>m&&m.t==='Thẻ thử N14h'))}
  const after=await o.p.evaluate(()=>({body:document.body.className,kscn:[...document.querySelectorAll('.kscn')].map(x=>String(x.className).slice(0,40)),cur:!!(typeof kitScene==='object'&&kitScene.cur),df:!!(typeof DF==='object'&&DF.F),kfoc:document.querySelectorAll('.kfoc').length,M:document.getElementById('modal').hidden,Q:Q.map(m=>m&&m.t),dlg:typeof kitDialogOpen==='function'&&kitDialogOpen(),tr:COOPW.tr.slice(-5),btn:[...document.querySelectorAll('#modal button')].map(b=>{const r=b.getBoundingClientRect();const h=r.width?document.elementFromPoint(r.x+r.width/2,r.y+r.height/2):null;return [b.className.slice(0,30),b.textContent.trim().slice(0,12),Math.round(r.x),Math.round(r.y),Math.round(r.width),h?(h.id||String(h.className)).slice(0,40):null,b.offsetParent!==null]}),mz:getComputedStyle(document.getElementById('modal')).zIndex,mvis:getComputedStyle(document.getElementById('modal')).visibility}));
  ok(answered,`${nm}: red state (her view open${st0.cov?', under the veil':''} + a card) — real taps on the on-top element answer the card`,{st0,taps,after});
  /* the room's week then advances on both seats (normal play: the bot presses / clears) */
  let adv=false;const t0=Date.now();while(Date.now()-t0<240000){await clear(A);await clear(B);await press1(A);await press1(B);
   const wa=await A.p.evaluate(()=>COOP.state.week||0),wb=await B.p.evaluate(()=>COOP.state.week||0);if(wa>w0&&wb>w0){adv=true;break}await sleep(600)}
  ok(adv,`${nm}: after the card is answered the week advances on both seats`,{w0,a:await A.p.evaluate(()=>[COOP.state.week,COOPW.pend,COOPW.sent,Q.length,COOPW.tr.slice(-4)]),b:await B.p.evaluate(()=>[COOP.state.week,COOPW.pend,COOPW.sent,Q.length,COOPW.tr.slice(-4)])})}
 ok(!A.errs.length&&!B.errs.length,'no page error',[A.errs.slice(0,3),B.errs.slice(0,3)]);
 const f=res.filter(r=>!r[0]).length;console.log(f?`FAIL ${f}`:`ALL PASS (${res.length})`);await b.close();process.exit(f?1:0)
})().catch(e=>{console.error(e);process.exit(2)});
