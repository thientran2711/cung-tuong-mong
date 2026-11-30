/* white-veil2 (WHITE-VEIL-2, owner 29/11 «Sửa gấp cái màn hình trắng»; KIT §97.4 kitFigLate). The «await a picture before show» family:
   kitScene fig (jkitsel) · kitRing loadFig (jkring) · kitStage kstgFig / kstgIn (jkstage) · kitHandDeal (jkhand). The picture CDN HANGS (requests held), then is released.
   T1 scene: kitScene.open + Sc.fig(hung picture) settles <= 300 ms; the figure is in the layer, its box > 0 (silhouette ratio), on its kit ground (data-kwait), its content off-box.
   T2 ring: kitRing.open (every figure URL fresh = hung) returns the ring <= 600 ms with every member slot laid out (width > 0) on its kit ground.
   T3 stage: kstgFig + kstgIn with a hung picture: the figure is NOT hidden (computed visibility visible) at +150 ms, content off-box.
   T4 release: the held pictures answer → each waiting picture shows (kscrv-hide gone, inline object-position put back (none), so the sheet value rules again), the ring re-lays.
   usage: node dev/test/white-veil2.js [root=repo root] [devices=fold,ipadAir]   Exit 1 on any FAIL. Mutant: root = the site before WHITE-VEIL-2 → T1/T2/T3 FAIL. */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const [,,ROOTA,DEVS='fold,ipadAir']=process.argv;const ROOT=path.resolve(ROOTA||path.join(__dirname,'../..'));
