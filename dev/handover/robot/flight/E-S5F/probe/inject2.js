const { chromium } = require('playwright'); const fs=require('fs');
const [,,out,seedId,kind,URLX,DUMP]=process.argv; const URL1=URLX||'https://thientran2711.github.io/cung-tuong-mong/'; const KP=eval('('+fs.readFileSync('kp.txt','utf8')+')');
(async()=>{
 const ctx=await chromium.launchPersistentContext(DUMP?'/tmp/claude-0/s/probe/prof-old':'/tmp/claude-0/s/probe/prof-lpd',{viewport:{width:1180,height:820},deviceScaleFactor:1,serviceWorkers:'block'});
 if(DUMP){const D=JSON.parse(fs.readFileSync(DUMP,'utf8')); await ctx.addInitScript(ls=>{ if(!localStorage.getItem('__inj')){ localStorage.clear(); for(const k in ls) localStorage.setItem(k,ls[k]); localStorage.setItem('__inj','1')} }, D.ls);} const p=ctx.pages()[0]||await ctx.newPage(); if(process.env.THR){const cdp=await ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate',{rate:+process.env.THR}); console.log('THROTTLE',process.env.THR)} p.on('pageerror',e=>console.log('PAGEERR',e.message));
 await p.goto(URL1,{waitUntil:'load',timeout:120000}); await p.waitForTimeout(8000);
 console.log('BUILD',await p.evaluate(()=>CTM_BI.b+' '+CTM_BI.s));
 const tapText=async re=>{const r=await p.evaluate(src=>{const R=new RegExp(src,'i');const b=[...document.querySelectorAll('button')].find(x=>x.offsetParent&&R.test(x.innerText.replace(/\s+/g,' ')));if(!b)return null;const q=b.getBoundingClientRect();return [q.x+q.width/2,q.y+q.height/2]},re); if(r){await p.mouse.click(r[0],r[1]);return true}return false};
 for(let i=0;i<(DUMP?30:8);i++){ for(const re of ['^Đã hiểu$','^Tiếp tục kiếp này','^Chơi một mình']) if(await tapText(re)) break; await p.waitForTimeout(2500); if(await p.evaluate(()=>!!(window.S&&S.turn!=null)||typeof S!=='undefined'&&S&&S.name)) break }
 const r=await p.evaluate(([sid,k])=>{const X=window.WC_X;const sd=X.WC[k].find(s=>s.id===sid);const w={id:900001,k,x:k==='phat'?{big:false}:{st:2},cause:''};
   const c=X.wcCast(sd,w);if(!c)return 'cast fail';w.x.wc=c;const m=X.wcCard(w);if(!m)return 'card fail';
   Q.unshift(m);return 'ok Q='+Q.length+' t='+m.t+' opts='+m.opts.length},[seedId,kind]);
 console.log('inject',r);
 for(let i=0;i<20;i++){ await p.waitForTimeout(2000);
   const k=await p.evaluate(KP); const ttl=k&&k.title; console.log(i,ttl,k&&k.cls,k&&k.opts.map(o=>o.t.slice(0,20)+'@'+o.r[1]+(o.hit?'':'!')).join(' | '));
   if(k&&/chia đôi bát|hầu thuốc|Lễ Phật|Thái hậu bệnh/.test(JSON.stringify(k.opts))){ await p.waitForTimeout(3000); const k1=await p.evaluate(KP); await p.screenshot({path:out+'.png'});
   const box=k1.panel.r; for(let j=0;j<4;j++){await p.mouse.move(box[0]+box[2]/2,box[1]+box[3]/2); await p.mouse.wheel(0,400); await p.waitForTimeout(400)}
   for(const t of [[box[0]+box[2]/2,box[1]+box[3]-40]]){ await p.keyboard.press('PageDown').catch(()=>{}); }
   await p.waitForTimeout(800); const k2=await p.evaluate(KP); await p.screenshot({path:out+'-afterwheel.png'});
   const sc=await p.evaluate(()=>{const d=[...document.querySelectorAll('.dlg.kpsc,.dlg.kpanel')].filter(x=>x.getClientRects().length).pop();return [d,...d.querySelectorAll('*')].filter(e=>e.scrollTop>0||e.scrollHeight>e.clientHeight+2).map(e=>({cls:String(e.className).slice(0,80),st:e.scrollTop,sh:e.scrollHeight,ch:e.clientHeight,ov:getComputedStyle(e).overflowY}))});
   fs.writeFileSync(out+'.json',JSON.stringify({before:k1,afterWheel:k2,scrollers:sc,docScroll:await p.evaluate(()=>[scrollY,document.documentElement.scrollHeight])},null,1)); console.log('CAPTURED'); break}
   // answer current dialog with first reachable kopt / button
   const adv=await p.evaluate(()=>{const d=[...document.querySelectorAll('.dlg')].filter(x=>x.getClientRects().length).pop();if(!d)return null;const bs=[...d.querySelectorAll('button.kopt,button.opt,button')].filter(b=>!b.disabled&&b.getClientRects().length&&!/^(✕)$/.test(b.innerText.trim()));for(const b of bs){const q=b.getBoundingClientRect();if(q.y+q.height/2<815&&q.y>0)return [q.x+q.width/2,q.y+q.height/2,b.innerText.slice(0,30)]}return null});
   if(adv){console.log(' tap',adv[2]);await p.mouse.click(adv[0],adv[1])} else { await p.screenshot({path:out+'-nob.png'}); const bx=await p.evaluate(()=>{const d=[...document.querySelectorAll('.dlg')].filter(x=>x.getClientRects().length).pop();if(!d)return null;const q=d.getBoundingClientRect();return [q.x+q.width/2,q.y+q.height/2]}); if(bx) await p.mouse.click(bx[0],bx[1]); const q=await p.evaluate(()=>typeof showModal==='function'&&($('modal').hidden&&Q.length?(showModal(),'show'):'')); console.log(' nothing',q)}
 }
 await ctx.close();
})();
