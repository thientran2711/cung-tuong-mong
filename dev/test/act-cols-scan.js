/* act-cols-scan.js — TWO COLUMNS for short act-button lists (owner OD 01/12 ~22:00Z ruling 2, law 10 layout by text length; MAIN 220 order job 3).
   Every list of act buttons (a container with >= 2 visible direct-child button.ka act cards: Tư trang › Việc .kpanec .rbtn, person card acts .pc>.pcr .pcb/.rbtn,
   stage pop-up .pcpop, Hành sự .cards, Tài nghệ .kskacts, Mệnh truyện panes …) on a FILLED life (ui-tour-states seed), Fold 755x1000 + iPad 1180x820 (law 12).
   Per list: columns used, card width, the widest act title (its natural one-line width) vs the title room of a HALF cell.
   short  = every title fits one line in a half cell  → law 10 wants 2 columns;  long = some title does not → 1 column (long rows).
   FAIL C1  short list laid out in 1 column            FAIL C2  long list squeezed into 2 columns (a title wraps)
   FAIL C3  ONE SET = ONE SIZE broken (widths or heights differ > 2 px inside the list, KIT §6.2n)
   FAIL C5  an act card (any, lists of one too) has text running out of the card     (info) long units = .kef1 stat units whose label is > 3 words
   FAIL C4  the pick flip-flops on a resize (keeper: RO loop guard)      FAIL W  console warning of a refused kitPick board / kitActCols error
   Dialog option lists (#modal .opts > button.kopt) are kitOptTier's (KIT §6.2h, already law 10) and are listed as «opt» only, never counted.
   usage: node dev/test/act-cols-scan.js <outdir> [fold|ipad]   (serves the built site at the repo root from disk; writes <outdir>/act-cols-<dev>.json + .md)
   env: SHOTS=1 one jpg per scene with a list (outside git). Exit 1 on any FAIL. */
