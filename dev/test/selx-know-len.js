/* selx-know-len.js — the selection (tuyển tú) «know» lines fit ONE Tin báo row (KK76, jselxday G4 whole group; law 4 one core, law 11 whole group).
   Every line the selection hands to kitKnow (selxRes(…, know) / kitKnow({text}) in dev/build/jselx*.js) is a one-line surface: its longest form must be
   ≤ BAL.text.lineMax.resrow (jbal2.js). text-hygiene 'long' only sees lines a robot happened to meet at runtime (it met «Ma ma dặn: Hoàng thượng thích y phục …»
   80 > 70); this scan builds the WORST case of each template from the sources: ${nm} → the longest royal name (selxRoyals), ${w} → the longest TOIL_HK
   phrase (jtoil.js), ${tr…} → the longest chữ trọng (jtrong.js), a two-word join → both, a person name → BAL-free bound NAMEMAX letters.
   usage: node dev/test/selx-know-len.js [dev/build]   (KMUT=1: pretend lineMax.resrow is 60 → must FAIL, proves the scan is not vacuous) */
'use strict';
const fs = require('fs'), path = require('path');
const B = path.resolve(process.argv[2] || path.join(__dirname, '..', 'build'));
const rd = f => fs.readFileSync(path.join(B, f), 'utf8');
const bal = rd('jbal2.js'), m = bal.match(/lineMax:\{([^}]*)\}/); if (!m) { console.log('FAIL lineMax not found'); process.exit(1) }
let MAX = +(/resrow:(\d+)/.exec(m[1]) || [])[1]; if (!MAX) { console.log('FAIL resrow not found'); process.exit(1) }
if (process.env.KMUT) MAX = 60;
const day = rd('jselxday.js');
const royals = [...(/function selxRoyals\(\)[\s\S]*?return \[(.*?)\]\.filter/.exec(day) || [])[1].matchAll(/\["\w","([^"]+)"/g)].map(x => x[1]);
const hk = [...(/const TOIL_HK=\{(.*?)\};/.exec(rd('jtoil.js')) || [])[1].matchAll(/:"([^"]*)"/g)].map(x => x[1]);
const tr = [...rd('jtrong.js').matchAll(/tr:\[([^\]]*)\]/g)].flatMap(x => [...x[1].matchAll(/"([^"]+)"/g)].map(y => y[1]));
const L = a => a.reduce((x, y) => [...y].length > [...x].length ? y : x, '');
const NM = L(royals), W = L(hk), TR = L(tr), NAMEMAX = 20;
if (!NM || !W || !TR) { console.log('FAIL inputs', { NM, W, TR }); process.exit(1) }
/* the know templates: lines pushed to out in selxAskTell / selxHints, the know array of selxRes(…, [`…`]), kitKnow({text:`…`}) */
const fnBody = n => { const i = day.indexOf('function ' + n + '('); if (i < 0) return ''; const j = day.indexOf('\nfunction ', i + 10); return day.slice(i, j < 0 ? undefined : j) };
const T = [];
for (const n of ['selxAskTell', 'selxHints']) for (const x of fnBody(n).matchAll(/`([^`]*)`/g)) T.push([n, x[1]]);
for (const x of day.matchAll(/selxRes\([^;]*?[,?]\[`([^`]*)`\]/g)) T.push(['selxRes know', x[1]]);
for (const x of day.matchAll(/kitKnow\(\{text:`([^`]*)`/g)) T.push(['kitKnow', x[1]]);
const worst = s => s.replace(/\$\{tr\.join\("([^"]*)"\)\}/g, (_, j) => TR + j + TR).replace(/\$\{tr\[\d\]\}/g, TR).replace(/\$\{nm\}/g, NM).replace(/\$\{w\}/g, W)
  .replace(/\$\{[^}]*\?v\.name:"([^"]*)"\}/g, (_, d) => d.length > NAMEMAX ? d : 'X'.repeat(NAMEMAX));
let bad = 0;
console.log(`inputs: resrow ${MAX} · royal «${NM}» · hk «${W}» · trọng «${TR}» · ${T.length} templates`);
if (T.length < 6) { console.log('FAIL too few templates found (' + T.length + '): scan went blind'); process.exit(1) }
for (const [w, s] of T) { const t = worst(s), n = [...t].length; const left = /\$\{/.test(t); const okk = n <= MAX && !left; if (!okk) bad++;
  console.log((okk ? 'ok  ' : 'FAIL') + ` ${n}/${MAX} ${w}: ${t}` + (left ? ' (unresolved ${})' : '')) }
console.log(bad ? `SELX-KNOW-LEN FAIL ${bad}` : `SELX-KNOW-LEN ALL OK ${T.length}`); process.exit(bad ? 1 : 0);
