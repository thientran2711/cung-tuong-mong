/* coop-kopts-harness-scan (T13 ride-along (c), law 11 whole family, test-only): every test that borrows coop-e2e's clear() (eval of its
   source slice) must install lib/kopts, because that clear() chooses through __koptGo (coop-e2e.js installs it in its own page()).
   A borrower without it throws «__koptGo is not defined» on the first card it meets (B-COOP-T11 harness note, coop-thin-c.js).
   USE: node dev/test/coop-kopts-harness-scan.js   → PASS / FAIL with the list of borrowers lacking the install. */
const fs=require('fs'),path=require('path');const D=__dirname;
const uses=fs.readFileSync(path.join(D,'coop-e2e.js'),'utf8');const cl=uses.slice(uses.indexOf('async function clear('),uses.indexOf("return'many'}",uses.indexOf('async function clear(')));
const need=/__kopt/.test(cl);
const rows=[];for(const f of fs.readdirSync(D).filter(f=>f.endsWith('.js')&&f!=='coop-e2e.js'&&f!==path.basename(__filename))){const t=fs.readFileSync(path.join(D,f),'utf8');
 if(!/coop-e2e\.js'\),'utf8'\);const i=t\.indexOf\('async function clear\(/.test(t))continue;rows.push([f,/lib\/kopts/.test(t)])}
const bad=rows.filter(r=>!r[1]);
console.log('coop-e2e clear() uses __kopt*: '+need+' · borrowers '+rows.length+' · with kopts install '+(rows.length-bad.length)+' · without '+bad.length);
for(const r of bad)console.log('  MISSING kopts install: '+r[0]);
console.log((need&&bad.length?'FAIL':'PASS')+' coop-kopts-harness-scan');process.exit(need&&bad.length?1:0);
