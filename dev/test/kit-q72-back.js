/* kit-q72-back.js — r7 gate row (B-RV-10 REVIEW 6 FAIL 1 «Bại lost on q72 backs»; law 3 gain-and-loss; OD 01/12 ~22:00Z card rule):
   a REAL Việc nhờ ask (q72Offer «ask», the jdlgs scene path: #modal hidden, scene played through by real taps) on 6 seeded lives × Fold 755x1000 + iPad 1180x820.
   For EVERY dealt card: R1 a rolled card (its source has «thành:» / an odds word, or its face shows Thành) shows Thành AND Bại on the FRONT;
   R2 a REAL tap turns it and the BACK (.khplate) shows Thành AND Bại too; R3 «Nhận lời» is always rolled (it can fail);
   K1/K2 the turned card covers no person FACE / NAME (lib/flip-measure, incl. the dialogue asker figure.kesf img.kesimg + figcaption).
   usage: node dev/test/kit-q72-back.js <index.html>   (SEEDS=a,b,…; SHOTS=<dir outside git>)   exit 1 on a FAIL */
const {chromium}=require('playwright');const fs=require('fs');const {MEASURE}=require('./lib/flip-measure');const [,,SRC]=process.argv;
const SEEDS=(process.env.SEEDS||'11,23,37,41,59,73,89,97').split(',').map(Number);const NEED=+(process.env.NEED||6);/* lives with a real ask needed per device */
/* the card's row labels: FRONT = the rows the card carries (the face shows the picture + name band; its rows are the card's data, OD 01/12 ~22:00Z), BACK = the rows the turned card SHOWS */
const ROWS=([sel,all])=>[...document.querySelectorAll(sel)].map(k=>[...k.querySelectorAll('.kr:not(.kofold)>.krl')].filter(l=>all||l.getClientRects().length).map(l=>({l:l.textContent.trim(),c:l.parentElement.className})));
(async()=>{const px=process.env.HTTPS_PROXY;const b=await chromium.launch(px?{proxy:{server:px,bypass:'127.0.0.1,localhost'}}:{});const html=fs.readFileSync(SRC);const R=[];
 for(const [W,H] of [[755,1000],[1180,820]])for(const sd of SEEDS){const dev=W<H?'fold':'ipad';let ctx=null;const life=async()=>{
  ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block'});
  await ctx.addInitScript(`window.__bot=1;(()=>{let s=${sd};Math.random=()=>{s=(s*1664525+1013904223)%4294967296;return s/4294967296}})()`);
  await ctx.route('http://ctm.test/**',r=>/\/index\.html([?#].*)?$/.test(r.request().url())?r.fulfill({status:200,body:html,contentType:'text/html; charset=utf-8'}):r.fulfill({status:404,body:''}));
  const p=await ctx.newPage();p.on('pageerror',()=>{});await p.goto('http://ctm.test/index.html',{waitUntil:'domcontentloaded',timeout:120000});
  await p.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function'&&typeof kitHand==='function'&&typeof q72Offer==='function',null,{timeout:120000});
  await p.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;Q.length=0;document.getElementById('modal').hidden=true});
  await p.waitForTimeout(2500);await p.addStyleTag({content:'#dawn,.kroul,.kmbox,.kne,[class*=kmrew],#kxcatch,.kmov{display:none!important}'});
  /* a fresh life may have no asker yet: a NEW world (start again, same seeded stream) up to 12 times — the seed stays reproducible */
  const who=await p.evaluate(()=>{for(let w=0;w<12;w++){if(w){try{store.set(NL_KEY,null)}catch(e){}window.__nlInner=1;start();window.__nlInner=0;document.getElementById('modal').hidden=true}Q.length=0;const q=q72();q.a.length=0;q.mo={};for(const pl of ["vuon","cung","tyv","dtd","ksp","tcv","ccd","nvp"]){let x=null;try{x=q72Choose(q72Cands(pl),pl)}catch(e){}if(x){Q.length=0;q72Offer(x,"ask");showModal();return 'world '+(w+1)}}}return ''});
  if(!who){R.push({dev,sd,skip:1,why:'no asker in 12 worlds (skipped)'});return}
  await p.waitForTimeout(1500);for(let k=0;k<40;k++){const on=await p.evaluate(()=>{const L=document.querySelector('.kscn');if(!L||!L.getClientRects().length||(L.__ktalk&&L.__ktalk.dead))return 0;const r=L.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height*.12]});if(!on)break;await p.touchscreen.tap(on[0],on[1]);await p.waitForTimeout(350)}
  /* a stage dialogue (§102.2 kstalk) over the card: tap its lines through */for(let k=0;k<30;k++){const st=await p.evaluate(()=>{const d=document.querySelector('#modal:not([hidden]) .dlg.kstage');const K=d&&d.__kstK;if(!K||K.ended)return null;const r=d.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height*.5]});if(!st)break;await p.touchscreen.tap(st[0],st[1]);await p.waitForTimeout(300)}
  await p.waitForTimeout(2500);
  const fr=await p.evaluate(()=>{const g=document.querySelector('#modal:not([hidden]) .opts.khand');if(!g)return null;const C=[...g.querySelectorAll(':scope>button.kopt')].filter(c=>c.getClientRects().length);const ODD=typeof KIT_ODDS_ALT==='string'?new RegExp(KIT_ODDS_ALT):/$^/;
    return C.map((c,i)=>{const o=Q[0]&&Q[0].opts&&Q[0].opts[+c.dataset.m];const x=String(o&&o.x||'');c.dataset.kq72i=i;return {i,n:((c.querySelector('.kan')||c).textContent||'').trim().slice(0,40),src:/thành:/.test(x)||ODD.test(x)}})}).catch(e=>String(e));
  const asker=await p.evaluate(()=>[...document.querySelectorAll('#modal figure.kesf>figcaption')].map(e=>e.textContent.trim()).join('+').slice(0,30)).catch(()=>'');
  if(Array.isArray(fr))for(const c of fr){c.Ld=(await p.evaluate(ROWS,[`#modal .opts.khand>button.kopt[data-kq72i="${c.i}"] .kb`,1]))[0]||[];c.L=c.Ld.map(x=>x.l)}
  if(!Array.isArray(fr)){R.push({dev,sd,who,FAIL:true,why:'no hand dealt '+(fr||'')});return}
  for(const c of fr){const rolled=c.src||c.L.includes('Thành');const o={dev,sd,who:who+' '+asker,card:c.n,front:c.L.join('/'),back:'',K1:0,K2:0,bad:[]};
   if(rolled&&!(c.L.includes('Thành')&&c.L.includes('Bại')))o.bad.push('R1 front lacks Thành/Bại');
   if(/Nhận lời/.test(c.n)&&!rolled)o.bad.push('R3 «Nhận lời» not rolled');
   const pt=await p.evaluate(i=>{const C=[...document.querySelectorAll('#modal .opts.khand>button.kopt')].filter(c=>c.getClientRects().length);const e=C[i];if(!e||e.disabled)return null;const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height*.35]},c.i);
   if(pt){let up=null;for(let t=0;t<3&&!up;t++){await p.touchscreen.tap(pt[0],pt[1]);await p.waitForTimeout(1600);up=await p.evaluate(()=>{const z=document.querySelector('#modal .khplate:not([hidden])');return !!(z&&z.getClientRects().length)})?(await p.evaluate(ROWS,['#modal .khplate:not([hidden])',0]))[0]:null}
    if(!up)o.bad.push('R2 tap did not turn the card');else{if(process.env.DBG)console.log('DBG',dev,sd,c.n,JSON.stringify(c.Ld),'BACK',JSON.stringify(up));up=up.map(x=>x.l);o.back=up.join('/');if(rolled&&!(up.includes('Thành')&&up.includes('Bại')))o.bad.push('R2 back lacks Thành/Bại');
     const m=await p.evaluate(MEASURE);o.K1=m.hitF.length;o.K2=m.hitN.length;m.hitF.forEach(f=>o.bad.push(`K1 card over ${f.k} ${JSON.stringify([f.l,f.t,f.r,f.b])}`));m.hitN.forEach(f=>o.bad.push(`K2 card over ${f.k} «${f.w}»`));o.kes=await p.evaluate(()=>document.querySelectorAll('#modal figure.kesf img.kesimg').length);
     if(process.env.SHOTS){fs.mkdirSync(process.env.SHOTS,{recursive:true});await p.screenshot({path:`${process.env.SHOTS}/q72-${dev}-${sd}-${c.i}.jpg`,type:'jpeg',quality:70})}}
    await p.evaluate(()=>{try{const g=document.querySelector('#modal .opts.khand');if(g)kitHandDrop(g,false)}catch(e){}});await p.waitForTimeout(700)}
   o.FAIL=o.bad.length>0;R.push(o)}};
  /* one life never hangs the gate: 150 s each (a stuck world = a SKIP, counted against NEED) */
  try{await Promise.race([life(),new Promise((_,j)=>setTimeout(()=>j(new Error('life timeout 150 s')),150000))])}catch(e){R.push({dev,sd,skip:1,why:String(e.message||e).slice(0,80)})}
  try{if(ctx)await ctx.close()}catch(e){}}
 await b.close();console.table(R.map(r=>({dev:r.dev,sd:r.sd,who:(r.who||'').slice(0,22),card:r.card,front:r.front,back:r.back,kes:r.kes,K1:r.K1,K2:r.K2,FAIL:r.FAIL})));R.filter(r=>r.FAIL||r.skip).forEach(r=>console.log(r.skip?'SKIP':'FAIL',r.dev,r.sd,r.card||'',r.why||'',(r.bad||[]).join(' | ')));
 const bad=R.filter(r=>r.FAIL);const nl=R.filter(r=>/Nhận lời/.test(r.card||'')).length;console.log(`cards ${R.filter(r=>!r.skip).length} · «Nhận lời» ${nl}`);
 const lives=d=>new Set(R.filter(r=>r.dev===d&&!r.skip).map(r=>r.sd)).size;const lv={fold:lives('fold'),ipad:lives('ipad')};console.log('lives with a hand',JSON.stringify(lv),'need',NEED);
 const fail=bad.length||!nl||lv.fold<NEED||lv.ipad<NEED;console.log(fail?'KIT-Q72-BACK FAIL '+bad.length:'KIT-Q72-BACK PASS');process.exit(fail?1:0)})().catch(e=>{console.error(e);process.exit(2)});
