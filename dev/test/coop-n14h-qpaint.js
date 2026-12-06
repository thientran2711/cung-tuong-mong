/* coop-n14h-qpaint (RV-E2-88 F5, law 6 + 11): at level 13 (the default) a card left in Q that nobody painted (a showModal gate held it and
   lifted with no repaint) must still be painted while a held step waits on it — for EVERY held wait on BOTH seats: the host's held week end
   (CW.pend), a held buổi step (CW.pendBuoi), a wanted step (CW.wantB). Before the fix (942200e3): host «endHold Q3», #modal hidden, no qPaint
   for 90 s → the room stalled. usage: node dev/test/coop-n14h-qpaint.js [outdir] [workerURL] */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const {serve,BASE}=require('./coop-serve.js');
const OUT=path.resolve(process.argv[2]||path.join(__dirname,'../../.tmp/coop-n14h-qpaint'));fs.mkdirSync(OUT,{recursive:true});
const WURL=process.argv[3]||'https://ctm-coop.victoria-tntt.workers.dev';
const res=[];const ok=(c,m,x)=>{res.push([!!c,m]);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x):''))};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const DCL={waitUntil:'domcontentloaded'};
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
 ok(await A.p.evaluate(()=>COOPW.thin.lvl===13&&COOPW.thin.on(13)),'the room runs level 13 by default (no ?thin / ctm-thin)',await A.p.evaluate(()=>COOPW.thin.lvl));
 /* a held wait with a card nobody painted: push the card silently (as a lifted showModal gate leaves it), hide #modal, raise the flag */
 const cases=[[A,'host','pend'],[A,'host','wantB'],[B,'guest','wantB']];/* pendBuoi needs a real held buổi key (onBuoi reads it): covered by the e2e */
 const idle=async o=>{for(let i=0;i<30;i++){await clear(o);if(await o.p.evaluate(()=>{const M=document.getElementById('modal');return !!(M&&M.hidden)&&!Q.length&&!document.body.classList.contains('kscn-on')&&!(typeof kitDialogOpen==='function'&&kitDialogOpen())&&!(S&&S.mg)}))return true;/* a scene / dialog / game on screen is a real gate (the player sees it): a case starts only from a free screen */await sleep(500)}return false};
 for(const [o,nm,fl] of cases){await idle(o);await sleep(500);
  const r0=await o.p.evaluate(fl=>{const M=document.getElementById('modal');if(M&&!M.hidden)return {busy:1};const n=COOPW.qpN||0;
    /* a GATE is up when the card lands (body.kscn-on = a scene layer: qPaint and showModal both step aside), lifted 4 s later with no repaint */
    document.body.classList.add('kscn-on');setTimeout(()=>document.body.classList.remove('kscn-on'),4000);
    Q.push({t:'Thẻ thử N14h',h:'<p>Thẻ thử (qPaint).</p>'});
    if(fl==='pend')COOPW.pend=true;else if(fl==='pendBuoi')COOPW.pendBuoi=COOPW.pendBuoi||(COOP.state.week||0)+':'+(S.buoi||0);else COOPW.wantB=(COOP.state.week||0)+':'+(S.buoi||0);
    return {n,Q:Q.length}},fl);
  const painted=await until(o,()=>{const M=document.getElementById('modal');return !!(M&&!M.hidden&&/Thẻ thử/.test(M.textContent))},null,12000);
  const st=await o.p.evaluate(()=>({qpN:COOPW.qpN||0,Q:Q.map(x=>x.t),modal:!document.getElementById('modal').hidden,tr:COOPW.tr.slice(-6)}));
  if(r0&&r0.busy){console.log(`   info ${nm} ${fl}: seat busy (a card it could not clear stays open) — case skipped`);await o.p.evaluate(fl=>{try{if(fl==='pend')COOPW.pend=false;else if(fl==='pendBuoi')COOPW.pendBuoi=null;else COOPW.wantB=null}catch(e){}},fl);continue}
  ok(painted,`${nm} ${fl}: a held wait paints the unpainted card behind a gate that lifts after 4 s, within 12 s`,{r0,st});
  /* undo the fake flag; take the card */
  await o.p.evaluate(fl=>{try{if(fl==='pend')COOPW.pend=false;else if(fl==='pendBuoi')COOPW.pendBuoi=null;else COOPW.wantB=null}catch(e){}},fl);
  for(let i=0;i<4;i++){await clear(o);await sleep(300)}}
 /* the READY press itself (level >= 5: hReady / gReady), no held flag: a card queued unpainted must be painted by the press (before: the press
    returned on Q.length and nothing showed — #next looked dead) */
 for(const [o,nm] of [[A,'host'],[B,'guest']]){await idle(o);
  const r0=await o.p.evaluate(()=>{const M=document.getElementById('modal');if(M&&!M.hidden)return {busy:1};if(COOPW.pend||COOPW.pendBuoi||COOPW.wantB)return {held:1};
    Q.push({t:'Thẻ thử N14h',h:'<p>Thẻ thử (ready).</p>'});COOPW.eNext();return {Q:Q.length}});
  const painted=await until(o,()=>{const M=document.getElementById('modal');return !!(M&&!M.hidden&&/Thẻ thử/.test(M.textContent))},null,2000);
  ok(painted,`${nm}: a READY press with a card queued unpainted paints it (within 2 s)`,{r0,tr:await o.p.evaluate(()=>COOPW.tr.slice(-4))});
  for(let i=0;i<4;i++){await clear(o);await sleep(300)}}
 /* N14h L13 e2e red (guest «qPaint gate dlg:kfoc.kfoc-kv2 Q4», week after rebirth): a PERSON RING (.kfoc, role=dialog) stands open while her
    cards wait unpainted. kitDialogOpen() counts the ring → qPaint returned before showModal, so the co-op ring rule (T14, jdayq showModal:
    a card that is not the ring's own steps the ring back) never ran → both seats waited. A held wait must bring the card OVER the ring
    (ring stepped back), focused ring and still ring alike. */
 const openRing=(o,foc)=>o.p.evaluate(async foc=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));kitRing.open({mode:'person'});await sl(2600);if(foc)try{kitRing.focus()}catch(e){}await sl(1800);return !!kitRing.cur},foc);
 const top=o=>o.p.evaluate(()=>{const M=document.getElementById('modal');const shown=!!M&&!M.hidden&&M.getClientRects().length>0&&/Thẻ thử/.test(M.textContent);let on=null;
  if(shown){const b=(M.querySelector('.box')||M).getBoundingClientRect();const e=document.elementFromPoint(b.x+b.width/2,b.y+Math.min(b.height/2,40));on=e?(e.closest('#modal')?'modal':(e.closest('.kfoc')?'kfoc':(e.id||e.className||e.tagName).toString().slice(0,40))):null}
  return {ring:!!(window.kitRing&&kitRing.cur),shown,on,gate:COOPW.qpGate||'',tr:COOPW.tr.slice(-4)}});
 for(const [o,nm] of [[B,'guest'],[A,'host']])for(const foc of [true,false]){await idle(o);
  if(!await openRing(o,foc)){console.log(`   info ${nm} ring ${foc?'focused':'still'}: setup — ring did not open, case skipped`);continue}
  const r0=await o.p.evaluate(()=>{const M=document.getElementById('modal');if(M&&!M.hidden)return {busy:1};Q.push({t:'Thẻ thử N14h',h:'<p>Thẻ thử (ring).</p>'});COOPW.wantB=(COOP.state.week||0)+':'+(S.buoi||0);return {Q:Q.length}});
  if(r0.busy){console.log(`   info ${nm}: seat busy — case skipped`);continue}
  let t=null;const t0=Date.now();while(Date.now()-t0<12000){t=await top(o);if(t.shown&&t.on==='modal')break;await sleep(400)}
  ok(t&&t.shown&&t.on==='modal'&&!t.ring,`${nm} ring ${foc?'focused':'still'}: a held wait brings the unpainted card over the person ring (ring stepped back) within 12 s`,{r0,t});
  await o.p.evaluate(()=>{COOPW.wantB=null;try{kitRing.cur&&kitRing.close(true)}catch(e){}});for(let i=0;i<4;i++){await clear(o);await sleep(300)}}
 /* stale layer (FOREMAN E2 c4: the gate never counts a stale / leaked layer): body.kscn-on LEFT with no scene on screen (e2e «KSCN-LEAK
    modal kstg|h»: a stage card hidden by a hold keeps the class) + a card waiting unpainted + a held wait → the card is painted; the class
    itself stays (kit ticket K-KSCN-STAGE-LEAK), only the gate ignores it. 5c51b007: «qPaint gate kscn» for ever. */
 for(const [o,nm] of [[A,'host'],[B,'guest']]){await idle(o);
  const r0=await o.p.evaluate(()=>{const M=document.getElementById('modal');if(M&&!M.hidden)return {busy:1};document.body.classList.add('kscn-on');
    Q.push({t:'Thẻ thử N14h',h:'<p>Thẻ thử (stale kscn-on).</p>'});if(COOPW.seat==='a')COOPW.pend=true;else COOPW.wantB=(COOP.state.week||0)+':'+(S.buoi||0);/* host: his held week end (the e2e «endHold» stall); guest: a wanted step */return {Q:Q.length,cur:!!(typeof kitScene==='object'&&kitScene.cur),layers:document.querySelectorAll('.kscn').length}});
  if(r0.busy){console.log(`   info ${nm} stale kscn-on: seat busy — case skipped`);continue}
  const painted=await until(o,()=>{const M=document.getElementById('modal');return !!(M&&!M.hidden&&/Thẻ thử/.test(M.textContent))},null,12000);
  ok(painted,`${nm}: a leaked body.kscn-on (no scene on screen) does not hold an unpainted card — painted within 12 s`,{r0,tr:await o.p.evaluate(()=>COOPW.tr.slice(-4))});
  await o.p.evaluate(()=>{COOPW.wantB=null;if(COOPW.seat==='a')COOPW.pend=false;document.body.classList.remove('kscn-on')});for(let i=0;i<4;i++){await clear(o);await sleep(300)}}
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
