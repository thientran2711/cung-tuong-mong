/* review/coop-rebirth-resync (F A-COOP #3 room RCT6 «Ban hoa b1 every kiếp»): a life that ENDS in a co-op room (ban hoa / death), then the
   seat leaves and comes back («Trở lại phòng» / the room link / ANOTHER device) must begin the NEXT kiếp (Luân hồi), never get the ended life
   back alive just before its end (LIVE: her seat copy + the room still held the life alive → the same ending again, the room never reached a
   week end). Cases: G1 guest ban hoa → same device; H1 host death → same device; G2 guest death → another device (server seat copy only).
   Then both play one week (the room is not blocked). usage: node dev/test/coop-rebirth-end.js [outdir] [workerURL] */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const {serve,BASE}=require('./coop-serve.js');
const OUT=path.resolve(process.argv[2]||path.join(__dirname,'../../.tmp/coop-night'));fs.mkdirSync(OUT,{recursive:true});
const WURL=process.argv[3]||'https://ctm-coop.victoria-tntt.workers.dev';
const res=[];const ok=(c,m,x)=>{res.push([!!c,m]);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x):''))};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const DCL={waitUntil:'domcontentloaded'};
async function mk(b,name,vp){const ctx=await b.newContext({viewport:{width:vp[0],height:vp[1]},deviceScaleFactor:vp[2],hasTouch:true,isMobile:vp[0]<1100,reducedMotion:'reduce'});
  await serve(ctx);await ctx.addInitScript(u=>{window.COOP_URL=u},WURL);
  if(process.env.RV_TR)await ctx.addInitScript(()=>{const iv=setInterval(()=>{try{const W=window.COOPW;if(!W||!W.tr||W.tr.__rv)return;const t=W.tr;const p0=t.push;t.push=function(...a){try{for(const x of a)if(/^(date|night|nready|ngo|week|end|re-end|endHold|nf fin)/.test(String(x))){(window.__rvtr=window.__rvtr||[]).push([Date.now()%1e6,String(x),'pend',W.pend,'sent',W.sent,'b',S&&S.buoi,'Q',Q.length,'d',S&&((S.turn||0)*3+(S.tuan||0)),'nfC',S&&S.nfC,'nfFin',S&&S.nfFin,'nfN',S&&S.nfN,'sx',(()=>{try{const R=S&&S.selxRm;return R?JSON.stringify({in:R.in,clk:R.clk}):'-'}catch(e){return'?'}})(),'base',(()=>{try{const B=COOPW.base&&COOPW.base.W&&COOPW.base.W.S;return B?B.turn+'/'+B.tuan:'-'}catch(e){return'?'}})()].join(' '));if(window.__rvtr.length>120)window.__rvtr.shift()}}catch(e){}return p0.apply(this,a)};t.__rv=1}catch(e){}},200)});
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
   const m=document.getElementById('modal');if(!m||m.hidden)return typeof S!=='undefined'&&S&&S.mg?'mg':'';const all=[...m.querySelectorAll('button:not([disabled])')].filter(x=>x.offsetParent!==null);const b=all.find(x=>/^Nhận thân phận/.test(x.textContent.trim()))||all.find(x=>!x.dataset.kcp&&/Nhận thân phận|Nhập cung|Tiến cung|Vào cung/.test(x.textContent))||m.querySelector('#mr button:not([disabled]),.k3foot button:not([disabled])')||m.querySelector('.opts button:not([disabled]):not([data-kcp])')||m.querySelector('.kbk-x,[aria-label="Đóng"]')||[...m.querySelectorAll('.dlg .kit-x')].find(x=>x.offsetParent!==null);if(b){b.click();return'x'}return'stuck'}).catch(()=>'err');
  if(st==='mg'){await o.p.evaluate(()=>{try{S.mg=null;render()}catch(e){}});continue}
  if(st!=='x')return st;await sleep(200)}return'many'}
