/* pdlg-btn-scan (KIT 32.2f K-PDLG-BTNROOM, B-RV-15 ticket «Chơi thế nào · trang 3/4» Fold; law 10 + law 11): walks the tour's own stops (default `tut` = every
   «Lời dặn tân thủ» coach card) and MEASURES every kit person dialog .kpdlg (coach + tips, with or without the person): the text box (.kpdr>.kpdt, the part
   the player reads) must end ABOVE the button row (.kpopts) where the two share columns — no line of text drawn under / behind a button.
   cover = px of the text box's visible height under the top of the button row (0 = clear); clip = the text box's last visible line lies under the row.
   usage: node dev/test/ui-tour-states/pdlg-btn-scan.js <fold|ipad> [section,...]   exit 1 on any covered card, or no card reached (harness miss = FAIL). */
const {chromium,openPage,gameFrame}=require('./lib');const DEV=process.argv[2],only=(process.argv[3]||'tut').split(','),[W,H]=DEV==='fold'?[755,1000]:[1180,820];
(async()=>{const b=await chromium.launch();const S=require('./sections');let bad=0,n=0;
 for(const sec of S.list){if(!only.includes(sec.k))continue;const {ctx,p}=await openPage(b,W,H,{seed:sec.seed||20261121,init:sec.init});const f=await gameFrame(p);await p.waitForTimeout(2500);
  const shot=async(group,title)=>{await p.waitForTimeout(900);const L=await f.evaluate(()=>[...document.querySelectorAll('.kpdlg')].filter(d=>d.getClientRects().length).map(d=>{
    const t=d.querySelector('.kpdr>.kpdt'),o=d.querySelector(':scope>.kpopts');if(!t||!o)return null;const tr=t.getBoundingClientRect(),or=o.getBoundingClientRect(),dr=d.getBoundingClientRect();
    const xo=Math.min(tr.right,or.right)-Math.max(tr.left,or.left);const cover=xo>4?Math.max(0,Math.round(tr.bottom-or.top)):0;
    return{kind:d.dataset.kpd,frame:Math.round(dr.width)+'x'+Math.round(dr.height),text:Math.round(tr.top-dr.top)+'-'+Math.round(tr.bottom-dr.top),row:Math.round(or.top-dr.top)+'-'+Math.round(or.bottom-dr.top),rowW:Math.round(or.width),
     kpbh:d.style.getPropertyValue('--kpbh'),scroll:t.scrollHeight>t.clientHeight+2,cover,pic:d.classList.contains('kpdnopic')?'out':d.classList.contains('kpdpicmin')?'min':'full'}}).filter(Boolean));
   for(const r of L){n++;const ok=r.cover===0;if(!ok)bad++;console.log((ok?'ok    ':'COVER ')+DEV+' '+title.slice(0,30).replace(/\s+/g,' ').padEnd(30)+' | '+r.kind+' '+r.frame+' | text '+r.text+' | row '+r.row+' w'+r.rowW+' | kpbh '+r.kpbh+' | cover '+r.cover+(r.scroll?' scroll':'')+' | pic '+r.pic)}};
  try{await sec.run({p,f,shot,walk:require('./walk'),seed:require('./seed'),W,H,DEV})}catch(e){console.error(sec.k,e.message)}await ctx.close()}
 console.log(`PDLG-BTN-SCAN ${DEV}: ${bad} of ${n} kit person dialogs draw text under the button row`+(n?'':' · NO CARD REACHED'));await b.close();process.exit(bad||!n?1:0)})();
