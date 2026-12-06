/* coop-emo-l13 (N14h-r2, FOREMAN E2 c8: level-13 coverage of coop-emo-seat's act legs). At level 13 (N14h default, BAL.coop.thinMax) her act is an
   INTENT the host runs in her context (jcoopthinf F1 runAct): the level-0 path of coop-emo-seat (her own act queue S.coopEmo on the guest, replayed by
   both seats at the merged week, the host's emoDone mark — jcoopone (3)) is not used. What must hold at 13 instead:
   her act's feeling lands ONCE on the host's NPC, nothing queues on her phone, her phone shows the same feeling once (thin view), never twice
   (intent re-sends / view syncs), and never again after the week end. Room at the default level (no ctm-thin flag).
   usage: node dev/test/coop-emo-l13.js [outdir] [workerURL]   (local Worker: wrangler dev on 127.0.0.1) */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const {serve,BASE}=require('./coop-serve.js');
const OUT=path.resolve(process.argv[2]||path.join(__dirname,'../../.tmp/coop-emo-l13'));fs.mkdirSync(OUT,{recursive:true});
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
 const lvl=await B.p.evaluate(()=>({g13:!!(COOPW.gW&&COOPW.gW()),cap:(COOPW.thin&&COOPW.thin.CAP)||null,want:typeof BAL==='object'&&BAL.coop?BAL.coop.thinMax:null}));
 ok(lvl.g13,'the room runs at level 13 (the default: BAL.coop.thinMax) — the guest is a thin seat',lvl);
 /* the test act (the emo-seat act): ONE feeling cause on an NPC; defined on BOTH pages — at 13 her act is an intent the HOST runs in her context */
 const WHY='thử L13 '+Date.now().toString(36);
 for(const o of [A,B])await o.p.evaluate(why=>{ACT.__emoT={n:'Thử L13',f:(a,t)=>{emoSet(t,'vui',40,why);return ''}}},WHY);
 const cz=(o,id)=>o.p.evaluate(([id,why])=>{const v=rivals.find(x=>x&&String(x.id)===String(id));const m=(v&&v.mk||[]).filter(c=>c.why===why);return {n:m.length,s:m.map(c=>c.s),q:(S.coopEmo||[]).length,wk:COOP.state.week||0}},[id,WHY]);
 for(let i=0;i<2;i++){await clear(A);await clear(B)}
 const tgt=await B.p.evaluate(()=>{const v=rivals.find(x=>x&&!x.coop&&x.alive&&!sameHouse(S,x));if(!v)return null;runAct(S,v,'__emoT');try{render()}catch(e){}return {id:v.id,q:(S.coopEmo||[]).length}});
 ok(!!tgt,'guest: her act on an NPC ran (runAct → intent)',tgt);
 if(tgt){
  const hostOne=await until(A,([id,why])=>{const v=rivals.find(x=>x&&String(x.id)===String(id));return !!v&&(v.mk||[]).filter(c=>c.why===why).length>=1},[tgt.id,WHY],20000);
  const a1=await cz(A,tgt.id);
  ok(hostOne&&a1.n===1,'level 13: her act\'s feeling is set ONCE on the host\'s NPC (the host runs her intent; no queue, no merge replay)',a1);
  const b0=await cz(B,tgt.id);
  ok(b0.q===0,'level 13: nothing is queued on her phone (S.coopEmo stays empty: the level-0 queue does not exist at 13)',b0);
  const seen=await until(B,([id,why])=>{const v=rivals.find(x=>x&&String(x.id)===String(id));return !!v&&(v.mk||[]).filter(c=>c.why===why).length>=1},[tgt.id,WHY],30000);
  const b1=await cz(B,tgt.id);
  ok(seen&&b1.n===1&&JSON.stringify(b1.s)===JSON.stringify(a1.s),'level 13: her phone shows that feeling once, the same as the host (thin view)',{a1,b1});
  await sleep(10000);const a2=await cz(A,tgt.id),b2=await cz(B,tgt.id);
  ok(a2.n<=1&&b2.n<=1&&a2.n===b2.n,'level 13: 10 s later never applied twice (intent re-sends / view syncs), the same on both seats',{a2,b2});
  /* week end: both press until the room steps a week (level 13 presses: Sẵn sàng on the guest, the host's go) */
  /* week end at level 13 (coop-e2e press pattern): a press is a READY (host E.hr / guest E.mine = «week:buổi»); the room steps a buổi once both are ready */
  const KEY=o=>o.p.evaluate(()=>(COOP.state.week||0)+':'+(S.buoi||0));
  async function press(o,k0){for(let t=0;t<40;t++){await clear(o);const r=await o.p.evaluate(()=>{if(COOPW.bend||COOPW.pend)return true;const b=document.getElementById('next');if(!b||b.disabled)return false;b.click();return true});
    if(r&&await until(o,k0=>{const E=COOPW.thin&&COOPW.thin.on&&COOPW.thin.on(5)&&COOPW.thin.E;const kk=(COOP.state.week||0)+':'+(S.buoi||0);return !!(COOPW.bend||COOPW.pend||document.getElementById('next').disabled||kk!==k0||(E&&(E.hr===kk||E.mine===kk)))},k0,2500))return true;await sleep(250)}return false}
  const w0=a2.wk;let stepped=false;{const t0=Date.now();while(Date.now()-t0<300000){const k0=await KEY(A);await press(A,k0);await press(B,k0);
   for(let t=0;t<60;t++){const ka=await KEY(A),kb=await KEY(B);if(ka!==k0&&kb!==k0)break;await clear(A);await clear(B);await sleep(300)}
   const wa=await A.p.evaluate(()=>COOP.state.week||0),wb=await B.p.evaluate(()=>COOP.state.week||0);if(wa>w0&&wb>w0){stepped=true;break}}}
  ok(stepped,'the room stepped a week (both seats)',{w0});
  if(stepped){await sleep(4000);const a3=await cz(A,tgt.id),b3=await cz(B,tgt.id);
   ok(a3.n<=1&&b3.n<=1&&a3.n===b3.n&&b3.q===0,'level 13 after the week end: the feeling was never landed again (≤ 1, same on both seats; 0 = it ran out: jmoodknow ends a cause at its khắc), no queue',{a3,b3})}}
 ok(!A.errs.length&&!B.errs.length,'no page errors',[A.errs.slice(0,3),B.errs.slice(0,3)]);
 const f=res.filter(r=>!r[0]).length;console.log((f?'FAIL':'PASS')+' coop-emo-l13 '+(res.length-f)+'/'+res.length);await b.close();process.exit(f?1:0)})().catch(e=>{console.error(e);process.exit(2)});