const {chromium,openPage,gameFrame}=require('./ui-tour-states/lib');const seed=require('./ui-tour-states/seed');const walk=require('./ui-tour-states/walk');const SEC=require('./ui-tour-states/sections');
const fs=require('fs');const OUT=process.argv[2]||'.';const DEVS=process.argv[3]?[process.argv[3]]:['fold','ipad'];fs.mkdirSync(OUT,{recursive:true});
const MEASURE=function(scene){const vis=e=>!!(e&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'&&e.getBoundingClientRect().width>2);
 const tw=e=>{if(!e)return 0;const c=e.cloneNode(true);c.style.cssText='position:absolute;visibility:hidden;white-space:nowrap;width:auto;max-width:none;display:inline-block';e.parentElement.appendChild(c);const w=c.getBoundingClientRect().width;c.remove();return Math.ceil(w)};
 const lines=e=>{try{const r=document.createRange();r.selectNodeContents(e);const ys=new Set();for(const q of r.getClientRects())if(q.width>1&&q.height>1)ys.add(Math.round(q.top/4));return ys.size}catch(x){return 1}};
 const seen=new Set(),out=[];
 document.querySelectorAll('button.ka').forEach(b=>{const g=b.parentElement;if(!g||seen.has(g))return;seen.add(g);
  const bs=[...g.children].filter(x=>x.matches&&x.matches('button.ka')&&vis(x));if(bs.length<2)return;
  if(g.closest('.khand'))return;/* a hand of cards (KIT §101) lays itself out */
  const opt=bs.some(x=>x.classList.contains('kopt'))&&!!g.closest('#modal,.kmbox');
  const R=bs.map(x=>x.getBoundingClientRect());const L=[...new Set(R.map(r=>Math.round(r.left/6)))];const cols=L.length;
  const gw=g.clientWidth,gap=parseFloat(getComputedStyle(g).columnGap)||8;
  const pic=Math.max(0,...bs.map(x=>{const a=x.querySelector(':scope > .kaart');return a&&vis(a)?a.getBoundingClientRect().width:0}));
  const odd=Math.max(0,...bs.map(x=>{const o=x.querySelector('.kat .kodds,.kat .kodw,.kat .kod');return o&&vis(o)?o.getBoundingClientRect().width:0}));
  const half=(gw-gap)/2,room=Math.floor(half-pic-(pic?10:0)-28-odd);/* card padding + edge ≈ 28 px; the odds ladder sits on the title row */
  const T=bs.map(x=>{const k=x.querySelector('.kat .kan')||x.querySelector('.kan');return {t:(k?k.textContent:x.textContent).replace(/\s+/g,' ').trim().slice(0,40),w:tw(k),l:k?lines(k):1}});
  const maxw=Math.max(...T.map(t=>t.w));const short=maxw<=room;
  const W=R.map(r=>Math.round(r.width)),H=R.map(r=>Math.round(r.height));const eq=Math.max(...W)-Math.min(...W)<=2&&Math.max(...H)-Math.min(...H)<=2;
  const cls=(g.className&&String(g.className)||g.tagName).trim().split(/\s+/).slice(0,3).join('.');
  const where=g.closest('#modal')?'modal':g.closest('.pcpop,#popw')?'pop':g.closest('.kpanec')?'kpanec':g.closest('.pc')?'pc':g.closest('#panel')?'panel':'other';
  const f=[];if(!opt){if(short&&cols<2&&gw>=360)f.push('C1');if(!short&&cols>=2)f.push('C2');if(!eq)f.push('C3')}
  out.push({scene,where,cls,opt,n:bs.length,cols,gw,cardW:Math.max(...W),pic:Math.round(pic),room,maxw,short,kac:g.dataset.kac||'',eq,titles:T.map(t=>t.t+(t.l>1?'(×'+t.l+')':'')).join(' | '),fail:f.join(',')})});
  /* C5 (Foreman B ROOT 5 02/12 ~00:48Z, LIVE fault Nợ ân «Nhờ <người> trả ân» on iPad): EVERY act card on screen (lists of one too), no text runs out of the card */
 document.querySelectorAll('#panel button.ka, #popw button.ka, .pcpop button.ka').forEach(b=>{if(!vis(b)||b.closest('.kpc-src,.khand'))return;const R=b.getBoundingClientRect();
  const o=[...b.querySelectorAll('*')].filter(e=>vis(e)&&e.getBoundingClientRect().width>0&&e.getBoundingClientRect().right>R.right+1&&!e.closest('.kaart'));
  if(o.length){const k=b.querySelector('.kan');out.push({scene,where:'card',cls:'button.ka',opt:false,n:1,cols:0,gw:Math.round(R.width),cardW:Math.round(R.width),pic:0,room:0,maxw:0,short:true,kac:'',eq:true,titles:(k?k.textContent:'').replace(/\s+/g,' ').trim().slice(0,40)+' ⟶ '+o.slice(0,2).map(e=>e.textContent.replace(/\s+/g,' ').trim().slice(0,30)).join(' | '),fail:'C5'})}});
 /* U: stat units (.kef1, nowrap) whose label is longer than 3 words (a sentence held unbreakable) — info, the K-EF-UNIT label rule */
 document.querySelectorAll('.kef1').forEach(e=>{if(!vis(e))return;const t=e.textContent.replace(/\s+/g,' ').trim();const m=/^([\p{L}][\p{L}\s]*?)\s*(?:[+\-−]|\d|$)/u.exec(t);if(m&&m[1].trim().split(/\s+/).length>3)out.push({scene,where:'unit',cls:'.kef1',opt:true,n:0,cols:0,gw:0,cardW:0,pic:0,room:0,maxw:0,short:true,kac:'',eq:true,titles:t.slice(0,50),fail:''})});
 return out};
(async()=>{const b=await chromium.launch(process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY,bypass:'localhost,127.0.0.1,ctm.local'}}:{});let nf=0;
 for(const DEV of DEVS){const [W,H]=DEV==='fold'?[755,1000]:[1180,820];const {ctx,p}=await openPage(b,W,H,{seed:20261121});let warn=0;p.on('console',m=>{if(/kitPick: no board|kitActCols/.test(m.text()))warn++});const f=await gameFrame(p);await p.waitForTimeout(2500);
  await f.evaluate(`(${seed.rich})(${JSON.stringify({org:'tt',rank:5})})`);await f.waitForTimeout(1500);
  const quiet=async()=>{for(let i=0;i<10;i++){await f.waitForTimeout(400);const n=await f.evaluate(SEC.h.DISMISS);const m=await f.evaluate(()=>{const L=[...document.querySelectorAll('button')].filter(b=>b.getClientRects().length&&!b.closest('#panel')&&/^(Nhận|Đóng|Tiếp|Đã hiểu|Lui|Xong)/.test(b.textContent.trim()));L.forEach(b=>b.click());return L.length});if(!n&&!m&&i>2)break}};
  await SEC.h.clean(f);await quiet();const ROWS=[];let k=0;
  const take=async name=>{await f.waitForTimeout(700);const r=await f.evaluate(`(${MEASURE})(${JSON.stringify(name)})`);ROWS.push(...r);if(process.env.SHOTS&&r.length)await p.screenshot({path:`${OUT}/${DEV}-${String(++k).padStart(2,'0')}.jpg`,type:'jpeg',quality:60})};
  await walk(f,async path=>{const t=path.join(' › ');await quiet();await take(t);
   const ks=await f.evaluate(()=>{const row=document.querySelector('#panel [data-ktsub]');return row?[...row.querySelectorAll('[data-ktsv]')].map(b=>[b.dataset.ktsv,b.textContent.trim().replace(/\s+/g,' ')]):[]});
   for(const [kk,kn] of ks.slice(1)){await f.evaluate(kk=>{const b=document.querySelector(`#panel [data-ktsub] [data-ktsv="${kk}"]`);if(b)b.click()},kk);await take(t+' › '+kn)}
   if(ks.length>1)await f.evaluate(kk=>{const b=document.querySelector(`#panel [data-ktsub] [data-ktsv="${kk}"]`);if(b)b.click()},ks[0][0])},null,()=>f.evaluate(SEC.h.DISMISS));
  /* the stage person pop-up (tap a figure): its act list */
  for(const i of [0,1]){await f.evaluate(i=>{tab='act';render();try{popIdx=i;renderStage()}catch(e){}},i);await take('Sân khấu › thẻ người '+(i+1));await f.evaluate(()=>{try{popIdx=-1;renderStage()}catch(e){}})}
  /* keeper condition (2): RO loop guard — resize 1180→1100→1180 (iPad) / 755→700→755 (Fold) on Tư trang › Việc: every list re-picks at most once per resize, ends as it began (no 1↔2 flip-flop) */
  await SEC.h.clean(f);await quiet();await f.evaluate(()=>{tab='inv';KINV_SUB='viec';render()});await f.waitForTimeout(1200);
  const k0=await f.evaluate(()=>{window.__kacFlips=0;const mo=new MutationObserver(r=>{window.__kacFlips+=r.length});document.querySelectorAll('[data-kac]').forEach(g=>mo.observe(g,{attributes:true,attributeFilter:['data-kac']}));return [...document.querySelectorAll('[data-kac]')].map(g=>g.dataset.kac).join('')});
  await p.setViewportSize({width:W-(DEV==='fold'?55:80),height:H});await f.waitForTimeout(1500);await p.setViewportSize({width:W,height:H});await f.waitForTimeout(1500);
  const k1=await f.evaluate(()=>[...document.querySelectorAll('[data-kac]')].map(g=>g.dataset.kac).join(''));const flips=await f.evaluate(()=>window.__kacFlips);
  const rz={scene:'Tư trang › Việc — resize',where:'resize',cls:`start ${k0} end ${k1} attr changes ${flips}`,opt:false,n:0,cols:0,gw:0,cardW:0,pic:0,room:0,maxw:0,short:true,kac:'',eq:true,titles:'',fail:(k0!==k1||flips>4*Math.max(1,k0.length))?'C4':''};ROWS.push(rz);
  ROWS.push({scene:'console',where:'warn',cls:`kitPick refused / kitActCols errors ${warn}`,opt:false,n:0,cols:0,gw:0,cardW:0,pic:0,room:0,maxw:0,short:true,kac:'',eq:true,titles:'',fail:warn?'W':''});
  fs.writeFileSync(`${OUT}/act-cols-${DEV}.json`,JSON.stringify(ROWS,null,1));
  const md=['| scene | where | list | n | cols | list w | title max / half-cell room | short | kac | equal | fail |','|---|---|---|---|---|---|---|---|---|---|---|'].concat(ROWS.map(r=>`| ${r.scene} | ${r.where}${r.opt?' (opt)':''} | ${r.cls} | ${r.n} | ${r.cols} | ${r.gw} | ${r.maxw} / ${r.room} | ${r.short?'short':'long'} | ${r.kac} | ${r.eq?'=':'≠'} | ${r.fail||'ok'} |`));
  fs.writeFileSync(`${OUT}/act-cols-${DEV}.md`,md.join('\n')+'\n');const F=ROWS.filter(r=>r.fail);nf+=F.length;
  console.log(`${DEV}: lists ${ROWS.length} (opt ${ROWS.filter(r=>r.opt).length}) · FAIL ${F.length} (C1 ${F.filter(r=>/C1/.test(r.fail)).length} · C2 ${F.filter(r=>/C2/.test(r.fail)).length} · C3 ${F.filter(r=>/C3/.test(r.fail)).length} · C4 ${F.filter(r=>/C4/.test(r.fail)).length} · C5 ${F.filter(r=>/C5/.test(r.fail)).length} · long units ${ROWS.filter(r=>r.where==='unit').length} · W ${F.filter(r=>r.fail==='W').length}) · resize ${rz.cls} · warn ${warn} · errs ${JSON.stringify(p.errs.slice(0,2))}`);await ctx.close()}
 console.log(nf?`ACT-COLS-SCAN FAIL ${nf}`:'ACT-COLS-SCAN PASS');await b.close();process.exit(nf?1:0)})();
