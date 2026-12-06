/* kring-scene-scan (law 11 for K-RING-DLG-DETACH / K-RING-ENC, E2-COOP-4): every caller in dev/build/j*.js (the sources, not all.js) that can REMOVE or REPLACE the
   place-ring layer, or take her person's card away from the ring while it plays there:
   (a) kitScene.open(…)  — kitScene keeps ONE layer: open() first runs kitScene.close(true) on whatever is current (the ring's .kscn.kring included);
   (b) kitScene.close(…) — closes the current layer whoever owns it (a ring opened by kitScene is that layer);
   (c) a direct remove of a ring layer (R.L.remove / .kscn removal), kitRing.close / kitRingItem close;
   (e) scene handle closes Sc.close(…) / the handle's own close (S0.close, jkitsel): RV-E2-94 F1 — a stale handle must close only its own layer;
   (d) the jdayq pull / unseat paths that destroy the encounter view (dqPull, dqUnseat, dqRingBack) and the jkring dfHasFig wrapper.
   For each: file:line, the enclosing function, and whether the line itself knows the ring (mentions kitRing / CUR / kring / dqRingOwn) — «no» = a candidate
   for the fix plan. Static only (no browser). usage: node dev/test/kring-scene-scan.js [buildDir]   prints a table + counts; exit 0 (a census, not a gate). */
const fs=require('fs'),path=require('path');
const DIR=path.resolve(process.argv[2]||path.join(__dirname,'../build'));
const files=fs.readdirSync(DIR).filter(f=>/^j.*\.js$/.test(f)&&f!=='all.js').sort();
const PATS=[['a','kitScene\\.open\\('],['b','kitScene\\.close\\('],['c','\\bR\\.L\\.remove\\(|kitRing\\.close\\(|kitRingItem\\.close\\('],['d','function dqPull\\b|function dqUnseat\\b|function dqRingBack\\b|dfHasFig=window\\.dfHasFig=function'],['e','\\bSc\\.close\\(|\\bS0\\.close\\(']];
const rows=[];
for(const f of files){const L=fs.readFileSync(path.join(DIR,f),'utf8').split('\n');let fn='';
 L.forEach((line,i)=>{const m=line.match(/(?:^|\s)function\s+([A-Za-z0-9_$]+)\s*\(|^\s*(?:async\s+)?([A-Za-z0-9_$]+)\s*\([^)]*\)\s*\{/);if(m)fn=m[1]||m[2]||fn;
  for(const [k,re] of PATS){const R=new RegExp(re,'g');let x;while((x=R.exec(line))){if(/^\s*(\/\*|\*|\/\/)/.test(line))break;
   const ctx=line.slice(Math.max(0,x.index-160),x.index+160);const knows=/kitRing|\bCUR\b|kring|dqRingOwn|dqRingEl/.test(ctx);
   rows.push({k,at:`${f}:${i+1}`,fn,knows,txt:line.slice(Math.max(0,x.index-50),x.index+70).replace(/\s+/g,' ')});}}})}
const KIND={a:'opens a kitScene (evicts the current layer)',b:'closes the current kitScene',c:'removes / closes a ring layer',d:'pull / unseat / ring figure claim',e:'scene HANDLE close (Sc.close / S0.close — the owner closes later: must close ITS layer only)'};
console.log('| kind | where | function | knows the ring here | code |\n|---|---|---|---|---|');
for(const r of rows)console.log(`| ${r.k} ${KIND[r.k]} | ${r.at} | ${r.fn} | ${r.knows?'yes':'**no**'} | \`${r.txt.replace(/\|/g,'¦')}\` |`);
const by=k=>rows.filter(r=>r.k===k);console.log(`\ncounts: ${Object.keys(KIND).map(k=>`${k} ${by(k).length} (${by(k).filter(r=>!r.knows).length} not ring-aware)`).join(' · ')}`);
