/* life-store-scan (B-KIT-PK-2 job 7a, newlife-leak family; law 11): every module-level store of the built game (dev/build/all.js:
   top-level let/var, and const {…} / […] / new Map / new Set) that the code WRITES at run time (push / set / add / unshift / splice / [k]= / .k= / reassign),
   by how a new life treats it:
     LIFE     registered with lifeStore (j1) → emptied by kmReset on every new life / load (the one reset path)
     ALLOW    on dev/test/newlife-leak.js ALLOW (account / device / UI / measure / static data — each with its reason)
     OPEN     neither — a candidate leak; the dynamic test (newlife-leak.js) catches the ones a played life fills
   usage: node dev/test/life-store-scan.js [--list]   → counts per class (+ the OPEN names with --list); always exit 0 (a census, the gate is newlife-leak) */
const fs=require('fs'),path=require('path');const ROOT=path.resolve(__dirname,'../..');
const SRC=fs.readFileSync(path.join(ROOT,'dev/build/all.js'),'utf8');
const T=fs.readFileSync(path.join(__dirname,'newlife-leak.js'),'utf8');const AL=new Set();{const m=T.match(/const ALLOW=\{([\s\S]*?)\};\n/);if(m)for(const x of m[1].matchAll(/(?:^|,)\s*([A-Za-z_$][\w$]*)\s*:/g))AL.add(x[1])}
const N=new Map();
for(const m of SRC.matchAll(/^(?:let|var)\s+([^;\n]*)/gm)){let d=0,cur='';const parts=[];for(const ch of m[1]){if('([{'.includes(ch))d++;else if(')]}'.includes(ch))d--;if(ch===','&&d===0){parts.push(cur);cur=''}else cur+=ch}parts.push(cur);
 for(const p of parts){const n=(p.match(/^\s*([A-Za-z_$][\w$]*)/)||[])[1];if(n)N.set(n,'let')}}
for(const m of SRC.matchAll(/^const\s+([A-Za-z_$][\w$]*)\s*=\s*(?:window\.[\w$]+\s*=\s*)?(?:\{|\[|new (?:Map|Set)\b)/gm))N.set(m[1],'const');
const LS=[...SRC.matchAll(/lifeStore\(\s*["'`][^"'`]*["'`]\s*,([\s\S]{0,600}?)\}\s*\)/g)].map(m=>m[0]).join('\n');
const esc=s=>s.replace(/\$/g,'\\$');const rows={LIFE:[],ALLOW:[],OPEN:[]};
for(const [n,k] of N){const e=esc(n);
 const w=new RegExp(`(?<![\\w$.])${e}(?:\\.(?:push|set|add|unshift|splice)\\(|\\[[^\\]]+\\]\\s*=[^=]|\\.[\\w$]+\\s*=[^=]${k==='let'?`|\\s*=[^=>]`:''})`);
 const decl=new RegExp(`^(?:let|var|const)\\s+[^\\n]*?(?<![\\w$.])${e}\\s*=`,'m');
 let hits=0;for(const m of SRC.matchAll(new RegExp(w.source,'g'))){const ls=SRC.lastIndexOf('\n',m.index)+1;const line=SRC.slice(ls,SRC.indexOf('\n',m.index));if(/^(let|var|const)\s/.test(line)&&line.indexOf(n)===line.search(new RegExp(`(?<![\\w$.])${e}`)))continue;hits++;if(hits>0)break}
 if(!hits)continue;
 const cls=new RegExp(`(?<![\\w$.])${e}(?![\\w$])`).test(LS)?'LIFE':AL.has(n)?'ALLOW':'OPEN';rows[cls].push(n)}
console.log(`LIFE-STORE-SCAN written module-level stores ${rows.LIFE.length+rows.ALLOW.length+rows.OPEN.length}: LIFE ${rows.LIFE.length} · ALLOW ${rows.ALLOW.length} · OPEN ${rows.OPEN.length}`);
if(process.argv.includes('--list'))console.log('OPEN: '+rows.OPEN.sort().join(' '));
