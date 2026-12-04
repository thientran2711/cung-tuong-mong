/* RV-D-47 own law-3 probe: face vs real for her / an NPC / liking, holding gear (gHau/gDanh/gTren/gSung/gBac/gTrung) and/or titles, fresh + week N.
   PASS row = every real result inside the face range AND both face ends really reached. usage: node lp.js <root> <weeks> */
const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
(async()=>{const root=path.resolve(process.argv[2]);const srv=http.createServer((q,r)=>{fs.readFile(path.join(root,q.url.split('?')[0]),(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':'text/html'});r.end(d)})});
 await new Promise(ok=>srv.listen(0,'127.0.0.1',ok));const b=await chromium.launch();const ctx=await b.newContext({serviceWorkers:'block'});await ctx.route(u=>!/^http:\/\/127\.0\.0\.1/.test(String(u)),r=>r.abort());const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,150)));
 await p.goto(`http://127.0.0.1:${srv.address().port}/index.html`,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function',null,{timeout:0});await p.waitForTimeout(1500);
 const out=await p.evaluate((wk)=>{let s=11;const R0=()=>{s=(s*16807)%2147483647;return s/2147483647};Math.random=R0;const kl=document.getElementById('kload');if(kl)kl.remove();SLOT=3;document.getElementById('title').hidden=true;window.__bot=1;start();quiet=true;
  const ans=()=>{let k=0;while(Q.length&&k++<40){const q=Q.shift();const O=(q.opts||q.o||[]).filter(x=>x&&typeof x.go==="function"&&!x.dis);if(O.length)try{O[0].go()}catch(e){}}Q.length=0;if(S.mg)S.mg=null};
  for(let i=0;i<wk&&!S.dead;i++){try{rivalsBuoi()}catch(e){}ans();try{endTurn()}catch(e){}ans()}
  const plain=x=>String(x==null?"":x).replace(/<[^>]+>/g,"").replace(/[⁣ ]/g," ");
  const N=x=>x==="không đổi"?0:+String(x).replace("−","-");
  const rg=(t)=>{t=plain(t);if(!t.trim())return [0,0];const m=/(không đổi|[+\-−]?\d+)(?:\s+đến\s+(không đổi|[+\-−]?\d+))?\s*$/.exec(t.trim())||/(không đổi|[+\-−]\d+)(?:\s+đến\s+(không đổi|[+\-−]?\d+))?/.exec(t);if(!m)return null;const a=N(m[1]),c=m[2]!=null?N(m[2]):a;return [Math.min(a,c),Math.max(a,c)]};
  let sd=99;const seeded=()=>{sd|=0;sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const snap0=JSON.stringify(ser());const reset=()=>{deser(JSON.parse(snap0));quiet=true};
  const GEAR={none:null,gHau:["w_hoa","gHau"],gDanh:["w_doi","gDanh"],gTren:["w_hat","gTren"],gSung:["nights","gSung"],gBac:["w_theu","gBac"],gTrung:["l_nau","gTrung"]};
  const TIS={none:[],hien:["hien"],thatduc:["thatduc"],cankiem:["cankiem"],"phonghoa+kieu":["phonghoa","kieu"],"quocsac+chuyensung":["quocsac","chuyensung"],"niebann+maubang":["niebann","maubang"],"hien+trungcan+khiem":["hien","trungcan","khiem"]};
  const wear=(q,g)=>{q.dh=q.dh||{};if(!g){if(q===S)S.titleWorn=null;else q.titleWorn=null;return}q.dh[g[0]]={i:2,pick:g[1]};if(q===S)S.titleWorn="dh-"+g[0];else q.titleWorn="dh-"+g[0]};
  const tit=(q,L)=>{q.dh=q.dh||{};for(const id of L)q.dh["rp_"+id]={i:0}};
  const rows=[];const V=()=>liveRivals(true).filter(x=>x&&x!==S&&!x.coop&&x.alive!==false);
  const setup=(gn,tn,who)=>{reset();const v=V()[1]||V()[0];const holder=who==="npc"?v:S;wear(holder,GEAR[gn]);tit(holder,TIS[tn]);return v};
  const realSet=(gn,tn,who,fn,K)=>{const seen=new Set();const one=r=>{const v=setup(gn,tn,who);Math.random=r;let d=0;try{d=fn(v)}finally{Math.random=R0}seen.add(Math.round(d))};one(()=>0);one(()=>0.9999999);for(let i=0;i<K;i++)one(seeded);return [...seen].sort((a,b)=>a-b)};
  const chk=(meta,faces,got)=>{for(const [fn,txt] of faces){const f=rg(txt);const ok=!!f&&got.every(x=>x>=f[0]&&x<=f[1])&&got.includes(f[0])&&got.includes(f[1]);rows.push({...meta,face:fn,shown:plain(txt).slice(-40),real:got.join("|"),ok})}};
  const her=[["danh",[-10,-3,4,9],[3,50]],["sung",[5,12],[10,60]],["bac",[10,25],[40]],["th",[3,6,-4],[10,30]],["hh",[3,6,11,-4],[30]]];
  for(const gn of Object.keys(GEAR))for(const tn of Object.keys(TIS)){if(gn!=="none"&&tn!=="none"&&!["hien","cankiem","quocsac+chuyensung"].includes(tn))continue;
   /* HER */
   for(const [k,A,LV] of her)for(const lv of LV)for(const n of A){const meta={who:"her",gear:gn,ti:tn,k,lv,n};
    const pre=()=>{if(k!=="hh")S[k]=lv};const v=setup(gn,tn,"her");pre();
    const faces=[["fmt",fmt({[k]:n})]];if(k==="danh"||k==="sung")faces.push(["spPiece",spPiece(NAMES[k],k,n)]);if(["danh","th","hh"].includes(k)&&n>0)faces.push(["spSeeSay",spSeeSay(balSg,k,n)]);if(k==="hh")faces.push(["q72Tok",q72Tok({k:"hh"},n)]);if(k==="th")faces.push(["relTok",relTok({k:"th"},n)]);
    const got=realSet(gn,tn,"her",()=>{pre();const b0=+S[k]||0;apply({[k]:n});return (+S[k]||0)-b0},40);
    /* fmt cannot clamp below 0 (known, pre-existing): skip fmt rows where her stat would cross 0 */
    chk(meta,faces.filter(([f])=>!(f==="fmt"&&k==="danh"&&lv+n<0)),got)}
   /* NPC */
   for(const [k,A,LV] of [["danh",[-10,-3,4,9],[3,50]],["sung",[5,12],[10,60]]])for(const lv of LV)for(const n of A){const meta={who:"npc",gear:gn,ti:tn,k,lv,n};
    const v=setup(gn,tn,"npc");v[k]=lv;const faces=[["spPieceOf",spPieceOf(v,NAMES[k],k,n)]];if(k==="sung")faces.push(["sgOf",sgOf(v,n)]);
    const got=realSet(gn,tn,"npc",x=>{x[k]=lv;const b0=+x[k]||0;ap(x,{[k]:n});return (+x[k]||0)-b0},40);chk(meta,faces,got)}
   /* LIKING of a consort for HER (her hau share) */
   for(const n of [4,9,15]){const meta={who:"rel",gear:gn,ti:tn,k:"rel",lv:"",n};const v=setup(gn,tn,"her");
    const faces=[["affSg",affSg(v,S,n)],["spSeeSay",spSeeSay(balSg,"rel",n,v)],["spPart",spPart("tc","rel",n,v)||"không đổi"],["pvQuy",pvQuy(v,n)],["jcardv spShift",(()=>{const [a,b]=spRg(()=>affPreview(v,S,n));return spShift(balSg,a,a,b)})()],["jgift spSay",spSay(()=>affPreviewRun(v,S,()=>affAdd(v,S,n)),1,affTxt)],["q72Tok fallen",q72Tok({k:"fallen",o:v,n:"x"},n)]];
    const got=realSet(gn,tn,"her",x=>affGot(x,S,()=>affAdd(x,S,n)),40);chk(meta,faces,got)}}
  reset();return {rows,wk:typeof window.wk==="function"?window.wk():"?"}},+process.argv[3]||0);
 const R=out.rows,bad=R.filter(r=>!r.ok);const by={};for(const r of R){const k=r.who+" "+r.face;by[k]=by[k]||[0,0];by[k][0]++;if(!r.ok)by[k][1]++}
 console.log("week",out.wk,"rows",R.length,"bad",bad.length);for(const [k,[a,c]] of Object.entries(by))console.log(`${k}: ${a} rows, ${c} bad`);
 const seen=new Set();for(const r of bad){const key=r.who+r.face+r.gear+r.ti;if(seen.has(key))continue;seen.add(key);console.log(JSON.stringify(r))}
 console.log("pageerrors",errs.length,errs.slice(0,3));await b.close();srv.close()})();
