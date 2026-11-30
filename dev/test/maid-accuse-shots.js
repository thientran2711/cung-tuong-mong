/* B-MAID-ACCUSE shots: the two cards an NPC maid's accusation brings to HER as the Hoàng hậu — «Cung nữ tố chủ» (jmaidacc PEND.maidAccMe, T1) and
   «Trình chứng cứ» with a maid asker (jrcv PEND.rcvJudge, «s<sid>» key) — Fold 755x1000 + iPad 1180x820, HOST mode, the BUILT root index.html (copy of d-row8-shots' boot).
   usage: bash dev/site/build_site.sh && node dev/test/maid-accuse-shots.js <outdir> [--no-net]   Look at every picture. Exit 1 on a page error, overflow or a missing card. */
const {chromium}=require('playwright');const D=require('./lib/device');const fs=require('fs');
const A=process.argv.slice(2);const OUT=A.find(a=>!a.startsWith('--'))||'shots';fs.mkdirSync(OUT,{recursive:true});const NET=!A.includes('--no-net');let bad=0;
(async()=>{const srv=await D.serveRoot(process.env.CTM_ROOT||undefined);const b=await chromium.launch();
 for(const dev of ['fold','ipadAir']){const dd=D.DEVICES[dev];const tag=dd.w+'x'+dd.h;
  const ctx=await D.newDeviceContext(b,dev,{deviceScaleFactor:2,reducedMotion:'reduce'});await ctx.addInitScript(()=>{window.COOP_URL='http://127.0.0.1:9/'});
  if(!NET)await ctx.route(u=>!/^http:\/\/127\.0\.0\.1[:/]/.test(u.href)&&/^https?:/.test(u.href),r=>r.abort());
  const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
  const g=await D.openHost(pg,srv.url);await g.waitForFunction(()=>typeof start==='function'&&document.getElementById('title'),null,{timeout:120000});
  await g.waitForFunction(()=>!document.getElementById('kload'),null,{timeout:NET?60000:5000}).catch(()=>{});await g.evaluate(()=>{const k=document.getElementById('kload');if(k)k.remove()});
  await g.evaluate(()=>{try{kitRoulette=o=>{try{o&&o.done&&o.done()}catch(e){}}}catch(e){}SLOT=3;document.getElementById('title').hidden=true;for(let i=0;i<40;i++){start();if(!isSrv())break}['kroul','kroulw','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()})});
  await g.waitForFunction(()=>{['kroul','kroulw','dawn','kload','kpodov'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});document.querySelectorAll('.kmov,.kmfls').forEach(e=>e.remove());
   for(const e of [...document.body.children]){if(e.id==='modal'||e.id==='title'||e.querySelector('#tabs'))continue;const cs=getComputedStyle(e),r=e.getBoundingClientRect();
    if(cs.position==='fixed'&&cs.display!=='none'&&r.width*r.height>=innerWidth*innerHeight*.8){const bt=e.querySelector('button.kbtn,button');if(bt&&!e.__qcPressed){e.__qcPressed=1;bt.click()}else e.remove()}}try{for(let j=0;j<8&&Q.length&&!S.dead;j++){const m=Q[0];if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()}}catch(e){}return !Q.length&&(window.__qcN=(window.__qcN||0)+1)>12},null,{timeout:60000,polling:150}).catch(()=>{});
  for(let i=0;i<30;i++){const t=await g.evaluate(()=>{const e=[...document.querySelectorAll('body *')].reverse().find(e=>e.tagName!=='SCRIPT'&&e.tagName!=='STYLE'&&/Chạm để tiếp/.test(e.textContent)&&e.getBoundingClientRect().width>0);if(!e)return 0;const r=e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]});if(!t)break;await pg.mouse.click(t[0],t[1]);await pg.waitForTimeout(500)}
  await g.evaluate(()=>{try{for(let j=0;j<8&&Q.length;j++)closeModal()}catch(e){}Q.length=0});
  for(const k of ['maidAccMe','rcvJudge']){
   const r=await g.evaluate(k=>{try{for(let j=0;j<8&&Q.length;j++)closeModal()}catch(e){}Q.length=0;S.rank=7;for(const x of rivals)x.queen=false;
    const cons=liveRivals(true).filter(x=>x&&x!==S&&!x.out&&rkOf(x)<6);const maidOf=o=>{if(!(o.staff||[]).some(s=>s&&s.role==="maid"))fillStaff(o,true);return o.staff.find(s=>s&&s.role==="maid")};
    for(const v of cons)try{const K=k61S();const kk=kOf61(v);if(K&&kk)K[kk]=3}catch(e){}/* she knows them (names shown) */
    let d=null;if(k==='maidAccMe'){const o=cons[0];const m=maidOf(o);m.sec=Math.max(2,SRVA.accuse.sec);d=mkP(k,{s:m.sid,m:key(o)});if(d)pushDil(d,"Cung nữ tố chủ")}
    else{const o=cons[1];const m=maidOf(o);const t=cons.find(x=>x!==o);t.dw=(t.dw||0)+6;t.schemes=(t.schemes||0)+6;evA(m,t,6);d=mkP(k,{k:"trinhhh",a:"s"+m.sid,t:key(t)});if(d)pushDil(d,"Trình chứng cứ")}
    try{render();if(Q.length>1)Q.unshift(Q.pop());const M=document.getElementById('modal');if(M)M.hidden=true;showModal()}catch(e){}return !!d},k);
   await pg.waitForTimeout(1200);await g.evaluate(()=>{document.querySelectorAll('.kmov,.kmfls').forEach(e=>e.remove())});
   await pg.screenshot({path:`${OUT}/${tag}-${k}.jpg`,type:'jpeg',quality:70});
   const m=await g.evaluate(()=>{const M=document.getElementById('modal');return M&&!M.hidden?M.innerText.replace(/\s+/g,' ').slice(0,500):null});const o=await g.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
   console.log(tag,k,r,m);if(!r||!m){bad++;console.log('FAIL no card')}if(o>0){bad++;console.log('FAIL overflow',o)}}
  if(errs.length){bad++;console.log('page errors',errs.slice(0,3))}
  await ctx.close()}
 await b.close();srv.close&&srv.close();console.log(bad?`FAIL ${bad}`:'PASS');process.exit(bad?1:0)})();
