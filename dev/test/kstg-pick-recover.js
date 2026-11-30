/* kstg-pick-recover (B-PLAYSTOP-LIFEEND, flight 29/11): a talk / place stage card (#modal .dlg.kstage.kstalk, e.g. the tú nữ «Đông sở» selection
   card, pid selxD, kitKind "pick") shows its answers ONLY as THẺ GỖ TREO (kitPick §98); its hand cards are visibility:hidden and stage taps are
   ignored in the kspick state. kitPick keeps ONE board (CUR): when that board is destroyed or never opened (seen on LIVE c2ac3711 iPad 1180x820:
   dl.__kstT = {asked:true, P:null}, no .kpk on screen, «Sang buổi» grey, ☰ refused while a card is queued) nothing re-opens it → the player is stuck
   until a reload. This test reaches the card by real taps (realtap.js), then drops the board the way any other kitPick.open / destroy does, and asks:
   do the answers come back by themselves within 3 s, and can a REAL tap choose one?  FAIL on LIVE = no recovery path.
   usage: node dev/test/kstg-pick-recover.js [index.html] [fold|ipad] [tries=8] */
'use strict';
const {chromium}=require('./lib/dlgs-off').pw('tap')/* play bot: a side-line / road dialogue scene is tapped through like a player (lib/dlgs-off; LC44 restack of road-dialogue r1, law 11) */;const fs=require('fs'),path=require('path');const RT=require('./realtap.js');
const src=fs.readFileSync(path.join(__dirname,'lifeend-play.js'),'utf8');
const LOOKS=src.match(/const LOOK=(\(exitSrc,allowNew\)=>\{[\s\S]*?return out\});\n/)[1];const EXS=src.match(/const EXIT_RE=\/(.*)\/i;/)[1];
const GAME=path.resolve(process.argv[2]||path.join(__dirname,'../index.html'));const DEV=process.argv[3]||'ipad';const TRIES=+(process.argv[4]||8);
const W=DEV==='ipad'?[1180,820]:[755,1000];
let fails=0;const ok=(c,m,x)=>{console.log((c?'PASS ':'FAIL ')+m+(x!==undefined?' · '+JSON.stringify(x).slice(0,600):''));if(!c)fails++};
(async()=>{const b=await chromium.launch();let done=false;
 for(let t=0;t<TRIES&&!done;t++){const ctx=await b.newContext({viewport:{width:W[0],height:W[1]},hasTouch:DEV!=='ipad',isMobile:DEV!=='ipad',serviceWorkers:'block',reducedMotion:'reduce'});
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));const rt=RT.make(p,{dev:DEV,log:process.env.KP_DBG?(x=>{if(x&&x.screen==='kspick')console.log('RTLOG',JSON.stringify(x).slice(0,500))}):undefined});
  const look=()=>p.evaluate(([x,e])=>(0,eval)('('+x+')')(e,true),[LOOKS,EXS]);
  await p.goto('file://'+GAME);await p.waitForFunction(()=>typeof start==='function'&&typeof kitPick!=='undefined',null,{timeout:0});await p.waitForTimeout(2500);
  /* real taps until a kspick stage card with its plaques ON SCREEN */
  const ST=()=>p.evaluate(()=>{const M=document.getElementById('modal');const dl=M&&!M.hidden&&M.querySelector('.dlg.kstage.kstalk.kspick');if(!dl)return null;const T=dl.__kstT||{};
   const vis=[...document.querySelectorAll('.kpk .kpk-n')].filter(e=>{const r=e.getBoundingClientRect();return r.width>8&&r.height>8&&r.top<innerHeight&&r.bottom>0}).length;
   return {t:Q[0]&&Q[0].t,pid:Q[0]&&Q[0].pid,asked:!!T.asked,P:!!T.P,open:!!(T.P&&T.P.open),plaques:vis,next:document.getElementById('next').disabled}});
  let s=null;for(let i=0;i<220;i++){s=await ST();if(s&&s.plaques>0)break;const L=await look();if(L.screen==='board'&&L.st&&L.st.turn>=2)break;
   if(!L.tap){await p.waitForTimeout(500);continue}if(L.tap.pt)await (DEV==='ipad'?p.mouse.click(...L.tap.pt):p.touchscreen.tap(...L.tap.pt));else if(/:opt$/.test(L.tap.why))await rt.choose(L.tap.sel,{});else await rt.tap(L.tap.sel,{});await p.waitForTimeout(400)}
  if(!(s&&s.plaques>0)){console.log('try',t,'no kspick stage card reached');await ctx.close();continue}
  done=true;ok(true,`[${DEV}] reached a kspick stage card with plaques by real taps`,s);
  /* the board goes away (another kitPick.open/destroy elsewhere, CUR is single) */
  if(!process.env.KP_NODROP)await p.evaluate(()=>{try{kitPick.destroy()}catch(e){}});await p.waitForTimeout(3000);
  const s2=await ST();ok(s2&&s2.plaques>0,`[${DEV}] the answers come back on screen by themselves within 3 s`,s2);
  /* a person taps the stage: nothing else to press */
  await (DEV==='ipad'?p.mouse.click(W[0]/2,W[1]*.45):p.touchscreen.tap(W[0]/2,W[1]*.45));await p.waitForTimeout(1500);
  /* KK83 (RV-197b flake «tap chooses»: realtap DEAD BUTTON cover div.kscn-veil): a kit scene (.kscn, e.g. the tú nữ selection scene) can stand over the stage card;
     she taps it through (its kit end button .kmend, else the layer) before she uses the plaques under it */
  for(let k=0;k<12;k++){const sc=await p.evaluate(()=>{const L=[...document.querySelectorAll('.kscn')].filter(x=>x.getClientRects().length&&getComputedStyle(x).visibility!=='hidden');if(!L.length)return '';return L[L.length-1].querySelector('.kmend')?'end':'layer'}).catch(()=>'');if(!sc)break;
   if(sc==='end')await rt.tap('.kscn .kmend',{screen:'kspick',label:'scene end'}).catch(()=>{});else await rt.tap('.kscn',{screen:'kspick',label:'scene (skip)',settled:true}).catch(()=>{});await p.waitForTimeout(900)}
  const s3=await ST();
  const n0=await p.evaluate(()=>Q.length&&Q[0].t);let chosen=false;
  if(s3&&s3.plaques>0){const h=await p.$('.kpk .kpk-b:not([disabled]):not(.off)');/* KK83: the plaque button is .kpk-b (kfoc-b) inside .kpk-n */if(h){if(process.env.KP_DBG)console.log('DBG before tap',JSON.stringify(await p.evaluate(()=>({kpk:document.querySelectorAll('.kpk').length,open:!!(kitPick.current()&&kitPick.current().open),b:document.querySelectorAll('.kpk .kpk-b').length}))),await h.evaluate(e=>e.isConnected));const tr=await rt.tap(h,{screen:'kspick',label:'plaque'});if(process.env.KP_DBG)console.log('DBG tap ok',tr,JSON.stringify(await p.evaluate(()=>({kpk:document.querySelectorAll('.kpk').length,up:!!document.querySelector('.kpk .kpk-up')}))));await p.waitForTimeout(700);const g=await p.$('.kpk .kpk-gob, .kpk .khok');/* KK83: the kit «Chọn» chip is .kbtn.khok.kpk-gob INSIDE the lifted plaque (jkpick §98 CHỌN v2); the old selector looked under .khconf and never found it */if(process.env.KP_DBG)console.log('DBG after plaque',JSON.stringify(await p.evaluate(()=>{const u=document.querySelector('.kpk .kpk-up,.kpk .kpk-cf');const c=document.querySelector('.kpk .kpk-gob');const r=c&&c.getBoundingClientRect();const h=r&&document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {up:!!u,conf:!!c,confTag:c&&c.tagName,r:r&&[r.left,r.top,r.width,r.height].map(Math.round),hit:h&&(h.className||h.tagName).toString().slice(0,60),q:Q.length&&Q[0].t,qn:Q.length}})),!!g);/* KK83: the kit ✓ IS .khconf.kpk-conf.kpk-go (jkpick) — the old selector only looked for a child */if(g){await rt.tap(g,{screen:'kspick',label:'Chọn'});await p.waitForTimeout(1500)}else{await rt.tap(h,{screen:'kspick',label:'plaque 2nd tap = Chọn'});await p.waitForTimeout(1500)}}
   chosen=await p.evaluate(t=>!(Q.length&&Q[0].t===t&&!document.getElementById('modal').hidden),n0);if(process.env.KP_DBG)console.log('DBG after ok',JSON.stringify(await p.evaluate(()=>({q:Q.length&&Q[0].t,qn:Q.length,mh:document.getElementById('modal').hidden,kpk:!!document.querySelector('.kpk')}))))}
  ok(chosen,`[${DEV}] a real tap chooses an answer and the card moves on`,{s3});
  ok(!errs.length,`[${DEV}] no page error`,errs);await ctx.close()}
 if(!done)ok(false,`[${DEV}] could not reach a kspick stage card in ${TRIES} lives`);
 await b.close();console.log('kstg-pick-recover: FAIL '+fails);process.exit(fails?1:0)})();
