const { chromium } = require('playwright'); const fs=require('fs');
const dump=process.argv[2], tag=process.argv[3]||'x';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const d=JSON.parse(fs.readFileSync(dump,'utf8')); const ls=d.ls;
 const b=await chromium.launch(); const ctx=await b.newContext({viewport:{width:452,height:1158},hasTouch:true,isMobile:true,deviceScaleFactor:1,serviceWorkers:'block'});
 const p=await ctx.newPage();
 await p.addInitScript(l=>{ try{ if(!sessionStorage.__seeded){ for(const [k,v] of Object.entries(l)) localStorage.setItem(k,v); sessionStorage.__seeded=1 } }catch(e){} }, ls);
 await p.goto('http://127.0.0.1:8774/?khost=1',{waitUntil:'domcontentloaded'});
 const KH=require('/home/user/wt/rt4/dev/test/lib/rt-khost.js'); const w=KH.wrap(p,()=>{});
 const log=(...a)=>console.log(new Date().toISOString().slice(11,19),...a);
 await sleep(15000);
 try{ await w.khost.closeTip() }catch(e){}
 // wait loader card gone
 let t0=Date.now(); while(Date.now()-t0<150000){ const ld=await w.evaluate(()=>[...document.querySelectorAll('.dlg,.modal')].some(e=>e.offsetParent&&/TRANH CẢNH/.test(e.innerText||''))).catch(()=>true); if(!ld) break; await sleep(4000) }
 log('loader gone after',Math.round((Date.now()-t0)/1000),'s');
 const tapRe=async(re,sel)=>{ const h=await w.evaluateHandle((r,s)=>{const R=new RegExp(r);return [...document.querySelectorAll(s||'button,.kbtn,.btn,.main')].find(e=>R.test(e.innerText||'')&&e.offsetParent)}, re.source, sel||null); const el=h.asElement(); if(!el) return false; try{ await el.tap({timeout:10000}); return true }catch(e){ log('tapfail',re.source,e.message.slice(0,50)); return false } };
 log('chơi một mình',await tapRe(/Chơi một mình/)); await sleep(3000);
 log('tiếp tục',await tapRe(/Tiếp tục kiếp này|Tiếp tục/)); await sleep(10000);
 const meas=()=>w.evaluate(()=>{
   const dl=[...document.querySelectorAll('.dlg')].filter(e=>e.offsetParent);
   return dl.map(d=>({cls:d.className.replace(/dlg |kpsc |kpanel /g,'').slice(0,60),title:(d.innerText||'').slice(0,28).replace(/\n/g,' '),vh:innerHeight,opts:[...d.querySelectorAll('.opt')].map(o=>{const r=o.getBoundingClientRect();const el=document.elementFromPoint(r.x+r.width/2,r.y+Math.min(r.height/2,20));return {t:(o.innerText||'').slice(0,18).replace(/\n/g,' '),y:Math.round(r.y),h:Math.round(r.height),hit:!!el&&(o===el||o.contains(el)),hid:/khideout/.test(o.className)}})}));
 }).catch(e=>[{err:e.message.slice(0,60)}]);
 let found=false;
 for(let i=0;i<30;i++){
   const m=await meas(); const s=JSON.stringify(m); log('R'+i, s.slice(0,380));
   const top=m[0]||{};
   if(/Hoàng thượng/.test(top.title||'')||/nhạc/.test(s)){ found=true; log('TARGET',JSON.stringify(top)); await p.screenshot({path:'rp-'+tag+'-target.png'}); }
   if(top.opts&&top.opts.length&&found){ log('OPTIONS',JSON.stringify(top.opts)); await p.screenshot({path:'rp-'+tag+'-opts.png'}); }
   // act: tap first hittable option else close
   let acted=false;
   if(top.opts&&top.opts.length){ const idx=top.opts.findIndex(o=>o.hit); if(idx>=0){ const ok=await w.evaluateHandle((k)=>{const d=[...document.querySelectorAll('.dlg')].filter(e=>e.offsetParent)[0]; return d.querySelectorAll('.opt')[k]}, idx); try{ await ok.asElement().tap({timeout:8000}); acted=true; log(' tapped opt',idx,top.opts[idx].t) }catch(e){ log(' optfail') } } else log(' NO HITTABLE OPTION (opts '+top.opts.length+')') }
   if(!acted){ let ok=false;
     if(m.length){ ok=await tapRe(/✕|Lui|Tiếp tục|Đã hiểu|Ta biết rồi|Nhận/,'.dlg button,.dlg .kit-x,.dlg [class*=kit-x],.kbtn,button'); if(ok) log(' close btn'); }
     if(!ok && m.length){ const h=await w.evaluateHandle(()=>[...document.querySelectorAll('.dlg')].filter(e=>e.offsetParent)[0]); try{ await h.asElement().tap({timeout:8000}); ok=true; log(' tapped scene box') }catch(e){ log(' scenefail') } }
     if(!ok){ ok=await tapRe(/Sang buổi|Sang ngày mới|Sang tuần/,'.main,button'); log(' advance',ok) } }
   await sleep(3500); if(found && top.opts && top.opts.length) { const m2=await meas(); log('AFTER-TAP',JSON.stringify(m2).slice(0,300)); break }
 }
 log('FOUND',found);
 await p.screenshot({path:'rp-'+tag+'-end.png'});
 await b.close();
})();
