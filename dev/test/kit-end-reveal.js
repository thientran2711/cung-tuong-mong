/* kit-end-reveal (K-END-REVEAL, KIT §91.8; owner OD 02/12 ~13:35Z): after the Hồi kết choice the game first shows the direction's painting full screen,
   the gold ending title + one epilogue line, then a tap reaches the summary card. Fold 755x1000 + iPad 1180x820, 3 directions (quyen · roi · tu), REAL taps
   (mouse at the element centre + elementFromPoint, KIT REAL-TAP TEST RULE). Per case:
   (1) the scene opens (kitEndReveal exists — FAILS on LIVE 6c72039e, non-vacuous) and the end card queued under it is hidden while it plays;
   (2) the painting has loaded and covers the whole screen area under the top bar (KIT §107: overlay top = --ktb; rect ⊇ that area, object-fit cover);
   (3) the title is the caller's words, whole (inside the screen, not clipped: scrollWidth ≤ clientWidth, no ellipsis, no word split), the line inside too, neither under the button;
   (4) a tap during the entrance skips to the final frame (button shows); a real tap on the button closes it → onDone ran → the end card is visible;
   (5) reduced motion: the final frame at once (button ≤ 400 ms), no zoom; (6) no page errors.
   usage: node dev/test/kit-end-reveal.js [root] [shotdir|-] [WxH,…] [--video dir]   exit 1 on FAIL */
const path=require('path'),fs=require('fs');const {chromium}=require('playwright');
const A=process.argv.slice(2);const vi=A.indexOf('--video');const VID=vi>=0?A.splice(vi,2)[1]:'';
const ROOT=path.resolve(A[0]||path.resolve(__dirname,'../..'));const SHOT=A[1]&&A[1]!=='-'?A[1]:'';const SIZES=(A[2]||'755x1000,1180x820').split(',').map(s=>s.split('x').map(Number));
const DIRS={quyen:['Đại kết cục · Nữ đế hiền minh','Bốn bể thanh bình, sử sách lưu danh một đời hiền minh.'],
 roi:['Kết cục · Mây trắng cố hương','Rời bỏ chốn cung son về lại quê xưa, sớm hôm bên ruộng dâu, lòng an như nước lặng.'],
 tu:['Kết cục · Hương tiêu ngọc vẫn','Đèn tắt hương tàn, chốn thâm cung chỉ còn lại một tiếng thở dài.']};
if(SHOT)fs.mkdirSync(SHOT,{recursive:true});let bad=0;const rows=[];
const fail=(tag,what,why)=>{bad++;rows.push([tag,what,'FAIL — '+why])};
async function boot(b,w,h,rm,vid){const o={viewport:{width:w,height:h},deviceScaleFactor:vid?1:2,serviceWorkers:'block',reducedMotion:rm?'reduce':'no-preference'};
 if(vid)o.recordVideo={dir:vid,size:{width:w,height:h}};const ctx=await b.newContext(o);const p=await ctx.newPage();p.setDefaultTimeout(0);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.goto('file://'+path.join(ROOT,'index.html'));await p.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function',null,{timeout:0});await p.waitForTimeout(2000);
 await p.evaluate(async()=>{document.getElementById('title').hidden=true;const kl=document.getElementById('kload');if(kl)kl.remove();window.__nlInner=1;start();window.__nlInner=0;
  await new Promise(r=>{let n=0;const t=()=>{if((typeof S!=='undefined'&&S&&S.origin)||++n>150)r();else setTimeout(t,100)};t()});await new Promise(r=>setTimeout(r,2500));
  try{kmReset()}catch(e){}document.querySelectorAll('.kmov').forEach(e=>e.remove());Q.length=0;try{const m=document.getElementById('modal');m.hidden=true}catch(e){}try{OPT.fxon=true}catch(e){}});
 await p.waitForTimeout(400);return {ctx,p,errs}}
/* open: the end card first (as the wiring will: card queued, reveal on top), then the reveal */
const OPEN=([d,ti,li])=>{window.__kervDone=0;if(typeof kitEndReveal!=='function')return 'no kitEndReveal';
 try{kesSample(d==='tu'?'death':'grand')}catch(e){return 'kesSample '+e.message}
 kitEndReveal({dir:d,title:ti,line:li,force:1,onDone:()=>{window.__kervDone=1}});return ''};
