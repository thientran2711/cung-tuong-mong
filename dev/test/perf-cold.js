/* F-PERF-COLD — the first visit downloads index.html ONCE (host page), and nothing else changes.
   Built root, Pages-shaped server (dev/test/perf.js pagesServer: gzip, ETag + 304, max-age=600), HOST mode, real device profile, CDN live.
   Per device (default fold,ipadAir) and per browser profile:
     persistent (a fresh profile on disk = a phone / iPad browser with a disk HTTP cache) and incognito (Playwright's in-memory HTTP cache):
     1. first visit: the frame mounts, the title comes up (loading screen gone), 0 page errors, 0 HTTP errors on pictures (no missing art);
        full index.html bodies over the wire: persistent ≤ 1, incognito ≤ 2 (was 3: host + frame + worker install);
        the worker controls the page and its shell holds index.html (offline ready after the first visit).
     2. a life is played a moment and saved; offline reload: the title comes up from the worker alone and the saved slot loads (old save).
     3. the shell fill of assets.json hangs: readers are capped, the title still comes up (F-PERF-COLD-2 r4).
     4. no service worker at all (serviceWorkers 'block'): the frame still mounts straight from the network (old way), title up.
   usage: node dev/test/perf-cold.js [--devices fold,ipadAir]   exit 1 on FAIL */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),os=require('os');const D=require('./lib/device');
const A=process.argv.slice(2);const opt=(k,d)=>{const i=A.indexOf('--'+k);return i<0?d:A[i+1]};const DEVS=String(opt('devices','fold,ipadAir')).split(',');
const src=fs.readFileSync(path.join(__dirname,'perf.js'),'utf8');eval(src.slice(src.indexOf('function pagesServer'),src.indexOf('\nconst LIM')));
const PROXY=process.env.HTTPS_PROXY?{server:process.env.HTTPS_PROXY,bypass:'localhost,127.0.0.1'}:undefined;
const out=[];const ok=(n,c,d)=>{out.push(!!c);console.log((c?'PASS':'FAIL')+' | '+n+(d===undefined?'':' | '+JSON.stringify(d).slice(0,500)))};
const titleUp=()=>{const f=document.getElementById('krotf'),w=f&&f.contentWindow;if(!w||!w.document)return false;const d=w.document,t=d.getElementById('title');
 /* iOS Safari profile (ipadAir), first visit: jload asks where she will play (KLOAD.phase "ask", LIVE behaviour) — answer like a player: «here» */
 if((w.KLOAD||{}).phase==='ask'){const b=d.querySelector('#kload [data-kl="web"]');if(b)b.click()}
 return !!t&&!t.hidden&&t.getClientRects().length>0&&!d.getElementById('kload')&&!!w.__kbootDone&&
 /* the same «title up» as perf.js: the core loading screen is over (kload can appear a moment AFTER boot) */(()=>{const k=w.KLOAD||{};return !k.phase||['done','skipped','all','idle'].includes(k.phase)})()};
async function visit(ctx,srv,tag,o){o=o||{};const p=ctx.pages()[0]||await ctx.newPage();const errs=[],bad=[];let html=0;
 p.on('pageerror',e=>errs.push(e.message.slice(0,120)));
 const onRes=async r=>{try{const u=r.url();if(r.status()>=400&&!/\/hello$|ctm-rank|ctm-coop/.test(u))bad.push(r.status()+' '+u.slice(-70));
  if(!r.fromServiceWorker()&&u.startsWith(srv.url)&&/text\/html/.test(r.headers()['content-type']||'')){const z=await r.request().sizes();if(z.responseBodySize>1e6)html++}}catch(e){}};
 ctx.on('response',onRes);
 await p.goto(srv.url+'?khost=1',{waitUntil:'commit',timeout:300000}).catch(e=>errs.push('goto '+e.message.slice(0,80)));
 await p.waitForFunction(titleUp,null,{timeout:400000,polling:250}).catch(e=>errs.push('title '+e.message.slice(0,60)));
 await p.waitForTimeout(o.settle||4000);ctx.off('response',onRes);
 const sw=await p.evaluate(async()=>{const f=document.getElementById('krotf');let shell=false;try{for(const k of await caches.keys())if(k.startsWith('ctm-shell-')&&await (await caches.open(k)).match('index.html'))shell=true}catch(e){}
  return{host:!!navigator.serviceWorker&&!!navigator.serviceWorker.controller,frame:!!(f&&f.contentWindow.navigator.serviceWorker&&f.contentWindow.navigator.serviceWorker.controller),shell}}).catch(()=>({}));
 return{p,errs,bad,html,sw,title:await p.evaluate(titleUp).catch(()=>false)}}
