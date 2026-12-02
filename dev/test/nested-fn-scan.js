/* nested-fn-scan (K-EF-TAG family, B-KIT-D-5 JOB E, law 11; REPORT tool — exit 1 when any name is found): a helper written as `function NAME(` that callers reach by `typeof NAME==="function"` / NAME(...) from OTHER
   functions, but which sits INSIDE another function body, is undefined at run time (the guard silently skips it: kaEfTag nested in kaRows).
   usage: node dev/test/nested-fn-scan.js dev/build index.html  (a guard in a file that declares the name itself is not counted)  → every name declared `function NAME(` in the build that is undefined in the loaded page */
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const [,,BD,HTML]=process.argv;const names=new Map();
for(const f of fs.readdirSync(BD).filter(f=>/^j.*\.js$/.test(f)&&f!=='all.js')){const s=fs.readFileSync(path.join(BD,f),'utf8');const re=/(^|[^.\w$])function\s+([A-Za-z_$][\w$]*)\s*\(/g;let m;
 while((m=re.exec(s))){const n=m[2];if(!names.has(n))names.set(n,[]);names.get(n).push(f+':'+(s.slice(0,m.index).split('\n').length))}}
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file://'+path.resolve(HTML),{waitUntil:'domcontentloaded'});await p.waitForTimeout(3000);
 const und=await p.evaluate(L=>L.filter(n=>{try{return (0,eval)('typeof '+n)==='undefined'}catch(e){return true}}),[...names.keys()]);
 const src=fs.readdirSync(BD).filter(f=>/^j.*\.js$/.test(f)&&f!=='all.js').map(f=>[f,fs.readFileSync(path.join(BD,f),'utf8')]);
 const rows=und.map(n=>{const ext=src.filter(([f,s])=>new RegExp('typeof '+n.replace('$','\\$')+'\\s*===?\\s*["\']function').test(s)&&!new RegExp('(function\\s+|(const|let|var)\\s+|[,(]\\s*)'+n.replace('$','\\$')+'\\b\\s*[=(,)]').test(s.replace(new RegExp('typeof '+n,'g'),''))).map(([f])=>f);return {n,def:names.get(n).join(','),guardedFrom:ext}});
 const hot=rows.filter(r=>r.guardedFrom.length);
 console.log('declared names:',names.size,'· undefined at run time (nested / local helpers):',und.length,'· of them reached by a typeof guard:',hot.length);
 for(const r of hot)console.log(`| ${r.n} | def ${r.def} | typeof-guarded in ${r.guardedFrom.join(',')} |`);
 await b.close();process.exit(hot.length?1:0)})();
