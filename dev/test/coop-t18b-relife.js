/* coop-t18b-relife (T18b, E2-COOP-3; law 6 real world + law 11 every attach caller, both seats).
   Fault (T16 run 4 on LIVE): a SECOND life build inside one life turn — jcoopworld's nlRun / start wrappers attach a FRESH roll whenever they
   run — threw away the life she was already living: S rebuilt from a new roll, her acts since the last merge (S.coopEmo), khắc and marks gone.
   Forced state: both seats in the game, the seat living its accepted life (CW.inLife false, S alive) with an act / marks on S; then each attach
   caller runs once more: start() (= the end card's «Chuyển kiếp» onClose / newLife), nlRun(nlGet()) (= Luân hồi go / «Đổi thân phận»),
   COOPW.attach(). Pass = her life is untouched (same S object, name, life number, marks, act queue). Controls (the rule must not block a real
   new life): her life ends → REAL tap «Chuyển kiếp» → a new life (life + 1) → REAL tap «Nhận thân phận»; and inside that rebirth (before she
   accepts) «Đổi thân phận» still rolls a new person.
   usage: node dev/test/coop-t18b-relife.js [outdir] [workerURL]   (local Worker: wrangler dev on 127.0.0.1) */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const {serve,BASE}=require('./coop-serve.js');
const OUT=path.resolve(process.argv[2]||path.join(__dirname,'../../.tmp/coop-t18b'));fs.mkdirSync(OUT,{recursive:true});
const WURL=process.argv[3]||'http://127.0.0.1:8788';
const res=[];const ok=(c,m,x)=>{res.push([!!c,m]);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x):''))};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));const DCL={waitUntil:'domcontentloaded'};
async function mk(b,name,vp){const ctx=await b.newContext({viewport:{width:vp[0],height:vp[1]},deviceScaleFactor:vp[2],hasTouch:true,isMobile:vp[0]<1100,reducedMotion:'reduce'});
 await serve(ctx);await ctx.addInitScript(u=>{window.COOP_URL=u},WURL);
 const o={ctx,name,errs:[]};o.page=async()=>{const p=await ctx.newPage();p.setDefaultTimeout(30000);p.setDefaultNavigationTimeout(120000);
  p.on('pageerror',e=>o.errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|favicon|navigator.vibrate|WebSocket/.test(m.text()))o.errs.push('console: '+m.text())});o.p=p;return p};return o}
async function until(o,fn,arg,ms=30000){try{await o.p.waitForFunction(fn,arg,{timeout:ms,polling:250});return true}catch(e){return false}}
async function tapText(o,re,ms=8000){const t0=Date.now();while(Date.now()-t0<ms){const h=await o.p.evaluateHandle(src=>{const R=new RegExp(src);return [...document.querySelectorAll('button,a,[role=button]')].find(b=>b.offsetParent!==null&&!b.disabled&&R.test(b.textContent.trim()))||null},re.source);const el=h.asElement();if(el){try{await el.click({timeout:5000});return true}catch(e){}}await sleep(250)}return false}
/* a REAL tap: page.mouse at the centre of a visible button whose text matches, only when it is the top element there (a player's finger) */
async function realTap(o,re,ms=15000){const t0=Date.now();while(Date.now()-t0<ms){const r=await o.p.evaluate(src=>{const R=new RegExp(src);for(const b of document.querySelectorAll('button,[role=button]')){if(b.offsetParent===null||b.disabled||!R.test(b.textContent.trim()))continue;b.scrollIntoView({block:'center'});const q=b.getBoundingClientRect();const x=q.left+q.width/2,y=q.top+q.height/2;const h=document.elementFromPoint(x,y);if(h&&(h===b||b.contains(h)))return [x,y,b.textContent.trim().slice(0,30)]}return null},re.source);
  if(r){await o.p.mouse.click(r[0],r[1]);return r[2]}await sleep(300)}return null}
async function realTapSel(o,sel,ms=15000){const t0=Date.now();while(Date.now()-t0<ms){const r=await o.p.evaluate(sel=>{for(const b of document.querySelectorAll(sel)){if(b.offsetParent===null||b.disabled)continue;b.scrollIntoView({block:'center'});const q=b.getBoundingClientRect();const x=q.left+q.width/2,y=q.top+q.height/2;const h=document.elementFromPoint(x,y);if(h&&(h===b||b.contains(h)))return [x,y,b.textContent.trim().slice(0,30)]}return null},sel);
  if(r){await o.p.mouse.click(r[0],r[1]);return r[2]}await sleep(300)}return null}
