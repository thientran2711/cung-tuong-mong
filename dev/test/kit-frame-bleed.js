/* kit-frame-bleed (K-FRAME-BLEED, kit keeper KK74 28/11; RV-186 iPad gift picker recheck on LIVE with CDN art; laws 9 / 10 / 11; KIT «PERSON OPTION CARD» + §4.2 «tassel whole»):
   every PERSON option card (button.ka.kopt.kopav, kitOptAvatar → mdH «big» = the whole kit frame cell .kfc 550:1037) holds its WHOLE frame (crest to tassel) inside the card:
   frame rect ⊂ card rect, frame width ≤ the picture slot width, and the frame covers no other element of the dialog. Before: 84 x 158 frame in a 66 px slot → 13–27 px bleed
   above / below every card (Hoàng thượng's crest over «Hợp nhất» in Tặng quà), frames over the neighbour cards.
   Family = the real person pickers of dev/test/dialog-person-scan.js part B (entourage, spy, evidence, item target, plant, gift) × Fold 755x1000 + iPad 1180x820.
   usage: node dev/test/kit-frame-bleed.js <dev/index.html | http://…/> [save fixture y05-ncBtuc-035.json (handover branch)]      KMUT=1 → the kit-opt-avframe style is removed (the old look) → must FAIL. */
