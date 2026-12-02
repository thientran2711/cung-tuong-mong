#!/usr/bin/env python3
"""EV-FACE-SVT-FIX (law 11, RV-D-35 F1): the WHOLE illbuy / illAsk family — every call site of illBuy / illAsk / rcvIllGive / the «illbuy» deed
in dev/build/j*.js (all.js excluded), with the face the player reads before the tap and where the deed + its Đức are written.
usage: python3 dev/tools/illbuy-family-scan.py   (run from the worktree root; prints one row per site)"""
import re,glob,os
PAT=re.compile(r'illBuy\(|illAsk\(|rcvIllGive\(|"illbuy"|illWayLine\(')
rows=[]
for f in sorted(glob.glob('dev/build/j*.js')):
    if os.path.basename(f)=='all.js':continue
    for n,l in enumerate(open(f,encoding='utf-8'),1):
        for m in PAT.finditer(l):
            s=l[max(0,m.start()-60):m.end()+60].replace('\n',' ')
            rows.append((f[10:],n,m.group(0),s))
seen=set()
for f,n,k,s in rows:
    if (f,n,k) in seen:continue
    seen.add((f,n,k));print(f"{f}:{n}\t{k}\t…{s}…")
print(f"SITES {len(seen)}")
