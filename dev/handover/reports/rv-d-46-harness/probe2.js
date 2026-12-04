/* RV-D-46 probe: (1) law 3 face == apply for every spPiece site amount (BAL-only exprs) × keys × stat levels × ranks × 2 game states;
   (2) the 4 result lines (j3:188, j55:61, j92:447, jgift:262): measured landed change vs the text printed AFTER apply; (3) purity of spPiece/rgSay. */
const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
(async()=>{const root=path.resolve(process.argv[2]);const B=path.join(root,'dev/build');const sites=[];
 for(const f of fs.readdirSync(B).filter(f=>/^j.*\.js$/.test(f))){const t=fs.readFileSync(path.join(B,f),'utf8');const rx=/spPiece\("([^"]+)","(\w+)",/g;let m;
  while((m=rx.exec(t))){let i=rx.lastIndex,d=1,j=i;for(;j<t.length&&d;j++){if(t[j]==='(')d++;else if(t[j]===')')d--}const ex=t.slice(i,j-1);sites.push({f,lab:m[1],k:m[2],ex})}}
 const srv=http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':'text/html'});r.end(d)})});
 await new Promise(ok=>srv.listen(0,'127.0.0.1',ok));const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block'});
 await ctx.route(u=>!/^http:\/\/127\.0\.0\.1/.test(String(u)),r=>r.abort());const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await p.goto(`http://127.0.0.1:${srv.address().port}/index.html`,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function',null,{timeout:0});await p.waitForTimeout(1500);
 const out=await p.evaluate((sites)=>{let s=777;Math.random=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;window.__bot=1;start();quiet=true;
  const num=t=>{if(/không đổi/.test(t))return 0;const m=String(t).replace(/<[^>]+>/g,"").match(/([+\-−])\s*(\d+)\s*\.?$/);return m?(m[1]==="+"?1:-1)*+m[2]:NaN};
  const amts={};for(const x of sites){if(!/^[-\s]*BAL(\.[\w$]+|\[\d+\])+$/.test(x.ex.trim()))continue;try{const v=Function("return "+x.ex)();if(typeof v==="number"&&v)(amts[x.k+"|"+x.lab]=amts[x.k+"|"+x.lab]||new Set()).add(v)}catch(e){}}
  const res={rows:0,bad:[],byK:{},result:[],pure:null,nAmt:{}};for(const K in amts)res.nAmt[K]=amts[K].size;
  const ans=()=>{let k=0;while(Q.length&&k++<40){const q=Q.shift();const O=(q.opts||[]).filter(x=>x&&typeof x.go==="function"&&!x.dis);if(O.length)try{O[0].go()}catch(e){}}Q.length=0;if(S.mg)S.mg=null};
  const probeState=(tag)=>{const snap=JSON.stringify(ser());const restore=()=>{deser(JSON.parse(snap));quiet=true};
   for(const K in amts){const [k,lab]=K.split("|");for(const n of amts[K])for(const c of [0,1,2,3,5,8,12,20,35,50,65,80,90,95,98,99,100])for(const rk of [null,0,4]){
    if(rk!=null&&rk>=RANKS.length)continue;restore();if(rk!=null)S.rank=rk;S[k]=c;const face=spPiece(lab,k,n);const fv=num(face);const b0=S[k];apply({[k]:n});const d=Math.round(S[k]-b0);res.rows++;
    (res.byK[K]=res.byK[K]||[0,0])[0]++;if(fv!==d){res.byK[K][1]++;if(res.bad.length<25)res.bad.push(`${tag} ${K} n=${n} c=${c} rk=${rk} face «${face}» real ${d}`)}}}
   /* result lines: the code applies FIRST, then prints spPiece from the new state */
   const R=[["j3:188 log","danh",BAL.eff.j3.danhGo],["j55:61 r=","danh",BAL.eff.j55.danhTdAsk],["j92:447 Q.push","danh",BAL.eff.j92.danhGo],["jgift:262 log","danh",BAL.eff.jgift.danhGo]];
   for(const [w,k,n] of R)for(const c of [0,2,3,5,20,50,97,99,100]){restore();S[k]=c;const b0=S[k];const dd=spGot(k,()=>apply({[k]:n}));const d=Math.round(S[k]-b0);const after="Danh "+affTxt(dd);const fv=num(after);res.result.push({tag,w,n,c,real:d,printed:after,ok:fv===d})}
   restore()};
  probeState("fresh");
  for(let i=0;i<40&&!S.dead;i++){try{rivalsBuoi()}catch(e){}ans();try{endTurn()}catch(e){}ans()}probeState("wk"+(typeof wk==="function"?wk():"?"));
  /* purity */let cnt=0;const r0=Math.random;Math.random=()=>{cnt++;return r0()};const h0=JSON.stringify(ser());for(const K in amts){const [k,lab]=K.split("|");for(const n of amts[K]){spPiece(lab,k,n);spPiece(lab,k,-n)}}for(let a=-5;a<6;a++)for(let c=-5;c<6;c++){rgSay(a,c);aaSay("x",{a,b:c})}
  res.pure={saveSame:JSON.stringify(ser())===h0,rngCalls:cnt};Math.random=r0;return res},sites);
 console.log("sites",sites.length,"amount sets",JSON.stringify(out.nAmt));console.log("law3 rows",out.rows,"mismatch",out.bad.length?Object.entries(out.byK).map(([k,v])=>k+" "+v[1]+"/"+v[0]).join("; "):0);
 out.bad.forEach(x=>console.log("  ",x));console.log("RESULT LINES:");for(const r of out.result)if(!r.ok)console.log(`  ${r.tag} ${r.w} n=${r.n} her Danh ${r.c}: real ${r.real}, printed after tap «${r.printed}»`);
 console.log("result rows",out.result.length,"wrong",out.result.filter(r=>!r.ok).length);console.log("purity",JSON.stringify(out.pure),"page errors",errs.length,errs.slice(0,3));await b.close();srv.close()})();
