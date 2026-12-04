const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
(async()=>{const root=path.resolve(process.argv[2]);const srv=http.createServer((q,r)=>{fs.readFile(path.join(root,q.url.split('?')[0]),(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':'text/html'});r.end(d)})});
 await new Promise(ok=>srv.listen(0,'127.0.0.1',ok));const b=await chromium.launch();
 for(const [w,h] of [[755,1000],[1180,820]]){const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,serviceWorkers:'block'});await ctx.route(u=>!/^http:\/\/127\.0\.0\.1/.test(String(u)),r=>r.abort());const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,150)));
 await p.goto(`http://127.0.0.1:${srv.address().port}/index.html`,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function',null,{timeout:0});await p.waitForTimeout(1500);
 const r=await p.evaluate(async()=>{const kl=document.getElementById('kload');if(kl)kl.remove();SLOT=3;document.getElementById('title').hidden=true;start();let n=0;
  for(let i=0;i<12&&!S.dead;i++){try{render()}catch(e){}await new Promise(r=>setTimeout(r,50));
   /* render every queued card (faces in the DOM), then answer it */let k=0;while(Q.length&&k++<20){try{render()}catch(e){};n++;const q=Q.shift();const O=(q.opts||[]).filter(x=>x&&typeof x.go==="function"&&!x.dis);if(O.length)try{O[(i+k)%O.length].go()}catch(e){}}
   try{rivalsBuoi()}catch(e){}try{endTurn()}catch(e){}}
  render();return {wk:wk(),cards:n}});
 await p.waitForTimeout(1000);console.log(`${w}x${h}: week ${r.wk}, cards rendered ${r.cards}, page errors ${errs.length}`,errs.slice(0,3));await ctx.close()}
 await b.close();srv.close()})();
