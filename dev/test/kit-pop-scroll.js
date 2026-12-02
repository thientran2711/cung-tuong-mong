/* kit-pop-scroll.js — FAMILY SCAN (law 11) for the B-RV-6 ticket «a SCROLLED pop person card lets its plaque board ride over the card header / tabs / ✕» (iPad, LIVE).
   Every person on stage at home / garden (POP #popw .pc) and every single-card Hậu cung pane (PANEL #panel .pc) × Fold 755x1000 + iPad 1180x820: the card's scroll box
   is scrolled to 0, ⅓, ⅔ and its end (a card too short to scroll gets its own scroll box held to half height = forced); at each stop no visible plaque (.kpk-n / .kpk-t / .kpk-go) is the TOP element anywhere over the card's fixed parts — its sticky
   header (.kpstick / sticky .pcl), its group tabs (.pctabs) and its ✕ (.kit-x / .pcx) — sampled on a grid over their visible boxes.
   usage: [SEED=n MAX=n] node dev/test/kit-pop-scroll.js <url> <outdir> [WxH,...]  Exit 1 on a FAIL. Shots outside the repo. */
const {chromium}=(require('./lib/bigpage'),require('./lib/dlgs-off').pw('off'));const fs=require('fs');
const [,,URL,OUT,SIZES]=process.argv;fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch();let bad=0,cases=0;const tab=[];
 for(const wh of (SIZES||'755x1000,1180x820').split(',')){const [W,H]=wh.split('x').map(Number);const dev=W<H?'fold':'ipad';
  const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block',reducedMotion:'reduce'});
  await ctx.addInitScript(s=>{let a=s>>>0;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}},+(process.env.SEED||7));/* one fixed life per SEED: old and new builds meet the same people */
  await ctx.addInitScript(()=>{window.__kpcard=1;setInterval(()=>{document.querySelectorAll('.krskip').forEach(b=>b.click())},300)});
  const p=await ctx.newPage();p.setDefaultTimeout(240000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
  await p.route('**/assets.json',r=>r.fulfill({status:404,body:''}));
  await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof kitPick==='object',null,{timeout:240000});await p.waitForTimeout(6000);
  await p.evaluate(()=>{SLOT=3;document.getElementById('title').hidden=true;for(let i=0;i<60;i++){try{store.set(NL_KEY,null)}catch(e){}start();if(!(typeof isSrv==='function'&&isSrv()))break}
   Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true;for(let i=0;i<5;i++){try{nextBuoi()}catch(e){}Q.length=0}
   kn();for(const v of rivals)S.met[v.id]=1;Q.length=0;m.hidden=true;const w=document.getElementById('dawn');if(w){w.hidden=true;w.innerHTML='';w.classList.remove('on')}document.body.classList.remove('kbk-open');tab='act';S.out=0;S.confined=0;try{BAL.df.on=false}catch(e){}render()});
  await p.addStyleTag({content:'.kmov,#curtain,#buoitr,#kroulw,.kroul,#kboot,#kbootw,#title,#klife,#dawn{display:none!important}'});await p.waitForTimeout(1500);
  const probe=(host)=>p.evaluate(async host=>{const pc=host==='pop'?document.querySelector('#popw .pc'):[...document.querySelectorAll('#panel .pc')].filter(x=>x.getClientRects().length)[0];if(!pc)return{none:'no card'};
    const N=()=>[...document.querySelectorAll('.kpk-n,.kpk-t,.kpk-go')].filter(x=>x.getClientRects().length&&pc.contains(x));if(!N().length)return{none:'no plaques'};
    let sc=null;for(let e=pc;e&&e!==document.body;e=e.parentElement){if(e.scrollHeight>e.clientHeight+4&&/(auto|scroll)/.test(getComputedStyle(e).overflowY)){sc=e;break}}let forced=0;if(!sc){/* a card too short to scroll in this life: its OWN scroll box (nearest overflow auto/scroll) is held to half its height, so the layer rule is tested on every card (forced:1) */for(let e=pc;e&&e!==document.body;e=e.parentElement){if(/(auto|scroll)/.test(getComputedStyle(e).overflowY)&&e.clientHeight>120){e.style.maxHeight=Math.round(e.clientHeight*.5)+'px';await new Promise(r=>setTimeout(r,200));if(e.scrollHeight>e.clientHeight+4){sc=e;forced=1}break}}}if(!sc)return{none:'card has no scroll box'};
    const fixed=()=>[...pc.querySelectorAll('.kpstick,.pctabs,.kit-x,.pcx')].concat([...pc.querySelectorAll('.pcl')].filter(e=>getComputedStyle(e).position==='sticky')).filter(e=>e.getClientRects().length&&!e.closest('.kpk'));
    const max=sc.scrollHeight-sc.clientHeight,out=[];const vr=sc.getBoundingClientRect();
    for(const f of [0,1/3,2/3,1]){sc.scrollTop=Math.round(max*f);await new Promise(r=>setTimeout(r,250));
     for(const e of fixed()){const r=e.getBoundingClientRect();const t=Math.max(r.top,vr.top),bt=Math.min(r.bottom,vr.bottom),l=Math.max(r.left,vr.left),rt=Math.min(r.right,vr.right);if(bt-t<2||rt-l<2)continue;
      let hit=0;for(let i=1;i<6;i++)for(let j=1;j<4;j++){const x=l+(rt-l)*i/6,y=t+(bt-t)*j/4;const top=document.elementFromPoint(x,y);if(top&&top.closest('.kpk')&&pc.contains(top)&&!e.contains(top))hit++}
      if(hit)out.push({at:Math.round(max*f),part:(e.className||e.tagName).toString().split(' ')[0],hit})}}
    sc.scrollTop=out.length?out[0].at:Math.round(max*.5);await new Promise(r=>setTimeout(r,250));return{max,out,forced}},host);
  const shot=n=>p.screenshot({path:`${OUT}/${dev}-${n}.jpg`,type:'jpeg',quality:70});
  for(const pl of (process.env.PLACES||'home,vuon').split(',')){
   const n=await p.evaluate(pl=>{try{kitPick.destroy()}catch(e){}if(pl!=='home'&&S.place!==pl){S.place='home';used=0;try{goTo(pl)}catch(e){}}Q.length=0;document.getElementById('modal').hidden=true;tab='act';render();return S.place===pl?curPeople().length:-1},pl);
   for(let i=0;i<Math.min(n,+(process.env.MAX||4));i++){const who=await p.evaluate(i=>{try{kitPick.destroy()}catch(e){}Q.length=0;document.getElementById('modal').hidden=true;popIdx=i;popMsg='';renderStage();const q=curPeople()[i];return q?((q.ref&&q.ref.name)||q.name||'?'):null},i);
    if(!who)continue;await p.waitForTimeout(1600);const m=await probe('pop');if(m.none){tab.push([dev,'pop',pl,who,m.none]);continue}cases++;if(m.out.length){bad++;await shot(`pop-${pl}${i}`)}tab.push([dev,'pop',pl,who,m.out.length?'FAIL '+JSON.stringify(m.out.slice(0,4)):'ok (scroll '+m.max+(m.forced?' forced':'')+')'])}}
  await p.evaluate(()=>{try{kitPick.destroy()}catch(e){}popIdx=null;renderStage()});
  for(const t of ['rv','staff','court','kin','hon']){const ok=await p.evaluate(t=>{try{kitPick.destroy()}catch(e){}Q.length=0;document.getElementById('modal').hidden=true;tab=t;render();return [...document.querySelectorAll('#panel .pc')].filter(x=>x.getClientRects().length).length},t);
   if(ok!==1){tab.push([dev,'panel',t,'-',ok+' cards']);continue}await p.waitForTimeout(1600);const m=await probe('panel');if(m.none){tab.push([dev,'panel',t,'-',m.none]);continue}cases++;if(m.out.length){bad++;await shot(`panel-${t}`)}tab.push([dev,'panel',t,'-',m.out.length?'FAIL '+JSON.stringify(m.out.slice(0,4)):'ok (scroll '+m.max+(m.forced?' forced':'')+')'])}
  if(errs.length){bad++;tab.push([dev,'-','-','-','page errors '+errs.slice(0,2).join(' | ')])}
  await ctx.close()}
 await b.close();for(const r of tab)console.log(r.join(' | '));console.log(bad?`KIT-POP-SCROLL FAIL ${bad} of ${cases}`:`KIT-POP-SCROLL PASS ${cases}`);process.exit(bad?1:0)})().catch(e=>{console.error(e);process.exit(2)});
