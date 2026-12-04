const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
(async()=>{const root=path.resolve(process.argv[2]);const srv=http.createServer((q,r)=>{fs.readFile(path.join(root,q.url.split('?')[0]),(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':'text/html'});r.end(d)})});
 await new Promise(ok=>srv.listen(0,'127.0.0.1',ok));const b=await chromium.launch();const ctx=await b.newContext({serviceWorkers:'block'});await ctx.route(u=>!/^http:\/\/127\.0\.0\.1/.test(String(u)),r=>r.abort());const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(`http://127.0.0.1:${srv.address().port}/index.html`,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function',null,{timeout:0});await p.waitForTimeout(1500);
 console.log(await p.evaluate(()=>{let s=5;Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647};const kl=document.getElementById('kload');if(kl)kl.remove();SLOT=3;document.getElementById('title').hidden=true;window.__bot=1;start();quiet=true;
  const ans=()=>{let k=0;while(Q.length&&k++<40){const q=Q.shift();const O=(q.opts||[]).filter(x=>x&&typeof x.go==="function"&&!x.dis);if(O.length)try{O[0].go()}catch(e){}}Q.length=0;if(S.mg)S.mg=null};
  const out=[];const tally={};const ex=[];
  const amts={danh:[BAL.rcv.prop.danh,BAL.eff.j8.kframeDanh,BAL.eff.j55.danhDadCut,BAL.eff.jtsb.danhGo_3,BAL.rl.j92.danhWdFrameResolve_2,BAL.lux.xx.danhT,-BAL.ty.robDanh,3,5,8,-10],duc:[BAL.lux.xx.ducT,4,-6],sung:[-BAL.eff.j8.framedSung,-BAL.pun.fallSung,6]};
  const run=(tag)=>{const snap=JSON.stringify(ser());const NP=liveRivals(true).slice(0,6);
   for(const k in amts)for(const n of amts[k])for(const c of [0,2,3,8,30,50,70,95,99,100])for(let i=0;i<NP.length;i++){deser(JSON.parse(snap));quiet=true;const v=liveRivals(true)[i];if(!v)continue;v[k]=c;
    const face=spPieceOf(v,k==="sung"?"Sủng":k==="duc"?"Đức":"Danh",k,n);const m=face.match(/([+\-])(\d+)$/);const fv=/không đổi/.test(face)?0:m?(m[1]==="+"?1:-1)*+m[2]:NaN;
    const b=v[k];ap(v,{[k]:n});const d=Math.round(v[k]-b);const key=tag+" "+k+(n>0?" rise":" fall");tally[key]=tally[key]||[0,0];tally[key][0]++;if(fv!==d){tally[key][1]++;if(ex.length<12)ex.push(`${tag} ${v.name} ${k} ${c} n=${n}: face «${face}» ap real ${d} (after: ${v[k]})`)}}
   /* purity of the peek */const h0=JSON.stringify(ser()).replace(/"at":\d+/,"");for(const v of liveRivals(true))for(const k in amts)for(const n of amts[k])spPieceOf(v,"x",k,n);const same=JSON.stringify(ser()).replace(/"at":\d+/,"")===h0;out.push(tag+" peek pure: "+same);deser(JSON.parse(snap));quiet=true};
  run("fresh");for(let i=0;i<40&&!S.dead;i++){try{rivalsBuoi()}catch(e){}ans();try{endTurn()}catch(e){}ans()}run("wk"+wk());
  return out.join("\n")+"\n"+Object.entries(tally).map(([k,v])=>`${k}: ${v[1]}/${v[0]} mismatch`).join("\n")+"\n"+ex.join("\n")}));console.log("errors",errs.length);await b.close();srv.close()})();
