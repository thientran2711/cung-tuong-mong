/* review/vephong-spill (owner OD 29/11 ~20:28Z «Má, về phòng không được là sao»): going home is NEVER blocked.
   A  Càn Ninh cung, buổi sáng, 1 khắc left, walk home 2 khắc: top-bar «Về phòng · tới đầu <next buổi>» ENABLED (no data-why); tap → she
      pays the 1 khắc, the buổi turns, she arrives home in buổi chiều with the rest of the walk spent (used = tc - left).
   A0 same with 0 khắc left (the buổi used up at the place): enabled, arrives home in buổi chiều.
   B  buổi tối, walk longer than the khắc left: «Về phòng · tới sáng mai» enabled; tap → the «Sang ngày mới» road (#next: night scene, then
      the new day starts in her room, j3 endTurn).
   C  OLD SAVE stuck in state A (place kn, buổi sáng, used 3): ser → deser (the load path) → the button is enabled and works.
   D  Dư đồ top-row «Về phòng» (data-plhome) says the same label and is enabled; the kit closing chip (jstagehere) offers the way home.
   E  FAMILY SCAN (law 11): every place × buổi sáng/chiều/tối × 1 / 0 khắc left: every walk button (top bar, Dư đồ row, map places,
      «Tìm gặp» / «Ghé cung» / data-go) that is greyed ONLY for khắc (reason says khắc) = a dead end → FAIL; every red khắc Cần chip on an
      act card must say WHEN it can be done (sáng mai / chiều mai / tối mai / buổi …) → FAIL when it does not.
   usage (HOST mode, built root): [DEV=fold|ipadAir] [SHOT_DIR=dir] node dev/test/vephong-spill.js → JSON + exit 1 on a fault */
