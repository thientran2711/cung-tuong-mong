#!/usr/bin/env python3
"""D-ACCUSE-TIER family scan (law 11): every place that reads a charge's weight for a PENALTY (preview or applied) must read the proof weight
(jcharge chTierAt / chTierBy / chXNow), never the bare charge weight chTier — chTier is allowed only where it sets the NEED (pieces / witnesses),
names the charge's own weight in a cover / door tier map, or is the fallback inside the core itself.
usage: python3 dev/test/accuse-tier-scan.py [build_dir]   exit 1 when a penalty site reads the bare weight."""
import re, sys, os, glob
D = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), '..', 'build')
# (file, regex of the line context) where a bare chTier is the right reader (need / tier map / core fallback)
ALLOW = [
    ('jcharge.js', r'function chNeed\b|function chWitNeed\b|function chTierN\b|function chNameW\b|function chTierAt\b|function chTierBy\b|function chXNow\b|B\.x\|\|chTier'),
    ('jcover.js', r'covSawTier'),            # what a witness saw: the deed's own weight (cover price), not a penalty
    ('jdoor.js', r'DOOR\.chTier'),           # door tier map Nhẹ/Vừa/Nặng of an ACT row (law 2 grouping), not a penalty
    ('jaccw.js', r'function awX\b'),         # fallback when no accuser is known
    ('jcharge.js', r'function chTier\b|a\?chTierBy\(a,t,c\):chTier\(t,c\)'),  # its own definition / the no-holder fallback of chPunTxt
    ('j30.js', r'chTier\(S,"tt"\)==="tu"'),  # tử tội comes only from a real tuDeed, never from a count (BAL.charge.more.top)
]
rows, bad = [], 0
for f in sorted(glob.glob(os.path.join(D, 'j*.js'))):
    fn = os.path.basename(f)
    for i, line in enumerate(open(f, encoding='utf-8'), 1):
        for m in re.finditer(r'\b(chTier|chTierBy|chTierAt|chXNow|chPunTxt|chBackTxt|chPunish|chConfess|chLie)\(', line):
            k = m.group(1)
            ctx = line[max(0, m.start() - 160):m.end() + 60]
            if k == 'chTier':
                ok = any(fn == a and re.search(r, line) for a, r in ALLOW) or re.search(r'chNeed|need\[|\.need|wit\.need', ctx)
                kind = 'need/map' if ok else 'PENALTY READS BARE WEIGHT'
            elif k in ('chTierBy', 'chTierAt', 'chXNow'):
                ok, kind = True, 'proof weight (core)'
            elif k == 'chPunTxt':
                ok = bool(re.search(r'chPunTxt\([^()]*,[^()]*,[^()]*', line[m.start():m.start() + 80])) or fn in ('jcharge.js',) or 'chPunTxt(S,"vp")' in line
                kind = 'preview with holder/weight' if ok else 'preview WITHOUT holder (bare weight)'
            else:
                ok, kind = True, 'applies (weight from CHX / arg)'
            rows.append((fn, i, k, kind, ok))
            if not ok: bad += 1
seen = set()
print('| file:line | call | reads |')
print('|---|---|---|')
for fn, i, k, kind, ok in rows:
    key = (fn, i, k)
    if key in seen: continue
    seen.add(key)
    print(f'| {fn}:{i} | {k} | {kind}{"" if ok else "  ✗"} |')
print(f'\naccuse-tier-scan: {len(seen)} call sites, {bad} reading the bare weight for a penalty')
sys.exit(1 if bad else 0)
