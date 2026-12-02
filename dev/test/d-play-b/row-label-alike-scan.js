/* D-PLAY-B law 11 scan (B62: «Sổ trên máy» / «Sổ trên mây» side by side in one kitRows block read as the same label once the kit draws row labels in
   CAPITALS — the tester read «SỐ TRÊN MÁY» twice). Rule: inside one kitRows([...]) / tsRows([...]) call, no two row labels may be equal once
   upper-cased with their tone and hat marks dropped (đ kept). Static over dev/build/j*.js.  usage: node row-label-alike-scan.js [buildDir] → exit 1 on a hit */
const fs=require('fs'),path=require('path');const B=path.resolve(process.argv[2]||path.join(__dirname,'../../build'));
const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'D').toUpperCase().trim();
const hits=[];let calls=0;
for(const f of fs.readdirSync(B).filter(f=>/^j.*\.js$/.test(f)).sort()){const s=fs.readFileSync(path.join(B,f),'utf8');const re=/(?:kitRows|tsRows)\(\[/g;let m;
 while((m=re.exec(s))){let i=m.index+m[0].length-1,d=0,j=i;for(;j<s.length&&j<i+4000;j++){const c=s[j];if(c==='[')d++;else if(c===']'){d--;if(!d)break}}
  const body=s.slice(i,j+1);calls++;const L=[];const rr=/\[\s*"([^"\\]{1,40})"\s*,/g;let k;while((k=rr.exec(body)))L.push(k[1]);
  const seen={};for(const l of L){const z=fold(l);if(seen[z]&&seen[z]!==l)hits.push({f,a:seen[z],b:l});else seen[z]=l}}}
console.log(JSON.stringify({calls,hits}));process.exit(hits.length?1:0);
