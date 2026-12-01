/* RARE CARD-ACTS UNIT 2 r4 real taps (E2-N16-U2-FIX, RV-E2-48 items 3 / 6 / 7; law 12): Fold 755x1000 + iPad 1180x820, setup as card-acts-u2-taps.js.
   «Dò mật chỉ» face THÀNH = a real gain (thiện cảm with the named son's mother / Tâm), a REAL tap names the son and the gain lands; «Đổi thẻ» open only
   when she can be flipped this week, a REAL tap raises the flip chance and takes the Tốn; locked with its Cần when no flip can land; «Cải trang» BẠI names
   ban chết / giáng / cấm túc / lãnh cung. A won roll is forced around the tap (Math.random) so the tap's result is the win path.
   Shots to the scratch dir (never git). usage: node dev/test/card-acts-u2r4-taps.js [dev/index.html] [shot dir] */
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const URL='file://'+path.resolve(process.argv[2]||path.join(__dirname,'../index.html'));const SHOT=process.argv[3]||'';if(SHOT)fs.mkdirSync(SHOT,{recursive:true});
const DEV=[["fold",755,1000],["ipad",1180,820]];
(async()=>{const b=await chromium.launch();let bad=0;const say=(g,m)=>{if(!g)bad++;console.log((g?"PASS ":"FAIL ")+m)};
 for(const [nm,w,h] of DEV){const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,hasTouch:true});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  p.setDefaultTimeout(240000);await p.route(/\.(mp3|ogg|m4a|mp4|webm)(\?|$)/i,r=>r.abort());await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof cvCards==='function');
  /* a life on the stage the way dev/tools/quickcheck.js NEWLIFE makes one (a palace life, not the cung nữ road; no luân hồi picker), then the
     load path of a sổ (j6 data-load: title hidden → deal → render). Everything after this is REAL taps. */
  await p.evaluate(()=>{try{localStorage.removeItem('hclh-opt')}catch(e){}SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;for(let i=0;i<40;i++){if(i)try{store.set(NL_KEY,null)}catch(e){}start();if(S&&!(S.origin&&S.origin.k==='cnv')&&!(window.isSrv&&isSrv())&&!S.pal&&(Object.assign(S,{block:0,thatS:0,preg:0,confined:0}),nightCh(S)>0))break/* a week she can be flipped (her monthly days, jflip, make it 0: then the card is rightly locked) */}window.__nlInner=0;
   try{localStorage.setItem(SK(3),JSON.stringify(ser()))}catch(e){}const d=loadSlot(3);deser(d);try{LIFE.go=true}catch(e){}});
  for(let k=0;k<20;k++){const up=await p.evaluate(()=>{try{LIFE.go=true}catch(e){}const e=document.getElementById('klife');return !!e&&getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().height>0});if(!up)break;await p.waitForTimeout(500)}
  await p.evaluate(()=>{Q.length=0;try{closeAll()}catch(e){}
   const d=cdOf(S);d.kho=d.kho.filter(t=>t.at!=="hand");S.confined=0;S.preg=0;S.block=0;S.thatS=0;S.out=0;S.bac=Math.max(S.bac||0,200);S.tamco=Math.max(S.tamco||0,60);S.rank=Math.max(S.rank,6);if(!cv2Mc())S.kids.push({name:"Hoàng tử Vĩnh An",alive:true,age:6,sex:"m",bt:S.turn-72});for(const id of ["mat_chi","doi_the","cai_trang"]){const g=CV[id].src(S);const t=cdTok(S,id,{n:g?g.n:"?"});t.at="hand"}S.buoi=0;S.khac=Math.max(S.khac||0,8);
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
  const FACES=()=>p.evaluate(()=>[...document.querySelectorAll('#panel [data-i]')].filter(e=>deck[+e.dataset.i]&&deck[+e.dataset.i].cv).map(e=>{const o={n:deck[+e.dataset.i].n};e.querySelectorAll('.kr').forEach(r=>{o[((r.querySelector('.krl')||{}).textContent||"").trim()]=((r.querySelector('.krv')||{}).textContent||"").replace(/\s+/g," ").trim()});const R=e.getBoundingClientRect();o.l=R.left;o.r=R.right;return o}));
  const faces=await FACES();if(process.env.V)console.log(JSON.stringify(faces.map(f=>f.n)),await p.evaluate(()=>JSON.stringify(cdOf(S).kho.filter(t=>CV[t.id]).map(t=>t.id+":"+t.at))));const mc=faces.find(f=>/mật chỉ/.test(f.n)),dt=faces.find(f=>/Đổi thẻ/.test(f.n)),ct=faces.find(f=>/Cải trang/.test(f.n));
  say(mc&&/biết tên hoàng tử/.test(mc["Thành"]||"")&&/(thiện cảm|Tâm) [+]/.test(mc["Thành"]||"")/* the kit prints marks (KIT WORDING-GAIN «+ ++ +++»), the numbers are the engine records (card-acts-shown) */,`${nm}: item 6 «Dò mật chỉ» THÀNH = a real gain «${mc&&mc["Thành"]}» · BẠI «${mc&&mc["Bại"]}»`);
  say(dt&&!/✗/.test(dt["Cần"]||"")&&/→/.test(dt["Thành"]||""),`${nm}: item 3 «Đổi thẻ» open when she can be flipped, THÀNH «${dt&&dt["Thành"]}»`);
  say(ct&&/giáng/.test(ct["Bại"]||"")&&/cấm túc/.test(ct["Bại"]||"")&&/ban chết/.test(ct["Bại"]||""),`${nm}: item 7 «Cải trang» BẠI names every real outcome «${ct&&ct["Bại"]}»`);
  for(const f of faces)say(f.l>=-1&&f.r<=w+1,`${nm}: «${f.n}» inside the width (${Math.round(f.l)}–${Math.round(f.r)})`);
  const ov=await p.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);say(ov<=1,`${nm}: no horizontal overflow (${ov})`);
  if(SHOT)await p.screenshot({path:path.join(SHOT,`${nm}-r4-hanhsu.png`),fullPage:false});
  const TAP=async(txt)=>{const sel='#panel button.card';for(let k=0;k<30;k++){if(k%3===0)await p.evaluate(()=>{const m=document.getElementById('modal');if(m)m.hidden=true;Q.length=0;try{closeAll()}catch(e){}try{tab="act";render()}catch(e){}});
    const c=p.locator(sel).filter({hasText:txt});
    if(await c.count()){try{await c.first().scrollIntoViewIfNeeded({timeout:3000})}catch(e){}
     const hit=await c.first().evaluate(e=>{const r=e.getBoundingClientRect();if(!r.width)return false;const h=document.elementFromPoint(r.left+r.width/2,r.top+Math.min(r.height/2,40));return !!h&&(e===h||e.contains(h))}).catch(()=>false);
     if(hit){if(SHOT&&k<3)await p.screenshot({path:path.join(SHOT,`${nm}-r4-face-${txt.slice(0,6).replace(/\s/g,"_")}.png`)});try{await p.evaluate(()=>{window.__R0=Math.random;Math.random=()=>0});await c.first().tap({timeout:4000});await p.waitForTimeout(600);await p.evaluate(()=>{Math.random=window.__R0});return true}catch(e){await p.evaluate(()=>{if(window.__R0)Math.random=window.__R0})}}}
    const kn=p.locator('.kdv-next');let did=false;if(await kn.count()&&await kn.first().isVisible()){try{await kn.first().tap({timeout:2000});did=true}catch(e){}}
    if(!did){const B=p.locator('button').filter({hasText:/^(Tiếp|Đã hiểu|Nhận|✕|Lui|Đóng|Xong)/});const n=await B.count();for(let i=0;i<n&&!did;i++){const l=B.nth(i);if(await l.isVisible()){try{await l.tap({timeout:2000});did=true}catch(e){}}}}
    if(!did)await p.touchscreen.tap(w/2,h*0.4);await p.waitForTimeout(800)}return false};
  /* item 3: a REAL tap on «Đổi thẻ bài đêm tới» — the flip chance really rises this week, bạc paid = the face's Tốn */
  {const b0=await p.evaluate(()=>({n:nightCh(S),b:S.bac,c:BAL.cva.the.c.bac}));const ok=await TAP('Đổi thẻ bài đêm tới');say(ok,`${nm}: «Đổi thẻ bài đêm tới» tapped`);await p.waitForTimeout(900);
   const r=await p.evaluate(()=>({n:nightCh(S),b:S.bac,log:(S.logs||[]).slice(0,4).join(" ").replace(/<[^>]+>/g,"")}));say(r.n>b0.n&&r.b===b0.b+b0.c&&/thẻ bài/.test(r.log),`${nm}: item 3 won tap → flip chance ${b0.n} → ${r.n}, bạc ${b0.b} → ${r.b} «${r.log.slice(0,140)}»`)}
  /* item 6: a REAL tap on «Dò mật chỉ» — the line names the son, the gain lands */
  {const ok=await TAP('Dò mật chỉ');say(ok,`${nm}: «Dò mật chỉ» tapped`);await p.waitForTimeout(900);const r=await p.evaluate(()=>({m:cv2Mc()&&cv2Mc().k.name,log:(S.logs||[]).slice(0,4).join(" ").replace(/<[^>]+>/g,"")}));
   say(r.m&&r.log.includes(r.m)&&/(thiện cảm|Tâm) [+]\d/.test(r.log),`${nm}: item 6 line names ${r.m} and the gain «${r.log.slice(0,200)}»`);if(SHOT)await p.screenshot({path:path.join(SHOT,`${nm}-r4-after.png`)})}
  /* item 3: no flip this week → the card LOCKS with its Cần */
  {await p.evaluate(()=>{Q.length=0;try{closeAll()}catch(e){}const t=cdTok(S,"doi_the",{n:"thử"});t.at="hand";S.block=1;tab="act";deal();render()});await p.waitForTimeout(800);const F=await FACES();const d=F.find(f=>/Đổi thẻ/.test(f.n));
   say(d&&/được lật/.test(d["Cần"]||""),`${nm}: item 3 no flip this week → locked «${d&&d["Cần"]}»`);if(SHOT){const c=p.locator('#panel button.card').filter({hasText:'Đổi thẻ bài đêm tới'});if(await c.count()){try{await c.first().scrollIntoViewIfNeeded({timeout:3000})}catch(e){}}await p.screenshot({path:path.join(SHOT,`${nm}-r4-locked.png`)})}}
  say(!errs.length,`${nm}: page errors ${errs.length} ${errs.slice(0,2).join(" / ")}`);await ctx.close()}
 await b.close();process.exit(bad?1:0)})();
