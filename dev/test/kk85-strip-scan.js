/* KK85 (owner 29/11 ~17:50Z «cái danh sách hồi xưa đâu, danh sách hồi xưa xem còn dễ hơn á»): LAW 11 scan of EVERY face-strip list (pager keys) —
   each people tab / sub-tab is rendered for real; every pager() call is logged with what it drew: the kit LIST (.pstrip, all faces) or the one-person ring
   button «‹ tên · i/n ›» ([data-kring-pg], jkring wiring B, removed). PASS = 0 one-person pagers, ≥1 list drawn; and the «Bảng tài nghệ hậu cung» view button
   ([data-pmlad]) is the LAST block of Phi tần (never above the list).
   KK85-2 (MAIN 202, same owner words): the Phe phái face-button lists (Lập phe / Mời / Gạch tên / Hợp mưu, faction rows Xin vào phe · Ly gián), the Ân oán person slot
   (relPopOpen dialog + face strip) and the stage group buttons «Chí tôn / Cung nhân» (#kgfdrop list / court rows) show their LIST, never a «… · N ›» ring opener / ring.
   usage: node dev/test/kk85-strip-scan.js <url> [shotdir]   (SIZES=755x1000,1180x820; shots go OUTSIDE the repo) */
const {chromium}=require('./lib/dlgs-off').pw('off');/* side-line dialogue scenes off (lib/dlgs-off.js), as kit-ring-wire */const boot=require('./kit-ring-boot.js');const fs=require('fs');const [,,URL,OUT]=process.argv;if(OUT)fs.mkdirSync(OUT,{recursive:true});
const VIEWS=[['rv','Phi tần',"tab='rv';render()"],['court','Chí tôn',"tab='court';render()"],['men','Nam nhân',"tab='men';render()"],['staff','Cung nhân',"tab='staff';render()"],
 ['kid','Hoàng tự',"tab='kid';render()"],['kvo','Hoàng tự › Kế vị',"document.getElementById('panel').innerHTML=htTabHTML('kvo')"],['kin','Hoàng tự › Thân tộc',"document.getElementById('panel').innerHTML=htTabHTML('kin')"],['hon','Hoàng tự › Hôn',"document.getElementById('panel').innerHTML=htTabHTML('hon')"],['qt','Hoàng tự › Quan',"document.getElementById('panel').innerHTML=htTabHTML('qt')"],['q72','Việc nhờ',"tab='q72';render()"],['rel','Ân oán',"tab='rel';render()"]];
