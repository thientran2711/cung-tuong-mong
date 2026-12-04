const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
(async()=>{const root=path.resolve(process.argv[2]);const srv=http.createServer((q,r)=>{fs.readFile(path.join(root,q.url.split('?')[0]),(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':'text/html'});r.end(d)})});
 await new Promise(ok=>srv.listen(0,'127.0.0.1',ok));const b=await chromium.launch();const p=await (await b.newContext({serviceWorkers:'block'})).newPage();
 await p.goto(`http://127.0.0.1:${srv.address().port}/index.html`,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function',null,{timeout:0});await p.waitForTimeout(1500);
 console.log(await p.evaluate(()=>{let s=11;const R0=()=>{s=(s*16807)%2147483647;return s/2147483647};Math.random=R0;const kl=document.getElementById('kload');if(kl)kl.remove();SLOT=3;document.getElementById('title').hidden=true;window.__bot=1;start();quiet=true;
  const ans=()=>{let k=0;while(Q.length&&k++<40){const q=Q.shift();const O=(q.opts||q.o||[]).filter(x=>x&&typeof x.go==="function"&&!x.dis);if(O.length)try{O[0].go()}catch(e){}}Q.length=0;if(S.mg)S.mg=null};
  for(let i=0;i<17&&!S.dead;i++){try{rivalsBuoi()}catch(e){}ans();try{endTurn()}catch(e){}ans()}
  const q=queenP();const o=[`queen ${q&&q.name} alive ${q&&q.alive} out ${q&&q.out} hhLive ${hhLive(S)} S.hh ${S.hh} rank ${S.rank} cmMul ${typeof cmMul==="function"?cmMul("hh",3):"-"}`];
  const snap=JSON.stringify(ser());const SET={none:()=>{},gHau:()=>{S.dh.w_hoa={i:2,pick:"gHau"};S.titleWorn="dh-w_hoa"},cankiem:()=>{S.dh.rp_cankiem={i:0}},hien:()=>{S.dh.rp_hien={i:0}},"gHau+cankiem":()=>{S.dh.w_hoa={i:2,pick:"gHau"};S.titleWorn="dh-w_hoa";S.dh.rp_cankiem={i:0}}};
  for(const [nm,f] of Object.entries(SET))for(const n of [3,6,11]){const prep=()=>{deser(JSON.parse(snap));quiet=true;S.dh=S.dh||{};f()};prep();const fa=fmt({hh:n}).replace(/<[^>]+>/g,""),fq=q72Tok({k:"hh"},n).replace(/<[^>]+>/g,"");const seen=new Set();
   for(let i=0;i<30;i++){prep();Math.random=i===0?()=>0:i===1?()=>0.9999999:R0;const b0=S.hh;try{apply({hh:n})}finally{Math.random=R0}seen.add(Math.round(S.hh-b0))}
   o.push(`${nm} n ${n}: fmt «${fa}» q72Tok «${fq}» real ${[...seen].sort((a,b)=>a-b).join("|")}`)}
  return o.join("\n")}));await b.close();srv.close()})();