const PROBE=()=>{const ov=document.querySelector('.kmov.km-endrev:not(.km-out)');const W=innerWidth,H=innerHeight;const md=document.getElementById('modal');
 const mVis=md&&!md.hidden&&getComputedStyle(md).visibility!=='hidden';if(!ov)return{ov:0,mVis};
 const im=ov.querySelector('.kfull-img'),ti=ov.querySelector('.kerv-ti'),ln=ov.querySelector('.kerv-line'),bt=ov.querySelector('.kmend');const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();return{l:r.left,t:r.top,r:r.right,b:r.bottom,w:r.width,h:r.height}};
 const pic=im?ov.querySelector('.kfull').getBoundingClientRect():null;const ob=ov.getBoundingClientRect();const ktb=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ktb'))||0;
 return{ov:1,mVis,W,H,ob:{l:ob.left,t:ob.top,r:ob.right,b:ob.bottom},ktb,src:im?im.currentSrc||im.src:'',nat:im?im.naturalWidth:0,fit:im?getComputedStyle(im).objectFit:'',pic:pic&&{l:pic.left,t:pic.top,r:pic.right,b:pic.bottom},
  ti:R(ti),tiTxt:ti?ti.textContent:'',kick:(ov.querySelector('.kerv-kick')||{}).textContent||'',tiClip:ti?ti.scrollWidth>ti.clientWidth+1:true,tiLines:ti?Math.round(ti.getBoundingClientRect().height/parseFloat(getComputedStyle(ti).lineHeight)):0,
  ln:R(ln),lnTxt:ln?ln.textContent:'',bt:R(bt),btTxt:bt?bt.textContent:'',zoom:getComputedStyle(ov.querySelector('.kerv-pic')).transform,phaseBtn:!!bt}};
const inside=(r,W,H)=>r&&r.l>=-1&&r.t>=-1&&r.r<=W+1&&r.b<=H+1&&r.w>0;
async function tapAt(p,sel){const r=await p.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;const b=e.getBoundingClientRect();const x=b.left+b.width/2,y=b.top+b.height/2;
 const pe=e.style.pointerEvents;e.style.pointerEvents='auto';const hit=document.elementFromPoint(x,y);e.style.pointerEvents=pe;return{x,y,hit:!!hit&&(hit===e||e.contains(hit))}},sel);
 if(!r)return 'missing '+sel;if(!r.hit)return 'elementFromPoint misses '+sel;await p.mouse.click(r.x,r.y);return ''}
