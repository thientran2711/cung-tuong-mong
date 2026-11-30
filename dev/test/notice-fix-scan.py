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
# r3 law 11: every RAW rank reader (RANKS[<x>.rank].n written in place) by its enclosing function; WRAPPED = jnseq nsPre names «Tú nữ» before the edict
J=open(os.path.join(B,'jnseq.js'),encoding='utf-8').read();WR=set(re.findall(r'W\("(\w+)"',J))
R=[]
for f in sorted(glob.glob(os.path.join(B,'j*.js'))):
    n=os.path.basename(f)
    if n=='all.js':continue
    fn='?'
    for i,l in enumerate(open(f,encoding='utf-8'),1):
        for m in re.finditer(r'function\s+(\w+)\s*\(|(\w+)\s*=\s*function\s*\(',l):
            fn=m.group(1) or m.group(2)
        for m in re.finditer(r'RANKS\[[^\]]*\.rank[^\]]*\]\.n',l):R.append((n,i,fn))
fs={};[fs.setdefault((r[0],r[2]),[]).append(r[1]) for r in R]
print('\n| file | function | raw rank reads | before-edict name |\n|---|---|---|---|')
for (n,fn),L in sorted(fs.items()):print(f'| {n} | {fn} | {len(L)} (L{L[0]}) | {"WRAPPED «Tú nữ»" if fn in WR else "-"} |')
w=sum(1 for k in fs if k[1] in WR)
print(f'\nrank-reader scan: {len(R)} raw reads in {len(fs)} functions; {w} wrapped by nsPre ({", ".join(sorted(WR))})')
