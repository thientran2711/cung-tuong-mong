/* kit-topbar-scan.js — KIT §107 TOP BAR ALWAYS VISIBLE (owner OD 30/11 ~06:10Z, MAIN CHÍNH 213: «Tất cả các cái thông tin của cái thanh ở trên
   cùng là phải lúc nào cũng phải hiện ra»; laws 9/10/11/12). Whole group: opens EVERY frame / dialog / modal / scene / plaque / overlay kind of the
   game at Fold 755x1000 + iPad 1180x820 (+ any extra WxH) and checks the top bar (`#game > header.hud`):
     covers = how many of 15 points spread over the top bar are PAINTED over by a layer above it (elementsFromPoint: a layer with a colour,
       picture, shadow or text; a fully transparent tap blocker is not a cover; with EVERY layer's pointer-events
       forced on for the reading, so a no-tap layer that paints (a dim, a veil) is seen too; while a frame is open the kit pauses the bar's taps, html.ktb-lock, printed as «bar taps paused») → must be 0;
     frameTop = the top edge of the frame's own box (dialog / card / layer) → must be >= the top bar bottom;
     fits = the frame's box ends inside the screen (no new cut / scroll: the box bottom <= innerHeight, law 10).
   usage: node dev/test/kit-topbar-scan.js <url|index.html> [shotdir] [WxH,..]   (ONLY=<regex> runs only the matching kinds; DBG=1 prints --ktb)   KMUT=1 turns the kit rule off (html.ktb-off) → the scan must FAIL.
   Exit 1 on any FAIL. One row per (size, frame kind). */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const [,,SRC,SH,SIZES]=process.argv;const URL=/^https?:/.test(SRC||'')?SRC:'file://'+path.resolve(SRC||'index.html');if(SH)fs.mkdirSync(SH,{recursive:true});
