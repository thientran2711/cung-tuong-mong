/* d-ps-oan-sweep (FLIGHT PLAN 28/11, Foreman D play-stopper hunt, area «oán»): every palace-intrigue card of j7/jrcp (EV registry: rivals' acts
   toward her — poison / spy / comet / cane / frame / bribe / quarrel …) is built by the game's own pp() + PEND builder, shown with pushDil, and EVERY
   option is taken with REAL TAPS (realtap.js choose/tap) on Fold 755x1000 + iPad 1180x820; then the follow-up cards are drained with real taps.
   A play-stopper = page error · a dialog with no tappable button · a DEAD (covered/clipped) button · «Sang buổi» still disabled with nothing on screen ·
   her life ending with no warning (S.dead after an option that showed no odds word and no death word).
   + C1: covKill on her at low Sức (jcover «sai người thủ tiêu») → «Sắp kiệt sức» first, alive (law: no life ending with no warning).
   usage: node dev/test/d-ps-oan-sweep.js [dev/index.html] [ids=a,b] [devs=fold,ipad] [roll=fail|ok]   → exit 1 on a FAIL
          MUTATE=nowarn … ids=caning devs=fold → C1 must FAIL (exit 1). DPSDBG=1 → screenshot + state dump on a stuck run; RTLOG=1 → realtap log.
   TEST SETUP ONLY (not game changes): entry roulette / boot title / evGate pacing off; a card's actor handed over when no NPC had a motive this run. */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),http=require('http');
