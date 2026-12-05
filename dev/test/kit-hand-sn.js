/* kit-hand-sn.js — r7 E2 `sn` (owner OD 01/12 ~22:00Z «tên ngắn»; E2-EVENT-SHORT-NAMES): a hand card whose option carries `sn` shows the SHORT name on its FRONT,
   the turned card's BACK (.khplate without its front side .khff) shows the WHOLE written line (never the short name beside it; the .khfn face-name line keeps the face name); a card without `sn` keeps today's derived face name. Fold 755x1000 + iPad 1180x820.
   usage: node dev/test/kit-hand-sn.js <index.html>   exit 1 on a FAIL */
const {chromium}=require('playwright');const fs=require('fs');const [,,SRC]=process.argv;
const FULL='Thưa rằng thần thiếp chỉ lo hầu hạ bệ hạ chu toàn',SN='Giữ phận',PLAIN='Đứng ngoài';
(async()=>{const px=process.env.HTTPS_PROXY;const b=await chromium.launch(px?{proxy:{server:px,bypass:'127.0.0.1,localhost'}}:{});const html=fs.readFileSync(SRC);const R=[];
 for(const [W,H] of [[755,1000],[1180,820]]){const dev=W<H?'fold':'ipad';const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block'});await ctx.addInitScript(()=>{window.__bot=1});
  await ctx.route('http://ctm.test/**',r=>/\/index\.html([?#].*)?$/.test(r.request().url())?r.fulfill({status:200,body:html,contentType:'text/html; charset=utf-8'}):r.fulfill({status:404,body:''}));
  const p=await ctx.newPage();p.on('pageerror',()=>{});await p.goto('http://ctm.test/index.html',{waitUntil:'domcontentloaded',timeout:120000});
  await p.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function'&&typeof kitHand==='function',null,{timeout:120000});
  await p.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;Q.length=0;document.getElementById('modal').hidden=true});
  await p.waitForTimeout(2500);await p.addStyleTag({content:'#dawn,.kroul,.kmbox,.kne,[class*=kmrew],#kxcatch,.kmov{display:none!important}'});
  await p.evaluate(([F,SN,PL])=>{Q.length=0;Q.push({t:'Thử tên ngắn',h:'<p>Bệ hạ hỏi ý nàng.</p>',opts:[{n:F,sn:SN,fx:{},x:'Danh +2',go:()=>{}},{n:'Theo Thái hậu',fx:{},x:'Danh +1',go:()=>{}},{n:PL,fx:{},x:'',go:()=>{}}],pid:'khsn'});showModal()},[FULL,SN,PLAIN]);
  await p.waitForTimeout(2500);
  const fr=await p.evaluate(()=>[...document.querySelectorAll('#modal .opts.khand>button.kopt')].map(c=>({face:((c.querySelector('.kan')||{}).innerText||'').replace(/\s+/g,' ').trim(),r:c.getBoundingClientRect().toJSON()})));
  const o={dev,hand:fr.length,face0:fr[0]&&fr[0].face,face2:fr[2]&&fr[2].face,back0:'',bad:[]};
  if(fr.length!==3)o.bad.push('not a 3-card hand');else{if(o.face0!==SN)o.bad.push(`face of the sn card = «${o.face0}», want «${SN}»`);if(o.face2!==PLAIN)o.bad.push(`face of a plain card = «${o.face2}»`);
   const c=fr[0].r;let up='';for(let t=0;t<3&&!up;t++){await p.touchscreen.tap(c.x+c.width/2,c.y+c.height*.35);await p.waitForTimeout(1500);up=await p.evaluate(()=>{const z=document.querySelector('#modal .khplate:not([hidden])');if(!z||!z.getClientRects().length)return '';const k=z.cloneNode(true);k.querySelectorAll('.khff').forEach(e=>e.remove());/* the BACK only: the turned card's front side (.khff, its face-name line .khfn) keeps the face name, as before */return k.textContent.replace(/\s+/g,' ')})}
   o.back0=up.slice(0,90);if(!up)o.bad.push('tap did not turn the card');else{if(!up.includes(FULL))o.bad.push('back lacks the whole line');if(new RegExp('(^|\\s)'+SN+'(\\s|$)').test(up))o.bad.push('back shows the short name too')}}
  o.FAIL=o.bad.length>0;R.push(o);await ctx.close()}
 await b.close();console.table(R.map(r=>({dev:r.dev,hand:r.hand,face0:r.face0,face2:r.face2,back0:r.back0,FAIL:r.FAIL})));R.filter(r=>r.FAIL).forEach(r=>console.log('FAIL',r.dev,r.bad.join(' | ')));
 const bad=R.filter(r=>r.FAIL);console.log(bad.length?'KIT-HAND-SN FAIL '+bad.length:'KIT-HAND-SN PASS');process.exit(bad.length?1:0)})().catch(e=>{console.error(e);process.exit(2)});
