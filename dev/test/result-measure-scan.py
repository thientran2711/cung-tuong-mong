#!/usr/bin/env python3
"""D-RESULT-MEASURE scan (laws 3 + 4 + 11): a RESULT line (text built after the tap: log / return / += / h: …, lexer of face-pace-scan.py)
that names her or another person's stat change «Sủng|Danh|Đức|Tâm cơ|Sắc|Tài ${balSg(E)}» / «±${E}» from a BAL / rule amount E instead of the
measured change (jstatpace spGot / spGotSay, sgStat / sgOf after the tap). FAIL rows:
  RAWRES  such a result site, not in ALLOW (ALLOW = file + amount → why it is not a post-tap result of this amount).
  IDRES   a stat piece printing an amount held in a name (A[0], E.x) within 400 chars after apply / ap67 / apx, no spGot between.
  FMTRES  a result built with fmt(X) / fmtOf(p, X) / q72Fx(X) right after the same X was applied (apply / ap / ap67 / q72Ap / ap6): fmt is the
          pre-tap face printer (pace, title share range, no clamp), not the landed change.
usage: python3 dev/test/result-measure-scan.py [build_dir]   exit 1 on any FAIL"""
import re, sys, os, glob
H = os.path.dirname(os.path.abspath(__file__))
D = sys.argv[1] if len(sys.argv) > 1 else os.path.join(H, '..', 'build')
src = open(os.path.join(H, 'face-pace-scan.py'), encoding='utf8').read(); src = src[:src.index('rows = []')]
g = {'__file__': os.path.join(H, 'face-pace-scan.py')}; exec(compile(src, 'face-pace-scan', 'exec'), g)
LAB = re.compile(r'(Sủng|Danh|Đức|Tâm cơ|Sắc|Tài)(?: năng)?:? (?:\$\{balSg\(|[+\-−]\$\{|\$\{-?)')
RAW = re.compile(r'BAL\.|^-?[A-Z][A-Za-z0-9_]*(\.[\w\[\]]+)+\)?$')
WHY = {
 'FACE: option text shown before the tap (thành / hỏng / có khi / tốn / gain= / fail= …), the face units own it': [
  ('j41.js', 'BAL.sneak.danh'), ('jstagehere.js', 'BAL.sneak.danh'), ('j53.js', 'KTG.'), ('j54.js', 'H54G.'), ('j71.js', 'BAL.rl.j71.danhCRun7'),
  ('j71.js', 'BAL.rl.j71.danhFxFin7'), ('j8.js', 'BAL.rl.j8.danhGo_2'), ('j8.js', 'G.'), ('j95.js', 'BAL.tw.g.accFail'), ('jaudit.js', 'E.danhDeathSentence'),
  ('jhguest.js', 'R.danh'), ('jpet.js', 'BAL.rl.jpet.'), ('jpoison.js', 'P.duc'), ('jpq.js', 'Q.duc'), ('jrcp.js', 'BAL.eff.jrcp.danhLose'), ('jvisit.js', 'V.')],
 'HELP / RULE TEXT: a rule paragraph (base amounts), not a change': [('j20.js', 'BAL.dh.hieu.danhG')],
 'STATUS: a current value, a requirement, an item / overlay description or the kit demo page — no change is named': [
  ('j3.js', 'S.sac'), ('j65.js', 'S.'), ('j70.js', 'L.d'), ('jtsb.js', 'L.d'), ('jrash.js', 'RASH.d'), ('jinv.js', 'IT.'), ('jkc.js', 'BAL.kc2.st.kc.nuPhuTu'),
  ('jkitpage.js', 'G.hh')],
 'HELD: paid through punPlus(p, fx, f) — jaccw may hold the penalty into the punishment record and pay it later; measuring at the line would change the order (listed for the punishment unit)': [
  ('j4.js', 'BAL.eff.j4.danhMonth_4'), ('j8.js', 'BAL.eff.j8.danhVpAccuse'), ('j8.js', 'BAL.eff.j8.danhSearch'), ('j92.js', 'BAL.eff.j92.danhWdRemark'),
  ('j92.js', 'BAL.eff.j92.danhWdAccuse'), ('j92.js', 'BAL.rl.j92.danhWdFrameResolve_2'), ('jdress.js', 'BAL.eff.j92.danhWdAccuse_3'), ('jshelf.js', 'BAL.eff.j8.danhVpAccuse')],
}
def why(f, e):
    for w, L in WHY.items():
        for ff, pre in L:
            if f == ff and (e.lstrip('-').startswith(pre) or (ff == 'jshelf.js' and pre in e)): return w
    return None
