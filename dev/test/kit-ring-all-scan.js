/* RING-ALL family scan (owner OD 01/12 ~20:55Z «… mình đã bắt đầu đổ qua cái kiểu vòng quay, cái vòng người hoặc là vòng nhóm rồi, mà tại sao vẫn còn giữ cái kiểu 3 người,
   2 người, 4 người gì là sao tôi không hiểu»; law 9 + 11, whole family). Every screen where she SEES or PICKS people, entered the game's own way, Fold 755x1000 + iPad 1180x820:
   (A) every Dư đồ place with 1 · 2 · 3 · 4 people of rank there (S.roster day-plan rows, the same rows the NPC day plan writes) — goTo(place), arrival frames drained;
   (B) lãnh cung (coldVisit: its own entry, no walk) with 1 · 2 · 3 people;
   (C) a stage-figure tap at a place with 2 people after ✕ (wiring C);
   (D) her room: a tap on a person of rank (a child) — her household stage itself is not a people view;
   (E) Hậu cung tabs (Chí tôn · Phi tần · Nam nhân · Cung nhân).
   A case = FIXED when people of rank stand on the fixed slot stage (KIT_SLOTS page 2 / spread 4, j59 data-j59n) and NO kit person ring is up; RING when kitRing.cur holds them.
   NHV (Ngự hoa viên area scene, jnhv owns its people, OD 24/11 area design) is listed apart (AREA), never counted as fixed.
   usage: node dev/test/kit-ring-all-scan.js <url> [shotdir]   SIZES=755x1000,1180x820  NS=1,2,3,4  PLACES=k1,k2 (subset)
   Exit 0 = 0 FIXED cases (after); the before run on LIVE prints its count (expected > 0). */
