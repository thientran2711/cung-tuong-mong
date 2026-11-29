/* KPANEL REACH (E-KPANEL-FIX, PLAY-STOPPER E-FS2 29/11: world cards «Lễ Phật đản» / «Thái hậu bệnh nặng» / «Cấm cung giới nghiêm» drawn as
   `dlg kpsc [kgiftdlg] kpanel` with no fit classes, options 330+ px below the screen, nothing scrolls = soft-lock). Checks, at each size, BOTH orders:
   A  gift dialog (Tặng quà, giftpick) → real ✕ → world card (wc-thb-001, built by the game's own WC_X.wcCast / wcCard, opened with real taps):
      (1) the card never carries the gift marker kgiftdlg (jgift clears it before every paint);
      (2) a healthy card is not touched by the guard (no .kdreach, the options reach by their own scroller);
      (3) E-FS2 state forced on the open card (fit classes gone, the body made non-scrolling): within the guard's watch EVERY option is reached
          with the real mouse wheel over the panel (elementFromPoint hits it) — KIT 32.5d kitDlgReach;
      (3c) RV-197c: B KHDLG state — options ON screen but clipped by a 0-height .k3right (no tap reaches them): same check.
      (3b) the exact E-FS2 ipad-14 dlgDom state (options inside a div.k3right with inline max-height 0, #mb at its end): same check.
      Both forced states are first proven dead ends (0 options hit, nothing scrolls) in the same tick, before any guard pass.
      Healthy dialogs (gift dialog, kdscroll world card) keep their classes and option rects exactly over the guard's watch.
   B  world card first → gift dialog (must still carry kgiftdlg: the gift look is kept) → ✕ → the same card again: (1)(2) again.
   MUTATE: drop the jgift clear → (1) FAILS; drop kitDlgReach → (3) + (3b) FAIL.
   C  KPR_SAVE=<dump.json>: a healthy kstage hand dealing with normal motion (CPU ×4, 3 loads) keeps KIT_REACH 0 (E-KPANEL-RV #1).
   usage: [KPR_SAVE=<dump.json>] node dev/test/kpanel-reach.js <url> [WxH,...]   default 1180x820,755x1000   (exit 1 on any FAIL) */
