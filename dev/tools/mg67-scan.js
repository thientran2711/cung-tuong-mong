const {chromium}=require('playwright');const URL=process.argv[2]||'http://127.0.0.1:8817/index.html';
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block'})).newPage();
p.on('pageerror',e=>{});await p.goto(URL);await p.waitForFunction(()=>typeof ARC67!=='undefined',null,{timeout:60000});
const r=await p.evaluate(()=>{const out=[];for(const [a,d] of Object.entries(ARC67)){for(const [bid,bb] of Object.entries(d.B||{})){if(!bb||!Array.isArray(bb.o)||bb.o.length<=3)continue;
 out.push({a,bid,h:typeof bb.h==='string'?bb.h:'',o:bb.o.map((o,i)=>({i,n:typeof o.n==='function'?'(fn)':o.n,e:o.e||null,f:o.f||'',c:typeof o.c==='function'?'(fn)':o.c||null,w:o.w||null,rare:o.rare||0,need:o.need||null,iff:o.if?String(o.if).slice(0,140):"",go:!!o.go,hp:(window.RDHP||{})[a+':'+bid+':'+i]||null,o:typeof o.o==='function'?'(fn)':o.o}))})}}return out});
require('fs').writeFileSync(process.argv[3]||'static.json',JSON.stringify(r,null,0));console.log(r.length,'beats >3');await b.close()})();
