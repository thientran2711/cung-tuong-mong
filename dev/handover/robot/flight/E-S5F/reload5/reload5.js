const { chromium } = require('playwright'); const fs=require('fs');
const [,,dump,out,sw]=process.argv; const D=JSON.parse(fs.readFileSync(dump,'utf8'));
(async()=>{
 const prof='/tmp/claude-0/s/probe/prof-rl-'+sw; fs.rmSync(prof,{recursive:true,force:true});
 const ctx=await chromium.launchPersistentContext(prof,{viewport:{width:1180,height:820},deviceScaleFactor:1,serviceWorkers:sw==='sw'?'allow':'block'});
 await ctx.addInitScript(ls=>{ if(!localStorage.getItem('__inj')){ localStorage.clear(); for(const k in ls) localStorage.setItem(k,ls[k]); localStorage.setItem('__inj','1')} }, D.ls);
 const p=ctx.pages()[0]||await ctx.newPage(); const con=[]; p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')con.push(Date.now()+' '+m.type()+' '+m.text().slice(0,200))}); p.on('pageerror',e=>con.push(Date.now()+' PAGEERR '+e.message));
 await p.goto('https://thientran2711.github.io/cung-tuong-mong/',{waitUntil:'load',timeout:120000});
 const tap=async re=>{const r=await p.evaluate(src=>{const R=new RegExp(src,'i');const b=[...document.querySelectorAll('button')].find(x=>x.offsetParent&&R.test(x.innerText.replace(/\s+/g,' ').trim()));if(!b)return null;const q=b.getBoundingClientRect();return [q.x+q.width/2,q.y+q.height/2]},re).catch(()=>null); if(r){await p.mouse.click(r[0],r[1]);return true}return false};
 const state=()=>p.evaluate(()=>{const t=document.body.innerText;return {boot:/Sửa soạn nhập cung/.test(t),bi:window.CTM_BI&&CTM_BI.b,game:!!(window.S&&S.name&&[...document.querySelectorAll('button')].some(b=>b.offsetParent&&/Sang (buổi|ngày)/.test(b.innerText))),sw:navigator.serviceWorker&&navigator.serviceWorker.controller?navigator.serviceWorker.controller.state:'none'}}).catch(e=>({err:String(e).slice(0,80)}));
 const res=[];
 for(let k=0;k<6;k++){ // k=0 = first load, 1..5 = in-page reloads
   if(k>0){ await p.evaluate(()=>location.reload()).catch(()=>{}); }
   const t0=Date.now(); let bootSeen=null,bootGone=null,inGame=null,last;
   while(Date.now()-t0<150000){ await p.waitForTimeout(1500); last=await state();
     if(last.boot&&!bootSeen) bootSeen=Date.now()-t0; if(bootSeen&&!last.boot&&!bootGone) bootGone=Date.now()-t0;
     if(last.game){inGame=Date.now()-t0;break}
     for(const re of ['^Đã hiểu$','^Tiếp tục kiếp này','^Chơi một mình']) if(await tap(re)) break; }
   const r={k,bi:last&&last.bi,sw:last&&last.sw,bootSeenMs:bootSeen,bootGoneMs:bootGone,inGameMs:inGame,hang:!inGame};
   if(!inGame){ await p.screenshot({path:out+'-hang-'+k+'.png'}); r.sw2=await p.evaluate(async()=>{const rs=navigator.serviceWorker?await navigator.serviceWorker.getRegistrations():[];return rs.map(x=>({scope:x.scope,active:x.active&&x.active.state,waiting:!!x.waiting,installing:!!x.installing}))}).catch(e=>String(e)); r.con=con.slice(-15); }
   console.log(JSON.stringify(r)); res.push(r);
   if(inGame) await p.waitForTimeout(5000);
 }
 fs.writeFileSync(out+'.json',JSON.stringify({res,con:con.slice(-40)},null,1)); await ctx.close();
})();
