/* review/kit-fig2 r8 — KIT 50 / 50.1 kitEventDp, the WHOLE class (owner 11/15 13:00Z + 13:15Z; acceptance "VIỆC · Thái hậu triệu"):
   every kind of event dialog where a person appears is opened for real and measured.
   Sources: the j24 approaches (approachOne ×N: Có người đến (gossip / ally / borrow / gift / mocking / sorry), Thái hậu triệu, Hoàng thượng
   đến, Kẻ hầu xin, Một ánh mắt, Việc của kẻ hầu, Lời cảnh báo …), festival invitations (j71Fest per festival, j71FeastInvite), merit (j71Merit),
   faction invitation, + any dialog met while playing a few buổi.
   Per dialog: layout (kdper = 32.7/50), ONE person in the column, banner (event picture) in the right column, chip ABOVE the head, painted
   figure / column, dialog height vs its content (empty px under the options), plain "thiện cảm" words outside kit rows.
   usage: node dev/test/event-dp-scan.js <url> <outdir> <tag> [WxH@dpr,...] [save.json]   (images from git objects of IMGREV, default 3e212597e) */
const {chromium}=(require('./lib/bigpage'),require('./lib/dlgs-off').pw('off'));/* checks cards / screens: side-line dialogue scenes off (lib/dlgs-off.js) */const PO=require('./lib/pend-open');const COV=new PO.Cov('event-dp-scan');const fs=require('fs');
const [,,URL,OUT,TAG,SIZES,SAVE]=process.argv;fs.mkdirSync(OUT,{recursive:true});
const sleep=t=>new Promise(r=>setTimeout(r,t));
(async()=>{const px=process.env.HTTPS_PROXY;const b=await chromium.launch(Object.assign(process.env.CHROME?{executablePath:process.env.CHROME}:{},px?{proxy:{server:px,bypass:'127.0.0.1,localhost'}}:{}));const ALL=[];
 for(const sz of (SIZES||'1180x820@1').split(',')){const [wh,dpr]=sz.split('@');const [W,H]=wh.split('x').map(Number);
  const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:+dpr||1,hasTouch:W<1100,isMobile:W<1100,serviceWorkers:'block',reducedMotion:'reduce'});
  const p=await ctx.newPage();p.setDefaultTimeout(0);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
  await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});
  await p.addStyleTag({content:'#kroul{display:none!important}'});if(process.env.ONLY24)await p.evaluate(()=>{window.__ONLY24=1});if(process.env.MAXN)await p.evaluate(n=>{window.__MAXN=n},+process.env.MAXN);
  if(SAVE){await p.waitForFunction(()=>typeof start==='function'&&typeof showTitle==='function',null,{timeout:0});await sleep(2500);
   await p.evaluate(j=>{localStorage.setItem(SK(1),j);const kl=document.getElementById('kload');if(kl)kl.remove();showTitle()},fs.readFileSync(SAVE,'utf8'));await sleep(500);
   await p.evaluate(()=>{document.getElementById('title').hidden=false;document.querySelector('[data-load="1"]').click()});await sleep(2500)}
  else{const bt=await PO.boot(p,{timeout:240000});if(!bt||!bt.ok){console.log(sz,'BOOT FAIL',JSON.stringify(bt));process.exit(1)}}/* lib/pend-open: sync life, no Luân hồi card in the way */
  if(process.env.PO_MUTANT)await p.evaluate(fs.readFileSync(process.env.PO_MUTANT,'utf8'));/* PO_MUTANT=<js>: a deliberate fault (mutant check) */
  /* collect the dialogs */
  const n=await p.evaluate(()=>{Q.length=0;document.getElementById('modal').hidden=true;const d=document.getElementById('dawn');if(d){d.hidden=true;d.innerHTML='';document.body.classList.remove('kbk-open')}
   S.th=Math.max(S.th||0,40);S.sung=Math.max(S.sung,65);const seen=new Map();const add=(m,src)=>{if(!m||!m.t)return;const k=String(m.t).replace(/<[^>]+>/g,'').slice(0,50)+'|'+String(m.h||'').replace(/<[^>]+>/g,'').slice(0,18);if(!seen.has(k))seen.set(k,Object.assign(m,{__src:src}))};
   const kp=typeof kitStagePeople==='function'?kitStagePeople:()=>[1];
   for(let i=0;i<300;i++){let m=null;try{m=approachOne()}catch(e){}if(m&&kp(m).length)add(m,'j24')}if(window.__ONLY24){window.__SCAN=[...seen.values()];return window.__SCAN.length}
   const tryQ=(fn,src)=>{const n0=Q.length;try{fn()}catch(e){}for(const m of Q.slice(n0>0?0:0))if(kp(m).length)add(m,src);Q.length=0};
   try{for(const k in FV7)tryQ(()=>j71Fest(k,0),'j71 '+k)}catch(e){}
   tryQ(()=>j71FeastInvite('tai'),'j71x tai');tryQ(()=>j71FeastInvite('sac'),'j71x sac');for(let i=0;i<4;i++)tryQ(()=>j71Merit(),'j71m');
   window.__SCAN=[...seen.values()];if(window.__MAXN){const by={};window.__SCAN=window.__SCAN.filter(m=>{const k=String(m.t).slice(0,14);by[k]=(by[k]||0)+1;return by[k]<=2}).slice(0,window.__MAXN)}document.getElementById('modal').hidden=true;return window.__SCAN.length});
  const rows=[];
  await p.evaluate(`window.__meas=async(m)=>{const W=t=>new Promise(r=>setTimeout(r,t));await Promise.all([...document.querySelectorAll('#modal img')].map(im=>im.complete?0:new Promise(r=>{im.onload=im.onerror=r;setTimeout(r,6000)})));await W(700);const M=document.getElementById('modal');if(M.hidden)return{t:(m||{}).t,shown:false};const d=M.querySelector('.dlg'),R=e=>e.getBoundingClientRect();
    const kes=M.querySelector('#mb .kpsubj.kes'),v3c=M.querySelector('#mb .k3body > .kszfig');const kst=d.classList.contains('kstage');const col=kes||(v3c&&v3c.getClientRects().length?v3c:null),ban=M.querySelector('#mb > .kdlgart'),op=M.querySelector('#mb > .opts');const C=col?R(col):null;
    const sOne=d.dataset.pres==='one'&&!!d.querySelector('.k3mpor .kpor');/* KIT §84 size S = presentation «one»: the person is the rank-framed portrait pcPort, not a figure column */const path=kes?'kdper':col?'v3':kst?'kstage':sOne?'s-one':'none';/* LIVE: a person shows as the kdper column, the v3 column (.kszfig) or ON THE STAGE (§102 .kstage) */
    const figs=col?[...(kes?col.querySelectorAll(':scope > .kesf:not(.kesno) .kesimg'):col.querySelectorAll('.kszfs img'))]:[];const caps=col?[...col.querySelectorAll('.kpsn,.kt3')].filter(c=>c.getClientRects().length).map(R):[];
    const capB=caps.length?Math.max(...caps.map(c=>c.bottom)):0;
    const fi=figs.map(im=>{const r=R(im);const fb=(window.__KITFB||{})[im.getAttribute('src')];const v=fb&&fb.v||{t:0,b:1};return{top:r.top+v.t*r.height,bot:r.top+v.b*r.height}});
    const btns=op?[...op.children].filter(x=>x.offsetParent):[];const lastB=btns.length?Math.max(...btns.map(x=>R(x).bottom)):0;const dr=R(d);
    const txt=(M.querySelector('#mb').innerText||'');const plainTC=[...M.querySelectorAll('#mb *')].filter(e=>!e.closest('.krr,.kr,.krel,.krd')&&[...e.childNodes].some(n=>n.nodeType===3&&/thiện cảm/i.test(n.textContent))).map(e=>e.textContent.trim().slice(0,50)+' ['+e.tagName.toLowerCase()+'.'+String(e.className).split(' ')[0]+' < '+(e.parentElement?e.parentElement.tagName.toLowerCase()+'.'+String(e.parentElement.className).split(' ')[0]:'')+']');
    const o={path,t:String(m.t).replace(/<[^>]+>/g,'').slice(0,48),src:m.__src,bsrc:((ban&&ban.querySelector('img')||{}).getAttribute?ban.querySelector('img').getAttribute('src'):'').split('/').pop(),kdper:d.classList.contains('kdper'),people:figs.length,banner:ban?(C?R(ban).left>=C.right-1:false):null,
     chipAbove:fi.length?fi.every(f=>capB<=f.top+2):null,fill:fi.length&&C?+((fi[0].bot-fi[0].top)/(C.bottom-capB)).toFixed(2):null,dlgH:Math.round(dr.height),vh:innerHeight,
     emptyUnder:btns.length?Math.round(dr.bottom-lastB):null,nOpt:btns.length,plainTC};
    return o}`);
  for(let i=0;i<n;i++){const q=await p.evaluate(i=>{const m=window.__SCAN[i];m.must=1;Q.length=0;document.getElementById('modal').hidden=true;Q.push(m);showModal();return Q.length},i);
   if(!q){COV.add({st:'dropped'},'scan#'+i);continue}const sh=await PO.shown(p,9000);COV.add({st:sh?'shown':'held'},'scan#'+i+' '+(await p.evaluate(i=>String(window.__SCAN[i].t).replace(/<[^>]+>/g,'').slice(0,30),i)));
   if(!sh){rows.push({t:'(held)',shown:false});continue}rows.push(await p.evaluate(i=>window.__meas(window.__SCAN[i]),i));await PO.reset(p)}
  /* every PEND event dialog the game opens WITH a person (lib/pend-open; these reach the kdper / v3 figure columns the j24 approaches no longer do on LIVE) */
  if(!process.env.NOPEND){let pn=0;for(const id of await PO.pendIds(p)){if(+process.env.MAXPEND&&pn>=+process.env.MAXPEND)break;const r=await PO.pendOpen(p,id,{ms:6000,person:true});COV.add(r,'PEND:'+id);
    if(r.st==='shown'){pn++;await sleep(300);const m=await p.evaluate(id=>window.__meas({t:id,__src:'PEND'}),id);rows.push(m)}await PO.reset(p)}}
  /* PLAY=N: play N ticks of the real game (visible buttons only) and measure every NEW dialog with a person on the way */
  if(+process.env.PLAY){const pr=await p.evaluate(async N=>{const W=t=>new Promise(r=>setTimeout(r,t));const ov=document.getElementById('ov');const seen=new Set();const out=[];Q.length=0;document.getElementById('modal').hidden=true;
   for(let g=0;g<N&&!S.dead;g++){if(ov&&!ov.hidden){const V=[...ov.querySelectorAll('button')].filter(x=>x.offsetParent);const t=V.find(x=>/^(Để|Học nhanh)/.test((x.textContent||'').trim()))||V.find(x=>/ok$/.test(x.id))||V.find(x=>x.classList.contains('kit-x'))||V[V.length-1];if(t)t.click();await W(80);continue}
    const dawn=document.getElementById('dawn');if(dawn&&!dawn.hidden&&dawn.innerHTML){const go=dawn.querySelector('#dawn-go');try{go&&go.click()}catch(e){}await W(40);dawn.hidden=true;dawn.innerHTML='';document.body.classList.remove('kbk-open');continue}
    if(Q.length){const m=Q[0];const M=document.getElementById('modal');if(M.hidden)showModal();await W(60);
     const key=String(m.t||'').replace(/<[^>]+>/g,'').slice(0,40)+'|'+(m.pid||'');if(!seen.has(key)&&kitStagePeople(m).length&&!M.hidden){seen.add(key);const r=await window.__meas(m);r.src='play';out.push(r)}
     if(m.opts&&m.opts.length){const i=m.opts.findIndex(c=>!c.off&&!(c.fx&&c.fx.bac&&S.bac+c.fx.bac<0));if(i<0)closeModal();else chooseM(i)}else closeModal();await W(30);continue}
    try{nextBuoi()}catch(e){}await W(40)}return out},+process.env.PLAY);rows.push(...pr)}

  /* one picture per kind for the eye */
  for(const [i,nm] of [[0,'first']]){}
  const pick=await p.evaluate(()=>window.__SCAN.findIndex(m=>/Thái hậu triệu/.test(m.t)));
  if(pick>=0){await p.evaluate(async i=>{window.__SCAN[i].must=1;Q.length=0;Q.push(window.__SCAN[i]);showModal();await new Promise(r=>setTimeout(r,2200))},pick);await p.screenshot({path:`${OUT}/${TAG}-thai-hau-trieu-${wh}.jpg`,type:'jpeg',quality:55})}
  ALL.push({sz,rows,errs:errs.slice(0,5)});await ctx.close()}
 for(const s of ALL){console.log(`== ${s.sz}  (${s.rows.length} dialogs)`);for(const r of s.rows)console.log(`${r.kdper?'dp ':'-- '}${String(r.t).padEnd(48)} ${String(r.src).padEnd(10)} ${String(r.bsrc||'').padEnd(22)} ppl:${r.people} ban:${r.banner} chipAbove:${r.chipAbove} fill:${r.fill} h:${r.dlgH}/${r.vh} under:${r.emptyUnder} opts:${r.nOpt}${r.plainTC&&r.plainTC.length?' TC:'+r.plainTC.join('|'):''}`);if(s.errs.length)console.log('errs',s.errs)}
 fs.writeFileSync(`${OUT}/${TAG}-scan.json`,JSON.stringify(ALL,null,1));await b.close();
 /* VERDICT: a dialog with a person shows her by ONE of the three LIVE paths (kdper / v3 column or the stage); a column figure has its chip ABOVE the head; a kdper card keeps its event picture in the RIGHT column;
    plain «thiện cảm» words stay inside kit rows (VANPHONG / OD 11/15) */
 const bad=[],paths={};for(const s of ALL)for(const r of s.rows){if(r.shown===false||!r.path)continue;paths[r.path]=(paths[r.path]|0)+1;const w=[];if(r.path==='none')w.push('no figure column, no stage');if(r.chipAbove===false)w.push('chip not above the head');if(r.path==='kdper'&&r.banner===false)w.push('event picture not in the right column');if(r.plainTC&&r.plainTC.length)w.push('plain «thiện cảm» outside a kit row: '+r.plainTC.join('|'));if(w.length)bad.push(s.sz+' '+r.t+' ['+r.path+']: '+w.join(', '))}
 console.log('paths measured: '+JSON.stringify(paths));console.log(bad.length?'FAIL '+bad.length+' fault(s):\n  '+bad.join('\n  '):'EVENT-DP OK: every opened person dialog shows her (column / stage), chip above the head, no plain thiện cảm');
 const cx=COV.exit();process.exit(bad.length||cx?1:0)})().catch(e=>{console.error(e);process.exit(1)});
