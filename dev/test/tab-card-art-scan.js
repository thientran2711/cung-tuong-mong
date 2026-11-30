/* tab-card-art-scan (KK90, MAIN 203 order from KK87b fault «Thái y viện > Thái y > Y dược»: act-thai-y on 2 cards, act-xin-an-dien-h on «Xin bắt mạch» + every «Xin thuốc …»,
   generic act-mua-hang on every «Mua thuốc …»). LAW 11 = EVERY tab card in EVERY place: walks every place (places() + home), opens EVERY person there (kitPick plaque view, every
   group tab .pct), and every main tab + sub-tab (#panel act cards), and records each card's name + picture. Flags:
   SHARED  = one picture on cards with DIFFERENT actions (names differ after the tier tail « · nhẹ/vừa/nặng» is cut),
   GENERIC = a category tile (act-cat-*), the kit stand-in (KIT_PH ph-act-*) or the grey unknown.
   usage: node dev/test/tab-card-art-scan.js <url of the built index.html over http> <out.json|-> [WxH]   (Fold 755x1000 + iPad 1180x820)  exit 1 on any SHARED / GENERIC / NOPIC (Fold: a plaque picker dropped every picture) (REPORT_ONLY=1: exit 0) */
const {chromium}=require('./lib/dlgs-off').pw('off');const fs=require('fs');
const [,,URL,OUT,VP]=process.argv;const [W,H]=(VP||'1180x820').split('x').map(Number);
(async()=>{const b=await chromium.launch(Object.assign({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']},process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY,bypass:'127.0.0.1,localhost'}}:{}));
 const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,ignoreHTTPSErrors:true,serviceWorkers:'block'});
 await ctx.addInitScript(()=>{window.__bot=1;let s=777;Math.random=()=>{s=(s*1664525+1013904223)%4294967296;return s/4294967296}});
 const p=await ctx.newPage();await p.route(/\.(mp3|ogg|m4a|mp4|webm|wav)(\?|$)/,r=>r.abort());const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function',null,{timeout:120000});await p.waitForTimeout(1500);
 await p.evaluate(()=>{if(typeof kitRoulette==='function'){kitRoulette=function(o){try{o&&o.done&&o.done()}catch(e){}}}localStorage.clear();document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;Q.length=0;document.getElementById('modal').hidden=true;render()});
 for(let i=0;i<6;i++){await p.waitForTimeout(600);await p.evaluate(()=>{if(Q.length){Q.length=0;document.getElementById('modal').hidden=true;render()}})}
 await p.waitForFunction(()=>typeof KIT_ACTS!=='undefined'&&KIT_ACTS.acts&&Object.keys(KIT_ACTS.acts).length>100,null,{timeout:60000}).catch(()=>{});
 /* the player's own view (the person plaques only open without the QA robot flag) */
 await p.evaluate(()=>{delete window.__bot;window.__accStay=1;window.__accSilent=1;window.__j77etq=1;window.__walkFree=1;document.querySelectorAll('#kload').forEach(e=>e.remove());S.bac=Math.max(S.bac,2000);S.suc=100});
 const snap=await p.evaluate(()=>JSON.stringify(S));const out=[];
 const read=(where)=>p.evaluate(async where=>{const W=t=>new Promise(r=>setTimeout(r,t));const R=[];const vis=x=>x.getClientRects().length;
  const nm=x=>{const e=x.querySelector('.kfoc-t b,.kan,.kat .kan,b');return (e?e.textContent:x.textContent).replace(/\s+/g,' ').trim().slice(0,60)};
  for(const x of document.querySelectorAll('.kfoc-b,#panel button.ka,#panel .opts>button.opt,#panel .opts>button.kopt'))if(vis(x)){const im=x.querySelector('img.kfoc-pic,.kaart img,img');const s=im?(im.getAttribute('src')||''):'';
   if(im&&!im.complete)await new Promise(r=>{im.onload=im.onerror=r;setTimeout(r,3000)});let how='';try{const o=kitOptPic(nm(x));how=o&&o.src&&s&&s.endsWith(o.src.replace(/^.*img\//,''))?o.how:(o?o.how+'?':'')}catch(e){}const ir=im&&im.getBoundingClientRect();R.push({where,n:nm(x),src:s.replace(/^.*img\//,'img/'),how,ok:!!(im&&im.naturalWidth>0),noimg:!im,hid:!!(x.classList.contains('kfoc-b')&&(!ir||ir.width<8||ir.height<8))})}return R},where);
 const reset=()=>p.evaluate(snap=>{try{kitPick.close&&kitPick.close()}catch(e){}try{const F=kitFocus.current&&kitFocus.current();F&&F.destroy&&F.destroy()}catch(e){}Q.length=0;document.getElementById('modal').hidden=true;S=JSON.parse(snap);window.__accStay=1;window.__walkFree=1;document.querySelectorAll('#kload').forEach(e=>e.remove())},snap);
 /* 1) every place × every person there × every group tab of her plaque view */
 const keys=await p.evaluate(()=>['home',...places().map(x=>x.k)]).then(k=>process.env.ONLY?k.filter(x=>process.env.ONLY.split(',').includes(x)):k);
 for(const k of keys){await reset();
  const ppl=await p.evaluate(k=>{try{if(['thu','dtd','vuon'].includes(k)){S.where=S.where||{};S.where.emp=k;S.sung=Math.max(S.sung,80)}tab='go';render();goTo(k);Q.length=0;document.getElementById('modal').hidden=true;tab='act';render()}catch(e){return []}return curPeople().map(x=>x.name||'')},k);
  await p.waitForTimeout(900);
  const n=await p.evaluate(()=>[...document.querySelectorAll('button.tok')].filter(x=>x.getClientRects().length).length);
  for(let i=0;i<n;i++){const who=await p.evaluate(i=>{try{kitPick.close&&kitPick.close()}catch(e){}Q.length=0;document.getElementById('modal').hidden=true;const t=[...document.querySelectorAll('button.tok')].filter(x=>x.getClientRects().length)[i];if(!t)return null;const w=t.textContent.replace(/\s+/g,' ').trim().slice(0,40);t.click();return w},i);if(!who)continue;await p.waitForFunction(()=>[...document.querySelectorAll('.kfoc-b')].some(x=>x.getClientRects().length),null,{timeout:5000}).catch(()=>{});await p.waitForTimeout(900);if(process.env.DBG)console.log('  open',k,i,who);
   if(process.env.DBG)console.log('   kpk',await p.evaluate(()=>[...document.querySelectorAll('.pct[data-k]')].map(x=>x.dataset.k+':'+x.getClientRects().length+':'+!!x.closest('.kpk,.kfoc,[class*=kpk]')).join(' ')));
   const gs=await p.evaluate(()=>[...document.querySelectorAll('.pct[data-k]')].filter(x=>x.getClientRects().length&&x.closest('.kpk,.kfoc,[class*=kpk]')).map(x=>[x.dataset.k,x.textContent.trim()]));
   if(!gs.length)out.push(...await read(`${k} · ${who}`));
   for(const [g,gl] of gs){await p.evaluate(g=>{const P=kitPick.current&&kitPick.current();if(P&&P.setGroup)P.setGroup(g);else{const x=[...document.querySelectorAll('.pct[data-k]')].find(y=>y.dataset.k===g);x&&x.click()}},g);await p.waitForTimeout(700);out.push(...await read(`${k} · ${who} · ${gl}`))}
   await p.evaluate(()=>{try{kitPick.close&&kitPick.close()}catch(e){}});await p.waitForTimeout(300);
   /* the person may have walked off with a modal: re-enter the place */
   if(await p.evaluate(()=>Q.length>0||!document.getElementById('modal').hidden)){await reset();await p.evaluate(k=>{goTo(k);Q.length=0;document.getElementById('modal').hidden=true;tab='act';render()},k);await p.waitForTimeout(700)}}}
 /* 1b) DATA pass (same pipeline as the plaque view: dfData → a.pic = dfPic): every person at every place, then everyone gathered in Ngự hoa viên as strangers and as known
    (the plaque groups differ by who she is and how well she knows her) */
 for(const mode of ['natural','all-stranger','all-known']){for(const k of (mode==='natural'?keys:['vuon'])){await reset();
  out.push(...await p.evaluate(([k,mode])=>{const R=[];try{if(mode!=='natural'){S.where=S.where||{};S.where.emp=k;for(const v of liveRivals(true)){S.where[v.id]=k;if(mode==='all-known'){v.known=1;v.met=1}else{v.known=0;v.met=0}}S.sung=Math.max(S.sung,80)}
   goTo(k);Q.length=0;document.getElementById('modal').hidden=true;curPeople().forEach((pp,i)=>{try{(dfData(i)||[]).forEach(g=>g.acts.forEach(a=>{let how='';try{const o=kitOptPic(a.n);how=o&&a.pic&&o.src===a.pic?o.how:''}catch(e){}R.push({where:`data:${mode}:${k} · ${pp.kind}:${pp.name} · ${g.n}`,n:String(a.n||'').replace(/<[^>]+>/g,'').trim().slice(0,60),src:String(a.pic||'').replace(/^.*img\//,'img/'),how,ok:true,noimg:!a.pic,data:1})}))}catch(e){}})}catch(e){}return R},[k,mode]))}}
 /* 2) every main tab + its sub-tabs (#panel cards) */
 for(const t of ['act','go','court','art','inv','hx','kids','men','love','story','tools']){await reset();await p.evaluate(t=>{goTo('home');Q.length=0;document.getElementById('modal').hidden=true;tab=t;render()},t);await p.waitForTimeout(700);
  const subs=await p.evaluate(()=>[...document.querySelectorAll('#panel [data-ktsv],#panel .pct,#panel button.ksubb')].filter(x=>x.getClientRects().length).map(x=>x.textContent.replace(/\s+/g,' ').trim().slice(0,30)));
  for(let s=0;s<Math.max(1,subs.length);s++){await p.evaluate(s=>{const sb=[...document.querySelectorAll('#panel [data-ktsv],#panel .pct,#panel button.ksubb')].filter(x=>x.getClientRects().length);if(sb[s])sb[s].click()},s);await p.waitForTimeout(600);out.push(...await read(`tab ${t}${subs[s]?' · '+subs[s]:''}`))}}
 /* analysis */
 const base=n=>n.replace(/\s*·\s*(nhẹ|vừa|nặng)\s*$/i,'').replace(/\s+/g,' ').trim();const uniq=[];const seen=new Set();for(const o of out){const k=o.n+'|'+o.src;if(!seen.has(k)){seen.add(k);uniq.push(o)}}
 /* SHARED = within ONE view (one person's group tab / one main tab): the owner's fault is two cards side by side with one picture; the same picture across different
    people's views is listed as INFO (one act painting reused by the same act elsewhere is by design) */
 const pers=x=>!/img\/(por|fig|kit\/unknown)|\/por-|\/fig-|(^|\/)ph-/.test(x);const byView={};for(const o of out)if(o.src&&!o.data&&pers(o.src)){const v=(byView[o.where]=byView[o.where]||{});(v[o.src]=v[o.src]||new Set()).add(base(o.n))}
 const shSeen=new Set(),shared=[];for(const [w,v] of Object.entries(byView))for(const [s2,ns] of Object.entries(v))if(ns.size>1){const key=s2+'|'+[...ns].sort().join('|');if(!shSeen.has(key)){shSeen.add(key);shared.push({src:s2,names:[...ns],where:w})}}
 const bySrc={};for(const o of uniq)if(o.src&&pers(o.src))(bySrc[o.src]=bySrc[o.src]||new Set()).add(base(o.n));const info=Object.entries(bySrc).filter(([s2,v])=>v.size>1).map(([s2,v])=>({src:s2,names:[...v]}));
 const hidden=[...new Map(out.filter(o=>o.hid).map(o=>[o.n,o])).values()].map(o=>({n:o.n,where:o.where}));
 const generic=uniq.filter(o=>/act-cat-|(^|\/)ph-|kit\/unknown/.test(o.src)||/^(log|rule|tam|ph)$/.test(o.how)).map(o=>({n:o.n,src:o.src,how:o.how,where:o.where}));
 const res={vp:VP,cards:out.length,distinct:uniq.length,shared,generic,hidden,info,all:uniq,errs:errs.slice(0,5)};if(OUT&&OUT!=='-')fs.writeFileSync(OUT,JSON.stringify(res,null,1));
 console.log(`${W}x${H}: ${out.length} cards seen, ${uniq.length} distinct name+picture; SHARED (one view) ${shared.length}; GENERIC ${generic.length}; NOPIC (plaque picture hidden) ${hidden.length}; info: pictures reused across views ${info.length}; page errors ${errs.length}`);
 shared.forEach(x=>console.log('  SHARED',x.src,'←',x.names.join(' | '),'@',x.where));hidden.forEach(x=>console.log('  NOPIC',x.n,'@',x.where));if(process.env.INFO)info.forEach(x=>console.log('  info',x.src,'←',x.names.join(' | ')));generic.forEach(x=>console.log('  GENERIC',x.src,'('+x.how+') ←',x.n,'@',x.where));
 await b.close();process.exit(process.env.REPORT_ONLY||!(shared.length+generic.length+hidden.length)?0:1)})();
