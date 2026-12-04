/* ui-tour-states shared helpers: serve the built site from disk via Playwright routes (no local server), open a page at a device size,
   start a seeded life (Con gái Tể tướng road), helpers to close modals and shoot. Read-only: no game code is changed. */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const ROOT=path.resolve(__dirname,'../../..');const HOST='http://ctm.local/';
const MIME={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.mp3':'audio/mpeg','.woff2':'font/woff2','.txt':'text/plain','.webmanifest':'application/manifest+json'};
async function openPage(b,W,H,o){o=o||{};
 const ctx=await b.newContext({viewport:{width:W,height:H},hasTouch:true,isMobile:W<1100,deviceScaleFactor:1,reducedMotion:'reduce',serviceWorkers:'block'});
 if(o.seed)await ctx.addInitScript(`(()=>{let sd=${o.seed};Math.random=()=>{sd=(sd*16807)%2147483647;return (sd-1)/2147483646}})()`);
 if(o.init)await ctx.addInitScript(o.init);
 await ctx.addInitScript(()=>{setInterval(()=>{document.querySelectorAll(".krskip").forEach(b=>b.click())},300)});
 await ctx.route(HOST+'**',r=>{let u=new URL(r.request().url()).pathname;if(u.endsWith('/'))u+='index.html';const f=path.join(ROOT,decodeURIComponent(u));
  if(u.endsWith('/assets.json'))return r.fulfill({status:404,body:''});
  if(fs.existsSync(f)&&fs.statSync(f).isFile())return r.fulfill({path:f,contentType:MIME[path.extname(f)]||'application/octet-stream'});return r.fulfill({status:404,body:''})});
 const p=await ctx.newPage();p.setDefaultTimeout(120000);p.errs=[];p.on('pageerror',e=>p.errs.push(e.message.slice(0,200)));
 await p.goto(HOST,{waitUntil:'domcontentloaded'});
 return {ctx,p};
}
/* the game may run inside the host frame #krotf; return the frame that has start() */
/* B-KIT-PK-7 (law 11, every ui-tour-states user: the tour, pdlg-pic-scan, stage-board-leak-scan, act-cols-scan): the game's start() (j52 nlBegin) DEFERS
   the new life up to ~2.5 s while the figure index loads (nlFigsReady false: FIGSIG '' and no failed read) — a seed that calls start() then reads S at once
   found S undefined on a loaded box («Cannot read properties of undefined (reading 'origin')» → pdlg-pic-scan «NO CARD REACHED» in ~½ the Fold runs).
   The frame is handed out only once the game's OWN condition holds (nlFigsReady), so start() builds the life at once, as for a player who taps «Kiếp mới»
   after the title screen has loaded. No fixed timer; not ready after 60 s = a harness error (never a silent pass). */
async function gameFrame(p){for(let i=0;i<120;i++){for(const f of p.frames()){try{if(await f.evaluate(()=>typeof start==='function'))return await figsReady(p,f)}catch(e){if(/figures not ready/.test(e.message))throw e}}await p.waitForTimeout(500)}throw new Error('no game frame')}
async function figsReady(p,f){for(let t=0;t<60000;t+=250){if(await f.evaluate(()=>typeof nlFigsReady!=='function'||!!nlFigsReady()))return f;await p.waitForTimeout(250)}throw new Error('gameFrame: figures not ready after 60 s (nlFigsReady false) — start() would defer the life')}
module.exports={chromium,openPage,gameFrame,ROOT};
