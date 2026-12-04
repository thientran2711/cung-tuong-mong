/* RV-D-47: single-number faces + preview-as-result lines with a share that rounds by chance (her gTren gear / tren title / gHau gear) */
const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
(async()=>{const root=path.resolve(process.argv[2]);const srv=http.createServer((q,r)=>{fs.readFile(path.join(root,q.url.split('?')[0]),(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':'text/html'});r.end(d)})});
 await new Promise(ok=>srv.listen(0,'127.0.0.1',ok));const b=await chromium.launch();const ctx=await b.newContext({serviceWorkers:'block'});await ctx.route(u=>!/^http:\/\/127\.0\.0\.1/.test(String(u)),r=>r.abort());const p=await ctx.newPage();
 await p.goto(`http://127.0.0.1:${srv.address().port}/index.html`,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function',null,{timeout:0});await p.waitForTimeout(1500);
 console.log(await p.evaluate(()=>{let s=3;const R0=()=>{s=(s*16807)%2147483647;return s/2147483647};Math.random=R0;const kl=document.getElementById('kload');if(kl)kl.remove();SLOT=3;document.getElementById('title').hidden=true;window.__bot=1;start();quiet=true;
  const snap=JSON.stringify(ser());const o=[];const G={gTren:()=>{S.dh.w_hat={i:2,pick:"gTren"};S.titleWorn="dh-w_hat"},gHau:()=>{S.dh.w_hoa={i:2,pick:"gHau"};S.titleWorn="dh-w_hoa"},hien:()=>{S.dh.rp_hien={i:0}}};
  const prep=(g)=>{deser(JSON.parse(snap));quiet=true;S.dh=S.dh||{};G[g]();S.th=10};
  const many=(g,fn)=>{const seen=new Set();for(let i=0;i<50;i++){prep(g);Math.random=i===0?()=>0:i===1?()=>0.9999999:R0;try{seen.add(fn())}finally{Math.random=R0}}return [...seen].sort((a,b)=>a-b).join("|")};
  for(const g of ["gTren","hien","gHau"])for(const n of [3,7,11]){
   prep(g);const hasQ=!!queenP()&&queenP()!==S;
   const f1=relSee({k:"th"},n),f2=q72See({k:"hh"},n),f3=typeof hhSee==="function"?hhSee(n):"-";
   const rTh=many(g,()=>{const b0=+S.th;apply({th:n});return Math.round(S.th-b0)}),rHh=many(g,()=>{const b0=+S.hh;apply({hh:n});return Math.round(S.hh-b0)});
   const q72=many(g,()=>{const b0=+S.hh;const d=q72Rel({k:"hh"},n);return `${d}/${Math.round(S.hh-b0)}`});
   const rd=many(g,()=>{const b0=+S.th;const d=relDo({k:"th"},n);return `${d}/${Math.round(S.th-b0)}`});
   o.push(`${g} n=${n} queen ${hasQ}: j68 relSee(th) face ${f1} real ${rTh} | j72 q72See(hh) face ${f2} / hhSee ${f3} real ${rHh} | result lines printed/landed: q72Rel(hh) ${q72} · relDo(th) ${rd}`)}
  return o.join("\n")}));await b.close();srv.close()})();