const {chromium}=require('./lib/dlgs-off').pw('off');const fs=require('fs');const boot=require('./kit-ring-boot.js');const [,,URL,OUT]=process.argv;if(OUT)fs.mkdirSync(OUT,{recursive:true});
const NS=(process.env.NS||"1,2,3,4").split(",").map(Number);
(async()=>{const b=await chromium.launch();const T={};let fixed=0,ring=0,area=0,skip=0;const rows=[];
for(const wh of (process.env.SIZES||"755x1000,1180x820").split(",")){const [W,H]=wh.split("x").map(Number);
 const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block'});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await boot(p,{url:URL,hold:1});
 const w=ms=>p.waitForTimeout(ms);
 /* drain whatever the arrival brings (walk encounters, place events): the first option of each frame, as a player would end it; then the ring has its chance */
 const drain=async()=>{for(let i=0;i<30;i++){const n=await p.evaluate(()=>{const m=document.getElementById('modal');const busy=(typeof Q!=='undefined'&&Q.length)||(m&&!m.hidden&&!m.classList.contains('kring-held'));if(!busy)return 0;
   try{if(Q.length){const q=Q.shift();const o=(q.opts||[]).find(o=>o.go&&!o.off)||{};try{o.go&&o.go()}catch(e){}}if(!Q.length&&m){m.hidden=true}render()}catch(e){}return 1});if(!n)return;await w(250)}};
 /* what she sees now: the ring (people in it) or the fixed slot stage (people of rank on it) */
 const look=()=>p.evaluate(()=>{const R=kitRing.cur;const st=document.getElementById('stage');const P=typeof curPeople==='function'?curPeople():[];
  const onStage=[...document.querySelectorAll('#tokens .tok[data-p]')].filter(t=>{const q=P[+t.dataset.p];const r=t.getBoundingClientRect();if(!(q&&kitRing.ringable(q)&&r.width>2&&getComputedStyle(t).display!=='none'&&getComputedStyle(t).visibility!=='hidden'))return false;/* SEEN = not covered (an event scene / dialog over the stage hides it): the point at the figure's middle hits the figure */const x=Math.max(0,Math.min(innerWidth-1,r.left+r.width/2)),y=Math.max(0,Math.min(innerHeight-1,r.top+r.height*.5));const h=document.elementFromPoint(x,y);return !!h&&t.contains(h)}).length;
  const nhv=!!(window.NHV&&NHV.owns&&NHV.owns());window.__nhvDbg=[document.documentElement.classList.contains('nhvon'),JSON.stringify(S.hall)];const slots=st&&st.dataset.j59n?+st.dataset.j59n:0;
  return {dbg:window.__nhvDbg,ring:!!R&&R.slots.length>0,ringN:R?R.list.length:0,mode:R?R.mode:"",stageN:onStage,slots,nhv,ppl:P.filter(x=>kitRing.ringable(x)).length,place:S.place,tab:typeof tab!=='undefined'?tab:''}});
 const verdict=(L,want)=>L.nhv&&L.place==='vuon'?"AREA":L.ring?"RING":(L.ppl>0&&L.stageN>0)?"FIXED":(L.ppl===0?"NOONE":"NONE")/* NONE = people of rank there but none SEEN (folded, or an event scene over the stage) */;
 const put=(screen,n,L)=>{const v=verdict(L);rows.push([wh,screen,n,v,L.ppl,L.ringN,L.stageN,L.slots]);if(v==="FIXED")fixed++;else if(v==="RING")ring++;else if(v==="AREA")area++;else skip++;console.log(`${wh} ${v.padEnd(5)} ${screen} n=${n} (people ${L.ppl}, ring ${L.ringN}${L.mode?" "+L.mode:""}, on slots ${L.stageN}, slot table ${L.slots})${v==="AREA"?" "+JSON.stringify(L.dbg):""}`);return v};
 /* (A) Dư đồ places */
 const PL=await p.evaluate(()=>places().map(x=>x.k).filter(k=>k!=='home'));const only=process.env.PLACES?process.env.PLACES.split(","):null;
 for(const k of PL){if(only&&!only.includes(k))continue;for(const n of NS){
  const ok=await p.evaluate(([k,n])=>{S.buoi=0;try{kitRing.close(true)}catch(e){}Q.length=0;try{S.evc=null;EVCW.length=0}catch(e){}const m=document.getElementById('modal');if(m){m.hidden=true;m.classList.remove('kring-held')}
   const L=liveRivals(true).filter(v=>v.alive&&!v.out);const R=S.roster=S.roster||{};R.P=R.P||{};const kh=j95kh();
   /* exactly n consorts at k this khắc, everybody else of the roster away (day-plan rows) */
   for(const id in R.P){if(R.P[id]&&R.P[id][kh]&&R.P[id][kh][0]===k)R.P[id][kh]=['home','stay',null,'']}
   L.slice(0,n).forEach((v,i)=>{const id='v'+v.id;R.P[id]=R.P[id]||[];R.P[id][kh]=[k,i?'visit':'stroll',i?'v'+L[0].id:null,i?'chuyện trò':'dạo bước'];S.met=S.met||{};if(S.met[v.id]==null)S.met[v.id]=0});
   window.__walkFree=1;used=0;S.confined=0;S.out=0;try{goTo('home')}catch(e){}Q.length=0;S.place='home';S.visit={k:'home',people:homePeople(),talked:false,tk:{}};document.documentElement.classList.remove('nhvon');try{S.hall=null}catch(e){}
   tab='act';used=0;S.buoi=0/* by day: every place open by day is tested in the same light (time does not drift case to case) */;try{S.ent={d:j95sDay(),ids:[],at:k}}catch(e){}
   window.__accStay=1/* HARNESS: the access gate (j41 rank / summons rules) is not the subject — every place's people view is */;try{goTo(k)}catch(e){delete window.__accStay;return 'err '+String(e).slice(0,60)}delete window.__accStay;for(let j=0;j<3&&S.place!==k&&Q.length;j++){const q=Q.shift();const o=(q.opts||[]).find(o=>o.go)||{};try{o.go&&o.go()}catch(e){}}return S.place===k?'ok':'refused:'+(Q[0]?String(Q[0].t||Q[0].h).replace(/<[^>]*>/g,'').slice(0,40):'')},[k,n]);
  if(ok!=='ok'){rows.push([wh,'place '+k,n,'SKIP('+ok+')']);skip++;console.log(`${wh} SKIP  place ${k} n=${n} ${ok}`);continue}
  await w(400);await drain();await w(1600);await drain();await w(900);
  const L=await look();const v=put('place '+k,n,L);if(OUT&&(v==="FIXED"||n===2))await p.screenshot({path:`${OUT}/${wh}-A-${k}-${n}-${v}.jpg`,type:'jpeg',quality:60})}}
 /* (C) stage-figure tap at a place with 2 people, after ✕ */
 {const k=await p.evaluate(()=>{const W={};const L=liveRivals(true).filter(v=>v.alive&&!v.out);return places().map(x=>x.k).find(k=>k==='tyv')||places()[1].k});
  await p.evaluate(k=>{S.buoi=0;try{kitRing.close(true)}catch(e){}const L=liveRivals(true).filter(v=>v.alive&&!v.out);const R=S.roster;const kh=j95kh();for(const id in R.P){if(R.P[id]&&R.P[id][kh]&&R.P[id][kh][0]===k)R.P[id][kh]=['home','stay',null,'']}
   L.slice(0,2).forEach((v,i)=>{const id='v'+v.id;R.P[id]=R.P[id]||[];R.P[id][kh]=[k,'stroll',null,'dạo bước']});window.__walkFree=1;used=0;S.buoi=0;Q.length=0;S.hall=null;S.place='home';S.visit={k:'home',people:homePeople(),talked:false,tk:{}};document.documentElement.classList.remove('nhvon');tab='act';try{S.ent={d:j95sDay(),ids:[],at:k}}catch(e){}window.__accStay=1;goTo(k);delete window.__accStay},k);
  await w(400);await drain();await w(2000);await p.evaluate(()=>{try{kitRing.close(true)}catch(e){}});await w(900);
  const tk=await p.evaluate(()=>{const P=curPeople();const t=[...document.querySelectorAll('#tokens .tok[data-p]')].find(t=>{const q=P[+t.dataset.p];return q&&kitRing.ringable(q)&&t.getBoundingClientRect().width>2});if(!t)return null;const r=t.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height*.4]});
  if(tk){await p.touchscreen.tap(tk[0],tk[1]);await w(2200);if(process.env.DBGC)console.log('C pre-drain',JSON.stringify(await look()),await p.evaluate(()=>JSON.stringify({Q:Q.length,q0:Q[0]&&String(Q[0].t||Q[0].h).slice(0,60)})));await drain();await w(600);const L=await look();const v=put('stage tap (2 people, after ✕)',2,L);if(OUT)await p.screenshot({path:`${OUT}/${wh}-C-tap-${v}.jpg`,type:'jpeg',quality:60})}
  else{rows.push([wh,'stage tap',2,'SKIP(no figure)']);skip++}}
 /* (B) lãnh cung — its own entry (coldVisit), no walk */
 for(const n of [1,2,3]){await p.evaluate(n=>{try{kitRing.close(true)}catch(e){}Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true;const L=liveRivals(true).filter(v=>v.alive);window.__lcKeep=window.__lcKeep||L.map(v=>[v,v.out]);
   window.__lcKeep.forEach(([v,o])=>{v.out=o});L.filter(v=>!v.out).slice(-n).forEach(v=>{v.out=1});S.met=S.met||{};L.forEach(v=>{if(S.met[v.id]==null)S.met[v.id]=0});tab='act';coldVisit();render()},n);
  await w(400);await drain();await w(2200);await drain();await w(600);const L=await look();const v=put('lãnh cung',n,L);if(OUT&&n===2)await p.screenshot({path:`${OUT}/${wh}-B-lc-${n}-${v}.jpg`,type:'jpeg',quality:60})}
 await p.evaluate(()=>{try{kitRing.close(true)}catch(e){}(window.__lcKeep||[]).forEach(([v,o])=>{v.out=o});S.place='home';S.visit={k:'home',people:homePeople(),talked:false,tk:{}};tab='act';render()});await w(900);
 /* (D) her room: a tap on a person of rank there (a child; her maid is household, not a ring person) */
 {const has=await p.evaluate(()=>{if(!S.kids.some(k=>k.alive)){try{const k=typeof mkKid==='function'?mkKid(S,'f'):null;if(k)S.kids.push(k)}catch(e){}}S.visit={k:'home',people:homePeople(),talked:false,tk:{}};render();return curPeople().filter(x=>kitRing.ringable(x)).length});
  await w(900);const tk=await p.evaluate(()=>{const P=curPeople();const t=[...document.querySelectorAll('#tokens .tok[data-p]')].find(t=>{const q=P[+t.dataset.p];return q&&kitRing.ringable(q)&&t.getBoundingClientRect().width>2});if(!t)return null;const r=t.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height*.4]});
  if(has&&tk){await p.touchscreen.tap(tk[0],tk[1]);await w(2200);await drain();await w(500);put('her room: tap a person of rank',has,await look())}else{rows.push([wh,'her room tap',has,'SKIP(no person of rank)']);skip++}}
 /* (D2) her room with a GUEST of rank (MAIN 220 01/12 ~23:50Z: «her room with a guest → ring»): a consort stands in her room → the ring opens on its own */
 {await p.evaluate(()=>{try{kitRing.close(true)}catch(e){}Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true;S.hall=null;S.place='home';S.visit={k:'home',people:homePeople(),talked:false,tk:{}};tab='act';render()});await w(900);
  await p.evaluate(()=>{const v=liveRivals(true).find(v=>v.alive&&!v.out);S.met=S.met||{};if(S.met[v.id]==null)S.met[v.id]=1;S.visit.people.push(rp(v));render()});
  await w(1500);await drain();await w(1500);const L=await look();const v=put('her room: a guest of rank',1,L);if(OUT)await p.screenshot({path:`${OUT}/${wh}-D2-guest-${v}.jpg`,type:'jpeg',quality:60})}
 /* (E) Hậu cung tabs */
 for(const t of ['court','rv','men','staff']){await p.evaluate(t=>{try{kitRing.close(true)}catch(e){}Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true;window.__kringOff=0;try{if(window.HCR)HCR.off={}}catch(e){}tab=t;render()},t);await w(2500);
  const L=await p.evaluate(()=>{const R=kitRing.cur;return {ring:!!R&&R.slots.length>0,ringN:R?R.list.length:0,mode:R?R.mode:"",stageN:0,slots:0,nhv:false,ppl:1,place:S.place,tab}});put('Hậu cung tab '+t,'-',L)}
 console.log(wh,'page errors',JSON.stringify(errs.slice(0,5)));await ctx.close()}
console.log('\nSUMMARY ring',ring,'fixed',fixed,'area (NHV, apart)',area,'skip/none',skip);
const md=['| device | screen | people | verdict | of rank | in ring | on slots | slot table |','|---|---|---|---|---|---|---|---|'].concat(rows.map(r=>'| '+r.join(' | ')+' |')).join('\n');if(OUT)fs.writeFileSync(OUT+'/table.md',md+'\n');
await b.close();process.exit(fixed?1:0)})();
