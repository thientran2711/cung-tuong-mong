// F-RV3: make a mid-game save (new build): new life through the selection days, then N buổi turns; writes the slot-3 save string to OUT
const {chromium}=require('playwright');const D=require('/home/user/wt/rv3/dev/test/lib/device');const fs=require('fs');
const OUT=process.argv[2],TURNS=+(process.argv[3]||6),DEV=process.argv[4]||'ipadAir';
const NEWLIFE=()=>{try{localStorage.removeItem('hclh-opt')}catch(e){}SLOT=3;document.getElementById('title').hidden=true;for(let i=0;i<40;i++){if(i)try{store.set(NL_KEY,null)}catch(e){}start();if(!(S.origin&&S.origin.k==='cnv')&&!(window.isSrv&&isSrv()))break}
 ['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});return S.name};
const SETTLE=()=>{try{if(Q.length&&!S.dead){const m=Q[0];if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()}}catch(e){try{Q.shift()}catch(x){}}
 const n=document.getElementById('next');return (!!n&&!n.disabled&&!Q.length&&!S.dead)||!!(S&&S.dead)};
(async()=>{const srv=await D.serveRoot('/home/user/wt/rv3');const b=await chromium.launch();const ctx=await D.newDeviceContext(b,DEV,{reducedMotion:'reduce'});
 await ctx.route(u=>!/^http:\/\/127\.0\.0\.1[:/]/.test(u.href)&&/^https?:/.test(u.href),r=>r.abort());
 const p=await ctx.newPage();const g=await D.openHost(p,srv.url,{timeout:120000});await g.waitForFunction(()=>window.__ctmBuilt===1&&typeof start==='function',null,{timeout:120000});
 await g.evaluate(NEWLIFE);await g.waitForFunction(SETTLE,null,{polling:150,timeout:240000});
 for(let t=0;t<TURNS;t++){await g.evaluate(()=>{for(let j=0;j<40&&Q.length&&!S.dead;j++){const m=Q[0];try{if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()}catch(e){Q.shift()}}nextBuoi()});await p.waitForTimeout(400)}
 await g.evaluate(()=>{for(let j=0;j<40&&Q.length&&!S.dead;j++){const m=Q[0];try{if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()}catch(e){Q.shift()}}});
 const s=await g.evaluate(()=>{try{save()}catch(e){}return localStorage.getItem(SK(3))||JSON.stringify(ser())});fs.writeFileSync(OUT,s);console.log('save',s.length,'dead',await g.evaluate(()=>!!S.dead));await b.close();srv.close()})().catch(e=>{console.error(e);process.exit(1)});
