#!/usr/bin/env python3
"""D-S6 family scan (law 11): every witness-deed road (deedAdd of wthreat / wbribe / wkill) and every face printer of it
(covWitOpts row line, covHint door-card hint, the PEND.door «wit» wrapper's kit ton, NPC covNpcTurn / her RCVK.witBribe).
Prints each site with: sure (deed written on every try) or outcome (deed only on success), and where its Đức sits on the face.
usage: python3 dev/tools/wit-face-scan.py   (run from the repo root; reads dev/build/j*.js, never all.js)"""
import re,glob,os
SRC=sorted(f for f in glob.glob('dev/build/j*.js') if not f.endswith('all.js'))
pat=re.compile(r'deedAdd\([^,]+,"(wthreat|wbribe|wkill)"|covWitOpts\(|covHint\(|covWitDo\(|covWitTon\(|RCVK\.witBribe|function covNpcTurn')
for f in SRC:
    for i,l in enumerate(open(f,encoding='utf-8'),1):
        for m in pat.finditer(l):
            k=m.group(1) or m.group(0)
            seg=l[max(0,m.start()-60):m.end()+140].replace('\n',' ')
            if k in('wthreat','wkill'):kind='SURE (deed before / regardless of the roll)'
            elif k=='wbribe':kind='OUTCOME (deed only when she accepts)'
            else:kind='face / caller'
            print(f'{os.path.basename(f)}:{i}\t{k}\t{kind}\t{seg[:200]}')
