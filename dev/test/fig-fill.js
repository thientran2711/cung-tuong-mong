/* review/kit-fig2: KIT 32.7b + KIT 48 + 56.4 — in every person dialog the people FILL the figure column (painted top under the name chips, feet on
   the column floor), name + rank chip ABOVE the head. usage: node dev/test/fig-fill.js <build url> <outdir> <tag> [WxH@dpr,...] [kinds]
   kinds: woman (one visitor), man (eunuch), two (two women), mix (woman + eunuch), shop (Nội vụ phủ shop = PEND shop), pend (EVERY PEND dialog the game opens: lib/pend-open).
   LIVE draws a person three ways: kdper column (.kpsubj.kes > .kesf img), v3 column (.k3body > .kszfig, .kszfs img, tag .kt3) or ON THE STAGE (§102 kitStage .kstage: the stage's own figure, no column);
   the first two are measured, a kitStage card is counted as «stage». Per figure: painted height (top of hair/hat → feet) / column height, / the column under the chips; chip bottom ≤ painted top; feet ≤ floor.
   VERDICT: chipAbove true for every column figure; feet within the column floor (feetGap ≥ -2 px: nothing cut at the floor); exit 1 on a fault, or COVERAGE FAIL (0 cards shown / a card held in Q). */
const {chromium}=require('./lib/boot-life').pw(require('./lib/dlgs-off').pw('off'))/* boot-life: every life starts sync (__lifeStart); dlgs-off: side-line dialogue scenes off */;const PO=require('./lib/pend-open');const fs=require('fs');const [,,URL,OUT,TAG,SIZES,KINDS]=process.argv;fs.mkdirSync(OUT,{recursive:true});
const sleep=t=>new Promise(r=>setTimeout(r,t));const COV=new PO.Cov('fig-fill');
const MEAS=`(()=>{const M=document.getElementById('modal');if(!M||M.hidden)return{shown:false};const d0=M.querySelector('.dlg');const v3=!!M.querySelector('#mb .k3body > .kszfig');
 const col=M.querySelector('#mb .kpsubj.kes')||(v3&&M.querySelector('#mb .k3body > .kszfig'));
 if(!col||!col.getClientRects().length)return{nocol:true,path:d0&&d0.classList.contains('kstage')?'stage':'none'};const C=col.getBoundingClientRect();
 const caps=[...col.querySelectorAll('.kpsn,.kt3')].filter(c=>c.getClientRects().length).map(c=>c.getBoundingClientRect());const capBottom=caps.length?Math.max(...caps.map(c=>c.bottom)):C.top;
 const figs=[...col.querySelectorAll('.kesf img.kesimg,.kszfs img')].filter(im=>im.getClientRects().length).map(im=>{const r=im.getBoundingClientRect();const fb=(window.__KITFB||{})[im.getAttribute('src')];const v=fb&&fb.v||{t:0,b:1};
  const top=r.top+v.t*r.height,bot=r.top+v.b*r.height;return{painted:+((bot-top)/C.height).toFixed(3),underChips:+((bot-top)/(C.bottom-capBottom)).toFixed(3),img:+(r.height/C.height).toFixed(3),chipAbove:capBottom<=top+2,feetGap:Math.round(C.bottom-bot)}});
 const d=d0.getBoundingClientRect();return{path:v3?'v3':'kdper',colH:Math.round(C.height),capH:Math.round(capBottom-C.top),figs,dlg:[Math.round(d.width),Math.round(d.height)],chips:[...col.querySelectorAll('.kpsn,.kt3')].map(c=>c.textContent.trim())}})()`;
const faults=[];const verdict=(sz,k,r)=>{if(!r||r.shown===false||r.nocol)return;if(!r.figs.length){faults.push(sz+' '+k+': column without a visible figure');return}
 r.figs.forEach((f,i)=>{if(!f.chipAbove)faults.push(sz+' '+k+' fig'+i+': name chip not above the head');if(f.feetGap<-2)faults.push(sz+' '+k+' fig'+i+': feet '+(-f.feetGap)+' px below the column floor (cut)')})};
