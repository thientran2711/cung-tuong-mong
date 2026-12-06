/* coop-emo-seat (review/emo-balance): coop-one-world-play + every NPC's emotion [kind, strength, target] and its act weights (emoMul) and the BAL.feel tables must read the SAME on both seats at every merged week (emotion effects host-computed). Base: coop-one-world-play (review/coop-one-world-r1): two seats on the LIVE Worker play 3 weeks (each with its merged week end); the guest leaves and rejoins in week 2, the host in week 3. After every merged week BOTH seats must read the SAME number for every shared world fact (owner OD 16/11 ~20:32Z: both read the same number). usage: node dev/test/coop-one-world-play.js [outdir] [workerURL] */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const {serve,BASE}=require('./coop-serve.js');
const OUT=path.resolve(process.argv[2]||path.join(__dirname,'../../.tmp/coop-night'));fs.mkdirSync(OUT,{recursive:true});
const WURL=process.argv[3]||'https://ctm-coop.victoria-tntt.workers.dev';
const res=[];const ok=(c,m,x)=>{res.push([!!c,m]);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x):''))};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const DCL={waitUntil:'domcontentloaded'};
async function mk(b,name,vp){const ctx=await b.newContext({viewport:{width:vp[0],height:vp[1]},deviceScaleFactor:vp[2],hasTouch:true,isMobile:vp[0]<1100,reducedMotion:'reduce'});
  await serve(ctx);await ctx.addInitScript(([u,w])=>{window.COOP_URL=u;/* N14h-r2 (RV-E2-88 ruling, as coop-week-wait): a LEVEL-0 legacy-path test until N14i — its checks are level-0 mechanics (the host hl beat = jcoophl, level < 3; her own act queue S.coopEmo merged at the week end; level-0 presses); level 13 is the default now, so it asks for 0 itself (THIN=<level> overrides) */try{localStorage.setItem('ctm-thin',String(w))}catch(e){}},[WURL,process.env.THIN!==undefined?+process.env.THIN:0]);
  /* negative control (T16 fix): T16_NOBEAT=1 drops the host hl beat timer → hlSync must FAIL «the host hl beat ran by itself» */
  /* T16_NOAPPLY=1 (RV-E2-87 F1 probe): the GUEST never applies the host's hl acts → the marker check must FAIL */
  if(process.env.T16_NOAPPLY&&name==='guest')await ctx.addInitScript(()=>{/* drop the host's hl world acts (jcoophl K «ctm-wfix») before the game's COOP handlers see them */
   const W=window.WebSocket;window.WebSocket=function(u,p){const ws=p===undefined?new W(u):new W(u,p);const ae=ws.addEventListener.bind(ws);
    const bad=e=>{try{const m=JSON.parse(e.data);return m&&m.t==='act'&&m.k==='ctm-wfix'}catch(x){return false}};
    ws.addEventListener=(t,f,o)=>ae(t,t==='message'?(e=>{if(!bad(e))f(e)}):f,o);
    let om=null;Object.defineProperty(ws,'onmessage',{get:()=>om,set:f=>{om=f;ae('message',e=>{if(!bad(e)&&om)om(e)})}});return ws};window.WebSocket.prototype=W.prototype;Object.assign(window.WebSocket,{CONNECTING:0,OPEN:1,CLOSING:2,CLOSED:3})});
  if(process.env.T16_NOBEAT)await ctx.addInitScript(()=>{const si=window.setInterval;window.setInterval=function(f,ms){try{if(typeof f==='function'&&/soon\("beat"\)/.test(String(f)))return 0}catch(e){}return si.apply(this,arguments)}});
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
   const m=document.getElementById('modal');if(!m||m.hidden)return typeof S!=='undefined'&&S&&S.mg?'mg':'';const all=[...m.querySelectorAll('button:not([disabled])')].filter(x=>x.offsetParent!==null);const b=all.find(x=>/^Nhận thân phận/.test(x.textContent.trim()))||all.find(x=>!x.dataset.kcp&&/Nhận thân phận|Nhập cung|Tiến cung|Vào cung/.test(x.textContent))||m.querySelector('#mr button:not([disabled]),.k3foot button:not([disabled])')||(__koptsOn(m,':not([data-kcp])')[0]||null)||m.querySelector('.kbk-x,[aria-label="Đóng"]')||[...m.querySelectorAll('.dlg .kit-x')].find(x=>x.offsetParent!==null)||[...m.querySelectorAll('.kit-x')].find(x=>x.offsetParent!==null)/* T16 r4: a card whose ONLY way out is its ✕ (seen: «Chương 1 khép lại», guest endHold) — a player taps it */;if(b){__koptGo(b);return'x'}return'stuck'}).catch(()=>'err');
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
 ok(await until(A,()=>!!COOPW.tm.view(),null,20000)&&await until(B,()=>!!COOPW.tm.view(),null,20000),'both see the clock');
 const LAST=await A.p.evaluate(()=>typeof B4L==='number'?B4L:2);
 const D=o=>o.p.evaluate(()=>({w:COOP.state.week,b:S.buoi||0,date:[S.year,S.month,S.tuan,S.turn].join('/'),pend:!!COOPW.pend,ready:!!(COOPW.nReady&&COOPW.nReady())}));
 const ST=o=>o.p.evaluate(()=>{const f=COOPW.friend&&COOPW.friend();return {u:used,tai:S.tai,sac:S.sac,danh:S.danh,k:COOPW.tm.myKey(),w:COOP.state.week,ftai:f?f.tai:null,fsac:f?f.sac:null,fhome:!!(COOPW.friendHome&&COOPW.base&&COOPW.base.P&&COOPW.friendHome(COOPW.base.P[COOPW.seat==='a'?'b':'a'])),fP:(()=>{const P=COOPW.base&&COOPW.base.P&&COOPW.base.P[COOPW.seat==='a'?'b':'a'];return P?{srv:!!(P.S&&P.S.srv),dead:!!P.dead,rank:P.rank,home:P.S&&P.S.home,lc:!!(P.S&&(P.S.lc||P.S.cold))}:null})()}});
 async function rejoinHost(){await A.page();await A.p.goto(BASE,DCL);await A.p.waitForTimeout(3000);await tapText(A,/^(Chơi cùng bạn|Cùng hảo hữu)/);await A.p.waitForTimeout(600);await tapText(A,/^Trở lại phòng/);
   return until(A,()=>COOP.seat==='a'&&!COOP.frozen&&!!(window.COOPW&&COOPW.on&&typeof S!=='undefined'&&S),null,60000)}
 async function leaveBack(X,Y,tag){await X.p.close();ok(await until(Y,()=>COOP.frozen,null,60000),tag+': '+Y.name+' sees the wait');
  const back=X===A?await rejoinHost():(await join(B,code),await until(B,()=>COOP.seat==='b'&&!COOP.frozen&&!!(window.COOPW&&COOPW.on&&typeof S!=='undefined'&&S),null,60000));
  ok(back,tag+': '+X.name+' back');for(let i=0;i<4;i++){await clear(X);await clear(Y);await sleep(300)}}
 /* timer: running and counting down on both after the rejoin */
 async function clockRuns(tag){const v0a=await A.p.evaluate(()=>COOPW.tm.view()),v0b=await B.p.evaluate(()=>COOPW.tm.view());await sleep(3000);
  const v1a=await A.p.evaluate(()=>COOPW.tm.view()),v1b=await B.p.evaluate(()=>COOPW.tm.view());
  ok(v0a&&v1a&&v1a.run&&v1a.left<v0a.left&&v0b&&v1b&&v1b.run&&v1b.left<v0b.left&&v1a.key===v1b.key&&Math.abs(v1a.left-v1b.left)<4000,tag+': clock runs + counts down on both, same buổi',[v0a,v1a,v0b,v1b])}
 const rd=o=>o.p.evaluate(()=>!!(COOPW.bend||(COOPW.nReady&&COOPW.nReady())||COOPW.pend));
 const Ok=o=>o.p.evaluate(()=>{const n=document.getElementById('next');return {frozen:!!COOP.frozen,dis:n.disabled,next:n.textContent,k:COOPW.tm.myKey(),rk:COOPW.tm.roomKey(),Q:Q.length,bend:COOPW.bend,pb:!!COOPW.pendBuoi,tr:(COOPW.tr||[]).slice(-6)}});
 /* one buổi step for both: each presses once (unless already ready), wait until both moved past k */
 async function step1(k){for(let i=0;i<2;i++){await clear(A);await clear(B)}
  const a=await rd(A)||await press(A,15000),c=await rd(B)||await press(B,15000);return a&&c&&await bothPast(A,B,k,30000)>=0}
 async function nextWeek(w0){for(let g=0;g<6;g++){const a=await D(A),c=await D(B);if(a.w>w0&&c.w>w0&&!a.pend&&!c.pend)return true;
   if(a.w>w0||c.w>w0){await sleep(500);continue}const k=await A.p.evaluate(()=>COOPW.tm.myKey());await step1(k)}
  const t0=Date.now();while(Date.now()-t0<60000){await clear(A);await clear(B);const a=await D(A),c=await D(B);if(a.w>w0&&c.w>w0&&!a.pend&&!c.pend)return true;await sleep(500)}
  /* stuck dump (same as the other bots' «advanced for both»): both seats' screen + night word (THE helper's SCR) + the co-op trace */
  const SCR=require('./lib/coop-clear.js').SCR,dq=o=>o.p.evaluate(()=>({w:COOP.state.week,k:COOPW.tm.myKey(),pend:COOPW.pend,sent:COOPW.sent,cyHold:COOPW.cyHold,nf:typeof nfDebug==='function'?nfDebug():null,next:(document.getElementById('next')||{}).textContent,tr:(COOPW.tr||[]).slice(-16)})).catch(e=>e.message);
  console.log('STUCK week '+w0+' '+JSON.stringify({A:await dq(A),B:await dq(B),sA:await A.p.evaluate(SCR).catch(e=>e.message),sB:await B.p.evaluate(SCR).catch(e=>e.message)}));
  /* RV-E2-87 F4 classifier: can a PLAYER tap out? every visible button / option on screen, and whether a tap at its centre lands on it
     (elementFromPoint = the topmost thing under the finger): «tap:true» = a real tap reaches it; plus a screenshot per seat */
  const TAPS=()=>{const vis=x=>{const r=x.getBoundingClientRect();return r.width>4&&r.height>4&&r.bottom>0&&r.right>0&&r.top<innerHeight&&r.left<innerWidth&&getComputedStyle(x).visibility!=='hidden'&&x.offsetParent!==null};
   const L=[...document.querySelectorAll('button,[role=button],.kfoc-b,.kfoc-next,.kit-x,.kring-x,[data-km-close]')].filter(vis);
   return {vw:[innerWidth,innerHeight],layers:[...document.querySelectorAll('#modal:not([hidden]),.kfoc,.kscn,.kring')].map(x=>x.id||x.className.split(' ').slice(0,3).join('.')+':'+getComputedStyle(x).zIndex),
    btn:L.slice(0,40).map(x=>{const r=x.getBoundingClientRect();const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return (x.textContent||x.getAttribute('aria-label')||x.className).trim().slice(0,24)+'|'+(x.className||'').split(' ')[0]+'|tap:'+(!!h&&(h===x||x.contains(h)))})}};
  for(const [o,n] of [[A,'A'],[B,'B']]){console.log('TAPS '+n+' '+JSON.stringify(await o.p.evaluate(TAPS).catch(e=>e.message)));try{await o.p.screenshot({path:OUT+'/stuck-'+w0+'-'+n+'.png'})}catch(e){}}
  return false}
 async function toDay(){for(let g=0;g<6;g++){const a=await D(A);if(a.b<LAST)return;await nextWeek(a.w)}}
 await A.p.evaluate(()=>Object.assign(BAL.coopTm,{buoiMs:240000,pauseCapMs:6000}));await A.p.evaluate(()=>COOPW.tm.reset());
 /* the shared world as this seat sees it: every NPC's public numbers + the Emperor / Thái hậu / court / palace men / weather / date */
 const WORLDSRC=()=>{const N=['kmEmpDay','sung','danh','bac','suc','sac','tai','tamco','duc','rank','alive','out','queen','preg','ill','confined','lot','age'];
  const R={};for(const v of rivals){if(!v||v.coop)continue;const o={name:v.name};for(const k of N)o[k]=v[k]===undefined?null:v[k];o.kids=(v.kids||[]).map(k=>[k.name,k.alive,k.hp]);try{const m=emoGet(v);o.emo=[m.k,m.v,m.t==null?null:m.t,m.why||"",m.w==null?null:m.w];o.emoMul=['provoke','humiliate','idle','help'].map(a=>Math.round(emoMul(v,a)*1000))}catch(x){o.emo='err '+x}R[v.id]=o}
  const e=S.emp||{};const tr=S.trieu?JSON.parse(JSON.stringify(S.trieu)):null;
  return {feel:JSON.stringify([BAL.feel.w,BAL.feel.dg,BAL.feel.wd,BAL.feel.odAll,BAL.feel.loy]).length+':'+JSON.stringify(BAL.feel.w.gian)+JSON.stringify(BAL.feel.dg),date:[S.year,S.month,S.tuan,S.turn].join('/'),buoi:S.buoi||0,wk:COOP.state.week,R,emp:{mood:e.mood,ill:e.ill||null,age:e.age},thIll:S.thIll||null,thDead:!!S.thDead,
   cm:S.cm?{th:S.cm.th||null,hh:S.cm.hh||null}:null,men:(S.men||[]).map(m=>[m.id,m.name,m.age]),trieu:tr,wx:S.wx?S.wx.n:null}};
 /* the world each seat holds the moment its merged week is applied (onWeek → CW.seatWeek), before either plays on */
 const hook=o=>o.p.evaluate(src=>{if(window.__wh)return;window.__wh=1;window.__ws={};const F=eval('('+src+')');const f=COOPW.seatWeek;COOPW.seatWeek=function(){try{window.__ws[COOP.state.week]=F()}catch(e){window.__ws[COOP.state.week]={err:String(e)}}return f.apply(this,arguments)}},WORLDSRC.toString());
 const WORLD=o=>o.p.evaluate(src=>eval('('+src+')')(),WORLDSRC.toString());
 const SNAP=o=>o.p.evaluate(()=>window.__ws||{});
 function diff(a,b,pre,out){if(JSON.stringify(a)===JSON.stringify(b))return out;if(a&&b&&typeof a==='object'&&typeof b==='object'){for(const k of new Set([...Object.keys(a),...Object.keys(b)]))diff(a[k],b[k],pre+'.'+k,out);return out}
  out.push(pre+': '+JSON.stringify(a)+' | '+JSON.stringify(b));return out}
 /* T16 (E2-COOP-1, test-only): with no merged-week snapshot the LIVE views are compared; the host's in-week writes reach the guest only by
    its next hl send (jcoophl check on its triggers) → compare too early = a race (whole emo missing / date one step apart, same on LIVE).
    The host checks now; when it sent something, wait for the guest to apply it (HL.stat applied/miss moves), then compare. */
 /* RV-E2-87 T16 fix: wait for the GAME's own host beat (jcoophl setInterval, BAL.coopTm.hlBeatMs → soon("beat") → check) — the test never calls
    check itself (a broken beat must FAIL here). Proof of a beat = the host's HL.stat.checks moves while the test only waits; then, if that check
    sent anything, the guest's HL.stat applied/miss must move within 15 s. No beat within 3 beat periods → FAIL. */
 async function hlSync(tag){const st=()=>B.p.evaluate(()=>{const s=COOPW.hl&&COOPW.hl.stat;return s?(s.applied|0)+'/'+(s.miss|0):''});const g0=await st();
  const H=()=>A.p.evaluate(()=>{const H=COOPW.hl;return H&&H.stat?{c:H.stat.checks|0,s:H.stat.sent|0,ms:BAL.coopTm.hlBeatMs|0}:null});const h0=await H();
  if(!h0){ok(false,tag+': host hl relay present (COOPW.hl.stat)');return 'n/a'}
  let h1=h0;const t0=Date.now();while(Date.now()-t0<3*h0.ms+1000){await sleep(200);h1=await H();if(h1&&h1.c>h0.c)break}
  const beat=!!(h1&&h1.c>h0.c);ok(beat,tag+': the host hl beat ran by itself within 3 beats ('+(3*h0.ms)+' ms)',{h0,h1});if(!beat)return 'NO BEAT';
  const sent=h1.s-h0.s;if(sent<=0)return 'beat, 0 to send';const t1=Date.now();while(Date.now()-t1<15000){if(await st()!==g0){await sleep(300);return 'beat sent '+sent+', applied'}await sleep(200)}return 'beat sent '+sent+', NOT applied in 15 s'}
 async function same(tag){for(let i=0;i<3;i++){await clear(A);await clear(B);await sleep(300)}const w=(await D(A)).w;const sa=await SNAP(A),sb=await SNAP(B);
  if(!sa[w]||!sb[w]){
   /* RV-E2-87 F1 (T16 r3): a REAL post-beat sync proof that no seat's own play can blur: the host writes one marker string on a world NPC
      (a string = jcoophl relays it at the next check, never held for the merge); only the game's own beat may carry it; the guest must show
      it. A guest with hl apply() off FAILs here (T16_NOAPPLY=1 probe). */
   const MK='t16-'+Date.now().toString(36);const mid=await A.p.evaluate(mk=>{const v=(rivals||[]).find(x=>x&&!x.coop&&x.alive);if(!v)return null;v.t16m=mk;return v.id},MK);
   const hs=await hlSync(tag);
   const got=async()=>B.p.evaluate(([id,mk])=>{const v=(rivals||[]).find(x=>x&&String(x.id)===String(id));return !!(v&&v.t16m===mk)},[mid,MK]);
   let seen=false;{const t3=Date.now();while(Date.now()-t3<15000){if(await got()){seen=true;break}await sleep(500)}}
   ok(mid!=null&&seen,tag+': the host\'s world write reached the guest through the game\'s own hl beat (marker on NPC '+mid+'; '+hs+')',{mid,seen});let a=await WORLD(A),c=await WORLD(B),d=diff(a,c,'',[]);
   /* a host send made BEFORE the beat may still be on its way: after the beat, re-read both seats up to 15 s (no test-made check) */
   {const t2=Date.now();while(d.length&&hs!=='NO BEAT'&&Date.now()-t2<15000){await sleep(1000);a=await WORLD(A);c=await WORLD(B);d=diff(a,c,'',[])}}
   /* RV-E2-87 T16 (run fixc4: «.R.1.bac 320 | 330» with the beat sending nothing): between merges a seat's OWN play moves the live view
      (the next merge carries it — coop-e2e's «moved after the merge by one seat's own play» info), so the live view is not a sync proof.
      The proof without a merged-week snapshot = the room's canonical world both seats were built from (COOPW.base) is the same; the live
      view stays an info line. */
   const BASE=o=>o.p.evaluate(()=>{const b=COOPW.base;return b&&b.W?{w:b.week,W:JSON.stringify(b.W)}:null});const ba=await BASE(A),bb=await BASE(B);
   ok(!!(ba&&bb&&ba.w===bb.w&&ba.W===bb.W),tag+': (no merged-week snapshot on '+(!sa[w]?'A':'B')+') both seats hold the same room world (COOPW.base, week '+(ba&&ba.w)+'; host hl '+hs+')',{wA:ba&&ba.w,wB:bb&&bb.w,lenA:ba&&ba.W.length,lenB:bb&&bb.W.length});
   console.log('     (info) live view differs on',d.length,'paths:',d.slice(0,6).join(' ; '));return a}
  const d=diff(sa[w],sb[w],'',[]);ok(d.length===0,tag+': at the merged week '+w+' both seats read the same world ('+Object.keys(sa[w].R).length+' NPCs, date '+sa[w].date+')',d.slice(0,12));
  const live=diff(await WORLD(A),await WORLD(B),'',[]);console.log('     (info) live view now differs on',live.length,'paths:',live.slice(0,6).join(' ; '));return sa[w]}
 await hook(A);await hook(B);await toDay();
 /* T16 run-6 probe (act lost at the week-1 merge, no life turn): every «end» this seat sends (week, coopEmo ids in the blob) and every
    emoReplay (merged P.b coopEmo ids, host done mark) — printed only when the week-1 act check fails */
 const probe=o=>o.p.evaluate(()=>{if(window.__t16p)return;const L=window.__t16p=[];const ids=x=>{try{const m=JSON.stringify(x).match(/"coopEmo":\[[^\]]*\]/g);return m?m.map(z=>(z.match(/"id":\d+/g)||[]).map(y=>y.slice(5)).join(',')):'none'}catch(e){return 'err'}};
  const s0=COOP.send;COOP.send=function(m){try{if(m&&(m.t==='end'||m.t==='seat'))L.push([Date.now()%1e6,'>'+m.t,m.week,ids(m.state||m.S||m),(S.coopEmo||[]).length])}catch(e){}return s0.apply(this,arguments)};
  const r0=COOPW.emoReplay;if(r0)COOPW.emoReplay=function(C){try{L.push([Date.now()%1e6,'replay',COOP.state.week,ids(C&&C.P&&C.P.b),+(C&&C.P&&C.P.a&&C.P.a.S&&C.P.a.S.emoDone)||0,(S.coopEmo||[]).length,(new Error().stack||'').split('\n').slice(2,9).map(x=>x.trim().replace(/^at /,'').replace(/\(http[^)]*:(\d+):\d+\)/,':$1').slice(0,50)).join('<'),COOPW.tr.slice(-3).join('|')])}catch(e){}return r0.apply(this,arguments)};
  if(L.length>40)L.splice(0,10)});
 await probe(A);await probe(B);
 const w0=(await D(A)).w;await same('start');
 /* week 1: HER OWN ACT on an NPC sets that NPC's feeling (review/coop-emo-seat r2): on the guest it is recorded (S.coopEmo), the server merge keeps
    the host's feelings, and at the merged week BOTH seats replay it the same; the host marks it taken (S.emoDone), the guest then drops it */
 let W1ok=false;
 const WHY='thử lòng: được hảo hữu đối đãi chu đáo';
 /* RV-E2-87 T16 (run-2 red «merged week 1 act feeling n:0» on both seats): the guest's LIFE turned around her act (COOPW trace «endmark N»,
    «date life turn», a new placeFriend on the host) — a new life's blob starts with an empty S.coopEmo, so the act of the ended life is rightly
    gone (and the week waits on the new life). Harness fault (setup churn), not the relay: make the act only once her life has been still for 6 s
    (no endmark in the trace), and say so if it turns after the act. */
 {const mk='t16-still-'+Date.now();await B.p.evaluate(k=>COOPW.tr.push(k),mk);let still=false;const t0=Date.now();
  while(Date.now()-t0<60000){await sleep(6000);const turned=await B.p.evaluate(k=>{const i=COOPW.tr.indexOf(k);return i<0||COOPW.tr.slice(i).some(x=>/^endmark/.test(x))},mk);
   if(!turned){still=true;break}await clear(A);await clear(B);await B.p.evaluate(k=>COOPW.tr.push(k),mk)}
  ok(still,'guest: her life is still (no endmark for 6 s) before her act',{});}
 const actMk='t16-act-'+Date.now();await B.p.evaluate(k=>COOPW.tr.push(k),actMk);
 const tgt=await B.p.evaluate(why=>{const v=rivals.find(x=>x&&!x.coop&&x.alive&&!sameHouse(S,x));if(!v)return null;
   ACT.__emoT={f:(a,t)=>{emoSet(t,'vui',40,why);return ''}};runAct(S,v,'__emoT');delete ACT.__emoT;try{render()}catch(e){}/* T13: a real tap ends in render() → the seat copy (jcoopworld snapSoon, 1 s) holds the act; a bare runAct left it out, and a mid-week re-begin (reconnect: snapLoad + restore) dropped her act (2/10 fix, 1/10 LIVE) */return {id:v.id,q:(S.coopEmo||[]).length,seat:{pend:!!COOPW.pend,sent:COOPW.sent,week:COOP.state.week||0,bend:!!COOPW.bend}}},WHY);/* T13: her seat at the act (a week end already out = the act rides no blob) */
 ok(tgt&&tgt.q===1,'guest: her own act on an NPC recorded once in her queue',tgt);await sleep(1500);/* the seat copy is written 1 s after the render (snapSoon), as after a real tap */
 const preE=await B.p.evaluate(()=>({q:(S.coopEmo||[]).map(e=>e.id),sent:COOPW.sent,pend:COOPW.pend,tr:COOPW.tr.slice(-12)}));ok(await nextWeek(w0),'week 1 merged on both');const W1=await same('after week 1');
 if(tgt){const cz=o=>o.p.evaluate(([id,why])=>{const v=rivals.find(x=>x&&String(x.id)===String(id));const m=(v&&v.mk||[]).filter(c=>c.why===why);return {n:m.length,s:m.map(c=>c.s),done:S.emoDone||0,q:(S.coopEmo||[]).length}},[tgt.id,WHY]);
  const ca=await cz(A),cb=await cz(B);W1ok=ca.n===1&&cb.n===1&&JSON.stringify(ca.s)===JSON.stringify(cb.s)&&ca.done>0;ok(ca.n===1&&cb.n===1&&JSON.stringify(ca.s)===JSON.stringify(cb.s)&&ca.done>0,'merged week 1: her act\'s feeling is on that NPC once, the same on both seats; the host marked it taken',[ca,cb]);
  if(!(ca.n===1&&cb.n===1&&ca.done>0)&&await B.p.evaluate(k=>{const i=COOPW.tr.indexOf(k);return i>=0&&COOPW.tr.slice(i).some(x=>/^endmark/.test(x))},actMk))console.log('     (cause) the guest\'s life turned after her act (endmark): the act belongs to an ended life');
  if(!(ca.n===1&&cb.n===1&&ca.done>0)){const tr=o=>o.p.evaluate(()=>COOPW.tr.slice(-30));console.log('     (debug) guest before week 1 end',JSON.stringify(preE));console.log('     (debug) guest tr',JSON.stringify(await tr(B)));console.log('     (debug) host tr',JSON.stringify(await tr(A)));for(const o of [A,B])console.log('     (debug) '+(o===A?'host':'guest')+' end/replay probe',JSON.stringify(await o.p.evaluate(()=>window.__t16p||null).catch(e=>e.message)))}
  console.log('     (info) guest end/replay probe',JSON.stringify(await B.p.evaluate(()=>window.__t16p||null).catch(e=>e.message)));
  W1.__tgt=tgt}
 const E1=Object.values(W1.R||{});ok(E1.length>0&&E1.every(o=>Array.isArray(o.emo)&&Array.isArray(o.emoMul)),'emotion + act weights read on every NPC (not an error string)',E1.map(o=>[o.name,o.emo,o.emoMul]).slice(0,4));ok(typeof W1.feel==='string'&&W1.feel.length>10,'BAL.feel read on both seats',W1.feel);
 /* week 2: the guest leaves mid-week and comes back by the link */
 {const k=await A.p.evaluate(()=>COOPW.tm.myKey());await step1(k);await leaveBack(B,A,'week 2 guest');await hook(B);
  ok(await nextWeek(w0+1),'week 2 merged on both');await same('after week 2 (guest rejoined)')}
 /* week 3: the host leaves mid-week and comes back */
 {const k=await A.p.evaluate(()=>COOPW.tm.myKey());await step1(k);await leaveBack(A,B,'week 3 host');await hook(A);
  ok(await nextWeek(w0+2),'week 3 merged on both');const W3=await same('after week 3 (host rejoined)');
 if(W1.__tgt){const q=await B.p.evaluate(([id,why])=>{const v=rivals.find(x=>x&&String(x.id)===String(id));return {q:(S.coopEmo||[]).length,n:(v&&v.mk||[]).filter(c=>c.why===why).length}},[W1.__tgt.id,WHY]);ok(q.q===0&&q.n<=1&&W1ok,'later weeks: the guest dropped the taken entry; the feeling was landed exactly once at week 1 and never applied again (0 now = it ran out: jmoodknow drops a mark at its end khắc k1)',Object.assign({W1ok},q))/* RV-E2-87 F3: «not lost» is gated by W1ok (week-1 n===1 on both seats), not by n<=1 alone */}
  /* the world moved at all (not a frozen probe) */
  const moved=Object.keys(W3.R).filter(id=>W1.R[id]&&JSON.stringify(W1.R[id])!==JSON.stringify(W3.R[id])).length;ok(moved>0,'the world moved between week 1 and week 3 ('+moved+' NPCs changed)')}
 ok(A.errs.length===0&&B.errs.length===0,'no page errors',[A.errs.slice(0,3),B.errs.slice(0,3)]);
 const f=res.filter(r=>!r[0]).length;console.log((f?'FAIL':'PASS')+' coop-emo-seat '+(res.length-f)+'/'+res.length);await b.close();process.exit(f?1:0)})().catch(e=>{console.error(e);process.exit(2)});
