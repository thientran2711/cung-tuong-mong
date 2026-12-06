/* dev/test/lib/ksg-anchor.js — KIT SIZE GUARD r3 ANCHOR driver (B kit keeper; RV-19 REVIEW 6 point 3 «floor 0 = unguarded»).
   kit-conform opens whatever the life lets it build: on LIVE one run reached no kitStage figure, another no Fold size frame — so their coverage floor
   was 0 and a branch that stopped reaching them still passed. This driver opens a FIXED list of frames on every device, the same way kit-conform
   opens a PEND card (PEND[id] + pushDil + showModal, lib/pend-open.js — the player's path), and asks the guard's preload to measure each one
   (an evaluate whose source names KIT_BLOCK = the measure hook, case name «ANCHOR:<id>» from the «..» line).
   A frame that cannot be built in this life is tried in up to KSG_ANCHOR_LIVES fresh lives (default 4); still not shown = DRIVER ERROR for the guard
   (a rerun), never a size verdict. Shown with 0 figures measured = a real coverage FAIL (the figure is gone).
   usage (by the guard only): node -r lib/ksg-preload.js lib/ksg-anchor.js <url> <out.json> <WxH>
   output: <out.json> {dev, anchors:{id:{kind, shown, lives}}} + the line «ANCHOR <WxH> <json>» */
const {chromium}=require('./dlgs-off').pw('off');const fs=require('fs');const PO=require('./pend-open');
const [,,URL,OUT,SZ]=process.argv;
/* the anchors: id → the frame kind it must give at least one measured figure of (the guard's kindOf names) */
const ANCH=[['evpick','ring (kitRing)']];/* r12 fix round 6 (OD:2976): the four size-frame anchors (night1 / shop / vnight / tsgiftpick) carry a scene picture → no figure by owner rule, nothing to measure; size frame floor = 0 in kit-size-baseline.json *//* r12 fix round 3 (OD:2976): the three kitStage anchors (thbirthday / cmTt / cmTd) are scene-picture stages → NO figure by owner rule, nothing to measure; kitStage floor = 0 in kit-size-baseline.json */
const OPEN=id=>{const v=(typeof liveRivals==='function'?liveRivals(true):[])[0];const iix=S.inv?S.inv.findIndex(e=>e&&e.k==='tramngoc'):-1;
 for(const pp of [{v:v&&v.id,ix:iix},{ix:iix},{v:v&&v.id},{}]){let d=null;try{d=PEND[id](Object.assign({},pp))}catch(e){d=null}if(!d||!(d.o||d.t))continue;
  try{Q.length=0;pushDil(mkP(id,pp),id);showModal();if(Q.length)return true}catch(e){}}return false};
