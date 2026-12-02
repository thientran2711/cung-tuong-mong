/* D-PLAY-B real-touch check (law 12: Fold 755x1000 + iPad 1180x820, every tap = touchscreen.tap on the visible element's centre): the evening drama of
   the selection (B16) is opened, its talk bubbles and one stance card are TAPPED; the BÁO list (B52) is shown and its button tapped. Read-only DOM reads
   find the elements. PASS = the plate / bubbles / result never print the name of a girl she has only seen, and the BÁO sentence has no «???».
   usage: DEV=fold|ipadAir node dev/test/d-play-b/d-play-b-touch.js [root]   (CTM_ROOT = another built root, e.g. LIVE) */
const {chromium}=require('playwright');const path=require('path');const D=require(path.join(__dirname,'../lib/device'));
const ROOT=path.resolve(process.env.CTM_ROOT||process.argv[2]||path.join(__dirname,'../../..'));const sleep=t=>new Promise(r=>setTimeout(r,t));
(async()=>{const dev=process.env.DEV||'fold';const srv=await D.serveRoot(ROOT);const b=await chromium.launch();const ctx=await D.newDeviceContext(b,dev);const p=await ctx.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));await p.route(/ctm-img|workers\.dev/,r=>r.fulfill({status:404,body:''}));
 await p.addInitScript(()=>{let a=20261201;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}});
 let g=await D.openHost(p,srv.url);await g.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function',null,{timeout:240000});await sleep(1500);g=D.gameFrame(p);
 const tap=async(fn,arg)=>{const h=await g.evaluateHandle(fn,arg);const el=h.asElement();if(!el)return false;await el.scrollIntoViewIfNeeded().catch(()=>{});const bb=await el.boundingBox();if(!bb)return false;
  /* the game may sit in a scaled frame: boundingBox is page-space already */await p.touchscreen.tap(bb.x+bb.width/2,bb.y+bb.height/2);await sleep(700);return true};
 const rows=[];
 /* B16 */
 const who=await g.evaluate(()=>{const st=document.createElement('style');st.textContent='#kroul,#kload,#klife,.kmov,.kmfls,#kpodov,#dawn,.krbox{display:none!important}';document.head.appendChild(st);
  window.__forceOrigin='thd';document.getElementById('title').hidden=true;try{store.set(NL_KEY,null)}catch(e){}start();window.__forceOrigin=null;Q.length=0;
  S.selx=S.selx||{};S.selx2=S.selx2||{v:SELX_V};const Z=S.selx2;selxDay1();selxDay(1);Q.length=0;Z.home=(Z.rooms[0]||{}).so;Z.at=Z.home;Z.kh=BAL.time.khac;
  const G=Z.girls.filter(v=>k61St(v)<1).slice(0,3);G.forEach(v=>k61Know(v,'',true,1));Q.length=0;selxDrama('dorm',G,()=>{});const m=Q[0];showModal();return {names:G.map(v=>v.name),who:m&&m.who&&m.who.__kp&&m.who.__kp.name}});
 const seen=[];const grab=async()=>seen.push(await g.evaluate(()=>(document.getElementById('modal')||document.body).innerText.replace(/\s+/g,' ').slice(0,600)));
 await sleep(900);await grab();
 for(let i=0;i<6;i++){const t=await tap(()=>[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&/Chạm để tiếp/.test(e.textContent||'')&&e.children.length<3}).pop()||null);if(!t)break;await grab()}
 /* D-PLAY-B-FIX (RV-D-29 note: iPad run missed the stance card 1 of 3): WAIT for the card — it slides in after the last bubble; tap only once its box is
    visible AND still (two reads 250 ms apart agree), then confirm the tap took (the card left the page); up to 3 taps inside a 12 s window */
 const STANCE=()=>{const M=document.getElementById('modal');return M&&!M.hidden&&[...M.querySelectorAll('button,.opt,.kopt,[data-i]')].find(e=>{const r=e.getBoundingClientRect();return r.width>40&&r.height>24&&r.bottom>0&&r.top<innerHeight&&getComputedStyle(e).visibility!=='hidden'&&/Tốn|khắc/.test(e.textContent||'')})||null};
 const box=async()=>{const h=await g.evaluateHandle(STANCE);const el=h.asElement();if(!el)return null;await el.scrollIntoViewIfNeeded().catch(()=>{});const bb=await el.boundingBox();return bb?{el,bb}:null};
 let tapped=false;for(let i=0,taps=0;i<48&&!tapped&&taps<3;i++){const a=await box();if(!a){await sleep(250);continue}await sleep(250);const c=await box();
  if(!c||Math.abs(c.bb.x-a.bb.x)>1||Math.abs(c.bb.y-a.bb.y)>1||Math.abs(c.bb.width-a.bb.width)>1){continue}
  await p.touchscreen.tap(c.bb.x+c.bb.width/2,c.bb.y+c.bb.height/2);taps++;await sleep(700);tapped=!(await c.el.evaluate(e=>e.isConnected&&e.getBoundingClientRect().width>0).catch(()=>false))}
 await sleep(900);await grab();
 const leak=seen.join(' | ');const named=who.names.filter(n=>leak.includes(n));
 rows.push({cell:'B16 touch: evening drama bubbles + stance tapped',tappedStance:tapped,who:who.who,named,ok:tapped&&!named.length,sample:seen[0].slice(0,160)});
 /* B52 */
 await g.evaluate(()=>{Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true;const U=rivals.filter(v=>v.alive&&!v.out&&!v.queen&&!k61Named(v)).slice(0,2);
  kitModal({kind:'notice',title:'Lễ Phật đản',sections:[{h:'',html:`<p>Vào hầu: ${kitName(U[0])}, ${kitName(U[1])}.</p>`}],btn:'Đã hiểu'})});
 let line='';for(let i=0;i<15&&!line;i++){await sleep(300);line=await g.evaluate(()=>{const P=[...document.querySelectorAll('p')].find(e=>/^Vào hầu:/.test(e.textContent.trim()));return P?P.textContent:''})}
 await sleep(500);line=await g.evaluate(()=>{const P=[...document.querySelectorAll('p')].find(e=>/^Vào hầu:/.test(e.textContent.trim()));return P?P.textContent:''});
 const closed=await tap(()=>{const A=[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&/Đã hiểu/.test(e.textContent||'')});A.sort((x,y)=>x.textContent.length-y.textContent.length);return A[0]||null});
 rows.push({cell:'B52 touch: BÁO list read, «Đã hiểu» tapped',line,closed,ok:!!line&&!/\?\?\?/.test(line)&&closed});
 rows.push({cell:'page errors',ok:!errs.length,errs});await b.close();
 const bad=rows.filter(r=>!r.ok);console.log(JSON.stringify(rows,null,1));console.log(`D-PLAY-B TOUCH (${dev}): ${bad.length?'FAIL '+bad.length:'PASS'}`);process.exit(bad.length?1:0)})();
