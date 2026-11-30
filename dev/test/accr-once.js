/* ACCR-ONCE (E2-EXCESS, N6 OD L2893): «Đủ chứng cứ tố giác <tên>» = ONE notice per consort+charge while the charge stays full, even when its road is locked for a while (busy buổi); again only after spent/lost.
   Before (LIVE 5b9b9830): every lock → unlock raised it again (robot lives: 28–72 times a life for one person). usage: node dev/test/accr-once.js <url> [W] [H]  → exit 1 on FAIL.
   Setup copied from ACCUSE-READY test (review/accuse-ready, KIT §10.1): she holds 1 piece then a full charge on a consort she met → card chip «Chứng cứ M/N ›» / «Đủ chứng cứ tố giác ›»,
   evidence panel (disabled reason, no hand overlap), one notice, Hành sự «Tố giác» card on top → tap → panel → «Tố giác» real tap → the accused falls; law 1 NPC gate = chOK.
   usage: node dev/test/accuse-ready.js <url> [W] [H] [outdir] [tag] → JSON + "errs". */
const {chromium}=require('playwright');const [,,URL,W='1180',H='820',OUT='.',TAG='br']=process.argv;const sleep=t=>new Promise(r=>setTimeout(r,t));
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:+W,height:+H},serviceWorkers:'block'});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));await p.goto(URL,{waitUntil:'domcontentloaded'});for(let i=0;i<300;i++){if(await p.evaluate(()=>typeof start==='function'&&!!window.__ctmBuilt).catch(()=>false))break;await sleep(300)}
 await p.evaluate(()=>{window.__bot=1;window.__awoff=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();for(let i=0;i<60&&isSrv();i++)start();window.__nlInner=0;quiet=false});await sleep(1500);
 const clean=async()=>{for(let k=0;k<3;k++){await p.evaluate(()=>{Q.length=0;closeModal();document.querySelectorAll('#kroul,#kroulw,#kload,#kboot,#klife,.kroul,.kmov').forEach(e=>e.remove())});await sleep(300)}};
 const R={};
 const su=await p.evaluate(()=>{S.rank=3;const L=liveRivals(true).filter(x=>!x.queen&&!x.out&&!sameHouse(S,x)&&x.rank<5);const v=L[0],w=L[1];
  v.wrongs=[];deedAdd(v,"poison",w,2,`bỏ độc vào điểm tâm của ${w.name}`);S.met=S.met||{};S.met[v.id]=S.turn;try{k61Know(v,"",true,2)}catch(e){};S.bac=500;evA(S,v,1);return {v:v.id,vn:v.name,i:rivals.indexOf(v),w:w.id}});
 await clean();
 const card=async(tag)=>{await p.evaluate(()=>{Q.length=0;closeModal();tab='rv';render()});await sleep(700);await p.evaluate(()=>{Q.length=0;closeModal()});await sleep(300);
  const sn=await p.evaluate(id=>shortN(RV(id).name),su.v);const f=p.locator('.pstrip .pface',{hasText:sn});const fc=await f.count();
  if(fc){const pi=await f.first().getAttribute('data-pi');await p.evaluate(pi=>{PG.rv=+pi;render()},pi);await sleep(700);await p.evaluate(()=>{Q.length=0;closeModal()});await sleep(300)}else{const pv=await p.locator('.pstrip').first().innerText().catch(()=>'nostrip');console.log('no face for',sn,'strip:',pv.replace(/\s+/g,' ').slice(0,200))}
  return p.evaluate(()=>[...document.querySelectorAll('[data-kev]')].filter(e=>e.offsetParent).map(e=>e.className+' | '+e.innerText))};
 R.partialChip=await card();
 await p.evaluate(id=>{Q.length=0;closeModal();kitEvidencePanel(RV(id))},su.v);await sleep(1000);
 R.partialPanel=await p.evaluate(()=>[...document.querySelectorAll('#modal [data-kevact]')].map(b=>(b.disabled?'[off] ':'')+b.innerText.replace(/\s+/g,' ').slice(0,110)));
 
 R.overlap=await p.evaluate(()=>{const o=[...document.querySelectorAll('#modal [data-kevact]')].map(b=>b.getBoundingClientRect());const rows=[...document.querySelectorAll('#modal .kevs > *')].map(b=>b.getBoundingClientRect());let n=0;for(const a of o)for(const r of rows)if(a.left<r.right&&a.right>r.left&&a.top<r.bottom&&a.bottom>r.top)n++;return n});
 // fill the charge
 R.fill=await p.evaluate(id=>{const v=RV(id);for(let i=0;i<8&&!accOK(S,v);i++)evA(S,v,1);Q.length=0;closeModal();render();return {ok:accOK(S,v),ev:evG(S,v)}},su.v);await sleep(600);
 R.cycles=await p.evaluate(id=>{const v=RV(id);let n=0;const k0=kitNotice;kitNotice=function(s){if(s&&/^accr:/.test(String(s.id||"")))n++;return k0.apply(this,arguments)};
  const r0=accrRoad;const out=[];accrSync(true);out.push(n);
  for(let i=0;i<5;i++){accrRoad=x=>({k:"accuse",why:"đang bận"});accrSync(true);accrRoad=r0;accrSync(true);out.push(n)}
  const c0=chReady;chReady=()=>null;accrSync(true);chReady=c0;accrSync(true);out.push(n);
  /* best charge moves between two full charges (robot F11 2/2–2/6: theft ↔ vu oan): each charge noticed once, no ping-pong */
  {const c1=chReady;let f=0;chReady=function(h,t,c){if(t&&t.id===id)return c?c:(f?"chX":"chY");return c1.apply(this,arguments)};const chN0=window.chName;window.chName=c=>/^ch[XY]$/.test(c)?c:chN0(c);
   const n0=n;for(let i=0;i<6;i++){f=i%2;accrSync(true)}out.push(n-n0);chReady=c1;window.chName=chN0}
  kitNotice=k0;return out},su.v);
 const c=R.cycles;const once=c[5]===c[0]&&c[0]<=1,again=c[6]===c[5]+1;
 console.log(JSON.stringify(R));console.log('errs',JSON.stringify(errs));
 console.log((once?'ok  ':'FAIL')+' lock/unlock ×5 raises no new notice',c.slice(0,6).join(','));
 console.log((again?'ok  ':'FAIL')+' spent/lost then full again raises it once more',c[5]+'→'+c[6]);
 const pp=c[7]<=2;console.log((pp?'ok  ':'FAIL')+' best charge A↔B ×6: at most one notice per charge',c[7]);const pass=once&&again&&pp&&!errs.length;console.log(pass?'ACCR-ONCE PASS':'ACCR-ONCE FAIL');await b.close();process.exit(pass?0:1)})().catch(e=>{console.error(e);process.exit(1)});
