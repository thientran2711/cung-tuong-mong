/* BUOI-PERF step 2: before/after table per caller from two buoi-force-trace.js --out json files (law 11 table).
   usage: node dev/measure/buoi-force-table.js <old.json> <new.json> [regex of callers to list (default: every caller with >= 5 forced events on either side)] */
const [,,fo,fn,re]=process.argv;const O=require(require('path').resolve(fo)),N=require(require('path').resolve(fn));const R=re?new RegExp(re):null;
const nm=(k,v)=>{const n=k.replace(/:\d+$/,'');if(n!=='(anon)')return n;const c=Object.keys(v.ch||{})[0]||'';const f=c.split(' < ').map(x=>x.replace(/:\d+$/,'')).find(x=>x!=='(anon)');return '(anon) in '+(f||'?')};/* line numbers differ between builds: group by function name (an anonymous frame by its first named caller) */
const g=(X,k)=>{const o={};for(const [c,v] of Object.entries(X.R[k])){const n=nm(c,v);const x=o[n]=o[n]||{n:0,ms:0};x.n+=v.n;x.ms+=v.ms}return o};
for(const k of ['style','layout']){const a=g(O,k),b=g(N,k);const keys=[...new Set([...Object.keys(a),...Object.keys(b)])].filter(c=>R?R.test(c):((a[c]||{n:0}).n>=5||(b[c]||{n:0}).n>=5));
 keys.sort((x,y)=>((a[y]||{ms:0}).ms-(a[x]||{ms:0}).ms));console.log(`| ${k} forced by | before n / ms | after n / ms |`);console.log('|---|---|---|');
 for(const c of keys){const x=a[c]||{n:0,ms:0},y=b[c]||{n:0,ms:0};console.log(`| ${c} | ${x.n} / ${x.ms.toFixed(0)} | ${y.n} / ${y.ms.toFixed(0)} |`)}
 const t=X=>X.T[k];console.log(`| TOTAL forced | ${t(O).f} / ${t(O).fms.toFixed(0)} | ${t(N).f} / ${t(N).fms.toFixed(0)} |`);console.log(`| frame (unforced) | ${t(O).u} / ${t(O).ums.toFixed(0)} | ${t(N).u} / ${t(N).ums.toFixed(0)} |\n`)}
