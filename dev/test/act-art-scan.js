/* act-art-scan (B-ACT-ART-1, owner OD 01/12 ~22:00Z ruling 1 «Bất kỳ một cái nút hành động nào đều phải có cái hình minh họa chứ. Coi lại toàn bộ game.»).
   LAW 11 = EVERY action button of EVERY tab view: seeds the filled UI-tour life (dev/test/ui-tour-states seed.rich: Quý phi with faction, kids, men,
   pets, items, Việc nhờ) and walks every tab group + sub-tab + Tư trang filter + kit sub-tab row (ui-tour walk), plus the Hoàng hậu life, and lists
   every ACTION BUTTON in #panel: a kit act card (`button.ka`, built by kaNorm from cardH / pbtn / .rbtn / .pcb / .opt) or a priced button.
   Per button: view, label, host class (.cards/.rbtn/.pcb/...), data-* hook (builder hint), ART = REAL (own act / option picture, loaded) | EMPTY (own picture that did not load: an empty frame) | CAT (category
   tile act-cat-*) | PH (kit placeholder ph-* / brocade tile) | NONE (no art slot at all).
   usage: node dev/test/act-art-scan.js <fold|ipad> <out.json> [sections=tabs,queen]   (serves the built site from disk like ui-tour-states; CDN art)
   person-card tabs [data-kppv] opened too; a plain kit button `.kbtn` that acts (Tìm gặp …) is listed as NONE. exit 1 when any button is NONE or PH (REPORT_ONLY=1: exit 0). */
