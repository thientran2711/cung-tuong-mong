/* text-hygiene-mutation.js — mutation proof for dev/test/text-hygiene.js --static (F-G4-HYG-2): every planted leak MUST fail, every clean control MUST pass.
   usage: node dev/test/text-hygiene-mutation.js   (exit 1 when a mutation slips through or a control is flagged) */
'use strict'; const fs = require('fs'), os = require('os'), path = require('path'), cp = require('child_process');
const GATE = path.join(__dirname, 'text-hygiene.js'), BUILD = path.join(__dirname, '..', 'build');
const CASES = [
  ['title attr leak', 'const a=`<button title="thiếu Phúc duyên undefined">x</button>`;', 1],
  ['alt attr doubled', 'const a=`<img alt="ảnh thiện cảm thiện cảm" src="x.png">`;', 1],
  ['aria-label pct', "const a='<span aria-label=\"Cần 50% Phúc duyên\">x</span>';", 1],
  ['data-why leak', 'const a=`<button data-why="thiếu Phúc duyên (cần ${C}) undefined">x</button>`;', 1],
  ['nested-fragment data-why leak', 'const a=`disabled data-why="thiếu Phúc duyên undefined"`;', 1],
  ['raw ${X} in plain string', "const a='Đề bạt ${name} vào cung';", 1],
  ['clean attrs', 'const a=`<button title="Đề bạt ${n} vào cung" data-why="đã đủ Phúc duyên">x</button>`;', 0],
  ['clean nested data-why', 'const a=`disabled data-why="thiếu Phúc duyên (cần ${C}, có ${p})"`;', 0]];
let bad = 0; const d = fs.mkdtempSync(path.join(os.tmpdir(), 'thm-')); fs.copyFileSync(path.join(BUILD, 'jbal2.js'), path.join(d, 'jbal2.js'));
for (const [name, src, want] of CASES) { fs.writeFileSync(path.join(d, 'jzz.js'), src);
  const r = cp.spawnSync('node', [GATE, '--static', '--build', d], { encoding: 'utf8' }); const failed = r.status !== 0;
  const ok = failed === !!want; if (!ok) bad++; console.log((ok ? 'ok   ' : 'BAD  ') + name + ' → ' + (failed ? 'FAIL' : 'PASS') + (want ? ' (expected FAIL)' : ' (expected PASS)')) }
fs.rmSync(d, { recursive: true, force: true }); console.log(bad ? 'MUTATION FAIL ' + bad : 'MUTATION PASS'); process.exit(bad ? 1 : 0);
