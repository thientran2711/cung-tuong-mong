#!/usr/bin/env python3
"""E2-SUMMONS-2 «quá hạn» sweep (RV-E2-60 item 2, law 3 + law 11): every player-visible «quá hạn» / «coi như từ chối» string in dev/build/*.js.
ORDER family (an order / request / invitation to HER, S.ordQ: jptime, jerr, jsummon) must say what really happens at the deadline (OD L1916:
«Từ chối» with its cost) — through ptLateTxt (the cost from the order's own «Từ chối» row) or the jsummon deadline line («coi như Từ chối — <cost>»).
Every other hit is listed with its matter (another deadline: pawn, debt, exam, chapter …) and is not touched.
usage: python3 dev/test/e2-summons-qh-scan.py [dev/build]   exit 1 when an ORDER-family string does not route its cost."""
import re, sys, os, glob
D = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), '..', 'build')
RX = re.compile(r'quá hạn|coi như từ chối', re.I)
ORDER_FILES = {'jptime.js', 'jerr.js', 'jsummon.js'}
rows, bad = [], 0
for f in sorted(glob.glob(os.path.join(D, 'j*.js'))):
    b = os.path.basename(f)
    if b in ('all.js',):
        continue
    inc = False
    for i, line in enumerate(open(f, encoding='utf-8'), 1):
        was = inc
        # block-comment state at the start of each line (a /* … */ header spans lines)
        t = line
        while True:
            if inc:
                j = t.find('*/')
                if j < 0: break
                inc = False; t = t[j + 2:]
            else:
                j = t.find('/*')
                if j < 0: break
                inc = True; t = t[j + 2:]
        for m in RX.finditer(line):
            ctx = line[max(0, m.start() - 90):m.end() + 70].replace('\n', ' ')
            code = line.lstrip()
            comment = was or code.startswith('/*') or code.startswith('*') or code.startswith('//') or (b in ORDER_FILES and line.find('/*') != -1 and line.find('/*') < m.start() and line.find('*/', line.find('/*')) > m.start())
            if b in ORDER_FILES and not comment:
                if 'ptLateTxt' in ctx or 'coi như Từ chối — ' in ctx or 'coi như Từ chối${' in ctx or 'quá hạn coi như Từ chối${c' in ctx or 'để quá hạn là coi như Từ chối' in ctx:
                    kind = 'ORDER ok (cost routed)'
                elif b == 'jptime.js' and 'Ngươi để lời của' in ctx:
                    kind = 'ORDER mutant-only (BAL.sm.on=0: jsummon handles every deadline first)'
                elif 'Quá hạn không đáp' in ctx:
                    kind = 'ORDER ok (deadline line)'
                else:
                    kind = 'ORDER FAIL (no cost)'; bad += 1
            elif comment:
                kind = 'comment'
            else:
                kind = 'other matter'
            rows.append((b, i, kind, re.sub(r'\s+', ' ', ctx)[:150]))
            break
for r in rows:
    print(f'{r[0]}:{r[1]} | {r[2]} | {r[3]}')
o = [r for r in rows if r[2].startswith('ORDER')]
print(f'\nSCAN: {len(rows)} hits · ORDER family {len(o)} · FAIL {bad}')
print('SCAN PASS' if not bad else 'SCAN FAIL')
sys.exit(1 if bad else 0)
