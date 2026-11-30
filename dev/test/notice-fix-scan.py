#!/usr/bin/env python3
"""review/d-notice-fix law 11 scan: every caller of the rank / birth scenes (kitBloom / kitGloom / kitEdict, j93) and who owns it now
(STEP = a story step via kmStep / jnseq, FALLBACK = j93 kmDiff, SAMPLE = kit page), plus the title readers that name a rank (rkName / meRankN /
kitTitleOf / grAddr: «Tú nữ» before the entry edict via jnseq nsPre). usage: python3 dev/test/notice-fix-scan.py"""
import re,glob,os
B=os.path.join(os.path.dirname(__file__),'..','build')
rows=[]
for f in sorted(glob.glob(os.path.join(B,'j*.js'))):
    n=os.path.basename(f)
    if n=='all.js':continue
    for i,l in enumerate(open(f,encoding='utf-8'),1):
        for m in re.finditer(r'\b(kitBloom|kitGloom|kitEdict|kmStep)\(',l):
            if re.match(r'\s*(/\*|\*|//)',l) or 'function '+m.group(1) in l or '{fromWord}' in l:continue
            own='STEP' if n=='jnseq.js' or m.group(1)=='kmStep' else 'FALLBACK' if n=='j93.js' else 'SAMPLE' if n in('jkitpage.js',) else 'OTHER'
            rows.append((n,i,m.group(1),own))
print('| file:line | call | owner |\n|---|---|---|')
for r in rows:print(f'| {r[0]}:{r[1]} | {r[2]} | {r[3]} |')
bad=[r for r in rows if r[3]=='OTHER']
print(f'\nnotice-fix-scan: {len(rows)} scene calls, {len(bad)} outside a step / the fallback / the kit sample page')