def close(s, i):
    d = 1; k = i
    while k < len(s) and d:
        d += {'{': 1, '}': -1}.get(s[k], 0); k += 1
    return s[i:k - 1]
rows = []; allowed = {}
for f in sorted(glob.glob(os.path.join(D, 'j*.js'))):
    b = os.path.basename(f)
    if b == 'all.js': continue
    s = open(f, encoding='utf8').read()
    for i, ln in enumerate(s.split('\n'), 1):
        for m in LAB.finditer(ln):
            if g['kind'](ln, m.start()) != 'result': continue
            e = close(ln, m.end())
            if m.group(0).endswith('balSg('): e = e[:-1] if e.endswith(')') else e
            if not RAW.search(e): continue
            w = why(b, e)
            if w: allowed.setdefault(w, []).append(f'{b}:{i}'); continue
            rows.append(('RAWRES', f'{b}:{i}', f'{m.group(1)} ← {e[:60]}'))
    for m in re.finditer(r'(?<![\w.])(apply|ap67|ap6|q72Ap)\(([\w.]+)\)|(?<![\w.])ap\(([\w.]+),([\w.]+)\)|(?<![\w.])(?:apply|ap67)\(([\w.]+\[\d\])\)', s):
        x = m.group(2) or m.group(4) or m.group(5); rest = s[m.end():m.end() + 1200]
        mm = re.search(r'(?<![\w.])(fmt|fmtOf|q72Fx)\(([\w.]+,)?' + re.escape(x) + r'\)', rest)
        if mm: rows.append(('FMTRES', f'{b}:{s.count(chr(10), 0, m.start()) + 1}', f'{m.group(0)} … {mm.group(0)}'))
    for m in re.finditer(r'(?<![\w.])(?:apply|ap67|q72Ap)\(([^()]{1,40})\)', s):
        rest = s[m.end():m.end() + 500]; mm = re.search(r'(?<![\w.])(?:fmt|fmtOf)\(([^()]{1,40})\)', rest)
        if mm and 'spGotSay' not in rest[:mm.start()] and re.sub(r'[^\w]', '', m.group(1)) and set(re.findall(r'\w+', m.group(1))) <= set(re.findall(r'\w+', mm.group(1))) and not re.fullmatch(r'[\w.]+', m.group(1)) and not re.fullmatch(r'\{bac:[^{}]*\}', m.group(1)):
            rows.append(('FMTRES', f'{b}:{s.count(chr(10), 0, m.start()) + 1}', f'{m.group(0)} … {mm.group(0)}'))
    for m in re.finditer(r'(?<![\w.])(?:apply|ap67|apx)\(', s):
        rest = s[m.end():m.end() + 400]
        mm = re.search(r'(Sủng|Danh|Đức|Tâm cơ|Sắc|Tài) [+\-−]\$\{(?!S\.|p\.)([A-Za-z_]\w*(?:\[\d\]|\.[a-z]\w*))\}', rest)
        if mm and 'spGot' not in rest[:mm.start()]:
            rows.append(('IDRES', f'{b}:{s.count(chr(10), 0, m.start()) + 1}', f'{m.group(0)} … {mm.group(0)}'))
print('## allowed (not a post-tap result of that amount)\n| why | sites |\n|---|---|')
for w, L in allowed.items(): print(f'| {w} | {len(L)}: {", ".join(L)} |')
print('\n| verdict | file:line | text |\n|---|---|---|')
for r in rows: print(f'| {r[0]} | {r[1]} | {r[2].replace("|", "/")} |')
print(f'\nFAIL {len(rows)}'); sys.exit(1 if rows else 0)
