#!/usr/bin/env python3
"""WHISPER-TGT law 11 scan: every option card whose title names ONE person (`${X.name}` in an option n:`…`) in dev/build/j*.js.
Classifies where X comes from on that line: AUTO = the game picks the person for her ([0] / .sort(..)[0] / .find( / pick( ), else CONTEXT
(the event's own person, a loop over a list = already a picker). Usage: python3 dev/test/person-card-scan.py [--auto]"""
import re,glob,sys,os
d=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','build')
rows=[]
for f in sorted(glob.glob(d+'/j*.js')):
  for i,l in enumerate(open(f,encoding='utf-8'),1):
    for m in re.finditer(r'n:`([^`]*\$\{([A-Za-z_][\w.]*)\.name\}[^`]*)`',l):
      x=m.group(2).split('.')[-1];pre=l[:m.start()]
      a=re.search(r'(?:const|let|,)\s*'+re.escape(x)+r'\s*=([^;]{0,160})',pre[::-1][:0] or pre)
      src='CONTEXT'
      for am in re.finditer(r'(?<![\w.])'+re.escape(x)+r'\s*=(?!=)([^;]{0,200})',pre):
        s=am.group(1)
        if re.search(r'\[0\]|\.find\(|\bpick\(|sort\([^)]*\)\s*\[0\]',s.split(',')[0] if '=>' not in s.split(',')[0] else s):src='AUTO'
        else:src='CONTEXT'
      if re.search(r'\.map\(\s*\(?'+re.escape(x)+r'\b',pre):src='LIST'
      rows.append((os.path.basename(f),i,src,m.group(1)[:70]))
auto='--auto' in sys.argv
print('| file:line | source | option title |\n|---|---|---|')
for r in rows:
  if not auto or r[2]=='AUTO':print(f'| {r[0]}:{r[1]} | {r[2]} | `{r[3]}` |')
print(f'\n{len(rows)} person-named option titles; AUTO {sum(r[2]=="AUTO" for r in rows)}')
