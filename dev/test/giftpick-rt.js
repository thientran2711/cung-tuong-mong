/* giftpick-rt (F-GIFTPICK, real taps; flight seats s21m iPad 1180x820 ×3, s2o Fold 755x1000 ×1): the NPC rite card «Lễ tấn phong <nàng>»
   and its option «Gửi quà mừng · Tốn món quà 1». A REAL finger (touchscreen.tap at the centre, the kit two-tap: lift, then choose):
     case «one»  (≥1 piece she can give, a servant free): the option is open → the gift picker opens (ring or grid) with ≥1 piece NOT locked.
     case «zero» (pieces in the chest, but every servant away carrying a gift = the picker can give nothing): the option is CLOSED with the
                 picker's own reason (KIT §98.1d) — a tap shows the reason, never opens a picker with nothing to give.
   LIVE 7bf48fc5 must FAIL case «zero» (offered, then a picker with 0 pieces); the branch must PASS both, both devices, 0 page errors.
   usage: node dev/test/giftpick-rt.js <root with index.html> <outdir for shots (outside git)>   env SIZES (default 755x1000,1180x820) */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const ROOT=path.resolve(process.argv[2]||path.join(__dirname,'../..'));const OUT=process.argv[3]||'/tmp/giftpick-rt';fs.mkdirSync(OUT,{recursive:true});
