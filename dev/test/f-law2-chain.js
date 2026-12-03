/* F-LAW2-CHAIN proof (START_CORE ★ law 2 NO MULTI-STEP CHAINS, law 3, law 1) on «Biếu quà làm lành» (jts: «Làm lành với <người>» → PEND.tsmend, and the D19 act card
   tsOptGifts). Before: tap → PEND.tsgift (Lễ bạc / Tác phẩm / Đồ trong rương) → PEND.tsgiftpick (the piece) = three levels.
   (1) the gift button runs in ONE tap: no 2nd choice card after it; the bạc / piece moved = its face; the result names the piece (or the bạc);
   (2) her road = tsGiftPick(S, …) = the NPC's (tsNpcGift calls the same tsGiftPick) in the same state;
   (3) both roads are real faces (piece and bạc) over states; (4) mutant: the old opener (push tsgift) is caught by (1).
   usage: node dev/test/f-law2-chain.js <index.html> */
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:755,height:1000},reducedMotion:'reduce',serviceWorkers:'block'})).newPage();
 const errs=[];pg.on('pageerror',e=>errs.push(e.message.slice(0,200)));await pg.route(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
 await pg.goto('file://'+path.resolve(process.argv[2]),{waitUntil:'domcontentloaded'});await pg.waitForFunction(()=>typeof start==='function');await pg.waitForTimeout(2000);
 const r=await pg.evaluate(()=>{try{localStorage.clear()}catch(e){}SLOT=3;const t=document.getElementById('title');if(t)t.hidden=true;window.__nlInner=1;
  let a=0x51ed27a1;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  for(let i=0;i<60;i++){start();if(!isSrv())break}Q.length=0;quiet=true;const LOG=[];const log0=log;log=function(x){LOG.push(String(x==null?"":x).replace(/<[^>]*>/g,""))};
  const out={f:[],roads:{},taps:[]};const pl=s=>String(s==null?"":s).replace(/<[^>]*>/g,"").trim();
  const V=liveRivals(true).filter(x=>x.alive!==false&&!x.out&&!x.coop);const v=V[0],w=V[1];const G=BAL.tsGift;
  const inv0=(S.inv||[]).slice();const pieces=()=>Object.keys(IT).filter(k=>IT[k]&&IT[k].pr>0&&!IT[k].vl&&!IT[k].keep).slice(0,40);
  const isChoice=m=>m&&Array.isArray(m.opts)&&m.opts.filter(o=>o&&!/^(Thôi|Để sau|Lui|Đã rõ|Đã hiểu)$/.test(pl(o.n))).length>=2;
  const setup=(bac,withItems)=>{S.inv=inv0.filter(e=>e&&e.h);if(withItems)for(const k of pieces())S.inv.push({k});S.bac=bac;S.khac=8;S.suc=80;oanAdd(v,S,30);v.ghen=40};
  const mendBtn=()=>{const d=mkP("tsmend",{v:v.id});return d&&d.o.find(o=>/^Biếu quà làm lành/.test(pl(o.n)))};
  const tap=(o,tag)=>{Q.length=0;LOG.length=0;const m={t:"Làm lành",h:"",opts:[o],pid:"tsmend"};pushModal(m);const b0=S.bac,n0=(S.inv||[]).length;chooseM(0);
   const second=Q.filter(x=>x!==m&&isChoice(x)).map(x=>(x.pid||"")+"|"+pl(x.t));const res={tag,face:pl(o.x||o.j67||""),road:o.tsg,fx:(o.fx||{}).bac||0,bac:S.bac-b0,items:(S.inv||[]).length-n0,log:LOG.slice(-3),second};Q.length=0;return res};
  for(const [bac,items,tag] of [[300,true,"rich+items"],[300,false,"rich"],[0,true,"poor+items"],[8,false,"broke"],[G.bac,true,"share+items"]]){
   setup(bac,items);const o=mendBtn();if(!o){out.f.push(`${tag}: no gift button`);continue}
   const P=tsGiftPick(S,[v]);
   if(!P||o.tsg!==P.k)out.f.push(`${tag}: face road ${o.tsg} ≠ pick ${P&&P.k}`);
   /* law 1: the NPC giver in the same purse / chest runs tsNpcGift; what it really gives = tsGiftPick(npc) taken just before */
   {const sv={bac:w.bac,inv:w.inv};w.bac=S.bac;w.inv=S.inv.map(e=>Object.assign({},e));const PN=tsGiftPick(w,[v]);const P0=tsGiftPiece,B0=tsGiftBac;let did=null;
    tsGiftPiece=(a,t,i)=>{did={k:"piece",key:a.inv[i]&&a.inv[i].k};return{r:"x",nm:"",bac:0,N:{}}};tsGiftBac=(a,L)=>{did={k:"bac"};return []};
    try{tsNpcGift(w,{top:[{v,q:.3,b:2}],n:30,unk:0})}finally{tsGiftPiece=P0;tsGiftBac=B0;w.bac=sv.bac;w.inv=sv.inv}
    const exp=PN.none?null:{k:PN.k,key:PN.k==="piece"?PN.o.e.k:undefined};if(JSON.stringify(did)!==JSON.stringify(exp))out.f.push(`${tag}: NPC gave ${JSON.stringify(did)} ≠ its pick ${JSON.stringify(exp)}`);(out.npc=out.npc||{})[tag]=did}
   out.roads[o.tsg+(P&&P.none?"(locked)":"")]=1;
   if(P&&P.k==="piece"&&!pl(o.x||o.j67||"").includes(giftName(P.o.e)))out.f.push(`${tag}: piece face does not name ${giftName(P.o.e)}`);
   if(P&&P.k==="bac"&&!P.none&&-(o.fx||{}).bac!==G.bac)out.f.push(`${tag}: bạc face ${JSON.stringify(o.fx)}`);
   if(P&&!P.none){const T=tap(o,tag);out.taps.push(T);if(T.second.length)out.f.push(`${tag}: a 2nd card opened ${T.second}`);
    if(T.road==="bac"&&(T.bac!==-G.bac||!T.log.some(l=>new RegExp(`Mất: ${G.bac} bạc`).test(l))))out.f.push(`${tag}: bạc tap ${JSON.stringify(T)}`);
    if(T.road==="piece"&&(T.bac!==0||!T.log.some(l=>l.includes(giftName(P.o.e)))))out.f.push(`${tag}: piece tap ${JSON.stringify(T)}`)}}
  for(const k of ["piece","bac"])if(!out.roads[k])out.f.push(`road ${k} never a face`);
  /* the D19 act card (tsOptGifts) is the same one-tap button */
  setup(300,false);const d19=tsOptGifts({top:[{v,q:.3,b:2}],n:30,unk:0});if(!d19||d19.tsg!=="bac")out.f.push("D19 act card not the one-tap button");
  /* (4) mutant: the old opener */
  setup(300,true);const o=mendBtn();const M=Object.assign({},o,{fx:{},go:()=>{tsDil(mkP("tsgift",{L:[v.id]}),"Biếu quà làm lành")}});const T=tap(M,"mutant");out.mutant=T.second;if(!T.second.length)out.f.push("mutant opener not caught");
  log=log0;return out});
 r.errs=errs;console.log(JSON.stringify(r,null,1));const bad=r.f.length||errs.length;console.log(bad?'F-LAW2-CHAIN FAIL':'F-LAW2-CHAIN PASS');await b.close();process.exit(bad?1:0)})();
