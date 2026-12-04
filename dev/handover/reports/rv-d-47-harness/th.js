/* RV-D-47: j78:168 «Thái hậu quý ngươi» face (spSeeSay rel) vs real apply({th}) ; her gTren gear / tren title */
const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
(async()=>{const root=path.resolve(process.argv[2]);const srv=http.createServer((q,r)=>{fs.readFile(path.join(root,q.url.split('?')[0]),(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':'text/html'});r.end(d)})});
 await new Promise(ok=>srv.listen(0,'127.0.0.1',ok));const b=await chromium.launch();const ctx=await b.newContext({serviceWorkers:'block'});await ctx.route(u=>!/^http:\/\/127\.0\.0\.1/.test(String(u)),r=>r.abort());const p=await ctx.newPage();
 await p.goto(`http://127.0.0.1:${srv.address().port}/index.html`,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function',null,{timeout:0});await p.waitForTimeout(1500);
 console.log(await p.evaluate(()=>{let s=3;const R0=()=>{s=(s*16807)%2147483647;return s/2147483647};Math.random=R0;const kl=document.getElementById('kload');if(kl)kl.remove();SLOT=3;document.getElementById('title').hidden=true;window.__bot=1;start();quiet=true;
  const snap=JSON.stringify(ser());const o=[];const n=BAL.eff.j78.trinhth,n2=BAL.eff.j78.trinhth_2;o.push(`trinhth ${n} trinhth_2 ${n2}`);
  for(const [nm,set] of [["none",()=>{}],["gTren gear",()=>{S.dh.w_hat={i:2,pick:"gTren"};S.titleWorn="dh-w_hat"}],["hien title",()=>{S.dh.rp_hien={i:0}}],["maubang title",()=>{S.dh.rp_maubang={i:0}}]])for(const th of [10,50]){
   deser(JSON.parse(snap));quiet=true;S.dh=S.dh||{};set();S.th=th;const face=spSeeSay(balSg,"rel",n),faceTh=spSeeSay(balSg,"th",n),fm=fmt({th:n}).replace(/<[^>]+>/g,"");
   const seen=new Set();for(let i=0;i<60;i++){deser(JSON.parse(snap));quiet=true;S.dh=S.dh||{};set();S.th=th;const r=i===0?()=>0:i===1?()=>0.9999999:R0;Math.random=r;const b0=+S.th;try{apply({th:n})}finally{Math.random=R0}seen.add(Math.round(S.th-b0))}
   o.push(`${nm} th=${th}: j78 face «Thái hậu quý ngươi ${face}» | th-face ${faceTh} | fmt «${fm}» | real ${[...seen].sort((a,b)=>a-b).join("|")}`)}
  return o.join("\n")}));await b.close();srv.close()})();
