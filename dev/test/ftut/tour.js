/* F-TUT: a fresh life walks the whole Lời dặn tân thủ by REAL touch; prints each step's hole/card/hit; shots per step */
const {chromium}=require('playwright');const fs=require('fs');
const [,,BASE,W,H,OUT]=process.argv;fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:+W,height:+H},hasTouch:true,isMobile:+W<1100,serviceWorkers:'block',reducedMotion:'reduce'});
 await ctx.addInitScript(()=>{try{localStorage.setItem('ctm-bgpause','1');localStorage.setItem('hclh-tut-test','1')}catch(e){}let s=7;Math.random=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646}});
 const p=await ctx.newPage();p.setDefaultTimeout(120000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await p.goto(BASE,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof deser==='function',null,{timeout:0});await p.waitForTimeout(1500);
 await p.evaluate(()=>{window.__forceOrigin='tt'});
 const seen=[];let started=false,lastKey='',same=0;
 for(let it=0;it<900;it++){await p.waitForTimeout(700);
  const st=await p.evaluate(()=>{const vis=e=>e&&!e.hidden&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden';const hit=e=>{const q=e.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return !!h&&(h===e||e.contains(h))};const c=(e)=>{const q=e.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2]};
   const R=e=>{if(!vis(e))return null;const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height].map(Math.round)};
   const kc=document.querySelector('#ktut:not([hidden]) .ktut-card');const s=KTUT.on?KTUT_STEPS[KTUT.step]:null;
   if(kc){const hole=document.querySelector('#ktut .ktut-hole');const hr=hole&&!hole.hidden?R(hole):null;let thit=null,tgt=null;
    try{const t=s&&s.target;const el=typeof t==='function'?t():typeof t==='string'?document.querySelector(t):null;if(el&&hr){tgt=R(el);const h=document.elementFromPoint(hr[0]+hr[2]/2,hr[1]+hr[3]/2);thit=!!h&&(el.contains(h)||h.closest('#ktut')==null&&el.contains(h))}}catch(e){}
    const bs=[...kc.querySelectorAll('.kbtn')].filter(vis);const nx=bs.find(x=>!x.classList.contains('alt'));
    return {kind:'coach',id:s?s.id:'(other)',step:KTUT.step,interact:!!(s&&s.interact),hole:hr,card:R(kc),tgt,thit,txt:kc.textContent.replace(/\s+/g,' ').slice(0,60),btn:nx?nx.textContent.trim():null,at:nx?c(nx):null,holeAt:hr?[hr[0]+hr[2]/2,hr[1]+hr[3]/2]:null,on:KTUT.on,tour:KTUT.rec.tour}}
   const bs=[...document.querySelectorAll('button,#modal .kopt,#modal .opt,.kmend,#rtoast')].filter(e=>vis(e)&&hit(e)&&!e.disabled&&!e.closest('#ktut,#tabs,#krail,.krail,#kshR,#k3tt,#me,#menu,#tokens,#hud-mood,#kntbox,#next,#panel'));
   for(const re of [/^Chơi một mình/,/^Bắt đầu kiếp mới/,/^Nhận thân phận/,/Cúi đầu/,/^(Tạ ơn|Theo ma ma|Vào cung|Đã hiểu|Tiếp theo|Tiếp|Nghe ma ma|Bắt đầu)/,/^✕$/]){const o=bs.find(x=>re.test(x.textContent.trim()));if(o)return {kind:'dlg',t:o.textContent.trim().slice(0,30),at:c(o),q:Q.map(m=>m.t).slice(0,2),on:KTUT.on,tour:KTUT.rec.tour}}
   const o=document.querySelector('#modal:not([hidden])')&&bs.find(x=>(x.classList.contains('opt')||x.classList.contains('kopt'))&&!/kcwait/.test(x.className))||bs.find(x=>!/kcwait/.test(x.className)&&!x.closest('#title'));if(o)return {kind:'dlg',t:o.textContent.trim().slice(0,30),at:c(o),q:Q.map(m=>m.t).slice(0,2),on:KTUT.on,tour:KTUT.rec.tour};
   {const ct=[...document.querySelectorAll('div,span,p,small,b,button')].filter(e=>vis(e)&&e.children.length===0&&/^Chạm để tiếp/.test(e.textContent.trim()))[0];if(ct){const box=(ct.parentElement&&ct.parentElement.parentElement)||ct;return {kind:'dlg',t:'Chạm:'+box.textContent.replace(/\s+/g,' ').slice(0,60),at:c(ct),q:Q.map(m=>m.t).slice(0,2),on:KTUT.on,tour:KTUT.rec.tour}}}
   return {kind:'idle',q:Q.map(m=>m.t),on:KTUT.on,tour:KTUT.rec.tour,busy:KTUT.busy()}});
  if(st.on)started=true;
  const key=JSON.stringify([st.kind,st.id,st.step,st.t,st.txt]);same=key===lastKey?same+1:0;lastKey=key;
  if(st.kind==='coach'){if(!seen.find(x=>x.step===st.step&&x.txt===st.txt)){seen.push(st);console.log(JSON.stringify({id:st.id,step:st.step,interact:st.interact,hole:st.hole,tgt:st.tgt,thit:st.thit,card:st.card,txt:st.txt}));await p.screenshot({path:`${OUT}/s${String(seen.length).padStart(2,'0')}-${st.id}.png`})}
   if(st.interact&&st.holeAt){await p.touchscreen.tap(st.holeAt[0],st.holeAt[1])}else if(st.at)await p.touchscreen.tap(st.at[0],st.at[1])}
  else if(st.kind==='dlg'){await p.touchscreen.tap(st.at[0],st.at[1])}
  if(started&&!st.on&&st.tour){console.log(JSON.stringify({END:st.tour,steps:seen.length,errs}));break}
  if(same>(st.kind==='idle'?320:12)){await p.screenshot({path:OUT+'/STUCK.png'});console.log(JSON.stringify({STUCK:st,errs,btns:await p.evaluate(()=>[...document.querySelectorAll('button')].filter(e=>e.getClientRects().length).map(e=>e.textContent.trim().slice(0,20)+'|'+e.className.slice(0,15)+'|'+(e.closest('[id]')||{}).id).slice(0,25))}));break}}
 await b.close()})();
