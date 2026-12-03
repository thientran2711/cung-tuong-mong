#!/usr/bin/env python3
"""D-FACE-PACE scan (laws 3 + 4 + 11, whole family) over dev/build/j*.js.
FAIL rows:
  ZERO    a face prints a paced stat gain raw: balSg(spSee("tamco|danh|sung|duc|th",…)) / `+${SE(…)}` / raw `Tâm cơ +${G.tamco}` —
          the paced number can be 0 («Tâm cơ 0»); a face must use spPart / spGainOr (jstatpace) which drop a 0 piece or name the cap.
  FALLP   an oán FALL («bớt oán») printed through spSee("oan", +n): a fall lands whole, spSee paces it as a rise.
  MISLAB  a liking («quý») printed through the oán pace spSee("oan", …).
  FOLD2   a preview runs its own incident fold (opUpSee / opDnSee) and then spSee (which now runs it too) → the step twice.
  LEAK    a code comment /* … */ inside a template literal (player-visible) on a line this unit touched (D-FACE-PACE).
  D-FACE-PACE-2 (RV-D-45, whole family):
  ZEROREL a paced relation preview printed with balSg (a paced 0 prints «0» / «thiện cảm 0»): balSg(spSee("rel"|"oan", n, holder)),
          balSg(affPreview… / opDnSee…), affSg returning balSg — must read affTxt / aaSay («không đổi»), as the result line.
  RAWREL  a relation face (aaSay(KIT_REL…)) built from a raw BAL relation number (B.rel[…] / BAL.x.rel) with no paced reader on the line
          (affPreview / spSee / aaSee / affSg / spSeeRel) — the real fall runs the ghét fold + day cap + stat-pace.
  CHUNK   pvOanSet rounds a chunk × nết before the pace (Math.round(n*f)) or paces the case total once — live oanAdd paces each chunk unrounded.
  PATH    jstatpace spSee does not hand thiện cảm / oán to the ONE relation peek spSeeRel, or spSeeRel lacks the relMS branch (men / servants:
          msOanAdd / msAffAdd, no stat-pace, as live) — law 1 + law 3.
usage: python3 dev/test/face-pace-scan.py [build_dir]    exit 1 on any FAIL."""
import re, sys, os, glob
D = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), '..', 'build')
R = [
 ('ZERO', re.compile(r'balSg\(spSee\("(tamco|danh|sung|duc|th)",')),
 ('ZERO', re.compile(r'\+\$\{SE\("(danh|th|duc|tamco)"')),
 ('ZERO', re.compile(r'Tâm cơ \+\$\{G\.tamco\}')),
 ('FALLP', re.compile(r'bớt oán \$\{(balAb\()?spSee\("oan",(?!-)')),
 ('MISLAB', re.compile(r'quý ngươi \+?\$\{spSee\("oan"')),
 ('FOLD2', re.compile(r'opUpSee\([^)]*\)[^;]{0,80}(aaSee|spSee)\(|cap\(n\*m[lh]\)')),
 ('ZEROREL', re.compile(r'balSg\(spSee\("(rel|oan)",[^,()]*(\([^()]*\))?[^,()]*,[^()]+\)\)')),
 ('ZEROREL', re.compile(r'balSg\((-?Math\.max\(0,[^;]{0,40})?(affPreview|affPreviewRun|opDnSee)\(')),
 ('ZEROREL', re.compile(r'function affSg\(.*return balSg\(a\)\}')),
 ('CHUNK', re.compile(r'(map\(n=>|n>0\?)Math\.round\(n\*f\)')),
 ('CHUNK', re.compile(r'spSee\("oan",tot\b')),
]
PAT = re.compile(r'BAL\.\w+\.(rel|aff)\b|\bB\.rel\[')
PACED = re.compile(r'affPreview|spSee|aaSee|affSg|spSeeRel')
def leaks(ln):
    """positions of /* that sit inside a template literal (simple JS lexer: strings, templates with ${} nesting)."""
    out = []; st = []; i = 0; n = len(ln)
    while i < n:
        c = ln[i]; top = st[-1] if st else None
        if top in ("'", '"'):
            if c == '\\': i += 2; continue
            if c == top: st.pop()
        elif top == '`':
            if c == '\\': i += 2; continue
            if c == '`': st.pop()
            elif ln.startswith('${', i): st.append('{'); i += 2; continue
            elif ln.startswith('/*', i): out.append(i)
        else:
            if ln.startswith('/*', i):
                j = ln.find('*/', i + 2); i = n if j < 0 else j + 2; continue
            if c in ("'", '"', '`'): st.append(c)
            elif c == '{': st.append('{')
            elif c == '}' and top == '{': st.pop()
        i += 1
    return out
rows = []
for f in sorted(glob.glob(os.path.join(D, 'j*.js'))):
    b = os.path.basename(f)
    if b == 'all.js': continue
    for i, ln in enumerate(open(f, encoding='utf8'), 1):
        for tag, rx in R:
            for m in rx.finditer(ln):
                rows.append((tag, f'{b}:{i}', ln[max(0, m.start() - 40):m.end() + 50].strip()))
        if 'aaSay(KIT_REL.' in ln and PAT.search(ln) and not PACED.search(ln):
            m = ln.index('aaSay(KIT_REL.'); rows.append(('RAWREL', f'{b}:{i}', ln[max(0, m - 60):m + 90].strip()))
        if 'D-FACE-PACE' in ln:
            for p in leaks(ln):
                rows.append(('LEAK', f'{b}:{i}', ln[max(0, p - 50):p + 40].strip()))
sp = os.path.join(D, 'jstatpace.js')
if os.path.exists(sp):
    t = open(sp, encoding='utf8').read()
    if 'return spSeeRel(k,[n]' not in t: rows.append(('PATH', 'jstatpace.js', 'spSee does not hand rel / oán to spSeeRel'))
    m = re.search(r'function spSeeRel\([^\n]*\n(?:[^\n]*\n){0,8}', t)
    if not m or 'relMS(' not in m.group(0): rows.append(('PATH', 'jstatpace.js', 'spSeeRel missing or without the relMS branch'))
print('| verdict | file:line | text |'); print('|---|---|---|')
for r in rows: print(f'| {r[0]} | {r[1]} | {r[2].replace("|", "/")[:150]} |')
print(f'\nFAIL {len(rows)}')
sys.exit(1 if rows else 0)
