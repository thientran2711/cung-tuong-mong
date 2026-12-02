/* ksz-lost-tap-reaim.js — K-LOST-TAP-REAIM (E2 KIT REQUEST 01/12 23:52Z, law 2/3; Fold «Sáng nay» tier fan: tap «Vừa» → «Nặng» played). KIT §56.20 ksz-lost-tap remap, Fold 755x1000 + iPad 1180x820,
   a 3-option LIST dialog (Nhẹ · Vừa · Nặng), a late re-fit simulated exactly as the kit marks one (kszStaleSnap3 → move → kszStaleMark3), then a REAL touch tap inside the 300 ms grace:
   A SWAP: Vừa and Nặng change places; the tap on Vừa's CURRENT rect (= where Nặng was) plays Vừa (before: Nặng)            — never re-aim onto a live option under the finger
   B EMPTY: Nặng moves away leaving empty room; the tap on its OLD rect still plays Nặng                                       — the §56.20 rescue is kept
   C SCROLL: after the re-fit the page / list scrolls; the tap on an old rect plays what is under the finger now (or nothing) — stale rects dropped on scroll
   usage: node dev/test/ksz-lost-tap-reaim.js <index.html>   exit 1 on a FAIL */
const {chromium}=require('playwright');const fs=require('fs');const [,,SRC]=process.argv;
(async()=>{const px=process.env.HTTPS_PROXY;const b=await chromium.launch(px?{proxy:{server:px,bypass:'127.0.0.1,localhost'}}:{});const html=fs.readFileSync(SRC);const R=[];
 for(const [W,H] of [[755,1000],[1180,820]]){const dev=W<H?'fold':'ipad';const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block'});await ctx.addInitScript(()=>{window.__bot=1});
  await ctx.route('http://ctm.test/**',r=>/\/index\.html([?#].*)?$/.test(r.request().url())?r.fulfill({status:200,body:html,contentType:'text/html; charset=utf-8'}):r.fulfill({status:404,body:''}));
  const p=await ctx.newPage();p.on('pageerror',()=>{});await p.goto('http://ctm.test/index.html',{waitUntil:'domcontentloaded',timeout:120000});
  await p.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function'&&typeof kszStaleMark3==='function',null,{timeout:120000});
  await p.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;Q.length=0;document.getElementById('modal').hidden=true});
  await p.waitForTimeout(2500);await p.addStyleTag({content:'#dawn,.kroul,.kmbox,.kne,[class*=kmrew],#kxcatch,.kmov{display:none!important}'});
  for(const cs of ['A','B','C']){
   await p.evaluate(()=>{try{while(Q.length){const n=Q.length;closeModal();if(Q.length>=n)break}}catch(e){}Q.length=0;document.getElementById('modal').hidden=true;window.__chosen=null;
    /* a list frame (tabdoor = not a hand), three tiers */Q.push({t:'Sáng nay',h:'<p>Thử chạm.</p>',tabdoor:1,opts:['Nhẹ','Vừa','Nặng'].map((n,i)=>({n,fx:{},x:'Danh +'+(i+1),go:()=>{window.__chosen=n}}))});showModal()});
   await p.waitForTimeout(1800);
   const pt=await p.evaluate(cs=>{const dlg=document.querySelector('#modal .dlg');const B=[...dlg.querySelectorAll('.opts>button')].filter(b=>b.getClientRects().length);if(B.length<3)return {err:'no 3 options '+B.length};
     const by=t=>B.find(b=>(b.textContent||'').includes(t));const v=by('Vừa'),n=by('Nặng');const SN=kszStaleSnap3(dlg);const r0=n.getBoundingClientRect();
     if(cs==='A'){/* swap: Nặng's old place now holds Vừa */const pv=v.getBoundingClientRect();const dx=r0.left-pv.left,dy=r0.top-pv.top;v.style.transform=`translate(${dx}px,${dy}px)`;n.style.transform=`translate(${-dx}px,${-dy}px)`}
     else{/* Nặng leaves its place empty */n.style.transform='translate(0,400px)';v.style.visibility='hidden';v.style.pointerEvents='none'}
     kszStaleMark3(dlg,SN);
     const c=cs==='A'?v.getBoundingClientRect():r0;return {x:c.left+c.width/2,y:c.top+c.height/2,under:(document.elementFromPoint(c.left+c.width/2,c.top+c.height/2)||{}).textContent||''}},cs);
   if(pt.err){R.push({dev,cs,FAIL:true,why:pt.err});continue}
   if(cs==='C')await p.waitForTimeout(60);/* the scroll lands after the mark (a later swipe) */
   if(cs==='C')await p.evaluate(()=>{const mb=document.getElementById('mb');(mb||document).dispatchEvent(new Event('scroll'))});
   await p.touchscreen.tap(pt.x,pt.y);await p.waitForTimeout(700);const ch=await p.evaluate(()=>window.__chosen);
   const want=cs==='A'?'Vừa':cs==='B'?'Nặng':null;const ok=cs==='C'?ch!=='Nặng':ch===want;R.push({dev,cs,chosen:ch,want:cs==='C'?'not Nặng':want,FAIL:!ok})}
  await ctx.close()}
 await b.close();console.table(R);const bad=R.filter(r=>r.FAIL);console.log(bad.length?'KSZ-LOST-TAP-REAIM FAIL '+bad.length:'KSZ-LOST-TAP-REAIM PASS');process.exit(bad.length?1:0)})().catch(e=>{console.error(e);process.exit(2)});
