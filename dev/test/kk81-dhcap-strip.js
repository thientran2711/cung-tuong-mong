/* kk81-dhcap-strip (KK81, MAIN 192 / KK80 look 28/11, laws 9 + 10 + 11): the caption plate on a dialog's event picture (jdh kitDhCap: title · rank · name ·
   «(ta)») stays INSIDE the picture. When the options squeeze the picture to a strip (Fold «Chọn người theo hầu»: 46 px), the 4-line plate (69 px) stood out
   over the dialog head and the picture → K-DH-CAP-STRIP: a plate taller than its picture goes on ONE line (.kdhcap1). Family: every picker dialog with a
   picture plate (entpick, spy, evpick, itarget, plantsv, gift — the kit-frame-bleed list — + the title dialog «Danh hiệu mới / lên bậc», kitDhCap's own), Fold 755x1000 + iPad 1180x820: plate rect ⊂ picture rect.
   usage: node dev/test/kk81-dhcap-strip.js [root] [shotdir]   MUTATE=1: the one-line rule undone (LIVE 51a310e2 look) → Fold entpick FAIL. */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const ROOT=path.resolve(process.argv[2]||path.join(__dirname,'../..'));const SHOT=process.argv[3]||'';
const SAVETXT=fs.readFileSync(path.join(ROOT,'dev/handover/fixtures/save-growth/y05-ncBtuc-035.json'),'utf8');
let bad=0;const ok=(c,m,x)=>{if(!c)bad++;console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined&&!c?' '+JSON.stringify(x).slice(0,300):''))};const T=[];
const PICK=[["entpick",()=>{for(let i=0;i<10;i++){try{j95sync(false,true)}catch(e){}if(j95sEntAsk(1))return true;Q.length=0;window.__nlInner=1;let g=0;do{start();g++}while(isSrv()&&g<30);window.__nlInner=0;Q.length=0}return false}],
 ["spy",()=>{spyPick(0);return true}],["evpick",()=>{pushDil(mkP("evpick",{ix:0}),"Tập chứng cứ");return true}],["itarget",()=>{const k=Object.keys(IT)[0];pushDil(mkP("itarget",{k,ix:0}),"Dùng đồ");return true}],
 ["dhnew",()=>{const k=Object.keys(S.dh||{}).find(k=>{try{return !!dhObj(S,k)}catch(e){return false}});if(!k)return false;dhNotice(k);return true}],
 ["plantsv",()=>{pushDil(mkP("plantsv",{}),"Cài người");return true}],["gift",()=>{const ix=S.inv.findIndex(e=>e&&!e.h);if(ix<0)return false;const d=giftDialog(ix);if(!d)return false;pushDil(d,"Tặng quà");return true}]];
(async()=>{const b=await chromium.launch();
 for(const [W,H,dev] of [[755,1000,'Fold'],[1180,820,'iPad']]){const ctx=await b.newContext({viewport:{width:W,height:H},hasTouch:true});const p=await ctx.newPage();p.setDefaultTimeout(240000);const pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,160)));
  await p.route(u=>/^https?:/.test(u.href)&&!/ctm-img|localhost/.test(u.href),r=>r.abort());
  await p.goto('file://'+path.join(ROOT,'dev/index.html'),{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&!!window.__ctmBuilt,null,{timeout:240000});await p.waitForTimeout(3000);
  await p.evaluate(t=>{try{localStorage.clear()}catch(e){}try{localStorage.setItem('ctm-notes-seen',CTM_NOTES_UI.list[0].id)}catch(e){}try{REC.tour='done';REC.asked=1;saveRec()}catch(e){}localStorage.setItem(SK(3),t);SLOT=3;const d=loadSlot(3);quiet=true;d.tab='act';deser(d);quiet=false;
   document.getElementById('title').hidden=true;try{deal()}catch(e){}if(S.mg)S.mg=null;try{S.tutTour=1;coachOff&&coachOff()}catch(e){}Q.length=0;document.getElementById('modal').hidden=true;render();try{S.inv.push({k:"tramngoc",from:"me"})}catch(e){}},SAVETXT);
  await p.waitForTimeout(3000);
  if(process.env.MUTATE)await p.evaluate(()=>{const st=document.createElement('style');st.textContent='.ksz3 :is(.k3ev,.k3mpic)>.kt3.kdhcap.kdhcap1{display:block!important;bottom:8px!important;transform:translateX(-50%)!important;white-space:normal!important}.ksz3 :is(.k3ev,.k3mpic)>.kt3.kdhcap.kdhcap1 .knr{display:flex!important;flex-direction:column!important}';document.head.appendChild(st)});
  await p.evaluate(()=>{document.querySelectorAll('.kfgain,#kload,#kroul,#kroulw,#klife,.kroul,#dawn,#kdaytc,.kmov,#rtoast,#kprevov,.kri').forEach(e=>e.remove());Q.length=0;try{closeModal()}catch(e){}});
  for(const [id,open] of PICK){const r0=await p.evaluate(open=>{Q.length=0;window.__kriOff=1;window.__kringOff=1;try{const r=eval("("+open+")")();showModal();return !!r}catch(e){return "ERR "+e.message}},open.toString());
   await p.waitForTimeout(2000);
   const m=await p.evaluate(()=>{const c=document.querySelector('#modal:not([hidden]) .kdhcap');if(!c||!c.getClientRects().length)return null;const ev=c.parentElement,a=c.getBoundingClientRect(),e=ev.getBoundingClientRect();
    return{c:[a.left,a.top,a.width,a.height].map(Math.round),ev:[e.left,e.top,e.width,e.height].map(Math.round),inside:a.top>=e.top-1&&a.bottom<=e.bottom+1&&a.left>=e.left-1&&a.right<=e.right+1,one:c.classList.contains('kdhcap1'),txt:c.textContent.replace(/\s+/g,' ').trim().slice(0,60)}});
   if(SHOT&&m)await p.screenshot({path:`${SHOT}/dhcap-${dev}-${id}.png`});
   if(r0!==true||!m){T.push([dev,id,'-','-','no plate / not opened ('+r0+')']);}
   else{T.push([dev,id,m.ev[3],m.c[3],m.inside?(m.one?'inside · one line':'inside'):'OUT']);ok(m.inside,`${dev} ${id}: plate «${m.txt}» inside its picture (pic h ${m.ev[3]}, plate h ${m.c[3]}${m.one?', one line':''})`,m)}
   await p.evaluate(()=>{Q.length=0;try{closeModal()}catch(e){}document.getElementById('modal').hidden=true});await p.waitForTimeout(400)}
  ok(!pe.length,`${dev}: no page error`,pe.slice(0,3));await ctx.close()}
 console.log('\n| device | dialog | picture h | plate h | |\n|---|---|---|---|---|\n'+T.map(r=>'| '+r.join(' | ')+' |').join('\n'));
 await b.close();console.log(bad?`FAIL ${bad}`:'ALL OK');process.exit(bad?1:0)})();