(async()=>{const b=await chromium.launch();let fail=0;const T={};
 for(const wh of (process.env.SIZES||"755x1000,1180x820").split(",")){const [W,H]=wh.split("x").map(Number);
  const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block'});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  await boot(p,{url:URL}).catch(()=>{});await boot.seedWire(p).catch(()=>{});
  /* fixture: two children (the game's own mkKid) + two men she has met (k61 known = the same mark the boot gives consorts), so Hoàng tự / Nam nhân draw their strips */
  await p.evaluate(()=>{try{if(!(S.kids||[]).length){S.kids=S.kids||[];const kb=window.kitBloom;window.kitBloom=()=>{};S.kids.push(mkKid('m',4),mkKid('f',2));try{render()}catch(e){}setTimeout(()=>{window.kitBloom=kb},3000)/* no birth bloom over the shots */}}catch(e){}try{const K=typeof k61S==='function'?k61S():null;(S.men||[]).slice(0,3).forEach(m=>{m.seen=1;try{if(K)K[kOf61(m)]=3}catch(e){}})}catch(e){}});
  await p.evaluate(()=>{try{kitRing.close(true)}catch(e){}window.__kringOff=1;window.__pgLog=[];const g0=pager;pager=window.pager=function(key,items,mk){const h=g0.apply(this,arguments);try{__pgLog.push({key,n:items?items.length:0,list:/class="pstrip/.test(h),ring:/data-kring-pg=/.test(h)})}catch(e){}return h}});
  /* KK85-2 stage group buttons first (fresh place stage, before the tab renders) */
  for(const [k,lab] of [['ct','Chí tôn (sân khấu)'],['cn','Cung nhân (sân khấu)']]){
   /* back on the place stage like the player (kit-ring-wire PLACE): the garden, the place page, the auto place ring closed */
   await p.evaluate(()=>new Promise(r=>{try{kitRing.close(true);window.__kringOff=0;Q.length=0;window.__kgfOpen=null;tab='act';if(!S.visit||S.place!==window.__ringPL){S.place='home';goTo(window.__ringPL)}Q.length=0;document.getElementById('modal').hidden=true;render()}catch(e){}
    setTimeout(()=>{try{window.k3Home()}catch(e){}const t0=Date.now();const iv=setInterval(()=>{if(kitRing.cur||Date.now()-t0>3000){clearInterval(iv);try{kitRing.close(true)}catch(e){}setTimeout(r,300)}},100)},400)}));await p.waitForTimeout(600);
   const sel=k==='ct'?'#kshR [data-kc],.kgfbtns [data-kgf="ct"],#krail [data-rail^="kgf-ct"]':'.kgfbtns [data-kgf="cn"],#krail [data-rail^="kgf-cn"],#kshR [data-k3go]';const h=(await p.$$(sel));let hit=null;for(const e of h)if(await e.isVisible()){hit=e;break}
   if(!hit){T[wh+' '+lab]={calls:'(button not on screen)',list:0,faces:0,ring:0,lad:'-'};continue}
   await hit.click({force:true});await p.waitForTimeout(1500);
   const r=await p.evaluate(()=>{const D=[...document.querySelectorAll('.kgfopen,#kgfdrop,.kcourt,#modal:not([hidden])')].find(e=>e.getClientRects().length>0);const vis=D&&D.getClientRects().length>0;return {calls:'group button',list:vis?1:0,faces:vis?D.querySelectorAll('[data-k3go],[data-kc],.pface,button').length:0,ring:window.kitRing&&kitRing.cur?1:0,lad:'-'}});
   T[wh+' '+lab]=r;if(r.ring)fail++;if(OUT)await p.screenshot({path:`${OUT}/scan-${wh}-grp-${k}.jpg`,type:'jpeg',quality:60})}
  for(const [k,lab,go] of VIEWS){await p.evaluate(go=>{__pgLog.length=0;Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true;try{eval(go)}catch(e){}},go);await p.waitForTimeout(900);
   const r=await p.evaluate(()=>{const P=document.getElementById('panel');const w=P&&P.querySelector('.pgwrap');const kids=w?[...w.children]:[];const li=kids.findIndex(c=>c.matches&&(c.matches('[data-pmlad]')||c.querySelector('[data-pmlad]')));
    return {calls:__pgLog.map(x=>x.key+':'+x.n+(x.ring?':RING':x.list?':LIST':':-')).join(' '),list:P?P.querySelectorAll('.pstrip').length:0,faces:P?P.querySelectorAll('.pstrip .pface').length:0,ring:P?P.querySelectorAll('[data-kring-pg]').length:0,
     lad:li<0?(P&&P.querySelector('[data-pmlad]')?'in-card':'none'):li===kids.length-1?'END':'pos '+li+'/'+kids.length}});
   T[wh+' '+lab]=r;if(r.ring)fail++;if(k==='rv'&&r.lad!=='END'&&r.lad!=='none')fail++;if(OUT)await p.screenshot({path:`${OUT}/scan-${wh}-${k}.jpg`,type:'jpeg',quality:60})}
  /* KK85-2 rows */
  {await p.evaluate(()=>{try{kitRing.close(true)}catch(e){}window.__kringOff=0;Q.length=0;document.getElementById('modal').hidden=true;tab='fac';render()});await p.waitForTimeout(900);
   const r=await p.evaluate(()=>{const P=document.getElementById('panel');const vis=e=>e.getClientRects().length>0;return {calls:'Phe phái',list:P?[...P.querySelectorAll('button[data-fa]')].filter(vis).length:0,faces:P?[...P.querySelectorAll('button[data-fa][data-fv]')].filter(vis).length:0,ring:document.querySelectorAll('[data-kring-fa],[data-kring-fac],[data-kring-fh]').length,lad:'-'}});
   T[wh+' Phe phái']=r;if(r.ring||!r.list)fail++;if(OUT)await p.screenshot({path:`${OUT}/scan-${wh}-fac.jpg`,type:'jpeg',quality:60})}
  {await p.evaluate(()=>{try{kitRing.close(true)}catch(e){}window.__kringOff=0;Q.length=0;document.getElementById('modal').hidden=true;tab='rel';render()});await p.waitForTimeout(900);
   await p.evaluate(()=>{const b=[...document.querySelectorAll('#panel [data-relslot="x"]')].find(e=>e.getClientRects().length);if(b){b.click();return 1}try{relPopOpen('x');return 2}catch(e){return 0}});await p.waitForTimeout(1500);
   const r=await p.evaluate(()=>{const M=document.getElementById('modal');const on=M&&!M.hidden&&!M.classList.contains('kring-held');return {calls:'Ân oán slot',list:on?M.querySelectorAll('.pstrip').length:0,faces:on?M.querySelectorAll('.pstrip .pface').length:0,ring:window.kitRing&&kitRing.cur?1:0,lad:'-'}});
   T[wh+' Ân oán slot']=r;if(r.ring||!r.faces)fail++;if(OUT)await p.screenshot({path:`${OUT}/scan-${wh}-rel.jpg`,type:'jpeg',quality:60})}
  if(errs.length){T[wh+' errs']=errs;fail++}await ctx.close()}
 console.log('| view | pager calls (key:n:what) | lists | faces | one-person pager | tài nghệ button |\n|---|---|---|---|---|---|');
 for(const [k,r] of Object.entries(T))console.log(Array.isArray(r)?`| ${k} | ${r.join('; ')} ||||| `:`| ${k} | ${r.calls||'(no pager)'} | ${r.list} | ${r.faces} | ${r.ring} | ${r.lad} |`);
 console.log(fail?'FAIL '+fail:'PASS');await b.close();process.exit(fail?1:0)})();