(async()=>{const srv=await pagesServer();const b=await chromium.launch({proxy:PROXY});
 for(const dev of DEVS){
  for(const prof of ['persistent','incognito']){let ud=null,ctx;
   if(prof==='persistent'){ud=fs.mkdtempSync(path.join(os.tmpdir(),'pcold-'));ctx=await chromium.launchPersistentContext(ud,Object.assign(D.contextOptions(dev,{serviceWorkers:'allow'}),{proxy:PROXY}))}
   else ctx=await D.newDeviceContext(b,dev,{serviceWorkers:'allow'});
   const v=await visit(ctx,srv,dev+' '+prof);const lim=prof==='persistent'?1:2;
   ok(`${dev} ${prof}: first visit — title up, 0 page errors, 0 missing art`,v.title&&!v.errs.length&&!v.bad.length,{title:v.title,errs:v.errs.slice(0,3),bad:v.bad.slice(0,4)});
   ok(`${dev} ${prof}: index.html full downloads ≤ ${lim} (was 3)`,v.html<=lim&&v.html>=1,{html:v.html});
   ok(`${dev} ${prof}: worker controls host + frame, shell holds index.html`,v.sw.host&&v.sw.frame&&v.sw.shell,v.sw);
   /* old save: a life, saved to slot 1, must load after an offline reload */
   const g=D.gameFrame(v.p);const sv=await g.evaluate(()=>{try{document.getElementById('title').hidden=true;window.__nlInner=1;try{start()}finally{window.__nlInner=0}quiet=false;SLOT=1;save();return{name:S.name,origin:S.origin&&S.origin.k,turn:S.turn}}catch(e){return{err:String(e).slice(0,120)}}}).catch(e=>({err:String(e).slice(0,120)}));
   await ctx.setOffline(true);await v.p.reload({waitUntil:'commit'}).catch(()=>{});
   const offUp=await v.p.waitForFunction(titleUp,null,{timeout:120000,polling:250}).then(()=>true).catch(()=>false);
   const g2=D.gameFrame(v.p);const ld=await g2.evaluate(()=>{try{const d=loadSlot(1);return d?{origin:d.ok,name:d.S&&d.S.name,turn:d.S&&d.S.turn}:null}catch(e){return{err:String(e).slice(0,120)}}}).catch(e=>({err:String(e).slice(0,100)}));
   ok(`${dev} ${prof}: offline reload — title up from the worker, the saved slot loads`,offUp&&ld&&!ld.err&&ld.origin===sv.origin&&ld.name===sv.name&&ld.turn===sv.turn,{offUp,saved:sv,loaded:ld});
   await ctx.close();if(ud)try{fs.rmSync(ud,{recursive:true,force:true})}catch(e){}}
  /* F-PERF-COLD-2 r4: the worker's shell fill of assets.json HANGS (never answers, not an error, a dead mobile link): the readers waiting
     for it (the game's own assets.json, man(), the CDN JSON behind it) are capped (sw FILL_STALL / FILL_CAP) — the title still comes up */
  {const ctx=await D.newDeviceContext(b,dev,{serviceWorkers:'allow'});let hung=0,first=null;
   await ctx.route(/\/assets\.json(\?|$)/,r=>{if(!hung++){first=!!r.request().serviceWorker();return}/* the first request never answers */r.continue()});
   const t0=Date.now();const v=await visit(ctx,srv,dev+' hang',{settle:1000});const ms=Date.now()-t0;
   ok(`${dev} assets.json fill hangs: title up within 60 s, 0 page errors, worker controls the page`,v.title&&!v.errs.length&&ms<60000&&v.sw.host&&hung>=2,{ms,hung,firstFromWorker:first,errs:v.errs.slice(0,3),sw:v.sw});await ctx.close()}
  /* no service worker: the old way */
  const ctx=await D.newDeviceContext(b,dev,{serviceWorkers:'block'});const v=await visit(ctx,srv,dev+' nosw',{settle:1000});
  ok(`${dev} no service worker: frame mounts from the network, title up, 0 page errors`,v.title&&!v.errs.length,{errs:v.errs.slice(0,3),html:v.html});await ctx.close()}
 await b.close();srv.close();const f=out.filter(x=>!x).length;console.log(f?`FAIL ${f}`:'ALL PASS');process.exit(f?1:0)})().catch(e=>{console.error(e);process.exit(2)});
