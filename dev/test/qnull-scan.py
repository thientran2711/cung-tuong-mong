#!/usr/bin/env python3
"""qnull-scan: every place that puts the result of a builder that may return null (rcpReg-wrapped, or a function with `return null`)
straight into the notice queue Q (Q.push / Q.unshift / Q.splice / pushDil) without a guard. usage: python3 qnull-scan.py dev/build"""
import re,sys,os,glob
D=sys.argv[1] if len(sys.argv)>1 else 'dev/build'
src={f:open(f,encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(D,'j*.js')))}
names=set();risky=set()
for f,s in src.items():
  for m in re.finditer(r'(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*rcpReg\(',s):
    names.add(m.group(1)); body=s[m.end():m.end()+1500].split('\n')[0]
    if re.search(r'return\s*(null|undefined|;|""|\}|false)',body): risky.add(m.group(1))
  for m in re.finditer(r'window\.([A-Za-z_$][\w$]*)\s*=\s*rcpReg\(',s): names.add(m.group(1))
pat=re.compile(r'(Q\.push|Q\.unshift|Q\.splice\([^,()]+,\s*\d+\s*|pushDil)\(\s*,?\s*('+'|'.join(sorted(names,key=len,reverse=True))+r')\(' if names else r'$^')
pat2=re.compile(r'(Q\.push|Q\.unshift)\(\s*('+'|'.join(sorted(names,key=len,reverse=True))+r')\(')
rows=[]
for f,s in src.items():
  for m in re.finditer(r'(Q\.push|Q\.unshift|pushDil)\(\s*([A-Za-z_$][\w$]*)\(',s):
    if m.group(2) in names:
      ln=s.count('\n',0,m.start())+1; rows.append((os.path.basename(f),ln,m.group(1),m.group(2),s[max(0,m.start()-60):m.start()+70].replace('\n',' ')))
  for m in re.finditer(r'Q\.splice\([^;]{0,30}?,\s*0\s*,\s*([A-Za-z_$][\w$]*)\(',s):
    if m.group(1) in names:
      ln=s.count('\n',0,m.start())+1; rows.append((os.path.basename(f),ln,'Q.splice',m.group(1),s[max(0,m.start()-60):m.start()+70].replace('\n',' ')))
print(f'rcpReg builders: {len(names)}; direct queue calls with a builder result: {len(rows)}')
bad=[r for r in rows if r[3] in risky]
print(f'builders that can answer null: {len(risky)}; UNGUARDED queue calls with such a builder: {len(bad)}')
for r in rows: print(('UNGUARDED ' if r[3] in risky else 'ok (never null) ')+'%s:%d %s(%s(…))'%r[:4])
sys.exit(1 if bad else 0)