(async()=>{const [W,H]=SZ.split('x').map(Number);const b=await chromium.launch();const R={dev:SZ,anchors:{}};
 const ctx=await b.newContext({viewport:{width:W,height:H},hasTouch:true,isMobile:W<1100,serviceWorkers:'block',reducedMotion:'reduce'});
 const p=await ctx.newPage();p.setDefaultTimeout(60000);if(process.env.KSG_ANCHOR_DBG)await ctx.addInitScript(()=>{window.__ksgDbg=1});
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.addStyleTag({content:'#kroul,#kroulw,.kroul,.kcf{display:none!important}'});
 await p.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function'&&window.__ctmBuilt===1,null,{timeout:180000});
 const life=async()=>{await p.evaluate(()=>{const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;
   for(let i=0;i<60;i++){try{nlNew()}catch(e){}start();if(!isSrv())break}});
  for(let i=0;i<15;i++){await p.waitForFunction(()=>typeof S!=='undefined'&&!!S&&!!S.name,null,{timeout:30000});const srv=await p.evaluate(()=>{const s=isSrv();if(s){try{nlNew()}catch(e){}start()}return s});if(!srv)break}
  await PO.clearOpen(p,30000);await p.evaluate(()=>{Q.length=0;document.getElementById('modal').hidden=true;render()})};
 const LIVES=+(process.env.KSG_ANCHOR_LIVES||4);let todo=ANCH.slice();
 for(let L=1;L<=LIVES&&todo.length;L++){try{await life()}catch(e){console.log('anchor life',L,'error',String(e.message||e).slice(0,120));continue}
  const left=[];
  for(const [id,kind] of todo){let r='none';
   /* r3: a frame shown with 0 figures measured is closed and opened again (≤ 3 opens) before it counts as «0 figures» */
   for(let op=0;op<3;op++){if(op){try{await p.evaluate(()=>{Q.length=0;document.getElementById('modal').hidden=true})}catch(e){}await p.waitForTimeout(400)}
   try{r=await PO.openShown(p,OPEN,id)}catch(e){r='error:'+String(e.message||e).slice(0,80)}
   if(r==='shown'){/* the frame is up; its figures are written by the kit a moment later (kitFigLate / the stage figures / the ring): wait for one to stand, ≤ 10 s, then measure */
    try{await p.waitForFunction(()=>{const vis=e=>{let n=e;while(n&&n.nodeType===1){const s=getComputedStyle(n);if(s.display==='none'||s.visibility==='hidden'||+s.opacity<0.99)return false;n=n.parentElement}return true};
     return [...document.querySelectorAll('#modal img,#kidfl img,#kring img,.kring img')].some(im=>/(^|\/)(fig-|unknown-fig)/.test((im.getAttribute('src')||'').split('?')[0].split('/').pop()||'')&&im.complete&&im.naturalWidth>0&&im.getBoundingClientRect().height>=40&&vis(im))},null,{timeout:10000,polling:100})}catch(e){}
    /* fully faded in (the kit fades a frame / its figure in with an opacity animation; the measure skips a figure under opacity 0) and settled */
    try{await p.waitForTimeout(300)}catch(e){}
    /* measured rows of this anchor in the guard's jsonl (KSG_OUT): a read that caught the frame mid re-lay (0 rows) is read again, ≤ 3 reads, 700 ms apart */
    const got=()=>{try{return fs.readFileSync(process.env.KSG_OUT,'utf8').split('\n').filter(l=>l.includes('"ANCHOR:'+id+'"')&&l.includes('"body":')&&!l.includes('"body":null')).length}catch(e){return 0}};
    for(let t=0;t<3;t++){console.log('..','ANCHOR:'+id);try{await p.evaluate(()=>{/* KIT_BLOCK: the guard's measure hook reads this frame */return 1})}catch(e){}if(!process.env.KSG_OUT||got()>0)break;await p.waitForTimeout(700)}
    if(!process.env.KSG_OUT||got()>0)break}else break}
   if(r==='shown'){if(process.env.KSG_ANCHOR_DBG)console.log('DBG',id,await p.evaluate(()=>JSON.stringify({occ:window.__ksgOcc||[],imgs:[...document.querySelectorAll('#modal img')].filter(i=>/fig-/.test(i.getAttribute('src')||'')).map(i=>{let o=1,n=i;while(n&&n.nodeType===1){o*=+getComputedStyle(n).opacity;n=n.parentElement}return (i.getAttribute('src')||'').split('/').pop().slice(0,30)+' h'+Math.round(i.getBoundingClientRect().height)+' op'+o.toFixed(2)}),hid:document.getElementById('modal').hidden})).catch(e=>'x'));R.anchors[id]={kind,shown:1,lives:L}}
   else{left.push([id,kind]);R.anchors[id]={kind,shown:0,lives:L,last:r.slice(0,120)}}
   try{await p.evaluate(()=>{Q.length=0;document.getElementById('modal').hidden=true})}catch(e){}}
  todo=left}
 /* owner WHEEL CAP (OD L2835 / L2840): a build that carries kitWheelMax opens a ring card with more people than its cap as a LIST — the guard waives its ring floor there */
 try{R.wheel=await p.evaluate(()=>typeof kitWheelMax==='function'?kitWheelMax():null)}catch(e){R.wheel=null}
 fs.writeFileSync(OUT,JSON.stringify(R,null,1));console.log('ANCHOR',SZ,JSON.stringify(R.anchors));await b.close();process.exit(0)})()
 .catch(e=>{console.log('ANCHOR DRIVER ERROR',String(e.message||e).slice(0,200));process.exit(3)});
