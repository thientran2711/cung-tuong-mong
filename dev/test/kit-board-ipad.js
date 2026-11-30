/* kit-board-ipad (B-KIT-IPAD N10, MAIN 211 order 30/11 ~02:52Z, laws 10 + 11 + 12): EVERY mini-game board that draws on the shared kg82Canvas.
   Opens every KG82_KIND with an engine (playArt; «hoa» via startContest), taps «Bắt đầu» / «Sẵn sàng» until the board is drawn, and per board prints:
   the canvas CSS size, the play column (.kginfo) size, the free room left in that column (width + height not used by the board),
   whether the column or the game frame scrolls, page errors. Fold 755x1000 + iPad 1180x820 (one browser, one device after the other).
   usage: node dev/test/kit-board-ipad.js <root of the BUILT site> [out.json] [shotdir]
   Exit 1 on: a board column that scrolls while playing, a board wider than its column, page errors. The before/after numbers go into the report table. */
const {chromium}=(require('./lib/bigpage'),require('./lib/dlgs-off').pw('tap'));const path=require('path');const fs=require('fs');const D=require('./lib/device');
const ROOT=path.resolve(process.argv[2]||'.');/* the BUILT site root (index.html), served in HOST mode = the real design frame (Fold 590x852 page scaled, iPad 1180x820) */const OUT=process.argv[3];const SH=process.argv[4];if(SH)fs.mkdirSync(SH,{recursive:true});
(async()=>{const b=await chromium.launch();const all={};let fail=0;
 const srv=await D.serveRoot(ROOT);
 for(const [dev,tag] of [['fold','fold'],['ipadAir','ipad']]){
  const ctx=await D.newDeviceContext(b,dev,{reducedMotion:'reduce',deviceScaleFactor:1});const W=D.DEVICES[dev].w,H=D.DEVICES[dev].h;
  const P=await ctx.newPage();P.setDefaultTimeout(180000);const errs=[];P.on('pageerror',e=>errs.push(e.message.slice(0,200)));
  const p=await D.openHost(P,srv.url);await p.waitForFunction(()=>typeof kg82Open==='function'&&typeof playArt==='function'&&typeof start==='function'&&typeof KG82_KIND!=='undefined',null,{timeout:120000});await p.waitForTimeout(5000);
  await p.evaluate(()=>{['kboot','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});try{localStorage.clear()}catch(e){}try{kitReward=function(){return null};window.kitReward=kitReward}catch(e){}/* no new-life chest box over the board */SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true;S.suc=100;S.bac=999;S.ap=9;try{render()}catch(e){}});
  await P.evaluate(()=>['kboot','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()}));await p.waitForTimeout(600);
  const ks=await p.evaluate(()=>Object.keys(KG82_KIND).filter(k=>typeof KG82_ENG[KG82_KIND[k].e]==='function'));
  const R=[];
  for(const k of ks){
   await p.evaluate(k=>{try{kg82Close()}catch(e){}Q.length=0;const md=document.getElementById('modal');if(md)md.hidden=true;KG82.tut=1;
    try{(0,eval)(k==='hoa'?`startContest({art:"hoa",title:"Hội thi",onDone:()=>{}})`:`playArt({art:${JSON.stringify(k)},onDone:()=>{}})`)}catch(e){window.__kbErr=String(e)}},k);
   let m=null;for(let t=0;t<8;t++){await p.waitForTimeout(450);
    m=await p.evaluate(()=>{const box=document.getElementById('kg82box');const cv=box&&box.querySelector('canvas.kg82cv');if(!cv){const go=document.querySelector('#kg82go,#kg82box .kg82act > button:not([disabled])');if(go)go.click();return null}
     const r=cv.getBoundingClientRect(),inf=box.closest('.kginfo')||box.parentElement,ir=inf.getBoundingClientRect(),mg=box.closest('.mg')||inf,mr=mg.getBoundingClientRect();
     const used=[...inf.children].filter(e=>e.offsetParent).reduce((s,e)=>s+e.getBoundingClientRect().height,0);
     const pic=mg.querySelector('.kgpic');const pr=pic&&pic.offsetParent?pic.getBoundingClientRect():null;
     return{cw:Math.round(r.width),ch:Math.round(r.height),colW:Math.round(ir.width),colH:Math.round(ir.height),freeW:Math.round(ir.width-r.width),freeH:Math.round(innerHeight-mr.height),
      colScroll:inf.scrollHeight-inf.clientHeight,mgScroll:mg.scrollHeight-mg.clientHeight,mgW:Math.round(mr.width),mgH:Math.round(mr.height),pic:pr?[Math.round(pr.width),Math.round(pr.height)]:null,
      wide:r.width>ir.width+1,off:r.bottom>innerHeight+1||r.right>innerWidth+1}});if(m)break}
   if(!m){R.push({k,none:1});continue}m.k=k;R.push(m);
   if(SH&&['dan','co','hoa','hat','ve'].includes(k))await P.screenshot({path:`${SH}/${tag}-${k}.jpg`,type:'jpeg',quality:70})}
  await p.evaluate(()=>{try{kg82Close()}catch(e){}});
  const bad=R.filter(m=>!m.none&&(m.colScroll>3||m.wide||m.off));fail+=bad.length+(errs.length?1:0);
  const S=R.filter(m=>!m.none);const avg=a=>Math.round(a.reduce((s,x)=>s+x,0)/Math.max(1,a.length));
  console.log(`${tag} ${W}x${H}: boards ${S.length}/${R.length} · canvas avg ${avg(S.map(m=>m.cw))}x${avg(S.map(m=>m.ch))} · min h ${Math.min(...S.map(m=>m.ch))} max h ${Math.max(...S.map(m=>m.ch))} · free h avg ${avg(S.map(m=>m.freeH))} · free w avg ${avg(S.map(m=>m.freeW))} · scroll ${bad.length} · errs ${errs.length}`);
  for(const m of R)console.log(' ',tag,m.k,m.none?'no board':`${m.cw}x${m.ch} col ${m.colW}x${m.colH} free ${m.freeW}w ${m.freeH}h scroll ${m.colScroll}/${m.mgScroll}${m.wide?' WIDE':''}${m.off?' OFF':''}`);
  all[tag]={R,errs};await ctx.close()}
 srv.close();await b.close();if(OUT)fs.writeFileSync(OUT,JSON.stringify(all));console.log(fail?`FAIL ${fail}`:'PASS');process.exit(fail?1:0)})().catch(e=>{console.error(e);process.exit(2)});
