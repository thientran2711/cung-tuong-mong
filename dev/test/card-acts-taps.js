/* RARE CARD-ACTS real taps (N16; law 12 devices first): Fold 755x1000 + iPad 1180x820. A life with two card-acts in her hand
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
   const d=cdOf(S);d.kho=d.kho.filter(t=>t.at!=="hand");for(const id of ["th_tay","tin_nha"]){const t=cdTok(S,id,{n:"thử"});t.at="hand"}S.th=60;S.confined=0;S.buoi=0;S.khac=Math.max(S.khac||0,8);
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
  if(process.env.DBG&&SHOT)await p.screenshot({path:path.join(SHOT,`${nm}-dbg2.png`)});
  if(process.env.DBG){const anc=await p.evaluate(()=>{const e=[...document.querySelectorAll('[data-i]')].find(x=>/nhắc khéo/.test(x.innerText));const L=[];let c=e;while(c&&L.length<12){const cs=getComputedStyle(c);L.push(`${c.tagName}.${c.className} disp=${cs.display} vis=${cs.visibility} h=${Math.round(c.getBoundingClientRect().height)}`);c=c.parentElement}return L});console.log(anc.join("\n"))}
  const names=await p.evaluate(()=>deck.filter(a=>a.cv).map(a=>a.n));say(names.length===6&&names.every(n=>!/ · /.test(n)),`${nm}: 6 card-act cards dealt (${names.join(" | ")})`);
  const vis=await p.evaluate(()=>[...document.querySelectorAll('#panel button[data-ddoor],#panel [data-i]')].filter(e=>e.dataset.ddoor?/^(Mượn tay Thái hậu|Tin nhà)$/.test(e.dataset.ddoor):deck[+e.dataset.i]&&deck[+e.dataset.i].cv).map(e=>({t:e.innerText.replace(/\s+/g," ").slice(0,80),r:e.getBoundingClientRect()})));
  say(vis.length>=1,`${nm}: card-act cards on Hành sự in the DOM: ${vis.length}`);
  for(const v of vis)say(v.r.left>=-1&&v.r.right<=w+1,`${nm}: «${v.t.slice(0,40)}» inside the width (${Math.round(v.r.left)}–${Math.round(v.r.right)})`);
  const ov=await p.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);say(ov<=1,`${nm}: no horizontal overflow (${ov})`);
  if(SHOT)await p.screenshot({path:path.join(SHOT,`${nm}-hanhsu.png`)});
  /* the set is ONE kit deck door «Mượn tay Thái hậu» (law 2): tap the door → its choice card (nhẹ · vừa · nặng) → tap the nhẹ row */
  const door=p.locator('#panel button[data-ddoor="Mượn tay Thái hậu"]');say(await door.count()>0,`${nm}: the set is one door card «Mượn tay Thái hậu» on Hành sự`);
  if(await door.count()){try{await door.first().scrollIntoViewIfNeeded({timeout:5000})}catch(e){/* re-painted (detached): the tap loop below finds it again */}const before=await p.evaluate(()=>cdOf(S).kho.filter(t=>t.id==="th_tay").length);
   for(let k=0;k<4;k++){try{await door.first().scrollIntoViewIfNeeded({timeout:5000});await door.first().tap({timeout:8000});break}catch(e){/* a notice painted over it: close it as she would */const x=p.locator('button').filter({hasText:/^(✕|Đã hiểu|Lui|Đóng)$/});if(await x.count())try{await x.first().tap({timeout:2000})}catch(e2){}await p.waitForTimeout(800)}}await p.waitForTimeout(900);if(SHOT)await p.screenshot({path:path.join(SHOT,`${nm}-door.png`)});
   const rows=await p.evaluate(()=>{const m=document.getElementById('modal');return m&&!m.hidden?[...m.querySelectorAll('button')].map(b=>b.innerText.replace(/\s+/g," ").trim().slice(0,90)):[]});
   say(rows.some(r=>/nhắc khéo/.test(r))&&rows.some(r=>/chép kinh/.test(r)),`${nm}: door card rows: ${rows.slice(0,4).join(" | ")}`);
   const row=p.locator('#modal button').filter({hasText:'nhắc khéo'});if(await row.count()){try{await row.first().tap({timeout:8000})}catch(e){}await p.waitForTimeout(1200)}
   for(let k=0;k<4;k++){const b2=p.locator('#modal button').filter({hasText:/^(Thôi|Chọn|Làm|Đồng ý)/});if(!(await b2.count()))break;try{await b2.first().tap({timeout:1500})}catch(e){}await p.waitForTimeout(700)}
   const after=await p.evaluate(()=>({n:cdOf(S).kho.filter(t=>t.id==="th_tay").length,log:(S.logs||[]).slice(0,4).join(" ").replace(/<[^>]+>/g,"")}));
   say(after.n<before,`${nm}: real taps door → «Thái hậu nhắc khéo» spent the card (${before} → ${after.n})`);say(/Thái hậu/.test(after.log),`${nm}: result line «${after.log.slice(0,170)}»`);
   if(SHOT)await p.screenshot({path:path.join(SHOT,`${nm}-after.png`)})}
  say(!errs.length,`${nm}: page errors ${errs.length} ${errs.slice(0,2).join(" / ")}`);await ctx.close()}
 await b.close();process.exit(bad?1:0)})();