const URL='file://'+path.join(ROOT,'index.html');const sleep=t=>new Promise(r=>setTimeout(r,t));
(async()=>{const b=await chromium.launch();let fail=0;const rows=[];
 for(const wh of (process.env.SIZES||'755x1000,1180x820').split(',')){const [W,H]=wh.split('x').map(Number);
  for(const cs of ['one','zero']){
   const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block'});const p=await ctx.newPage();
   const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
   await p.addInitScript(s=>{let a=s>>>0;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}},2026112591);
   await p.route('**/assets.json',r=>r.fulfill({status:404,body:''}));
   await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function',null,{timeout:240000});await sleep(1500);
   await p.evaluate(()=>{try{kitRoulette=function(){}}catch(e){}SLOT=3;document.getElementById('title').hidden=true;for(let i=0;i<60;i++){try{store.set(NL_KEY,null)}catch(e){}try{start()}catch(e){}if(typeof S!=='undefined'&&S&&!(typeof isSrv==='function'&&isSrv()))break}});
   await sleep(2000);await p.addStyleTag({content:'#kload,#klife,.modal.kload,#modal.kptitle,#kroulw,.kroul,#curtain{display:none!important}'});
   await p.evaluate(()=>{for(const b of document.querySelectorAll('button'))if(/Vào cung ngay/.test(b.textContent)&&b.offsetParent)b.click()});await sleep(2500);
   const set=await p.evaluate(async cs=>{const W8=ms=>new Promise(r=>setTimeout(r,ms));try{render()}catch(e){}await W8(300);Q.length=0;try{S.evc=null;EVCW.length=0}catch(e){}
    const M=document.getElementById('modal');M.hidden=true;const w=document.getElementById('dawn');if(w){w.hidden=true;w.innerHTML='';w.classList.remove('on')}
    used=0;S.suc=Math.max(S.suc||0,60);for(const k of ["tramngoc","vongngoc"])if(IT[k])S.inv.push({k,from:"me"});
    const v=liveRivals(true).find(x=>!x.queen&&!(typeof sameHouse==='function'&&sameHouse(S,x)))||liveRivals(true)[0];window.__gv=v.id;
    if(cs==='one'&&!bestSent(S)){try{S.staff=S.staff||[];const x=mkServ('maid');if(x)S.staff.push(x)}catch(e){}}/* a servant to carry it (the game's own hire) */
    if(cs==='zero'){for(let n=0;n<12&&bestSent(S);n++){const d=PEND.giftpick({v:v.id});const o=d&&d.o&&d.o.find(o=>o.ik!=null&&!o.lock);if(!o)break;o.go()}}
    try{KMS=S;KMSNAP=kmSnap()}catch(e){}Q.length=0;M.hidden=true;
    tsLeNpcCard(v,Math.min(7,(v.rank||1)+1),"",false);showModal();
    return{v:v.name,free:bestSent(S)?bestSent(S).name:null,inv:S.inv.filter(e=>e&&!e.h).length,use:typeof kipUsable==='function'?kipUsable('giftpick',{v:v.id}):null}},cs);
   await sleep(1500);
   const st=()=>p.evaluate(()=>{const M=document.getElementById('modal');const B=[...M.querySelectorAll('.opts .opt')].find(b=>/Gửi quà mừng/.test(b.innerText||''));
    const pop=document.getElementById('kpop');const popT=pop&&!pop.hidden&&pop.getBoundingClientRect().width>2?pop.textContent.replace(/\s+/g,' ').trim():'';
    const R=window.kitRingItem&&kitRingItem.cur;let ring=null;try{if(R&&R.o&&R.o.items){const L=R.o.items();ring={n:L.length,open:L.filter(x=>!x.lock).length}}}catch(e){}
    const tiles=[...M.querySelectorAll('[data-kip]')];
    return{pid:Q[0]&&Q[0].pid||'',t:Q[0]&&Q[0].t||'',btn:B?{dis:B.disabled,lift:B.classList.contains('kup')||B.classList.contains('khlift')||B.classList.contains('klift'),why:((B.querySelector('.kwhy,.kneed,[class*=need]')||{}).textContent||'').replace(/\s+/g,' ').trim().slice(0,140)}:null,
     pop:popT.slice(0,160),ring,grid:tiles.length?{n:tiles.length,open:tiles.filter(t=>!t.classList.contains('kshno')).length}:null}});
   const tap=async()=>{const r=await p.evaluate(()=>{const M=document.getElementById('modal');const B=[...M.querySelectorAll('.opts .opt')].find(b=>/Gửi quà mừng/.test(b.innerText||''));if(!B)return null;B.scrollIntoView({block:'center',inline:'center'});
     const q=B.getBoundingClientRect();const x=q.left+q.width/2,y=q.top+Math.min(q.height/2,40),h=document.elementFromPoint(x,y);return{x,y,hit:!!h&&(h===B||B.contains(h))}});if(!r)return null;await sleep(250);await p.touchscreen.tap(r.x,r.y);await sleep(700);
     /* the kit hand: the card enlarges (.khplate) with ONE green ✓ (.khconf>.khok) = choose; a closed card enlarges with its Cần row (the reason), no ✓ */
     const c=await p.evaluate(()=>{const z=document.querySelector('#modal .dlg>.khplate');const plate=z&&z.getBoundingClientRect().width>2?z.textContent.replace(/\s+/g,' ').trim():'';
      const k=document.querySelector('#modal .dlg>.khconf>button.khok');if(!k||!k.getClientRects().length)return{plate};const q=k.getBoundingClientRect();if(q.width<2)return{plate};return{plate,x:q.left+q.width/2,y:q.top+q.height/2}});
     r.plate=c.plate;if(c.x!=null){await p.touchscreen.tap(c.x,c.y);await sleep(900);r.ok=1}return r};
   const R={wh,cs,set,steps:[]};R.s0=await st();
   await p.screenshot({path:`${OUT}/${wh}-${cs}-0-card.jpg`,type:'jpeg',quality:65});
   for(let k=0;k<3;k++){const s=await st();if(!/^Lễ tấn phong/.test(s.t))break;const t=await tap();if(!t){R.steps.push('no option');break}const a=await st();R.steps.push({hit:t.hit,chose:!!t.ok,plate:(t.plate||'').slice(0,120),pid:a.pid,pop:a.pop,dis:a.btn&&a.btn.dis});await p.screenshot({path:`${OUT}/${wh}-${cs}-${k+1}-tap.jpg`,type:'jpeg',quality:65});if(a.pid==='giftpick'||a.pop||(t.plate&&!t.ok))break}
   await sleep(900);R.s1=await st();await p.screenshot({path:`${OUT}/${wh}-${cs}-end.jpg`,type:'jpeg',quality:65});
   const opened=R.s1.pid==='giftpick'||R.steps.some(x=>x&&x.pid==='giftpick');const canPick=(R.s1.ring&&R.s1.ring.open>0)||(R.s1.grid&&R.s1.grid.open>0);
   if(cs==='one')R.ok=!!R.s0.btn&&!R.s0.btn.dis&&opened&&canPick;
   else R.ok=!!R.s0.btn&&R.s0.btn.dis&&!opened&&R.steps.some(x=>x&&(x.pop||/Cần/.test(x.plate||'')&&/✗|rảnh|người hầu|rương trống/.test(x.plate||'')));
   R.errs=errs;if(errs.length)R.ok=false;if(!R.ok)fail++;rows.push(R);
   console.log(`${wh} «${cs}» ${R.ok?'PASS':'FAIL'} · ${set.v} · chest ${set.inv} · free servant ${set.free||'none'} · kipUsable ${JSON.stringify(set.use)} · option ${R.s0.btn?(R.s0.btn.dis?'CLOSED «'+R.s0.btn.why+'»':'open'):'absent'} · taps ${JSON.stringify(R.steps)} · picker ${opened?'opened':'not opened'} ring ${JSON.stringify(R.s1.ring)} grid ${JSON.stringify(R.s1.grid)}${errs.length?' · page errors '+JSON.stringify(errs.slice(0,3)):''}`);
   await ctx.close()}}
 console.log(fail?`FAIL: ${fail} of ${rows.length}`:`PASS: ${rows.length}/${rows.length} (Fold + iPad, open with pieces, closed with reason when the picker can give nothing)`);await b.close();process.exit(fail?1:0)})();