const sleep=t=>new Promise(r=>setTimeout(r,t));const ROWS=[];let bad=0;
/* every frame kind of the game: [name, opener (runs in the page), the frame's own box selector] */
const KINDS=[
 ['modal S info (kitModal)',()=>kitModal({kind:"info",title:"Điều thử",sub:"Thanh trên cùng",facts:["Một câu để thử khung."]}),'#modal .dlg'],
 ['modal S notice (compact)',()=>{Q.push({t:"Một báo",h:"<p>Ngắn.</p>"});showModal()},'#modal .dlg'],
 ['modal stage hand (event choice)',()=>{Q.push({t:"Việc khó",h:"<p>Chọn.</p>",opts:[{n:"Một",fx:{}},{n:"Hai",fx:{}},{n:"Ba",fx:{}},{n:"Bốn",fx:{}}]});showModal()},'#modal .dlg'],
 ['modal L/XL long text',()=>{Q.push({t:"Chuyện dài",h:"<p>"+"Một đoạn văn dài để thử khung cao nhất. ".repeat(70)+"</p>",opts:[{n:"Một",fx:{}},{n:"Hai",fx:{}}]});showModal()},'#modal .dlg'],
 ['modal L/XL long, no options',()=>{Q.push({t:"Sử ký",h:"<p>"+"Một đoạn văn dài để thử khung cao nhất. ".repeat(90)+"</p>"});showModal()},'#modal .dlg'],
 ['modal person card (pcm)',()=>{Q.unshift({t:"Thẻ người",cls:"pcm",h:"<p>Thẻ người thử.</p>"});showModal()},'#modal .dlg'],
 ['identity card (tap her portrait)',()=>{const e=document.getElementById('me-p');if(e)e.click()},'#modal .dlg'],
 ['SCREEN: menu ☰ = title screen',()=>{const b=[...document.querySelectorAll('#game>header.hud button')].find(b=>/☰/.test(b.textContent)||/menu/i.test(b.className+b.id));if(b)b.click()},'#modal .dlg'],
 ['rank table (tap rank chip)',()=>{const e=document.getElementById('me-r');if(e)e.click()},'#modal .dlg, #panel'],
 ['top-bar cell explain (k3Explain)',()=>{try{k3Explain('sac')}catch(e){}},'#modal .dlg'],
 ['"!" info overlay (kpinfo)',()=>{Q.push({t:"Việc khó",h:"<p>Chọn.</p>",opts:[{n:"Một",fx:{}},{n:"Hai",fx:{}}]});showModal();setTimeout(()=>{const b=document.querySelector('#modal .kopt, #modal .opts button');try{kitOptInfo(b)}catch(e){}},400)},'#kpinfo > *'],
 ['picture zoom (kitPicZoom)',()=>{const im=document.querySelector('#game img[src*="img/"]');try{kitPicZoom(im?im.src:'')}catch(e){}},'#kpzoom > *, .kpzoom > *'],
 ['coach (kitCoach)',()=>{try{kitCoach({title:'Lời dặn tân thủ',html:'<p>x</p>',btns:[{k:'next',t:'Tiếp'}],on(){}})}catch(e){}},'.ktut-card'],
 ['coach spotlight on «Sang buổi» (target)',()=>{try{kitCoach({title:'Sang buổi',html:'<p>x</p>',target:'#next',btns:[{k:'next',t:'Tiếp'}],on(){}})}catch(e){window.__e=e.message}},'.ktut-card'],
 ['TOUR: coach spotlight on ☰ (top-bar target)',()=>{try{kitCoach({title:'Trình đơn',html:'<p>x</p>',target:'#menu',btns:[{k:'next',t:'Tiếp'}],on(){}})}catch(e){window.__e=e.message}},'.ktut-card'],
 ['tip (kitTip)',()=>{try{T.tipGap=0}catch(e){}try{kitTip({id:'tbscan',title:'Mưu kế',html:'<p>Việc mưu kế.</p>'})}catch(e){}},'#ktip'],
 ['scene layer (kitScene)',()=>{try{window.__ks=kitScene.open({});window.__ks.box('Cảnh',[Object.assign(document.createElement('p'),{textContent:'Thử cảnh.'})],'c');window.__ks.show()}catch(e){window.__e=e.message}},'.kscn'],
 ['person focus (kitFocus)',()=>{const im=document.querySelector('#tokens .tok.fig img.figimg');if(!im)return;try{kitFocus.open({p:(typeof curPeople==='function'?curPeople()[+im.closest('.tok').dataset.p]:null),fig:im,from:im.getBoundingClientRect(),groups:[{k:'g1',n:'Giao thiệp',can:2,tot:3,acts:[{id:'a0',n:'Hỏi han',ton:'1 khắc',info:'<p>Được: thiện cảm</p>'},{id:'a1',n:'Rỉ tai',ton:'1 khắc',info:'<p>x</p>'}]}],onAct(){},onClose(){}})}catch(e){window.__e=e.message}},'.kfoc, #kfoc, .kfocus'],
 ['mini-game rules (openMG)',()=>{try{openMG('ky',1,()=>{S.mg=null;render()})}catch(e){window.__e=e.message}},'.kgame, #kg82, .kg82'],
 ['gain scene (kitGain)',()=>{try{kitGain({name:'Trâm ngọc',src:'',g:2})}catch(e){window.__e=e.message}},'.kmov:not(.km-out)'],
 ['podium (kitPodium)',()=>{try{const L=[{who:S,score:9},{who:rivals[0],score:7},{who:rivals[1],score:5}];kitPodiumShow(L,{title:'Hội thi',next:'Tiếp',onNext:()=>kitPodiumClose()})}catch(e){window.__e=e.message}},'#kpodov > *'],
 ['notice toast (kitNotice)',()=>{try{kitNotice({line:'Có tin mới trong cung.',id:'tbscan'+Date.now()})}catch(e){}},'#kntbox, .kntb'],
 ['item card (kitItemCard)',()=>{try{const it=(S.inv||[])[0]||(typeof ITEMS!=="undefined"&&Object.keys(ITEMS)[0]);kitItemCard(it&&it.id||it,{})}catch(e){window.__e=e.message}},'#kidfl > *'],
 ['rank board (rkOpen)',()=>{try{rkOpen()}catch(e){window.__e=e.message}},'#krkov > *'],
 ['day title card (kitDayTitleShow)',()=>{try{document.documentElement.classList.remove('kf-still');kitDayTitleShow({n:1,name:'Nhập cung',chap:{n:1,name:'Bước qua cửa son'}})}catch(e){window.__e=e.message}},'#kdaytc > *'],
 ['buổi transition (buoiShift)',()=>{try{document.documentElement.classList.remove('kf-still');window.btrStill=()=>false;window.screenOff=()=>false;buoiShift()}catch(e){window.__e=e.message}},'#buoitr'],
 ['gloom scene (kitGloom)',()=>{try{kitGloom({})}catch(e){window.__e=e.message}},'.kmov:not(.km-out)'],
 ['alarm scene (kitAlarm)',()=>{try{document.documentElement.classList.remove('kf-still');window.kfStill=()=>false;kitAlarm()}catch(e){window.__e=e.message}},'.kmov:not(.km-out), .kmalarm'],
 ['room card (#popw)',()=>{const t=document.querySelector('#tokens .tok');if(t)t.click()},'#popw'],
];
(async()=>{const b=await chromium.launch();
 for(const wh of (SIZES||"755x1000,1180x820").split(",")){const [W,H]=wh.split("x").map(Number);
  const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block',reducedMotion:'reduce'});
  await ctx.addInitScript(()=>{try{localStorage.setItem('ctm-bgpause','1')}catch(e){}setInterval(()=>{document.querySelectorAll(".krskip").forEach(b=>b.click());document.querySelectorAll(".kroul,#kroulw,#kmrew,#kload,#klife").forEach(e=>e.remove())},300)});
  const p=await ctx.newPage();p.setDefaultTimeout(180000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  await p.route(/\.(mp3|ogg|m4a|mp4|webm|wav)(\?|$)/,r=>r.abort());
  await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof kitModal==='function',null,{timeout:180000});await sleep(2500);
  await p.evaluate(()=>{SLOT=3;document.getElementById('title').hidden=true;for(let i=0;i<400;i++){try{store.set(NL_KEY,null)}catch(e){}start();if(!(typeof isSrv==='function'&&isSrv()))break}Q.length=0;document.getElementById('modal').hidden=true;tab='act';render()});
  await sleep(2000);
  const clear=()=>p.evaluate(()=>{Q.length=0;try{for(let i=0;i<6;i++)closeModal()}catch(e){}const m=document.getElementById('modal');if(m)m.hidden=true;try{kmReset()}catch(e){}try{kitCoachOff()}catch(e){}try{kitTipOff()}catch(e){}try{kitScene.close(true)}catch(e){}try{kitFocus.close&&kitFocus.close()}catch(e){}try{kitPodiumClose()}catch(e){}try{const g=document.querySelector('.kgame,#kg82');if(g&&typeof kg82Close==='function')kg82Close()}catch(e){}
   document.querySelectorAll('#kpinfo,#kpzoom,.kpzoom,.kmov,.kmgloom,.kmalarm,.kmink,#kpodov,#krkov,#kidfl,#buoitr,.kgame,#kg82,#klife,#kload,#kboot,#kcover,#dawn,#kdaytc,#kroulw,.kroul').forEach(e=>{if(e.id!=='modal')e.remove()});document.documentElement.classList.remove('kcov');
   const t=document.getElementById('title');if(t)t.hidden=true;try{S.out=0;K3SH.home=true}catch(e){}tab='act';render()});
  await clear();await sleep(1500);await clear();
  if(process.env.KMUT)await p.evaluate(()=>document.documentElement.classList.add('ktb-off'));
  for(const [name,open,sel] of KINDS.filter(k=>!process.env.ONLY||new RegExp(process.env.ONLY,'i').test(k[0]))){await clear();await sleep(500);
   await p.evaluate(`(${open.toString()})()`);await sleep(1400);
   const r=await p.evaluate(sel=>{const pe=document.createElement('style');pe.textContent='html body *,html body *::before,html body *::after{pointer-events:auto!important}'/* paint only: a layer that takes no taps (pointer-events none) still paints over the bar */;document.head.appendChild(pe);const hud=document.querySelector('#game>header.hud');if(!hud||!hud.getClientRects().length)return{nohud:1};const q=hud.getBoundingClientRect();
    const pts=[];for(const a of [.04,.25,.5,.75,.96])for(const c of [.15,.5,.85])pts.push([q.left+q.width*a,q.top+q.height*c]);
    const paints=e=>{const cs=getComputedStyle(e);if(+cs.opacity===0||cs.visibility==='hidden')return false;const a=(cs.backgroundColor.match(/[\d.]+/g)||[]).map(Number);if(a.length===4?a[3]>0.02:a.length===3)return true;if(cs.backgroundImage!=='none'||/^(IMG|CANVAS|VIDEO|svg)$/i.test(e.tagName))return true;if(cs.boxShadow!=='none'||cs.backdropFilter&&cs.backdropFilter!=='none')return true;for(const n of e.childNodes)if(n.nodeType===3&&n.textContent.trim())return true;return false};
    const by={};let cov=0;for(const [x,y] of pts){const st=document.elementsFromPoint(x,y);let hit=null;for(const e of st){if(hud.contains(e))break;if(e===document.body||e===document.documentElement||e.contains(hud))continue;if(paints(e)){hit=e;break}}
     if(hit){cov++;let k=hit;while(k&&k.parentElement&&k.parentElement!==document.body)k=k.parentElement;const n=k?(k.id?'#'+k.id:(k.tagName.toLowerCase()+'.'+String(k.className).split(' ')[0])):'none';by[n]=(by[n]||0)+1}}
    const fr=[...document.querySelectorAll(sel)].filter(e=>e.getClientRects().length&&!e.closest('[hidden]')&&!hud.contains(e)).map(e=>e.getBoundingClientRect()).filter(r=>r.width>8&&r.height>8);
    const top=fr.length?Math.min(...fr.map(r=>r.top)):null,bot=fr.length?Math.max(...fr.map(r=>r.bottom)):null;
    const d=document.querySelector('#modal:not([hidden]) .dlg');pe.remove();const lock=document.documentElement.classList.contains('ktb-lock');
    return{hudB:Math.round(q.bottom),cov,by,open:fr.length,top:top==null?null:Math.round(top),bot:bot==null?null:Math.round(bot),ksz:d&&d.dataset.ksz||'',lock,ktb:getComputedStyle(document.documentElement).getPropertyValue('--ktb'),tut:(()=>{const R=document.getElementById('ktut'),h=R&&R.querySelector('.ktut-hole:not([hidden])');return h?{in:R.classList.contains('ktb-in'),clip:getComputedStyle(h).clipPath}:null})(),err:window.__e||''}},sel);
   await p.evaluate(()=>{window.__e=''});
   let v;if(/^SCREEN/.test(name))v='SCREEN';else if(/^TOUR/.test(name)){v=r.tut&&r.tut.in?'TOUR':'FAIL';if(v==='FAIL')bad++}else if(r.nohud)v='NO HUD';else if(!r.open)v='not open';else{const ok=r.cov===0&&r.top>=r.hudB-1&&r.bot<=H+1&&(!r.tut||(!r.tut.in&&r.tut.clip!=='none'))/* a spotlight below the bar: its dim shadow is clipped at the bar edge */;v=ok?'PASS':'FAIL';if(!ok)bad++}
   ROWS.push([wh,name,v,r.cov,r.top,r.hudB,r.bot,r.ksz,JSON.stringify(r.by||{}),r.err]);
   console.log(wh,v.padEnd(8),name.padEnd(34),`covers ${r.cov}/15 · frame top ${r.top} vs bar bottom ${r.hudB} · frame bottom ${r.bot}/${H}`,r.ksz?('ksz '+r.ksz):'',Object.keys(r.by||{}).length?JSON.stringify(r.by):'',r.lock?'(bar taps paused)':'',process.env.DBG?('ktb='+r.ktb):'',r.tut?('spot '+(r.tut.in?'in bar':'below bar, dim clipped='+(r.tut.clip!=='none'))):'',r.err||'');
   if(SH)await p.screenshot({path:`${SH}/${wh}-${name.replace(/[^a-z0-9]+/gi,'-').slice(0,40)}.png`})}
  if(errs.length){console.log(wh,'PAGE ERRORS',errs.slice(0,3))}
  await ctx.close()}
 await b.close();const n=ROWS.filter(r=>r[2]==='PASS').length,f=ROWS.filter(r=>r[2]==='FAIL').length,sc=ROWS.filter(r=>/SCREEN|TOUR/.test(r[2])).length,o=ROWS.length-n-f-sc;
 console.log(`KIT-TOPBAR ${bad?'FAIL':'PASS'} · ${n} pass · ${f} fail · ${sc} by design (title SCREEN / TOUR step lighting a top-bar part: the bar is dimmed around the lit part) · ${o} not opened`);process.exit(bad?1:0)})();
