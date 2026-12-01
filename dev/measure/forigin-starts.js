/* f-origin: start-stat sampler (owner OD:L1485 «chỉ số khởi đầu theo thân phận»). For EVERY player origin (ORIGINS + country branches
   ORIGIN_BR, incl. cnv) it forces N new lives (window.__forceOrigin + start()) and records every start stat right after start():
   Sắc, Tài, Tâm cơ, Đức, Danh, Sủng, Bạc, Sức, Thái hậu, Hoàng hậu, rank, arts/tứ đức (bậc). Prints min–max / mean per origin.
   node dev/measure/forigin-starts.js <index.html> <N> <out.json> */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const G=path.resolve(process.argv[2]||'dev/index.html'),N=+process.argv[3]||30,OUT=process.argv[4];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:755,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(/\.(webp|png|jpg|mp3|ogg)$/,r=>r.abort());
 await p.goto('file://'+G,{waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);
 const r=await p.evaluate((N)=>{localStorage.clear();SLOT=4;const t=document.getElementById('title');if(t)t.hidden=true;
  const ks=ORIGINS.map(o=>o.k).concat(Object.keys(ORIGIN_BR));const K=['sac','tai','tamco','duc','danh','sung','bac','suc','th','hh','rank'];const out={};
  for(const k of ks){const L=[];for(let i=0;i<N;i++){try{store.set(NL_KEY,{seed:((i+1)*2654435761)>>>0||1,at:0})}catch(e){}/* same seeds before/after */window.__forceOrigin=k;try{start()}catch(e){L.push({err:String(e.message)});continue}finally{window.__forceOrigin=undefined}
    const s={};for(const x of K)s[x]=S[x];s.duc=typeof ducOf==='function'?ducOf(S):S.duc;
    if(S.origin.k==='cnv'||(typeof isSrv==='function'&&isSrv())){s.srv=1;s.tin=S.tin}
    s.arts=Object.assign({},S.arts);s.vir=Object.assign({},S.vir||{});s.road=S.st&&S.st.f14&&S.st.f14.road;L.push(s)}
   out[k]=L;try{Q=[];if(typeof closeModal==='function')closeModal()}catch(e){}}
  return out},N);
 const sum={};for(const k in r){const L=r[k].filter(x=>!x.err);const o={n:L.length,err:r[k].length-L.length};
  for(const x of ['sac','tai','tamco','duc','danh','sung','bac','suc','th','hh','rank']){const v=L.map(s=>s[x]).filter(v=>typeof v==='number');
   o[x]=[Math.min(...v),Math.round(v.reduce((a,c)=>a+c,0)/v.length*10)/10,Math.max(...v)]}
  sum[k]=o}
 console.log(JSON.stringify(sum,null,0).replace(/\},"/g,'},\n"'));if(errs.length)console.log('PAGEERR',errs.slice(0,5));
 if(OUT)fs.writeFileSync(OUT,JSON.stringify({sum,raw:r}));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
