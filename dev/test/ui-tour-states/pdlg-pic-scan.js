/* pdlg-pic-scan (KIT 32.2d K-PDLG-PIC, law 10 + law 11; B-KIT-PK-4 JOB 3): walks the tour's own stops (default `tut` = every «Lời dặn tân thủ» coach card);
   shot() MEASURES the kit person dialog (.kpdlg) instead of shooting: is its scene picture (.kdlgart.kdpban) on screen while the text (.kpdt) is cut / scrolls?
   usage: node dev/test/ui-tour-states/pdlg-pic-scan.js <fold|ipad> [section,...]   exit 1 on any such card, or when no card was reached (harness miss = FAIL, never PASS). */
const {chromium,openPage,gameFrame}=require('./lib');const seed=require('./seed');const walk=require('./walk');
const DEV=process.argv[2],only=(process.argv[3]||'tut').split(','),[W,H]=DEV==='fold'?[755,1000]:[1180,820];
(async()=>{const b=await chromium.launch();const S=require('./sections');let bad=0,n=0;
 for(const sec of S.list){if(!only.includes(sec.k))continue;const {ctx,p}=await openPage(b,W,H,{seed:sec.seed||20261121,init:sec.init});const f=await gameFrame(p);await p.waitForTimeout(2500);
  const shot=async(group,title)=>{await p.waitForTimeout(700);const r=await f.evaluate(()=>{const c=document.querySelector('#ktut .ktut-card')||document.querySelector('#modal:not([hidden]) .dlg');if(!c)return null;
    const ban=c.querySelector('.kdlgart,.kdpban');const bh=ban&&ban.getClientRects().length?Math.round(ban.getBoundingClientRect().height):0;
    const sc=[...c.querySelectorAll('*')].filter(e=>e.clientHeight>0&&e.scrollHeight>e.clientHeight+2&&/auto|scroll|hidden/.test(getComputedStyle(e).overflowY)&&!e.closest('.kdlgart,.kpsubj,figure')&&e.innerText&&e.innerText.trim().length>20).map(e=>String(e.className).split(' ')[0]+':'+e.scrollHeight+'/'+e.clientHeight);
    return{bh,sc,kind:(c.querySelector('.kpdlg')||c).className.split(' ').slice(0,3).join('.')}});
   n++;if(r){const law10=r.bh>0&&r.sc.length>0;if(law10)bad++;console.log((law10?'LAW10 ':'ok    ')+DEV+' '+title.slice(0,34).replace(/\s+/g,' ')+' | ban '+r.bh+' | '+(r.sc.join(' ')||'-')+' | '+r.kind)}};
  try{await sec.run({p,f,shot,walk,seed,W,H,DEV})}catch(e){console.error(sec.k,e.message)}await ctx.close()}
 console.log(`PDLG-PIC-SCAN ${DEV}: ${bad} of ${n} cards show the picture while the text is cut / scrolls`+(n?'':' · NO CARD REACHED')+` · coach waits cleared by player taps ${S.tutN.taps}, by hand ${S.tutN.hand}`);await b.close();process.exit(bad||!n?1:0)})();
