const { chromium } = require('playwright'); const fs=require('fs');
const [,,dump,out]=process.argv; const D=JSON.parse(fs.readFileSync(dump,'utf8'));
const KP=()=>{const d=[...document.querySelectorAll('.dlg.kpsc,.dlg.kpanel')].filter(x=>x.getClientRects().length).pop(); if(!d) return null;
 const cs=e=>{const s=getComputedStyle(e);return {tag:e.tagName,cls:e.className,r:[...Object.values(e.getBoundingClientRect().toJSON())].slice(0,4).map(Math.round),sh:e.scrollHeight,ch:e.clientHeight,ovY:s.overflowY,ov:s.overflow,disp:s.display,fd:s.flexDirection,h:s.height,minH:s.minHeight,maxH:s.maxHeight,flex:s.flex,pos:s.position}};
 const ttl=(d.querySelector('h2,h3,.kptitle,.dlg-t,b')||{}).innerText;
 const all=[d,...d.querySelectorAll('*')]; const chain=[]; for(let e=d.parentElement;e&&e!==document.body;e=e.parentElement) chain.push(cs(e));
 const big=all.filter(e=>e.children.length&&(e.scrollHeight>e.clientHeight+2||e===d||e.contains(d.querySelector('.kopt'))&&e.querySelector('.kopt'))).slice(0,25).map(cs);
 const opts=[...d.querySelectorAll('.kopt,button.opt,button')].map(b=>{const r=b.getBoundingClientRect();const cx=r.x+r.width/2,cy=Math.min(r.y+r.height/2,819);const h=document.elementFromPoint(cx,Math.max(0,cy));return {t:b.innerText.replace(/\s+/g,' ').slice(0,50),cls:b.className,r:[r.x,r.y,r.width,r.height].map(Math.round),hit:!!h&&(h===b||b.contains(h)),at:h&&(h.tagName+'.'+h.className).slice(0,60)}});
 return {title:d.innerText.split('\n')[0].slice(0,80),cls:d.className,panel:cs(d),vars:{kpw:getComputedStyle(d).getPropertyValue('--kpw'),kph:getComputedStyle(d).getPropertyValue('--kph')},chain,big,opts,vh:innerHeight,vw:innerWidth,dvh:visualViewport&&visualViewport.height}};
(async()=>{
 const ctx=await chromium.launchPersistentContext('/tmp/claude-0/s/probe/prof-'+require('path').basename(out),{viewport:{width:1180,height:820},deviceScaleFactor:1,serviceWorkers:'block'}); const b=ctx;
 await ctx.addInitScript(ls=>{ if(!sessionStorage.getItem('__inj')){ localStorage.clear(); for(const k in ls) localStorage.setItem(k,ls[k]); sessionStorage.setItem('__inj','1')} }, D.ls);
 const p=await ctx.newPage(); p.on('pageerror',e=>console.log('PAGEERR',e.message));
 await p.goto('https://thientran2711.github.io/cung-tuong-mong/',{waitUntil:'load',timeout:120000});
 await p.waitForTimeout(12000);
 console.log('BUILD',await p.evaluate(()=>CTM_BI.b+' '+CTM_BI.s));
 const tapText=async re=>{const r=await p.evaluate(src=>{const R=new RegExp(src,'i');const b=[...document.querySelectorAll('button')].find(x=>x.offsetParent&&R.test(x.innerText.replace(/\s+/g,' ')));if(!b)return null;const q=b.getBoundingClientRect();return [q.x+q.width/2,q.y+q.height/2]},re); if(r){await p.mouse.click(r[0],r[1]);return true}return false};
 console.log('cont',await tapText('^Chơi một mình'));
 for(let i=0;i<60;i++){ await p.waitForTimeout(2500);
   const k=await p.evaluate(KP); 
   const vis=await p.evaluate(()=>{const d=[...document.querySelectorAll('.dlg')].filter(x=>x.getClientRects().length).pop();return d?(d.className+' «'+d.innerText.split('\n')[0].slice(0,50)+'» '+[...d.querySelectorAll('button')].map(b=>b.innerText.replace(/\s+/g,' ').slice(0,25)).join(' | ')):'none'});
   console.log(i,vis.slice(0,300));
   if(k&&/Phật đản|Thái hậu bệnh/.test(JSON.stringify(k.title)+vis)){ fs.writeFileSync(out+'-kp.json',JSON.stringify(k,null,1)); await p.screenshot({path:out+'-kp.png'}); console.log('CAPTURED'); break}
   if(i==0) await p.screenshot({path:out+'-1.png'});
   // advance: tap a first non-close option if a dlg is up
   let pri=false; for(const re of ['^Đã hiểu$','^Tiếp tục kiếp này','^Chơi một mình']){ if(await tapText(re)){pri=true;console.log(' tap',re);break} } if(pri) continue;
   if(i>=8 && !k) { await p.screenshot({path:out+'-ingame.png'}); }
   const adv=await p.evaluate(()=>{const d=[...document.querySelectorAll('.dlg')].filter(x=>x.getClientRects().length).pop();if(!d)return null;const bs=[...d.querySelectorAll('button')].filter(b=>!b.disabled&&b.getClientRects().length);const b=bs.find(b=>!/^(Lui|✕)$/.test(b.innerText.trim()))||bs[0];if(!b)return null;const q=b.getBoundingClientRect();return [q.x+q.width/2,q.y+q.height/2,b.innerText.slice(0,30)]});
   if(adv&&adv[1]<820){await p.mouse.click(adv[0],adv[1]);} 
 }
 await b.close();
})();