const {chromium,openPage,gameFrame}=require('./ui-tour-states/lib');const seed=require('./ui-tour-states/seed');const walk=require('./ui-tour-states/walk');const S=require('./ui-tour-states/sections');const fs=require('fs');
const [,,DEV,OUT,SECS]=process.argv;const [W,H]=DEV==='ipad'?[1180,820]:[755,1000];
const RUNS={tabs:{org:'tt',rank:5},queen:{org:'tt',rank:7,queen:1}};
/* in-page: every action button visible in the panel */
const LIST=()=>{const vis=e=>!!(e&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden');
 const isAct=b=>b.matches('button.ka')||(b.matches('button.kbtn')&&!b.matches('[data-knav],.ksubb,.pct,.kgfbtn'))||(b.closest('.rbtn,.pcb,.cards,.opts')&&!b.matches('.ksubb,.pct,[data-ktsv],.kmx,[data-km-close],.lnk,.kinfo,.tdseg>button,[data-knav],[data-tdv]'));
 const out=[];for(const b of document.querySelectorAll('#panel button,#modal button,.kmbox button')){if(b.closest('#modal,.kmbox')&&!b.closest('.rbtn,.pcb'))continue;/* dialogs: only a panel's own act rows (options = §6.2, scanned by opt-pics) */if(!vis(b)||!isAct(b))continue;if(b.closest('.ksub,.pctabs,[data-ktsub],.kpbar,.kpager'))continue;
  const nm=(b.querySelector('.kan')||b).textContent.replace(/\s+/g,' ').trim().slice(0,60);
  const im=[...b.querySelectorAll('.kaart img,.ksart img,figure img,img.kaimg')].find(i=>!i.closest('.md'));
  const slot=b.querySelector('.kaart,.ksart,figure.kartf2');const src=im?(im.currentSrc||im.src||''):'';
  let art='NONE';if(slot||im){if(/\/ph-|kit\/unknown|kit\/ph/.test(src)||(!im&&slot)||b.matches('[data-kph]'))art='PH';else if(/act-cat-/.test(src))art='CAT';else if(src)art='REAL';else art='PH'}
  /* an own picture that did not load (still loading after the wait, or broken) = an EMPTY frame on screen (RV-11 01/12: «Nhờ … trả ân» frames seen empty) */
  if(art==='REAL'&&im&&!(im.complete&&im.naturalWidth>0))art='EMPTY';
  const host=(b.parentElement&&b.parentElement.className||'').toString().split(/\s+/).filter(Boolean).slice(0,2).join('.');
  const da=Object.keys(b.dataset).filter(k=>!/^(ka|kneed|kopic|kapic|why|kph|kcat|kfp|kfn|kart)$/.test(k)).map(k=>k+'='+String(b.dataset[k]).slice(0,20)).slice(0,3).join(' ');
  /* keeper condition: no clipped Tốn / Được text and no card wider than its list (OVF) */
  const ovf=b.clientWidth>=60&&!b.closest('.kpc-src')&&(b.scrollWidth>b.clientWidth+2||[...b.querySelectorAll('.krv,.kan')].some(e=>e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflowX!=='visible')||(b.parentElement&&b.getBoundingClientRect().right>b.parentElement.getBoundingClientRect().right+2));/* a plaque board's hidden source list (.kpc-src, ~20 px wide behind the hanging plaques) is not a shown card */
  out.push({ovf,nm,host,da,cls:String(b.className).slice(0,40),art,src:src.replace(/^.*\/img\//,'img/').slice(0,60),kopic:b.dataset.kopic||''})}
 return out};
(async()=>{const b=await chromium.launch(process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY,bypass:'localhost,127.0.0.1,ctm.local'}}:{});
 const rows=[];const errs=[];
 for(const k of (SECS||'tabs,queen').split(',')){const {ctx,p}=await openPage(b,W,H,{seed:20261121});const f=await gameFrame(p);await p.waitForTimeout(2500);
  /* ACTS_JSON=<file>: the branch's act-picture manifest (dev/art/manifests/ACTS.json) stands in for the CDN copy until it is pushed at go-live */
  if(process.env.ACTS_JSON){await ctx.route('**/img/ACTS.json*',r=>r.fulfill({path:process.env.ACTS_JSON,contentType:'application/json',headers:{'access-control-allow-origin':'*'}}));
   await f.evaluate(async()=>{const j=await (await fetch(IMG_BASE+'img/ACTS.json?x='+Date.now())).json();KIT_ACTS=j})}
  await f.evaluate(`(${seed.rich})(${JSON.stringify(RUNS[k])})`);await f.waitForTimeout(800);await S.h.clean(f);
  const grab=async v=>{for(let i=0;i<6&&await f.evaluate(S.h.DISMISS);i++)await f.waitForTimeout(500);
   /* the act deck paints a few seconds after a tab switch: wait until the panel's button count holds for 3 checks (max ~9 s) */
   for(let n0=-1,q=0,i=0;q<3&&i<24;i++){const n=await f.evaluate(()=>document.querySelectorAll('#panel button.ka').length);if(n===n0&&n>0)q++;else q=0;n0=n;if(!n&&i>=12)break;await f.waitForTimeout(500)}
   /* let the act pictures of this view load (lazy images scrolled into view one by one), max ~8 s */
   await f.evaluate(async()=>{const im=[...document.querySelectorAll('#panel button img,#modal button img')].filter(i=>i.getClientRects().length);for(const i of im){if(!i.complete){i.loading='eager';i.scrollIntoView({block:'nearest'})}}const t0=Date.now();while(Date.now()-t0<8000&&im.some(i=>!i.complete))await new Promise(r=>setTimeout(r,250))});
   for(const r of await f.evaluate(LIST))rows.push(Object.assign({sec:k,view:v},r));
   /* the person card's own tabs (Thông tin / Thói quen / Giao tình: [data-kppv]) hide act rows: open each, record, back to the first */
   const pv=await f.evaluate(()=>[...document.querySelectorAll('#panel [data-kppv]')].filter(b=>b.getClientRects().length).map(b=>[b.dataset.kppv,b.textContent.trim()]));
   for(const [kv,kn] of pv.slice(1)){await f.evaluate(kv=>{const b=document.querySelector(`#panel [data-kppv="${kv}"]`);if(b)b.click()},kv);await f.waitForTimeout(900);
    for(const r of await f.evaluate(LIST))rows.push(Object.assign({sec:k,view:v+' › thẻ '+kn},r))}
   if(pv.length>1)await f.evaluate(kv=>{const b=document.querySelector(`#panel [data-kppv="${kv}"]`);if(b)b.click()},pv[0][0])};
  await walk(f,async path=>{const t=path.join(' › ');await grab(t);
   const ks=await f.evaluate(()=>{const row=document.querySelector('#panel [data-ktsub]');return row?[...row.querySelectorAll('[data-ktsv]')].map(b=>[b.dataset.ktsv,b.textContent.trim().replace(/\s+/g,' ')]):[]});
   for(const [kk,kn] of ks.slice(1)){await f.evaluate(kk=>{const b=document.querySelector(`#panel [data-ktsub] [data-ktsv="${kk}"]`);if(b)b.click()},kk);await f.waitForTimeout(450);await grab(t+' › '+kn)}
   if(ks.length>1)await f.evaluate(kk=>{const b=document.querySelector(`#panel [data-ktsub] [data-ktsv="${kk}"]`);if(b)b.click()},ks[0][0])},null,()=>f.evaluate(S.h.DISMISS));
  /* dialog panels with their own act rows: the pet-care panel (Tư trang › Thú cưng › Chăm …) */
  await f.evaluate(()=>{tab='inv';render()});await f.waitForTimeout(1500);await f.evaluate(()=>{const b=[...document.querySelectorAll('.ksubb')].find(e=>/Thú/.test(e.textContent));if(b)b.click()});await f.waitForTimeout(2500);
  if(await f.evaluate(()=>{const b=document.querySelector('#panel [data-pet="care"]');if(b){b.click();return 1}return 0})){await f.waitForTimeout(3000);for(const r of await f.evaluate(LIST))if(r)rows.push(Object.assign({sec:k,view:'Hộp Chăm thú nuôi'},r));await S.h.clean(f)}
  /* the Hành sự deck is the first view after the seed and can still sit under the life-intro cover: visit it again at the end */
  await f.evaluate(()=>{tab='act';render()});await f.waitForTimeout(1500);await grab('Hành sự');
  errs.push(...p.errs);await ctx.close()}
 await b.close();
 /* one row per (view,label) */
 const seen=new Set();const U=rows.filter(r=>{const key=r.sec+'|'+r.view+'|'+r.nm;if(seen.has(key))return false;seen.add(key);return true});
 const cnt={};for(const r of U)cnt[r.art]=(cnt[r.art]||0)+1;cnt.OVF=U.filter(r=>r.ovf).length;
 const byView={};for(const r of U)if(r.art==='NONE'||r.art==='PH'||r.art==='EMPTY'){byView[r.view]=byView[r.view]||[];byView[r.view].push(r.nm+' ['+r.art+' '+r.host+(r.da?' '+r.da:'')+']')}
 fs.writeFileSync(OUT,JSON.stringify({dev:DEV,count:cnt,total:U.length,rows:U,errs:errs.slice(0,10)},null,1));
 console.log(`act-art-scan ${DEV}: ${U.length} buttons`,JSON.stringify(cnt));
 for(const r of U)if(r.ovf)console.log(' OVF '+r.view+': '+r.nm);
 for(const v in byView)console.log(' '+v+': '+byView[v].join(' | ').slice(0,900));
 process.exit(!process.env.REPORT_ONLY&&((cnt.NONE||0)+(cnt.PH||0)+(cnt.EMPTY||0)+(cnt.OVF||0))?1:0)})();