const {chromium}=require('./lib/dlgs-off').pw('tap');const D=require('./lib/device');const path=require('path');const sleep=t=>new Promise(r=>setTimeout(r,t));
(async()=>{const srv=await D.serveRoot(path.resolve(__dirname,'../..'));const b=await chromium.launch();const dev=process.env.DEV||'ipadAir';const ctx=await D.newDeviceContext(b,dev);const p=await ctx.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.setDefaultTimeout(240000);
 await p.addInitScript(()=>{window.__toastKeep=1;let a=24681357;window.__rnd=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};Math.random=()=>window.__rnd()});
 const g=await D.openHost(p,srv.url);await g.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function');await sleep(1500);
 await g.evaluate(()=>{SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;Q.length=0;document.getElementById('modal').hidden=true;S.rank=Math.max(S.rank,2);render();
  const s=document.createElement('style');s.textContent='#klife,#kroul,#kload,.kmov,.kmfls,#kpodov,#dawn,.krbox{display:none!important}';document.head.appendChild(s);
  window.__clr=()=>{Q.length=0;document.getElementById('modal').hidden=true;try{kmBusy=false;KMQ.length=0}catch(e){}};/* a kit motion scene left from setup would hold the turn (jdayq dqOldPending), as in home-way.js __turn */
  window.__reset=()=>{__clr();S.dead=false;S.confined=0;S.out=0;S.closeSeen=null;S.stayRoll=null;S.plWarn=null;S.plGrace=null;S.j76carry=0;window.__walkSpill=null;
   S.place="home";S.visit={k:"home",people:homePeople(),talked:false,tk:{}};S.buoi=0;used=0;S.acPass={};render();__clr()};
  window.__go=async k=>{__clr();window.__accSilent=1;try{accGrant(S,k);window.__walkFree=1;goTo(k)}finally{window.__accSilent=0;window.__walkFree=0}for(let i=0;i<4&&S.place!==k&&Q.length;i++){const m=Q[0];const j=(m.opts||[]).findIndex(o=>o.n==="Đi một mình");if(j<0)break;chooseM(j);await new Promise(r=>setTimeout(r,300))}
   __clr();render();await new Promise(r=>setTimeout(r,250))};
  /* close every card the buổi turn brings (news, events) like a player tapping through, until no card is left */
  window.__drain=async()=>{for(let i=0;i<40;i++){await new Promise(r=>setTimeout(r,300));if(!Q.length&&!window.__walkSpill)break;if(Q.length){Q.shift();/* never pick an option: a choice could spend khắc of the new buổi */document.getElementById('modal').hidden=!Q.length;try{if(!Q.length)render()}catch(e){}}}
   await new Promise(r=>setTimeout(r,400))};
  try{asFestToday=function(){return null}}catch(e){}});
 await sleep(600);
 const btn=()=>g.evaluate(()=>{const rb=document.getElementById('k3room');if(!rb)return null;const r=rb.getBoundingClientRect();const l=rb.querySelector('.kbl');const hd=document.querySelector('header.hud').getBoundingClientRect();
  return{txt:l?l.textContent:"",shown:!rb.hidden&&r.width>0&&r.height>0,disabled:rb.disabled,why:rb.dataset.why||"",title:rb.title,box:[r.x,r.y,r.width,r.height].map(Math.round),inHud:r.right<=hd.right+1&&r.left>=hd.left-1,cut:l?l.scrollWidth>l.clientWidth+1:false}});
 const shot=async n=>{if(process.env.SHOT_DIR)await p.screenshot({path:`${process.env.SHOT_DIR}/${n}-${dev}.png`}).catch(()=>{})};
 const fail=[];const R={};
 /* pick a FAR place (walk home = BAL.walk.far) for A/B: Càn Ninh (kn) when far, else the first far place */
 const NB=await g.evaluate(()=>String(BUOI[1]).toLowerCase());const far=await g.evaluate(async()=>{const L=["kn","tn","thu","dtd","vuon"];for(const k of L){try{if(travel(k,"home")>=2)return k}catch(e){}}return "kn"});
 /* A: 1 khắc left in buổi sáng */
 for(const [name,left] of [["A",1],["A0",0]]){
  const s0=await g.evaluate(async([k,left])=>{__reset();await __go(k);used=BAL.time.khac-left;window.__hwCan=null;render();__clr();await new Promise(r=>setTimeout(r,300));const w=homeWay();return{place:S.place,buoi:S.buoi,used,tc:travel(S.place,"home"),w}},[far,left]);
  const b0=await btn();await shot(name+'-before');
  let clicked=false;clicked=await g.evaluate(()=>{const rb=document.getElementById('k3room');if(!rb||rb.disabled||rb.hidden)return false;rb.click();return true});
  await g.evaluate(()=>__drain());await sleep(500);
  const s1=await g.evaluate(()=>({place:S.place,visitK:S.visit&&S.visit.k,buoi:S.buoi,used}));const b1=await btn();await shot(name+'-after');
  R[name]={s0,b0,clicked,s1,b1};
  if(s0.place!==far||s0.buoi!==0)fail.push(name+" setup "+JSON.stringify(s0));
  if(!b0||!b0.shown||b0.disabled||b0.why)fail.push(name+" button dead "+JSON.stringify(b0));
  if(!b0||b0.txt.split("\n")[0]!==`Về phòng · tới đầu ${NB}`)fail.push(name+" label "+JSON.stringify(b0&&b0.txt));
  if(b0&&(!b0.inHud||b0.cut))fail.push(name+" label cut / out of bar "+JSON.stringify(b0));
  if(!clicked||s1.place!=="home"||s1.visitK!=="home")fail.push(name+" not home "+JSON.stringify(s1));
  if(s1.buoi!==1)fail.push(name+" not in the next buổi "+JSON.stringify(s1));
  if(s1.used!==Math.max(0,s0.tc-left))fail.push(name+` khắc after ${s1.used} ≠ ${s0.tc-left}`)}
 /* B: buổi tối */
 {const s0=await g.evaluate(async k=>{__reset();S.buoi=B4L;await __go(k);used=BAL.time.khac-1;render();__clr();await new Promise(r=>setTimeout(r,300));return{place:S.place,buoi:S.buoi,used,tc:travel(S.place,"home"),day:typeof wkKey==="function"?wkKey():"",tuan:S.tuan,last:B4L,w:homeWay()}},far);
  const b0=await btn();await shot('B-before');
  /* the day end at tối = the «Sang ngày mới» road (#next): the night flip / choice scene (jnf hold) plays first and the day turns after it, in her
     room (j3 endTurn S.place="home"). Headless the scene cannot be played, so the test checks the tap takes exactly that road (#next onclick) */
  const s1=await g.evaluate(()=>{const nx=document.getElementById('next');const o=nx.onclick;let hit=0;nx.onclick=function(){hit++;return o.apply(this,arguments)};
   const rb=document.getElementById('k3room');const ok=!!(rb&&!rb.disabled&&!rb.hidden);if(ok)rb.click();nx.onclick=o;return{clicked:ok,hit,buoi:S.buoi,place:S.place,nf:!!(S.nfX)}});
  const clicked=s1.clicked;R.B={s0,b0,s1};
if(s0.buoi!==s0.last||s0.place!==far)fail.push("B setup "+JSON.stringify(s0));
  if(!b0||b0.disabled||!/^Về phòng · tới sáng mai\n/.test(b0.txt))fail.push("B button "+JSON.stringify(b0));
  if(!clicked||s1.hit!==1)fail.push("B the tap did not take the «Sang ngày mới» road "+JSON.stringify(s1))}
 /* C: an old save stuck in state A recovers on load */
 {const r=await g.evaluate(async k=>{__reset();await __go(k);used=BAL.time.khac-1;render();const d=JSON.parse(JSON.stringify(ser()));
   deser(d);__clr();render();__clr();await new Promise(r=>setTimeout(r,400));const w=homeWay();return{place:S.place,used,buoi:S.buoi,w}},far);
  const b0=await btn();let clicked=false;clicked=await g.evaluate(()=>{const rb=document.getElementById('k3room');if(!rb||rb.disabled||rb.hidden)return false;rb.click();return true});await g.evaluate(()=>__drain());
  const s1=await g.evaluate(()=>({place:S.place,buoi:S.buoi,used}));R.C={r,b0,clicked,s1};
  if(r.place!==far||!r.w||!r.w.ok||!b0||b0.disabled)fail.push("C old save still stuck "+JSON.stringify({r,b0}));if(s1.place!=="home")fail.push("C old save did not get home "+JSON.stringify(s1))}
 /* D: Dư đồ row + the closing chip say the same and work */
 {const r=await g.evaluate(async k=>{__reset();await __go(k);used=BAL.time.khac-1;tab="go";render();__clr();await new Promise(r=>setTimeout(r,400));const mb=document.querySelector('[data-plhome]');const w=homeWay();
   const ch=(window.kitNoticeList?kitNoticeList():[]).filter(x=>/^close:/.test(x.id)).map(x=>({go:!!x.go,lab:x.goLabel||""}));
   const o={map:mb?{t:mb.textContent,dis:mb.disabled}:null,label:w.label,ch};if(mb)mb.click();await new Promise(r=>setTimeout(r,200));o.after=S.place;tab="act";return o},far);
  await g.evaluate(()=>__drain());const s1=await g.evaluate(()=>S.place);R.D={r,s1};
  if(!r.map||r.map.dis||r.map.t!==r.label)fail.push("D map row "+JSON.stringify(r));if(r.ch.some(c=>!c.go))fail.push("D closing chip without the way home "+JSON.stringify(r.ch));if(s1!=="home")fail.push("D map row did not walk home")}
 /* E: family scan */
 const E=await g.evaluate(async()=>{const out={dead:[],chipsNoWhen:[],checked:0,cards:0};const KH=/khắc|không kịp|trong ngày/;
  const WHEN=/làm được|tới đầu|ngày mới/;
  const places=[...new Set(["kn","tn","thu","dtd","vuon",...(typeof PLACES!=="undefined"&&PLACES?Object.keys(PLACES):[]),...rivals.filter(v=>v.alive&&!v.out).slice(0,4).map(v=>palaceOf(v))])].filter(k=>k&&k!=="home");
  const why=e=>e.dataset.why||e.getAttribute("title")||(e.querySelector&&e.querySelector(".kwhy")||{}).textContent||"";
  for(const k of places)for(let bu=0;bu<=B4L;bu++)for(const left of [1,0]){__reset();S.buoi=bu;try{await __go(k)}catch(e){}if(S.place!==k)continue;used=BAL.time.khac-left;
   for(const t of ["act","go"]){tab=t;try{render()}catch(e){}await new Promise(r=>setTimeout(r,120));
    const walk=[...document.querySelectorAll('#k3room,[data-plhome],[data-go],[data-ak],[data-see],[data-visit],.mtile,.mspot button')].filter(e=>e.offsetParent!==null||e.id==="k3room");
    for(const e of walk){out.checked++;const w=why(e);if(e.disabled&&KH.test(w)&&!/đang ở đây|cấm túc|lãnh cung/.test(w)){const nm=(e.textContent||"").trim().slice(0,40);out.dead.push({k,bu,left,t,nm,w})}}
    if(t==="act"){for(const e of document.querySelectorAll('[data-kneed]')){let L=[];try{L=JSON.parse(decodeURIComponent(e.dataset.kneed))}catch(x){}for(const n of L){if(!n||n.ok)continue;const s=String(n.t||"");if(!KH.test(s))continue;out.cards++;if(!WHEN.test(s.replace(/buổi này/,"")))out.chipsNoWhen.push({k,bu,left,s:s.slice(0,90)})}}}}}
  tab="act";const uniq=a=>{const m=new Map();for(const x of a){const key=(x.nm||"")+"|"+(x.w||x.s);if(!m.has(key))m.set(key,{...x,n:0});m.get(key).n++}return[...m.values()]};
  return{checked:out.checked,cards:out.cards,dead:uniq(out.dead),chipsNoWhen:uniq(out.chipsNoWhen)}});
 R.E=E;for(const x of E.dead)fail.push("E dead walk button "+JSON.stringify(x));for(const x of E.chipsNoWhen)fail.push("E khắc chip without when "+JSON.stringify(x));
 if(errs.length)fail.push("page errors "+JSON.stringify(errs));
 R.fail=fail;console.log(JSON.stringify(R,null,1));await b.close();srv.close();process.exit(fail.length?1:0)})();