const {chromium}=require('playwright');const path=require('path');
const URL=/^(file|https?):/.test(process.argv[2]||'')?process.argv[2]:'file://'+path.resolve(process.argv[2]||'dev/index.html');const KMUT=process.env.KMUT==='1';
const out=[];const ok=(c,m)=>out.push([!!c,m]);
const fs=require('fs');const SAVE=path.resolve(process.argv[3]||path.join(__dirname,'..','handover','fixtures','save-growth','y05-ncBtuc-035.json'));
if(!fs.existsSync(SAVE)){console.log('no save fixture: '+SAVE+' — git show origin/claude/cung-tuong-mong-handover-hj0h8w:dev/handover/fixtures/save-growth/y05-ncBtuc-035.json > y05.json');process.exit(2)}const SAVETXT=fs.readFileSync(SAVE,'utf8');
(async()=>{const b=await chromium.launch();let cards=0;
 for(const [W,H,tag] of [[755,1000,'fold'],[1180,820,'ipad']]){
  const ctx=await b.newContext({viewport:{width:W,height:H},hasTouch:true,isMobile:W<1100,deviceScaleFactor:1,reducedMotion:'reduce',serviceWorkers:'block'});
  const p=await ctx.newPage();p.setDefaultTimeout(240000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
  await p.route(u=>/^https?:/.test(u.href)&&!/ctm-img|localhost/.test(u.href),r=>r.abort());
  await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&!!window.__ctmBuilt,null,{timeout:240000});await p.waitForTimeout(3000);
  await p.evaluate(t=>{try{localStorage.clear()}catch(e){}try{REC.tour='done';REC.asked=1;saveRec()}catch(e){}localStorage.setItem(SK(3),t);SLOT=3;const d=loadSlot(3);try{kmReset&&kmReset()}catch(e){}quiet=true;d.tab='act';deser(d);quiet=false;
   document.getElementById('title').hidden=true;try{deal()}catch(e){}if(S.mg)S.mg=null;try{S.tutTour=1;coachOff&&coachOff()}catch(e){}Q.length=0;document.getElementById('modal').hidden=true;render();try{S.inv.push({k:"tramngoc",from:"me"})}catch(e){}},SAVETXT);
  await p.waitForTimeout(3000);
  await p.evaluate(()=>{document.querySelectorAll('.kfgain,#kload,#kroul,#kroulw,#klife,.kroul,#dawn,#kdaytc,.kmov,#rtoast,#kprevov,.kri').forEach(e=>e.remove());Q.length=0;try{closeModal()}catch(e){}});
  if(KMUT)await p.evaluate(()=>{const s=document.getElementById('kit-opt-avframe');if(s)s.remove()});
  const pickers=[["entpick",()=>{for(let i=0;i<10;i++){try{j95sync(false,true)}catch(e){}if(j95sEntAsk(1))return true;Q.length=0;window.__nlInner=1;let g=0;do{start();g++}while(isSrv()&&g<30);window.__nlInner=0;Q.length=0}return false}],["spy",()=>{spyPick(0);return true}],
   ["evpick",()=>{pushDil(mkP("evpick",{ix:0}),"Tập chứng cứ");return true}],["itarget",()=>{const k=Object.keys(IT)[0];pushDil(mkP("itarget",{k,ix:0}),"Dùng đồ");return true}],
   ["plantsv",()=>{pushDil(mkP("plantsv",{}),"Cài người");return true}],["gift",()=>{const ix=S.inv.findIndex(e=>e&&!e.h);if(ix<0)return false;const d=giftDialog(ix);if(!d)return false;pushDil(d,"Tặng quà");return true}]];
  for(const [id,open] of pickers){
   const okk=await p.evaluate(open=>{Q.length=0;window.__kriOff=1;/* list form (the ring carousel hides the cards) */try{const r=eval("("+open+")")();showModal();return !!r}catch(e){return "ERR "+e.message}},open.toString());
   if(okk!==true){console.log(`${tag} ${id}: not openable here (${okk})`);continue}
   await p.waitForTimeout(1200);await p.evaluate(()=>document.querySelectorAll('#klife,.klife').forEach(x=>x.remove()));await p.waitForTimeout(300);
   for(let k=0;k<10&&!(await p.evaluate(()=>[...document.querySelectorAll('#modal button.ka.kopt.kopav')].some(c=>c.getClientRects().length)));k++){await p.evaluate(()=>{const M=document.getElementById('modal');if(M.hidden&&Q.length)try{showModal()}catch(e){}});await p.waitForTimeout(500)}/* the boot can still close the modal once after the picker opened */
   const R=await p.evaluate(()=>{const M=document.getElementById('modal');const rr=e=>e.getBoundingClientRect();const res=[];
    const cards=[...M.querySelectorAll('button.ka.kopt.kopav')].filter(c=>c.getClientRects().length&&!c.hidden&&getComputedStyle(c).display!=='none');
    const others=[...M.querySelectorAll('.kat,.kb,.kpkb,dt,dd,p,.kgifttabs button,button.ka')].filter(e=>e.getClientRects().length);
    for(const c of cards){const f=c.querySelector(':scope > .kaart.kaav img.kfr');const a=c.querySelector(':scope > .kaart.kaav');if(!f||!a)continue;const F=rr(f),C=rr(c),A=rr(a);
     const hit=others.filter(e=>e!==c&&!c.contains(e)&&!e.contains(c)).filter(e=>{const E=rr(e);return Math.min(F.right,E.right)-Math.max(F.left,E.left)>1&&Math.min(F.bottom,E.bottom)-Math.max(F.top,E.top)>1}).map(e=>(e.textContent||'').trim().slice(0,16));
     res.push({t:(c.querySelector('.kan')||c).textContent.trim().slice(0,28),fr:f.src.split('/').pop(),up:Math.round(C.top-F.top),dn:Math.round(F.bottom-C.bottom),l:Math.round(C.left-F.left),fw:Math.round(F.width),aw:Math.round(A.width),hit})}
    return res});
   if(!R.length){const D=await p.evaluate(()=>{const M=document.getElementById('modal');const B=[...M.querySelectorAll('button.ka')];return `modal hidden ${M.hidden} · Q ${Q.length} ${Q[0]&&Q[0].t} · button.ka ${B.length} · kopav ${M.querySelectorAll('.kopav').length} · vis ${B.filter(b=>b.getClientRects().length).length} · cls ${B.slice(0,2).map(b=>b.className).join('|')} · ring ${document.querySelectorAll('.kring-wrap,.kri').length}`});console.log(`${tag} ${id}: 0 person cards on screen — ${D}`);continue}
   for(const c of R){cards++;ok(c.up<=1&&c.dn<=1&&c.l<=1&&c.fw<=c.aw+1&&!c.hit.length,`${tag} ${id} «${c.t}» [${c.fr}]: frame ${c.fw} px in a ${c.aw} px slot, bleeds top ${c.up} · bottom ${c.dn} · left ${c.l} px; covers ${c.hit.length?c.hit.join(' | '):'nothing'}`)}
   await p.evaluate(()=>{try{Q.length=0;closeModal()}catch(e){}document.getElementById('modal').hidden=true})}
  ok(!errs.length,`${tag} page errors ${errs.length} ${errs.slice(0,2).join(' | ')}`);await ctx.close()}
 ok(cards>0,`person cards measured: ${cards}`);
 await b.close();let f=0;for(const [c,m] of out){if(!c||process.env.V)console.log((c?'PASS ':'FAIL ')+m);if(!c)f++}
 console.log(`KIT-FRAME-BLEED${KMUT?' (KMUT)':''}: ${f?'FAIL '+(out.length-f)+'/'+out.length:'ALL OK '+out.length} · cards ${cards}`);process.exit(f?1:0)})();
