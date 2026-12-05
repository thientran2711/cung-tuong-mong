/* e2-endrev-gate (E2-END-REVEAL-3, LE-4 bundle 8 finding; law 11 = the whole family): the life-start loading cover (jload KIT §35.3 #klife «Sửa soạn nhập cung»,
   z 2147483500) must never sit over an END of the life. Every end path that can fire while that cover is still up is played on a real screen, the cover HELD up on
   purpose (every picture of the new life is stalled in the network; the end paintings, kit pictures and the death ink are let through):
     E1–E5  over() endings of the five live directions (giu · quyen · roi · theo · ht) → the K-END-REVEAL painting + its button
     E6     die() (a death) → the kit death ink (KIT §91) → the reveal (tu)
     E7     lãnh cung for life (over «Một đời nơi lãnh cung») → the reveal
     E8     a save that is ON its end card loaded while the cover is up (deser + render + showModal: the end card reopens)
     R1     guard: a NEW life started (start()) from a dead life's end card keeps its own cover (the step-aside is for the dead life only)
     N1     NOT an ending: an ordinary queued dialog opened under the cover (kept as is: the cover is a loading screen, the dialog shows when it lifts — listed only)
   Per E case: the cover was up when the end fired (else SKIP); ≤1.5 s later the top element at the centre of the end scene (reveal / ink / end card) is NOT the cover;
   a REAL tap on the scene button works (ink → reveal → «Một kiếp nhìn lại»); 4 s later the cover has not come back on top (KLIFE.on false, no #klife over the card).
   usage: node dev/test/e2-endrev-gate.js <http url of index.html> [--sizes 755x1000,1180x820] [--shots DIR] [--only E1,E6] [--no-hold]   exit 1 on FAIL
   (http only — file:// has no real network; serve the build with python3 -m http.server or dev/test/rt-serve-build.sh) */
const path=require('path'),fs=require('fs');const {chromium}=require('playwright');
const AR=process.argv.slice(2);const opt=k=>{const i=AR.indexOf(k);return i>=0?AR[i+1]:''};
const URL=AR.find(a=>/^https?:/.test(a));if(!URL){console.log('usage: node dev/test/e2-endrev-gate.js <http url> [--sizes …] [--shots DIR] [--only E1,…]');process.exit(2)}
const SIZES=(opt('--sizes')||'755x1000,1180x820').split(',').map(s=>s.split('x').map(Number));const SHOT=opt('--shots');if(SHOT)fs.mkdirSync(SHOT,{recursive:true});
const ONLY=opt('--only')?opt('--only').split(','):null;const HOLD=!AR.includes('--no-hold');
let bad=0;const rows=[];const log=(ok,n,x)=>{if(!ok)bad++;console.log(ok?'PASS':'FAIL',n,ok||x===undefined?'':JSON.stringify(x).slice(0,500))};
const CASES=[['E1','giu',`over('Thái phi','Tiên đế băng hà, ngươi được tôn làm Thái phi.','Thành Thái phi',true)`],
 ['E2','quyen',`over('Tân đế đăng cơ','Con ngươi lên ngôi.','Tân đế đăng cơ',true)`],
 ['E3','roi',`over('Xuất cung','Ngươi rời cung theo lệ.','Xuất cung',true)`],
 ['E4','theo',`over('Được ban hôn','Hoàng thượng ban hôn cho ngươi.','Được ban hôn',true)`],
 ['E5','ht',`over('Cùng người du ngoạn thiên hạ','Hoàng thượng nhường ngôi.','Theo Hoàng thượng du ngoạn thiên hạ',true)`],
 ['E6','tu',`die('Bệnh nặng')`],
 ['E7','lc',`over('Một đời nơi lãnh cung','Tuổi xuân qua đi trong lãnh cung.','Sống trọn đời nơi lãnh cung',true)`],
 ['E8','load',null],['N1','dlg',null],['R1','new',null]].filter(c=>!ONLY||ONLY.includes(c[0]));
/* the cover: what is on top at (x,y) */
const TOP=`(sel)=>{const e=document.querySelector(sel);if(!e)return{el:0};const b=e.getBoundingClientRect();const x=b.left+b.width/2,y=b.top+b.height/2;const h=document.elementFromPoint(x,y);
 const kl=document.getElementById('klife');return{el:1,x,y,mine:!!h&&(h===e||e.contains(h)),cover:!!h&&!!h.closest('#klife'),hit:h?(h.id||h.className||h.tagName).toString().slice(0,60):'',klife:!!kl&&!kl.classList.contains('out'),on:!!(window.KLIFE&&KLIFE.on)}}`;
