/* card-art-scan (KK86, owner 29/11 17:59Z «Có thẻ không có hình kìa», law 11 = EVERY card of EVERY hand): opens every PEND event that deals a kit hand (+ «Đêm thị tẩm» night2 with a
   stranger and a known target) and checks every card: picture box ≥ 20 px tall, picture loaded, never the grey stand-in (img/kit/unknown). Exit 1 on a bad card.
   usage: node dev/test/card-art-scan.js <url> <out.json|-> [WxH]   (serve the built index.html over http; Fold 755x1000 + iPad 1180x820) */
require('./lib/bigpage');const {chromium}=require('./lib/dlgs-off').pw('off');const fs=require('fs');
const [,,BASE,OUT,VP]=process.argv;const sleep=t=>new Promise(r=>setTimeout(r,t));
(async()=>{const b=await chromium.launch(Object.assign({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']},process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY,bypass:'localhost,127.0.0.1'}}:{}));
 const [W,H]=(VP||'1180x820').split('x').map(Number);const c=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,ignoreHTTPSErrors:true,serviceWorkers:'block'});const p=await c.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(BASE,{waitUntil:'domcontentloaded',timeout:120000});await p.waitForFunction(()=>typeof start==='function');await sleep(2500);
 await p.evaluate(()=>{const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;start()});
 for(let i=0;i<40;i++){await p.waitForFunction(()=>typeof S!=="undefined"&&S&&S.name,null,{timeout:90000});if(!(await p.evaluate(()=>isSrv())))break;await p.evaluate(()=>{S=null;try{nlNew()}catch(e){}start()})}
 await sleep(3000);
 const res=await p.evaluate(async()=>{const W=t=>new Promise(r=>setTimeout(r,t));const clean=()=>{try{if(typeof kmReset==='function')kmReset()}catch(e){}Q.length=0;document.getElementById('modal').hidden=true;document.querySelectorAll('[id^=kroul],.kroul,#dawn,#kload,.kmov,.kfoc').forEach(e=>e.remove())};
  clean();S.bac=Math.max(S.bac,500);const snap=JSON.stringify(S);const out=[];const keys=Object.keys(PEND);
  /* the night2 target both ways: a stranger and a known rival (the owner's case «Tần») */
  const vs=liveRivals(false);const extra=[['night2/stranger',()=>{vs.forEach(r=>{r.known=0;r.met=0})}],['night2/known',()=>{vs.forEach(r=>{r.known=1;r.met=1})}]];
  const one=async(k,pp,prep)=>{clean();let m;try{S=JSON.parse(snap);if(prep)prep();m=mkP(k,pp);if(!m)return;pushFront(m,'x');showModal()}catch(e){return}await W(1400);
   const M=document.getElementById('modal');if(M.hidden||!Q[0]||Q[0].opts!==m.o)return;/* only the frame of THIS event, on screen */const g=document.querySelector('#modal .opts.khand');if(!g||!g.getClientRects().length)return;const cards=[...g.children].filter(x=>x.tagName==='BUTTON');
   for(const x of cards){const im=x.querySelector('.kaart img.kpor,.kaart img');const a=x.querySelector('.kaart');const r=a&&a.getBoundingClientRect();
    if(im&&!im.complete)await new Promise(res=>{im.onload=im.onerror=res;setTimeout(res,4000)});
    const src=im?(im.getAttribute('src')||''):'';out.push({ev:k,card:(x.querySelector('.kan')||x).textContent.trim().slice(0,44),h:r?Math.round(r.height):0,src:src.replace(/^.*img\//,'img/'),ok:!!(im&&im.naturalWidth>0),av:x.classList.contains('kopav'),
     grey:/img\/kit\/unknown/.test(src),ph:/\/ph-/.test(src)})}};
  for(const k of keys)await one(k,{s:7});out.forEach(o=>o.tag='pend');
  const sv=window.liveRivals;for(const [n,f] of extra){await one('night2',{s:7},f);out.filter(o=>o.ev==='night2'&&!o.tag).forEach(o=>o.tag=n)}
  clean();return {n:keys.length,out}});
 if(OUT&&OUT!=='-')fs.writeFileSync(OUT,JSON.stringify(res,null,0));const bad=res.out.filter(o=>o.h<20||!o.ok||o.grey);
 console.log(VP,'events',res.n,'hand cards',res.out.length,'events with a hand',new Set(res.out.map(o=>o.ev)).size,'BAD',bad.length);bad.forEach(o=>console.log(' ',JSON.stringify(o)));console.log('errs',errs.length,errs.slice(0,3));await b.close();process.exit(bad.length?1:0)})();
