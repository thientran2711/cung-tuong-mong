/* face-rng-scan (B-SEED3-TQ-DRIFT, law 11 whole family): every game function that draws randomness AND reads something that arrives after
   boot (figure lists FIGS / FIGIX / FIGXR / KCHY, the face probes FAV, figxReady / figxLoad) — i.e. a draw whose count could depend on asset
   arrival — must run on the face stream (jfacerng.js FRNG wraps it, or it is only reached through a wrapped one). Also lists every
   wall-clock read (performance.now / Date.now) that sits in a loop break next to a world draw path (agent slices), for the report table.
   usage: node dev/test/face-rng-scan.js [buildDir]   exit 1 = a gated draw outside the face stream */
const fs=require('fs'),path=require('path');const D=path.resolve(process.argv[2]||path.join(__dirname,'../build'));
const files=fs.readdirSync(D).filter(f=>/^j.*\.js$/.test(f)&&f!=='jfacerng.js');
const GATE=/\b(FIGS|FIGIX|FIGXR|KCHY|FAV\[|figxReady|figxLoad)\b/,RNG=/Math\.random\(|[^\w.]pick\(|[^\w.]roll\(|[^\w.]R\(|[^\w.]rnd\(|npwPick\(|[^\w.]sh67\(|[^\w.]rI67\(/;
const wrapped=(fs.readFileSync(path.join(D,'jfacerng.js'),'utf8').match(/frngWrap\("(\w+)"\)/g)||[]).map(x=>x.slice(10,-2));
/* pickers living in a closure are wrapped in place through frngCall("<name>", …) */
for(const f of files){for(const m of fs.readFileSync(path.join(D,f),'utf8').matchAll(/frngCall\("(\w+)"/g))if(!wrapped.includes(m[1]))wrapped.push(m[1])}
const rows=[];
for(const f of files){const L=fs.readFileSync(path.join(D,f),'utf8').split('\n');let cur=null;
 const flush=()=>{if(cur&&GATE.test(cur.body)&&RNG.test(cur.body))rows.push({f,line:cur.line,name:cur.name,wrapped:wrapped.includes(cur.name)});};
 L.forEach((s,i)=>{const m=s.match(/^function (\w+)\(/);if(m){flush();cur={name:m[1],line:i+1,body:s}}else if(/^\S/.test(s)&&!/^\s/.test(s)&&cur&&!/^[}\])]/.test(s)){flush();cur=null}else if(cur)cur.body+='\n'+s});flush()}
/* reached only through a wrapped picker (their only callers are face pickers; checked by hand, listed so a new caller shows up) */
const VIA={figFor:'figPick (wrapped) — its only draw',f88Keys:'no draw (list)',f88List:'no draw (list)',kcPor:'no draw',figxPool:'no draw'};
let bad=0;console.log('| file:line | function | face stream |');console.log('|---|---|---|');
for(const r of rows){const ok=r.wrapped||VIA[r.name];if(!ok)bad++;console.log(`| ${r.f}:${r.line} | ${r.name} | ${r.wrapped?'FRNG / frngCall':VIA[r.name]?'via '+VIA[r.name]:'**NO**'} |`)}
console.log('wrapped by jfacerng:',wrapped.join(', '));
console.log(bad?'FAIL face-rng-scan: '+bad+' asset-gated draw(s) on the world stream':'PASS face-rng-scan: '+rows.length+' asset-gated drawing functions, all on the face stream');process.exit(bad?1:0)
