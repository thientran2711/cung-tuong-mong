/* scene-owner-scan (B-COOP-THING-7, B-RV-9 REVIEW 4 item 1, LAW 11 family): ONE kit scene layer at a time (KIT §93 kitScene). When a new scene takes the
   layer, the replaced scene's OWNER must end (o.onGone), and a scene's own close() must close ITS layer only. Before, the owner never knew:
     jselxsc (selection days)   — waited for ever on a dialogue of a removed layer; #modal kept inline visibility:hidden (the card under it never showed)
     jsrvsp  (servant rise)     — same (#modal inline hidden, SRVSP.on stuck)
     jkring  (vòng người)       — CUR kept, body.kring-on kept: its #modal.kring-held card invisible for good
     jkring-item (vòng bảo vật) — cur kept, #modal.kri-hide kept
     jdlgs   (side-line scene)  — only its F4 watchdog (polling) ended it
   and Sc.close() of a scene closed WHATEVER scene was open (a dialogue scene that had taken its place).
   In co-op an invisible card = the room step held for ever (coop-week-wait / coop-thin-g «Chờ hảo hữu…» stalls).
   Part 1 (static): every kitScene.open in dev/build/j*.js (kit samples jkitsel / jkitpage aside) passes onGone.
   Part 2 (page, solo, Fold 755x1000): U1 onGone told on replace · U2 close() closes its own layer only · U3 selection scene replaced → SELX_SC ends,
   #modal visible, its card on screen · U4 vòng bảo vật replaced → cur null, kri-hide / kring-on gone · U5 vòng người replaced → cur null, kring-on gone ·
   U6 side-line scene replaced → DLGS.playing false at once · U7 servant scene replaced → SRVSP.on 0, #modal visible.
   usage: python3 dev/build/assemble.py && node dev/test/scene-owner-scan.js [index.html] */
