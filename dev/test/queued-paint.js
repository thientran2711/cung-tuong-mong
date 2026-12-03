/* queued-paint (B-COOP-N14-4; co-op hang ~1/10 «week 1 advanced» + QC-2b leftover «Việc chủ sai»; laws 6 / 11):
   a card queued by the AFTER-STEP tick (jptime ptTick: jsummon smShow «Việc chủ sai» / an answer card, a landing task) must be PAINTED —
   before, nobody painted it unless jdayq's solo wrapper ran (dqUi: off in a co-op room and for bots): the guest's week end waited for an empty Q
   while #modal stayed hidden (endHold Q1) = both seats stuck for ever.
   Real game path: a cung nữ life (origin cn, srvInit), her master's real errand (srvErrPick), the game's own ptErrFrame → S.ordQ, then the tick
   the step wrappers call (PTIME.tick), with the co-op switch on (dqUi off, as on the guest).
   Checks: 1 the card is on screen (#modal shown, «Việc chủ sai»); 2 control: a tick that queues nothing opens nothing; 3 a card already on screen
   stays (no repaint over it); 4 family scan: every step wrapper (nextBuoi / spend / endTurn) whose after-step code can queue a card goes through
   ptTick (the one painted door). FAILS on LIVE 8424b65f (1).
   usage: node dev/test/queued-paint.js   (env QC_WT = worktree; ~20 s) */
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const ROOT=path.resolve(process.env.QC_WT||path.join(__dirname,'../..'));const {serve,BASE}=require('./coop-serve.js');
let pass=0,fail=0;const ok=(c,m,x)=>{c?pass++:fail++;console.log((c?'ok  ':'FAIL')+' '+m+(!c&&x!==undefined?' '+JSON.stringify(x).slice(0,400):''))};
/* 4. family scan (static) */
{const hits=[];for(const f of fs.readdirSync(path.join(ROOT,'dev/build')).filter(f=>/^j.*\.js$/.test(f)&&f!=='all.js')){const s=fs.readFileSync(path.join(ROOT,'dev/build',f),'utf8');
  const re=/(nextBuoi|spend|endTurn)=(?:window\.\1=)?function\(\)\{const r=\w+\.apply\(this,arguments\);([\s\S]{0,400})/g;let m;
  while((m=re.exec(s))){const body=m[2].split('return r}')[0];const q=body.match(/Q\.push|pushDil|smShow|ptTick\(\)|ptOrdTick\(\)/);if(!q)continue;
   const painted=/showModal\(|dqPaintQ/.test(body);hits.push({at:f+':'+m[1],q:q[0],painted,door:q[0]==='ptTick()'})}}
 console.log('     scan: '+hits.map(h=>h.at+' '+h.q+(h.painted?' (paints)':h.door?' (ptTick: painted door)':' UNPAINTED')).join(' | '));
 ok(hits.length>0&&hits.every(h=>h.painted||h.door),'family scan: every after-step queueing paints (or goes through ptTick, the painted door)',hits.filter(h=>!h.painted&&!h.door))}
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000}});await serve(ctx,ROOT);
await ctx.addInitScript(()=>{window.COOP_URL='http://127.0.0.1:9';window.__forceOrigin='cn'});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(BASE+'index.html');
await p.waitForFunction(()=>typeof start==='function'&&typeof ptErrFrame==='function'&&window.PTIME,null,{timeout:120000});
const r=await p.evaluate(()=>{window.__nlInner=1;document.getElementById('title').hidden=true;for(let i=0;i<20&&!(typeof S!=='undefined'&&S&&S.name);i++)start();
 const M=document.getElementById('modal'),mt=()=>(document.getElementById('mt')||{}).textContent;const clr=()=>{Q.length=0;M.hidden=true};
 if(!S.srv)srvInit();const o={srv:!!(isSrv()&&srvM())};
 /* 2. control: nothing due → a tick opens nothing */
 clr();S.ordQ=[];PTIME.tick();o.ctl={Q:Q.length,hid:M.hidden};
 /* 1. her master's errand comes due in the after-step tick; co-op switch on (the guest: dqUi off) */
 const on0=COOPW.on;COOPW.on=true;try{clr();S.srv.err=Object.assign({b:1},srvErrPick());o.frame=ptErrFrame();PTIME.tick()}finally{COOPW.on=on0}
 o.one={Q:Q.map(m=>m.t),hid:M.hidden,mt:mt()};
 /* 3. a card already on screen: a later tick that queues one more never paints over it */
 const top=Q[0];S.srv.err=Object.assign({b:2},srvErrPick());S.ordQ=[];ptErrFrame();PTIME.tick();o.three={same:Q[0]===top,hid:M.hidden,mt:mt(),n:Q.length};
 return o});
ok(r.srv,'setup: a cung nữ life with a master (srvInit)',r);
ok(r.ctl.Q===0&&r.ctl.hid,'control: a tick that queues nothing opens nothing',r.ctl);
ok(r.frame&&r.one.Q[0]==='Việc chủ sai'&&!r.one.hid&&r.one.mt==='Việc chủ sai','the errand card the after-step tick queued is ON SCREEN (co-op switch on)',r.one);
ok(r.three.same&&!r.three.hid,'a card already on screen stays the top card (no repaint over it)',r.three);
ok(!errs.length,'no page errors',errs.slice(0,3));
console.log((fail?'FAIL':'PASS')+' queued-paint '+pass+'/'+(pass+fail));await b.close();process.exit(fail?1:0)})().catch(e=>{console.log('FAIL '+e.message);process.exit(1)});
