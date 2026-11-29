#!/usr/bin/env python3
"""kk83-await-scan (law 11 scan for KK83 veil-cap): every place in dev/build that WAITS on a picture (img.decode() / onload) before it
shows or releases something, and whether that wait has a time cap (Promise.race + setTimeout, a setTimeout fallback, or kitDecodeCap).
usage: python3 dev/test/kk83-await-scan.py [build dir]   → table; exit 1 when an `await <img>.decode()` has no cap."""
import re,sys,glob,os
B=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(__file__),'../build')
bad=0;rows=[]
for f in sorted([g for g in glob.glob(os.path.join(B,'*.js')) if os.path.basename(g)!='all.js']):
  for n,l in enumerate(open(f,encoding='utf-8').read().split('\n'),1):
    for m in re.finditer(r'await\s+(?:\(?typeof kitDecodeCap[^;]*|[\w.]+\.decode\(\))|\.decode\(\)\.(?:then|catch)|kitDecodeCap\(',l):
      w=l[max(0,m.start()-400):m.end()+400]
      capped=bool(re.search(r'kitDecodeCap|Promise\.race|setTimeout\(',w))
      blocking=m.group(0).startswith('await')
      if blocking and not capped:bad+=1
      rows.append((os.path.basename(f),n,'await' if blocking else 'then','capped' if capped else ('UNCAPPED-BLOCKING' if blocking else 'uncapped(non-blocking)')))
seen=set()
for r in rows:
  if r[:2] in seen:continue
  seen.add(r[:2]);print('%-14s L%-5d %-6s %s'%r)
print('UNCAPPED blocking awaits:',bad);sys.exit(1 if bad else 0)
