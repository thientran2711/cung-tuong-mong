/* shared: start an in-process static server on the worktree root + a fresh game page */
const http=require('http'),fs=require('fs'),path=require('path');
exports.open=async(root,{seed=4242,vw=755,vh=1000,noStart=0}={})=>{const {chromium}=require('playwright');
 const srv=http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':f.endsWith('.html')?'text/html':f.endsWith('.js')?'text/javascript':f.endsWith('.json')?'application/json':'application/octet-stream'});r.end(d)})});
 await new Promise(ok=>srv.listen(0,'127.0.0.1',ok));const port=srv.address().port;
 const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:vw,height:vh},serviceWorkers:'block'});
 await ctx.route(u=>!/^http:\/\/127\.0\.0\.1/.test(String(u)),r=>r.abort());await ctx.route(/\.(webp|png|jpe?g|mp3|ogg|m4a|mp4|webm)(\?|$)/i,r=>r.abort());
 await ctx.addInitScript(sd=>{let s=sd*7919+12345;Math.random=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}},seed);
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.goto(`http://127.0.0.1:${port}/index.html`,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof deser==='function',null,{timeout:0});await p.waitForTimeout(1500);
 if(noStart)return {p,errs,close:async()=>{await b.close();srv.close()}};/* the caller starts the life itself (face-pace-ab: no earlier life moving the id counters) */
 await p.evaluate(()=>{const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;start()});
 await p.waitForFunction(()=>typeof S!=='undefined'&&S&&S.name&&S.origin,null,{timeout:120000});await p.evaluate(()=>{Q.length=0});
 return {p,errs,close:async()=>{await b.close();srv.close()}}};
