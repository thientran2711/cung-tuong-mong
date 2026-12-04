import re,sys,os,glob
src=open('/home/user/wt/rv46-br/dev/test/face-pace-scan.py',encoding='utf8').read()
pre=src[:src.index('rows = []')]
sys.argv=['x',sys.argv[1]];g={'__file__':'/home/user/wt/rv46-br/dev/test/face-pace-scan.py'};exec(pre,g)
D=sys.argv[1]
LAB2=re.compile(r'(Sủng|Danh|Đức|Tâm cơ|Sắc|Tài) (\+|-|−)\$\{')
LAB3=re.compile(r'(Sủng|Danh|Đức|Tâm cơ|Sắc|Tài) \$\{(?!balSg|spPiece|sgStat)[^}]{1,60}\}')
rows=[]
for f in sorted(glob.glob(os.path.join(D,'j*.js'))):
  b=os.path.basename(f)
  if b=='all.js':continue
  for i,ln in enumerate(open(f,encoding='utf8'),1):
    for tag,rx in (('SIGNTYPED',LAB2),('OTHERNUM',LAB3)):
      for m in rx.finditer(ln):
        o=g['opener'](ln,m.start());ctx=ln[max(0,o-24):o].rstrip() if o>=0 else ''
        if g['FACECTX'].search(ctx) and not g['RESCTX'].search(ctx):
          # skip NPC: «Danh nàng»
          rows.append((tag,f'{b}:{i}',ln[max(0,m.start()-50):m.end()+40].strip()))
from collections import Counter
print(Counter(r[0] for r in rows))
for r in rows[:int(sys.argv[2]) if len(sys.argv)>2 else 60]:print(' | '.join(r)[:230])