const D=require(path.join(__dirname,'lib/device'));const BASE='http://ctm.test/';const sleep=t=>new Promise(r=>setTimeout(r,t));
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.css':'text/css'};
(async()=>{const b=await chromium.launch();let fail=0;const ok=(r)=>{console.log(JSON.stringify(r));if(!r.ok)fail++};
 for(const dev of DEVS.split(',')){const ctx=await D.newDeviceContext(b,dev,{});
  await ctx.route(BASE+'**',rt=>{let p=decodeURIComponent(new URL(rt.request().url()).pathname);if(p.endsWith('/'))p+='index.html';const f=path.join(ROOT,p.replace(/^\/+/,''));
   if(!fs.existsSync(f)||fs.statSync(f).isDirectory())return rt.fulfill({status:404,body:'nf'});return rt.fulfill({status:200,headers:{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'},body:fs.readFileSync(f)})});
  const HELD=[];await ctx.route(/workers\.dev\/img\/.*[?&]wv2=/,rt=>{HELD.push(rt)});
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  const g=await D.openDirect(p,BASE);await g.waitForFunction(()=>typeof start==='function'&&window.KLOAD,null,{timeout:90000});
  for(let k=0;k<80;k++){const ph=await g.evaluate(()=>window.KLOAD&&KLOAD.phase);if(ph==='ask')await g.evaluate(()=>{const x=document.querySelector('[data-kl="web"]');x&&x.click()});if(ph&&ph!=='check'&&ph!=='ask')break;await sleep(500)}
  await g.evaluate(()=>{localStorage.clear();SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;Q.length=0;try{showModal()}catch(e){}render()});
  await g.waitForFunction(()=>!document.getElementById('klife')&&!document.querySelector('#kload:not(.out)'),null,{timeout:180000}).catch(()=>{});await sleep(2500);
  await g.evaluate(()=>{window.__wv2=n=>{const u=(typeof figFor==='function'?figFor(curPeople()[0]&&curPeople()[0].ref||curPeople()[0]):'')||(IMG_BASE+'img/fig-consort-01.webp');return u+(u.includes('?')?'&':'?')+'wv2='+n+'.'+Date.now()};
   window.__wvOff=im=>{const st=getComputedStyle(im);return /-99999px/.test(st.objectPosition)};window.__wvG=im=>im.hasAttribute('data-kwait')||/gradient/.test(getComputedStyle(im).backgroundImage)});
  /* T1 scene */
  const r1=await g.evaluate(async()=>{const Sc=kitScene.open({bg:''});const t0=performance.now();const f=await Promise.race([Sc.fig(__wv2(1),{cx:200,top:0,fh:300}),new Promise(r=>setTimeout(()=>r(null),3000))]);const ms=Math.round(performance.now()-t0);
   if(!f)return{ms,stuck:1};await new Promise(r=>setTimeout(r,60));const r=f.getBoundingClientRect();window.__wvF=f;return{ms,inLayer:Sc.L.contains(f),w:Math.round(r.width),h:Math.round(r.height),ground:__wvG(f),off:__wvOff(f)}});
  ok({dev,test:'T1 scene figure at once',...r1,ok:!r1.stuck&&r1.ms<=300&&r1.inLayer&&r1.w>0&&r1.h>0&&r1.ground&&r1.off});
  await g.evaluate(()=>{try{kitScene.close(true)}catch(e){}});
  /* T2 ring */
  const r2=await g.evaluate(async()=>{const f0=window.kitFigOf;let n=0;window.kitFigOf=function(){const u=f0.apply(this,arguments);return u?u+(u.includes('?')?'&':'?')+'wv2=r'+(n++)+'.'+Date.now():u};
   const t0=performance.now();const R=await Promise.race([kitRing.open({mode:'person'}),new Promise(r=>setTimeout(()=>r('stuck'),12000))]);const ms=Math.round(performance.now()-t0);window.kitFigOf=f0;if(R==='stuck'||!R)return{ms,stuck:R==='stuck',none:!R};
   await new Promise(r=>setTimeout(r,120));const ims=[...R.L.querySelectorAll('.kring-m>img:not(.kring-dim)')];const W=ims.map(i=>Math.round(i.getBoundingClientRect().width));
   return{ms,members:ims.length,zeroW:W.filter(w=>!w).length,ground:ims.filter(__wvG).length,off:ims.filter(__wvOff).length}});
  ok({dev,test:'T2 ring at once',...r2,ok:!r2.stuck&&!r2.none&&r2.ms<=600&&r2.members>0&&r2.zeroW===0&&r2.ground===r2.members&&r2.off===r2.members});
  /* T3 stage figure */
  const r3=await g.evaluate(async()=>{const dl=document.createElement('div');dl.className='dlg kstage wv2';dl.style.cssText='position:fixed;left:0;top:0;width:600px;height:600px;z-index:5';const mb=document.createElement('div');mb.id='mb';mb.style.cssText='position:relative;width:600px;height:600px';dl.appendChild(mb);document.body.appendChild(dl);
   const f=kstgFig(mb,'kstg-sp',__wv2(3),'');f.style.cssText+=';position:absolute;left:10px;top:10px;width:200px;height:400px';try{kstgIn(dl)}catch(e){}await new Promise(r=>setTimeout(r,150));const im=f.querySelector('img');window.__wvS=im;
   return{vis:getComputedStyle(f).visibility,imVis:getComputedStyle(im).visibility,off:__wvOff(im),ground:__wvG(im)}});
  ok({dev,test:'T3 stage figure not hidden',...r3,ok:r3.vis==='visible'&&r3.imVis==='visible'&&r3.off&&r3.ground});
  /* T4 release */
  const held=HELD.length;for(const rt of HELD.splice(0))rt.continue().catch(()=>{});await sleep(4000);
  const r4=await g.evaluate(()=>{const L=[window.__wvS,...[...document.querySelectorAll('.kring-m>img')]].filter(Boolean);const bad=L.filter(i=>i.classList.contains('kscrv-hide')||/-99999px/.test(i.style.objectPosition)).length;
   const s=window.__wvS;return{n:L.length,stillHidden:bad,stageInlineOP:s?s.style.objectPosition:'x',stageLoaded:!!(s&&s.naturalWidth)}});
  ok({dev,test:'T4 release: pictures show',held,...r4,ok:r4.stillHidden===0&&r4.stageLoaded&&r4.stageInlineOP===''});
  await g.evaluate(()=>{try{kitRing.close&&kitRing.close(true)}catch(e){}document.querySelectorAll('.dlg.wv2').forEach(e=>e.remove())});
  if(errs.length){console.log('pageerrors',dev,errs.slice(0,4))}await ctx.close()}
 await b.close();console.log(fail?`FAIL: ${fail}`:'PASS: scene / ring / stage show at once on the kit ground with the CDN hung; pictures fade in when released');process.exit(fail?1:0)})();
