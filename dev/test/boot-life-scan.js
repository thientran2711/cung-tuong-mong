/* boot-life-scan (B-KIT-PK job 5, law 11): every dev/test/*.js that starts a life, by HOW it boots —
   NLINNER  window.__nlInner start (sync path) or lib/boot-life bootLife          → the world exists when the walk starts
   NLLOOP   the store.set(NL_KEY,null) + isSrv redraw loop                       → same (start() made sync by the cleared next-life record)
   WAITS    bare start() but the test waits for S / retries lives before reading → safe but slow
   BARE     bare start() then reads the world at once (races Luân hồi; a try/catch walk silently reads nothing)
   BYDESIGN bare start() on purpose: the test's SUBJECT is the Luân hồi / new-life flow (marker  boot-life: by-design (<reason>)  in its header)
   (marker  boot-life: waits (<reason>)  = WAITS by a wait this scan cannot read; __lifeStart() / lib/boot-life pw = NLINNER)
   usage: node dev/test/boot-life-scan.js [--census]   (no flag: EVERY test (job 6 family gate); --census: only KIT tests (kit-*.js))   exit 1 when a test that counts a sample / plays a life is BARE */
const fs=require('fs'),path=require('path');const D=__dirname;const census=process.argv.includes('--census');
const rows=[];for(const f of fs.readdirSync(D).filter(x=>x.endsWith('.js'))){const s=fs.readFileSync(path.join(D,f),'utf8');if(!/\bstart\(\)|__lifeStart\(/.test(s)||f==='boot-life-scan.js')continue;
 const isC=/census|CENSUS|floor|sources\s|options\s\$\{|>\s*50\b/.test(s);if(census&&!(isC&&/^kit-/.test(f)))continue;
 const k=/boot-life: by-design/.test(s)?"BYDESIGN":/boot-life: waits/.test(s)?"WAITS":/bootLife\(|__lifeStart\(|__nlInner\s*=\s*1/.test(s)?"NLINNER":/store\.set\(NL_KEY,null\)/.test(s)?"NLLOOP":/typeof S\s*[!=]==|RETRY life/.test(s)?"WAITS":"BARE";rows.push([f,k,isC])}
const by={};for(const [f,k] of rows)(by[k]=by[k]||[]).push(f);
for(const k of ["BARE","WAITS","BYDESIGN","NLLOOP","NLINNER"])console.log(`${k} ${(by[k]||[]).length}${k==="BARE"||k==="WAITS"||k==="BYDESIGN"?": "+(by[k]||[]).filter(f=>rows.find(r=>r[0]===f)[2]).join(" "):""}`);
const bad=rows.filter(r=>r[1]==="BARE"&&r[2]);console.log(bad.length?`FAIL ${bad.length} census test(s) boot BARE`:"PASS: no census test boots bare");process.exit(bad.length?1:0);