const K=o=>o.p.evaluate(()=>({k:COOPW.tm.myKey(),rk:COOPW.tm.roomKey(),v:COOPW.tm.view(),bend:COOPW.bend,pend:COOPW.pend,pb:!!COOPW.pendBuoi,Q:Q.length,mg:!!S.mg,next:document.getElementById('next').textContent,chip:(document.getElementById('kctm')||{}).textContent||'',chipOn:!!(document.getElementById('kctm')&&!document.getElementById('kctm').hidden)}));
const RVFN=()=>({Q:Q.map(m=>m&&{t:m.t,pid:m.pid,h:String(m.h||'').replace(/<[^>]+>/g,'').slice(0,160),n:(m.opts||[]).map(x=>x.n)}),mh:(document.getElementById('modal')||{}).hidden,mcls:(document.getElementById('modal')||{}).className,bt:[...document.querySelectorAll('button')].filter(x=>x.offsetParent!==null&&!x.closest('#tabs')).map(x=>(x.disabled?'-':'')+x.textContent.trim().slice(0,30)).slice(0,14),top:(()=>{const e=document.elementFromPoint(innerWidth/2,innerHeight/2);return e?(e.id||e.className):''})(),kme:[...document.querySelectorAll('.kmend')].map(e=>{const r=e.getBoundingClientRect();const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return{t:e.textContent.trim(),par:e.parentElement&&(e.parentElement.id+'.'+e.parentElement.className),op:!!e.offsetParent,dis:e.disabled,r:[r.left|0,r.top|0,r.width|0,r.height|0],hit:h?(h===e||e.contains(h))?'SELF':(h.tagName+'#'+h.id+'.'+String(h.className).slice(0,60)):null}}),dawn:(()=>{const d=document.getElementById('dawn');return d&&{h:d.hidden,c:d.className}})(),kmov:[...document.querySelectorAll('.kmov')].map(v=>{const b=v.querySelector('[data-km-close],.kmend');const r=b&&b.getBoundingClientRect();const h=r&&r.width?document.elementFromPoint(r.left+r.width/2,r.top+r.height/2):null;return{id:v.id,c:String(v.className).slice(0,80),done:!!v.querySelector('.km-done'),b:b&&b.textContent.trim(),bop:b&&!!b.offsetParent,br:r&&[r.left|0,r.top|0,r.width|0,r.height|0],hit:h?(b===h||b.contains(h)?'SELF':h.tagName+'.'+String(h.className).slice(0,40)):null}}),kmq:typeof KMQ!=='undefined'?KMQ.length:null,kmBusy:typeof kmBusy!=='undefined'?kmBusy:null,kroulw:!!document.getElementById('kroulw'),kmEndN:window.__kmEndN||0});
const RVD=async(tag,...os)=>{for(const o of os){try{if(process.env.RV_TR)console.log('RVTR',tag,o.name,JSON.stringify(await o.p.evaluate(()=>window.__rvtr||[])));console.log('RVDUMP',tag,o.name,JSON.stringify(await o.p.evaluate(RVFN)),'tap',await require('./lib/coop-clear.js').tap(o))}catch(e){console.log('RVDUMP err',e.message)}}};
const press1=o=>o.p.evaluate(()=>{const b=document.getElementById('next');if(!b||b.disabled)return false;b.click();return true});
async function press(o,ms=20000){const t0=Date.now();while(Date.now()-t0<ms){if(await press1(o))return true;await clear(o);await sleep(300)}return false}
async function join(B,code){await B.page();await B.p.goto(BASE+'?room='+code,DCL);await B.p.waitForTimeout(3000);await tapText(B,/^Vào phòng|^Tiếp tục/,4000)}

