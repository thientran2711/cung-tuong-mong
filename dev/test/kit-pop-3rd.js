/* dev/test/kit-pop-3rd.js — K-POP-3RD family scan (FOREMAN D 01/12, RV-D-7 reports/ev-choice3-r2-rv7.md; law 10 «a big scene picture only when the content fits
   without scrolling», law 11). Family = every j68 event card (EV6 → PEND «e68<id>», the game's own person picker s.pp()) and every j7 composed card (PEND j7c*) that
   opens as a centre option frame with >= 2 options, Fold 755x1000 + iPad 1180x820 (one device per process: SZ=[[W,H]]).
   Per card: where it opens (Bàn bài hand / frame size ksz), option count, cards HIDDEN = any option card not wholly inside the screen + its option box + every clipping
   parent (she must scroll to reach it), option-list / body overflow. BAD = a hidden card or a scrolling body.
   Measured at REST: reduced motion (the Bàn bài deal-in flies the cards up from below for ~0.4 s — its transform overflow is not a hidden card; MOTION=1 keeps it).
   TRIM=3 = every card cut to a law-2 flat set of 3 options (FOREMAN D ev-choice3: every event ≤ 3 options — the 3-option frame is the reported case).
   usage: node dev/test/kit-pop-3rd.js <dev/index.html> [out.json]   env SZ=[[755,1000]] ONLY=regex TRIM=3 MOTION=1 DBG=1 SHOT=<dir outside git> → exit 1 on any BAD. */
