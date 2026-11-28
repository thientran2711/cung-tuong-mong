/* K-KRI-RING-BIEU (HAU-CUNG2, Foreman E stuck/E-S5-kipgo-kri-xl: «Biếu quà làm lành» confirm covered by DIV.kscn-veil, picker re-opened ×3–×86).
   usage: node dev/test/kri-ring-bieu.js <url> <W>x<H> <outdir> <tag>
   REAL TAPS (touchscreen) on the item ring of every jgpick dialog that hides #modal. Per case it checks:
   A. HOLD   — while the ring is open, #modal is hidden (visibility) and the HUD centre / tab bar are NOT under #modal (no grid, no backdrop under the ring);
   B. GIVE   — tap the bright item → «Biếu» is the topmost element at its centre → tap → the piece leaves the chest and the picker is no longer queued;
   C. STALE  — another kitScene removes the ring's layer (no onClose) → the next showModal of the same picker re-opens its ring (never an invisible dialog).
   Cases: open = picker shown straight (tsgiftpick); opener = through «Biếu quà làm lành» › «Đồ trong rương» (tsOpener: a second showModal of the same dialog).
   Exit 1 on any failed check or page error. LIVE 3211955a fails A on «opener» and C. */
const {chromium}=(require('./lib/bigpage'),require('playwright'));const fs=require('fs');
const [,,BASE,SZ,OUT,TAG]=process.argv;const [W,H]=SZ.split('x').map(Number);fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch();const fails=[];const res=[];
 for(const mode of ['open','opener','stale']){
 const ctx=await b.newContext({viewport:{width:W,height:H},hasTouch:true,isMobile:W<1100,deviceScaleFactor:1,reducedMotion:'reduce'});
 await ctx.addInitScript(()=>{setInterval(()=>{document.querySelectorAll(".krskip").forEach(b=>b.click())},300);window.kitRoulette=function(){}});
 const p=await ctx.newPage();p.setDefaultTimeout(120000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.route('**/assets.json',r=>r.fulfill({status:404,body:''}));
 await p.goto(BASE,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function',null,{timeout:90000});await p.waitForTimeout(6000);
 const st=await p.evaluate(mode=>{SLOT=3;document.getElementById('title').hidden=true;
  for(let i=0;i<60;i++){try{store.set(NL_KEY,null)}catch(e){}start();if(!(typeof isSrv==='function'&&isSrv()))break}
  Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true;for(let i=0;i<2;i++){try{nextBuoi()}catch(e){}Q.length=0}
  const w=document.getElementById('dawn');if(w){w.hidden=true;w.innerHTML='';w.classList.remove('on')}document.body.classList.remove('kbk-open');
  const v=liveRivals(true).find(x=>x.alive!==false&&!x.out);try{S.met[v.id]=1}catch(e){}v.ghen=(v.ghen||0)+30;
  Object.keys(IT).filter(k=>(IT[k].pr||0)>=20).slice(0,41).forEach(k=>S.inv.push({k}));try{KMSNAP=kmSnap()}catch(e){}try{render()}catch(e){}
  window.__T={v:v.id,inv0:S.inv.length};
  if(mode==='opener')tsDil(mkP("tsgift",{L:[v.id]}),"Biếu quà làm lành");else tsDil(mkP("tsgiftpick",{v:v.id,k:"it"}),"Biếu quà làm lành");showModal();
  return{v:v.name,inv:S.inv.length,ok:tsGiftPieces(S,v,"it").filter(o=>o.w.ok).length}},mode);
 await p.waitForTimeout(1500);
 const tapSel=async(fn)=>{const pt=await p.evaluate(fn);if(!pt)return false;await p.touchscreen.tap(pt[0],pt[1]);return true};
 if(mode==='opener'){const ok=await tapSel(()=>{const b=[...document.querySelectorAll('#modal .opt')].find(x=>/Đồ trong rương/.test(x.textContent));if(!b)return null;b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]});
  if(!ok)fails.push(mode+': opener «Đồ trong rương» not found');await p.waitForTimeout(2500)}
 if(mode==='stale'){await p.waitForTimeout(800);/* another scene takes the stage layer (the ring gets no onClose), then the same picker is shown again */
  await p.evaluate(()=>{try{kitScene.open({});kitScene.close(true)}catch(e){}try{showModal()}catch(e){}});await p.waitForTimeout(1500)}
 const look=()=>p.evaluate(()=>{const M=document.getElementById('modal');const C=kitRingItem.cur;const vis=M&&!M.hidden&&getComputedStyle(M).visibility!=='hidden';
  const under=(x,y)=>{const e=document.elementFromPoint(x,y);return !!(e&&e.closest('#modal'))};const hud=document.querySelector('header.hud').getBoundingClientRect(),bar=document.querySelector('nav.bar').getBoundingClientRect();
  return{ring:!!(C&&C.L&&C.L.isConnected),items:C?C.items.length:0,modalVisible:vis,hudUnderModal:under(hud.x+hud.width/2,hud.y+hud.height/2),barUnderModal:under(bar.x+bar.width/2,bar.y+bar.height/2),q0:Q[0]&&Q[0].pid,inv:S.inv.length}});
 const A=await look();await p.screenshot({path:`${OUT}/${TAG}-${mode}-open.jpg`,quality:70});
 if(!A.ring)fails.push(mode+': ring not open');if(A.modalVisible)fails.push(mode+': #modal grid visible under the ring');if(A.hudUnderModal||A.barUnderModal)fails.push(mode+': HUD/tab bar under the #modal backdrop');
 let give=null;
 if(A.ring){await tapSel(()=>{const f=document.querySelector('.kri-t.kri-front');if(!f)return null;const r=f.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]});await p.waitForTimeout(1500);
  const bt=await p.evaluate(()=>{const b=[...document.querySelectorAll('.kri button')].find(x=>x.offsetParent&&/^Biếu/.test(x.textContent.trim()));if(!b)return null;const r=b.getBoundingClientRect();const x=r.x+r.width/2,y=r.y+r.height/2;const e=document.elementFromPoint(x,y);return{x,y,top:!!(e&&(e===b||b.contains(e)))}});
  await p.screenshot({path:`${OUT}/${TAG}-${mode}-focus.jpg`,quality:70});
  if(!bt)fails.push(mode+': no «Biếu» on the ring');else{if(!bt.top)fails.push(mode+': «Biếu» covered');await p.touchscreen.tap(bt.x,bt.y);await p.waitForTimeout(2000);
   give=await p.evaluate(()=>({inv:S.inv.length,inv0:__T.inv0,queued:Q.some(m=>m&&m.pid==='tsgiftpick')}));
   if(give.inv!==give.inv0-1)fails.push(mode+`: piece not given (inv ${give.inv0}→${give.inv})`);if(give.queued)fails.push(mode+': picker still queued');
   await p.screenshot({path:`${OUT}/${TAG}-${mode}-after.jpg`,quality:70})}}
 if(errs.length)fails.push(mode+': page errors '+JSON.stringify(errs));
 res.push({mode,st,A,give});await ctx.close()}
 console.log(JSON.stringify({TAG,W,H,res,fails},null,0));console.log(fails.length?'FAIL '+fails.length:'ALL OK');await b.close();process.exit(fails.length?1:0)})();
