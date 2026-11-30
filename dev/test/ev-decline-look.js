/* ev-decline-look.js — EV-DECLINE (owner OD 29/11 ~20:24Z): opens the fixed frames (Đồ cũ trở về, Đồ bị tịch thu, ngự giá đổi ý, đứng đầu hội thi,
   the last walk of a buổi) on Fold 755x1000 + iPad 1180x820, checks the NO road is an option card on show and no ✕ (forced choice), writes stills.
   usage: node dev/test/ev-decline-look.js <index.html> <outdir> */
const {chromium}=require('./lib/dlgs-off').pw('off');const fs=require('fs');const [,,SRC,OUT]=process.argv;fs.mkdirSync(OUT,{recursive:true});
(async()=>{const px=process.env.HTTPS_PROXY;const b=await chromium.launch(px?{proxy:{server:px,bypass:'127.0.0.1,localhost'}}:{});const html=fs.readFileSync(SRC);let bad=0;
 for(const [W,H] of [[755,1000],[1180,820]]){const dev=W<H?'fold':'ipad';const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block'});
  await ctx.route('http://ctm.test/**',r=>r.fulfill({status:200,body:html,contentType:'text/html; charset=utf-8'}));const p=await ctx.newPage();await require('./lib/kopts').install(p);
  const errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.goto('http://ctm.test/index.html',{waitUntil:'domcontentloaded',timeout:120000});
  await p.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function',null,{timeout:120000});
  await p.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;Q.length=0;document.getElementById('modal').hidden=true});
  await p.waitForFunction(()=>!/Sửa soạn nhập cung/.test(document.body.innerText),null,{timeout:90000}).catch(()=>{});await p.waitForTimeout(2000);
  await p.evaluate(()=>{for(const e of document.querySelectorAll('.kmrew')){let r=e;while(r.parentElement&&r.parentElement!==document.body)r=r.parentElement;r.remove()}});
  const CASES=[['ilback',`(()=>{const e=S.inv.find(x=>x&&x.k)||S.inv[0];ilUid(e);const i=S.inv.indexOf(e);S.inv.splice(i,1);ilS().box.push({e,at:"mkt",why:"sell",own:"me",pr:40,w:wk(),ret:wk()});S.bac=256;pushDil(mkP("ilback",{u:e.iu}),"Đồ cũ trở về")})()`,/Thôi, không chuộc/],
   ['ilback-poor',`(()=>{const x=ilS().box.find(x=>x.at==="mkt"&&x.own==="me");S.bac=10;pushDil(mkP("ilback",{u:x.e.iu}),"Đồ cũ trở về")})()`,/Thôi, không chuộc/],
   ['ilconf',`(()=>{const e=S.inv.find(x=>x&&x.k)||S.inv[0];ilUid(e);S.inv.splice(S.inv.indexOf(e),1);ilS().box.push({e,at:"nvp",why:"conf",own:"me",w:wk(),rel:wk()});pushDil(mkP("ilconf",{u:e.iu}),"Đồ bị tịch thu")})()`,/Thôi, không xin lại/],
   ['nfsum',`pushDil(mkP("nfsum"),"Kính sự phòng báo tin")`,/Cáo bệnh/],['ctnsum',`pushDil(mkP("ctnsum"),"Kính sự phòng báo tin")`,/Cáo bệnh/],
   ['lastwalk',`j77LastWalk(places().map(x=>x.k).find(k=>k!==S.place),2)`,/Thôi, ở lại đây/]];
  for(const [nm,js,want] of CASES){await p.evaluate(()=>{Q.length=0;document.getElementById('modal').hidden=true});await p.evaluate(js).catch(e=>errs.push(nm+': '+e));
   await p.evaluate(()=>{/* a boot-time notice («Điều mới trong cung») queued in front is not under test: drop it */for(let i=Q.length-1;i>=0;i--)if(Q[i]&&/^Điều mới/.test(Q[i].t||''))Q.splice(i,1);try{showModal()}catch(e){}});await p.waitForTimeout(1200);
   const r=await p.evaluate(()=>{const vis=__kopts().filter(c=>__koptSeen(c));const M=document.getElementById('modal');return {cards:vis.map(c=>__koptText(c).slice(0,140)),x:!!(M&&[...M.querySelectorAll('.kit-x,[data-kitx],#mclose')].some(e=>e.offsetParent!==null)),title:(Q[0]||{}).t}});
   const ok=r.cards.length>=2&&r.cards.some(t=>want.test(t))&&!r.x;if(!ok)bad++;console.log(dev,nm,ok?'OK':'FAIL',JSON.stringify(r));await p.screenshot({path:`${OUT}/${dev}-${nm}.png`})}
  const real=errs.filter(e=>!/Unexpected token '<'/.test(e))/* the test route answers every ctm.test file with index.html (an optional script); not the game */;if(real.length){console.log(dev,'ERRORS',real.slice(0,5));bad++}await ctx.close()}
 await b.close();console.log(bad?'FAIL '+bad:'PASS');process.exit(bad?1:0)})();
