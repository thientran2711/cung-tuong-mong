/* RING-ALL review stills (law 12: Fold 755x1000 + iPad 1180x820, full screen, @2): the changed screens, entered the game's own way, no veil left on top.
   (1) a Dư đồ place with 2 people (Thái y viện) · (2) the same place with 4 people · (3) lãnh cung with 2 people · (4) Hậu cung › Phi tần ring.
   usage: node dev/test/kit-ring-all-shots.js <url> <shotdir> [tag]   (shots go OUTSIDE the repo; tag = before | after in the file names) */
const {chromium}=require('./lib/dlgs-off').pw('off');const fs=require('fs');const boot=require('./kit-ring-boot.js');const [,,URL,OUT,TAG]=process.argv;fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch();
for(const wh of (process.env.SIZES||"755x1000,1180x820").split(",")){const [W,H]=wh.split("x").map(Number);
 const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:2,hasTouch:true,isMobile:W<1100,serviceWorkers:'block'});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await boot(p,{url:URL,hold:1});const w=ms=>p.waitForTimeout(ms);
 const clear=()=>p.evaluate(()=>{Q.length=0;try{S.evc=null;EVCW.length=0}catch(e){}const m=document.getElementById('modal');if(m&&!m.classList.contains('kring-held'))m.hidden=true;
  ['#kdaytc','#klife','#kmrew','.kroul','#kroulw','.kmov'].forEach(s=>document.querySelectorAll(s).forEach(e=>e.remove()));const d=document.getElementById('dawn');if(d){d.hidden=true;d.innerHTML='';d.classList.remove('on')}
  document.querySelectorAll('#rtoast.on').forEach(e=>e.classList.remove('on'))});
 const visit=(k,n)=>p.evaluate(([k,n])=>{S.buoi=0;try{kitRing.close(true)}catch(e){}const L=liveRivals(true).filter(v=>v.alive&&!v.out);const R=S.roster;const kh=j95kh();
  for(const id in R.P){if(R.P[id]&&R.P[id][kh]&&R.P[id][kh][0]===k)R.P[id][kh]=['home','stay',null,'']}
  L.slice(0,n).forEach((v,i)=>{const id='v'+v.id;R.P[id]=R.P[id]||[];R.P[id][kh]=[k,'stroll',null,'dạo bước']/* each her own row: everyone placed is really there */;S.met=S.met||{};if(S.met[v.id]==null)S.met[v.id]=0});
  window.__walkFree=1;used=0;Q.length=0;S.hall=null;S.place='home';S.visit={k:'home',people:homePeople(),talked:false,tk:{}};tab='act';try{S.ent={d:j95sDay(),ids:[],at:k}}catch(e){}window.__accStay=1;goTo(k);delete window.__accStay},[k,n]);
 const settle=async()=>{for(let i=0;i<6;i++){await w(700);await clear()}await w(1200)};
 const shot=n=>p.screenshot({path:`${OUT}/${wh}-${TAG||'x'}-${n}.png`});
 await visit('tyv',2);await settle();await shot('1-place-2');
 await visit('tyv',4);await settle();await shot('2-place-4');
 await p.evaluate(()=>{try{kitRing.close(true)}catch(e){}S.hall=null;const L=liveRivals(true).filter(v=>v.alive&&!v.out);window.__oK=rivals.map(v=>[v,v.out]);L.slice(-2).forEach(v=>{v.out=1});tab='act';coldVisit();render()});await settle();await shot('3-lanhcung-2');
 await p.evaluate(()=>{try{kitRing.close(true)}catch(e){}(window.__oK||[]).forEach(([v,o])=>{v.out=o});S.out=0;S.place='home';S.visit={k:'home',people:homePeople(),talked:false,tk:{}};window.__kringOff=0;try{HCR.off={}}catch(e){}tab='rv';render()});await settle();await shot('4-hcring-phitan');
 console.log(wh,'errors',JSON.stringify(errs.slice(0,4)));await ctx.close()}
await b.close()})();
