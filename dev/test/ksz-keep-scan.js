/* F-KHOST3 family scan (law 11): every kit live v3 frame (kszlive) dialog the doors of the people here open (+ world cards), each hit by every
   showModal path whose inner chain returns WITHOUT rebuilding #mb: (H) jrbatch renderHold flush=false (closeModal's hold), (W) jdfv face wait
   (m.__dfWait=1), (G) a ghost: Q[0] replaced under the open dialog, the repaint swallowed, then render() — must be repainted at once (≤ 600 ms); (T) Q[0] replaced with no repaint at all, then a tap on an option — the tap must not consume Q[0] and the queue is repainted, plus (R) a plain re-show (control: the inner chain DOES rebuild). For each: frame classes kept? every enabled option hit by a tap
   at once (no scroll)? Prints a table and the totals; exit 1 when any (H)/(W) case leaves a stripped frame or an option off screen.
   KSK_SHOT=<dir> writes a shot per case (pixel compare of two builds); KSK_ONLY=R runs one path.
   usage: CTM_ROOT=<built root> [SAVE=<robot dump.json>] node dev/test/ksz-keep-scan.js [sizes]   sizes e.g. 452x1158h,755x1000,1180x820 (h = host ?khost=1) */
const {chromium}=require('playwright');const SAVE=process.env.SAVE?JSON.parse(require('fs').readFileSync(process.env.SAVE,'utf8')).ls:null;const D=require('./lib/device.js');const sleep=t=>new Promise(r=>setTimeout(r,t));
const SIZES=(process.argv[2]||'452x1158h,755x1000,1180x820').split(',');const MAX=+process.env.KSK_MAX||60;
(async()=>{const srv=await D.serveRoot();const b=await chromium.launch();const T={},SK={};let bad=0;
 for(const sz of SIZES){const host=/h$/.test(sz);const [W,H]=sz.replace(/h$/,'').split('x').map(Number);
  const ctx=await b.newContext({viewport:{width:W,height:H},hasTouch:true,isMobile:host,serviceWorkers:'block',reducedMotion:'reduce'});
  if(SAVE)await ctx.addInitScript(ls=>{try{if(!sessionStorage.getItem('__kls')){for(const k in ls)localStorage.setItem(k,typeof ls[k]==='string'?ls[k]:JSON.stringify(ls[k]));sessionStorage.setItem('__kls','1')}}catch(e){}},SAVE);
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  let f;if(host)f=await D.openHost(p,srv.url);else{await D.openDirect(p,srv.url);f=p}
  await f.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function'&&typeof renderHold==='function',null,{timeout:180000});await sleep(2500);
  /* into the life without the menu: load the slot the save names (or a fresh life) */
  if(SAVE){/* the save's own life, opened by real taps on the menu («Chơi một mình» → «Tiếp tục»), its own settings */
   const G=host?await p.evaluate(()=>{const m=new DOMMatrix(getComputedStyle(document.getElementById('krotf')).transform);return [m.a,m.b,m.c,m.d,m.e,m.f]}):[1,0,0,1,0,0];
   const tap=async(x,y)=>p.touchscreen.tap(G[0]*x+G[2]*y+G[4],G[1]*x+G[3]*y+G[5]);
   const tapTxt=async re=>{for(let k=0;k<30;k++){const q=await f.evaluate(src=>{const R=new RegExp(src,'i');const e=[...document.querySelectorAll('button,[role=button],a')].find(b=>b.getClientRects().length&&R.test(b.textContent.trim()));if(!e)return null;const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]},re);if(q){await tap(q[0],q[1]);return true}await sleep(500)}return false};
   const inGame=()=>f.evaluate(()=>typeof S!=='undefined'&&!!S&&!!S.name&&![...document.querySelectorAll('#modal:not([hidden]) .dlg')].some(d=>/Cung Tường Mộng/.test((d.querySelector('h2,h3,.kt,.ttl')||{}).textContent||'')));
   for(let k=0;k<12;k++){if(await inGame())break;if(host){const r=await p.evaluate(()=>{const t=document.getElementById('krottip');if(!t||getComputedStyle(t).opacity==='0')return null;const q=t.getBoundingClientRect();return [q.x+q.width/2,q.y+q.height/2]});if(r){await p.touchscreen.tap(r[0],r[1]);await sleep(700)}}
    await tapTxt('^Chơi một mình');await sleep(2000);await tapTxt('^Tiếp tục');await sleep(3000)}
   await sleep(3000)}else{
  await f.evaluate(()=>{const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;for(let i=0;i<60;i++){try{nlNew()}catch(e){}start();if(!isSrv())break}});
  await sleep(2500);for(let i=0;i<20;i++){if(!(await f.evaluate(()=>[...document.querySelectorAll('.modal.kload')].some(e=>e.getClientRects().length&&getComputedStyle(e).display!=='none'))))break;await sleep(1000)}
  await f.evaluate(()=>{document.querySelectorAll('.modal.kload').forEach(e=>e.remove());try{if(window.kitRing&&kitRing.cur)kitRing.close(true)}catch(e){}})}
  /* the people of the scan: everyone here + the life's own maids / servants (doors are per person) */
  const cases=await f.evaluate(()=>{const out=[];try{if(Q[0]){window.__kskQ0=Q[0];out.push({q0:1,n:'Q0 '+Q[0].t})}}catch(e){}try{const P=curPeople();P.forEach((p,i)=>{(DOOR.T||[]).forEach(r=>{try{const d=mkP("door",doorPP(p,i,r.k));if(d&&d.o&&d.o.length)out.push({i,k:r.k,n:p.name||(p.ref&&p.ref.name)||'?'})}catch(e){}})})}catch(e){}
   try{const X=window.WC_X;if(X)for(const k in X.WC)for(const sd of X.WC[k].slice(0,1))out.push({wc:sd.id,k})}catch(e){}return out});
  console.log(sz,'cases',cases.length);
  const st=()=>f.evaluate(()=>{const M=document.getElementById('modal');const d=M&&!M.hidden&&M.querySelector('.dlg');if(!d)return null;
   const B=[...d.querySelectorAll('button.opt')].filter(b=>!b.disabled&&!b.hidden&&b.getClientRects().length&&getComputedStyle(b).visibility!=='hidden');
   const hit=B.filter(b=>{const r=b.getBoundingClientRect();const y=r.top+Math.min(r.height/2,24),x=r.left+r.width/2;if(y<0||y>innerHeight||x<0||x>innerWidth)return false;const e=document.elementFromPoint(x,y);return e&&(e===b||b.contains(e))}).length;
   const top=B.map(b=>{const r=b.getBoundingClientRect();const e=document.elementFromPoint(r.left+r.width/2,r.top+Math.min(r.height/2,24));return e?(e.id||e.className||e.tagName).toString().slice(0,24):'-'}).join(',');const k3=!!document.querySelector('#mb > .k3body');return {inQ:Q.some(m=>m&&m.t==='Thử ghost'),t:(document.getElementById('mt')||{}).textContent||'',live:d.classList.contains('kszlive'),k3,n:B.length,hit,cls:d.className,y:B.map(b=>b.getBoundingClientRect().top|0).join('/'),top}});
  const open=c=>f.evaluate(c=>{try{Q.length=0;showModal()}catch(e){}DQ.user=(DQ.user||0)+1;try{if(c.q0){const m=window.__kskQ0;Q.unshift(m);showModal()}else if(c.wc){const X=window.WC_X;const sd=X.WC[c.k].find(s=>s.id===c.wc);const w={id:900000+Math.floor(Math.random()*999),k:c.k,x:{st:2},cause:''};const cc=X.wcCast(sd,w);if(!cc)return 'nocast';w.x.wc=cc;const m=X.wcCard(w);if(!m)return 'nocard';m.__kr=1;Q.unshift(m);showModal()}else{doorOpen(curPeople()[c.i],c.k);showModal()}}finally{DQ.user--}return 'ok'},c);
  const path={R:()=>f.evaluate(()=>{showModal()}),H:()=>f.evaluate(()=>{renderHold(()=>showModal(),null,[],false)}),W:()=>f.evaluate(()=>{const m=Q[0];if(!m)return;const o=m.__dfWait;m.__dfWait=1;try{showModal()}finally{m.__dfWait=o}}),
   /* (G) GHOST: the queue's first card changes under the open dialog and the repaint is swallowed (robot s22r/s22t: Q[0] ≠ the card on screen) */
   G:async()=>{await f.evaluate(()=>{Q.length=0;Q.push({t:'Thử ghost',h:'Thử',opts:[{n:'Một'},{n:'Hai'}]});renderHold(()=>showModal(),null,[],false);render()});await sleep(600)},
   /* (T) a TAP on the ghost: the queue changed with no repaint at all; the tap must not act on Q[0] (the test card stays in Q) and the queue is repainted */
   T:async()=>{await f.evaluate(()=>{Q.length=0;Q.push({t:'Thử ghost',h:'Thử',opts:[{n:'Một'},{n:'Hai'}]});const b=document.querySelector('#modal .dlg button.opt');if(b)b.click()});await sleep(600)}};
  let n=0;for(const c of cases){if(n>=MAX)break;
   for(const pk of (process.env.KSK_ONLY||'R,H,W,G,T').split(',')){let r;try{r=await open(c)}catch(e){r='err '+e.message.slice(0,80)}if(r!=='ok')break;await sleep(600);await f.evaluate(()=>{try{if(window.kitRing&&kitRing.cur){kitRing.close(true);showModal()}}catch(e){}});await sleep(600);const a=await st();if(!a||!a.live||!a.n){const why=!a?'no dialog':!a.live?'not a live frame ('+a.cls+')':'no option';SK[why.replace(/\(.*/,'')]=(SK[why.replace(/\(.*/,'')]||0)+1;if(process.env.KSK_V)console.log('  skip',c.wc||c.n+'/'+c.k,why);break}if(pk==='R')n++;
    try{await path[pk]()}catch(e){console.log('  path err',pk,e.message.slice(0,80))}await sleep(900);const z=await st().catch(()=>null);if(process.env.KSK_SHOT)await p.screenshot({path:`${process.env.KSK_SHOT}/${sz}-${pk}-${String(c.wc||(c.q0?'q0':c.i+'-'+c.k)).replace(/[^\w-]/g,'_')}.png`});const key=`${sz} ${pk}`;T[key]=T[key]||{cases:0,stripped:0,off:0};T[key].cases++;
    const ghost=(pk==='G'||pk==='T')&&!(z&&z.t==='Thử ghost'&&z.inQ);const strip=(pk==='G'||pk==='T')?ghost:(!z||!z.live),off=!z||z.hit<z.n;if(strip)T[key].stripped++;if(off)T[key].off++;
    if((strip||off)&&process.env.KSK_V)console.log(' ',key,c.wc||c.n+'/'+c.k,'before',a.y,a.hit+'/'+a.n,'after',z&&z.y,z&&z.top,z&&(z.hit+'/'+z.n),z&&z.cls);
    if(pk!=='R'&&(strip||off))bad++}}
  if(errs.length)console.log(sz,'page errors',errs.slice(0,3));await ctx.close()}
 console.log('skipped (not a live v3 frame here):',JSON.stringify(SK));console.log('| size path | live-frame dialogs | frame stripped (G: ghost not repainted) | option not tappable at once |');console.log('|---|---|---|---|');
 for(const k in T)console.log(`| ${k} | ${T[k].cases} | ${T[k].stripped} | ${T[k].off} |`);
 console.log(bad?`KSZ-KEEP FAIL ${bad}`:'KSZ-KEEP PASS');await b.close();srv.close();process.exit(bad?1:0)})();
