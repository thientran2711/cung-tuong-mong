/* dev/test/veil-freeze.js — review/veil-freeze (owner 29/11 18:01Z, iPad 1180x820, «Đêm mặn nồng» over Hành sự:
   «Vô màn này, mấy cái nút ở tab hành sự đang màu xám ở dưới cứ nháy nháy»).
   LAW 11 family: for EVERY veil type that covers the stage (scene/result card, reward box, event dialog / card hand, mini-game, death ink,
   screen veil, Tuần lục book, info panel, place ring) the game UNDER it must hold still, and must come back to life when it closes:
     · frames  : SHOTS screenshots of the game under the veil (the veil's own content made see-through) over 10 s → distinct frames ≤ 2
     · mut     : DOM mutations under the veil (inside #game, plus the stage seal clones) over 10 s ≤ MUTMAX
     · anim    : running CSS / Web animations under the veil = 0
     · resume  : after the veil closes, the stage animations run again (> 0 running under #game)
   Plus, with NO veil: the stage mood seals do not rewrite themselves over 10 s (seal attribute writes ≤ SEALMAX).
   The cover is found by the test itself (hit test of 9 points of #game; the body child that wins = the veil), never from the fix.
   usage: [SIZES=755x1000,1180x820] [ONLY=scene-result] node dev/test/veil-freeze.js <index.html> [outdir]   exit 1 on FAIL.
   MUTATE: run on LIVE be5d963e index.html → FAIL (scene-result: 40/40 distinct frames, running animations under the card). */
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');const crypto=require('crypto');
const SRC=path.resolve(process.argv[2]||path.join(__dirname,'../../index.html'));const OUT=process.argv[3]||'';if(OUT)fs.mkdirSync(OUT,{recursive:true});
const SIZES=(process.env.SIZES||'755x1000,1180x820').split(',');const ONLY=process.env.ONLY||'';
const SHOTS=+(process.env.SHOTS||20),MUTMAX=+(process.env.MUTMAX||12),SEALMAX=+(process.env.SEALMAX||12);
const sleep=t=>new Promise(r=>setTimeout(r,t));
/* in-page helpers (installed once per page) */
const HELP=()=>{window.__VF={
 cover(){const g=document.getElementById('game');if(!g)return null;const r=g.getBoundingClientRect();const L=Math.max(0,r.left),T=Math.max(0,r.top),R=Math.min(innerWidth,r.right),B=Math.min(innerHeight,r.bottom);
  const cnt=new Map();let n=0;for(const fx of [.2,.5,.8])for(const fy of [.25,.5,.75]){const e=document.elementFromPoint(L+(R-L)*fx,T+(B-T)*fy);if(!e)continue;let root=e;while(root.parentElement&&root.parentElement!==document.body)root=root.parentElement;
   if(root===g)continue;n++;cnt.set(root,(cnt.get(root)||0)+1)}
  if(n<5)return null;let best=null,bn=0;cnt.forEach((v,k)=>{if(v>bn){bn=v;best=k}});return best},
 desc(e){if(!e||!e.tagName)return'?';return e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(typeof e.className==='string'&&e.className?'.'+e.className.trim().split(/\s+/).slice(0,3).join('.'):'')},
 under(t,cov){if(!t)return false;if(t.nodeType!==1)t=t.parentElement;if(!t)return false;if(cov&&cov.contains(t))return false;const g=document.getElementById('game');
  if(g&&g.contains(t))return true;const big=t.closest&&t.closest('.kemo-big');if(!big)return false;/* a lean clone (body child, z 9990) counts when its seal stands in the game */
  return [...document.querySelectorAll('img.kfseal')].some(x=>x.__big===big&&g&&g.contains(x))},
 anims(cov){return document.getAnimations().filter(a=>a.playState==='running'&&a.effect&&a.effect.target&&__VF.under(a.effect.target,cov)).map(a=>(a.animationName||a.transitionProperty||'wa')+'@'+__VF.desc(a.effect.target))},
 watch(cov,ms){return new Promise(res=>{const c={};let tot=0;const mo=new MutationObserver(ms=>ms.forEach(m=>{if(!__VF.under(m.target,cov))return;tot++;const k=__VF.desc(m.target.nodeType===1?m.target:m.target.parentElement)+' '+m.type+(m.attributeName?':'+m.attributeName:'');c[k]=(c[k]||0)+1}));
  mo.observe(document.documentElement,{subtree:true,childList:true,attributes:true,characterData:true});setTimeout(()=>{mo.disconnect();res({tot,top:Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,6)})},ms)})},
 clean(){clearInterval(window.__vfHold);try{if(window.kitRing&&kitRing.cur)kitRing.close()}catch(e){}document.querySelectorAll('.kscn.kring').forEach(e=>e.remove());try{if(typeof kmReset==='function')kmReset()}catch(e){}document.querySelectorAll('.kmov').forEach(e=>e.remove());try{window.KMQ&&(KMQ.length=0)}catch(e){}
  try{Q.length=0}catch(e){}try{if(typeof kg82Close==='function')kg82Close(true)}catch(e){}const ov=document.getElementById('ov');if(ov)ov.hidden=true;
  const d=document.getElementById('dawn');if(d){try{if(window.__kbk&&window.__kbk.close)window.__kbk.close()}catch(e){}d.classList.remove('on');d.hidden=true}document.body.classList.remove('kbk-open');
  try{if(typeof kitScreenVeilDone==='function')kitScreenVeilDone()}catch(e){}const kv=document.getElementById('kveil');if(kv){kv.classList.remove('on');kv.hidden=true}
  ['kdaytc','klife','kmrew','kxcatch','rtoast','kroul','kroulw'].forEach(id=>{const e=document.getElementById(id);if(e)e.remove()});
  const m=document.getElementById('modal');if(m){try{if(typeof closeModal==='function')closeModal()}catch(e){}m.hidden=true}try{render()}catch(e){}}
}};
/* the veil types (LAW 11 family) — open() runs in the page; the mask is the veil's own moving content (its dim backdrop stays unmasked: the game under it is what we look at) */
const VEILS=[
 {k:'scene-result',open:()=>{kitNightEnd({tier:'warm'})},mask:'#kneov > *, #kfxcv, .kfxk'},
 {k:'reward',open:()=>{kitReward({kind:'gift',items:[{k:'tra',n:1}]})},mask:'.kmov > *, #kfxcv, .kfxk'},
 {k:'dialog-hand',open:()=>{pushDil(mkP('ksp'),'Kính sự phòng báo tin');showModal()},mask:'#modal > *, #kfxcv, .kfxk'},
 {k:'info-panel',open:()=>{kitPanel({kind:'notice',title:'Tin trong cung',btn:'Đã rõ',sections:[{h:'',rows:[['Tin','Một dòng tin.']]}]},true);showModal()},mask:'#modal > *, #kfxcv, .kfxk'},
 {k:'mini-game',open:()=>{playArt({art:'hat'})},mask:'#ov > *, #kfxcv, .kfxk'},
 {k:'death-ink',open:()=>{kitInk({title:'Hồng nhan bạc mệnh',line:'Một kiếp người khép lại.'})},mask:'.kmov > *, #kfxcv, .kfxk'},
 {k:'screen-veil',open:()=>{kitScreenVeil('tab');const t0=Date.now();const h=window.__vfHold=setInterval(()=>{clearTimeout(SCRV_DOG);if(Date.now()-t0>16000)clearInterval(h)},200)/* hold it for the measure (its watchdog would lift it at ~9 s) */},mask:'#kveil > *, #kfxcv, .kfxk'},
 {k:'book',open:()=>{dawn()},mask:'#dawn > *, #kfxcv, .kfxk'},
 {k:'place-ring',open:()=>{const P=curPeople();kitRing.open({people:P,idx:P.map((x,i)=>i).filter(i=>P[i]&&P[i].kind!=='chest'),mode:'person'})},mask:'.kscn.kring > *, #kfxcv, .kfxk'},/* partial: the tab bar stays in view and alive */
];
(async()=>{const b=await chromium.launch();let fails=0;const rows=[];const chk=(n,ok,v)=>{console.log((ok?'ok  ':'FAIL')+' '+n+' '+JSON.stringify(v).slice(0,500));if(!ok)fails++};
 for(const wh of SIZES){const [W,H]=wh.split('x').map(Number);const p=await b.newPage({viewport:{width:W,height:H}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  await p.route('**/assets.json',r=>r.fulfill({status:404,body:''}));
  await p.goto('file://'+SRC,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function',null,{timeout:240000});await sleep(1200);
  await p.evaluate(async()=>{quiet=true;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;await new Promise(r=>setTimeout(r,2500))});
  await p.evaluate(HELP);await sleep(2500);await p.evaluate(()=>__VF.clean());await sleep(3000);
  /* A. no veil: the stage seals stay still (no 24×/s rewrite) */
  {const r=await p.evaluate(async()=>{let n=0;const mo=new MutationObserver(ms=>ms.forEach(m=>{const t=m.target;if(t.nodeType===1&&t.matches&&t.matches('img.kfseal'))n++}));mo.observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:['style','data-kfsb','data-kfsa','data-kfsf','data-kfsr','data-kfss']});/* position rewrites (the lean on/off class is the seal's designed motion) */
    await new Promise(r=>setTimeout(r,10000));mo.disconnect();return{n,seals:document.querySelectorAll('img.kfseal').length,cover:__VF.desc(__VF.cover())}});
   rows.push([wh,'(no veil)','-','-','-',r.n+' seal writes']);
   /* KIT §106.3: the resting box kitStillRect = the figure's box with its idle sway switched off (≤ 1 px: sub-pixel rounding of the scaled stage) */
   const sb=await p.evaluate(()=>{if(typeof kitStillRect!=='function')return null;const L=[...document.querySelectorAll('#tokens img.kidl')].filter(e=>e.getClientRects().length);const st=L.map(e=>kitStillRect(e));
    const css=document.createElement('style');css.textContent='#tokens img.kidl{animation:none!important;transform:none!important}';document.head.appendChild(css);
    const d=L.map((e,i)=>{const r=e.getBoundingClientRect(),q=st[i];return Math.max(Math.abs(r.left-q.left),Math.abs(r.top-q.top),Math.abs(r.width-q.width),Math.abs(r.height-q.height))});css.remove();return{n:L.length,max:d.length?Math.max(...d):0}});
   if(sb)chk(`${wh} resting box of the swaying figures = their box without sway (${sb.n} figures, max diff ${sb.max.toFixed(2)} px)`,sb.n>0&&sb.max<=1,sb);chk(`${wh} no veil: stage seals not rewritten (${r.seals} seals, ${r.n} style / data-kfs writes / 10 s)`,r.n<=SEALMAX,r)}
  for(const V of VEILS){if(ONLY&&V.k!==ONLY)continue;await p.evaluate(()=>__VF.clean());await sleep(3000);/* the previous step's close settles (its late render / picture reveal) */
   const before=await p.evaluate(()=>__VF.anims(null).length);
   const op=await p.evaluate(`(()=>{try{(${V.open.toString()})();return ''}catch(e){return String(e&&e.message||e)}})()`);await sleep(2500);
   const cv=await p.evaluate(()=>{const c=__VF.cover();window.__VFC=c;return __VF.desc(c)});
   if(op||cv==='?'){chk(`${wh} ${V.k}: veil opens and covers the stage`,false,{op,cv});rows.push([wh,V.k,'n/a','n/a','n/a','did not open']);continue}
   const wP=p.evaluate(()=>__VF.watch(window.__VFC,10000));const hs=[];
   /* the veil's own moving content is made see-through by a test style (opacity 0 keeps the hit test; Playwright's mask adds elements over the page) */
   await p.evaluate(m=>{const c=window.__VFC;if(c)c.setAttribute('data-vfc','1');const st=document.createElement('style');st.id='vfmask';st.textContent=m+'{opacity:0!important}[data-vfc],[data-vfc]::before,[data-vfc]::after{animation-play-state:paused!important;transition:none!important}';document.head.appendChild(st)},V.mask);/* the veil's own root animation (ink spread, day card) is held too: the frames measure only the game under it */
   await sleep(1000);/* the veil's own opening FX (silk, ink) finishes */
   for(let i=0;i<SHOTS;i++){const buf=await p.screenshot();hs.push(crypto.createHash('md5').update(buf).digest('hex'));
    if(OUT&&(process.env.ALLSHOTS||i===0||i===SHOTS-1))fs.writeFileSync(path.join(OUT,`${V.k}-${wh}-${i}.png`),buf);await sleep(Math.max(0,9000/SHOTS-200))}
   const live=await p.evaluate(()=>{const c=__VF.cover()||window.__VFC,g=document.getElementById('game');const out=[];for(const ch of g.children){const r=ch.getBoundingClientRect();if(r.width<1||r.height<1)continue;const e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);if(!e||(c&&c.contains(e)))continue;
    out.push(__VF.desc(ch)+':'+ch.getAnimations({subtree:true}).filter(a=>a.playState==='paused').length)}return out});/* parts the veil leaves in view (the tab bar beside a place ring) stay alive */
   const mu=await wP;await p.evaluate(()=>{const e=document.getElementById('vfmask');if(e)e.remove();const c=window.__VFC;if(c)c.removeAttribute('data-vfc')});const an=await p.evaluate(()=>__VF.anims(window.__VFC));const dist=new Set(hs).size;
   await p.evaluate(()=>__VF.clean());await sleep(2500);const after=await p.evaluate(()=>__VF.anims(null).length);
   rows.push([wh,V.k,cv,`${dist}/${SHOTS}`,mu.tot,an.length,`${before}→${after}`]);
   chk(`${wh} ${V.k} [${cv}]: game under the veil holds still (frames ${dist}/${SHOTS}, mutations ${mu.tot}/10 s, running anims ${an.length})`,dist<=2&&mu.tot<=MUTMAX&&an.length===0,{top:mu.top,anims:[...new Set(an)].slice(0,6)});
   chk(`${wh} ${V.k}: parts left in view stay alive (no paused animation there)`,!live.some(x=>!/:0$/.test(x)),live);
   chk(`${wh} ${V.k}: the stage comes back to life after close (running anims ${before} before → ${after} after)`,before===0||after>0,{before,after})}
  chk(`${wh} no page errors`,!errs.length,errs.slice(0,4));await p.close()}
 await b.close();console.log('\n| size | veil | cover | distinct frames | mutations / 10 s | running anims under | anims before→after close |\n|---|---|---|---|---|---|---|');
 rows.forEach(r=>console.log('| '+r.join(' | ')+' |'));console.log(fails?'VEIL-FREEZE FAIL '+fails:'VEIL-FREEZE PASS');process.exit(fails?1:0)})();
