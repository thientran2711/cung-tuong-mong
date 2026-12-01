/* NOTICE-FIX-W screenshots (HOST mode, built root index.html): the death notice panel, the Emperor's card 1 + 2, the Thái y illness card — Fold + iPad.
   usage: node dev/test/notice-fix-w-shots.js <site url> <out dir> */
const {chromium}=require('playwright');const D=require('./lib/device');const path=require('path'),fs=require('fs');
const URL0=process.argv[2]||'http://127.0.0.1:8931/',OUT=process.argv[3]||'/tmp/nfw-shots';fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch({proxy:process.env.HTTPS_PROXY?{server:process.env.HTTPS_PROXY,bypass:'localhost,127.0.0.1'}:undefined});let errs=0;
for(const dv of ['fold','ipadAir']){const ctx=await D.newDeviceContext(b,dv);const p=await ctx.newPage();p.on('console',m=>{if(/EMP3/.test(m.text()))console.log(m.text().slice(0,400))});p.on('pageerror',e=>{errs++;console.log('ERR',dv,String(e).slice(0,200))});
 const g=await D.openHost(p,URL0);await g.waitForFunction(()=>typeof start==='function'&&window.__ctmBuilt,null,{timeout:120000});
 await g.evaluate(()=>{window.__bot=1;try{localStorage.clear()}catch(e){}SLOT=4;document.getElementById('title').hidden=true;window.__forceOrigin='dtq';for(let i=0;i<30;i++){if(i)try{store.set(NL_KEY,null)}catch(e){}start();if(!(window.isSrv&&isSrv()))break}
  ['kroul','dawn','kload','klife'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});Q.length=0;window.__bot=0;(()=>{try{render()}catch(e){}})()});
 await p.waitForTimeout(6000);
 const clean=()=>g.evaluate(()=>{/* E2-FINISH: a slow box can still show the life-asset cover #klife («Sửa soạn nhập cung») over the frame under test: remove it like #kload */['kroul','dawn','kload','klife'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});document.querySelectorAll('body *').forEach(e=>{if(!e.isConnected)return;const cs=getComputedStyle(e);if(cs.position==='fixed'&&/Luân hồi xoay vần/.test(e.innerText||'')&&!e.querySelector('#modal,#next,#mt')&&e.id!=='modal')e.remove()})});
 const shot=async n=>{await p.waitForTimeout(900);await clean();await p.waitForTimeout(300);await p.screenshot({path:path.join(OUT,`${dv}-${n}.png`)})};
 /* the Emperor */
 await g.evaluate(()=>{S.mort=S.mort||{};S.mort.empWhy='Thích khách lẻn vào tẩm điện hành thích';empDieSeq('');showModal();(()=>{try{render()}catch(e){}})()});await shot('emp1');
 await g.evaluate(()=>{chooseM(0);showModal();(()=>{try{render()}catch(e){}})()});await shot('emp2');
 await g.evaluate(()=>{try{chooseM(0)}catch(e){console.log('EMP3',e.stack.split('\n').slice(0,4).join(' | '))}});await p.waitForTimeout(800);await shot('emp3');
 await g.evaluate(()=>{window.__bot=1;for(let i=0;i<30;i++){try{store.set(NL_KEY,null)}catch(e){}start();if(!(window.isSrv&&isSrv()))break}Q.length=0;window.__bot=0;(()=>{try{render()}catch(e){}})()});await p.waitForTimeout(2500);await clean();
 /* the illness: sign, then the Thái y card */
 await g.evaluate(()=>{S.ill=null;log(catchIll(S,'matngu'));Q.length=0;(()=>{try{render()}catch(e){}})()});await p.waitForTimeout(1500);await g.evaluate(()=>{if(!Q.length)illOpen()});await shot('ill-thaiy');
 await g.evaluate(()=>{for(let i=0;i<9&&Q.length;i++)try{closeModal()}catch(e){Q.shift()}S.ill=null;(()=>{try{render()}catch(e){}})()});
 /* a consort's death: the notice panel */
 await g.evaluate(()=>{const v=rivals.find(x=>x&&x.alive&&!x.out&&x!==S);S.dthNi=1;v.alive=false;dieMk(v,'ill');dthStamp(v,'lâm trọng bệnh qua đời','');dthNoteSweep();try{(()=>{try{render()}catch(e){}})()}catch(e){console.log('render',e.message)}try{kitNoticeOpen()}catch(e){console.log('open',e.message)}});await shot('death-notice');
 await g.evaluate(()=>{for(let i=0;i<9&&Q.length;i++)try{closeModal()}catch(e){Q.shift()}try{document.querySelectorAll('.kpanel,.kitpanel').forEach(e=>e.remove())}catch(e){}(()=>{try{render()}catch(e){}})()});
 await ctx.close()}
await b.close();console.log('shots done, page errors',errs)})();
