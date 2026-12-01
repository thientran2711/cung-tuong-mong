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
  const CASES=[['ilback',`(()=>{const e=S.inv.find(x=>x&&x.k)||S.inv[0];ilUid(e);const i=S.inv.indexOf(e);S.inv.splice(i,1);ilS().box.push({e,at:"mkt",why:"sell",own:"me",pr:40,w:wk(),ret:wk()});S.bac=256;pushDil(mkP("ilback",{u:e.iu}),"Đồ cũ trở về")})()`,[/Thôi, không chuộc/,/xin về · nhẹ/,/Chuộc về · vừa/]],
   ['ilback-poor',`(()=>{const x=ilS().box.find(x=>x.at==="mkt"&&x.own==="me");S.bac=10;pushDil(mkP("ilback",{u:x.e.iu}),"Đồ cũ trở về")})()`,[/Thôi, không chuộc/,/xin về · nhẹ/]],
   /* EV-DECLINE-2: poor, but she owns a durable piece worth at least as much → the matching vừa road «Đem <món> đổi lại» */
   ['ilback-swap',`(()=>{const x=ilS().box.find(x=>x.at==="mkt"&&x.own==="me");S.bac=10;const v=ilVal(x.e);const k=Object.keys(IT).find(k=>{const e={k};return ilDur(e)&&ilVal(e)>=v&&k!==x.e.k});S.inv.push({k});window.__swk=k;pushDil(mkP("ilback",{u:x.e.iu}),"Đồ cũ trở về")})()`,[/Thôi, không chuộc/,/xin về · nhẹ/,/đổi lại · vừa/]],
   ['ilconf',`(()=>{const e=S.inv.find(x=>x&&x.k)||S.inv[0];ilUid(e);S.inv.splice(S.inv.indexOf(e),1);ilS().box.push({e,at:"nvp",why:"conf",own:"me",w:wk(),rel:wk()});pushDil(mkP("ilconf",{u:e.iu}),"Đồ bị tịch thu")})()`,/Thôi, (không xin lại|chưa xin)/],
   ['nfsum',`pushDil(mkP("nfsum"),"Kính sự phòng báo tin")`,/Cáo bệnh/],['ctnsum',`pushDil(mkP("ctnsum"),"Kính sự phòng báo tin")`,/Cáo bệnh/],
   ['lastwalk',`j77LastWalk(places().map(x=>x.k).find(k=>k!==S.place),2)`,/Thôi, ở lại đây/]];
  for(const [nm,js,want] of CASES){await p.evaluate(()=>{Q.length=0;document.getElementById('modal').hidden=true});await p.evaluate(js).catch(e=>errs.push(nm+': '+e));
   await p.evaluate(()=>{/* a boot-time notice («Điều mới trong cung») queued in front is not under test: drop it */for(let i=Q.length-1;i>=0;i--)if(Q[i]&&/^Điều mới/.test(Q[i].t||''))Q.splice(i,1);try{showModal()}catch(e){}});await p.waitForTimeout(1200);
   const r=await p.evaluate(()=>{const vis=__kopts().filter(c=>__koptSeen(c));const M=document.getElementById('modal');return {tons:vis.map(c=>{const r=c.querySelector('.kr-ton');return r?r.textContent:'-'}),cards:vis.map(c=>__koptText(c).slice(0,140)),x:!!(M&&[...M.querySelectorAll('.kit-x,[data-kitx],#mclose')].some(e=>e.offsetParent!==null)),title:(Q[0]||{}).t}});
   let ok=r.cards.length>=2&&[].concat(want).every(w=>r.cards.some(t=>w.test(t)))&&!r.x;
   /* E2-FINISH: the swap road's FACE Tốn row names the piece she pays (kit tonIt), never «không» */
   if(nm==='ilback-swap'){const i=r.cards.findIndex(t=>/đổi lại · vừa/.test(t));const tn=i>=0?r.tons[i]:'';/* the swapped piece = the game's own pick (ilSwapPick: the cheapest fitting piece in her whole chest — the fixture's piece only when nothing cheaper fits; the iPad life's start chest can hold one) */const pn=await p.evaluate(()=>{try{const x=ilS().box.find(x=>x.at==="mkt"&&x.own==="me");const w=ilSwapPick(x);return w?ilNm(w):''}catch(e){return ''}});
    const tonOk=!!tn&&tn!=='-'&&!/không/.test(tn)&&(!pn||tn.includes(pn));console.log(dev,'swap-face-ton',tonOk?'OK':'FAIL',JSON.stringify({tn,pn}));if(!tonOk)ok=false}
   if(!ok)bad++;console.log(dev,nm,ok?'OK':'FAIL',JSON.stringify(r));await p.screenshot({path:`${OUT}/${dev}-${nm}.png`})}
  {const f=await p.evaluate(()=>{const x=ilS().box.find(x=>x.at==="mkt"&&x.own==="me");if(!x)return 'no piece';const u=x.e.iu;const d=PEND.ilback({u});const o=d.o.find(o=>/đổi lại/.test(o.n));if(!o)return 'no swap road';const sw=ilSwapPick(x);o.go();
    const back=S.inv.some(e=>e.iu===u),gone=S.inv.indexOf(sw)<0,held=ilS().box.some(y=>y.e===sw&&y.at==="mkt"&&y.own==="");return back&&gone&&held?'ok':JSON.stringify({back,gone,held})});
   console.log(dev,'swap-road',f);if(f!=='ok')bad++}
  const real=errs.filter(e=>!/Unexpected token '<'/.test(e))/* the test route answers every ctm.test file with index.html (an optional script); not the game */;if(real.length){console.log(dev,'ERRORS',real.slice(0,5));bad++}await ctx.close()}
 await b.close();console.log(bad?'FAIL '+bad:'PASS');process.exit(bad?1:0)})();
