/* E2-TUNU-ENTRY old save: a tú nữ life saved on the OLD build (LIVE) in the middle of the old 3-step «Dò hỏi ma ma» chain (the royal-pick card open)
   and on the day-1 free card, loaded on the NEW build: the save opens, the days go on with a free card of the day, the new door opens ONE Nhẹ · Vừa · Nặng
   card, the life reaches day 2 with no page error.
   usage: node dev/test/e2-tunu-oldsave.js <old dev dir (LIVE build)> <new dev dir>   (python3 dev/build/assemble.py in both first) */
const {chromium}=(require('./lib/bigpage'),require('playwright'));const fs=require('fs'),path=require('path');
const OLD=path.resolve(process.argv[2]),NEW=path.resolve(process.argv[3]);
async function page(b,ROOT){const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block'});
 await ctx.route('http://localhost:8813/**',r=>{const u=new URL(r.request().url());const f=path.join(ROOT,decodeURIComponent(u.pathname));if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory())return r.fulfill({status:404,body:''});return r.fulfill({status:200,contentType:f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream',body:fs.readFileSync(f)})});
 await ctx.route(/fonts\.(googleapis|gstatic)\.com/,r=>r.abort());
 const p=await ctx.newPage();p.setDefaultTimeout(600000);p.errs=[];p.on('pageerror',e=>p.errs.push(e.message.slice(0,200)));
 await p.goto('http://localhost:8813/index.html',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof selxDay==='function',null,{timeout:300000});
 await p.evaluate(()=>{SLOT=3;window.__bot=1;document.getElementById('title').hidden=true;try{store.set(NL_KEY,null)}catch(e){}start()});await p.waitForFunction(()=>typeof S!=='undefined'&&S&&S.origin,null,{timeout:120000});return p}
(async()=>{const b=await chromium.launch();let bad=0;const ok=(c,m,x)=>{if(!c){bad++;console.log('FAIL',m,x!==undefined?JSON.stringify(x).slice(0,400):'')}else console.log('ok',m)};
 const po=await page(b,OLD);
 const saves=await po.evaluate(()=>{const close=()=>{try{document.querySelectorAll('.kmov,#kprevov,#kg82').forEach(x=>x.remove())}catch(e){}};
  for(let i=0;i<800;i++){try{store.set(NL_KEY,null)}catch(e){}start();if(S&&S.origin&&S.origin.k==="muoi")break}S.kcPick="cung";nlAccept();close();let chain=null,free=null;
  for(let n=0;n<200&&Q.length&&!S.dead;n++){const m=Q[0];if(m.pid==="selxD"&&m.opts){const nm=m.opts.map(o=>o.n);
    if(!free&&nm.some(s=>/^Ngồi yên/.test(s)))free=JSON.stringify(ser());
    if(/^Hỏi về /.test(nm[0]||"")){chain=JSON.stringify(ser());break}
    const a=nm.findIndex(s=>/^Dò hỏi/.test(s));if(a>=0){chooseM(a);close();continue}
    const c=nm.findIndex(s=>/Theo|Cất đồ|Tập cho thuộc/.test(s));chooseM(c>=0?c:0);close();continue}
   if(m.opts){chooseM(0);close();continue}closeModal();close()}
  return{free,chain}});
 ok(!!saves.chain,'old build: a save made with the old royal-pick card of «Dò hỏi ma ma» open');
 const pn=await page(b,NEW);
 for(const [k,str] of [["chain",saves.chain],["free",saves.free]]){if(!str)continue;
  const r=await pn.evaluate(([k,str])=>{const close=()=>{try{document.querySelectorAll('.kmov,#kprevov,#kg82').forEach(x=>x.remove())}catch(e){}};const out={k};
   try{deser(JSON.parse(str));try{render()}catch(e){}}catch(e){out.err="deser "+e.message;return out}
   out.days=S.selx2&&S.selx2.days;out.q0=Q[0]&&{t:Q[0].t,pid:Q[0].pid,opts:(Q[0].opts||[]).map(o=>o.n)};
   let tiers=null,reached2=false;
   for(let n=0;n<300&&Q.length&&!S.dead;n++){const m=Q[0];if(S.selx2&&S.selx2.days>=2){reached2=true;break}
    if(m.pid==="selxD"&&m.opts){const nm=m.opts.map(o=>o.n);if(/· nhẹ$/.test(nm[0]||"")){tiers=tiers||nm;chooseM(0);close();continue}
     const a=nm.findIndex(s=>/^Dò hỏi/.test(s));if(a>=0&&!tiers){chooseM(a);close();continue}
     const c=nm.findIndex(s=>/chờ tới tối|Theo|Cất đồ|Tập cho thuộc|Ngủ/.test(s));chooseM(c>=0?c:0);close();continue}
    if(m.opts){chooseM(0);close();continue}closeModal();close()}
   out.tiers=tiers;out.reached2=reached2||!!(S.selx2&&S.selx2.days>=2);return out},[k,str]);
  console.log('load',JSON.stringify(r).slice(0,500));
  ok(!r.err,`new build opens the old ${k} save`,r.err);
  ok(r.reached2,`old ${k} save plays on to day 2`,r.q0);
  ok(r.tiers&&r.tiers.length===3,`after the old ${k} save: «Dò hỏi ma ma» opens ONE Nhẹ · Vừa · Nặng card`,r.tiers)}
 ok(!po.errs.length&&!pn.errs.length,'no page errors',[po.errs,pn.errs]);
 await b.close();console.log(bad?`FAIL ${bad}`:'PASS');process.exit(bad?1:0)})();
