const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
(async()=>{const root=path.resolve(process.argv[2]);const srv=http.createServer((q,r)=>{fs.readFile(path.join(root,q.url.split('?')[0]),(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':'text/html'});r.end(d)})});
 await new Promise(ok=>srv.listen(0,'127.0.0.1',ok));const b=await chromium.launch();const ctx=await b.newContext({serviceWorkers:'block'});await ctx.route(u=>!/^http:\/\/127\.0\.0\.1/.test(String(u)),r=>r.abort());const p=await ctx.newPage();
 await p.goto(`http://127.0.0.1:${srv.address().port}/index.html`,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function',null,{timeout:0});await p.waitForTimeout(1500);
 console.log(await p.evaluate(()=>{let s=5;Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647};const kl=document.getElementById('kload');if(kl)kl.remove();SLOT=3;document.getElementById('title').hidden=true;window.__bot=1;start();quiet=true;
  const flat=(o,p="",m={})=>{if(o&&typeof o==="object"){for(const k in o)flat(o[k],p+"."+k,m)}else m[p]=o;return m};
  const d=(a,c)=>{const A=flat(JSON.parse(a)),C=flat(JSON.parse(c));const out=[];for(const k of new Set([...Object.keys(A),...Object.keys(C)]))if(A[k]!==C[k])out.push(k+": "+A[k]+" → "+C[k]);return out.slice(0,12)};
  const h0=JSON.stringify(ser()),h1=JSON.stringify(ser());const r={serStable:d(h0,h1)};
  const L=[["Danh","danh"],["Đức","duc"],["Sủng","sung"],["Sắc","sac"],["Tài","tai"]];
  for(const [l,k] of L){const a=JSON.stringify(ser());spPiece(l,k,5);spPiece(l,k,-5);r[k]=d(a,JSON.stringify(ser()))}
  {const a=JSON.stringify(ser());spSee("danh",5);r.spSeeOnly=d(a,JSON.stringify(ser()))}
  {const a=JSON.stringify(ser());sgStat(5);r.sgStatOnly=d(a,JSON.stringify(ser()))}
  {const a=JSON.stringify(ser());rgSay(0,4);aaSay("x",{a:0,b:4});r.rg=d(a,JSON.stringify(ser()))}
  return JSON.stringify(r,null,1)}));await b.close();srv.close()})();