const {chromium}=(require('./lib/bigpage'),require('./lib/dlgs-off').pw('off'));const fs=require('fs');const [,,SRC,OUT]=process.argv;
const SZ=process.env.SZ?JSON.parse(process.env.SZ):[[755,1000],[1180,820]];
(async()=>{const b=await chromium.launch();const html=fs.readFileSync(SRC);const ALL=[];let bad=0;
 for(const [W,H] of SZ){const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block',reducedMotion:process.env.MOTION?'no-preference':'reduce'});
  await ctx.addInitScript(()=>{window.__bot=1;let s=12345;Math.random=()=>{s=(s*1664525+1013904223)%4294967296;return s/4294967296}});
  await ctx.route('http://ctm.test/**',r=>r.fulfill({status:404,body:''}));await ctx.route(/^http:\/\/ctm\.test\/index\.html([?#].*)?$/,r=>r.fulfill({status:200,body:html,contentType:'text/html; charset=utf-8'}));
  const p=await ctx.newPage();await require('./lib/veil').guard(p);p.on('pageerror',()=>{});await p.goto('http://ctm.test/index.html',{waitUntil:'domcontentloaded',timeout:120000});
  await p.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function'&&typeof PEND==='object',null,{timeout:120000});
  await p.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;Q.length=0;for(const e of [...document.body.querySelectorAll('*')]){const cs=getComputedStyle(e);if(cs.position==='fixed'&&/Luân hồi/.test(e.textContent||''))e.remove()}document.getElementById('modal').hidden=true});
  await p.waitForFunction(()=>typeof EVART!=='undefined'&&EVART&&EVART.categories,null,{timeout:60000}).catch(()=>{});await p.waitForTimeout(2500);
  const ids=await p.evaluate(()=>Object.keys(PEND).filter(k=>/^e68|^j7c/.test(k)));
  for(const id of ids){if(process.env.ONLY&&!new RegExp(process.env.ONLY).test(id))continue;
   await p.evaluate(t=>{window.__trim=t},+(process.env.TRIM||0));const ok=await p.evaluate(id=>{try{Q.length=0;document.getElementById('modal').hidden=true;const s=id.startsWith('e68')&&typeof E68I==='object'?E68I[id.slice(3)]:null;let pp={};if(s&&s.pp)pp=s.pp();if(s&&!pp){/* the game's own picker found nobody in this life: the event's slots filled with the first person each slot kind accepts (A6, as opt-frame-scroll-scan) */const C=[...(liveRivals(true)||[]).map(x=>x.id),...((S.srvs||S.servants||[]).map(x=>x&&x.id)),...((S.kids||[]).map(x=>x&&x.id)),null,0,1,2,'emp','th','hh'];pp={vi:0};for(let i=0;i<(s.a||[]).length;i++){const c=C.find(x=>{try{return !!A6(s.a[i],x)}catch(e){return false}});if(c===undefined)return 0;pp['a'+i]=c}}
     const c=PEND[id](pp);if(!c||!c.o||c.o.length<2)return 'nocard '+(c?Object.keys(c).join(',')+' o'+(c.o&&c.o.length):c);const T=+(window.__trim||0);const o=T&&c.o.length>T?c.o.slice(0,T):c.o;/* TRIM=n: the card as a law-2 flat set of n options (FOREMAN D ev-choice3: every event ≤ 3) */let art=c.art;if(!art){try{art=kitEvArt({pid:id,pp,kind:'choice',opts:[1]})}catch(e){}}
     /* the card pushed as the kit centre option frame with its own picture (no pid: the side-line greet / scene routing is not what is measured) */Q.length=0;Q.push({t:'Tuyến truyện',h:c.t,opts:o,who:c.who,art});showModal();return o.length}catch(e){return 'ERR '+e.message}},id);if(typeof ok==='string'){if(process.env.DBG)console.log(id,ok);continue}
   if(process.env.DBG&&!ok)console.log(id,"no card");if(!ok)continue;await p.waitForFunction(()=>!!document.querySelector('#modal:not([hidden]) .dlg .opts'),null,{timeout:6000}).catch(()=>{});await p.waitForTimeout(900);
   const a=await p.evaluate(()=>{const d=document.querySelector('#modal:not([hidden]) .dlg');if(!d)return null;const mb=document.getElementById('mb'),o=d.querySelector('.opts');if(!o)return null;
    const cards=[...o.children].filter(c=>!c.classList.contains('kscue')&&c.getClientRects().length);const hand=!!d.closest('.kstage')||!!document.querySelector('.kstage .opts');
    /* a card is HIDDEN when any part of it lies outside what she sees without scrolling: the screen, the option box (.opts) and every clipping parent */
    let clip={t:0,b:innerHeight,l:0,r:innerWidth};for(let e=o;e&&e!==document.body;e=e.parentElement){const cs=getComputedStyle(e);if(/(hidden|auto|scroll|clip)/.test(cs.overflowY+cs.overflowX)){const r=e.getBoundingClientRect();clip={t:Math.max(clip.t,r.top),b:Math.min(clip.b,r.bottom),l:Math.max(clip.l,r.left),r:Math.min(clip.r,r.right)}}}
    const hid=cards.filter(c=>{const r=c.getBoundingClientRect();return r.bottom>clip.b+2||r.top<clip.t-2||r.right>clip.r+2||r.left<clip.l-2}).length;
    return {ksz:d.dataset.ksz||'',nopt:cards.length,hid,optSc:o.scrollHeight-o.clientHeight,mbSc:mb.scrollHeight-mb.clientHeight,hand}});
   if(process.env.DBG)console.log(id,ok,JSON.stringify(a));if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'/'+W+'-'+id+'.png'});
   if(!a||a.nopt<2)continue;const B=a.hid>0||a.mbSc>2;if(B)bad++;
   ALL.push(Object.assign({dev:W+'x'+H,id,bad:B},a));console.log(`${W}x${H} ${id.padEnd(24)} ${(a.hand?'hand':a.ksz).padEnd(4)} opts ${a.nopt} hidden ${a.hid} list+${a.optSc} body+${a.mbSc}${B?'  BAD':''}`)}
  await ctx.close()}
 await b.close();if(OUT)fs.writeFileSync(OUT,JSON.stringify(ALL,null,1));
 const n3=ALL.filter(x=>x.nopt===3);console.log(`cards ${ALL.length} (3-option ${n3.length}) · BAD ${bad} (3-option BAD ${n3.filter(x=>x.bad).length})`);console.log(bad?`FAIL ${bad}`:'KIT-POP-3RD PASS');process.exit(bad?1:0)})();
