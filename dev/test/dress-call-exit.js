/* dress-call-exit (WORKLIST row 38, DRESS-FIX2): «Hội phối đồ: báo đề» must never be a dialog with nothing to press — node dev/test/dress-call-exit.js [dev/index.html]
   Fold 755×1000 · cover 904×1000 · iPad 1180×820, three card shapes: plain (as dealt), MAX (2 «Mượn» + ma ma + friend + spy = 6 cards), and after a REAL reload
   (the card rebuilt by its rcpReg generator). Each: the modal is shown, ≥1 enabled option card is fully on screen (inside the viewport, not covered:
   elementFromPoint at its centre hits it), the «!» numbox opens and closes, and a REAL tap on «Đã hiểu, sẽ chuẩn bị» clears the card (Q empty, modal hidden). */
const {chromium}=require('playwright');const path=require('path');
const U0=process.argv[2]||'dev/index.html';const URL=/^(https?|file):/.test(U0)?U0:'file://'+path.resolve(U0);
const res=[];const ok=(c,m,x)=>{res.push(!!c);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x):''))};
const T='Hội phối đồ: báo đề';
(async()=>{const b=await chromium.launch();
 for(const [W,H,tag] of [[755,1000,'fold'],[904,1000,'cover'],[1180,820,'ipad']])for(const shape of ['plain','max','reload']){
  const ctx=await b.newContext({viewport:{width:W,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  if(shape==='max')await p.addInitScript(()=>{window.__dceMax=1});
  await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof tsDressAnnounce==='function');await p.waitForTimeout(2500);
  await p.evaluate(()=>{localStorage.clear();SLOT=3;document.getElementById('title').hidden=true;for(let n=0;n<10;n++){localStorage.clear();window.__nlInner=1;start();window.__nlInner=0;if(!(typeof isSrv==="function"&&isSrv()))break}Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true;try{render()}catch(e){}});
  await p.waitForTimeout(4000);
  await p.evaluate(()=>{try{kmReset()}catch(e){}document.querySelectorAll('#klife').forEach(e=>{e.hidden=true});document.querySelectorAll('.kmov,#kmrew,#kroul').forEach(e=>e.remove());try{kg82Close()}catch(e){}Q.length=0;
   if(window.__dceMax){tsBorrowOpts=()=>["Trâm ngọc","Lụa hồng"].map(n=>tsOpt({n:`Mượn ${n} của người thân`,duoc:["mặc dự hội"],go:()=>{}}));wdMama=()=>({name:"Ma ma Lý",loyal:60})}
   tsDressAnnounce();showModal();save()});
  if(shape==='reload')/* the save round trip (night-softlock T.reload): the card is rebuilt from its rcpReg generator */
   await p.evaluate(()=>{const s=JSON.parse(JSON.stringify(ser()));Q.length=0;deser(s);const i=Q.findIndex(q=>q.t==="Hội phối đồ: báo đề");if(i>0)Q.unshift(Q.splice(i,1)[0]);showModal()});
  await p.waitForTimeout(1800);/* harness: a late new-life intro (#klife) of the boot start() is not part of this card */await p.evaluate(()=>{const k=document.getElementById('klife');if(k&&!k.hidden){k.hidden=true}});await p.waitForTimeout(300);
  const r=await p.evaluate(T=>{const M=document.getElementById('modal');const vw=innerWidth,vh=innerHeight;
   const live=[...M.querySelectorAll('.opt:not(:disabled),#mclose:not([hidden])')].filter(e=>{const r=e.getBoundingClientRect();if(!e.offsetParent||r.width<10||r.top<0||r.left<0||r.bottom>vh||r.right>vw)return false;const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return h&&(h===e||e.contains(h))});
   const why=[...M.querySelectorAll('.opt')].map(e=>{const r=e.getBoundingClientRect();const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return Math.round(r.left)+','+Math.round(r.top)+'-'+Math.round(r.bottom)+(e.disabled?'D ':' ')+(h?h.tagName+'#'+h.id+'.'+String(h.className).slice(0,40):'none')});
   return{why,q0:Q[0]&&Q[0].t,shown:!M.hidden,n:M.querySelectorAll('.opt').length,live:live.map(e=>e.textContent.replace(/\s+/g,' ').slice(0,30))}},T);
  if(shape==='reload'&&r.q0!==T){ok(false,`${tag} ${shape}: the card came back after a real reload`,r);await ctx.close();continue}
  ok(r.q0===T&&r.shown,`${tag} ${shape}: «${T}» shown`,r.q0);
  ok(r.live.length>=1,`${tag} ${shape}: ≥1 enabled option fully on screen and not covered (${r.n} cards)`,r.live.length?r.live:r.why);if(!r.live.length)await p.screenshot({path:`/tmp/dce-${tag}-${shape}.png`});
  if(shape==='max')ok(r.n>=5,`${tag} max: all option cards drawn`,r.n);
  const bang=await p.$('#modal .knbang');if(bang){await bang.click();await p.waitForTimeout(500);const kpOn=()=>p.evaluate(()=>{const k=document.getElementById('kpinfo');return!!(k&&k.isConnected&&k.getBoundingClientRect().width>0&&getComputedStyle(k).display!=='none')});
   const op=await kpOn();const x=await p.$('.kit-x[data-kitx="kpinfo"]');if(x)await x.click();await p.waitForTimeout(600);
   const still=await p.evaluate(()=>!document.getElementById('modal').hidden&&!!document.querySelector('#modal .opt:not(:disabled)'));ok(op&&!!x&&!(await kpOn())&&still,`${tag} ${shape}: «!» opens, its ✕ closes it, the options stay`,{op,x:!!x})}
  const btn=p.locator('#modal .opt:not(:disabled)',{hasText:'Đã hiểu, sẽ chuẩn bị'});
  /* KIT hand (jkhand): tap 1 lifts the card + its plate, the plate's ✓ «Chọn» (.dlg>.khconf>button) chooses */
  if(await btn.count()){await btn.first().click();await p.waitForTimeout(1200);const cf=p.locator('#modal .dlg>.khconf>button');ok(await cf.count()>0&&await cf.first().isVisible(),`${tag} ${shape}: the lifted card shows its ✓ «Chọn»`);if(await cf.count())await cf.first().click();await p.waitForTimeout(1500)}
  const after=await p.evaluate(T=>({gone:!Q.some(q=>q.t===T),hidden:document.getElementById('modal').hidden||(Q[0]&&Q[0].t!==T)}),T);
  ok(after.gone&&after.hidden,`${tag} ${shape}: a real tap on «Đã hiểu, sẽ chuẩn bị» clears the card`,after);
  ok(!errs.length,`${tag} ${shape}: no page errors`,errs.slice(0,3));
  await ctx.close()}
 await b.close();const f=res.filter(x=>!x).length;console.log(f?`FAIL ${f}/${res.length}`:`PASS ${res.length}`);process.exit(f?1:0)})();
