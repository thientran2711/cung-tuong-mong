/* scratch probe (not committed): q72 hand card rows front + back, per seed */
const {chromium,openPage,gameFrame}=require('./lib');const seed=require('./seed');const walk=require('./walk');
(async()=>{const DEV=process.argv[2];const [W,H]=DEV==='fold'?[755,1000]:[1180,820];const b=await chromium.launch(process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY,bypass:'localhost,127.0.0.1,ctm.local'}}:{});
 const S=require('./sections');const sec=S.list.find(s=>s.k==='hand-q72');
 for(const sd of (process.argv[3]||'20261121').split(',').map(Number)){
 const {ctx,p}=await openPage(b,W,H,{seed:sd});const f=await gameFrame(p);await p.waitForTimeout(2500);let n=0;
 const rows=sel=>`[...document.querySelectorAll('${sel}')].filter(e=>e.getClientRects().length||1).map(c=>({n:(c.querySelector('.kan')||{}).textContent,r:[...c.querySelectorAll('.kb>.kr')].map(r=>r.className.replace(/\\bkr\\b /,'')+'='+((r.querySelector('.krv')||{}).textContent||'').trim().slice(0,160))}))`;
 const shot=async(g,t)=>{n++;const r=await f.evaluate(`(()=>({x:(Q[0]&&Q[0].opts||[]).map(o=>String(o.x||"").slice(-300)),front:${rows('.opts.khand>button.kopt')},back:${rows('.khplate:not([hidden]) button.kopinfo, .khplate:not([hidden]) .khbi>button')}}))()`);
   if(n===2){const x0=(r.x[0]||'');const hb=/hỏng:\s*<span/.test(x0)||/hỏng:\s*[^\s<]/.test(x0);const fb=(r.front[0]||{r:[]}).r.some(z=>/kr-bai/.test(z));console.log(DEV,sd,'srcHong',hb,'frontBai',fb,JSON.stringify((r.front[0]||{}).r)+' BACK '+JSON.stringify(r.back),hb&&!fb?x0:'')}};
 try{await sec.run({p,f,shot,walk,seed,W,H,DEV})}catch(e){console.error(e.message)}await ctx.close()}
 await b.close()})();
