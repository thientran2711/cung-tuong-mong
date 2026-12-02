/* kit-pop-cards.js — r7 F-RV13 00:19Z findings (reports/f-odds-ladder-rv.md l.33), the kit popups (kitPopSample event · timed · personopt) Fold 755x1000 + iPad 1180x820:
   P1 the choice cards are the REAL 3:4 card (a §101 hand, h/w 1.28–1.38), never tall narrow columns;
   P2 a «tạm» mark (.ktam) covers neither the odds badge (.kodb / .kodm / .kodds) nor the face name (.kan) — K-TAM-ODDS;
   P3 a REAL tap turns each card; on its back no Thành / Bại / Được / Mất row of ≥ 3 words reads one word per line (lines < words).
   usage: node dev/test/kit-pop-cards.js <index.html> [shots dir outside git]   exit 1 on a FAIL */
const {chromium}=require('playwright');const fs=require('fs');const [,,SRC,OUT]=process.argv;
(async()=>{const px=process.env.HTTPS_PROXY;const b=await chromium.launch(px?{proxy:{server:px,bypass:'127.0.0.1,localhost'}}:{});const html=fs.readFileSync(SRC);const R=[];
 for(const [W,H] of [[755,1000],[1180,820]]){const dev=W<H?'fold':'ipad';const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block'});await ctx.addInitScript(()=>{window.__bot=1});
  await ctx.route('http://ctm.test/**',r=>/\/index\.html([?#].*)?$/.test(r.request().url())?r.fulfill({status:200,body:html,contentType:'text/html; charset=utf-8'}):r.fulfill({status:404,body:''}));
  const p=await ctx.newPage();p.on('pageerror',()=>{});await p.goto('http://ctm.test/index.html',{waitUntil:'domcontentloaded',timeout:120000});
  await p.waitForFunction(()=>typeof start==='function'&&typeof kitPopSample==='function'&&typeof kitHand==='function',null,{timeout:120000});
  await p.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;Q.length=0;document.getElementById('modal').hidden=true});
  await p.waitForTimeout(2500);await p.addStyleTag({content:'#dawn,.kroul,.kmbox,.kne,[class*=kmrew],#kxcatch,.kmov{display:none!important}'});
  for(const k of ['event','timed','personopt']){await p.evaluate(k=>{Q.length=0;document.getElementById('modal').hidden=true;kitPopSample(k)},k);await p.waitForTimeout(2500);
   const f=await p.evaluate(()=>{const vis=e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden';const B=e=>e.getBoundingClientRect();const hit=(a,b)=>Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left))*Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top));
    const g=document.querySelector('#modal:not([hidden]) .opts.khand');const C=g?[...g.querySelectorAll(':scope>button.kopt')].filter(vis):[];
    const cover=[];[...document.querySelectorAll('#modal .ktam')].filter(vis).forEach(t=>{const c=t.closest('button')||t.parentElement;[...c.querySelectorAll('.kodb,.kodm,.kodds,.kan')].filter(o=>vis(o)&&!o.contains(t)&&hit(B(t),B(o))>4).forEach(o=>cover.push(o.className.split(' ')[0]))});
    return {hand:!!g,n:C.length,asp:C.map(c=>+(B(c).height/B(c).width).toFixed(2)),tam:document.querySelectorAll('#modal .ktam').length,cover}});
   const o={dev,k,...f,word1:[],bad:[]};if(!f.hand||!f.n)o.bad.push('P1 not a hand');if(f.asp.some(x=>x<1.28||x>1.38))o.bad.push('P1 card not 3:4 '+f.asp.join(','));if(f.cover.length)o.bad.push('P2 «tạm» covers '+f.cover.join(','));
   if(OUT){fs.mkdirSync(OUT,{recursive:true});await p.screenshot({path:`${OUT}/pop-${k}-${dev}.jpg`,type:'jpeg',quality:65})}
   for(let i=0;i<f.n;i++){const pt=await p.evaluate(i=>{const C=[...document.querySelectorAll('#modal .opts.khand>button.kopt')].filter(c=>c.getClientRects().length);const r=C[i]&&C[i].getBoundingClientRect();return r?[r.x+r.width/2,r.y+r.height*.35]:null},i);if(!pt)continue;
    let w=null;for(let t=0;t<3&&!w;t++){await p.touchscreen.tap(pt[0],pt[1]);await p.waitForTimeout(1500);w=await p.evaluate(()=>{const z=document.querySelector('#modal .khplate:not([hidden])');if(!z||!z.getClientRects().length)return null;
      return [...z.querySelectorAll('.kr')].filter(r=>r.getClientRects().length&&/^(Thành|Bại|Được|Mất)$/.test(((r.querySelector('.krl')||{}).textContent||'').trim())).map(r=>{const v=r.querySelector('.krv');const words=(v.textContent||'').trim().split(/\s+/).filter(Boolean).length;
       const rg=document.createRange();rg.selectNodeContents(v);const tops=new Set([...rg.getClientRects()].filter(q=>q.width>1).map(q=>Math.round(q.top)));return {l:r.querySelector('.krl').textContent.trim(),words,lines:tops.size}})})}
    if(!w){o.bad.push('P3 card '+i+' did not turn');continue}w.filter(x=>x.words>=3&&x.lines>=x.words).forEach(x=>o.word1.push(`${i}:${x.l} ${x.words}w/${x.lines}l`));
    if(OUT&&i===f.n-1)await p.screenshot({path:`${OUT}/pop-${k}-${dev}-up.jpg`,type:'jpeg',quality:65});await p.evaluate(()=>{try{const g=document.querySelector('#modal .opts.khand');if(g)kitHandDrop(g,false)}catch(e){}});await p.waitForTimeout(600)}
   if(o.word1.length)o.bad.push('P3 one word per line: '+o.word1.join(' '));o.FAIL=o.bad.length>0;R.push(o)}
  await ctx.close()}
 await b.close();console.table(R.map(r=>({dev:r.dev,k:r.k,n:r.n,asp:r.asp.join(','),tam:r.tam,cover:r.cover.length,word1:r.word1.length,FAIL:r.FAIL})));R.filter(r=>r.FAIL).forEach(r=>console.log('FAIL',r.dev,r.k,r.bad.join(' | ')));
 const bad=R.filter(r=>r.FAIL);console.log(bad.length?'KIT-POP-CARDS FAIL '+bad.length:'KIT-POP-CARDS PASS');process.exit(bad.length?1:0)})().catch(e=>{console.error(e);process.exit(2)});
