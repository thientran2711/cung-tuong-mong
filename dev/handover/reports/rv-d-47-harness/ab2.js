/* RV-D-46 own A/B: seeded RNG/clock/crypto; fresh life; N rounds of rivalsBuoi+endTurn; every queued card: all option faces stringified
   (forces face code incl. spPiece), then an option chosen by a SEPARATE seeded picker (not always first); logs apply/ap/spAdd/ghenUp/oanAdd/affAdd
   + S stat snapshot; whole-save hash + RNG count per round. Also each round: placeHarms over all places for every rival (forces ACT faces). */
const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const run=async(root,seed,rounds)=>{const srv=http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':f.endsWith('.html')?'text/html':'text/javascript'});r.end(d)})});
 await new Promise(ok=>srv.listen(0,'127.0.0.1',ok));const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block'});
 await ctx.route(u=>!/^http:\/\/127\.0\.0\.1/.test(String(u)),r=>r.abort());const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await p.goto(`http://127.0.0.1:${srv.address().port}/index.html`,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof deser==='function',null,{timeout:0});await p.waitForTimeout(1500);
 const r=await p.evaluate(([seed,rounds])=>{let s=seed*104729+7,cnt=0;const rnd=()=>{cnt++;s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  Math.random=rnd;let clk=1.7e12;Date.now=()=>(clk+=1000);try{crypto.getRandomValues=a=>{for(let i=0;i<a.length;i++)a[i]=Math.floor(rnd()*256);return a}}catch(e){}
  let pc=0;performance.now=()=>(pc+=5);let ps=seed*31+3;const pick=n=>{ps=(ps*1103515245+12345)%2147483648;return ps%n};
  const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;window.__bot=1;window.__nlInner=1;try{start()}finally{window.__nlInner=0}quiet=true;
  const id=o=>o===S?"me":o&&(o.id!=null?String(o.id):o.sid!=null?"s"+o.sid:o.name)||"?";const log=[];const st=()=>["sung","danh","duc","tamco","sac","tai","bac","suc"].map(k=>Math.round((+S[k]||0)*100)/100).join(",");
  const W=(name,f)=>function(){const r=f.apply(this,arguments);try{log.push(`${name} ${[...arguments].map(a=>typeof a==="object"&&a?(a===S||a.id!=null||a.name?id(a):JSON.stringify(a)):String(a)).join(" ").slice(0,120)} | ${st()}`)}catch(e){}return r};
  if(typeof AFF_DRY!=="undefined"){}apply=W("apply",apply);if(typeof ap==="function")ap=W("ap",ap);spAdd=W("spAdd",spAdd);ghenUp=W("ghen",ghenUp);
  const o0=oanAdd;oanAdd=function(x,y,n){let b=0;try{b=oan(x,y)}catch(e){}const r=o0.apply(this,arguments);let a=b;try{a=oan(x,y)}catch(e){}log.push(`o ${id(x)}>${id(y)} ${n} ${Math.round((a-b)*1000)/1000}`);return r};
  const a0=affAdd;affAdd=function(x,y,n){if(AFF_DRY)return a0.apply(this,arguments);let b=0;try{b=aff(x,y)}catch(e){}const r=a0.apply(this,arguments);let a=b;try{a=aff(x,y)}catch(e){}log.push(`a ${id(x)}>${id(y)} ${n} ${Math.round((a-b)*1000)/1000}`);return r};
  const fnv=t=>{let h=0x811c9dc5;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(16)+":"+t.length};const H=[];let faces=0,opts=0;
  const ans=()=>{let k=0;while(Q.length&&k++<40){const q=Q.shift();const O=(q.opts||q.o||[]).filter(x=>x);for(const o of O){try{String(o.x||"")+String(o.n||"");faces++}catch(e){}}
    const G=O.filter(x=>typeof x.go==="function"&&!x.dis&&!x.off);if(G.length){opts++;const o=G[pick(G.length)];log.push("pick "+String(o.n).slice(0,40));try{o.go()}catch(e){log.push("E go "+e.message)}}}Q.length=0;if(S.mg)S.mg=null};
  const harm=()=>{try{if(typeof placeHarms!=="function")return;for(const v of (S.rivals||[]).slice(0,6))for(const k of ["vuon","ngu","tra","r1"]){const h=placeHarms(v,k);faces+=h.length;for(const x of h)String(x.x)}}catch(e){log.push("E ph "+e.message)}};
  for(let i=0;i<rounds&&!S.dead;i++){harm();try{rivalsBuoi()}catch(e){log.push("E rb "+e.message)}ans();try{endTurn()}catch(e){log.push("E et "+e.message)}ans();
   let h="";try{const z=ser();const f1=fnv(JSON.stringify(z));if(z&&z.S)delete z.S.logs;if(z)delete z.logs;h=f1+"/"+fnv(JSON.stringify(z))}catch(e){h="ser:"+e.message}H.push(h+":"+cnt)}
  return {log,H,cnt,faces,opts,wk:typeof wk==="function"?wk():0,dead:!!S.dead}},[seed,rounds]);
 await b.close();srv.close();return {...r,errs}};
(async()=>{const [A,B]=process.argv.slice(2,4).map(x=>path.resolve(x));const seeds=(process.argv[4]||"1,2,3,4").split(",").map(Number),rounds=+(process.argv[5]||200);let bad=0;
 console.log("| seed | rounds | week | logged calls | apply-family | cards answered | faces forced | log equal | round hashes | RNG A / B | errors A/B |");
 for(const sd of seeds){const [a,c]=await Promise.all([run(A,sd,rounds),run(B,sd,rounds)]);const le=a.log.join("\n")===c.log.join("\n");let he=0,hn=0;for(let i=0;i<a.H.length;i++){if(a.H[i]===c.H[i])he++;const x=String(a.H[i]).split("/")[1],y=String(c.H[i]||"").split("/")[1];if(x===y)hn++}
  const ok=le&&hn===a.H.length&&a.H.length===c.H.length&&a.cnt===c.cnt;if(!ok)bad++;const af=a.log.filter(l=>/^(apply|ap|spAdd|ghen) /.test(l)).length;
  console.log(`| ${sd} | ${a.H.length} | ${a.wk} | ${a.log.length} | ${af} | ${a.opts} | ${a.faces} | ${le?"yes":"NO"} | ${he}/${a.H.length} (no-logs ${hn}) | ${a.cnt} / ${c.cnt} | ${a.errs.length}/${c.errs.length} |`);
  if(!le){for(let i=0;i<Math.max(a.log.length,c.log.length);i++)if(a.log[i]!==c.log[i]){console.log(`first diff #${i}: A «${a.log[i]}» B «${c.log[i]}»`);break}}
  if(a.errs.length||c.errs.length)console.log("errs",a.errs.slice(0,3),c.errs.slice(0,3))}
 console.log(bad?`FAIL ${bad}`:"PASS byte-same");process.exit(bad?1:0)})();
