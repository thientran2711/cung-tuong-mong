/* boot-life-scan (B-KIT-PK job 5, law 11): every dev/test/*.js that starts a life, by HOW it boots —
   NLINNER  window.__nlInner start (sync path) or lib/boot-life bootLife          → the world exists when the walk starts
   NLLOOP   the store.set(NL_KEY,null) + isSrv redraw loop                       → same (start() made sync by the cleared next-life record)
   WAITS    bare start() but the test waits for S / retries lives before reading → safe but slow
   BARE     bare start() then reads the world at once (races Luân hồi; a try/catch walk silently reads nothing)
   usage: node dev/test/boot-life-scan.js [--census]   (--census: only KIT tests (kit-*.js) that COUNT a sample against a floor / census)   exit 1 when a census test is BARE */
const fs=require('fs'),path=require('path');const D=__dirname;const census=process.argv.includes('--census');
const rows=[];for(const f of fs.readdirSync(D).filter(x=>x.endsWith('.js'))){const s=fs.readFileSync(path.join(D,f),'utf8');if(!/\bstart\(\)/.test(s)||f==='boot-life-scan.js')continue;
 const isC=/census|CENSUS|floor|sources\s|options\s\$\{|>\s*50\b/.test(s);if(census&&!(isC&&/^kit-/.test(f)))continue;
 const k=/bootLife\(|__nlInner\s*=\s*1/.test(s)?"NLINNER":/store\.set\(NL_KEY,null\)/.test(s)?"NLLOOP":/typeof S\s*[!=]==|RETRY life/.test(s)?"WAITS":"BARE";rows.push([f,k,isC])}
const by={};for(const [f,k] of rows)(by[k]=by[k]||[]).push(f);
for(const k of ["BARE","WAITS","NLLOOP","NLINNER"])console.log(`${k} ${(by[k]||[]).length}${k==="BARE"||k==="WAITS"?": "+(by[k]||[]).filter(f=>rows.find(r=>r[0]===f)[2]).join(" "):""}`);
const bad=rows.filter(r=>r[1]==="BARE"&&r[2]);console.log(bad.length?`FAIL ${bad.length} census test(s) boot BARE`:"PASS: no census test boots bare");process.exit(bad.length?1:0);
