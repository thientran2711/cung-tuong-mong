/* kring-escape (K-RING ROOT CAUSE, E2-COOP-4): REAL-TAP escape test, Fold 755x1000 + iPad 1180x820. A player (page.mouse only, at the element that is the TOP of the
   screen) with her person's card in the place ring must answer it, and ONE pick must be her answer (law 3: the result names what she chose). Taps, in a
   player's order: a dialogue scene (.kscn, never the ring layer) → the ring's say box → ✓ of the lifted CARD plaque → a CARD plaque (data-id m<k>, never her
   person's own acts; in a focus encounter view its 0…n) → a card button / focus line → the ring's ✕ «Lui» (leave the person) → «Sang buổi» (a player who sees nothing else).
   A (K-RING-DLG-DETACH): her card's side-line dialogue plays over the ring (any place). PASS = answered within 25 taps.
   E (K-RING-ENC): her card plays in the ring at a consort's residence (r<n>, where page changes trigger jdayq dqPull). PASS = answered, and by her FIRST ✓
      (a ✓ that leaves the card waiting = her pick dropped).
   Must FAIL on LIVE e0932001 (A: stuck — RV-E2-94 7/7; E: the pick dropped / the card replays — RV-E2-94 4/4 escape by ✕ only). usage: node dev/test/kring-escape.js [outdir] */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const {serve,BASE}=require('./coop-serve.js');const {bootLife}=require('./lib/boot-life.js');const {forced}=require('./lib/kring-setup.js');
const OUT=path.resolve(process.argv[2]||path.join(__dirname,'../../.tmp/kring-escape'));fs.mkdirSync(OUT,{recursive:true});
const res=[];const ok=(c,m,x)=>{res.push([!!c,m]);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x):''))};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PICK=()=>{const top=(sel,f)=>{for(const e of document.querySelectorAll(sel)){if(e.disabled||e.classList.contains('kfoc-off'))continue;if(f&&!f(e))continue;const r=e.getBoundingClientRect();if(!r.width||!r.height)continue;
  for(const [fx,fy] of [[.5,.5],[.3,.5],[.7,.5],[.5,.3],[.5,.7]]){const x=r.x+r.width*fx,y=r.y+r.height*fy,h=document.elementFromPoint(x,y);if(h&&(h===e||e.contains(h)))return {x,y,w:sel,t:e.textContent.trim().slice(0,16)}}}return null};
 const card=e=>/^m\d+$/.test(e.dataset.id||'')||(!!e.closest('.kfoc')&&/^\d+$/.test(e.dataset.id||''))/* the ring draws her card's choices m<k> beside her person's acts (go=…); an encounter focus view draws only the card's, 0…n */;const lifted=[...document.querySelectorAll('.kpk-b[aria-pressed="true"]')].some(card);
 return top('body.kscn-on .kscn:not(.kring)')||top('.kring-say')||(lifted?top('.kpk-gob'):null)||top('.kpk-b',card)||top('#modal button')||top('.kfoc-next')||top('.kfoc-b',card)||top('.kring-x .kit-x')||top('#next')};
async function leg(b,vp,kase){const ctx=await b.newContext({viewport:{width:vp[0],height:vp[1]},hasTouch:true,isMobile:vp[0]<1100,reducedMotion:'reduce'});await serve(ctx);
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(BASE,{waitUntil:'domcontentloaded'});await p.waitForTimeout(3000);
 const set=await forced(p,bootLife,kase==='A'?[false,null]:[true,true]);const tag=`${vp[0]}x${vp[1]} ${kase}`;
 if(!set||set.id==null){await ctx.close();return {tag,setup:false,set}}
 /* E: once her card plays in the ring, ONE unrelated page change (a node added to <body>, as a residence's own page life does — the jdayq dqPull observer):
    deterministic instead of waiting for the residence's own (RV-E2-94: LIVE escapes only by ✕ and the ✓ is dropped) */
 if(kase==='E'){for(let k=0;k<20;k++){if(await p.evaluate(()=>!!(Q[0]&&Q[0].dfSeen&&kitRing.cur&&DF.F===kitRing.cur.F)))break;await sleep(300)}
  await p.evaluate(()=>{const d=document.createElement('div');document.body.appendChild(d);setTimeout(()=>d.remove(),50)});await sleep(800)}
 const taps=[];let ans=false,picks=0,firstPickAns=null;
 for(let k=0;k<25&&!ans;k++){const t=await p.evaluate(PICK);if(!t){await sleep(700);continue}await p.mouse.click(t.x,t.y);taps.push(t.w+':'+t.t);await sleep(1300);
  ans=await p.evaluate(()=>!Q.some(m=>m&&m.pid==='j7c'));if(t.w==='.kpk-gob'){picks++;if(firstPickAns===null)firstPickAns=ans}}
 try{await p.screenshot({path:`${OUT}/${tag.replace(/\W+/g,'-')}.png`})}catch(e){}
 const st=await p.evaluate(()=>({Q:Q.map(m=>m.pid||m.t),ring:!!kitRing.cur,con:!!(kitRing.cur&&kitRing.cur.L.isConnected),next:$('next').disabled}));await ctx.close();
 return {tag,setup:true,set:{place:set.place,who:set.who},ans,picks,firstPickAns,taps,st,errs:errs.slice(0,2)}}
(async()=>{const b=await chromium.launch();
 for(const vp of [[755,1000],[1180,820]]){
  {const r=await leg(b,vp,'A');if(!r.setup)ok(false,r.tag+' setup',r.set);else ok(r.ans,`${r.tag}: her card after its dialogue over the ring (${r.set.place}) is answered by real taps within 25`,{taps:r.taps,st:r.st})}
  {const r=await leg(b,vp,'E');if(!r.setup)ok(false,r.tag+' setup',r.set);else ok(r.ans&&r.firstPickAns===true,`${r.tag}: her card in the ring at a residence (${r.set.place}) is answered by her FIRST ✓ (picks ${r.picks})`,{ans:r.ans,firstPickAns:r.firstPickAns,taps:r.taps,st:r.st})}}
 const f=res.filter(r=>!r[0]).length;console.log(f?`FAIL ${f}`:`ALL PASS (${res.length})`);await b.close();process.exit(f?1:0)
})().catch(e=>{console.error(e);process.exit(2)});