(async()=>{const b=await chromium.launch(/\/\/(127\.0\.0\.1|localhost)[:/]/.test(WURL)?{args:['--disable-features=BlockInsecurePrivateNetworkRequests,PrivateNetworkAccessSendPreflights,LocalNetworkAccessChecks']}:{});
 let A=await mk(b,'host',[755,1000,2]),B=await mk(b,'guest',[1180,820,1]);
 await A.page();await A.p.goto(BASE,DCL);await A.p.waitForTimeout(3000);
 ok(await tapText(A,/^(Chơi cùng bạn|Cùng hảo hữu)/),'A: Cùng hảo hữu');await A.p.waitForTimeout(600);
 ok(await tapText(A,/^(Mời bạn|Mời hảo hữu)/),'A: Mời hảo hữu');
 ok(await until(A,()=>COOP.code&&COOP.seat==='a'),'A has a room');const code=await A.p.evaluate(()=>COOP.code);console.log('room',code);
 await join(B,code);ok(await until(B,()=>COOP.seat==='b'&&!COOP.frozen,null,60000),'B in seat b');
 const inGame=o=>o.p.evaluate(()=>!!(COOPW.on&&typeof S!=='undefined'&&S&&!S.dead&&!COOPW.inLife&&document.getElementById('title').hidden&&!document.getElementById('kroul')&&document.getElementById('next').offsetParent)).catch(()=>false);
 async function both(ms=150000){const t0=Date.now();while(Date.now()-t0<ms){await clear(A);await clear(B);if(await inGame(A)&&await inGame(B))return true;await sleep(700)}return false}
 ok(await both(),'both chose their thân phận and are in the game');
 const me=o=>o.p.evaluate(()=>({n:S&&S.name,dead:!!(S&&S.dead),life:COOPW.life||0,inLife:!!COOPW.inLife,w:COOP.state.week,P:(()=>{const P=COOPW.base&&COOPW.base.P&&COOPW.base.P[COOPW.seat];return P?{n:P.name,life:P.life||0,dead:!!P.dead}:null})(),tr:(COOPW.tr||[]).slice(-8)})).catch(e=>({err:e.message}));
 const carry=X=>X.p.evaluate(code=>{const p={};p[code]=COOP.pidFor(code);return {rooms:localStorage.getItem('ctm-coop-rooms')||'[]',pids:JSON.stringify(p)}},code);
 async function rejoin(X,host){await X.page();await X.p.goto(host?BASE:BASE+'?room='+code,DCL);await X.p.waitForTimeout(3000);
  if(host){await tapText(X,/^(Chơi cùng bạn|Cùng hảo hữu)/);await X.p.waitForTimeout(600);await tapText(X,/^Trở lại phòng/)}else await tapText(X,/^Vào phòng|^Tiếp tục/,4000);
  return until(X,s=>COOP.seat===s&&!COOP.frozen&&!!(window.COOPW&&COOPW.on),host?'a':'b',60000)}
 const CASES=process.env.RV_ONLYN?[]:[['G1 guest ban hoa, same device','b','end',false],['H1 host dies, same device','a','die',false],['G2 guest dies, another device','b','die',true]];
 for(const [tag,seat,how,xdev] of CASES){const isHost=seat==='a';let X=isHost?A:B;const Y=isHost?B:A;
  for(let i=0;i<3;i++){await clear(A);await clear(B);await sleep(300)}
  await X.p.evaluate(()=>{spend(1);render()});await sleep(4500);/* her rolling seat copy is on the server (SEAT_MS) */
  const x0=await me(X);const cr=xdev?await carry(X):null;
  await X.p.evaluate(h=>{if(h==='end')over('Bị ban hoa','Thử: bị ban hoa ở Điện tuyển.','Bị ban hoa, xuất cung');else die('Thử: trúng gió')},how);await sleep(2500);
  const x1=await me(X);ok(x1.dead,tag+': the life ended',x1);
  await X.p.close();ok(await until(Y,()=>COOP.frozen,null,60000),tag+': '+Y.name+' sees the wait');
  if(xdev){const N=await mk(b,X.name+'-new',isHost?[1180,820,2]:[755,1000,2]);await N.ctx.addInitScript(c=>{if(!localStorage.getItem('ctm-coop-pids')){localStorage.setItem('ctm-coop-rooms',c.rooms);localStorage.setItem('ctm-coop-pids',c.pids)}},cr);X=N;if(isHost)A=N;else B=N}
  ok(await rejoin(X,isHost),tag+': back in the room');await sleep(2500);
  const x2=await me(X);const back=!!(x2.n===x0.n&&!x2.dead&&!x2.inLife);
  ok(!back,tag+': the ended life does NOT come back alive (no replay of its end)',{x0:{n:x0.n,life:x0.life},x2});
  const t0=Date.now();let x3=null;while(Date.now()-t0<120000){await clear(X);await clear(Y);x3=await me(X);if(x3.n&&!x3.dead&&!x3.inLife&&x3.life>x0.life)break;await sleep(700)}
  ok(x3&&x3.n&&!x3.dead&&!x3.inLife&&x3.life>x0.life,tag+': a NEW kiếp in the same room (Luân hồi, life counts on)',{x0:{n:x0.n,life:x0.life},x3});
  ok(await both(60000),tag+': both in the game again');
  let seen=false;{const t1=Date.now();while(Date.now()-t1<40000&&!seen){await clear(X);await clear(Y);const xn=await X.p.evaluate(()=>S&&!S.dead&&!COOPW.inLife?S.name:null).catch(()=>null);/* her new life can itself end at its first selection (tú nữ road, ban hoa): follow her CURRENT life */seen=!!xn&&await Y.p.evaluate(n=>{const f=COOPW.friend&&COOPW.friend();if(f&&f.name===n)return true;/* a new life as a palace servant sits in her mistress's staff (jcoopworld placeFriend friendSrv), not among the consorts */return (rivals||[]).some(v=>v&&!v.coop&&(v.staff||[]).some(x=>x&&x.coop&&x.name===n))},xn);if(!seen)await sleep(700)}}ok(seen,tag+': '+Y.name+' sees the friend\'s new life',await me(Y))}
 /* the room is not blocked: one more week for both */
 {const D=o=>o.p.evaluate(()=>({w:COOP.state.week,pend:!!COOPW.pend}));const w0=(await D(A)).w;
  const t0=Date.now();let okW=false;while(Date.now()-t0<240000){await clear(A);await clear(B);for(const o of [A,B])await o.p.evaluate(()=>{const n=document.getElementById('next');if(n&&!n.disabled)n.click()}).catch(()=>{});
   const a=await D(A),c=await D(B);if(a.w>w0&&c.w>w0&&!a.pend&&!c.pend){okW=true;break}await sleep(600)}
  const dmp=o=>o.p.evaluate(()=>({wk:COOP.state.week,ended:COOP.state.ended,k:(typeof wk==='function'?wk():0)+':'+(S.buoi||0),Q:Q.length,q0:Q[0]&&String(Q[0].t||'').slice(0,40),mg:!!S.mg,next:document.getElementById('next').textContent,dis:document.getElementById('next').disabled,bend:COOPW.bend,pend:COOPW.pend,sent:COOPW.sent,nrdy:COOPW.nrdy,ngoW:COOPW.ngoW,inLife:COOPW.inLife,life:COOPW.life,tr:COOPW.tr.slice(-24)})).catch(e=>e.message);
  ok(okW,'after the three ends + rebirths: a week end is reached by both seats',okW?undefined:[await dmp(A),await dmp(B)]);if(!okW&&process.env.RV_DUMP){for(const o of [A,B]){console.log('RVDUMP',o.name,JSON.stringify(await o.p.evaluate(()=>({Q:Q.map(m=>m&&{t:m.t,pid:m.pid,h:String(m.h||'').replace(/<[^>]+>/g,'').slice(0,160),n:(m.opts||[]).map(x=>x.n)}),mh:(document.getElementById('modal')||{}).hidden,mcls:(document.getElementById('modal')||{}).className,bt:[...document.querySelectorAll('button')].filter(x=>x.offsetParent!==null&&!x.closest('#tabs')).map(x=>(x.disabled?'-':'')+x.textContent.trim().slice(0,30)).slice(0,14),top:(()=>{const e=document.elementFromPoint(innerWidth/2,innerHeight/2);return e?(e.id||e.className):''})(),kme:[...document.querySelectorAll('.kmend')].map(e=>{const r=e.getBoundingClientRect();const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return{t:e.textContent.trim(),par:e.parentElement&&(e.parentElement.id+'.'+e.parentElement.className),op:!!e.offsetParent,dis:e.disabled,r:[r.left|0,r.top|0,r.width|0,r.height|0],hit:h?(h===e||e.contains(h))?'SELF':(h.tagName+'#'+h.id+'.'+String(h.className).slice(0,60)):null}}),dawn:(()=>{const d=document.getElementById('dawn');return d&&{h:d.hidden,c:d.className}})(),kmov:[...document.querySelectorAll('.kmov')].map(v=>{const b=v.querySelector('[data-km-close],.kmend');const r=b&&b.getBoundingClientRect();const h=r&&r.width?document.elementFromPoint(r.left+r.width/2,r.top+r.height/2):null;return{id:v.id,c:String(v.className).slice(0,80),done:!!v.querySelector('.km-done'),b:b&&b.textContent.trim(),bop:b&&!!b.offsetParent,br:r&&[r.left|0,r.top|0,r.width|0,r.height|0],hit:h?(b===h||b.contains(h)?'SELF':h.tagName+'.'+String(h.className).slice(0,40)):null}}),kmq:typeof KMQ!=='undefined'?KMQ.length:null,kmBusy:typeof kmBusy!=='undefined'?kmBusy:null,kroulw:!!document.getElementById('kroulw'),kmEndN:window.__kmEndN||0}))))}await RVD('WEEK',A,B);for(const o of [A,B]){try{console.log('RVFIRST',o.name,await require('./lib/coop-clear.js').tap(o))}catch(e){console.log('RVFIRST err',e.message)}}await shot(A,'rv-stuck-A');await shot(B,'rv-stuck-B')}}
 /* N1 (F A-COOP #3 room 3T7K wk70): the guest is ready at tối (her «rd» out) but holds no «where» of her tối (she missed it: rejoin / reload /
    a new life at tối); the host commits, runs his night and ends. Before: her night waited for a «where» that never comes (his next one is
    buổi 0) → «Chờ hảo hữu…» for ever, server ended.b false, host «Đợi hảo hữu xong tuần». */
 {const D=o=>o.p.evaluate(()=>({w:COOP.state.week,b:S.buoi||0,pend:!!COOPW.pend,sent:COOPW.sent,ended:COOP.state.ended,next:document.getElementById('next').textContent,dis:document.getElementById('next').disabled,wk:COOPW.whereKey,tr:COOPW.tr.slice(-12),nf:(()=>{try{const x=S.nfX;return x&&{d:x.d,st:x.st,me:x.me,fr:x.fr,dlg:x.dlg,age:x.at?Date.now()-x.at:null}}catch(e){return null}})(),nfW:S.nfW,nfFin:S.nfFin,nfC:S.nfC,day:(S.turn||0)*3+(S.tuan||0),ngo:COOPW.ngo,ngoW:COOPW.ngoW,nrdy:COOPW.nrdy,nfr:COOPW.nfr,Q:Q.length,q0:Q[0]&&(Q[0].pid||String(Q[0].t||'').slice(0,30))})).catch(e=>e.message);
  const LAST=await A.p.evaluate(()=>typeof B4L==='number'?B4L:3);const press=o=>o.p.evaluate(()=>{const n=document.getElementById('next');if(n&&!n.disabled){n.click();return true}return false}).catch(()=>false);
  let t0=Date.now();while(Date.now()-t0<180000){await clear(A);await clear(B);const a=await D(A),c=await D(B);if(a.b>=LAST&&c.b>=LAST)break;if(a.b<LAST)await press(A);if(c.b<LAST)await press(B);await sleep(600)}
  const w0=(await D(A)).w;let rd=false;t0=Date.now();while(Date.now()-t0<30000&&!rd){await clear(B);await press(B);await sleep(500);rd=await B.p.evaluate(()=>!!(COOPW.nReady&&COOPW.nReady()))}
  ok(rd,'N1: guest ready at tối',await D(B));if(!rd&&process.env.RV_DUMP){await RVD('N1pre',A,B);await shot(B,'rv-n1pre-B')}
  await B.p.evaluate(()=>{COOPW.whereKey='missed'});/* she holds no «where» of this tối */
  t0=Date.now();let okN=false;while(Date.now()-t0<120000){await clear(A);await clear(B);await press(A);await B.p.evaluate(()=>{try{COOPW.nCheck()}catch(e){}});const a=await D(A),c=await D(B);if(a.w>w0&&c.w>w0){okN=true;break}if(process.env.RV_N1&&((Date.now()-t0)/1000|0)%15<1)console.log('N1T',((Date.now()-t0)/1000|0),JSON.stringify({A:a.nf,Ab:a.b,Ad:a.dis,Ae:a.ended,AQ:a.q0,Bw:c.wk,Bng:c.ngoW,Bnf:c.nf,BW:c.nfW,BF:c.nfFin,Bp:c.pend,BQ:c.q0}));await sleep(700)}
  console.log('N1 elapsed',((Date.now()-t0)/1000|0),'s ok',okN);
  ok(okN,'N1: guest without the tối «where», host ends first → her night runs, the week merges',okN?undefined:[await D(A),await D(B)]);if(!okN&&process.env.RV_DUMP){await RVD('N1',A,B);await shot(A,'rv-n1-A');await shot(B,'rv-n1-B')}}
 /* N2 (coop-e2e SWAP1 on LIVE f7ea14b7, week 1: guest pend:true, sent -1, Q 0, no modal, not frozen, > 90 s): her week end is held by a
    gate (here a card in Q) that then clears with NO event (the card is dropped, no closeModal / render) → before: nothing retried, the seat
    waited for ever; now the heartbeat retries: her end goes out within a few seconds */
 {const D=o=>o.p.evaluate(()=>({w:COOP.state.week,b:S.buoi||0,pend:!!COOPW.pend,sent:COOPW.sent,wk:typeof wk==='function'?wk():null,ended:COOP.state.ended,Q:Q.length,tr:COOPW.tr.slice(-10)})).catch(e=>e.message);
  await sleep(1500);const h=await B.p.evaluate(()=>{Q.push({t:'N2 thẻ thử'});COOPW.pend=true;try{render()}catch(e){}return{pend:COOPW.pend,sent:COOPW.sent,Q:Q.length}});
  await sleep(1500);const held=await D(B);ok(held.pend&&held.sent!==held.wk,'N2: a card in Q holds her week end',held);
  await B.p.evaluate(()=>{Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true});/* dropped silently: no closeModal, no render */
  const t0=Date.now();let gone=null;while(Date.now()-t0<12000){gone=await D(B);if(gone.sent===gone.wk||(gone.ended&&gone.ended.b))break;await sleep(400)}
  ok(gone&&(gone.sent===gone.wk||(gone.ended&&gone.ended.b)),'N2: the gate clears with no event → her week end still goes out (heartbeat)',[h,gone])}
 for(const o of [A,B])ok(!o.errs.length,o.name+': no page errors',o.errs.slice(0,5));
 const bad=res.filter(r=>!r[0]);console.log(`\n${res.length-bad.length}/${res.length} passed`);fs.writeFileSync(OUT+'/result.txt',res.map(r=>(r[0]?'ok  ':'FAIL')+' '+r[1]).join('\n')+'\n');
 await b.close();process.exit(bad.length?1:0)})().catch(e=>{console.error(e);process.exit(2)});
