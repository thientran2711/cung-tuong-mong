/* chonso-stale (F-CHONSO-RV, flight2-s23d «Chọn sổ» empty + dead ✕ over a live life; law 11 family = every title page: home, Chọn sổ, Sổ luân hồi,
   Thiết lập). A title page card that comes back into Q after the title closed (a queue held aside and put back later: jdayq park/unpark, j9/j76/jdoor
   holds) or a title page left on #modal without its kptitle class must never sit on the game: no empty «Chọn sổ», no dead ✕; normal ☰ flows unchanged;
   saves never carry a title page. Real hit-tested taps (touchscreen) on Fold 755x1000 + iPad 1180x820.
   usage: python3 dev/build/assemble.py && node dev/test/chonso-stale.js [shots]   (shots → /tmp/claude-0/chonso-stale, never git) */
const {chromium}=(require('./lib/bigpage'),require('./lib/dlgs-off').pw('off'));const {serve,BASE}=require('./coop-serve.js');const fs=require('fs');
const SHOTS=process.argv[2]==='shots';const OUT='/tmp/claude-0/chonso-stale';if(SHOTS)fs.mkdirSync(OUT,{recursive:true});
const res=[];const ok=(c,m,x)=>{res.push(!!c);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x).slice(0,260):''))};
(async()=>{const b=await chromium.launch({args:['--no-sandbox']});
 for(const [dev,w,h] of [['fold',755,1000],['ipad',1180,820]]){
  const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:SHOTS?2:1,hasTouch:true,isMobile:w<1100,reducedMotion:'reduce'});await serve(ctx);
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto(BASE,{waitUntil:'domcontentloaded',timeout:120000});await p.waitForFunction(()=>document.querySelector('#modal.kpthome'),null,{timeout:90000});
  const W=ms=>p.waitForTimeout(ms);
  const veils=()=>p.evaluate(()=>{document.querySelectorAll('#kload,#kroul,#kroulw,#klife,.kroul,#dawn').forEach(e=>e.remove());Q.length=0;$('modal').hidden=true;try{render()}catch(e){}});
  await p.evaluate(()=>{if(typeof kitRoulette==='function')kitRoulette=function(o){try{o&&o.done&&o.done()}catch(e){}};try{localStorage.clear()}catch(e){}SLOT=1;$('title').hidden=true;try{REC.tour='done';REC.asked=1;saveRec()}catch(e){}
   for(let i=0;i<60;i++){try{nlNew()}catch(e){}start();if(!isSrv())break}try{if(typeof NLP!=='undefined'&&NLP)nlAccept(false)}catch(e){}try{if(S.selx2&&S.selx2.days){S.selx2.days=0;S.selx2.done=1}}catch(e){}try{S.tutTour=1;coachOff&&coachOff()}catch(e){}try{if(window.CTM_NOTES_UI&&CTM_NOTES_UI.list.length)localStorage.setItem('ctm-notes-seen',CTM_NOTES_UI.list[0].id)}catch(e){}save()});
  await W(2500);await veils();await p.evaluate(()=>save());await W(1500);await veils();
  const st=()=>p.evaluate(()=>{const M=$('modal'),T=$('title');return {T:T.hidden?'hid':'up',M:M.hidden?'hid':'up',kpt:!!(!M.hidden&&M.querySelector('.kpmenu,.kpt-mount')),cls:M.className,q:Q.map(m=>m.t+'|'+(m.cls||'')),title:(M.querySelector('.kph .kptitle')||{}).textContent||''}});
  const pt=sel=>p.evaluate(s=>{const e=[...document.querySelectorAll(s)].find(e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden');if(!e)return null;const q=e.getBoundingClientRect();const x=q.left+q.width/2,y=q.top+q.height/2;const top=document.elementFromPoint(x,y);return {x,y,hit:!!top&&(top===e||e.contains(top))}},sel);
  const tap=async sel=>{const r=await pt(sel);if(!r||!r.hit)return false;await p.touchscreen.tap(r.x,r.y);return true};
  const bad=s=>s.T==='hid'&&s.M==='up'&&s.kpt;
  const openPage=async pg=>{for(let i=0;i<4;i++){await veils();await tap('#menu');await W(700);if((await st()).T==='up')break}if(pg==='home')return true;for(let i=0;i<4;i++){await tap(`#modal [data-tgo="${pg}"]`);await W(700);if(await p.evaluate(()=>!!document.querySelector('#modal .kpt-mount')))break}return true};
  /* 1. normal flows (control): ☰ → Tiếp tục → Chọn sổ → ✕ → home → ✕ → back in the game */
  let s;for(let k=0;k<3;k++){await W(2000);await veils();await p.evaluate(()=>{$('title').hidden=true;Q.length=0;$('modal').hidden=true});await openPage('slots');s=await st();if(/Chọn sổ/.test(s.title)&&s.T==='up')break}ok(s.T==='up'&&/Chọn sổ/.test(s.title)&&(await p.evaluate(()=>$('modal').querySelectorAll('#slots .kslot').length))>=3,`${dev} control: ☰ › Tiếp tục opens Chọn sổ with its sổ rows`,s);
  await tap('#modal .kph .kit-x, #modal .kit-x');await W(700);s=await st();ok(s.T==='up'&&/Cung Tường Mộng/.test(s.title),`${dev} control: Chọn sổ ✕ → home`,s);
  await tap('#modal .kph .kit-x, #modal .kit-x');await W(900);s=await st();ok(s.T==='hid'&&!s.kpt,`${dev} control: home ✕ → back to the live life`,s);
  /* 2. every title page held aside while the title closes and put back after (the queue holds of jdayq/j9/j76/jdoor): never drawn on the game */
  for(const pg of ['home','slots','past','opt']){
   await openPage(pg);const before=await st();
   await p.evaluate(()=>{const q=Q.splice(0);$('title').hidden=true;try{render()}catch(e){}setTimeout(()=>{for(const m of q)if(!Q.includes(m))Q.push(m);try{showModal()}catch(e){}},30)});
   await W(1200);s=await st();ok(before.T==='up'&&!bad(s)&&!s.q.some(x=>/kptitle/.test(x)),`${dev} ${pg}: page held aside over the title close never shows on the game (no empty page, not left in the queue)`,{before:before.title,after:s});
   if(SHOTS&&pg==='slots')await p.screenshot({path:`${OUT}/held-${dev}.png`});
   if(bad(s)){/* pre-fix: is its ✕ dead? three real taps */let n=0;for(let i=0;i<3;i++){if(await tap('#modal .kit-x'))n++;await W(500)}const s2=await st();ok(!bad(s2),`${dev} ${pg}: its ✕ (${n} real taps) takes it away`,s2);await p.evaluate(()=>{Q.length=0;$('modal').hidden=true})}
  }
  /* 3. a title page left on #modal after its class was taken (gate held it, title closed under it, shown again raw): taken down; ✕ never dead */
  await openPage('slots');await p.evaluate(()=>{const M=$('modal');const H=Object.getOwnPropertyDescriptor(HTMLElement.prototype,'hidden');H.set.call(M,true);$('title').hidden=true});
  await W(300);await p.evaluate(()=>{const M=$('modal');M.classList.remove('kptitle','kpscene');const H=Object.getOwnPropertyDescriptor(HTMLElement.prototype,'hidden');H.set.call(M,false)});
  await W(1200);s=await st();ok(!bad(s),`${dev} raw stale Chọn sổ (class lost, shown again with #title hidden) is taken down`,s);
  if(bad(s)){let n=0;for(let i=0;i<3;i++){if(await tap('#modal .kit-x'))n++;await W(500)}const s2=await st();ok(!bad(s2),`${dev} stale Chọn sổ: ✕ (${n} real taps) closes it`,s2);if(SHOTS)await p.screenshot({path:`${OUT}/stale-${dev}.png`});await p.evaluate(()=>{Q.length=0;$('modal').hidden=true})}
  /* 4. the game goes on: a game card after the purge still shows and closes; Sang buổi is live */
  await veils();await p.evaluate(()=>{Q.push({t:'Thử thẻ',h:'<p>Thẻ của game sau khi dọn trang tựa.</p>'});showModal()});await W(600);s=await st();ok(s.M==='up'&&/Thử thẻ/.test(s.title),`${dev} a game card still shows after`,s);
  await tap('#modal .kit-x, #modal #mclose');await W(600);s=await st();ok(s.M==='hid'&&!s.q.length,`${dev} and closes`,s);
  const nx=await p.evaluate(()=>{render();return !$('next').disabled});ok(nx,`${dev} Sang buổi is live (no hidden title card blocks it)`);
  /* 5. SAVE: a save made while a title page is up never carries it; the sổ loads back (old-save path = j6 data-load) */
  await openPage('slots');const sv=await p.evaluate(()=>{save();const d=JSON.parse(slotGet?slotGet(SK(SLOT)):localStorage.getItem(SK(SLOT)));return {n:(d.P||[]).length,kp:(d.P||[]).filter(x=>x&&/kptitle/.test(x.cls||'')).length,name:d.S&&d.S.name,b:[d.S.year,d.S.tuan,d.S.buoi].join()}});
  ok(sv.kp===0&&sv.name,`${dev} save while Chọn sổ is up holds no title page`,sv);
  await tap('#modal #slots [data-load]');await W(1500);s=await st();const nm=await p.evaluate(()=>S&&S.name);ok(s.T==='hid'&&!s.kpt&&nm===sv.name,`${dev} «Tiếp tục kiếp này» loads the same life, no title page left`,{s,nm});
  if(SHOTS)await p.screenshot({path:`${OUT}/after-load-${dev}.png`});
  ok(!errs.length,`${dev} no page errors`,errs.slice(0,3));
  await ctx.close()}
 await b.close();const f=res.filter(x=>!x).length;console.log(`chonso-stale: ${res.length-f}/${res.length} ok`);process.exit(f?1:0)})();
