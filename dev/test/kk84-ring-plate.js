/* KK84 K-RING-PLATE scan (OWNER 29/11 ~17:48Z iPad «Lỗi tên dưới chân kìa», shots dev/handover/owner-shots/2911-1748-plate-foot-*.jpg):
   Hậu cung › Phi tần → the person RING (kitRing, jkring) with the Hoàng hậu wearing «Trăng soi rèm ngọc». Every name tag on the ring (.kring-tg under each
   figure, .kring-ftg focus tag) must sit WHOLE above the tab bar and inside the ring layer; the title plate inside a tag ≤ 2 lines (one while it fits).
   usage: node dev/test/kk84-ring-plate.js <url> [WxH,...]  (OUT=<dir> SHOT=1 stills) ; exit 1 on any BAD */
const {chromium}=require('playwright');const sleep=t=>new Promise(r=>setTimeout(r,t));
const [,,URL,SZS0]=process.argv;const SZS=SZS0||'755x1000,1180x820,1366x1024,1024x768,1180x740';
(async()=>{const b=await chromium.launch();let tot=0,bad=0;
for(const SZ of SZS.split(',')){const [W,H]=SZ.split('x').map(Number);
 const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100&&!process.env.NOMOB,serviceWorkers:'block',reducedMotion:'reduce'});
 const p=await ctx.newPage();p.setDefaultTimeout(240000);p.on('pageerror',e=>console.log('ERR',e.message.slice(0,150)));
 await p.route('**/assets.json',r=>r.fulfill({status:404,body:''}));
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof deser==='function'&&window.kitRing);await sleep(2000);
 await p.addStyleTag({content:'#kroul{display:none!important}'+(process.env.ZOOM?'html{font-size:'+process.env.ZOOM+'%!important}':'')});
 await p.evaluate(async()=>{const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=3;window.__forceOrigin='thd';document.getElementById('title').hidden=true;quiet=true;start();quiet=false;
  await new Promise(r=>{let n=0;const t=()=>{if((S&&S.origin)||++n>150)r();else setTimeout(t,100)};t()});Q.length=0;const md=document.getElementById('modal');if(md)md.hidden=true;document.querySelectorAll('#klife').forEach(e=>e.remove());
  window.kitKnown=()=>true;for(const v of rivals){try{S.met[v.id]=1}catch(e){}}const q=rivals.find(v=>v.queen)||rivals[0];q.dh=Object.assign(q.dh||{},{nights:{n:5,i:1,at:[1,2]}});q.titleWorn='dh-nights';
  try{render()}catch(e){}document.querySelector('#tabs button[data-tab=court]').click();await new Promise(r=>setTimeout(r,600));const sb=[...document.querySelectorAll('.ksub button')].find(e=>/Phi tần/.test(e.textContent));if(sb)sb.click();await new Promise(r=>setTimeout(r,1200))});
 const opened=await p.evaluate(async()=>{const b=document.querySelector('[data-kring-pg]');if(b)b.click();else{/* KK85 (owner 29/11 ~17:50Z): Phi tần is the kit LIST again (no strip ring button) → open the SAME person ring of the Phi tần list items directly (picker mode, the queen in front) */
   let it=null;const g0=pager;pager=window.pager=function(k,items){if(k==='rv')it=items;return g0.apply(this,arguments)};try{render()}catch(e){}pager=window.pager=g0;if(!it)return 'no Phi tần list';
   /* LC51-B (test fix, WHEEL CAP owner OD 29/11 ~20:12Z): a picker ring opens only for ≤ kitWheelMax() people (Fold 7) — the queen + the first of the list up to the cap */const cap=typeof kitWheelMax==='function'?kitWheelMax():99;const qi=it.findIndex(t=>{const q=t.p&&(t.p.ref||t.p);return q&&q.queen});if(it.length>cap){const keep=it.filter((t,j)=>j===qi).concat(it.filter((t,j)=>j!==qi)).slice(0,cap);it=keep}const at=Math.max(0,it.findIndex(t=>{const q=t.p&&(t.p.ref||t.p);return q&&q.queen}));kitRing.open({people:it.map(t=>t.p),at,title:'Phi tần',acts:()=>[{id:'see',n:'Xem',word:'',ton:''}],onPick:()=>{}})}for(let i=0;i<40&&!(kitRing.cur&&kitRing.cur.L);i++)await new Promise(r=>setTimeout(r,200));return kitRing.cur?'ok':'no ring'});
 if(opened!=='ok'){console.log(SZ,opened);bad++;await ctx.close();continue}
 await sleep(2500);
 for(const st of ['ring','focus']){
  if(st==='focus'){await p.evaluate(async()=>{const R=kitRing.cur;const i=R.list.findIndex(x=>{const q=x.p.ref||x.p;return q&&q.queen});try{await R.turnTo(Math.max(0,i))}catch(e){}try{R.focus()}catch(e){}});await sleep(2500)}
  const r=await p.evaluate(()=>{const R=e=>e.getBoundingClientRect();const L=kitRing.cur&&kitRing.cur.L;if(!L)return{err:'ring closed'};const lr=R(L);const bar=document.querySelector('nav.bar,.bar');const bt=bar?R(bar).top:1e9;
   return [...L.querySelectorAll('.kring-tg,.kring-ftg')].filter(t=>t.getClientRects().length&&getComputedStyle(t).visibility!=='hidden'&&+getComputedStyle(t.closest('.kring-s')||t).opacity!==0).map(t=>{const a=R(t),k=t.querySelector('.kdh');const kr=k&&R(k);const lh=k?parseFloat(getComputedStyle(k).lineHeight)||12:0;const sc=a.width/(t.offsetWidth||a.width||1);
    return{n:t.textContent.trim().slice(0,30),cls:t.className,b:Math.round(a.bottom),bar:Math.round(bt),cutNav:Math.round(a.bottom-bt),cutLay:Math.round(Math.max(a.bottom-lr.bottom,lr.top-a.top)),kLines:k?Math.round(kr.height/sc/lh):0,plate:!!k}}).filter(x=>x.cutNav>-400)});
  if(r.err){console.log(SZ,st,r.err);continue}
  for(const t of r){if(!t.plate&&t.cutNav<=0&&t.cutLay<=0)continue;tot++;const isBad=t.cutNav>0||t.cutLay>0||t.kLines>2;if(isBad)bad++;console.log(SZ,st,isBad?'BAD':'ok',JSON.stringify(t))}
  if(process.env.SHOT)console.log('TOP',await p.evaluate(()=>{const e=document.elementFromPoint(innerWidth/2,innerHeight/2);return e&&(e.tagName+'#'+e.id+'.'+String(e.className).slice(0,60)+' < '+((e.closest('[id]')||{}).id))}));
  if(process.env.SHOT)await p.addStyleTag({content:'#kveil{display:none!important}'});/* stills only: the scene-change veil (another order) can sit over the Fold page */
  if(process.env.SHOT)await p.screenshot({path:`${process.env.OUT||'/tmp'}/kk84-ring-${SZ}-${st}.png`})}
 await ctx.close()}
 console.log(`RING TAGS ${tot} BAD ${bad}`);await b.close();process.exit(bad?1:0)})();