/* law 11 scan: every element NOT inside the end scene that draws over it (visible, z above it, overlapping it) — «taps» = it also takes taps (pointer-events) */
const OVER=`(sel)=>{const sc=document.querySelector(sel);if(!sc)return[];const R=sc.getBoundingClientRect();const zOf=e=>{let z=0;for(let x=e;x&&x!==document.body;x=x.parentElement){const v=parseInt(getComputedStyle(x).zIndex);if(!isNaN(v))z=v}return z};const zs=zOf(sc);const out=[];
 for(const e of document.body.children){if(e===sc||e.contains(sc)||sc.contains(e))continue;const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden'||parseFloat(cs.opacity)<.05||e.hidden)continue;
  const z=parseInt(cs.zIndex);if(isNaN(z)||z<=zs)continue;const r=e.getBoundingClientRect();if(r.width<2||r.height<2||r.right<=R.left||r.left>=R.right||r.bottom<=R.top||r.top>=R.bottom)continue;
  out.push((e.id?'#'+e.id:'')+'.'+String(e.className).split(' ').slice(0,3).join('.')+' z'+z+(cs.pointerEvents==='none'?'':' taps'))}return out}`;
async function one(b,w,h,c){const [id,d,code]=c;const T=`${w}x${h} ${id} ${d}`;
 const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:SHOT?2:1,serviceWorkers:'block'});const p=await ctx.newPage();p.setDefaultTimeout(0);
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 /* HOLD: every picture is stalled except the end paintings (BAL.endc.dir rows), kit pictures (img/kit/, core set) and the ink; released at the end of the case */
 let allow=null,held=[],release=false;
 if(HOLD)await p.route(/\.(webp|png|jpe?g)(\?|$)/,async r=>{const u=r.request().url();if(release||!allow||/\/img\/kit\//.test(u)||allow.some(a=>u.includes(a)))return r.continue();held.push(r)});
 await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof ser==='function'&&typeof BAL==='object',null,{timeout:0});await p.waitForTimeout(2500);
 allow=await p.evaluate(()=>{const L=[];try{for(const k in BAL.endc.dir){const r=BAL.endc.dir[k];['art','bg','next'].forEach(x=>{if(r[x])L.push(r[x].replace(/^.*img\//,'img/'))})}}catch(e){}return L.concat(['ink','end-'])});
 let save=null;
 if(id==='E8'){/* a save ON its end card, made before the cover comes: life → end → ser() (the cover is lifted between: release pictures for the first life) */
  release=true;held.splice(0).forEach(r=>r.continue().catch(()=>{}));
  await p.evaluate(async()=>{quiet=true;document.getElementById('title').hidden=true;const kl=document.getElementById('kload');if(kl)kl.remove();start();await new Promise(r=>setTimeout(r,4000));
   if(window.KLIFE)KLIFE.go=true;await new Promise(r=>setTimeout(r,800));quiet=false;try{OPT.fxon=true}catch(e){}over('Xuất cung','Ngươi rời cung theo lệ.','Xuất cung',true);await new Promise(r=>setTimeout(r,500));
   try{kmReset()}catch(e){}document.querySelectorAll('.kmov').forEach(e=>e.remove());window.__deadSave=JSON.stringify(ser())});
  /* a fresh page: no picture of that life in memory; stall again */
  await p.unroute(/\.(webp|png|jpe?g)(\?|$)/).catch(()=>{});release=false;held=[];
  await p.route(/\.(webp|png|jpe?g)(\?|$)/,async r=>{const u=r.request().url();if(release||/\/img\/kit\//.test(u)||allow.some(a=>u.includes(a)))return r.continue();held.push(r)});
  save=await p.evaluate(()=>window.__deadSave);await p.goto(URL+(URL.includes('?')?'&':'?')+'g='+Date.now(),{waitUntil:'domcontentloaded',timeout:0});
  await p.waitForFunction(()=>typeof start==='function'&&typeof ser==='function',null,{timeout:0});await p.waitForTimeout(2500);
  await p.evaluate(s=>{const d=JSON.parse(s);document.getElementById('title').hidden=true;const kl=document.getElementById('kload');if(kl)kl.remove();quiet=false;deser(d);render();showModal()},save);
  await p.waitForTimeout(1500);const t=await p.evaluate(`(${TOP})('#modal .dlg')`);
  const gateSeen=await p.evaluate(()=>(KLOAD.lifes||[]).some(x=>!x.cached));
  if(!gateSeen&&!t.cover){rows.push([T,'SKIP (no cover shown)','','']);console.log('SKIP',T,'cover never shown');await ctx.close();return}
  log(!t.cover&&t.mine,`${T} the reopened end card is on top, not under the loading cover`,t);const ov8=await p.evaluate(`(${OVER})('#modal')`);if(ov8.length)console.log('INFO',T,'drawn over the end card:',ov8.join(' | '));
  log(!ov8.some(x=>/taps/.test(x)),`${T} nothing that takes taps is drawn over the end card`,ov8);
  if(SHOT)await p.screenshot({path:path.join(SHOT,`${w}x${h}-${id}-card.png`)});
  await p.waitForTimeout(4000);const t2=await p.evaluate(`(${TOP})('#modal .dlg')`);log(!t2.cover&&!t2.on,`${T} 4 s later: the cover has not come back`,t2);
  rows.push([T,t.cover?'COVERED':'on top','—',t2.cover||t2.on?'cover back':'stays']);
  release=true;held.splice(0).forEach(r=>r.continue().catch(()=>{}));log(errs.length===0,`${T} page errors 0`,errs);await ctx.close();return}
 /* a new life: start() opens the cover (the pictures of this life are held) */
 await p.evaluate(async()=>{quiet=true;document.getElementById('title').hidden=true;const kl=document.getElementById('kload');if(kl)kl.remove();window.__nlInner=1;start();window.__nlInner=0;
  await new Promise(r=>{let n=0;const t=()=>{if((typeof S!=='undefined'&&S&&S.origin&&S.st)||++n>150)r();else setTimeout(t,100)};t()});await new Promise(r=>setTimeout(r,1500));
  /* the Luân hồi wheel of the new life plays first (kmFree waits for it, like a player): wait until it is gone, the cover stays up */
  await new Promise(r=>{let n=0;const t=()=>{if(!document.querySelector('[id^="kroul"],.kroul-ov')||++n>80)r();else setTimeout(t,250)};t()});
  try{kmReset()}catch(e){}document.querySelectorAll('.kmov').forEach(e=>e.remove());Q.length=0;try{document.getElementById('modal').hidden=true}catch(e){}quiet=false;try{OPT.fxon=true}catch(e){}});
 const up=await p.evaluate(()=>({on:!!(window.KLIFE&&KLIFE.on),el:!!document.querySelector('#klife:not(.out)')}));
 if(!up.on){rows.push([T,'SKIP (cover not up)','','']);console.log('SKIP',T,'the cover was not up',up);await ctx.close();return}
 if(id==='R1'){/* the life dies, its end card is up; then a new life starts from it: the new life's cover must show (pictures of the new life still held) */
  await p.evaluate(()=>over('Xuất cung','Ngươi rời cung theo lệ.','Xuất cung',true));await p.waitForTimeout(1500);
  const r=await p.evaluate(async()=>{try{kmReset()}catch(e){}window.__nlInner=1;start();window.__nlInner=0;await new Promise(r=>setTimeout(r,1200));
   return{on:!!(window.KLIFE&&KLIFE.on),go:!!(window.KLIFE&&KLIFE.go),el:!!document.querySelector('#klife:not(.out)'),dead:!!S.dead}});
  log(r.on&&r.el&&!r.go&&!r.dead,`${T} a new life from a dead life's end card keeps its loading cover`,r);rows.push([T,r.on&&r.el?'new life covered (right)':'NO cover','—','—']);
  release=true;held.splice(0).forEach(r=>r.continue().catch(()=>{}));log(errs.length===0,`${T} page errors 0`,errs);await ctx.close();return}
 if(id==='N1'){await p.evaluate(()=>{Q.push({t:'Thử',h:'Một tin nhỏ',x:'Một tin nhỏ trong cung.',o:[{t:'Biết rồi',f:()=>{}}]});showModal()});await p.waitForTimeout(1500);
  const t=await p.evaluate(`(${TOP})('#modal .dlg')`);console.log('INFO',`${T} ordinary dialog under the loading cover: ${t.cover?'covered (waits, by design §35.3)':'on top'}`);
  rows.push([T,t.cover?'covered (by design: loading)':'on top','—','—']);release=true;held.splice(0).forEach(r=>r.continue().catch(()=>{}));await ctx.close();return}
 await p.evaluate(code);
 /* a build without the reveal (LIVE before K-END-REVEAL, A/B only): the end card itself vs the cover */
 if(!(await p.evaluate(()=>typeof window.kitEndReveal==='function'))){await p.waitForTimeout(2500);const t=await p.evaluate(`(${TOP})('#modal .dlg')`);
  console.log('INFO',`${T} (no reveal in this build) end card vs loading cover: ${t.cover?'COVERED':'on top'}`,JSON.stringify(t));rows.push([T,'end card '+(t.cover?'COVERED':'on top'),'—','—']);
  release=true;held.splice(0).forEach(r=>r.continue().catch(()=>{}));await ctx.close();return}
 /* a death: the ink first (a real tap on its button), then the reveal */
 let ink=null;for(let i=0;i<24&&!(await p.$('.kmov.km-endrev'));i++){if(await p.$('.kmov.km-inkov')){if(!ink){await p.waitForTimeout(600);ink=await p.evaluate(`(${TOP})('.kmov.km-inkov .kmst')`);if(SHOT)await p.screenshot({path:path.join(SHOT,`${w}x${h}-${id}-0-ink.png`)})}
   const ib=await p.$('.kmov.km-inkov .kmend');if(ib){const r=await p.evaluate(`(${TOP})('.kmov.km-inkov .kmend')`);if(!r.mine){log(false,`${T} ink button takes the tap`,r);break}await p.mouse.click(r.x,r.y)}}await p.waitForTimeout(500)}
 if(ink)log(!ink.cover,`${T} the death ink is not under the loading cover`,ink);
 await p.waitForSelector('.kmov.km-endrev',{timeout:15000}).catch(()=>{});await p.waitForTimeout(1500);
 const t=await p.evaluate(`(${TOP})('.kmov.km-endrev .kmst')`);const ov1=await p.evaluate(`(${OVER})('.kmov.km-endrev')`);
 log(!ov1.some(x=>/taps/.test(x)),`${T} nothing that takes taps is drawn over the reveal`,ov1);if(ov1.length)console.log('INFO',T,'drawn over the reveal:',ov1.join(' | '));
 if(!t.el){log(false,`${T} reveal opens`,t);await ctx.close();return}
 log(!t.cover&&t.mine,`${T} the end reveal is on top, not under the loading cover`,t);
 await p.waitForSelector('.km-endrev .kmend',{timeout:12000}).catch(()=>{});await p.waitForTimeout(600);
 if(SHOT)await p.screenshot({path:path.join(SHOT,`${w}x${h}-${id}-1-reveal.png`)});
 const r=await p.evaluate(`(${TOP})('.km-endrev .kmend')`);log(r.el&&r.mine,`${T} real tap on the reveal button hits the button`,r);
 let sum=null;if(r.el&&r.mine){await p.mouse.click(r.x,r.y);await p.waitForTimeout(1200);
  sum=await p.evaluate(()=>{const md=document.getElementById('modal');return{vis:!md.hidden&&getComputedStyle(md).visibility!=='hidden',sum:/Một kiếp nhìn lại/.test(md.textContent)}});
  log(sum.vis&&sum.sum,`${T} real tap → the summary card «Một kiếp nhìn lại»`,sum);if(SHOT)await p.screenshot({path:path.join(SHOT,`${w}x${h}-${id}-2-card.png`)})}
 await p.waitForTimeout(4000);const t2=await p.evaluate(`(${TOP})('#modal .dlg')`);log(!t2.cover&&!t2.on,`${T} 4 s later: the cover has not come back over the card`,t2);
 rows.push([T,(t.cover?'COVERED':t.mine?'on top':'under '+t.hit)+(ov1.length?' · over it: '+ov1.join(', '):''),r.mine?'tap ok':'tap eaten ('+r.hit+')',t2.cover||t2.on?'cover back':'stays']);
 release=true;held.splice(0).forEach(r=>r.continue().catch(()=>{}));log(errs.length===0,`${T} page errors 0`,errs);await ctx.close()}
(async()=>{const b=await chromium.launch();
 for(const [w,h] of SIZES)for(const c of CASES){try{await one(b,w,h,c)}catch(e){log(false,`${w}x${h} ${c[0]} crashed`,String(e).slice(0,300))}}
 console.log(`\n| case | end scene vs loading cover | button tap | 4 s later |\n|---|---|---|---|`);rows.forEach(r=>console.log(`| ${r.join(' | ')} |`));
 await b.close();console.log(bad?`E2-ENDREV-GATE: ${bad} FAIL`:'E2-ENDREV-GATE: all pass');process.exit(bad?1:0)})();