(async()=>{const b=await chromium.launch();
 for(const [w,h] of SIZES){const tag=`${w}x${h}`;
  /* motion run (+ video) */
  const vdir=VID?path.join(VID,tag):'';const {ctx,p,errs}=await boot(b,w,h,false,vdir);
  for(const [d,[ti,li]] of Object.entries(DIRS)){const T=`${tag} ${d}`;
   const e0=await p.evaluate(OPEN,[d,ti,li]);if(e0){fail(T,'open',e0);continue}
   await p.waitForSelector('.kmov.km-endrev',{timeout:4000}).catch(()=>{});await p.waitForTimeout(450);
   const a=await p.evaluate(PROBE);if(!a.ov){fail(T,'open','no reveal scene');continue}
   if(SHOT)await p.screenshot({path:path.join(SHOT,`${tag}-${d}-1-entrance.png`)});
   if(a.mVis)fail(T,'end card hidden under the reveal','the end card is visible under the painting');else rows.push([T,'end card hidden under the reveal','ok']);
   if(a.phaseBtn)fail(T,'entrance','the button is up at 0.45 s (no entrance)');
   /* wait the painting + final frame (no tap) */
   await p.waitForFunction(()=>{const i=document.querySelector('.km-endrev .kfull-img');return i&&i.complete&&i.naturalWidth>0},null,{timeout:15000}).catch(()=>{});
   await p.waitForSelector('.km-endrev .kmend',{timeout:6000}).catch(()=>{});await p.waitForTimeout(700);
   const f=await p.evaluate(PROBE);if(SHOT)await p.screenshot({path:path.join(SHOT,`${tag}-${d}-2-final.png`)});
   /* KIT §107: every overlay lives in the area under the top bar (top = --ktb); the scene box = that whole area, the painting covers the whole box */
   const box=f.ob.l<=0.5&&f.ob.r>=f.W-0.5&&f.ob.b>=f.H-0.5&&Math.abs(f.ob.t-f.ktb)<=1;const cov=box&&f.pic&&f.pic.l<=f.ob.l+0.5&&f.pic.t<=f.ob.t+0.5&&f.pic.r>=f.ob.r-0.5&&f.pic.b>=f.ob.b-0.5;
   if(!(f.nat>0&&cov&&f.fit==='cover'))fail(T,'painting covers the screen',JSON.stringify({src:f.src.slice(-40),nat:f.nat,fit:f.fit,pic:f.pic,box:f.ob,ktb:f.ktb}));else rows.push([T,'painting covers the screen',`ok (${f.src.replace(/^.*\//,'')}; area under the top bar ${Math.round(f.ob.r-f.ob.l)}x${Math.round(f.ob.b-f.ob.t)})`]);
   const [k0,n0]=ti.split(' · ');
   const tok=f.tiTxt===n0&&f.kick===k0&&!f.tiClip&&inside(f.ti,f.W,f.H)&&inside(f.ln,f.W,f.H)&&f.lnTxt===li&&f.bt&&f.ti.b<=f.bt.t&&f.ln.b<=f.bt.t+1;
   if(!tok)fail(T,'title whole + line',JSON.stringify({ti:f.tiTxt,kick:f.kick,clip:f.tiClip,tiR:f.ti,ln:f.ln,bt:f.bt}));else rows.push([T,'title whole + line',`ok (${f.tiLines} line${f.tiLines>1?'s':''}, button «${f.btTxt}»)`]);
   if(!f.bt)fail(T,'final frame','no button');
   const te=await tapAt(p,'.km-endrev .kmend');if(te){fail(T,'tap → summary card',te);continue}
   await p.waitForTimeout(600);const c=await p.evaluate(()=>({ov:!!document.querySelector('.kmov.km-endrev:not(.km-out)'),done:window.__kervDone,mVis:(()=>{const m=document.getElementById('modal');return !m.hidden&&getComputedStyle(m).visibility!=='hidden'&&m.classList.contains('kes')})()}));
   if(c.ov||!c.done||!c.mVis)fail(T,'tap → summary card',JSON.stringify(c));else rows.push([T,'tap → summary card','ok']);
   if(SHOT)await p.screenshot({path:path.join(SHOT,`${tag}-${d}-3-card.png`)});
   if(VID)await p.waitForTimeout(1500);
   await p.evaluate(()=>{Q.length=0;const m=document.getElementById('modal');m.hidden=true;m.className='modal';try{kesClear(m)}catch(e){}});await p.waitForTimeout(300);
   /* skip tap: a tap during the entrance jumps to the final frame */
   await p.evaluate(OPEN,[d,ti,li]);await p.waitForSelector('.kmov.km-endrev',{timeout:4000}).catch(()=>{});await p.waitForTimeout(300);
   await p.mouse.click(Math.round(w/2),Math.round(h*0.3));await p.waitForTimeout(350);const s=await p.evaluate(PROBE);
   if(!s.ov||!s.bt)fail(T,'tap skips the entrance',JSON.stringify({ov:s.ov,bt:!!s.bt}));else rows.push([T,'tap skips the entrance','ok']);
   /* final frame: a tap anywhere also reaches the card */
   await p.mouse.click(Math.round(w/2),Math.round(h*0.3));await p.waitForTimeout(500);const s2=await p.evaluate(()=>({ov:!!document.querySelector('.kmov.km-endrev:not(.km-out)'),done:window.__kervDone}));
   if(s2.ov||!s2.done)fail(T,'tap anywhere on the final frame',JSON.stringify(s2));else rows.push([T,'tap anywhere on the final frame','ok']);
   await p.evaluate(()=>{Q.length=0;const m=document.getElementById('modal');m.hidden=true;m.className='modal';try{kesClear(m)}catch(e){}});await p.waitForTimeout(300)}
  if(errs.length)fail(tag,'page errors',errs.slice(0,3).join(' | '));else rows.push([tag,'page errors','ok (0)']);
  await ctx.close();
  if(VID){const v=fs.readdirSync(vdir).filter(f=>f.endsWith('.webm'));if(v[0])fs.renameSync(path.join(vdir,v[0]),path.join(VID,`end-reveal-${tag}.webm`))}
  if(VID)continue;
  /* reduced motion */
  const R2=await boot(b,w,h,true,'');const d='quyen',[ti,li]=DIRS[d];await R2.p.evaluate(OPEN,[d,ti,li]);await R2.p.waitForSelector('.kmov.km-endrev',{timeout:4000}).catch(()=>{});await R2.p.waitForTimeout(400);
  const r=await R2.p.evaluate(PROBE);if(!r.ov||!r.bt||(r.zoom&&r.zoom!=='none'))fail(`${tag} reduced`,'reduced motion: final frame at once, no zoom',JSON.stringify({ov:r.ov,bt:!!r.bt,zoom:r.zoom}));else rows.push([`${tag} reduced`,'reduced motion: final frame at once, no zoom','ok']);
  if(R2.errs.length)fail(`${tag} reduced`,'page errors',R2.errs.slice(0,3).join(' | '));await R2.ctx.close()}
 await b.close();console.log('| case | check | result |\n|---|---|---|');rows.forEach(r=>console.log('| '+r.join(' | ')+' |'));
 console.log(bad?`kit-end-reveal: ${bad} FAIL`:'kit-end-reveal: all pass');process.exit(bad?1:0)})();
