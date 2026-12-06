// scratch replica of quickcheck perf (ipadAir, 4x CPU) with per-phase longest task + CPU profile of the worst phase.
// usage: node perf-prof.js <index.html> <runs> ; driver functions are read verbatim from ./dev/tools/quickcheck.js
const fs=require('fs');const Q=fs.readFileSync('./dev/tools/quickcheck.js','utf8').split('\n');
const grab=(start,endRe)=>{let i=Q.findIndex(l=>l.startsWith(start));let o=[Q[i]];while(!endRe.test(Q[i])){i++;o.push(Q[i])}return o.join('\n')};
const NEWLIFE=grab('const NEWLIFE=',/return S\.name\};\s*$/).replace(/^const NEWLIFE=/,'').replace(/;\s*$/,'');
const SETTLE=grab('const SETTLE=',/!S\.dead\};?\s*$/).replace(/^const SETTLE=/,'').replace(/;\s*$/,'');
const BANHOA=grab('const BANHOA=',/;\s*(\/\*.*)?$/).replace(/^const BANHOA=/,'').replace(/;\s*(\/\*.*)?$/,'');
const BUOI=grab('const BUOI=',/dead:!!S\.dead\}\};\s*$/).replace(/^const BUOI=/,'').replace(/;\s*$/,'');
const D=require('./dev/test/lib/device.js');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const res=[];const agg={};
for(let k=0;k<+(process.argv[3]||3);k++){const ctx=await D.newDeviceContext(b,'ipadAir',{deviceScaleFactor:1,reducedMotion:'reduce'});
 await ctx.route(u=>/^https?:/.test(u.href),r=>r.abort());const p=await ctx.newPage();await p.goto('file://'+process.argv[2]);
 await p.waitForFunction(()=>typeof start==='function'&&document.getElementById('title'),null,{timeout:180000});await p.waitForTimeout(2000);
 const cdp=await ctx.newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});await cdp.send('Profiler.enable');await cdp.send('Profiler.setSamplingInterval',{interval:500});
 await p.evaluate(()=>{window.__lt=[];new PerformanceObserver(l=>{for(const e of l.getEntries())window.__lt.push(Math.round(e.duration))}).observe({type:'longtask'})});
 const ph={};const run=async(n,f)=>{await p.evaluate(()=>{window.__lt.length=0});await cdp.send('Profiler.start');await f();await p.waitForTimeout(300);const {profile}=await cdp.send('Profiler.stop');const lt=await p.evaluate(()=>window.__lt.slice());ph[n]={max:Math.max(0,...lt),n:lt.filter(x=>x>200).length,profile}};
 await p.evaluate(()=>{const s0=window.start;window.__nst=0;window.start=function(){window.__nst++;return s0.apply(this,arguments)}});await run('newlife',()=>p.evaluate(eval('('+NEWLIFE+')')));ph.starts={max:await p.evaluate(()=>__nst)};
 if(0)await run('settle',async()=>{for(let i=0;i<1200;i++){const ok=await p.evaluate('('+SETTLE+')()||('+BANHOA+')()');if(ok)break;await p.waitForTimeout(150)}});
 if(0)await run('tabs',async()=>{for(let i=0;i<8;i++){await p.evaluate(i=>{const ts=[...document.querySelectorAll('#tabs [data-tab]')].filter(x=>x.getClientRects().length);const t=ts[(i+1)%ts.length];if(t)t.click()},i);await p.waitForTimeout(250)}});
 if(0)await run('buoi',()=>p.evaluate(eval('('+BUOI+')'),'global'));
 const life=await p.evaluate(()=>S&&S.origin&&S.origin.k);const row={life};for(const n in ph){row[n]=ph[n].max}res.push(row);
 // the worst phase: top self-time functions
 const w=Object.keys(ph).sort((a,c)=>ph[c].max-ph[a].max)[0];const P=ph[w].profile;const self={};const byId={};for(const n of P.nodes)byId[n.id]=n;const dt=P.timeDeltas;
 for(let i=0;i<P.samples.length;i++){const n=byId[P.samples[i]];const cf=n.callFrame;const key=`${cf.functionName||'(anon)'} ${String(cf.url).split('/').pop()}:${cf.lineNumber+1}`;self[key]=(self[key]||0)+(dt[i]||0)}
 const top=Object.entries(self).sort((a,c)=>c[1]-a[1]).slice(0,12).map(([k,v])=>`${(v/1000).toFixed(0)}ms ${k}`);console.log('RUN',k,JSON.stringify(row));
 // inclusive time per function (all frames on the stack, counted once per sample)
 const par={};for(const n of P.nodes)for(const c of (n.children||[]))par[c]=n.id;const inc={};for(let i=0;i<P.samples.length;i++){const seen=new Set();let id=P.samples[i];while(id!=null){const cf=byId[id].callFrame;const key=`${cf.functionName||'(anon)'} ${String(cf.url).split('/').pop()}:${cf.lineNumber+1}`;if(!seen.has(key)){seen.add(key);inc[key]=(inc[key]||0)+(dt[i]||0)}id=par[id]}}
 if(0)Object.entries(inc).filter(([k])=>!/^\(/.test(k)&&!/^(anon)|^ /.test(k)).sort((a,c)=>c[1]-a[1]).slice(0,14).forEach(([k,v])=>console.log('   incl',(v/1000).toFixed(0)+'ms',k));
 await ctx.close()}
console.log('SUMMARY',JSON.stringify(res));await b.close()})();