const fs=require('fs'),path=require('path');const ROOT=path.resolve(__dirname,'..');const PAGE=process.argv[2]||'index.html';
let bad=0;const ok=(c,m,x)=>{if(!c)bad++;console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x).slice(0,900):''));return c};
/* ---- part 1: static ---- */
{const B=path.join(ROOT,'build');const rows=[];
 for(const f of fs.readdirSync(B).filter(x=>/^j.*\.js$/.test(x)&&!['jkitsel.js','jkitpage.js'].includes(x))){const s=fs.readFileSync(path.join(B,f),'utf8');let i=-1;
  while((i=s.indexOf('kitScene.open(',i+1))>=0){const call=s.slice(i,i+700);const ln=s.slice(0,i).split('\n').length;rows.push([f+':'+ln,/onGone\s*:/.test(call.slice(0,call.indexOf('})')+2>0?call.indexOf('})')+2:700))])}}
 const miss=rows.filter(r=>!r[1]).map(r=>r[0]);console.log('kitScene.open call sites (owners):',rows.map(r=>r[0]+(r[1]?'':' (NO onGone)')).join(' · '));
 ok(rows.length>=5&&!miss.length,'static: every kitScene owner passes onGone ('+(rows.length-miss.length)+'/'+rows.length+')',miss);
 const k=fs.readFileSync(path.join(B,'jkitsel.js'),'utf8');ok(/P0\.o\.onGone/.test(k)&&/const S0=\{L,o,/.test(k),'static: kitScene.open tells the replaced owner (o.onGone)');
 ok(/close:cb=>\{if\(kitScene\.cur===S0\)/.test(k),'static: a scene\'s close() closes its own layer only');
 /* part 1b: every rule that hides the WHOLE #modal (a card) and what gives it back — a hider with no release = a card nobody sees (LAW 11 inventory) */
 const rd=f=>fs.readFileSync(path.join(B,f),'utf8');const H=[
  ['selection scene: #modal inline visibility (jselxsc selxModal)','jselxsc.js',/onGone:\(\)=>\{me\.gone=1;selxScStop\(me\)\}/],
  ['servant scene: #modal inline visibility (jsrvsp srvspModal)','jsrvsp.js',/onGone:\(\)=>\{const A=SRVSP\.gw/],
  ['vòng bảo vật: #modal.kri-hide (jkring-item kriMH)','jkring-item.js',/onGone:\(\)=>\{const C=kitRingItem\.cur;if\(!C\|\|C\.Sc!==Sc\)return;KRI_DLG=null;kitRingItem\.close\(true\)\}/],
  ['vòng người: body.kring-on #modal.kring-held (jkring)','jkring.js',/onGone:\(\)=>\{if\(CUR&&CUR\.Sc===Sc\)close\(true\)\}/],
  ['side-line scene: card waits under DLGS (jdlgs)','jdlgs.js',/onGone:\(\)=>\{if\(done\)return;/],
  ['item reveal: body.kbh-fgain hides #modal while .kfgain is up (jkrev; the reveal is a .kmov a player taps)','jfx.js',/className="kmov kfgain/],
  ['ink scene: body.kbh-inkov hides #modal.end/.kes while .kmov.km-inkov is up (j93; a .kmov a player taps)','j93.js',/km-inkov/],
  ['life gate: #modal.klifewait (jload; 3 s cap)','jload.js',/Date\.now\(\)-t0>3000/]];
 for(const [n,f,re] of H)ok(re.test(rd(f)),'hider has a release: '+n);}
/* ---- part 2: page ---- */
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();
 const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block',reducedMotion:'reduce'});
 await ctx.route('http://localhost:8813/**',r=>{const u=new URL(r.request().url());const f=path.join(ROOT,decodeURIComponent(u.pathname));if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory())return r.fulfill({status:404,body:''});return r.fulfill({status:200,contentType:f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream',body:fs.readFileSync(f)})});
 const p=await ctx.newPage();p.setDefaultTimeout(240000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.goto('http://localhost:8813/'+PAGE,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof kitScene==='object'&&typeof selxScHall==='function',null,{timeout:240000});
 await p.evaluate(()=>{SLOT=3;document.getElementById('title').hidden=true;try{store.set(NL_KEY,null)}catch(e){}start()});await p.waitForFunction(()=>typeof S!=='undefined'&&S&&S.origin,null,{timeout:60000});
 const wait=ms=>p.waitForTimeout(ms);
 const clean=()=>p.evaluate(()=>{try{kitRing.close(true)}catch(e){}try{kitRingItem.close(true)}catch(e){}try{kitScene.close(true)}catch(e){}document.querySelectorAll('.kscn').forEach(x=>x.remove());document.body.classList.remove('kscn-on','kring-on');const M=document.getElementById('modal');M.style.visibility='';M.classList.remove('kri-hide','kring-held')});
 /* U1 + U2 */
 const u1=await p.evaluate(async()=>{let told=0;const A=kitScene.open({onGone:()=>told++});const B=kitScene.open({});await new Promise(r=>setTimeout(r,60));
  const a={told,Acon:A.L.isConnected,Bcur:kitScene.cur===B};let cb=0;A.close(()=>cb++);a.Bafter=kitScene.cur===B&&B.L.isConnected;a.cb=cb;a.on=document.body.classList.contains('kscn-on');B.close();return a});
 ok(u1.told===1&&!u1.Acon&&u1.Bcur,'U1 a scene replaced by another is told (onGone) and its layer is gone',u1);
 ok(u1.Bafter&&u1.cb===1&&u1.on,'U2 the replaced scene\'s close() leaves the new scene open (and calls back)',u1);
 await clean();
 /* U3 selection scene (jselxsc) */
 const life=await p.evaluate(()=>{for(let i=0;i<600;i++){try{store.set(NL_KEY,null)}catch(e){}start();if(S&&S.origin&&typeof selxDaysFit==='function'&&selxDaysFit())break}S.kcPick='cung';try{nlAccept()}catch(e){return String(e)}return !!S.selx2});
 ok(life===true,'U3 setup: a tú nữ life in its opening days',life);
 const u3=await p.evaluate(async()=>{document.querySelectorAll('.kmov,#kprevov,#kg82,#kpod,.kpod').forEach(x=>x.remove());const ok0=selxScOk();
  Q.unshift({t:'Điện tuyển',h:'<p>scan card</p>',opts:[{n:'Theo hàng'}]});try{showModal()}catch(e){}
  selxScHall();await new Promise(r=>setTimeout(r,400));const M=document.getElementById('modal');const s0={sc:!!SELX_SC,inl:M.style.visibility};
  const X=kitScene.open({});await new Promise(r=>setTimeout(r,300));X.close();await new Promise(r=>setTimeout(r,1500));
  return{ok0,s0,after:{sc:!!SELX_SC,inl:M.style.visibility,vis:getComputedStyle(M).visibility,hid:M.hidden,layers:document.querySelectorAll('.kscn').length,t:(M.innerText||'').slice(0,40)}}});
 ok(u3.ok0&&u3.s0.sc&&u3.s0.inl==='hidden','U3 the selection scene plays over its card (card hidden under it)',u3);
 ok(!u3.after.sc&&u3.after.inl===''&&u3.after.vis==='visible'&&!u3.after.layers,'U3 replaced by another scene → it ends, #modal no longer hidden by it (was: SELX_SC for ever, #modal visibility:hidden)',u3.after);
 await p.evaluate(()=>{try{SELX_SC&&selxScStop(SELX_SC)}catch(e){}});await clean();
 /* U4 vòng bảo vật (jkring-item) over a card */
 const u4=await p.evaluate(async()=>{const M=document.getElementById('modal');const R=kitRingItem.open({key:'scan',title:'Quà mừng',items:()=>[{id:0,name:'Thử',grade:'Thường',qty:1}],acts:()=>[],onClose:()=>kriMH(0)/* as the gift ring */});
  if(!R)return{err:'no ring'};kriMH(1);const s0={cur:!!kitRingItem.cur,on:document.body.classList.contains('kring-on')};
  const X=kitScene.open({});await new Promise(r=>setTimeout(r,120));const a={cur:!!kitRingItem.cur,on:document.body.classList.contains('kring-on'),kh:M.classList.contains('kri-hide')};X.close();return{s0,a}});
 ok(u4.s0&&u4.s0.cur&&u4.a&&!u4.a.cur&&!u4.a.on&&!u4.a.kh,'U4 the vòng bảo vật replaced by another scene ends (cur null, body.kring-on off, #modal.kri-hide off)',u4);
 await clean();
 /* U5 vòng người (jkring) */
 const u5=await p.evaluate(async()=>{const ppl=(typeof liveRivals==='function'?liveRivals(true):[]).filter(v=>v&&v.alive).slice(0,3);if(ppl.length<2)return{err:'no people'};
  const R=await kitRing.open({people:ppl,acts:()=>[]});if(!R&&!kitRing.cur)return{err:'no ring'};const s0={cur:!!kitRing.cur};const X=kitScene.open({});await new Promise(r=>setTimeout(r,120));
  const a={cur:!!kitRing.cur,on:document.body.classList.contains('kring-on')};X.close();return{s0,a}});
 ok(u5.s0&&u5.s0.cur&&u5.a&&!u5.a.cur&&!u5.a.on,'U5 the vòng người replaced by another scene ends (cur null, body.kring-on off)',u5);
 await clean();
 /* U6 side-line dialogue scene (jdlgs) */
 const u6=await p.evaluate(async()=>{if(typeof dlgsPlay!=='function')return{err:'no dlgs'};let cb=0;const d={bg:'',figs:['',''],names:['A','B'],lines:[{fig:0,who:'A',text:'Một'},{fig:1,who:'B',text:'Hai'}]};
  dlgsPlay(d,()=>cb++);await new Promise(r=>setTimeout(r,400));const s0={p:!!DLGS.playing};const X=kitScene.open({});await new Promise(r=>setTimeout(r,100));const a={p:!!DLGS.playing,cb};X.close();return{s0,a}});
 ok(u6.s0&&u6.s0.p&&u6.a&&!u6.a.p&&u6.a.cb===1,'U6 the side-line scene replaced by another scene ends at once (its card follows)',u6);
 await clean();
 /* U7 servant scene (jsrvsp) */
 const u7=await p.evaluate(async()=>{if(typeof srvspPlay!=='function')return{err:'no srvsp'};const M=document.getElementById('modal');
  const c={eun:{kind:'maid',ref:{role:'eunuch',id:'x',name:'Thái giám'}},me:S,staff:[],m:null};srvspPlay(c);await new Promise(r=>setTimeout(r,400));
  const s0={on:SRVSP.on,inl:M.style.visibility};const X=kitScene.open({});await new Promise(r=>setTimeout(r,300));X.close();await new Promise(r=>setTimeout(r,600));
  return{s0,a:{on:SRVSP.on,inl:M.style.visibility}}});
 ok(u7.s0&&u7.s0.on&&u7.a&&!u7.a.on&&u7.a.inl==='','U7 the servant scene replaced by another scene ends, #modal visible',u7);
 ok(!errs.length,'no page errors',errs.slice(0,5));
 await b.close();console.log(bad?'SCENE-OWNER FAIL '+bad:'SCENE-OWNER PASS');process.exit(bad?1:0)})().catch(e=>{console.error(e);process.exit(2)});
