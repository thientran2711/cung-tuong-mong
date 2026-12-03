/* pdlg-band-scan (KIT 32.2e K-COACH-BAND, MAIN-AUDIT-1 (C), law 10 + law 11; B-KIT-PK-8): walks the tour's own stops (default `tut` = every «Lời dặn tân thủ» coach card)
   and MEASURES every kit person dialog with a figure (.kpdlg .kpsubj.kes = kitCoach + kitTip, the whole kitPersonDlgFit family):
   band = empty px between the name tag bottom and the painted top of the figure (crown / hair); the tag must sit just above it (band <= BAND_MAX);
   feet = px between the painted feet and the figure area's bottom line (.kpdb) — the feet line stays (<= KIT_SIZE.edge 12 + 2);
   body = painted head-top .. feet (the ONE body, unchanged); frame = dialog w x h (no size change).
   usage: node dev/test/ui-tour-states/pdlg-band-scan.js <fold|ipad> [section,...]   exit 1 on any card over the line, or no card reached (harness miss = FAIL). */
const {chromium,openPage,gameFrame}=require('./lib');const DEV=process.argv[2],only=(process.argv[3]||'tut').split(','),[W,H]=DEV==='fold'?[755,1000]:[1180,820];
const BAND_MAX=+(process.env.BAND_MAX||24);
(async()=>{const b=await chromium.launch();const S=require('./sections');let bad=0,n=0;const seen=new Set();
 for(const sec of S.list){if(!only.includes(sec.k))continue;const {ctx,p}=await openPage(b,W,H,{seed:sec.seed||20261121,init:sec.init});const f=await gameFrame(p);await p.waitForTimeout(2500);
  const shot=async(group,title)=>{await p.waitForTimeout(900);const L=await f.evaluate(()=>[...document.querySelectorAll('.kpdlg')].filter(d=>d.getClientRects().length&&d.querySelector('.kpsubj.kes')).map(d=>{
    const col=d.querySelector('.kpsubj.kes'),tg=col.querySelector('.kpsn'),im=col.querySelector('.kesimg'),db=d.querySelector('.kpdb'),ph=d.querySelector(':scope>.kph');
    const fb=im&&window.__KITFB&&window.__KITFB[im.getAttribute('src')],bb=fb&&fb.v;if(!im||!bb)return{wait:1};
    const ir=im.getBoundingClientRect(),dr=d.getBoundingClientRect(),tr=tg?tg.getBoundingClientRect():null,hd=typeof kitFigTop==='function'?kitFigTop(bb):bb.t;
    const top=ir.top+bb.t*ir.height,head=ir.top+hd*ir.height,feet=ir.top+bb.b*ir.height;
    return{frame:Math.round(dr.width)+'x'+Math.round(dr.height),hdr:Math.round((ph?ph.getBoundingClientRect().bottom:dr.top)-dr.top),tagT:tr?Math.round(tr.top-dr.top):-1,tagB:tr?Math.round(tr.bottom-dr.top):-1,
     paint:Math.round(top-dr.top),band:tr?Math.round(top-tr.bottom):-1,body:Math.round(feet-head),feet:Math.round(db.getBoundingClientRect().bottom-feet),over:tr?Math.round(tr.bottom-top):0}}));
   for(const r of L){n++;if(r.wait){console.log('wait  '+DEV+' '+title.slice(0,30));continue}const ok=r.band>=0&&r.band<=BAND_MAX&&r.feet<=14&&r.feet>=0;if(!ok)bad++;
    const k=title.slice(0,30).replace(/\s+/g,' ');console.log((ok?'ok    ':'BAND  ')+DEV+' '+k.padEnd(30)+' | frame '+r.frame+' | hdr '+r.hdr+' | tag '+r.tagT+'-'+r.tagB+' | paint top '+r.paint+' | band '+r.band+' | body '+r.body+' | feet '+r.feet)}};
  try{await sec.run({p,f,shot,walk:require('./walk'),seed:require('./seed'),W,H,DEV})}catch(e){console.error(sec.k,e.message)}await ctx.close()}
 console.log(`PDLG-BAND-SCAN ${DEV}: ${bad} of ${n} person cards with the name tag off the crown (band > ${BAND_MAX}) or the feet off the line`+(n?'':' · NO CARD REACHED'));await b.close();process.exit(bad||!n?1:0)})();
