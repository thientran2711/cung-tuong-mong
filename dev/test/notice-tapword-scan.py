#!/usr/bin/env python3
"""NOTICE-ORDER (owner 29/11 ~19:18Z + NO PLAYER WORKAROUNDS 29/11 ~16:45Z, law 11 whole family):
scan every queued card / notice text in dev/build/j*.js for a TAP-INSTRUCTION — the player told where to go and what to tap
(«vào Tư trang, chạm ô Y phục…», «Tư trang › Việc › …», «Muốn khỏi …: vào …»). Such a card must carry the action itself (a button).
Only card / notice sources are scanned (Q.push / pushDil / kitNotice / j67 option text); help pages, mini-game rules and story prose are not.
usage: python3 dev/test/notice-tapword-scan.py [build_dir]   → prints one row per hit; exit 0 (report only)"""
import re, sys, os, glob
D = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), '..', 'build')
TAP = re.compile(r'([Vv]ào (mục )?(Tư trang|Hành trang|Hành sự|Tuần lục|Cài đặt|Dư đồ|Bản đồ|tab)\b[^"`<]{0,40}?(chạm|bấm|chọn|để|›)|Tư trang › [^"`<]{0,40}|[Mm]uốn khỏi[^"`<]{0,20}: vào|[Cc]hạm ô [^"`<]{0,30})')
SRC = re.compile(r'(Q\.(push|unshift)\(|pushDil\(|kitNotice\(|j67:|\bh:`|\bh:")')
rows = []
for f in sorted(glob.glob(os.path.join(D, 'j*.js'))):
    b = os.path.basename(f)
    if b.startswith('jbal') or b == 'all.js':
        continue
    for i, line in enumerate(open(f, encoding='utf-8'), 1):
        code = re.sub(r'/\*.*?\*/', '', line)
        if not SRC.search(code):
            continue
        for m in TAP.finditer(code):
            t = re.search(r'\bt:\s*["`]([^"`]{1,40})', code)
            rows.append((b, i, t.group(1) if t else '?', m.group(0)[:70]))
print(f'{"file:line":<22} {"card":<26} instruction')
for b, i, t, s in rows:
    print(f'{b+":"+str(i):<22} {t:<26} {s}')
print(f'TOTAL {len(rows)} tap-instruction(s) in card / notice text')
