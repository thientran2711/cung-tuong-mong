/* kit-hand-settle.js — K-FACE-SETTLE r2 (B-RV-10 REVIEW 1 FAIL 1; law 10 + owner 24/11 smoothness): kitHandLay's face spill test must not touch the cards' style.
   A SETTLED hand (and a hand with one card LIFTED) laid again (kitHandLay(g,1), what every ResizeObserver / host re-lay does) starts NO new CSS transition and
   leaves every card transform as it was. Fold 755x1000 + iPad 1180x820, real kit modal (4 options).   usage: node dev/test/kit-hand-settle.js <index.html>   exit 1 on a FAIL */
const {chromium}=(require('./lib/bigpage'),require('playwright'));const fs=require('fs');const [,,SRC]=process.argv;
(async()=>{const px=process.env.HTTPS_PROXY;const b=await chromium.launch(px?{proxy:{server:px,bypass:'127.0.0.1,localhost'}}:{});const html=fs.readFileSync(SRC);const R=[];
 for(const [W,H] of [[755,1000],[1180,820]]){const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block'});await ctx.addInitScript(()=>{window.__bot=1});
  await ctx.route('http://ctm.test/**',r=>r.fulfill({status:404,body:''}));await ctx.route(/^http:\/\/ctm\.test\/index\.html([?#].*)?$/,r=>r.fulfill({status:200,body:html,contentType:'text/html; charset=utf-8'}));
  const p=await ctx.newPage();await p.goto('http://ctm.test/index.html',{waitUntil:'domcontentloaded',timeout:120000});
  await p.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function'&&typeof kitHandLay==='function',null,{timeout:120000});
  await p.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;Q.length=0;document.getElementById('modal').hidden=true});
  await p.waitForTimeout(2500);await p.addStyleTag({content:'#dawn,.kroul,.kmbox,.kne,[class*=kmrew],#kxcatch{display:none!important}'});
  await p.evaluate(()=>{try{while(Q.length){const k=Q.length;closeModal();if(Q.length>=k)break}}catch(e){}Q.length=0;document.getElementById('modal').hidden=true});await p.waitForTimeout(300);
  await p.evaluate(()=>{try{EVCLD=1}catch(e){}window.__e68off=1;const names=['Theo Hoàng thượng','Theo Thái hậu','Đứng ngoài','Chờ xem thêm'];
   Q.push({t:'Thử bài',h:'<p>Tân quân lên ngôi, triều đình chia ba ngả.</p>',opts:names.map((n,i)=>({n,fx:{},j67:'Hiểm · tốn: Danh -2 · thành: phe này tin ngươi hơn một chút · hỏng: phe kia nghi ngờ',go:()=>{}})),who:pEmp(),pid:'kset'});showModal()});
  await p.waitForTimeout(3000);
  const probe=async(tag)=>{const r=await p.evaluate(async()=>{const g=document.querySelector('#modal:not([hidden]) .opts.khand');if(!g){const M=document.getElementById('modal');return {none:1,hid:M.hidden,opts:(M.querySelector('.opts')||{}).className,n:M.querySelectorAll('.opts>button').length}}const cards=[...g.querySelectorAll(':scope>button.kopt')];
    const tr0=cards.map(c=>getComputedStyle(c).transform),n0=cards.reduce((a,c)=>a+c.getAnimations().filter(x=>x instanceof CSSTransition).length,0);
    kitHandLay(g,1);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    const n1=cards.reduce((a,c)=>a+c.getAnimations().filter(x=>x instanceof CSSTransition).length,0),tr1=cards.map(c=>getComputedStyle(c).transform);
    return {cards:cards.length,newTr:Math.max(0,n1-n0),same:tr0.every((t,i)=>t===tr1[i])}});R.push({dev:W+'x'+H,case:tag,...r,FAIL:!!r.none||r.newTr>0||!r.same});};
  await probe('settled');
  /* lift one card (the kit lift, as a real first tap), let it settle, lay again */
  await p.evaluate(()=>{const b=document.querySelector('#modal:not([hidden]) .opts.khand>button.kopt');if(b&&typeof kitHandLift==='function')kitHandLift(b)});await p.waitForTimeout(900);
  await probe('lifted');
  await ctx.close()}
 await b.close();console.table(R);const bad=R.filter(r=>r.FAIL);console.log(bad.length?'KIT-HAND-SETTLE FAIL '+bad.length:'KIT-HAND-SETTLE PASS');process.exit(bad.length?1:0)})().catch(e=>{console.error(e);process.exit(2)});
