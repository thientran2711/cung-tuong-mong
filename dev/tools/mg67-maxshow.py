import json,re,itertools,sys
d=json.load(open(sys.argv[1] if len(sys.argv)>1 else 'static.json'))
def norm(s):
  s=re.sub(r'^\(\)=>|^A=>','',s.strip());neg=False
  if s.startswith('function '):
    m=re.match(r'function (\w+)\(\)',s);return (m.group(1)+'()',False)
  while s.startswith('!') and not s.startswith('!!'):neg=not neg;s=s[1:]
  if s.startswith('!!'):s=s[2:]
  s=s.replace('(A&&A.n2)','A.n2').replace('(','(').strip()
  m=re.match(r'(.*)(!==|===)(.*)',s)
  if m and '&&' not in s and '||' not in s:
    s=m.group(1)+'=='+m.group(3);neg^= m.group(2)=='!=='
  AL={'thdHocTwo(A)':'A.n2','MATQ()':'qOn()','LMMR()':'(S.srv&&S.srv.risen)','!S.srv&&S.srv.risen':'(S.srv&&S.srv.risen)','S.srv&&S.srv.risen':'(S.srv&&S.srv.risen)'}
  AL.update({'CHU_R()':'(S.srv&&S.srv.risen)'})
  if 'son67()' in s and 'hienAge' in s: s='egKidBig()'
  if s=='mySons().length||egKidBig()': s='KIDX';neg=False
  if s=='mySons().length>0&&!egKidBig()': s='KIDX';neg=True
  if s=='pfO("hopdan")==="thaiy"||RD_FL("pt_tang.trao")': s='HOPDAN'
  if s=='pfO("hopdan")!=="thaiy"&&!RD_FL("pt_tang.trao")': s='HOPDAN';neg=not neg
  s=AL.get(s,s)
  return (s,neg)
res=[]
for x in d:
  atoms=[];W=[]
  for o in x['o']:
    if o['iff']:a,n=norm(o['iff']);
    else:a,n=None,False
    conds=[]
    if a:conds.append((a,n))
    for nd in (o['need'] or []):
      conds.append({'th':('S.thDead',True),'hh':('qOn()',False),'srv':('isSrv',False),'nsrv':('isSrv',True),'kid':('son67',False)}.get(nd,('need:'+nd,False)))
    for c in conds:
      if c[0] not in atoms:atoms.append(c[0])
    W.append(conds)
  best=0;bset=None
  for vals in itertools.product([0,1],repeat=len(atoms)):
    v=dict(zip(atoms,vals));show=[i for i,cs in enumerate(W) if all(v[a]^n for a,n in cs)]
    names=set(x['o'][i]['n'] for i in show)
    if len(names)>best:best=len(names);bset=show
  res.append((x['a'],x['bid'],len(x['o']),best,bset))
import collections
print(collections.Counter(r[3] for r in res))
for r in res:
  if r[3]>3:print(r)
