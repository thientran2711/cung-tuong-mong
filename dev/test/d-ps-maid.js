/* d-ps-maid (flight play-stopper hunt, D area maid; test-only harness): drives the REAL UI (mouse clicks at the button centre, covered-button check)
   through her own maids / eunuchs: Kẻ hầu tab (face strip, Thưởng / Phạt / Tha / Đổi người / Che chở / Hỏi chuyện / Xem người / Phòng bị / Thêm cung nữ / Thêm thái giám),
   every dialog that follows (settle: click an enabled, uncovered button; report a dialog with no reachable button, a hidden queue, page errors),
   then a few buổi (Sang buổi) with the servant events (Kẻ hầu xin, Cung nữ bị ức hiếp, Phòng bị, Việc của kẻ hầu …).
   usage: python3 dev/build/assemble.py && node dev/test/d-ps-maid.js [seeds=3] [device=fold|ipad] [buoi=6]   → prints a table, exit 1 on a stopper */
const {chromium}=require('playwright');const path=require('path');
const SEEDS=+process.argv[2]||3,DEV=process.argv[3]||'fold',BUOI=+process.argv[4]||6;
const VP={fold:{width:755,height:1000},ipad:{width:1180,height:820}}[DEV];
const GAME=process.env.GAME||path.resolve(__dirname,'..','index.html');
const rows=[],stops=[],LAYERS=[];let SHOT=0;
const note=(k,x)=>{rows.push([k,x]);if(/^STOP/.test(k))stops.push(k+' '+x)};
(async()=>{const b=await chromium.launch();
for(let seed=1;seed<=SEEDS;seed++){
 const ctx=await b.newContext({viewport:VP,hasTouch:false});const p=await ctx.newPage();const errs=[];
 p.on('pageerror',e=>errs.push('pageerror: '+String(e.message).slice(0,140)));
 p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|Fetch API cannot load|net::/.test(m.text()))errs.push('console: '+m.text().slice(0,140))});
 await p.route(u=>!/^file:/.test(String(u))&&!/\.(webp|png|jpg)(\?.*)?$/.test(String(u)),r=>r.abort());const PNG=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==','base64');await p.route(/\.(webp|png|jpg)(\?.*)?$/,r=>r.fulfill({status:200,contentType:'image/png',body:PNG}));await p.route(/\.(mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
 await p.addInitScript(s=>{let x=s*7919+13;Math.random=()=>{x=(x*1103515245+12345)%2147483648;return x/2147483648}},seed);
 await p.goto('file://'+GAME,{waitUntil:'domcontentloaded'});await p.waitForTimeout(600);await p.evaluate(()=>localStorage.clear());
 await p.reload({waitUntil:'domcontentloaded'});await p.waitForTimeout(600);
 await p.evaluate(()=>{SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;let g=0;do{start();g++}while(isSrv()&&g<30);window.__nlInner=0;Q.length=0;try{render()}catch(e){}});await p.waitForTimeout(1500);
 const tag=`${DEV} s${seed}`;
 /* click a locator-ish by index with a covered check */
 const clickAt=async(sel,idx)=>{let r;for(let t=0;t<8;t++){r=await clickAt1(sel,idx);if(!r||!r.covered)break;await p.waitForTimeout(300)}return r};
 const clickAt1=async(sel,idx)=>{const r=await p.evaluate(([sel,idx])=>{const els=[...document.querySelectorAll(sel)].filter(e=>e.offsetParent&&!e.disabled);const e=els[idx];if(!e)return null;e.scrollIntoView({block:'center'});const q=e.getBoundingClientRect();const x=q.x+q.width/2,y=q.y+q.height/2;const t=document.elementFromPoint(x,y);return{x,y,w:q.width,covered:!(t&&(t===e||e.contains(t))),by:t&&((t.id?'#'+t.id:'')+'.'+String(t.className).slice(0,30)),geo:JSON.stringify([e.getBoundingClientRect().toJSON(),t&&t.getBoundingClientRect().toJSON(),getComputedStyle(e).visibility,getComputedStyle(e).opacity,e.parentElement.className,e.className]).replace(/"([a-z]+)":(-?[\d.]+)/g,(m,a,b)=>a+':'+Math.round(b)),txt:e.innerText.replace(/\s+/g,' ').slice(0,40)}},[sel,idx]);if(!r)return null;if(!r.covered){await p.mouse.click(r.x,r.y);await p.waitForTimeout(120)}return r};
 /* settle: dismiss whatever dialogs are up, by clicking an enabled uncovered button of #modal (rotate the choice so each seed tries different options) */
 let pick=seed,TAPS=0,COVPLAY=0;
 /* the result card / plaque layer: a full-screen #kxcatch closes on any tap; it must really close (else every tap is eaten) */
 const dismissCatch=async(ctxName)=>{for(let t=0;t<4;t++){const c=await p.evaluate(()=>{const e=document.getElementById('kxcatch');return !!(e&&e.offsetParent!==null||e&&getComputedStyle(e).display!=='none'&&e.getClientRects().length)});if(!c)return true;const xy=await p.evaluate(()=>{const c=document.getElementById('kxcatch');const W=innerWidth,H=innerHeight;for(const [fx,fy] of [[.5,.05],[.5,.85],[.1,.5],[.9,.5],[.5,.6],[.1,.9]]){if(document.elementFromPoint(W*fx,H*fy)===c)return{x:W*fx,y:H*fy}}return{x:377,y:40}});await p.mouse.click(xy.x,xy.y);await p.waitForTimeout(350)}const cd=await p.evaluate(()=>{const c=document.getElementById('kxcatch');const sh=e=>e&&((e.id?'#'+e.id:'')+'.'+String(e.className).slice(0,40)+' z'+getComputedStyle(e).zIndex);const t=document.elementFromPoint(377,40);const card=c.__card;return{z:c.style.zIndex,close:!!c.__close,closing:c.__closing,top:sh(t),card:card&&sh(card),cardConn:card&&card.isConnected,cardVis:card&&getComputedStyle(card).display+'/'+getComputedStyle(card).visibility+'/'+card.hidden,cardR:card&&JSON.stringify(card.getBoundingClientRect())}});note('STOP stuck-catcher',`${tag} ${ctxName}: #kxcatch survives 4 taps (every tap eaten) ${JSON.stringify(cd)}`);await p.screenshot({path:'/tmp/claude-0/s/kx-'+DEV+seed+'.png'});return false};
 /* a ring picker (kring: «Cài người», servant list …): ✕ must close it */
 const ringClose=async(ctxName)=>{const has=await p.evaluate(()=>!![...document.querySelectorAll('.kring-x .kit-x')].find(e=>e.offsetParent));if(!has)return false;const r=await clickAt('.kring-x .kit-x',0);if(!r)return false;if(r.covered){note('STOP covered-ring-x',`${tag} ${ctxName}: ring ✕ covered by ${r.by}`);return false}await p.waitForTimeout(1000);const still=await p.evaluate(()=>!![...document.querySelectorAll('.kring-x .kit-x')].find(e=>e.offsetParent&&getComputedStyle(e).opacity>0.5));if(still)note('STOP ring-x-dead',`${tag} ${ctxName}: ring ✕ does not close`);return true};
 const byText=async(sel,txt)=>{let r;for(let t=0;t<8;t++){r=await byText1(sel,txt);if(!r||!r.covered)break;await p.waitForTimeout(400)}if(r&&!r.covered){await p.mouse.click(r.x,r.y);await p.waitForTimeout(150)}return r};
 const byText1=async(sel,txt)=>{const r=await p.evaluate(([sel,txt])=>{const e=[...document.querySelectorAll(sel)].find(x=>x.offsetParent&&!x.disabled&&x.innerText.replace(/\s+/g,' ').trim().replace(/^\d+ /,'')===txt);if(!e)return null;const q=e.getBoundingClientRect();const x=q.x+q.width/2,y=q.y+q.height/2;const t=document.elementFromPoint(x,y);return{x,y,w:q.width,covered:!(t&&(t===e||e.contains(t))),by:t&&((t.id?'#'+t.id:'')+'.'+String(t.className).slice(0,40))}},[sel,txt]);return r};
 const openStaff=async()=>{let r=await byText('button.ksubb','Cung nhân');if(!r){await byText('button','Hậu cung');r=await byText('button.ksubb','Cung nhân')}if(!r){await p.screenshot({path:'/tmp/claude-0/s/ns.png'});note('info',tag+' openStaff: not found');return false}if(r.covered){await p.screenshot({path:'/tmp/claude-0/s/ct-'+DEV+seed+'.png'});note('STOP covered-tab',`${tag}: «Cung nhân» sub-tab covered by ${r.by}`);return false}return true};
 const settle=async(ctxName)=>{for(let i=0;i<260;i++){
   const st=await p.evaluate(()=>{const M=document.getElementById('modal');const vis=M&&!M.hidden;const bt=vis?[...M.querySelectorAll('button')].filter(e=>e.offsetParent&&!e.disabled).map(e=>e.innerText.replace(/\s+/g,' ').slice(0,28)):[];const x=document.querySelector('#modal .kit-x,#modal #mx');return{vis,q:Q.length,bt,title:vis?(document.getElementById('mt')||{}).innerText:'',dead:!!S.dead,mg:!!document.querySelector('.mgov:not([hidden]),#mg:not([hidden])')}});
   await dismissCatch(ctxName);if(await ringClose(ctxName)){continue}
   const tp=await p.evaluate(()=>{const nb=[...document.querySelectorAll('.kmrew button')].find(x=>x.offsetParent&&!x.disabled);if(nb){const q=nb.getBoundingClientRect();return{x:q.x+q.width/2,y:q.y+q.height/2}}const e=[...document.querySelectorAll('*')].find(x=>x.children.length===0&&/Chạm để (tiếp|mở)/.test(x.textContent)&&x.offsetParent);if(!e)return false;const c=e.closest('.kscn,.kcard,[class*=kev],[class*=scn]')||e;const q=e.getBoundingClientRect();return{x:q.x+q.width/2,y:q.y+q.height/2}});
   if(tp){await p.mouse.click(tp.x,tp.y);await p.waitForTimeout(350);if(++TAPS>1500){note('STOP tap-loop',`${tag} ${ctxName}: tap-to-continue > 400`);return 'stuck'}continue}
   const kr=await p.evaluate(()=>{const e=[...document.querySelectorAll('.krbox button')].filter(x=>x.offsetParent&&!x.disabled);const sk=e.find(x=>/Bỏ qua/.test(x.innerText))||e[0];if(sk){sk.click();return true}return false});
   if(kr){await p.waitForTimeout(250);continue}
   if(!st.vis){if(st.q>0){let s2;for(let w=0;w<14;w++){await p.waitForTimeout(250);s2=await p.evaluate(()=>({v:!document.getElementById('modal').hidden||!!document.querySelector('.krbox button'),q:Q.length,qt:Q.map(m=>m.t||'?').join('/')}));if(s2.v||!s2.q)break}if(!s2.v&&s2.q>0){/* PLAYSTOP-DAYQ-2: a card held BY DESIGN behind a layer she can see and tap (gate (c) jdayq: a .kmov scene such as the night «Lật thẻ bài» flip deck, the dawn «Tuần lục» book, a focused ring) is not a hidden queue: a person plays that layer (its button / a tap on the scene / ✕) and then the card shows */
   for(let L=0;L<12&&!s2.v&&s2.q>0;L++){const lay=await p.evaluate(()=>{const sh=e=>e&&(e.id?'#'+e.id:'')+'.'+String(e.className).split(' ').slice(0,3).join('.');let a=null,dawn=false;try{a=dqActEl();dawn=dqDawn()}catch(e){}if(!a&&!dawn)return null;const host=a&&a!==document.body?a:(dawn?document.getElementById('dawn'):null);if(!host)return{what:sh(a)||'body',x:null};const vis=b=>{const r=b.getBoundingClientRect();if(r.width<4||r.height<4||b.disabled)return false;const t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return t&&(t===b||b.contains(t))};const B=[...host.querySelectorAll('button')].filter(vis);const pick=B.find(b=>b.matches('.kmend'))||B.find(b=>/^[✕×]$/.test(b.textContent.trim())||/kit-x/.test(b.className))||B[B.length-1];let q;if(pick)q=pick.getBoundingClientRect();else q=host.getBoundingClientRect();return{what:sh(host)+(dawn?' (dawn)':''),btn:pick?pick.textContent.trim().slice(0,16):'(scene tap)',x:q.left+q.width/2,y:q.top+q.height/2}});
    if(!lay||lay.x==null)break;note('info',`${tag} ${ctxName}: card held behind an on-screen layer ${lay.what} → tap «${lay.btn}»`);LAYERS.push(lay.what.split('.').slice(0,2).join('.')+' «'+lay.btn+'»');await p.mouse.click(lay.x,lay.y);await p.waitForTimeout(900);s2=await p.evaluate(()=>({v:!document.getElementById('modal').hidden||!!document.querySelector('.krbox button'),q:Q.length,qt:Q.map(m=>m.t||'?').join('/')}))}
   if(s2.v||!s2.q){if(LAYERS.length)note('info',`${tag} ${ctxName}: after playing the layer(s) the card is ON SCREEN (dialog=${s2.v}, Q=${s2.q})`);continue}}
  if(!s2.v&&s2.q>0){const nx=await p.evaluate(()=>{const e=document.getElementById('next');return e?{t:e.innerText.replace(/\s+/g,' '),d:e.disabled}:null});await p.screenshot({path:'/tmp/claude-0/s/hq-'+DEV+seed+'.png'});await clickAt('#next',0);await p.waitForTimeout(1500);const af=await p.evaluate(()=>({v:!document.getElementById('modal').hidden,q:Q.length}));if(process.env.PSDBG){const tr=await p.evaluate(()=>{const real=Q;const lines=[];const M=document.getElementById('modal');const px=new Proxy(real,{get(t,k){if(k==='length'||k==='0'){const st=(new Error().stack||'').split('\n').slice(2,4).map(l=>{const m=l.match(/at (\S+).*html:(\d+)/);return m?m[1]+'@'+m[2]:''}).join('<');lines.push(k+'@'+st)}const v=t[k];return typeof v==='function'?v.bind(t):v},set(t,k,v){t[k]=v;return true}});Q=px;let err=null;try{showModal()}catch(e){err=e.message}finally{Q=real}
  let o={};try{o={act:(()=>{const a=dqActEl();return a?(a.id||a.className):null})(),dawn:dqDawn(),free:dqFreeScreen(),qh:dqQHidden(),play:dqPlaying(),ghost:dqEncGhost(),ring:!!(window.kitRing&&kitRing.cur),df:!!(window.DF&&DF.F),enc:!!(window.DF&&DF.encM),rf:window.RF&&{h:RF.held,w:RF.wantModal,d:RF.depth},q0:Object.keys(Q[0]||{}).join('|'),mg:!!S.mg,stat:DQ.stat,user:DQ.user,mine:!!DQ.mine,park:!!DQ.park}}catch(e){o.e=e.message}
  return {err,hid:M.hidden,mcls:M.className,n:lines.length,tail:lines.slice(-10),o}});console.log('PSDBG',JSON.stringify(tr).slice(0,3000))}note('info',`${tag} ${ctxName}: hidden Q [${s2.qt}] #next=${JSON.stringify(nx)} -> after one #next tap: dialog=${af.v} Q=${af.q}`);note('STOP hidden-queue',`${tag} ${ctxName}: Q=${s2.q} [${s2.qt}] no dialog on screen`);await p.evaluate(()=>{Q.length=0});return 'stuck'}continue}return 'ok'}
   if(!st.bt.length){note('STOP dead-dialog',`${tag} ${ctxName}: «${st.title}» no enabled button`);await p.evaluate(()=>{Q.length=0;document.getElementById('modal').hidden=true});return 'stuck'}
   const n=st.bt.length;const k=(pick++)%n;const r=await clickAt('#modal button',k);
   if(!r){continue}
   if(r.covered){/* try the others */let done=false;for(let j=0;j<n&&!done;j++){const r2=await clickAt('#modal button',j);if(r2&&!r2.covered)done=true}if(!done){/* PLAYSTOP-DAYQ-2: the cover is a kit scene ON TOP of the dialog (the night «Lật thẻ bài» flip deck .kcf over «Kính sự phòng báo tin»): a person plays the scene first, then the dialog is free */
     const cov=await p.evaluate(()=>{const m=[...document.querySelectorAll('.kmov')].find(e=>e.isConnected&&e.getBoundingClientRect().width>10&&getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden');if(!m)return null;const vis=b=>{const r=b.getBoundingClientRect();if(r.width<4||r.height<4||b.disabled)return false;const t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return t&&(t===b||b.contains(t))};const B=[...m.querySelectorAll('button')].filter(vis);const pk=B.find(b=>b.matches('.kmend'))||B[B.length-1];const q=(pk||m).getBoundingClientRect();return{what:'.'+String(m.className).split(' ').slice(0,2).join('.'),btn:pk?pk.textContent.trim().slice(0,16):'(scene tap)',x:q.left+q.width/2,y:q.top+q.height/2}});
     if(cov&&COVPLAY++<40){note('info',`${tag} ${ctxName}: «${st.title}» under an on-screen scene ${cov.what} → tap «${cov.btn}»`);LAYERS.push(cov.what+' over dialog «'+cov.btn+'»');await p.mouse.click(cov.x,cov.y);await p.waitForTimeout(900);continue}
     await p.screenshot({path:'/tmp/claude-0/s/cov-'+DEV+'-'+seed+'-'+(++SHOT)+'.png'});note('STOP covered-dialog',`${tag} ${ctxName}: «${st.title}» buttons covered by ${r.by}`);await p.evaluate(()=>{Q.length=0;document.getElementById('modal').hidden=true});return 'stuck'}}
  }
  note('STOP dialog-loop',`${tag} ${ctxName}: dialog chain > 260`);return 'stuck'};
 await settle('intro');
 await p.evaluate(()=>{S.bac=9999;try{render()}catch(e){}});
 const clicked=new Set(),bclicks=new Set();
 for(let round=0;round<BUOI;round++){
  await settle('buổi'+round);
  /* her own people on the stage: open each servant's pop card (popIdx, the same call the figure tap makes) and press every enabled button with a real mouse click */
  await byText('button','Hành sự');await p.waitForTimeout(200);
  const who=await p.evaluate(()=>curPeople().map((x,i)=>({i,k:x.kind,n:(x.ref&&x.ref.name)||x.name})).filter(x=>/^(serv|maid|ty|eunuch|ksp)$/.test(x.k)||(x.k==='serv')));
  if(!who.length)note('info',`${tag} b${round}: no servant on this stage`);
  for(const w of who.slice(0,6)){
   for(let g=0;g<14;g++){
    await dismissCatch('stage '+w.n);
    const ok=await p.evaluate(i=>{const pp=curPeople();if(!pp[i])return false;popIdx=i;renderStage();return true},w.i);if(!ok)break;await p.waitForTimeout(900);
    if(process.env.DUMP&&round===0&&g===0)console.log('HOST '+w.n+': '+await p.evaluate(()=>[...document.querySelectorAll('body *')].filter(e=>e.offsetParent&&!e.closest('.kpc-src')&&e.children.length<4&&/Thưởng phạt|Tâm sự|Trò chuyện|Tiến cử/.test(e.innerText||'')&&e.getBoundingClientRect().width>40).slice(0,6).map(e=>{let c='',a=e;for(let i=0;i<5&&a;i++){c+=a.tagName+'.'+String(a.className).split(' ').slice(0,2).join('.')+(a.getAttribute('role')?'[r='+a.getAttribute('role')+']':'')+' < ';a=a.parentElement}return c}).join('\n')));if(process.env.DUMP&&round===0&&g===0)console.log('DUMP '+w.n+': '+await p.evaluate(()=>[...document.querySelectorAll('.pcpop button')].filter(e=>e.offsetParent).map(e=>e.innerText.replace(/\s+/g,' ').slice(0,24)+(e.disabled?'(DIS)':'')).join(' ; ')));
    const nxt=await p.evaluate(done=>{const els=[...document.querySelectorAll('.pcpop button')].filter(e=>e.offsetParent&&!e.disabled&&!e.classList.contains('kit-x')&&e.id!=='popx');for(let i=0;i<els.length;i++){const e=els[i];const key=e.innerText.replace(/\s+/g,' ').slice(0,30)+'|'+[...e.attributes].filter(a=>/^data-/.test(a.name)).map(a=>a.name+'='+a.value).join('&');if(!done.includes(key))return{i,key,txt:e.innerText.replace(/\s+/g,' ').slice(0,40)}}return null},[...clicked].filter(k=>k.startsWith(w.n+'#')).map(k=>k.slice(w.n.length+1)));
    if(!nxt)break;clicked.add(w.n+'#'+nxt.key);
    /* an act whose button is a hidden kitPick source (.kpc-src): the plaque calls b.click() on it, so do the same; any other button gets a real mouse click */
    const src=await p.evaluate(i=>{const e=[...document.querySelectorAll('.pcpop button')].filter(e=>e.offsetParent&&!e.disabled&&!e.classList.contains('kit-x')&&e.id!=='popx')[i];if(e&&e.closest('.kpc-src')){e.click();return true}return false},nxt.i);
    const r=src?{covered:false,txt:nxt.txt}:await clickAt('.pcpop button:not(.kit-x):not(#popx)',nxt.i);
    if(!r)continue;
    if(r.covered){await p.screenshot({path:'/tmp/claude-0/s/cb-'+DEV+seed+'-'+(++SHOT)+'.png'});note('STOP covered-button',`${tag} b${round} ${w.n}: «${r.txt}» covered by ${r.by} ${r.geo}`);continue}
    note('click',`${tag} b${round} ${w.n}: «${nxt.txt}»`);
    const res=await settle('after «'+nxt.txt+'» on '+w.n);
    if(res==='stuck')break;
   }
   await p.evaluate(()=>{try{popIdx=null;renderStage()}catch(e){}})
  }
  /* phase B: EVERY act of every servant card by the engine's own path (talkOpts → talk(oi), what a plaque pick runs), one fresh visit per act; dialogs settled by real taps */
  const nOpt=await p.evaluate(()=>curPeople().map((x,i)=>({i,k:x.kind,n:(x.ref&&x.ref.name)||x.name,c:(()=>{try{return talkOpts(x).length}catch(e){return -1}})()})).filter(x=>x.k==='serv'));
  for(const w of nOpt.slice(0,4)){for(let oi=0;oi<Math.min(w.c,14);oi++){
   await dismissCatch('B '+w.n);
   const info=await p.evaluate(([i,oi])=>{try{const pp=curPeople();const x=pp[i];if(!x||x.kind!=='serv')return null;const a=talkOpts(x)[oi];if(!a)return null;if(a.lock||a.off)return{n:a.n,skip:1};S.visit=S.visit||{};S.visit.talked=false;S.visit.tk={};popIdx=i;if(Q.length)return{n:a.n,skip:2};const bac=S.bac;talk(oi);return{n:a.n,q:Q.length}}catch(e){return{err:String(e.message).slice(0,100)}}},[w.i,oi]);
   if(!info||info.skip)continue;if(info.err){note('STOP js-error',`${tag} b${round} B ${w.n} act#${oi}: ${info.err}`);continue}
   note('click',`${tag} b${round} B ${w.n}: ${info.n}`);bclicks.add(w.n+'|'+info.n);
   const res=await settle('B «'+info.n+'» on '+w.n);if(res==='stuck')break;
   await p.evaluate(()=>{try{render()}catch(e){}});
  }}
  /* turn the buổi (PLAYSTOP-DAYQ-2: settle first — a card posted by the last act is answered before «Sang buổi», as a person would) */
  if(await settle('before Sang buổi '+round)==='stuck')continue;
  const adv=await p.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>x.offsetParent&&!x.disabled&&x.id==='next');if(!e)return null;const t=e.innerText.replace(/\s+/g,' ');e.click();return t});
  if(adv===null){const d=await p.evaluate(()=>({modal:!document.getElementById('modal').hidden,act:(()=>{try{const a=dqActEl();return a&&(a.id+'.'+String(a.className).slice(0,40))}catch(e){return 'err'}})(),dawn:(()=>{try{return dqDawn()}catch(e){return 'err'}})(),nx:(()=>{const e=document.getElementById('next');return e?{d:e.disabled,t:e.innerText.replace(/\s+/g,' '),vis:!!e.offsetParent}:null})(),dead:!!S.dead,q:Q.length,txt:[...document.querySelectorAll('button')].filter(x=>x.offsetParent).map(x=>x.innerText.slice(0,16)).slice(0,12)}));note(d.dead?'info':'STOP no-sang-buoi',`${tag} b${round}: no «Sang buổi» button; dead=${d.dead} Q=${d.q} modal=${d.modal} act=${d.act} dawn=${d.dawn} next=${JSON.stringify(d.nx)} ${d.txt.join('|')}`);if(d.dead)break}
  await p.waitForTimeout(300);
  const stq=await p.evaluate(()=>({q:Q.length,v:!document.getElementById('modal').hidden}));
  if(adv&&!stq.q&&!stq.v){/* buổi turned silently: ok */}
 }
 for(const e of errs.slice(0,6))note('STOP js-error',`${tag}: ${e}`);
 const fin=await p.evaluate(()=>({wk:typeof wk==='function'?wk():null,staff:S.staff.length,dead:!!S.dead,bac:S.bac}));note('end',`${tag} ${JSON.stringify(fin)} clicks=${clicked.size} acts=${bclicks.size}`);
 await ctx.close()}
await b.close();
const cl=rows.filter(r=>r[0]==='click').length;console.log(rows.filter(r=>process.env.SHOWCLICK||r[0]!=='click').map(r=>r.join(' ')).join('\n'));console.log('layers played: '+JSON.stringify(Object.entries(LAYERS.reduce((a,k)=>(a[k]=(a[k]||0)+1,a),{}))));console.log(`clicks=${cl} stoppers=${stops.length}`);process.exit(stops.length?1:0)})();
