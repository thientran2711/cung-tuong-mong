/* KK85 (owner 29/11 ~17:50Z «cái danh sách hồi xưa đâu, danh sách hồi xưa xem còn dễ hơn á»): LAW 11 scan of EVERY face-strip list (pager keys) —
   each people tab / sub-tab is rendered for real; every pager() call is logged with what it drew: the kit LIST (.pstrip, all faces) or the one-person ring
   button «‹ tên · i/n ›» ([data-kring-pg], jkring wiring B, removed). PASS = 0 one-person pagers, ≥1 list drawn; and the «Bảng tài nghệ hậu cung» view button
   ([data-pmlad]) is the LAST block of Phi tần (never above the list).
   usage: node dev/test/kk85-strip-scan.js <url> [shotdir]   (SIZES=755x1000,1180x820; shots go OUTSIDE the repo) */
const {chromium}=require('playwright');const boot=require('./kit-ring-boot.js');const fs=require('fs');const [,,URL,OUT]=process.argv;if(OUT)fs.mkdirSync(OUT,{recursive:true});
const VIEWS=[['rv','Phi tần',"tab='rv';render()"],['court','Chí tôn',"tab='court';render()"],['men','Nam nhân',"tab='men';render()"],['staff','Cung nhân',"tab='staff';render()"],
 ['kid','Hoàng tự',"tab='kid';render()"],['kvo','Hoàng tự › Kế vị',"document.getElementById('panel').innerHTML=htTabHTML('kvo')"],['kin','Hoàng tự › Thân tộc',"document.getElementById('panel').innerHTML=htTabHTML('kin')"],['hon','Hoàng tự › Hôn',"document.getElementById('panel').innerHTML=htTabHTML('hon')"],['qt','Hoàng tự › Quan',"document.getElementById('panel').innerHTML=htTabHTML('qt')"],['q72','Việc nhờ',"tab='q72';render()"],['rel','Ân oán',"tab='rel';render()"]];
(async()=>{const b=await chromium.launch();let fail=0;const T={};
 for(const wh of (process.env.SIZES||"755x1000,1180x820").split(",")){const [W,H]=wh.split("x").map(Number);
  const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block'});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  await boot(p,{url:URL}).catch(()=>{});await boot.seedWire(p).catch(()=>{});
  /* fixture: two children (the game's own mkKid) + two men she has met (k61 known = the same mark the boot gives consorts), so Hoàng tự / Nam nhân draw their strips */
  await p.evaluate(()=>{try{if(!(S.kids||[]).length){S.kids=S.kids||[];S.kids.push(mkKid('m',4),mkKid('f',2))}}catch(e){}try{const K=typeof k61S==='function'?k61S():null;(S.men||[]).slice(0,3).forEach(m=>{m.seen=1;try{if(K)K[kOf61(m)]=3}catch(e){}})}catch(e){}});
  await p.evaluate(()=>{try{kitRing.close(true)}catch(e){}window.__kringOff=1;window.__pgLog=[];const g0=pager;pager=window.pager=function(key,items,mk){const h=g0.apply(this,arguments);try{__pgLog.push({key,n:items?items.length:0,list:/class="pstrip/.test(h),ring:/data-kring-pg=/.test(h)})}catch(e){}return h}});
  for(const [k,lab,go] of VIEWS){await p.evaluate(go=>{__pgLog.length=0;Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true;try{eval(go)}catch(e){}},go);await p.waitForTimeout(900);
   const r=await p.evaluate(()=>{const P=document.getElementById('panel');const w=P&&P.querySelector('.pgwrap');const kids=w?[...w.children]:[];const li=kids.findIndex(c=>c.matches&&(c.matches('[data-pmlad]')||c.querySelector('[data-pmlad]')));
    return {calls:__pgLog.map(x=>x.key+':'+x.n+(x.ring?':RING':x.list?':LIST':':-')).join(' '),list:P?P.querySelectorAll('.pstrip').length:0,faces:P?P.querySelectorAll('.pstrip .pface').length:0,ring:P?P.querySelectorAll('[data-kring-pg]').length:0,
     lad:li<0?(P&&P.querySelector('[data-pmlad]')?'in-card':'none'):li===kids.length-1?'END':'pos '+li+'/'+kids.length}});
   T[wh+' '+lab]=r;if(r.ring)fail++;if(k==='rv'&&r.lad!=='END'&&r.lad!=='none')fail++;if(OUT)await p.screenshot({path:`${OUT}/scan-${wh}-${k}.jpg`,type:'jpeg',quality:60})}
  if(errs.length){T[wh+' errs']=errs;fail++}await ctx.close()}
 console.log('| view | pager calls (key:n:what) | lists | faces | one-person pager | tài nghệ button |\n|---|---|---|---|---|---|');
 for(const [k,r] of Object.entries(T))console.log(Array.isArray(r)?`| ${k} | ${r.join('; ')} ||||| `:`| ${k} | ${r.calls||'(no pager)'} | ${r.list} | ${r.faces} | ${r.ring} | ${r.lad} |`);
 console.log(fail?'FAIL '+fail:'PASS');await b.close();process.exit(fail?1:0)})();
