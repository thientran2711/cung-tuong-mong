/* FEST-FAVOR real taps (Fold 755x1000 + iPad 1180x820): the act-audit scenario (a consort, AA harness), open the favour card of a festival
   (ffavDay), shoot the card, really tap the Nặng button, then the Vừa button on a second festival (its mini-game «Bỏ qua» = quick result),
   shoot the result. usage: node dev/test/ffav-tap.js <outdir> [url]   (shots go to the scratch dir, never in git) */
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const ROOT=path.resolve(__dirname,'../..');const OUTD=process.argv[2]||'/tmp/fftap';const URL=process.argv[3]||'file://'+path.join(ROOT,'index.html');
const src=fs.readFileSync(path.join(ROOT,'dev/test/act-audit.js'),'utf8');const LIB=src.match(/const LIB=String\.raw`([\s\S]*?)`;\n\(async/)[1];
const HIDE='.kmov,#kroulw,#kroul,.kbd-roulette,#kdaytc,#klife,#title{display:none!important}';
const DEV=[["fold",755,1000],["ipad",1180,820]];
(async()=>{fs.mkdirSync(OUTD,{recursive:true});const b=await chromium.launch();let bad=0;
 for(const [dn,W,H] of DEV){const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:W<1100,isMobile:W<1100,reducedMotion:'reduce',serviceWorkers:'block'});
  const p=await ctx.newPage();const perr=[];p.on('pageerror',e=>perr.push(e.message.slice(0,160)));
  await p.goto(URL,{waitUntil:'load',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof deser==='function',null,{timeout:0});await p.waitForTimeout(2500);
  await p.evaluate(LIB);await p.addStyleTag({content:HIDE});
  await p.evaluate(()=>{AA.reseed(2);AA.scen('cao');AA.restore(1);S.buoi=0;used=0;Q.length=0;try{$("modal").hidden=true}catch(e){}});
  const shot=async n=>{await p.screenshot({path:path.join(OUTD,`ffav-${dn}-${n}.png`)})};
  const tap=async re=>{const L=p.locator('#modal button, #modal .opt, #modal [data-i]').filter({hasText:re}).first();if(!await L.count())return false;await L.click({timeout:8000,force:true});await p.waitForTimeout(600);const ok=p.locator('.khconf:not([hidden]) .khok, .khok:visible').first();if(await ok.count())await ok.click({timeout:4000,force:true});return true};
  for(const [k,re,n] of [["doanngo",/Xin hầu cạnh/,"nang"],["trungcuu",/Làm thơ đăng cao/,"vua"]]){
   await p.evaluate(k=>{Q.length=0;try{$("modal").hidden=true}catch(e){}ffavDay(k)},k);await p.waitForTimeout(1800);await shot(k+"-card");
   const ok=await tap(re);await p.waitForTimeout(1800);await shot(k+"-after");
   for(let i=0;i<4;i++){try{const sk=p.locator('button:visible',{hasText:'màn thi kết quả'}).first();if(await sk.count())await sk.click({timeout:2000})}catch(e){}await p.waitForTimeout(700)}
   try{const tp=p.locator('#rtoast button, #rtoast .knext').filter({hasText:/Tiếp/}).first();if(await tp.count()&&await tp.isVisible()){await tp.click({timeout:3000});await p.waitForTimeout(1200)}}catch(e){}
   await p.waitForTimeout(1500);await shot(k+"-res");await p.evaluate(()=>{Q.length=0;try{$("modal").hidden=true}catch(e){}});
   const qq=await p.evaluate(()=>Q.map(m=>m&&m.t).join(' / '));console.log('Q:',qq);const txt=await p.evaluate(()=>{const M=document.getElementById('modal');return (M&&!M.hidden?M.innerText:"").replace(/\s+/g," ").slice(0,500)});
   const lg=await p.evaluate(()=>S.logs.slice(0,2).join(" || ").replace(/<[^>]+>/g,"").slice(0,300));
   console.log(dn,k,n,"tapped",ok,"| modal:",txt,"| log:",lg);if(!ok)bad++}
  console.log(dn,"pageErr",perr.length,perr.slice(0,3).join(" | "));bad+=perr.length;await ctx.close()}
 await b.close();process.exit(bad?1:0)})();