(async()=>{const b=await chromium.launch();const R=[];
 for(const sz of (SIZES||"755x1000@2,1000x755@2,1180x820@2,844x390@3").split(",")){const [wh,dpr]=sz.split("@");const [W,H]=wh.split("x").map(Number);
  const res={},errs=[];
  for(const k of (KINDS||"woman,man,two,mix,shop,pend").split(",")){
  /* a fresh context per kind (one long page with many dialogs ran out of memory at @3) */
  const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:+dpr,hasTouch:true,isMobile:W<1100,serviceWorkers:'block',reducedMotion:'reduce'});
  const p=await ctx.newPage();p.setDefaultTimeout(240000);p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
  await p.goto(URL,{waitUntil:'domcontentloaded'});
  const bt=await PO.boot(p,{timeout:240000});if(!bt||!bt.ok){console.log('BOOT FAIL '+sz+' '+k+' '+JSON.stringify(bt));process.exit(1)}/* lib/pend-open: sync life, no Luân hồi card in the way */
  if(process.env.PO_MUTANT)await p.evaluate(fs.readFileSync(process.env.PO_MUTANT,'utf8'));/* PO_MUTANT=<js>: a deliberate fault (mutant check) */
  if(k==='pend'){const out=[];let pn=0;for(const id of await PO.pendIds(p)){if(+process.env.MAXPEND&&pn>=+process.env.MAXPEND)break;const r=await PO.pendOpen(p,id,{ms:6000});COV.add(r,'PEND:'+id+'@'+wh);
    if(r.st==='shown'){pn++;await sleep(300);const m=await p.evaluate(MEAS);if(m&&!m.nocol){m.id=id;out.push(m);verdict(wh,'PEND:'+id,m)}else if(m)out.push({id,path:m.path})}await PO.reset(p)}
   res[k]={cards:out.length,column:out.filter(x=>x.figs).length,stage:out.filter(x=>x.path==='stage').length,rows:out.filter(x=>x.figs)};await ctx.close();continue}
  let st='dropped';
  for(let tr=0;tr<4;tr++){const q=await p.evaluate(k=>{Q.length=0;const md=document.getElementById("modal");md.hidden=true;const R0=liveRivals(true).filter(v=>!v.queen);const R=R0.filter(v=>k61St(v)>=1).concat(R0.filter(v=>k61St(v)<1));kn();R.slice(0,2).forEach(v=>S.met[v.id]=1);const v=R[0],v2=R[1]||R[0];
    const eun={__fig:"img/fig-eunuch-ndp-tray.webp",__cap:"Tiểu Lý Tử",__role:"Thái giám Nội vụ phủ",age:28,sex:"m"};const o=[{n:"Tiếp",fx:{suc:-3},x:"thân +3",go:()=>{}},{n:"Từ chối",fx:{suc:3},x:"thân -3",go:()=>{}}];
    if(k==="woman")Q.push({t:"Có người đến",stage:[v],who:pv(v),h:`<p>${v.name} sang chơi.</p>`,opts:o});
    if(k==="man")Q.push({t:"Có người đến",stage:[eun],h:`<p>Thái giám Nội vụ phủ đến bẩm việc.</p>`,opts:o});
    if(k==="two")Q.push({t:"Có người đến",stage:[v,v2],who:pv(v),h:`<p>${v.name} cùng ${v2.name} sang thăm.</p>`,opts:o});
    if(k==="mix")Q.push({t:"Có người đến",stage:[v,eun],who:pv(v),h:`<p>${v.name} dẫn thái giám sang.</p>`,opts:o});
    if(k==="shop"){S.shop=Object.keys(IT).filter(k=>IT[k].pr>0&&IT[k].pr<200).slice(0,8);S.bac=70;const dd=mkP("shop",{});if(!dd)return 0;pushDil(dd,"shop")}/* LIVE: the shop is the PEND 'shop' card */
    Q.forEach(m=>m.must=1);showModal();return Q.length},k);
   if(!q){st='dropped';break}st=(await PO.shown(p,9000))?'shown':'held';if(st==='shown')break;await sleep(300)}/* a game timer sometimes empties Q right after: open again */
  COV.add({st},k+'@'+wh);
  if(st==='shown'){await sleep(500);for(let t=0;t<3;t++){try{await p.screenshot({path:`${OUT}/fig-${TAG}-${k}-${wh}.jpg`,type:'jpeg',quality:72,timeout:120000});break}catch(e){await sleep(2000)}}
   res[k]=await p.evaluate(MEAS);verdict(wh,k,res[k])}else res[k]={shown:false,st};
  await ctx.close()}
  R.push({sz,res,errs})}
 console.log(JSON.stringify(R));console.log(faults.length?'FAIL '+faults.length+' fault(s):\n  '+faults.join('\n  '):'FIG-FILL OK: every measured column figure has its chip above the head and its feet inside the column floor');
 await b.close();const cx=COV.exit();process.exit(faults.length||cx?1:0)})().catch(e=>{console.error(e);process.exit(1)});
