/* result-panel-fit.js (review/result-panel-fit, owner 29/11 ~19:20Z iPad landscape: the night result card cut off by the right screen edge, title «Đ…»).
   LAW 11 family = every scene + panel result screen and kit frame sized by the `dvh` unit: the night card (jne kitNightEnd: picture + words column),
   a kit result dialog with many rows (kitPanel kind result → jksize / j79 frame heights), a kmStage picture screen (j93), the result toast (#rtoast).
   Each on iPad 1180x820 + iPad Pro 1366x1024 + Fold 755x1000 (HOST mode), in a MODERN browser and an OLD one (NODVH: the game is told `dvh` is not
   supported — window.__ctmNoDvh — and every `dvh` left in a style afterwards is broken, as an old Safari drops it).
   PASS per case: nothing of the screen leaves the viewport, the words column is ≥ 260 px wide (landscape), no title / text cut with «…».
   usage: node dev/test/result-panel-fit.js [builtRoot] [shotDir]   exit 1 on FAIL. */
const {chromium}=require('playwright');const path=require('path');const D=require('./lib/device');
const ROOT=path.resolve(process.argv[2]||path.join(__dirname,'../..'));const SHOT=process.argv[3]||'';
const DEVS=(process.env.DEVS||'ipadAir,ipadPro,fold').split(',');const MODES=(process.env.MODES||'modern,nodvh').split(',');
(async()=>{const srv=await D.serveRoot(ROOT);const b=await chromium.launch(process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY,bypass:'localhost,127.0.0.1'}}:{});let fails=0,n=0;const rows=[];
for(const mode of MODES)for(const dev of DEVS){const ctx=await D.newDeviceContext(b,dev,{deviceScaleFactor:1});
 if(mode==='nodvh')await ctx.addInitScript(()=>{window.__ctmNoDvh=1});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,140)));
 const g=await D.openHost(p,srv.url);await g.waitForFunction(()=>typeof start==='function',null,{timeout:240000});await p.waitForTimeout(1500);
 if(mode==='nodvh')await g.evaluate(()=>{window.__ctmNoDvh=1;const brk=()=>document.querySelectorAll('style').forEach(st=>{if(/\ddvh|\)dvh/.test(st.textContent))st.textContent=st.textContent.replace(/(\d|\))dvh\b/g,'$1qqq')});brk();new MutationObserver(brk).observe(document.head,{childList:true})});
 await g.evaluate(async()=>{quiet=true;window.__forceOrigin='tt';document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;await new Promise(r=>{let n=0;const t=()=>{if((typeof S!=='undefined'&&S&&S.origin&&S.st)||++n>150)r();else setTimeout(t,100)};t()});Q.length=0;try{kmReset()}catch(e){}document.getElementById('modal').hidden=true;['kload','kboot','klife','kdaytc'].forEach(i=>{const k=document.getElementById(i);if(k)k.remove()})});
 await p.waitForTimeout(2000);
 for(const cs of ['night','result','stage']){
  await g.evaluate(cs=>{try{kmReset()}catch(e){}document.querySelectorAll('.kmov').forEach(e=>e.remove());Q.length=0;document.getElementById('modal').hidden=true;
   const long='Ngài nghe lời ta, từ nay lạnh nhạt với Lệ tần ở Trữ Tú cung, không còn triệu nàng thị tẩm nữa';
   if(cs==='night'){const kv=(liveRivals(true)||[]).slice(0,3);const a0=kaAimVerdict;kaAimVerdict=function(){const r=a0.apply(this,arguments)||{};return Object.assign({},r,{n:'Gièm pha',ok:true,sen:long,AIM:null})};
    const k0=kaResultRows;kaResultRows=function(){const R=k0.apply(this,arguments);const K=R[2]||[];K.tgt=['Lệ tần Tô Uyển Thanh: Sủng −8 · thiện cảm với ta −20'];kv.forEach(v=>K.push({v,k:'ghen',d:12}));R[2]=K;return R};
    const before=rsnap();S.sung+=6;S.danh+=2;const ks=Object.keys(IT).filter(k=>IT[k]&&!IT[k].keep&&IT[k].pr>0).slice(0,3);const items=ks.map(k=>{const e={k,q:1};S.inv.push(e);return e});
    kitNightEnd({tier:'warm',m0:1,m1:0,before,items,line:'Ngài lưu lại đến canh tư, trước khi đi còn dặn người mang thêm lễ vật sang cung.'});setTimeout(()=>{kaAimVerdict=a0;kaResultRows=k0},50)}
   if(cs==='result'){kitPanel({kind:'result',title:'Kết quả đêm qua',sections:[{h:'',rows:Array.from({length:9},(_,i)=>['Dòng '+(i+1),long,'t'])}],btn:'Đã rõ'},true);showModal()}
   if(cs==='stage'){if(typeof kmStage==='function')kmStage('ktest-st',`<div class="kne"><div class="kne-pic"><img class="kne-img ld" src="img/kit/ne-night-warm.webp"></div><div class="kne-side"><div class="kne-cap"><b>Đêm mặn nồng</b></div><div class="kmlist">${kitRows([['Kết cục',long,'t']])}</div></div></div>`,{manual:true,dur:60000})}
  },cs);
  await p.waitForTimeout(5000);
  const m=await g.evaluate(cs=>{const W=innerWidth,H=innerHeight;const root=cs==='result'?document.querySelector('#modal:not([hidden]) .dlg'):document.querySelector('.kmov');if(!root)return {none:1};
   const vis=e=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1&&getComputedStyle(e).visibility!=='hidden'};
   const out=[...root.querySelectorAll('*')].concat([root]).filter(e=>vis(e)&&!e.closest('.kne-sp,.kne-lb')).filter(e=>{const r=e.getBoundingClientRect();return r.right>W+1||r.left<-1||r.bottom>H+1||r.top<-1});
   const side=root.querySelector('.kne-side');const sw=side?Math.round(side.getBoundingClientRect().width):null;
   const cut=[...root.querySelectorAll('b,.kpt,.kat,h2,h3,.krv,.kne-cap b')].filter(e=>vis(e)&&e.scrollWidth>e.clientWidth+1&&/ellipsis/.test(getComputedStyle(e).textOverflow)).length;
   return {W,H,out:out.length,outEx:out.slice(0,2).map(e=>e.className.toString().slice(0,24)),sw,cut,dvhLeft:[...document.querySelectorAll('style')].filter(s=>/\ddvh/.test(s.textContent)).length,fixed:window.KIT_DVH&&KIT_DVH.fixed}},cs);
  const land=dev!=='fold';const bad=m.none?'not shown':[m.out?'off-screen':'',land&&m.sw!=null&&m.sw<260?'words column squeezed':'',m.cut?'cut «…»':''].filter(Boolean).join(',');
  n++;if(bad)fails++;rows.push([mode,dev,cs,bad||'ok']);console.log(`${bad?'FAIL':'ok  '} ${mode} ${dev} ${cs} ${bad} ${JSON.stringify(m)}`);
  if(SHOT)await p.screenshot({path:`${SHOT}/${mode}-${dev}-${cs}.png`})}
 if(errs.length)console.log('pageerrors',mode,dev,errs.slice(0,4));await ctx.close()}
await b.close();srv.close();console.log(`\n${n} cases, ${fails} FAIL`);process.exit(fails?1:0)})();