async function clear(o,n=25){for(let i=0;i<n;i++){const st=await require('./lib/coop-clear.js').first(o,()=>{const m=document.getElementById('modal');if(!m||m.hidden)return typeof S!=='undefined'&&S&&S.mg?'mg':'';const all=[...m.querySelectorAll('button:not([disabled])')].filter(x=>x.offsetParent!==null);const b=all.find(x=>/^Nhận thân phận/.test(x.textContent.trim()))||m.querySelector('#mr button:not([disabled])')||all[0];if(b){b.click();return'x'}return''});
  if(st==='mg'){await o.p.evaluate(()=>{try{S.mg=null;render()}catch(e){}});continue}if(st!=='x')return st;await sleep(200)}return'many'}
async function join(B,code){await B.page();await B.p.goto(BASE+'?room='+code,DCL);await B.p.waitForTimeout(3000);await tapText(B,/^Vào phòng|^Tiếp tục/,4000)}
const living=o=>o.p.evaluate(()=>!!(COOPW.on&&!COOPW.inLife&&typeof S!=='undefined'&&S&&!S.dead&&document.getElementById('title').hidden&&!document.getElementById('kroul')&&document.getElementById('next').offsetParent)).catch(()=>false);
/* her life as it stands: the same S object (tag), name, life number, the marks the test put on it, her act queue */
const LIFE=o=>o.p.evaluate(()=>({tag:S.__t18b||null,same:window.__t18bS===S,n:S.name,life:COOPW.life||0,used:typeof used==='number'?used:null,q:(S.coopEmo||[]).map(e=>e.id),dead:!!S.dead,inLife:!!COOPW.inLife,relife:COOPW.relifeN||0,tr:(COOPW.tr||[]).slice(-4)}));
(async()=>{const b=await chromium.launch(/\/\/(127\.0\.0\.1|localhost)[:/]/.test(WURL)?{args:['--disable-features=BlockInsecurePrivateNetworkRequests,PrivateNetworkAccessSendPreflights,LocalNetworkAccessChecks']}:{});
 const A=await mk(b,'host',[755,1000,1]),B=await mk(b,'guest',[1180,820,1]);
 await A.page();await A.p.goto(BASE,DCL);await A.p.waitForTimeout(3000);
 ok(await tapText(A,/^(Chơi cùng bạn|Cùng hảo hữu)/),'A: Cùng hảo hữu');await A.p.waitForTimeout(600);ok(await tapText(A,/^(Mời bạn|Mời hảo hữu)/),'A: Mời hảo hữu');
 ok(await until(A,()=>COOP.code&&COOP.seat==='a'),'A has a room');const code=await A.p.evaluate(()=>COOP.code);console.log('room',code);
 await join(B,code);ok(await until(B,()=>COOP.seat==='b'&&!COOP.frozen,null,60000),'B in seat b');
 async function both(ms=150000){const t0=Date.now();while(Date.now()-t0<ms){await clear(A);await clear(B);if(await living(A)&&await living(B))return true;await sleep(700)}return false}
 ok(await both(),'both chose their thân phận and are in the game');for(let i=0;i<3;i++){await clear(A);await clear(B);await sleep(300)}
 /* part 1: a second life build while she lives her accepted life — every attach caller, both seats */
 const CALLERS=[['start() (end-card onClose / newLife path)',()=>start()],['nlRun(nlGet()) (Luân hồi go / reroll path)',()=>nlRun(nlGet())],['COOPW.attach()',()=>COOPW.attach()]];
 for(const [o,seat] of [[B,'guest'],[A,'host']])for(const [cn,fn] of CALLERS){
  for(let i=0;i<2;i++){await clear(A);await clear(B)}
  if(!await living(o)){const t0=Date.now();while(Date.now()-t0<60000&&!await living(o)){await clear(A);await clear(B);await sleep(500)}}
  const tok=seat+'-'+Date.now().toString(36);
  const pre=await o.p.evaluate(tok=>{window.__t18bS=S;S.__t18b=tok;try{spend(1)}catch(e){}
   /* her act on an NPC (the emo-seat act: on the guest it queues in S.coopEmo for the merge) */
   const v=rivals.find(x=>x&&!x.coop&&x.alive&&!sameHouse(S,x));if(v){ACT.__emoT={f:(a,t)=>{emoSet(t,'vui',40,'thử T18b');return ''}};try{runAct(S,v,'__emoT')}catch(e){}delete ACT.__emoT}try{render()}catch(e){}
   return true},tok);await sleep(400);const L0=await LIFE(o);
  let err=null;try{await o.p.evaluate('('+fn.toString()+')()')}catch(e){err=e.message.split('\n')[0]}await sleep(1500);
  const L1=await LIFE(o);
  ok(pre&&L1.same&&L1.tag===tok&&L1.n===L0.n&&L1.life===L0.life&&L1.used===L0.used&&JSON.stringify(L1.q)===JSON.stringify(L0.q)&&!L1.dead&&!L1.inLife,
   seat+': '+cn+' while she lives her accepted life → her life untouched (same S, name, life no., khắc, act queue)',{L0:{n:L0.n,life:L0.life,used:L0.used,q:L0.q},L1:{same:L1.same,tag:L1.tag===tok,n:L1.n,life:L1.life,used:L1.used,q:L1.q,inLife:L1.inLife,relife:L1.relife,tr:L1.tr},err});
  /* a before-twin rolled a new life card over her: take it so the next case starts from a living life again */
  if(!L1.same){for(let i=0;i<6;i++){await clear(o);await sleep(400)}}}
 /* part 2 (control): a REAL end still gives a new life — guest dies, REAL taps «Chuyển kiếp» → new life → «Đổi thân phận» rolls again → «Nhận thân phận» */
 for(let i=0;i<3;i++){await clear(A);await clear(B);await sleep(300)}
 const g0=await LIFE(B);await B.p.evaluate(()=>{try{pdSet(Math.max(pdGet(),(typeof PD_COST==='number'?PD_COST:10)*3))}catch(e){}die('Thử T18b: trúng gió')});await sleep(3000);
 /* setup: jkiep locks «Đổi thân phận» after an unfinished life (NL_KEY lock); lift it so the reroll road is open to tap (the lock is not what T18b tests) */
 await B.p.evaluate(()=>{try{const d=store.get(NL_KEY);if(d&&d.lock){delete d.lock;store.set(NL_KEY,d)}}catch(e){}});
 let t=null;for(let i=0;i<12&&!t;i++){t=await realTap(B,/^Chuyển kiếp$/,2500);if(!t)await realTap(B,/^(Tiếp theo|Một kiếp nhìn lại)/,800)}
 ok(!!t,'control: guest REAL tap «Chuyển kiếp» on her end card',t);
 /* N14h-r2: at level 13 (thin guest) rollAsk sets NLP + inLife at once and her new person comes with the HOST's answer (jcoopthinb lifeRes →
    show → nlCard): the card is up when her S is alive again (level 0: built at once, same condition) — then the life number must be exactly +1 */
 const card=await until(B,()=>typeof NLP!=='undefined'&&!!NLP&&!!COOPW.inLife&&typeof S!=='undefined'&&!!S&&!S.dead,null,30000);await sleep(1500);const g1=await LIFE(B);
 ok(card&&g1.life===g0.life+1&&!g1.dead,'control: her new life is built once (life '+g0.life+' → '+g1.life+'), identity card up',{g0:{n:g0.n,life:g0.life},g1:{n:g1.n,life:g1.life,inLife:g1.inLife}});
 let rr=null;{const t0=Date.now();while(Date.now()-t0<20000&&!rr){rr=await realTapSel(B,'button[data-nl="re"]',1500);if(!rr)await B.p.evaluate(()=>{const s=document.querySelector('#kroul .krskip');if(s)s.click()})}}
 if(!rr)console.log('     reroll miss',JSON.stringify(await B.p.evaluate(()=>({nl:[...document.querySelectorAll('button[data-nl]')].map(x=>[x.dataset.nl,x.offsetParent!==null,x.disabled,x.dataset.why||'',x.getBoundingClientRect().top|0]),pd:[pdGet(),typeof PD_COST==='number'?PD_COST:null],Q0:Q[0]&&Q[0].t}))));
 await sleep(1500);const g2=await LIFE(B);
 ok(!!rr&&g2.n!==g1.n&&!g2.dead&&g2.inLife,'control: inside that rebirth (not accepted yet) REAL tap «Đổi thân phận» still rolls a new person',{rr,g1:g1.n,g2:{n:g2.n,life:g2.life,relife:g2.relife}});
 let ac=null;{const t0=Date.now();while(Date.now()-t0<30000&&!ac){ac=await realTap(B,/^Nhận thân phận/,1500);if(!ac)await B.p.evaluate(()=>{const s=document.querySelector('#kroul .krskip');if(s)s.click()})}}
 await sleep(2000);const g3=await LIFE(B);ok(!!ac&&!g3.inLife&&!g3.dead&&g3.n===g2.n,'control: REAL tap «Nhận thân phận» → she lives the new life',{ac,g3:{n:g3.n,life:g3.life,inLife:g3.inLife}});
 {const okB=await both(90000);ok(okB,'control: both in the game again',okB?undefined:[await LIFE(A),await LIFE(B)])}
 ok(!A.errs.length&&!B.errs.length,'no page errors',[A.errs.slice(0,3),B.errs.slice(0,3)]);
 const f=res.filter(r=>!r[0]).length;console.log((f?'FAIL':'PASS')+' coop-t18b-relife '+(res.length-f)+'/'+res.length);fs.writeFileSync(OUT+'/result.txt',res.map(r=>(r[0]?'ok  ':'FAIL')+' '+r[1]).join('\n')+'\n');
 await b.close();process.exit(f?1:0)})().catch(e=>{console.error(e);process.exit(2)});
