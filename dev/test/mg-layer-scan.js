/* mg-layer-scan (KIT-MG-BACK, B-KIT-D-5, law 11 whole family; KIT 32.10a) — node dev/test/mg-layer-scan.js [index.html] [WxH]
   Family: «another game layer over the mini-game frame's ✕» (LIVE mg-back FAIL 1: #kxcatch tap catcher of a result card, #kdaytc day-title card).
   Every floating layer the game can show by itself (not a dialog: the act result card #rtoast + its tap catcher #kxcatch, the one-line pill
   #kupdline, the top-bar toast #ktbtoast, the day-title card #kdaytc) is shown through its REAL function before / after / during the
   opening of every mini-game caller kind (kg82: tsGame, playArt, slapGame, tdPlay, startContest). After the frame is unveiled (kg82Veil,
   BAL.mgVeilMs) the frame's ✕ «Quay lại» must be the top element at its centre (a real tap reaches it).
   Prints one row per case: caller | layer | when | layer in page | top element at the ✕ → ok / COVERED, then the count. Exit 1 when any case is covered. */
const {chromium}=require('playwright');const path=require('path');
const URL0=process.argv[2]||'index.html';const URL=/^(https?|file):/.test(URL0)?URL0:'file://'+path.resolve(URL0);
const [VW,VH]=(process.argv[3]||'755x1000').split('x').map(Number);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:VW,height:VH}});await require('./lib/veil').guard(p);
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);
 const R0=await p.evaluate(async()=>{localStorage.clear();SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;Q.length=0;
  const sleep=t=>new Promise(r=>setTimeout(r,t));const md=()=>{const m=document.getElementById('modal');if(m)m.hidden=true};md();S.suc=100;S.bac=999;S.ap=9;try{render()}catch(e){}
  await sleep(3500);/* the new life's own day title / opening scene end first */
  const nop=()=>{};
  const G=[['tsGame',()=>tsGame({kind:"duho",odds:50,onDone:nop})],['playArt',()=>playArt({art:"mua",title:"Tự học",onDone:nop})],
   ['slapGame',()=>slapGame({dodge:false,by:'x',title:"Giáng tay",rows:[],go:"Tát",skip:"Tát luôn",skipSub:"",onDone:nop})],
   ['tdPlay',()=>{TDS.busy=false;S.mg=null;tdPlay("cong","self")}],['startContest',()=>startContest({art:"dan",title:"Hội Thượng nguyên",onDone:nop})]];
  /* the result card exactly as its makers draw it (j42 srvToast / j25 body; srvToast itself is wrapped by the co-op UI capture here): #rtoast.rtoast.on,
     7 s timer; the kit watch (jk4 32.10) arms its catcher #kxcatch */
  const toast=()=>{let t=document.getElementById('rtoast');if(!t){t=document.createElement('div');t.id='rtoast';document.body.appendChild(t)}t.onclick=()=>t.classList.remove('on');
   t.className='rtoast bad';t.innerHTML='<b class="seal">CẤM</b><div class="rt"><b>Thử lớp nổi</b></div>';void t.offsetWidth;t.classList.add('on');clearTimeout(window.__rtT);window.__rtT=setTimeout(()=>t.classList.remove('on'),7000)},day=()=>kitDayTitleShow({n:3,name:'Thử ngày'}),line=()=>kitLine('Thử dòng báo',4000),tb=()=>kitLineToast('Thử báo trên');
  const ghost=async open=>{toast();await sleep(300);const c=document.getElementById('kxcatch');if(c&&!c.hidden)c.dispatchEvent(new PointerEvent('pointerup',{bubbles:true}));open()};
  const L=[['#rtoast+#kxcatch','before',async o=>{toast();await sleep(150);o()}],['#rtoast+#kxcatch','after',async o=>{o();await sleep(200);toast()}],
   ['#kxcatch ghost 400ms','closing',ghost],['#kdaytc','before',async o=>{day();await sleep(150);o()}],['#kdaytc','after',async o=>{o();await sleep(200);day()}],
   ['#rtoast HELD (7.4)','before',async o=>{toast();await sleep(60);const t=document.getElementById('rtoast');if(!t){window.__noCard=(window.__noCard||0)+1;o();return}t.classList.add('karesult');RF.held=true;try{RF.front()}catch(e){}await sleep(150);o()}],
   ['#kupdline','after',async o=>{o();await sleep(200);line()}],['#ktbtoast','after',async o=>{o();await sleep(200);tb()}]];
  const clean=async()=>{try{kg82Close()}catch(e){}document.querySelectorAll('body>*>.kmst').forEach(e=>e.parentElement.remove());document.querySelectorAll('#klife,#kmrew,#kdaytc,#kload').forEach(e=>e.remove());/* the first-run download screen #kload too (lib/s-ambient liftCovers would also TAP the day title this scan shows on purpose) */
   const t=document.getElementById('rtoast');if(t)t.classList.remove('on','karesult','kres-hold','kres-front');try{RF.held=false}catch(e){}try{kitCatchOff()}catch(e){}Q.length=0;md();await sleep(600)};
  const top=()=>{const x=document.querySelector('#kg82 .kit-x[data-kitx=kgback]');if(!x)return'no ✕';const r=x.getBoundingClientRect();const t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
   return t&&(t===x||x.contains(t))?'':t?((t.id?'#'+t.id:t.tagName)+' '+String(t.className||'').slice(0,30)):'nothing'};
  const out=[],settle=[];
  for(const [gn,gf] of G)for(const [ln,when,f] of L){await clean();await f(gf);
   /* the frame is veiled until its pictures decode (kg82Veil, cap BAL.mgVeilMs): judge once it shows */
   const t0=performance.now();for(;;){const d=document.getElementById('kg82');if(d&&getComputedStyle(d).visibility!=='hidden')break;if(performance.now()-t0>(BAL.mgVeilMs||1500)+1500)break;await sleep(50)}
   await sleep(450);/* past every ghost window (400 ms) and one rAF */
   let cov=top();/* a hit on the frame's OWN part (its header re-drawn that frame) is not a layer over it: judge again 300 ms later, and print it */
   if(cov&&!/^#(kxcatch|kdaytc|rtoast|kupdline|ktbtoast)\b/.test(cov)){await sleep(300);const c2=top();if(!c2){settle.push(gn+' '+ln+' '+when+': '+cov);cov=''}else cov=c2}
   const pres={'#rtoast+#kxcatch':()=>!!document.querySelector('#rtoast.on'),'#kxcatch ghost 400ms':()=>true,'#kdaytc':()=>!!document.getElementById('kdaytc'),'#rtoast HELD (7.4)':()=>!!document.querySelector('#rtoast.on.karesult'),
    '#kupdline':()=>!!document.getElementById('kupdline'),'#ktbtoast':()=>!!document.getElementById('ktbtoast')}[ln];
   out.push([gn,ln,when,cov,pres?pres():'?'])}
  await clean();out.settle=settle;return {out,settle}});
 const rows=R0.out;let bad=0,miss=0;for(const [g,l,w,t,pr] of rows){if(t)bad++;if(!pr)miss++;console.log(`| ${g} | ${l} | ${w} | layer in page: ${pr?'yes':'NO'} | ${t?'COVERED by '+t:'✕ on top'} |`)}
 if(miss)console.log(`WARN ${miss} case(s) whose layer was not in the page at judge time (its own timer / park removed it) — the case still proves nothing covers the ✕`);
 if(R0.settle.length)console.log('NOTE frame settling (its own header hit once, the ✕ on top 300 ms later): '+R0.settle.join(' · '));
 console.log(`${VW}x${VH}: ${bad} covered / ${rows.length} cases; page errors ${errs.length}`+(errs.length?' '+JSON.stringify(errs.slice(0,3)):''));
 await b.close();process.exit(bad||errs.length?1:0)})();