const {chromium}=require('playwright');const [,,URL,SIZES]=process.argv;const sleep=t=>new Promise(r=>setTimeout(r,t));
const VPS=(SIZES||'1180x820,755x1000').split(',');
(async()=>{const b=await chromium.launch();let bad=0;const rows=[];
 const fail=(sz,what,info)=>{bad++;rows.push(`FAIL ${sz} ${what} ${info||''}`)},pass=(sz,what,info)=>rows.push(`ok   ${sz} ${what} ${info||''}`);
 for(const sz of VPS){const [W,H]=sz.split('x').map(Number);const errs=[];
  const ctx=await b.newContext({viewport:{width:W,height:H},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});
  const p=await ctx.newPage();p.setDefaultTimeout(60000);p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  await p.goto(URL,{waitUntil:'domcontentloaded'});await p.addStyleTag({content:'#kroul,#kroulw,.kroul,#krottip{display:none!important}'});
  await p.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function'&&typeof kitDlgReach==='function'&&window.WC_X,null,{timeout:180000});await sleep(2500);
  await p.evaluate(()=>{const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;for(let i=0;i<60;i++){try{nlNew()}catch(e){}start();if(!isSrv())break}});
  await sleep(2500);
  /* the fresh-life cover (.modal.kload klife) can still sit over the board: wait for it to leave (test setup only) */
  for(let i=0;i<20;i++){if(!(await p.evaluate(()=>[...document.querySelectorAll('.modal.kload')].some(e=>e.getClientRects().length&&getComputedStyle(e).display!=='none'))))break;await sleep(1000)}
  await p.evaluate(()=>document.querySelectorAll('.modal.kload').forEach(e=>e.remove()));
  const st=()=>p.evaluate(()=>{const M=document.getElementById('modal'),d=M&&M.querySelector('.dlg');return {open:!!M&&!M.hidden,cls:d?d.className:'',pid:Q[0]&&Q[0].pid,t:Q[0]&&Q[0].t,n:Q.length}});
  const clearQ=()=>p.evaluate(()=>{Q.length=0;try{showModal()}catch(e){}});
  const gift=async()=>{await clearQ();const r=await p.evaluate(()=>{try{if(window.kitRing&&kitRing.cur)kitRing.close(true)}catch(e){}/* the place ring of the fresh start covers the title bar on the Fold (test state, not this bug) */if(!S.inv.some(e=>e&&!e.wk))S.inv.push({k:'tramoc',from:'test'});const ix=S.inv.findIndex(e=>e&&!e.wk);pushDil(mkP('giftpick',{ix}),'Tặng quà');render();return ix});await sleep(1200);return r};
  const closeX=async()=>{for(let i=0;i<4;i++){const x=await p.evaluate(()=>{const b=document.querySelector('#modal:not([hidden]) .kit-x');if(!b)return null;const q=b.getBoundingClientRect();const e=document.elementFromPoint(q.x+q.width/2,q.y+q.height/2);return [q.x+q.width/2,q.y+q.height/2,e&&(e.tagName+'.'+e.className).slice(0,60),document.getElementById('modal').className]});if(process.env.KPR_DBG)console.log('x try',i,JSON.stringify(x));if(!x)break;
   /* Fold: a picker modal is shown as the kit ring (jkring modalRing, #modal kring-held under it): close it the ring's way (its onClose taps the ✕) */
   if(/kring-band|kring/.test(x[2]||'')){await p.evaluate(()=>{try{kitRing.close()}catch(e){}});await sleep(900);if(!(await p.evaluate(()=>Q[0]&&Q[0].pid==='giftpick')))return true;continue}
   await p.mouse.click(x[0],x[1]);await sleep(900);if(!(await p.evaluate(()=>Q[0]&&Q[0].pid==='giftpick')))return true}
   return !(await p.evaluate(()=>Q[0]&&Q[0].pid==='giftpick'))};
  /* the world card: same builder the game's flush uses; the opening scene is tapped through for real */
  const card=async()=>{const r=await p.evaluate(()=>{const X=window.WC_X;const sd=X.WC.thb.find(s=>s.id==='wc-thb-001');const w={id:900001,k:'thb',x:{st:2},cause:''};const c=X.wcCast(sd,w);if(!c)return 'cast fail';w.x.wc=c;const m=X.wcCard(w);if(!m)return 'card fail';m.__kpr=1;Q.unshift(m);render();return 'ok'});
   if(r!=='ok')return r;
   for(let i=0;i<30;i++){await sleep(700);const s=await p.evaluate(()=>{const M=document.getElementById('modal');const d=M&&!M.hidden&&M.querySelector('.dlg');const on=!!(d&&Q[0]&&Q[0].__kpr&&!d.classList.contains('kscn-box')&&d.querySelector('button.opt[data-m]'));
     if(on)return {on};const bx=[...document.querySelectorAll('.kscn-box,.kscn,.dlg')].filter(x=>x.getClientRects().length).pop();if(!bx)return {on:false};const q=bx.getBoundingClientRect();return {on:false,tap:[q.x+q.width/2,Math.min(q.y+q.height-20,innerHeight-10)]}});
    if(s.on){await sleep(900);return 'ok'}if(s.tap)await p.mouse.click(s.tap[0],s.tap[1])}return 'card not shown'};
  /* every enabled option hit by elementFromPoint at some moment while the real wheel scrolls the panel */
  const reach=async()=>{const seen=new Set();let n=0;
   for(let i=0;i<14;i++){const g=await p.evaluate(()=>{const d=document.querySelector('#modal .dlg');const B=[...d.querySelectorAll('button.opt[data-m]')].filter(b=>!b.disabled&&!b.hidden&&b.getClientRects().length);const P=d.getBoundingClientRect();
     const hit=B.map((b,i)=>{const r=b.getBoundingClientRect();const y=r.top+Math.min(r.height/2,24),x=r.left+r.width/2;if(y<0||y>innerHeight)return -1;const e=document.elementFromPoint(x,y);return e&&(e===b||b.contains(e))?i:-1}).filter(i=>i>=0);
     return {n:B.length,hit,P:[P.left+P.width/2,Math.max(P.top,0)+Math.min(P.height,innerHeight)/2]}});n=g.n;g.hit.forEach(i=>seen.add(i));if(seen.size>=n)break;
    await p.mouse.move(g.P[0],g.P[1]);await p.mouse.wheel(0,i<7?300:-300);await sleep(250)}
   return {n,seen:seen.size}};
  /* «untouched»: the guard may only ever add .kdreach — on a healthy dialog the dialog classes and every option's rect stay exactly the same over the guard's watch */
  const snap=()=>p.evaluate(()=>{const d=document.querySelector('#modal .dlg');return JSON.stringify([d.className,[...d.querySelectorAll('button.opt')].map(b=>{const r=b.getBoundingClientRect();return [Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)]})])});
  const untouched=async(tag)=>{const a=await snap();await sleep(1800);const b2=await snap();if(a!==b2||/kdreach/.test(b2))fail(sz,tag+' healthy dialog untouched by the guard',a.slice(0,160)+' → '+b2.slice(0,160));else pass(sz,tag+' healthy dialog untouched by the guard')};
  const check=async(tag)=>{const s=await st();if(/kgiftdlg/.test(s.cls))fail(sz,tag+' (1) card carries kgiftdlg',s.cls);else pass(sz,tag+' (1) no kgiftdlg',s.cls);
   await untouched(tag+' (2) card');
   const R=await reach();if(R.seen<R.n)fail(sz,tag+' healthy card options reach',`${R.seen}/${R.n}`);else pass(sz,tag+' healthy card options reach',`${R.seen}/${R.n}`)};
  try{
   /* ---- order A ---- */
   await gift();let s=await st();if(s.pid!=='giftpick'||!/kgiftdlg/.test(s.cls))fail(sz,'A gift dialog open + decorated',JSON.stringify(s));else pass(sz,'A gift dialog open + decorated');
   await untouched('A (2) gift dialog');
   if(!(await closeX()))fail(sz,'A ✕ closes the gift dialog');
   let r=await card();if(r!=='ok'){fail(sz,'A world card shown',r)}else{await check('A');
    /* (3) the E-FS2 state: fit classes gone + the body does not scroll */
    const pre=await p.evaluate(()=>{const d=document.querySelector('#modal .dlg');d.className='dlg kpsc kpanel';const mb=document.getElementById('mb');mb.style.overflow='hidden';mb.scrollTop=0;const o=mb.querySelector('.opts');if(o){o.style.overflow='visible';o.style.maxHeight='none'}
     /* same tick (before any guard pass): which options can be hit at all, and does anything inside the dialog still scroll */
     const B=[...d.querySelectorAll('button.opt[data-m]')].filter(b=>!b.disabled&&!b.hidden&&b.getClientRects().length);const seen=B.filter(b=>{const r=b.getBoundingClientRect();const y=r.top+Math.min(r.height/2,24);if(y<0||y>innerHeight)return false;const e=document.elementFromPoint(r.left+r.width/2,y);return e&&(e===b||b.contains(e))}).length;
     const sc=[d,...d.querySelectorAll('*')].some(e=>/auto|scroll/.test(getComputedStyle(e).overflowY)&&e.scrollHeight>e.clientHeight+2&&e.querySelector('button.opt'));return {n:B.length,seen,sc}});
    await sleep(1800);const s3=await st();const R=await reach();
    if(R.seen<R.n)fail(sz,'A (3) E-FS2 state: options reachable',`${R.seen}/${R.n} (before guard ${pre.seen}/${pre.n} hit) cls=${s3.cls}`);else pass(sz,'A (3) E-FS2 state: options reachable',`${R.seen}/${R.n} (before guard ${pre.seen}/${pre.n}) cls=${s3.cls}`);
    if(pre.seen>=pre.n||pre.sc)fail(sz,'A (3) forced E-FS2 state is a real dead end before the guard',JSON.stringify(pre));else pass(sz,'A (3) forced E-FS2 state is a real dead end before the guard',JSON.stringify(pre))}
   /* (3b) the E-FS2 ipad-14 state (dlgDom dump, build 695be59a02cd): live-frame leftovers without their classes — the option list inside a
      div.k3right with inline max-height 0 / overflow auto at the bottom of #mb, #mb scrolled to its end */
   await clearQ();r=await card();if(r!=='ok')fail(sz,'A3b world card shown',r);else{
    const pre=await p.evaluate(()=>{const d=document.querySelector('#modal .dlg');d.className='dlg kpsc kpanel';const mb=document.getElementById('mb');const o=mb.querySelector('.opts');
     const R=document.createElement('div');R.className='k3right';R.style.maxHeight='0px';R.style.overflow='auto';mb.appendChild(R);R.appendChild(o);mb.scrollTop=mb.scrollHeight;
     const B=[...d.querySelectorAll('button.opt[data-m]')].filter(b=>!b.disabled&&!b.hidden&&b.getClientRects().length);const seen=B.filter(b=>{const r=b.getBoundingClientRect();const y=r.top+Math.min(r.height/2,24);if(y<0||y>innerHeight)return false;const e=document.elementFromPoint(r.left+r.width/2,y);return e&&(e===b||b.contains(e))}).length;
     return {n:B.length,seen,k3h:R.clientHeight,k3sh:R.scrollHeight}});
    if(pre.seen>0||pre.k3h>0)fail(sz,'A (3b) ipad-14 state is a real dead end before the guard',JSON.stringify(pre));else pass(sz,'A (3b) ipad-14 state is a real dead end before the guard',JSON.stringify(pre));
    await sleep(1800);const R=await reach();const s4=await st();if(R.seen<R.n)fail(sz,'A (3b) ipad-14 state: options reachable',`${R.seen}/${R.n} cls=${s4.cls}`);else pass(sz,'A (3b) ipad-14 state: options reachable',`${R.seen}/${R.n} cls=${s4.cls}`)}
   /* (3c) RV-197c — the B KHDLG state (pun-ipad-17 «Cung nữ bị ức hiếp», kszlive khdlg): the option list ON screen but inside a .k3right left at
      height 0 (overflow hidden) → its rects lie inside the screen, yet no tap reaches them (elementFromPoint = .k3body / the dialog) */
   await clearQ();r=await card();if(r!=='ok')fail(sz,'A3c world card shown',r);else{
    const pre=await p.evaluate(()=>{const d=document.querySelector('#modal .dlg');d.className='dlg kpsc kpanel';const mb=document.getElementById('mb');mb.style.overflow='hidden';const o=mb.querySelector('.opts');
     const R=document.createElement('div');R.className='k3right';R.style.cssText='height:0;max-height:0;overflow:hidden';mb.insertBefore(R,mb.firstChild);R.appendChild(o);mb.scrollTop=0;
     /* like the B dump: every option that stays lies INSIDE the panel (an option past the panel's foot would fire the guard on its own) */{const Pb=d.getBoundingClientRect().bottom;[...d.querySelectorAll('button.opt[data-m]')].forEach(b=>{if(b.getBoundingClientRect().bottom>Pb-8)b.hidden=true})}
     const B=[...d.querySelectorAll('button.opt[data-m]')].filter(b=>!b.disabled&&!b.hidden&&b.getClientRects().length);const on=B.filter(b=>{const q=b.getBoundingClientRect();const y=q.top+Math.min(q.height/2,24);return y>=0&&y<=innerHeight}).length;
     const seen=B.filter(b=>{const q=b.getBoundingClientRect();const y=q.top+Math.min(q.height/2,24);if(y<0||y>innerHeight)return false;const e=document.elementFromPoint(q.left+q.width/2,y);return e&&(e===b||b.contains(e))}).length;
     return {n:B.length,on,seen,k3h:R.clientHeight}});
    if(pre.seen>0||pre.on<1)fail(sz,'A (3c) KHDLG clipped state is a real dead end with options on screen',JSON.stringify(pre));else pass(sz,'A (3c) KHDLG clipped state is a real dead end with options on screen',JSON.stringify(pre));
    await sleep(3500);const R=await reach();const s5=await st();if(R.seen<R.n)fail(sz,'A (3c) KHDLG clipped state: options reachable',`${R.seen}/${R.n} cls=${s5.cls}`);else pass(sz,'A (3c) KHDLG clipped state: options reachable',`${R.seen}/${R.n} cls=${s5.cls}`)}
   /* ---- order B ---- */
   await clearQ();r=await card();if(r!=='ok')fail(sz,'B world card shown',r);else await check('B1');
   await gift();s=await st();if(s.pid!=='giftpick'||!/kgiftdlg/.test(s.cls))fail(sz,'B gift dialog keeps its look (kgiftdlg)',JSON.stringify(s));else pass(sz,'B gift dialog keeps its look (kgiftdlg)');
   await untouched('B gift dialog');
   if(!(await closeX()))fail(sz,'B ✕ closes the gift dialog');
   r=await card();if(r!=='ok')fail(sz,'B world card shown again',r);else await check('B2');
  }catch(e){fail(sz,'exception',e.message.slice(0,200))}
  if(errs.length)fail(sz,'page errors',errs.slice(0,3).join(' | '));
  await ctx.close()}
 /* C  (E-KPANEL-RV #1) a HEALTHY kstage hand dealing its cards with NORMAL motion (cards start off-screen) never fires the guard:
       KPR_SAVE=<robot dump .json with ls> (e.g. the E-FS2 ipad-14 dump on the handover branch) — the save is resumed, the scene tapped through,
       and each kstage hand that opens is watched ~3 s at CPU ×4 for 3 loads per size: KIT_REACH must stay 0. MUTATE: the single-look guard fires. */
 if(process.env.KPR_SAVE){const D=JSON.parse(require('fs').readFileSync(process.env.KPR_SAVE,'utf8'));
  for(const sz of VPS){const [W,H]=sz.split('x').map(Number);let hands=0,fired=0;
   for(let run=0;run<3;run++){const ctx=await b.newContext({viewport:{width:W,height:H},serviceWorkers:'block'});
    await ctx.addInitScript(ls=>{if(!sessionStorage.getItem('__inj')){localStorage.clear();for(const k in ls)localStorage.setItem(k,ls[k]);sessionStorage.setItem('__inj','1')}},D.ls);
    const p=await ctx.newPage();p.setDefaultTimeout(60000);
    try{await p.goto(URL,{waitUntil:'load'});await sleep(3000);
     for(let i=0;i<40;i++){if(!(await p.evaluate(()=>{const k=document.getElementById('kload');return !!k&&!k.hidden&&getComputedStyle(k).display!=='none'})))break;await sleep(1500)}
     const tapRe=async re=>{const r=await p.evaluate(src=>{const R=new RegExp(src);const x=[...document.querySelectorAll('button')].find(e=>e.offsetParent&&R.test(e.innerText.replace(/\s+/g,' ')));if(!x)return null;const q=x.getBoundingClientRect();return [q.x+q.width/2,q.y+q.height/2]},re);if(r){await p.mouse.click(r[0],r[1]);return true}return false};
     for(let i=0;i<12;i++){if(await p.evaluate(()=>typeof S!=='undefined'&&S&&S.inv&&!document.getElementById('modal').classList.contains('kptitle')))break;for(const re of ['^Tiếp tục kiếp này','^Chơi một mình'])if(await tapRe(re))break;await sleep(2000)}
     const cdp=await ctx.newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
     let got=0;for(let i=0;i<25&&!got;i++){const k=await p.evaluate(()=>{const M=document.getElementById('modal');const d=M&&!M.hidden&&M.querySelector('.dlg');if(d&&d.classList.contains('kstage')&&d.querySelector('button.opt'))return {hand:1};
       const bx=[...document.querySelectorAll('.kscn-box,.kscn')].filter(x=>x.getClientRects().length).pop();if(!bx)return {};const q=bx.getBoundingClientRect();return {tap:[q.x+q.width/2,Math.min(q.y+q.height-20,innerHeight-10)]}});
      if(k.hand){/* watch the deal */await sleep(3200);const n=await p.evaluate(()=>window.KIT_REACH||0);got=1;hands++;fired+=n?1:0;break}if(k.tap)await p.mouse.click(k.tap[0],k.tap[1]);await sleep(900)}
    }catch(e){rows.push(`note ${sz} C load ${run}: ${e.message.slice(0,120)}`)}
    await ctx.close()}
   if(!hands)fail(sz,'C kstage hand from the save shown (normal motion)','no hand opened');else if(fired)fail(sz,'C healthy kstage hand mid-deal: guard never fires',`${fired}/${hands} loads fired`);else pass(sz,'C healthy kstage hand mid-deal: guard never fires',`0/${hands} loads`)}}
 else rows.push('note C (kstage hand, normal motion) skipped: set KPR_SAVE=<robot dump .json>');
 await b.close();console.log(rows.join('\n'));console.log(bad?`KPANEL-REACH: ${bad} FAIL`:'KPANEL-REACH: PASS');process.exit(bad?1:0)})();
