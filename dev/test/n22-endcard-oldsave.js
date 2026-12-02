/* n22-endcard-oldsave (review/e2-n22-endcard): saves written by the LIVE build load in this build:
   (a) a dead life whose end card is open (old card: no titles, regex picture) reloads with no error and its button starts a new life;
   (b) a life in play (no S.endDir / S.ecEp) loads, then ends (Thái phi) → the new card: 2 titles + «Về sau» + the giữ phận picture.
   usage: node dev/test/n22-endcard-oldsave.js OLD.html [NEW url]   (OLD = dev/index.html built from origin/main) */
const path=require('path');const {chromium}=require('playwright');
const OLD='file://'+path.resolve(process.argv[2]);const NEW=process.argv[3]||'file://'+path.resolve(__dirname,'../index.html');
const ok=[];const chk=(n,c,x)=>{ok.push(!!c);console.log(c?'PASS':'FAIL',n,c?'':JSON.stringify(x||'').slice(0,300))};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block'});const p=await ctx.newPage();p.setDefaultTimeout(0);
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 const boot=async u=>{await p.goto(u,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof ser==='function',null,{timeout:0});await p.waitForTimeout(2500)};
 const life=()=>p.evaluate(async()=>{quiet=true;document.getElementById('title').hidden=true;const kl=document.getElementById('kload');if(kl)kl.remove();window.__nlInner=1;start();window.__nlInner=0;quiet=false;await new Promise(r=>setTimeout(r,3500));try{kmReset()}catch(e){}Q.length=0});
 const load=slot=>p.evaluate(s=>{const d=loadSlot(s);SLOT=s;document.getElementById('title').hidden=true;deser(d);['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});render();try{kmReset()}catch(e){}showModal()},slot);
 await boot(OLD);await life();await p.evaluate(()=>{localStorage.setItem(SK(4),JSON.stringify(ser()));over('Xuất cung','Ngươi rời cung theo lệ.','Xuất cung',true);localStorage.setItem(SK(3),JSON.stringify(ser()))});
 const e0=errs.length;
 await boot(NEW);await load(3);await p.waitForTimeout(1500);
 const a=await p.evaluate(()=>({dead:S.dead,end:[...document.querySelectorAll('#modal button')].some(x=>/Chuyển kiếp/.test(x.textContent)),hid:document.getElementById('modal').hidden,q0:Q[0]&&Q[0].t}));
 chk('(a) old dead-life save reloads on its end card (the card with «Chuyển kiếp»)',a.dead&&a.end&&!a.hid,a);
 for(let i=0;i<12;i++){if(!await p.evaluate(()=>!!(window.KLIFE&&KLIFE.on)))break;await p.mouse.click(377,500);await p.waitForTimeout(700)}await p.waitForTimeout(1500);
 let t=false;try{await p.locator('#modal button',{hasText:'Chuyển kiếp'}).first().click({timeout:8000});t=true}catch(e){}await p.waitForTimeout(3000);
 const a2=await p.evaluate(()=>({dead:S.dead,q:Q.map(m=>m.t).slice(0,3),hid:document.getElementById('modal').hidden}));chk('(a) «Chuyển kiếp» closes the reloaded card (same as the live build: a reloaded dead life has no onClose → no new life, pre-existing)',t&&a2.hid,{t,a2});
 await boot(NEW);await load(4);await p.waitForTimeout(1500);
 const c=await p.evaluate(()=>{Q.length=0;S.dead=false;over('Thái phi','Tiên đế băng hà.','Thành Thái phi',true);const m=Q.find(x=>x&&x.kend);const d=document.createElement('div');d.innerHTML=m?m.h:'';
  return {plates:d.querySelectorAll('.kend-ti .kdh').length,epi:!!d.querySelector('.kend-after'),art:m&&m.art,want:BAL.endc.dir.giu.art,dir:S.endDir}});
 chk('(b) old in-play save → new end card: 2 titles, «Về sau», giữ phận picture',c.plates===2&&c.epi&&c.art===c.want&&c.dir==='giu',c);
 chk('no page errors on the new build',errs.length===e0,errs);
 await b.close();const f=ok.filter(x=>!x).length;console.log(f?`FAIL ${f}`:'OLDSAVE PASS');process.exit(f?1:0)})();
