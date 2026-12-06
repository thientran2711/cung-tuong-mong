/* kit-kscn-leak.js — K-KSCN-STAGE-LEAK (E2-COOP-2 ticket, FOREMAN E2 c4; KIT law 9 / law 11): body.kscn-on = «a scene is up» (the mood seal .kemo-big hides, bots / co-op qPaint read it)
   and must follow a LIVE scene only: a #modal stage card HELD (hidden attribute set while jspread SP13.vo makes the `hidden` PROPERTY read false, or by jdayq's native setter)
   drops it; the card shown again (showModal) raises it. A kitScene still up keeps it. Fold 755x1000 + iPad 1180x820.
   usage: node dev/test/kit-kscn-leak.js <index.html>   exit 1 on a FAIL (LIVE twin FAILs: the leak). */
const {chromium}=require('playwright');const fs=require('fs');const SRC=process.argv[2];const SZ=[[755,1000],[1180,820]];
(async()=>{const b=await chromium.launch();const html=fs.readFileSync(SRC);let bad=0;
for(const [W,H] of SZ){const dev=W<H?'fold':'ipad';const ctx=await b.newContext({viewport:{width:W,height:H},serviceWorkers:'block',isMobile:W<1100,hasTouch:true});
 await ctx.route('http://ctm.test/**',r=>/\/index\.html([?#].*)?$/.test(r.request().url())?r.fulfill({status:200,body:html,contentType:'text/html; charset=utf-8'}):r.continue().catch(()=>r.fulfill({status:404,body:''})));
 const p=await ctx.newPage();await p.goto('http://ctm.test/index.html',{waitUntil:'domcontentloaded'});
 await p.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function'&&window.__ctmBuilt===1,null,{timeout:120000});
 await p.evaluate(()=>{window.__bot=1;try{localStorage.clear()}catch(e){}document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;Q.length=0;document.getElementById('modal').hidden=true});await p.waitForTimeout(4000);
 const R=await p.evaluate(async()=>{const o={};const sl=ms=>new Promise(r=>setTimeout(r,ms));const M=document.getElementById('modal'),on=()=>document.body.classList.contains('kscn-on');
  Q.length=0;pushDil(mkP('adStroll',{}),'adStroll');showModal();await sl(1500);o.stage=!!document.querySelector('#modal .dlg.kstage');o.up=on();
  /* the jspread «virtual open»: the hidden PROPERTY answers false although the attribute is set */
  const sp=typeof SP13==='object'&&SP13?SP13:null;if(sp)sp.vo=1;
  M.setAttribute('hidden','');await sl(400);o.heldOn=on();o.heldProp=M.hidden;o.dbg={cur:!!(kitScene&&kitScene.cur),kscn:document.querySelectorAll('.kscn').length,kstgCls:M.classList.contains('kstg'),attr:M.hasAttribute('hidden')};
  if(sp)sp.vo=0;M.removeAttribute('hidden');Q.length=0;pushDil(mkP('adStroll',{}),'adStroll');showModal();await sl(1200);o.resumeOn=on();
  /* a live kitScene keeps it on while the stage card is held */
  try{kitScene.open({bg:'',intro:false});await sl(400);o.sceneOn=on();M.setAttribute('hidden','');await sl(300);o.sceneHeldOn=on();kitScene.cur&&kitScene.close(true);await sl(600)}catch(e){o.sceneErr=String(e).slice(0,80)}
  return o});
 const e=[];if(!R.stage)e.push('no stage card');if(!R.up)e.push('stage up but kscn-on off');if(R.heldOn)e.push('LEAK: stage card HELD (hidden attr, property reads '+R.heldProp+') but body.kscn-on stays');if(!R.resumeOn)e.push('card shown again but kscn-on off');if(R.sceneOn!==undefined&&!R.sceneOn)e.push('a live kitScene does not raise kscn-on');if(R.sceneHeldOn===false)e.push('a live kitScene lost kscn-on when the stage card was held');
 console.log(dev,JSON.stringify(R),e.length?'FAIL '+e.join(' · '):'ok');bad+=e.length;await ctx.close()}
await b.close();console.log(bad?'FAIL':'ALL PASS');process.exit(bad?1:0)})();
