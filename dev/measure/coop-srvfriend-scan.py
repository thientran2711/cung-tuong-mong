#!/usr/bin/env python3
"""B r6 (law 11, law 6c): every co-op RECEIVER card that names the giver by her seat key (mkP("<pid>",{f:...}) in jcoop*.js)
and resolves her through byKey / RV (rivals only) — a SERVANT friend (buildFriendSrv: in a consort's staff) is not found there.
Prints one row per (pid, pusher) with whether PEND[pid] resolves by byKey and whether jcoopworld giftFrom covers it."""
import re,glob,os,sys
d=os.path.join(sys.argv[1],'dev','build') if len(sys.argv)>1 else os.path.join(os.path.dirname(__file__),'..','build')
src={os.path.basename(f):open(f,encoding='utf-8').read() for f in glob.glob(d+'/j*.js')}
cov=set()
m=re.search(r'for\(const k of \[([^\]]*)\]\)if\(typeof PEND\[k\]==="function"\)PEND\[k\]=giftFrom',src.get('jcoopworld.js',''))
if m:cov=set(re.findall(r'"(\w+)"',m.group(1)))
rows=[]
for fn,t in sorted(src.items()):
  if not fn.startswith('jcoop'):continue
  for mm in re.finditer(r'mkP\("(\w+)",\{[^}]*\bf:',t):
    pid=mm.group(1);ln=t.count('\n',0,mm.start())+1
    defs=[(f2,t2.count('\n',0,x.start())+1,x.group(0)) for f2,t2 in src.items() for x in re.finditer(r'PEND\.'+pid+r'=[^;]{0,120}',t2)]
    by=[f'{f2}:{l}' for f2,l,txt in defs if 'byKey(p.f)' in txt]
    rows.append((pid,f'{fn}:{ln}',', '.join(by) or '-','covered' if pid in cov else 'NOT covered'))
# cards the giftin chain redirects to (jpoison food → pgin)
for f2,t2 in src.items():
  for x in re.finditer(r'return PEND\.(\w+)\(\{f:p\.f',t2):rows.append((x.group(1),f'{f2}:{t2.count(chr(10),0,x.start())+1} (redirect from giftin)','byKey' if 'byKey(p.f)' in ''.join(re.findall(r'PEND\.'+x.group(1)+r'=[^;]{0,120}',''.join(src.values()))) else '-','covered' if x.group(1) in cov else 'NOT covered'))
print('| card | pushed / redirected at | resolves giver by byKey(p.f) | servant friend |')
print('|---|---|---|---|')
for r in rows:print('| '+' | '.join(r)+' |')
bad=[r for r in rows if r[2]!='-' and r[3]!='covered']
print(f'TOTAL {len(rows)} rows, {len(bad)} not covered');sys.exit(1 if bad else 0)
