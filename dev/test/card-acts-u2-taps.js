/* RARE CARD-ACTS UNIT 2 real taps (E2-N16-U2-2; law 12): Fold 755x1000 + iPad 1180x820. A life (confined) with two unit-2 card-acts in her hand,
   given by their REAL givers («Kêu oan trước điện» from Tổng quản, «Đổi thẻ ở Kính sự phòng» from the KSP thái giám): the faces show THÀNH as a gain
   and the real BẠI (law 3 before); a REAL tap on «Quỳ trước điện kêu oan» settles the whole result in one tap (law 2), the line names it (law 3 after).
   (setup copied from card-acts-taps.js)
   («Mượn tay Thái hậu» 3 tiers, «Tin nhà» 3 tiers): Hành sự shows each set's cards; a REAL click on «Thái hậu nhắc khéo · nhẹ» runs it
   (card spent, a named result line); every card-act face is inside the viewport width (no horizontal overflow), no page error.
   Shots go to the scratch dir (never git). usage: node dev/test/card-acts-taps.js [dev/index.html] [shot dir] */
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const URL='file://'+path.resolve(process.argv[2]||path.join(__dirname,'../index.html'));const SHOT=process.argv[3]||'';if(SHOT)fs.mkdirSync(SHOT,{recursive:true});
const DEV=[["fold",755,1000],["ipad",1180,820]];
(async()=>{const b=await chromium.launch();let bad=0;const say=(g,m)=>{if(!g)bad++;console.log((g?"PASS ":"FAIL ")+m)};
 for(const [nm,w,h] of DEV){const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,hasTouch:true});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  p.setDefaultTimeout(240000);await p.route(/\.(mp3|ogg|m4a|mp4|webm)(\?|$)/i,r=>r.abort());await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof cvCards==='function');
  /* a life on the stage the way dev/tools/quickcheck.js NEWLIFE makes one (a palace life, not the cung nữ road; no luân hồi picker), then the
     load path of a sổ (j6 data-load: title hidden → deal → render). Everything after this is REAL taps. */
  await p.evaluate(()=>{try{localStorage.removeItem('hclh-opt')}catch(e){}SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;for(let i=0;i<40;i++){if(i)try{store.set(NL_KEY,null)}catch(e){}start();if(S&&!(S.origin&&S.origin.k==='cnv')&&!(window.isSrv&&isSrv())&&!S.pal)break}window.__nlInner=0;
   try{localStorage.setItem(SK(3),JSON.stringify(ser()))}catch(e){}const d=loadSlot(3);deser(d);try{LIFE.go=true}catch(e){}});
  for(let k=0;k<20;k++){const up=await p.evaluate(()=>{try{LIFE.go=true}catch(e){}const e=document.getElementById('klife');return !!e&&getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().height>0});if(!up)break;await p.waitForTimeout(500)}
  await p.evaluate(()=>{Q.length=0;try{closeAll()}catch(e){}
   const d=cdOf(S);d.kho=d.kho.filter(t=>t.at!=="hand");S.confined=2;S.bac=Math.max(S.bac||0,200);for(const id of ["keu_oan","doi_the"]){const g=CV[id].src(S);const t=cdTok(S,id,{n:g?g.n:"?"});t.at="hand"}S.buoi=0;S.khac=Math.max(S.khac||0,8);
   const M=document.getElementById('modal');if(M)M.hidden=true;Q.length=0;try{tab="act";goTo("home")}catch(e){}deal();render()});
  await p.waitForTimeout(800);
  /* first-life welcome cards (the chest «Chạm để mở», its gifts …): tap them away as she would, until no dialog is on (body.kdlg-on) */
  for(let k=0;k<16;k++){const on=await p.evaluate(()=>document.body.classList.contains('kdlg-on'));if(!on)break;
   const c=p.getByText('Chạm để mở');if(await c.count()&&await c.first().isVisible()){try{await c.first().tap({timeout:2000})}catch(e){}await p.waitForTimeout(1000);continue}
   const B=p.locator('button').filter({hasText:/^(Nhận|Đã hiểu|Tiếp|Lui|Đóng|Cất|Xong|Mở|✕)/});let did=false;const n=await B.count();for(let i=0;i<n&&!did;i++){const l=B.nth(i);if(await l.isVisible()){try{await l.tap({timeout:2000});did=true}catch(e){}}}
   if(!did)await p.touchscreen.tap(w/2,h/2);await p.waitForTimeout(900)}
  /* her way in: tap the «Hành sự» tab (1 tap from home), the act cards open */
  {const t=p.locator('button').filter({hasText:'Hành sự'});const n=await t.count();for(let i=0;i<n;i++){const l=t.nth(i);if(await l.isVisible()){try{await l.tap({timeout:3000});break}catch(e){}}}await p.waitForTimeout(1200)}
  /* again after the tab (the «Điều mới trong cung» notice …) (the chest «Chạm để mở», its gifts …): tap them away as she would, until no dialog is on (body.kdlg-on) */
  for(let k=0;k<16;k++){const on=await p.evaluate(()=>document.body.classList.contains('kdlg-on'));if(!on)break;
   const c=p.getByText('Chạm để mở');if(await c.count()&&await c.first().isVisible()){try{await c.first().tap({timeout:2000})}catch(e){}await p.waitForTimeout(1000);continue}
   const B=p.locator('button').filter({hasText:/^(Nhận|Đã hiểu|Tiếp|Lui|Đóng|Cất|Xong|Mở|✕)/});let did=false;const n=await B.count();for(let i=0;i<n&&!did;i++){const l=B.nth(i);if(await l.isVisible()){try{await l.tap({timeout:2000});did=true}catch(e){}}}
   if(!did)await p.touchscreen.tap(w/2,h/2);await p.waitForTimeout(900)}
  const faces=await p.evaluate(()=>[...document.querySelectorAll('#panel [data-i]')].filter(e=>deck[+e.dataset.i]&&deck[+e.dataset.i].cv).map(e=>{const o={n:deck[+e.dataset.i].n};e.querySelectorAll('.kr').forEach(r=>{o[((r.querySelector('.krl')||{}).textContent||"").trim()]=((r.querySelector('.krv')||{}).textContent||"").replace(/\s+/g," ").trim()});const R=e.getBoundingClientRect();o.l=R.left;o.r=R.right;return o}));
  const ko=faces.find(f=>/kêu oan/.test(f.n)),dt=faces.find(f=>/Đổi thẻ/.test(f.n));
  say(ko&&/khỏi bị cấm túc/.test(ko["Thành"]||"")&&/khi quân/.test(ko["Bại"]||""),`${nm}: «Quỳ trước điện kêu oan» face THÀNH «${ko&&ko["Thành"]}» · BẠI «${ko&&ko["Bại"]}»`);
  say(dt&&/thị tẩm/.test(dt["Cần"]||""),`${nm}: «Đổi thẻ bài đêm tới» locked while she is confined, the lock says why: «${dt&&dt["Cần"]}»`);
  for(const f of faces)say(f.l>=-1&&f.r<=w+1,`${nm}: «${f.n}» inside the width (${Math.round(f.l)}–${Math.round(f.r)})`);
  const ov=await p.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);say(ov<=1,`${nm}: no horizontal overflow (${ov})`);
  if(SHOT)await p.screenshot({path:path.join(SHOT,`${nm}-u2-hanhsu.png`)});
  {const sel='#panel button.card';let tapped=false;const before=await p.evaluate(()=>({n:cdOf(S).kho.filter(t=>t.id==="keu_oan").length,c:S.confined}));
   for(let k=0;k<30&&!tapped;k++){if(k%3===0)await p.evaluate(()=>{const m=document.getElementById('modal');if(m)m.hidden=true;Q.length=0;try{closeAll()}catch(e){}try{tab="act";render()}catch(e){}});
    const c=p.locator(sel).filter({hasText:'Quỳ trước điện kêu oan'});
    if(await c.count()){try{await c.first().scrollIntoViewIfNeeded({timeout:3000})}catch(e){}
     const hit=await c.first().evaluate(e=>{const r=e.getBoundingClientRect();if(!r.width)return false;const h=document.elementFromPoint(r.left+r.width/2,r.top+Math.min(r.height/2,40));return !!h&&(e===h||e.contains(h))}).catch(()=>false);
     if(hit){try{await c.first().tap({timeout:4000});tapped=true;break}catch(e){}}}
    const kn=p.locator('.kdv-next');let did=false;if(await kn.count()&&await kn.first().isVisible()){try{await kn.first().tap({timeout:2000});did=true}catch(e){}}
    if(!did){const B=p.locator('button').filter({hasText:/^(Tiếp|Đã hiểu|Nhận|✕|Lui|Đóng|Xong)/});const n=await B.count();for(let i=0;i<n&&!did;i++){const l=B.nth(i);if(await l.isVisible()){try{await l.tap({timeout:2000});did=true}catch(e){}}}}
    if(!did)await p.touchscreen.tap(w/2,h*0.4);await p.waitForTimeout(800)}
   say(tapped,`${nm}: plain card «Quỳ trước điện kêu oan» tapped on Hành sự`);await p.waitForTimeout(1200);
   const r=await p.evaluate(()=>({n:cdOf(S).kho.filter(t=>t.id==="keu_oan").length,c:S.confined,log:(S.logs||[]).slice(0,5).join(" ").replace(/<[^>]+>/g,"")}));
   say(r.n<before.n,`${nm}: one tap spent the card (${before.n} → ${r.n})`);
   say(r.c===0?/kêu oan.*khỏi cấm túc/.test(r.log):/khi quân/.test(r.log),`${nm}: whole result in one tap — ${r.c===0?"freed":"punished more"}: «${r.log.slice(0,170)}»`);
   if(SHOT)await p.screenshot({path:path.join(SHOT,`${nm}-u2-after.png`)})}
  say(!errs.length,`${nm}: page errors ${errs.length} ${errs.slice(0,2).join(" / ")}`);await ctx.close()}
 await b.close();process.exit(bad?1:0)})();