const RT=require('./realtap.js');
const A=process.argv.slice(2);const GAME=A.find(x=>!/=/.test(x))||path.join(__dirname,'../index.html');
const KV=Object.fromEntries(A.filter(x=>/=/.test(x)).map(x=>x.split('=')));
const DEVS={fold:[755,1000],ipad:[1180,820]};
function serve(file){const root=path.dirname(path.resolve(file)),idx=path.basename(file);const T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.css':'text/css'};
 return new Promise(res=>{const sv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/')u='/'+idx;const f=path.join(root,u);if(!f.startsWith(root)){r.writeHead(403);return r.end()}fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});r.end(d)})});sv.listen(0,()=>res('http://127.0.0.1:'+sv.address().port+'/'))})}
let fails=0;const rows=[];const ok=(c,msg)=>{console.log((c?'PASS ':'FAIL ')+msg);if(!c)fails++};
/* fresh palace life, year 4, rivals hostile to her (oán), a little bạc */
const FRESH=()=>{window.__kringOff=1;/* TEST SETUP ONLY: the entry «Luân hồi» roulette (jk2b kitRoulette) is a timer overlay of the new-life flow; off here so it never lands on top of a swept card */window.kitRoulette=()=>{};window.__dpsT=window.__dpsT||window.showTitle;window.showTitle=()=>{};/* TEST SETUP ONLY: the boot title card (showTitle «Chơi một mình») is posted by a boot timer; off so it never lands in the swept queue */for(let i=0;i<60;i++){try{nlNew()}catch(e){}start();if(!isSrv())break}try{S.tutTour=1}catch(e){}
 Q.length=0;document.getElementById('modal').hidden=true;document.querySelectorAll('#kload,#kroul,#kroulw,#klife,.kroul,#dawn').forEach(e=>e.remove());
 S.year=Math.max(S.year||1,4);S.turn=Math.max(S.turn||0,40);S.bac=(S.bac||0)+400;S.suc=Math.max(S.suc||0,60);if(!(S.rank>=1))S.rank=1;try{if(!S.maid&&typeof maidMk==='function')S.maid=maidMk(S)}catch(e){}try{const T=document.getElementById('title');if(T)T.hidden=true}catch(e){}
 try{for(const v of liveRivals(false).slice(0,6))affAdd(v,S,-40)}catch(e){}render()};
const CLEAN=()=>{document.querySelectorAll('#kload,#kroul,#kroulw,#klife,.kroul,#dawn').forEach(e=>e.remove());if(Q.length){Q.length=0;document.getElementById('modal').hidden=true;render()}};
const OPTSEL='#modal:not([hidden]) .opts>button, #modal:not([hidden]) button.kopt, #modal:not([hidden]) button.opt';
const ODDS=/Mong manh|Hiểm|Khó lường|Tùy duyên|Có cơ|Vững|Rất vững|chết|tử|ban chết|mất mạng|kết thúc/i;
/* page side: build the swept card with the game's own pp() + PEND builder (actor handed over the way makeDil does when no NPC had a motive this run) */
const BUILD=id=>{const e=EVI[id];let pp=null,gate=true;try{gate=!!e.ok()}catch(x){gate=false}for(let k=0;k<12&&!pp;k++){try{pp=e.pp?e.pp():{}}catch(x){/* the game never calls pp() while ok() is closed (j7 freshEvents): not a game error */if(!gate)return{skip:'gate closed'};return{err:'pp '+x}}}
 if(!pp){const W=window.npcWhy,L=liveRivals(false);window.npcWhy=kind=>L.length?{who:L[0],tgt:L[1]||L[0],why:'ghét ngươi',kind}:null;try{for(let k=0;k<6&&!pp;k++)pp=e.pp?e.pp():{}}catch(x){pp=null;if(!gate){window.npcWhy=W;return{skip:'gate closed'}}}finally{window.npcWhy=W}}
 if(!pp)return{skip:'pp null'};let d;try{d=mkP(id,pp)}catch(x){return{err:'build '+x}}
 /* TEST SETUP: j95b (real people must stand where the card happens) returns null when this run's actors are elsewhere — by design; the sweep still takes the card's options with that layer off */
 if(!d){window.__j95boff=1;try{d=mkP(id,pp)}catch(x){d=null}finally{window.__j95boff=0}if(d)d.__j95=1}
 if(!d)return{skip:'builder null'};
 return{d,n:(d.o||[]).length,labels:(d.o||[]).map(o=>String(o.n).replace(/<[^>]+>/g,'').slice(0,50)),x:(d.o||[]).map(o=>String(o.x||'')+' '+String(o.n||''))}};
(async()=>{const URL=/^https?:/.test(GAME)?GAME:await serve(GAME);const b=await chromium.launch();
 const devs=(KV.devs||'fold,ipad').split(',');
 for(const dev of devs){const [w,h]=DEVS[dev];const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:dev==='fold',serviceWorkers:'block'});
  const p=await ctx.newPage();await p.route(/\.(mp3|ogg|m4a|mp4|webm|wav)(\?|$)/,r=>r.abort());const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto(URL,{waitUntil:'domcontentloaded',timeout:180000});await p.waitForFunction(()=>typeof start==='function'&&typeof showTitle==='function',null,{timeout:180000});await p.waitForTimeout(1500);
  await p.evaluate(()=>{/* TEST SETUP ONLY: evGate (j68 event pacing) drops/holds a card of the same template shown again soon — by design; the sweep shows each card many times */window.evGate=()=>{}});await p.evaluate(`window.__dpsBUILD=${BUILD.toString()};window.DPSDBG=${!!process.env.DPSDBG}`);
  const deadL=[];const rt=RT.make(p,{dev,log:x=>{if(process.env.RTLOG&&x.k!=='tap')console.log('RT',JSON.stringify(x).slice(0,300));if(/dead/i.test(x.k||'')||x.cover)deadL.push(x)}});
  /* the option cards a person can see (a hidden option list leaves 0×0 buttons behind) */
  /* dialogue stage (.dlg.kstalk, KIT §102): a person taps the stage through its lines until the wooden plaques (.kpk) come; returns how it ended */
  const talk=async(tag)=>{const on=()=>p.evaluate(()=>{const d=document.querySelector('#modal:not([hidden]) .dlg.kstalk');if(!d)return null;const r=d.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height*.4,pk:!!document.querySelector('.kpk .kpk-b')}});
    let q=await on();if(!q||q.pk)return q?'plaques':'';for(let i=0;i<20;i++){if(dev==='fold')await p.touchscreen.tap(q.x,q.y);else await p.mouse.click(q.x,q.y);await p.waitForTimeout(350);q=await on();if(!q)return 'closed';if(q.pk)return 'plaques'}return 'no plaques after 20 stage taps'};
  const plaque=async(i,tag)=>{for(let k=0;k<4;k++){const vis=await p.evaluate(i=>{const e=document.querySelector(`.kpk .kpk-b[data-id="${i}"]`);return !!(e&&e.getBoundingClientRect().width>3)},i);if(vis)break;if(!(await rt.tap('.kpk .kpkpg[data-pkpg="1"]',{screen:tag,label:'›'})))break;await p.waitForTimeout(400)}
    if(!(await rt.tap(`.kpk .kpk-b[data-id="${i}"]`,{screen:tag,label:'plaque '+i})))return false;for(let k=0;k<8&&!(await p.$('.kpk .khconf:not([hidden])>.khok'));k++)await p.waitForTimeout(150);
    const ok=await p.$('.kpk .khconf:not([hidden])>.khok');if(!ok)return false;return rt.tap('.kpk .khconf:not([hidden])>.khok',{screen:tag,label:'✓'})};
  const visOpts=async()=>{const H=await p.$$(OPTSEL);const V=[];for(const h of H)if(await h.evaluate(b=>{const r=b.getBoundingClientRect();return r.width>3&&r.height>3&&getComputedStyle(b).visibility!=='hidden'}))V.push(h);return V};
  const st=()=>p.evaluate(()=>({q:Q.length,t:Q[0]&&Q[0].t,modal:!document.getElementById('modal').hidden,mt:(document.getElementById('mt')||{}).textContent||'',next:!!(document.getElementById('next')||{}).disabled,dead:!!S.dead,fate:S.fate||''}));
  /* the screen veil (KIT §97, #kscrv «Đang bày tranh…», cap BAL.kscrv.cap): a person waits for it; true when gone */
  const veil=async()=>{for(let i=0;i<30;i++){const v=await p.evaluate(()=>{const e=document.getElementById('kveil');if(!e||e.hidden)return false;const r=e.getBoundingClientRect(),cs=getComputedStyle(e);return r.width>10&&cs.display!=='none'&&cs.visibility!=='hidden'&&+cs.opacity>0.05});if(!v)return true;await p.waitForTimeout(500)}return false};
  /* a cut-scene overlay (.kmov, j93): a person taps its button («Tiếp theo» .kmend / «Nhận» …) or taps the scene to skip it */
  const scene=async(tag)=>{for(let i=0;i<12;i++){const k=await p.evaluate(()=>{const m=[...document.querySelectorAll('.kmov')].find(e=>e.isConnected&&e.getBoundingClientRect().width>10&&getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden');if(!m)return 0;const bt=[...m.querySelectorAll('button')].filter(x=>x.getBoundingClientRect().width>3);window.__dpsB=bt.find(x=>x.matches('.kmend'))||bt[bt.length-1]||null;return window.__dpsB?2:1});
    if(!k)return true;if(k===2){if(!(await rt.tap(await p.evaluateHandle(()=>window.__dpsB),{screen:'scene '+tag,label:'scene button'})))return false}else{await p.waitForTimeout(1500);await rt.tap('.kmov',{screen:'scene '+tag,label:'skip scene'})}await p.waitForTimeout(700)}return false};
  /* drain whatever is on screen with real taps (first option / Đã rõ / ✕), like a player moving on; '' or the reason it got stuck */
  const drain=async(tag,max=16)=>{for(let k=0;k<max;k++){await p.waitForTimeout(700);if(!(await veil()))return 'screen veil stayed over 15 s';if(!(await scene(tag)))return 'cut-scene would not close';const s=await st();if(s.dead)return '';if(!s.modal){/* the result card (KẾT QUẢ, j63 kit) sits outside #modal: a person taps its «Tiếp ▸» */const rb=await p.evaluateHandle(()=>[...document.querySelectorAll('button')].find(b=>{if(b.closest('#modal,#tabs,.tabs')||b.id==='next')return false;const r=b.getBoundingClientRect();return r.width>3&&r.height>3&&/^(Tiếp ?▸?|Đã rõ|Đã hiểu)$/.test(b.textContent.trim())&&getComputedStyle(b).visibility!=='hidden'})||null);if(await rb.evaluate(x=>!!x)){if(!(await rt.tap(rb,{screen:'result '+tag,label:'Tiếp'})))return 'result card «Tiếp» tap did not land';continue}/* a full-screen book / layer (Tuần lục …) on top: a person taps its ✕ */const xb=await p.evaluateHandle(()=>[...document.querySelectorAll('button')].find(b=>{if(b.closest('#modal'))return false;const r=b.getBoundingClientRect();if(r.width<4||r.height<4)return false;const tx=b.textContent.trim(),al=b.getAttribute('aria-label')||'';if(!(/^[✕×]$/.test(tx)||/đóng|close/i.test(al)))return false;const t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return t&&(t===b||b.contains(t))})||null);if(await xb.evaluate(x=>!!x)){if(!(await rt.tap(xb,{screen:'layer '+tag,label:'✕'})))return 'layer ✕ tap did not land';continue}
    if(!s.q)return '';await p.waitForTimeout(1500);continue}
    if(await p.$('#modal:not([hidden]) .dlg.kstalk')){const tk=await talk(tag);if(tk==='plaques'){if(!(await plaque(0,'follow '+tag)))return 'plaque tap did not land «'+s.mt+'»';continue}if(tk&&tk!=='closed')return 'dialogue stage «'+s.mt+'»: '+tk;continue}
    const os0=await visOpts(),os=[];for(const h of os0)if(await h.evaluate(b=>!b.disabled&&getComputedStyle(b).pointerEvents!=='none'&&!b.matches('.kitoff,.kfoc-off')))os.push(h);let t=false;
    if(os.length)t=await rt.choose(os[0],{screen:'follow '+tag,label:'opt0'});
    else{const bt=await p.evaluateHandle(()=>{const B=[...document.querySelectorAll('#modal button')].filter(b=>{const r=b.getBoundingClientRect();return r.width>3&&r.height>3&&getComputedStyle(b).visibility!=='hidden'});return B.find(b=>/^(Đã rõ|Đã hiểu|Lui|Đóng|Để sau|Tiếp|Xong|Nhận)$/.test(b.textContent.trim()))||B.find(b=>/kit-x|mclose/.test(b.className+' '+b.id))||B[0]||null});
     if(!(await bt.evaluate(x=>!!x)))return 'modal with no button «'+s.mt+'»';t=await rt.tap(bt,{screen:'follow '+tag,label:'close'})}
    if(!t)return 'tap did not land on «'+s.mt+'»'}return 'still busy after '+max+' steps'};
  /* one settled life: FRESH, then a few seconds of the late new-life flow drained (setup) */
  const settle=async()=>{await p.evaluate(FRESH);for(let i=0;i<6;i++){await p.waitForTimeout(700);await p.evaluate(CLEAN)}for(let i=0;i<4;i++){await drain('settle',8);await p.waitForTimeout(1200)}await p.evaluate(CLEAN);await p.evaluate(()=>{S.suc=Math.max(S.suc,60);S.bac=Math.max(S.bac||0,300)})};
  await settle();
  /* C1: covKill on her at low Sức */
  if(process.env.MUTATE==='nowarn')await p.evaluate(()=>{/* MUTATE: the old unguarded line (no «Sắp kiệt sức» first) → C1 must FAIL */window.kietSave=()=>false});
  const c1=await p.evaluate(()=>{try{const a=liveRivals(false)[0];S.kiet=null;const s0=S.suc;S.suc=3;const r=covKill(a,ledgerId(S));const o={r:String(r).slice(0,90),dead:!!S.dead,suc:S.suc,card:Q.some(c=>/kiệt sức/i.test((c.t||'')+(c.h||'')))};return o}catch(e){return{err:String(e)}}});
  ok(!c1.err&&!c1.dead&&c1.card,`${dev} C1 covKill on her at Sức 3 → «Sắp kiệt sức» first, alive ${JSON.stringify(c1)}`);
  await drain('C1');await p.evaluate(()=>{S.suc=60});
  const ids=KV.ids?KV.ids.split(','):await p.evaluate(()=>EV.map(e=>e.id));
  for(const id of ids)for(let i=0;i<5;i++){
   if(await p.evaluate(()=>!!S.dead))await settle();
   await p.evaluate(()=>{S.suc=Math.max(S.suc,60);S.bac=Math.max(S.bac||0,300);if(!(S.rank>=1))S.rank=1});
   const pre=await drain('before '+id,10);if(pre){ok(false,`${dev} before ${id}: ${pre}`)}
   const info=await p.evaluate(([id,t])=>{const r=window.__dpsBUILD(id);if(!r.d)return r;if(window.DPSDBG){window.__ql=[];for(const f of ['shift','splice','pop','filter']){const o=Q[f];Q[f]=function(){window.__ql.push(f+' '+(new Error().stack||'').split('\n').slice(2,5).join(' / '));return o.apply(this,arguments)}}}pushDil(r.d,t);try{showModal()}catch(x){}render();delete r.d;return r},[id,'Thử '+id]);
   if(info.err){ok(false,`${dev} ${id}: ${info.err}`);break}
   if(info.skip){rows.push([dev,id,'-','skip: '+info.skip]);break}
   if(i>=info.n){await p.evaluate(t=>{const k=Q.findIndex(m=>m.t===t);if(k>=0)Q.splice(k,1);if(!Q.length)document.getElementById('modal').hidden=true;render()},'Thử '+id);break}
   const e0=errs.length,d0=deadL.length;
   if(KV.roll){/* TEST SETUP (roll=fail|ok): force the card's odds rolls, to reach the bad branch (punish tiers) */await p.evaluate(v=>{window.__dpsR0=window.__dpsR0||window.roll;window.roll=()=>v==='ok'},KV.roll)}
   let opts=[];for(let k=0;k<20&&!opts.length;k++){await p.waitForTimeout(600);await scene(id);const s=await st();if(s.modal&&s.mt==='Thử '+id){opts=await visOpts();if(!opts.length&&await p.$('#modal:not([hidden]) .dlg.kstalk'))opts=[1]}else if(k>3)await drain('ahead of '+id,1)/* PLAYSTOP-DAYQ-2: also with no dialog — a layer on top (the dawn «Tuần lục» book, a result card) holds the card BY DESIGN; a person closes it (✕ / Tiếp) and the card shows */}
   let stuck='';
   if(!opts.length&&await p.evaluate(t=>!Q.some(m=>m.t===t)&&document.getElementById('modal').hidden&&!document.getElementById('next').disabled,'Thử '+id)){rows.push([dev,id,i,(info.labels[i]||'')+' → card withdrawn by the game before showing (no softlock: queue empty, «Sang buổi» on)']);continue}
   if(!opts.length){if(process.env.DPSDBG)console.log('QLOG',JSON.stringify(await p.evaluate(()=>window.__ql)).slice(0,1500));const s9=await st();stuck='card never came on screen (mt «'+s9.mt+'» q '+s9.q+' t «'+s9.t+'» modal '+s9.modal+')';}
   else if(await p.$('#modal:not([hidden]) .dlg.kstalk')){const tk=await talk(id);if(tk!=='plaques')stuck='dialogue stage: '+tk;else if(!(await plaque(i,'Thử '+id)))stuck='plaque tap did not land'}
   else if(opts[i]&&opts[i].evaluate&&await opts[i].evaluate(b=>b.disabled||getComputedStyle(b).pointerEvents==='none'||b.matches('.kitoff,.kfoc-off'))){rows.push([dev,id,i,(info.labels[i]||'')+' → locked on this state (shown with its reason, by design)']);await drain('locked '+id);continue}
   else if(i>=opts.length){stuck='fewer buttons ('+opts.length+') than options ('+info.n+')'}
   else if(await p.$('#modal:not([hidden]) .dlg.kstalk')){const tk=await talk(id);if(tk!=='plaques')stuck='dialogue stage: '+tk;else if(!(await plaque(i,'Thử '+id)))stuck='plaque tap did not land'}
   else{if(!(await veil()))stuck='screen veil stayed over 15 s';opts=await visOpts();const t=!stuck&&opts[i]&&await rt.choose(opts[i],{screen:'Thử '+id,label:info.labels[i]});if(!t&&!stuck)stuck='option tap did not land'}
   if(KV.roll)await p.waitForTimeout(300),await p.evaluate(()=>{if(window.__dpsR0)window.roll=window.__dpsR0});
   if(!stuck)stuck=await drain(id);
   if(stuck&&process.env.DPSDBG){await p.screenshot({path:'/home/user/wt/dpsoan-out/stuck-'+dev+'-'+id+i+'.png'});console.log('STUCKDEAD',JSON.stringify(deadL.slice(-3)).slice(0,900));console.log('STUCKDBG',id,i,JSON.stringify(await p.evaluate(()=>{let act='';try{const e=dqActEl();act=e&&(e.id+'.'+e.className)}catch(x){act='err'}return{q:Q.map(m=>m.t+'|'+(m.pid||'')+'|'+(m.kind||'')),modal:!document.getElementById('modal').hidden,mcls:document.getElementById('modal').className,act,park:(DQ.park||[]).length,title:!(document.getElementById('title')||{}).hidden,kmov:[...document.querySelectorAll('.kmov')].map(e=>e.className),ov:!!document.querySelector('#ov:not([hidden])'),kfoc:document.querySelectorAll('.kfoc').length,btns:[...document.querySelectorAll('#modal button')].map(b=>{const r=b.getBoundingClientRect();const t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return (b.textContent.trim().slice(0,12)||b.className)+'@'+[r.left|0,r.top|0,r.width|0,r.height|0]+'/'+(t?(t.id||String(t.className).slice(0,30)):'-')+'/'+getComputedStyle(b).pointerEvents+(b.disabled?'/dis':'')}),next:(document.getElementById('next')||{}).disabled,nextT:(document.getElementById('next')||{}).textContent}})))}
   await p.waitForTimeout(1200);const s=await st();
   const newErr=errs.slice(e0),newDead=deadL.slice(d0),warned=ODDS.test(info.x[i]||'');
   let v='ok';
   if(newErr.length){v='JS ERROR '+newErr[0].slice(0,120);ok(false,`${dev} ${id} #${i}: page error ${newErr[0].slice(0,200)}`)}
   if(stuck){v='STUCK '+stuck;ok(false,`${dev} ${id} #${i} «${info.labels[i]}»: ${stuck}`)}
   if(newDead.length){v='DEAD '+JSON.stringify(newDead[0]).slice(0,160);ok(false,`${dev} ${id} #${i}: dead button ${JSON.stringify(newDead[0]).slice(0,200)}`)}
   if(!s.dead&&!s.modal&&s.next&&!stuck){await p.waitForTimeout(2500);/* PLAYSTOP-DAYQ-2: a person first closes what is on top (dawn book ✕ / result «Tiếp» / a scene): only «disabled with NOTHING on screen» is a stopper */const dr=await drain('after '+id,14);if(dr&&process.env.DPSDBG){await p.screenshot({path:'/home/user/wt/dpsoan-out/after-'+dev+'-'+id+i+'.png'});console.log('AFTERDBG',JSON.stringify(await p.evaluate(()=>{let a=null;try{const e=dqActEl();a=e&&(e.id+'.'+e.className)}catch(x){}return{q:Q.map(m=>m.t),modal:!document.getElementById('modal').hidden,mt:(document.getElementById('mt')||{}).textContent,act:a,dawn:dqDawn(),next:document.getElementById('next').disabled}})).slice(0,800))}if(dr){v='STUCK '+dr;ok(false,`${dev} ${id} #${i}: after the card: ${dr}`)}const s2=await st();if(!s2.modal&&s2.next&&process.env.DPSDBG){console.log('NEXTDBG',id,i,JSON.stringify(await p.evaluate(()=>{const sh=e=>{if(!e)return null;const r=e.getBoundingClientRect(),c=getComputedStyle(e);return (e.id||String(e.className).slice(0,60))+'@'+[r.left|0,r.top|0,r.width|0,r.height|0]+'/'+c.display+'/'+c.visibility+'/'+c.opacity+'/z'+c.zIndex};let o={};try{const a=dqActEl();o={act:a&&sh(a),dawn:dqDawn(),free:dqFreeScreen(),qh:dqQHidden(),play:dqPlaying(),ghost:dqEncGhost(),ring:!!(window.kitRing&&kitRing.cur),enc:!!(window.DF&&DF.encM),df:!!(window.DF&&DF.F),mg:!!S.mg,stat:DQ.stat,park:(DQ.park||[]).length,q:Q.map(m=>m.t+'|'+Object.keys(m).join(',')),kmov:[...document.querySelectorAll('.kmov')].map(sh),top:(()=>{const t=document.elementFromPoint(innerWidth/2,innerHeight/2);return sh(t)+' < '+sh(t&&t.parentElement)})(),nextT:(document.getElementById('next')||{}).textContent,wait:window.CTM_WAIT||null}}catch(x){o.e=String(x)}return o})).slice(0,3000));await p.screenshot({path:'/home/user/wt/dpsoan-out/next-'+dev+'-'+id+i+'.png'})}if(!s2.modal&&s2.next){v='NEXT DISABLED q='+s2.q;ok(false,`${dev} ${id} #${i}: «Sang buổi» disabled with nothing on screen (Q ${s2.q} «${s2.t}»)`)}}
   if(s.dead&&!warned){v='DEATH NO WARNING '+s.fate;ok(false,`${dev} ${id} #${i} «${info.labels[i]}»: life ended with no warning on the option (${s.fate})`)}
   rows.push([dev,id,i,(info.labels[i]||'')+' → '+v+(s.dead?' · ended: '+s.fate:'')]);
  }
  ok(!errs.length,`${dev}: swept ${ids.length} cards · page errors ${errs.length} ${errs.slice(0,2).join(' | ')}`);await ctx.close()}
 await b.close();
 console.log('\n| device | card | opt | result |\n|---|---|---|---|');for(const r of rows)console.log('| '+r.join(' | ')+' |');
 console.log(fails?`d-ps-oan-sweep: FAIL ${fails}`:'d-ps-oan-sweep: ALL PASS');process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(2)});
