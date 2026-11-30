/* item-cull.js — ITEM-CULL (owner OD 30/11 ~01:16Z, MAIN 210): (1) the candle family is cut (no IT kind, shop, allotment line, study note) and an old
   save's candles turn into bạc once (chest, NPC chest, item box, lost case); (2) a low, non-bond piece raises no «Đồ cũ trở về» / «Đồ thất lạc» frame
   (one Sổ ghi line), a valuable / bond / stolen-on-purpose piece still does. Fold 755x1000 + iPad 1180x820. usage: node dev/test/item-cull.js <index.html> <outdir> */
const {chromium}=require('./lib/dlgs-off').pw('off');const fs=require('fs');const [,,SRC,OUT]=process.argv;fs.mkdirSync(OUT,{recursive:true});
(async()=>{const px=process.env.HTTPS_PROXY;const b=await chromium.launch(px?{proxy:{server:px,bypass:'127.0.0.1,localhost'}}:{});const html=fs.readFileSync(SRC);let bad=0;
 for(const [W,H] of [[755,1000],[1180,820]]){const dev=W<H?'fold':'ipad';const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block'});
  await ctx.route('http://ctm.test/**',r=>r.fulfill({status:200,body:html,contentType:'text/html; charset=utf-8'}));const p=await ctx.newPage();
  const errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.goto('http://ctm.test/index.html',{waitUntil:'domcontentloaded',timeout:120000});
  await p.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function',null,{timeout:120000});
  await p.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;Q.length=0;document.getElementById('modal').hidden=true});
  await p.waitForFunction(()=>!/Sửa soạn nhập cung/.test(document.body.innerText),null,{timeout:90000}).catch(()=>{});await p.waitForTimeout(2000);
  const r=await p.evaluate(()=>{const out={};const CAND=/^alnen/,NM=/Nến mỡ dê|Nến sáp vàng|Nến sáp trắng/;
   /* (1) cut: nowhere named */
   out.it=Object.keys(IT).filter(k=>CAND.test(k)||NM.test(IT[k].n||""));out.shop=(typeof SHOP_ALL==="object"?SHOP_ALL:[]).filter(k=>CAND.test(k));
   out.lines=[];for(let r=0;r<8;r++)for(const [k] of stipList(r,false))if(CAND.test(k))out.lines.push(k);for(const [k] of stipList(0,true))if(CAND.test(k))out.lines.push(k);
   out.chest=(S.inv||[]).filter(e=>CAND.test(e.k)).length;out.note=[alLightNote("arts"),alLightNote("book")].join("");
   /* migration: an old save with candles everywhere */
   const v=rivals.find(x=>x&&x.alive!==false&&!x.coop);const b0=S.bac,v0=v.bac||0;
   for(let i=0;i<3;i++)S.inv.push({k:"alnen0",from:"noivu"});S.inv.push({k:"alnen2",from:"noivu"});v.inv=v.inv||[];v.inv.push({k:"alnen1"},{k:"alnen1"});
   const be={k:"alnen1"};ilUid(be);ilS().box.push({e:be,at:"mkt",why:"sell",own:"me",pr:5,w:wk(),ret:wk()});
   const le={k:"alnen0"};ilUid(le);S.lost=S.lost||[];S.lost.push({id:9999,k:"alnen0",e:le,own:"me",w:wk(),due:wk()+9,st:"lost",cause:"srv",kn:{}});
   const want=3*alPrice(S,"nen",0)+alPrice(S,"nen",2)+alPrice(S,"nen",1)+alPrice(S,"nen",0);const wantV=2*alPrice(v,"nen",1);
   normAll();
   out.mig={left:[...S.inv,...v.inv].filter(e=>CAND.test(e.k)).length+ilS().box.filter(x=>CAND.test(x.e.k)).length,lostDone:S.lost.find(c=>c.id===9999).st,
    gain:S.bac-b0,want,vGain:(v.bac||0)-v0,wantV};normAll();out.mig.twice=S.bac-b0;
   /* (2) the value line */
   Q.length=0;const mk=(k,from)=>{const e={k};if(from)e.from=from;ilUid(e);ilS().box.push({e,at:"mkt",why:"sell",own:"me",pr:Math.max(1,Math.round(ilVal(e)*1.2)),w:wk(),ret:0});return e};
   const lowK="aldau0",hiK=Object.keys(IT).find(k=>IT[k].sl==="wrist"&&ilVal({k})>=BAL.il.backMin&&!IT[k].keep&&!IT[k].nt&&!IT[k].grOf);
   const res={};for(const [nm,k,from] of [["low",lowK,""],["high",hiK,""],["bond",lowK,"emp"]]){ilS().box=ilS().box.filter(x=>x.own!=="me"||x.at!=="mkt");Q.length=0;mk(k,from);ilWeek();res[nm]=Q.some(m=>m&&m.pid==="ilback")}
   out.ransom=res;
   /* a case found back home (jlost loFind → «Tìm thấy đồ thất lạc»): low + servant = Sổ ghi line only; low + taken on purpose / valuable = frame */
   const lost={};for(const [nm,k,cause] of [["low-srv",lowK,"srv"],["low-riv",lowK,"riv"],["high-srv",hiK,"srv"]]){Q.length=0;const e={k};const c=loLoseE(S,e,cause);if(cause==="riv")c.by=key(v);
    const h0=LO.home[cause];LO.home[cause]=101;const n0=(S.log||[]).length;try{loFind(c)}finally{LO.home[cause]=h0}lost[nm]={frame:Q.some(m=>m&&/thất lạc/i.test(m.t||"")),done:c.st==="done",back:S.inv.some(x=>x.k===k)}}
   out.lost=lost;return out});
  console.log(dev,JSON.stringify(r));
  const ok=!r.it.length&&!r.shop.length&&!r.lines.length&&!r.chest&&!r.note&&r.mig.left===0&&r.mig.lostDone==="done"&&r.mig.gain===r.mig.want&&r.mig.vGain===r.mig.wantV&&r.mig.twice===r.mig.want
   &&!r.ransom.low&&r.ransom.high&&r.ransom.bond&&!r.lost["low-srv"].frame&&r.lost["low-srv"].back&&r.lost["low-riv"].frame&&r.lost["high-srv"].frame;
  if(!ok)bad++;console.log(dev,ok?'OK':'FAIL');
  await p.evaluate(()=>{Q.length=0;try{showModal()}catch(e){}try{render()}catch(e){}});await p.waitForTimeout(800);await p.screenshot({path:`${OUT}/${dev}-after.png`});
  const real=errs.filter(e=>!/Unexpected token '<'/.test(e));if(real.length){console.log(dev,'ERRORS',real.slice(0,5));bad++}await ctx.close()}
 await b.close();console.log(bad?'FAIL '+bad:'PASS');process.exit(bad?1:0)})();
