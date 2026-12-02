/* E2-HOME-GUEST-6 (RV-E2-57 O3): «Sáng nay» (jsangnay, snOn ON — window.__bot off) hosting the hg card «Có khách tới thăm». usage:
   node dev/test/home-guest-r6-sn.js <index.html> [fold|ipad|both] [shotDir]
   A real turn (endTurn) with a visitor at her door in the new morning: the gate makes the hg card inside the turn, «Sáng nay» hosts it (the day's
   first ≥2-option card). Checks, with REAL taps (Playwright mouse on the painted .opt + the kit ✓):
   S1 the hosted card is SEEN at the draw (S.hg.vc[v].seen) — her own later card can no longer swap it
   S2 ONE option set: the panel's options ARE the hosted card's (same array after the draw rebuild)
   S3 shown = applied: her tea taken away while the panel is up → the panel's Vừa face reads «Tiếp chuyện» (no tea) at the next draw
   S4 her own card (j24 «Có người đến») arriving while the panel is up does not replace the hosted hg card (one visit card)
   S5 a real tap «Vừa» + ✓ on the panel plays the hg card: she is received (st «in»), the panel closes, the log names it
   S6 a hosted hg card withdrawn (hgDrop) while the panel is up → the panel is redrawn: no hg options, no hosted section, its own button
   Shots (looked at by the author): <shotDir>/<dev>-panel.png, <dev>-withdrawn.png. PASS = all ok, 0 page errors. */
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');const [,,U0,DV,SD]=process.argv;
const DEVS=(DV&&DV!=='both')?[DV]:['fold','ipad'];const TAPW=process.env.TAPWAIT==null?500:+process.env.TAPWAIT;if(SD)fs.mkdirSync(SD,{recursive:true});
(async()=>{const b=await chromium.launch();let bad=0;const out=[];
/* one fresh page per scenario: the first morning of a new life is reached in one turn (later mornings wait on the night flow) */
 const boot=async(dev,errs)=>{const p=await b.newPage({viewport:dev==='ipad'?{width:1180,height:820}:{width:755,height:1000}});p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  await p.route(process.env.IMG?/\.(mp3|ogg|mp4|webm)$/:/\.(webp|png|jpg|mp3|ogg|mp4|webm)$/,r=>r.abort())/* IMG=1: pictures load (shots) */;await p.goto('file://'+path.resolve(U0),{waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);
  await p.evaluate(()=>{window.__bot=1;localStorage.clear();document.getElementById('title').hidden=true;window.__nlInner=1;for(let k=0;k<400;k++){start();if(!isSrv()&&!S.out)break}});
  for(let i=0;i<30;i++){const gone=await p.evaluate(()=>{const r=document.getElementById('kmrew');if(r)r.remove();const bt=[...document.querySelectorAll('button')].find(x=>/Vào cung ngay/.test(x.textContent||'')&&x.offsetParent);if(bt)bt.click();return !/Sửa soạn nhập cung/.test(document.body.innerText)});if(gone)break;await p.waitForTimeout(300)}
  await p.evaluate(()=>{try{BAL.df.faceWaitMs=150}catch(e){}window.__e68off=1;try{BAL.evc.on=0}catch(e){}window.__DBG=1;window.__CM=[];{const cm0=chooseM;chooseM=function(i){try{window.__CM.push('choose '+i+' Q0 '+(Q[0]&&Q[0].t)+' opts '+(Q[0]&&Q[0].opts?Q[0].opts.map(o=>o.n.slice(0,6)).join('|'):'-'))}catch(e){}return cm0.apply(this,arguments)};window.chooseM=chooseM}
   ['pointerdown','pointerup','click'].forEach(t=>document.addEventListener(t,e=>{try{const o=e.target.closest&&e.target.closest('[data-m]');window.__CM.push(t+' '+(o?o.dataset.m:'-')+' '+(e.target.className||e.target.tagName))}catch(x){}},true));window.__agOff=1/* NPC planner off: the visitor's morning row is the row the case writes */;
   window.__clr=()=>{for(let k=0;k<30&&Q.length;k++){try{closeModal()}catch(e){Q.shift()}}Q.length=0;try{closeModal()}catch(e){}try{document.getElementById('modal').hidden=true}catch(e){}};
   /* the visitor stands at her door when the new morning's record is built (inside the real day turn): the gate makes the hg card there */
   const js=j95sync;j95sync=function(){try{const V=window.__hgV;if(V!=null&&window.__snCollect&&S.roster&&S.roster.key===j95key()&&j95key()!==window.__k0&&!(S.hg&&S.hg.key===j95key()&&S.hg.vc&&S.hg.vc[V])){const row=S.roster.P['v'+V];if(row)for(let q=0;q<4;q++)row[q]=['home','visit','me','sang thăm cung ngươi']}}catch(e){}const r=js.apply(this,arguments);
    /* a morning where her visit is the day's first choice (a real morning's order varies): the hg card goes to the front, so «Sáng nay» hosts it */
    try{const V=window.__hgV;if(V!=null&&window.__snCollect){const i=Q.findIndex(m=>m&&m.__hg===V);if(i>0)Q.unshift(Q.splice(i,1)[0])}}catch(e){}return r};window.j95sync=j95sync;
   window.__turn=n=>{__clr();if(S.place!=='home')try{goTo('home')}catch(e){}S.place='home';S.hg=null;
    const L=liveRivals(true).filter(v=>v!==S&&!sameHouse(S,v)&&!v.queen&&v.alive&&!v.out&&!v.confined);const v=L[n%L.length];window.__hgV=v.id;window.__hgV0=v.id;window.__k0=j95key();
    /* she has tea to pour (the Vừa face names it), so S3 can take it away */
    try{if(typeof hgTeaK==="function"&&!hgTeaK(S))S.inv.push({k:"tragoi"})}catch(e){}
    window.__w0=wk();window.__pre=[];return v.name};
   /* one real day-turn step (endTurn): the night flow between buổi needs time, so the test waits between steps (morning below) */
   window.__step=()=>{for(let c=0;c<6;c++){__clr();if(!Q.length)break}window.__pre.push((S.buoi|0)+':'+used);try{kmBusy=false;if(typeof KMQ!=='undefined')KMQ.length=0}catch(e){}
    window.__bot=0/* snOn: «Sáng nay» collects this turn */;try{endTurn()}catch(e){console.error(e)}window.__bot=1/* the turn is over: test mode again (kit motion off) */;
    const done=wk()!==window.__w0;if(done)window.__hgV=null;return done};
   window.__st=()=>{const M=document.getElementById('modal');const g=M&&!M.hidden?M.__m:null;const C=g&&g.__sn?g.__snC:null;const V=S.hg&&S.hg.vc;const id=C&&C.__hg;
    return{shown:!!g,t:g&&g.t,sn:!!(g&&g.__sn),hg:id!=null?id:null,seen:id!=null&&V&&V[id]?V[id].seen|0:null,same:!!(C&&g.opts===C.opts),
     paint:[...M.querySelectorAll('.opt[data-m]')].filter(x=>x.offsetParent).map(x=>x.innerText.split('\n')[0]),close:[...M.querySelectorAll('button')].some(x=>x.offsetParent&&(x.id==='mclose'||/^✕$/.test(x.innerText.trim())||x.getAttribute('aria-label')==='Đóng'))/* its own button or the kit ✕ */,
     sec:/có khách tới thăm/i.test(M.innerText),q:Q.map(m=>m.t)}};});
  return p};
 for(const dev of DEVS){const errs=[];let p=await boot(dev,errs);
  const tapOpt=async re=>{const B=p.locator('#modal .opt[data-m]');const n=await B.count();for(let i=0;i<n;i++){const t=await B.nth(i).innerText().catch(()=>'');if(re.test(t)&&await B.nth(i).isVisible()){if(process.env.DBG){await B.nth(i).scrollIntoViewIfNeeded();const bb=await B.nth(i).boundingBox();console.log('hit',i,JSON.stringify(bb),await p.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);const o=e&&e.closest('[data-m]');return (o?o.dataset.m+':'+o.innerText.split('\n')[0]:'none')+' / '+(e?e.tagName+'.'+e.className:'')},[bb.x+bb.width/2,bb.y+bb.height/2]))}if(TAPW){await B.nth(i).scrollIntoViewIfNeeded();await p.waitForTimeout(TAPW)/* a human pause after the list moved: TAPWAIT=0 taps at once and meets the KIT §56.20 «ksz-lost-tap» remap (jksize, 300 ms grace) that re-aims the tap to the card that stood there before the re-fit — KIT REQUEST filed via FOREMAN E2 */}if(process.env.DBG)console.log('stale',await p.evaluate(()=>{try{return kszStale3?Math.round(performance.now()-kszStale3.t)+'ms '+kszStale3.L.map(x=>x[0].dataset.m+'@'+Math.round(x[2])+'-'+Math.round(x[4])).join(','):'none'}catch(e){return 'n/a'}}));await B.nth(i).click();await p.waitForTimeout(200);
    if(process.env.DBG)console.log('tap',i,await p.evaluate(()=>JSON.stringify({lift:[...document.querySelectorAll('#modal .opt[data-m]')].map(x=>x.dataset.m+(x.classList.contains('klift')?'*':'')),gob:[...document.querySelectorAll('#modal .kpk-gob')].map(x=>(x.offsetParent?'v':'h')+(x.closest('[data-m]')?x.closest('[data-m]').dataset.m:'-')+':'+(x.dataset.m||x.dataset.i||''))})));
    const ok=p.locator('#modal .kpk-gob');if(await ok.count()&&await ok.first().isVisible())await ok.first().click();await p.waitForTimeout(900);return t.split('\n')[0]}}return null};
  /* a morning whose «Sáng nay» hosts the hg card (the day's first ≥2-option card may be another one: next morning, another visitor) */
  const morning=async k0=>{for(let k=k0;k<k0+12;k++){const nm=await p.evaluate(n=>__turn(n),k);let s=null;
    /* her own button: a REAL tap on «Sang buổi» / «Sang ngày mới» (#next) until the day turns */
    for(let t=0;t<12;t++){const done=await p.evaluate(()=>{for(let c=0;c<6;c++){__clr();if(!Q.length)break}window.__pre.push((S.buoi|0)+':'+used);if(wk()!==__w0){window.__hgV=null;return true}window.__bot=0/* snOn: «Sáng nay» collects */;return false});
     if(done)break;const nx=p.locator('#next');try{await nx.click({timeout:3000})}catch(e){await p.evaluate(()=>{try{document.getElementById('next').click()}catch(x){}})}
     await p.waitForTimeout(900);if(await p.evaluate(()=>wk()!==__w0)){await p.evaluate(()=>{window.__bot=1;window.__hgV=null});break}}
    await p.evaluate(()=>{window.__bot=1});
    for(let w=0;w<40;w++){await p.waitForTimeout(250);s=await p.evaluate(()=>{try{if(document.getElementById('modal').hidden&&Q.length)showModal()}catch(e){}return __st()});if(s.sn)break;
     /* a scene / picture before the panel (the old day's night, dawn): tap it through like her */
     /* the dawn picture (#dawn kne «Tiếp theo») holds «Sáng nay» until she taps through it: a real tap on its button */
     if(!s.shown&&await p.evaluate(()=>typeof dqDawn==='function'&&dqDawn())){const d=p.locator('#dawn button:visible, #kdaytc button:visible');if(await d.count())await d.first().click({timeout:3000}).catch(()=>{});else await p.locator('#dawn').click({timeout:3000}).catch(()=>{});continue}
     if(s.shown&&!s.sn){await p.evaluate(()=>{const M=document.getElementById('modal');const c=M.querySelector('#mclose');if(c&&c.offsetParent){c.click();return}const o=M.querySelector('.opt[data-m]');if(o)o.click()});}}
    if(process.env.DBG)console.log('turn',k,nm,await p.evaluate(()=>`wk ${__w0}→${wk()} pre ${__pre.join(',')}`),JSON.stringify(s).slice(0,300));if(s&&s.sn&&s.hg!=null)return{nm,k,s};}return null};
  const res=[];const ck=(nm,ok,x)=>{if(!ok)bad++;res.push(`${ok?'ok  ':'FAIL'} ${dev} ${nm}${x?': '+x:''}`)};
  /* the morning is reached on a fresh life within a few turns; a life whose night flow stalls is started again (≤3 lives) */
  const reach=async k0=>{let M=null;for(let a=0;a<3&&!M;a++){if(a){await p.close();p=await boot(dev,errs)}M=await morning(k0+a*12)}return M};
  let M=await reach(0);
  if(!M)ck('morning with the hg card hosted under «Sáng nay»',false,'not reached in 12 turns');
  else{await p.waitForTimeout(1200);if(SD)await p.screenshot({path:path.join(SD,`${dev}-panel.png`)});const s=M.s;
   ck('S1 hosted hg card SEEN at the draw',s.seen===1,`${M.nm} · seen ${s.seen}`);
   ck('S2 one option set (panel opts === hosted card opts)',s.same,`painted «${s.paint.join(' | ')}»`);
   const s3=await p.evaluate(()=>{S.inv=(S.inv||[]).filter(e=>!(IT[e.k]&&IT[e.k].kd==="Trà"));try{if(S.stack)for(const k in S.stack)if(IT[k]&&IT[k].kd==="Trà")delete S.stack[k]}catch(e){}showModal();return __st()});
   ck('S3 shown = applied: tea gone → the panel face says «Tiếp chuyện»',s3.sn&&s3.paint.some(t=>/^Vừa · Tiếp chuyện/.test(t))&&!s3.paint.some(t=>/Mời trà/.test(t))&&s3.same,`painted «${s3.paint.join(' | ')}»`);
   const s4=await p.evaluate(()=>{const v=RV(__hgV0);const c=AP_MK.apSorry({who:v});Q.push(c);showModal();showModal();const C=Q[0]&&Q[0].__snC;return{st:__st(),hgLive:!!(C&&!C.__hgDrop&&Q.includes(C)),ownLive:Q.includes(c)&&!c.__hgDrop}}).catch(e=>({err:e.message}));
   ck('S4 her own card does not swap the hosted hg card',s4.hgLive&&!s4.ownLive,JSON.stringify({hg:s4.hgLive,own:s4.ownLive,err:s4.err}));
   await p.evaluate(()=>{window.__CM=[];const C=Q[0]&&Q[0].__snC;(C&&C.opts||[]).forEach((o,k)=>{const g=o.go;o.go=function(){window.__CM.push('GO '+k+' '+o.n.slice(0,8)+' @ '+String(new Error().stack).split('\n').slice(2,9).map(x=>x.trim().replace(/\(.*\//,'(')).join(' < '));return g.apply(this,arguments)}})});const t=await tapOpt(/^Vừa/);if(process.env.DBG)console.log('CM',await p.evaluate(()=>JSON.stringify(window.__CM)));const s5=await p.evaluate(()=>({st:S.hg&&S.hg.st[__hgV0],log:(S.logs||[]).slice(0,4).join(' / ').replace(/<[^>]+>/g,''),q:Q.map(m=>m.t),sn:!!(Q[0]&&Q[0].__sn)}));
   ck('S5 real tap «Vừa» + ✓ on the panel plays the hg card',s5.st==='in'&&!s5.sn&&/tiếp chuyện/.test(s5.log),`tap «${t}» · st ${s5.st} · log «${s5.log.slice(0,process.env.DBG?900:160)}»`)}
  /* S6: another morning; the hosted card withdrawn while the panel is up */
  await p.close();p=await boot(dev,errs);M=await reach(1);
  if(!M)ck('S6 morning reached',false,'not reached');
  else{const s6=await p.evaluate(()=>{const C=Q[0].__snC;hgDrop(C);return 1});await p.waitForTimeout(600);const s=await p.evaluate(()=>{showModal();return __st()});await p.waitForTimeout(800);
   if(SD)await p.screenshot({path:path.join(SD,`${dev}-withdrawn.png`)});
   ck('S6 hosted card withdrawn → panel redrawn without it',s.sn&&!s.paint.some(t=>/Cáo bệnh|Tiếp chuyện|Giữ lại/.test(t))&&s.close&&!s.sec,`painted «${s.paint.join(' | ')}» · own button ${s.close} · hosted section ${s.sec}`);
   const c=p.locator('#modal #mclose');if(await c.count()&&await c.first().isVisible())await c.first().click();await p.waitForTimeout(500)}
  out.push(...res);if(errs.length){bad++;out.push(`FAIL ${dev} page errors: ${errs.slice(0,3).join(' / ')}`)}
  await p.close()}
 console.log(out.join('\n'));console.log(bad?'FAIL '+bad:'PASS');await b.close();process.exit(bad?1:0)})();
