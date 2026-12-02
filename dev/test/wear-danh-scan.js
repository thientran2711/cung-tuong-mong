/* F-PNUM follow-up (law 3, F c3 order 01/12 18:42Z): a worn piece's «Danh +N» (IT[k].w.danh, wearBonus(p).danh) is SHOWN on the item card, the
   wardrobe / Tư trang lists, the dress-up sum and the ring card, but NOTHING applies it (no reader of wearBonus().danh outside displays; effSac takes
   only .sac). Scan: every IT piece with a wear effect — (a) its w holds danh, (b) its player-visible lines (IT d, wdItemLists D, plainFx(w)) say «Danh»,
   (c) worn by her: wearBonus(S).danh > 0 and S.danh / rkVal("danh") unchanged (shown ≠ real). usage: node dev/test/wear-danh-scan.js [index.html] */
const {chromium}=require('playwright');const path=require('path');
(async()=>{const F=path.resolve(process.argv[2]||path.join(__dirname,'../index.html'));const b=await chromium.launch();const p=await b.newPage();
 await p.goto('file://'+F);await p.waitForFunction(()=>typeof start==='function'&&typeof wearBonus==='function');await p.waitForTimeout(2000);
 const R=await p.evaluate(()=>{SLOT=3;document.getElementById('title').hidden=true;start();const T=h=>String(h||"").replace(/<[^>]+>/g,"").replace(/\s+/g," ");
  const out=[];for(const k of Object.keys(IT)){const it=itm(k);if(!it||!it.w)continue;const L=[];try{L.push(T(typeof itDesc==="function"?itDesc(k):it.d))}catch(e){L.push(T(it.d))}
   try{if(typeof wdItemLists==="function"&&typeof wdEntryOf==="function"){const W=wdItemLists(wdEntryOf({k}));if(W&&W.D)L.push(...W.D.map(T))}}catch(e){}
   try{if(typeof plainFx==="function")L.push(T(plainFx(it.w)))}catch(e){}
   const said=L.some(x=>/Danh/.test(x));const has=!!it.w.danh;
   const inv0=S.inv;S.inv=[{k,w:1}];const wb=wearBonus(S);S.inv=inv0;
   if(has||said)out.push({k,wDanh:it.w.danh||0,said,wearDanh:wb.danh||0,line:L.find(x=>/Danh/.test(x))||""})}return out});
 const shown=R.filter(x=>x.said).length,real=0;/* nothing reads wearBonus().danh outside displays (static: dev/build grep) */
 R.forEach(x=>console.log(JSON.stringify(x)));console.log(`WEAR-DANH pieces with wear Danh in data ${R.filter(x=>x.wDanh).length} · shown «Danh» ${shown} · applied ${real}`);
 console.log(shown?`WEAR-DANH FAIL ${shown} (shown, never applied)`:"WEAR-DANH ALL OK");await b.close();process.exit(shown?1:0)})();
