/* f-origin: the REAL start screen (the life card «Kiếp này», j52 nlCard: Tài / Sắc / Tâm cơ / Đức / Danh / Thái hậu / Bạc) for every player origin,
   on the two owner devices (Fold 755x1000 + iPad 1180x820, @2). Same seed per origin on both builds (before = LIVE, after = this branch).
   node dev/measure/forigin-shots.js <index.html> <outdir> <tag> [origins comma list] */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const G=path.resolve(process.argv[2]),OD=process.argv[3],TAG=process.argv[4]||'x',ONLY=process.argv[5]?process.argv[5].split(','):null;
const DEV=[['fold',755,1000],['ipad',1180,820]];
(async()=>{const b=await chromium.launch();fs.mkdirSync(OD,{recursive:true});const errs=[];
 for(const [dn,w,h] of DEV){const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:2});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(dn+' '+e.message.slice(0,120)));
  await p.goto('file://'+G);await p.waitForTimeout(1500);
  const ks=ONLY||await p.evaluate(()=>ORIGINS.map(o=>o.k).concat(Object.keys(ORIGIN_BR)));
  for(const k of ks){await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(2500);
   await p.evaluate(([k])=>{store.set(NL_KEY,{seed:2026113017,at:0});window.__forceOrigin=k},[k]);
   await p.evaluate(()=>{const x=document.querySelector('#slots button[data-new="1"]');if(x)x.click()});
   /* wait for the life card (rows «Xuất thân» … «Bạc») to be on screen, the boot / preload cover gone */
   for(let i=0;i<60;i++){const v=await p.evaluate(()=>{const vis=e=>e.offsetParent||getComputedStyle(e).position==='fixed';const t=[...document.querySelectorAll('body *')].find(e=>vis(e)&&e.children.length===0&&/^Xuất thân$/.test((e.textContent||'').trim()));if(t)return 1;
     /* the first-time intro (Luân hồi …): «Bỏ qua» */const bq=[...document.querySelectorAll('button')].find(e=>vis(e)&&/^Bỏ qua$/.test((e.textContent||'').trim()));if(bq){bq.click();return 0}return 0});if(v)break;await p.waitForTimeout(600)}
   await p.waitForTimeout(1500);
   const st=await p.evaluate(()=>({o:S&&S.origin&&S.origin.k,sac:S.sac,tai:S.tai,tamco:S.tamco,duc:S.duc,danh:S.danh,bac:S.bac,th:S.th}));
   await p.screenshot({path:path.join(OD,`${TAG}-${dn}-${k}.jpg`),type:'jpeg',quality:72});console.log(dn,k,JSON.stringify(st))}
  await ctx.close()}
 console.log('PAGEERR',errs.length,errs.slice(0,4));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
