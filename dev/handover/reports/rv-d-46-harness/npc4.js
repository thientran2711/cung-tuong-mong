const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
(async()=>{const root=path.resolve(process.argv[2]);const srv=http.createServer((q,r)=>{fs.readFile(path.join(root,q.url.split('?')[0]),(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':'text/html'});r.end(d)})});
 await new Promise(ok=>srv.listen(0,'127.0.0.1',ok));const b=await chromium.launch();const ctx=await b.newContext({serviceWorkers:'block'});await ctx.route(u=>!/^http:\/\/127\.0\.0\.1/.test(String(u)),r=>r.abort());const p=await ctx.newPage();
 await p.goto(`http://127.0.0.1:${srv.address().port}/index.html`,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function',null,{timeout:0});await p.waitForTimeout(1500);
 console.log(await p.evaluate((isBr)=>{let s=5;Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647};const kl=document.getElementById('kload');if(kl)kl.remove();SLOT=3;document.getElementById('title').hidden=true;window.__bot=1;start();quiet=true;
  const ans=()=>{let k=0;while(Q.length&&k++<40){const q=Q.shift();const O=(q.opts||[]).filter(x=>x&&typeof x.go==="function"&&!x.dis);if(O.length)try{O[0].go()}catch(e){}}Q.length=0;if(S.mg)S.mg=null};
  const flat=(o,p="",m={})=>{if(o&&typeof o==="object"){for(const k in o)flat(o[k],p+"."+k,m)}else m[p]=o;return m};
  const d=(a,c)=>{const A=flat(JSON.parse(a)),C=flat(JSON.parse(c));const out=[];for(const k of new Set([...Object.keys(A),...Object.keys(C)]))if(A[k]!==C[k]&&!/\.at$/.test(k))out.push(k+": "+A[k]+" → "+C[k]);return out.slice(0,6)};
  for(let i=0;i<40&&!S.dead;i++){try{rivalsBuoi()}catch(e){}ans();try{endTurn()}catch(e){}ans()}
  const o=[];const snap=JSON.stringify(ser());
  /* who drops -15: copy her dh to S */const V=liveRivals(true);let src=null;for(const v of V){const b0=v.danh=50;ap(v,{danh:-10});if(v.danh-50<-10){src=v;break}}deser(JSON.parse(snap));quiet=true;
  if(src){const v=liveRivals(true).find(x=>x.name===src.name);o.push("title holder "+v.name+" dh "+JSON.stringify(v.dh).slice(0,200));S.dh=JSON.parse(JSON.stringify(v.dh));
   for(const n of [-10,-6,-3,4,8])for(const c of [30,50,80]){const sn=JSON.stringify(ser());S.danh=c;const face=isBr?spPiece("Danh","danh",n):fmt({danh:n}).replace(/<[^>]+>/g,"");const b=S.danh;apply({danh:n});o.push(`HER with that title, Danh ${c}, n=${n}: face «${face}» real ${Math.round(S.danh-b)}`);deser(JSON.parse(sn));quiet=true}}
  if(isBr){deser(JSON.parse(snap));quiet=true;for(const k of ["danh","duc","sung"])for(const v of liveRivals(true))for(const n of [5,-5,8,-10]){const a=JSON.stringify(ser());let c=0;const r0=Math.random;Math.random=()=>{c++;return r0()};spPieceOf(v,"x",k,n);Math.random=r0;const df=d(a,JSON.stringify(ser()));if(df.length||c)o.push(`impure ${v.name} ${k} ${n}: rng ${c} ${JSON.stringify(df)}`)}}
  return o.slice(0,40).join("\n")},process.argv[3]==="br"));await b.close();srv.close()})();
