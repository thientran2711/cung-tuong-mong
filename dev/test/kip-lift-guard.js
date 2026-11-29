/* kip-lift-guard (KK83 KIT OK condition for picker-dom K-PICK-TOP, law «never pull the box back under her finger»): kipLiftSoon re-reads the
   person column lift at 120/400/1000/2000 ms; once she scrolls / touches that dialog herself (a REAL wheel here) the re-reads must stop.
   usage: node dev/test/kip-lift-guard.js <built root> [tag]   (s7 save from the handover branch; Fold 755x1000 + iPad 1180x820)
   PASS = no input: 5 kipLift calls in 2.6 s (the lift is kept) · after her wheel: 1 (the first, before her input). On review/picker-dom 9a998175
   (no guard) the wheel case gives 5 = FAIL (positive control). */
const path=require('path'),cp=require('child_process'),zlib=require('zlib');const ROOT=path.resolve(process.argv[2]);
const {chromium}=require('playwright');const {serve,BASE}=require(ROOT+'/dev/test/coop-serve.js');
const D=JSON.parse(zlib.gunzipSync(cp.execSync('git show origin/claude/cung-tuong-mong-handover-hj0h8w:dev/handover/robot/flight2-s7-stuck/ls-b2928-inv1437.json.gz',{cwd:ROOT,maxBuffer:1<<28})).toString());
let bad=0;(async()=>{const b=await chromium.launch();for(const [vw,vh] of [[755,1000],[1180,820]])for(const mode of ['none','wheel']){const ctx=await b.newContext({viewport:{width:vw,height:vh},reducedMotion:'reduce'});await serve(ctx,ROOT);
 await ctx.addInitScript(()=>{window.__kriOff=1});await ctx.addInitScript(d=>{if(!sessionStorage.getItem('pdm')){for(const k in d)localStorage.setItem(k,d[k]);sessionStorage.setItem('pdm','1')}},D);
 const p=await ctx.newPage();await p.goto(BASE,{waitUntil:'domcontentloaded',timeout:300000});await p.waitForFunction(()=>typeof deser==='function'&&window.COOPW,null,{timeout:300000});
 await p.addStyleTag({content:'#klife{display:none!important}.kscrv,.kscrv-l{display:none!important}'});
 await p.evaluate(()=>{const d=loadSlot(1);SLOT=1;quiet=true;d.tab='act';deser(d);quiet=false;document.getElementById('title').hidden=true;while(Q.length)Q.shift();try{deal();render()}catch(e){}});await p.waitForTimeout(6000);
 await p.evaluate(()=>{const v=liveRivals(true).filter(x=>x.alive!==false&&!x.out)[0];S.inv=S.inv.slice(0,30);while(Q.length)Q.shift();try{closeModal()}catch(e){}const po=ptOn;let it;try{ptOn=()=>false;it=mkP('plantpick',{v:v.id})}finally{ptOn=po}pushDil(it,'Cài đồ');showModal()});
 await p.waitForTimeout(1500);
 await p.evaluate(()=>{window.__lc=0;const k0=kipLift;kipLift=function(){window.__lc++;return k0.apply(this,arguments)}});
 await p.evaluate(()=>{kipLiftSoon(document.getElementById('modal'))});
 if(mode==='wheel'){await p.waitForTimeout(30);const r=await p.evaluate(()=>{const g=document.querySelector('#modal .dlg').getBoundingClientRect();return{x:g.left+g.width/2,y:g.top+g.height/2}});await p.mouse.move(r.x,r.y);await p.mouse.wheel(0,-50)}
 await p.waitForTimeout(2600);const n=await p.evaluate(()=>window.__lc);
 const ok=mode==='none'?n>=5:n<=1;if(!ok)bad++;console.log((ok?'ok  ':'FAIL')+' '+vw+' '+mode+' kipLift calls in 2.6 s: '+n);await ctx.close()}await b.close();console.log(bad?'KIP-LIFT-GUARD FAIL '+bad:'KIP-LIFT-GUARD PASS 4/4');process.exit(bad?1:0)})();
