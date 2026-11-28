#!/usr/bin/env python3
"""dress-contest-scan (owner 28/11 ~19:02Z: «Bỏ thi mặc đồ theo màu gì đó đi»; DRESS-FIX2) — LUẬT SỬA CẢ NHÓM scan of the removed contest.
usage: python3 dev/measure/dress-contest-scan.py [build dir, default dev/build]
Counts, in the game sources (dev/build/j*.js minus all.js; comments stripped), every CODE reference of the Hội phối đồ contest family:
player words («Hội phối đồ», «Hợp đề», «chủ hội», «Phối đồ»), its functions / data (TS_THEME, ts*Dress*, tsBor*, tsMk*, kidThemes,
luxTheme*), its BAL keys and its schedule. Expected after the removal: only the old-save cleaner (jts tsDressGone + its deserQ filter) and the
kept ptime row/handler «mktspy» (an old save's runner comes home). Exit 1 if anything else is left."""
import re, sys, os, glob
D = sys.argv[1] if len(sys.argv) > 1 else 'dev/build'
FAM = {
  'words': r'Hội phối đồ|phối đồ theo đề|Hợp đề|dò bên chủ hội|"Phối đồ"',
  'code': r'\b(TS_THEME|TS_SLOT|tsTagsFresh|kidThemes|luxTheme\w*|tsDress(?!Gone)\w*|tsNpcDress|tsLuxK|tsBor\w*|tsMk\w*)\b',
  'bal': r'\b(capLo|ctFit|ctShow|ctOver|ctPlainK|ctPlainMin|dressVp|dressTop3|dressSung|dressDanh|tsBorrow|rbSmart)\b|taste\.(theme|season|scout|npc|pts)\b',
  'schedule': r'S\.month===3\|\|S\.month===9|S\.month===4\|\|S\.month===10',
}
ALLOW = [r'TS_DRESS_GONE', r'tsDressGone', r'rk==="tsDress', r'^\s*$']
def strip(s):
    s = re.sub(r'/\*.*?\*/', lambda m: '\n' * m.group(0).count('\n'), s, flags=re.S)
    return re.sub(r'(?<![:"\'\\/])//[^\n]*', '', s)
tot = {k: 0 for k in FAM}; hits = []
for f in sorted(glob.glob(os.path.join(D, 'j*.js'))):
    if f.endswith('all.js'): continue
    for i, l in enumerate(strip(open(f, encoding='utf-8').read()).split('\n'), 1):
        for k, rx in FAM.items():
            for m in re.finditer(rx, l):
                ctx = l[max(0, m.start() - 60):m.end() + 40]
                if any(re.search(a, ctx) for a in ALLOW): continue
                # ctFit is also the kit's own «ctFit» layout word in jkpc/jksize/j79/jk2b/jreveal (not BAL.lux): count only BAL.lux use
                if m.group(0) == 'ctFit' and 'B.ctFit' not in ctx and 'lux' not in ctx: continue
                tot[k] += 1; hits.append(f'{os.path.basename(f)}:{i} [{k}] {ctx.strip()[:140]}')
for h in hits[:60]: print(h)
print('TOTAL', ' · '.join(f'{k} {v}' for k, v in tot.items()), '→', 'CLEAN' if not hits else f'{len(hits)} LEFT')
sys.exit(1 if hits else 0)
