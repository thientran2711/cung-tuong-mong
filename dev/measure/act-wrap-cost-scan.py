#!/usr/bin/env python3
"""D-DATA-D-FIX law-11 family scan: every ACT f-wrapper (A0.f=function / ACT[k].f=function) and
every typed stat payment `ap|punPlus|ducAdd(x,{stat:-<literal>})` inside the wrapper text.
Order vs jecon (outer = loads after jecon -> its own pay path skips jecon's priced part).
Files not in the assemble list are reported as 'notbuilt'.
Usage: python3 dev/measure/act-wrap-cost-scan.py [dev/build]"""
import re,sys,os
B=sys.argv[1] if len(sys.argv)>1 else 'dev/build'
s=open(os.path.join(B,'assemble.py')).read()
L=[a or b for a,b in re.findall(r'"(j[a-z0-9_]+)\.js"|\'(j[a-z0-9_]+)\.js\'',s)]
ie=L.index('jecon')
WR=re.compile(r'(?<![\w.])(?:ACT(?:\.\w+|\[[^\]]+\])|[A-Z]\w*)\.f\s*=\s*(?:function|\([^)]*\)\s*=>|\w\s*=>)')
PAY=re.compile(r'(?:\bap|punPlus|ducAdd)\(\s*[a-zA-Z_.]+\s*,\s*\{([a-z]+):\s*-\s*\d+')
rows=[]
allf=sorted(f[:-3] for f in os.listdir(B) if re.match(r'j[a-z0-9_]+\.js$',f) and not f.startswith('jbal'))
for n in allf:
  i=L.index(n) if n in L else -1
  p=os.path.join(B,n+'.js')
  if not os.path.exists(p):continue
  T=open(p,encoding='utf-8').read().split('\n')
  for ln,line in enumerate(T,1):
    if not WR.search(line):continue
    pays=PAY.findall(' '.join(T[ln-1:ln+3]))  # the wrapper line + 3 following lines
    # a wrapper helper (petWrapAct-like) passes its cost via a lambda on later lines: catch the helper's callers too
    rows.append((n,ln,'notbuilt' if i<0 else 'outer' if i>ie else ('jecon' if i==ie else 'inner'),len(pays),','.join(pays)))
  # helper callers: name(..."k",a=>{...ap(a,{stat:-N})})
  for ln,line in enumerate(open(p,encoding='utf-8'),1):
    m=re.match(r'\s*(\w*Wrap\w*)\(\s*"(\w+)"',line)
    if m:
      pays=PAY.findall(line)
      rows.append((n,ln,('notbuilt' if i<0 else 'outer' if i>ie else 'inner')+':helper '+m.group(1)+' '+m.group(2),len(pays),','.join(pays)))
print('| file:line | order vs jecon | typed pays | stats |\n|---|---|---|---|')
for r in rows:print(f'| {r[0]}:{r[1]} | {r[2]} | {r[3]} | {r[4]} |')
print('TYPED-IN-WRAPPER',sum(1 for r in rows if r[3]))
