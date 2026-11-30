#!/usr/bin/env python3
"""season-truth-scan (review/story-truth-fix, MAIN 213 30/11; law 6 real world + law 11 whole group):
every player-visible scene line that names a SEASON or a WEATHER must follow the season / weather the game really tracks
(SEASON[S.month-1] in j1.js, S.wx in j12/jwxk) — never a fixed «mưa xuân» on any night.
Scans the j68 composed seeds (j68sd.js: text + needs.month / needs rain|snow) and every other player-text literal in dev/build/j*.js.
usage: python3 dev/test/season-truth-scan.py [build_dir] [--list]   exit 1 on a seed whose season words do not match its month gate."""
import re,json,sys,os,glob
B=sys.argv[1] if len(sys.argv)>1 and not sys.argv[1].startswith('-') else os.path.join(os.path.dirname(__file__),'..','build')
LIST='--list' in sys.argv
SEA_M={'Xuân':{1,2,3},'Hạ':{4,5,6},'Thu':{7,8,9},'Đông':{10,11,12}}
W=r'(?<![\wÀ-ỹ])'
SEA_RX={
 'Xuân':W+r'(mùa xuân|(?:đêm|ngày|chiều|sáng|trưa|tiết|gió|mưa|nắng|trời|hoa|đầu|cuối) xuân|xuân này|hoa đào bay)(?![\wÀ-ỹ])',
 'Hạ':W+r'(mùa hạ|mùa hè|(?:đêm|ngày|chiều|trưa|nắng|gió|tiết|trời) (?:hè|hạ)|ve kêu|oi nồng|oi bức|oi ả)(?![\wÀ-ỹ])',
 'Thu':W+r'(mùa thu|(?:đêm|trăng|gió|mưa|lá|chiều|tiết|sáng|ngày|trời) thu|heo may|lá phong)(?![\wÀ-ỹ])',
 'Đông':W+r'(mùa đông|(?:đêm|ngày|tiết|chiều|sáng|trời) đông|tuyết|băng giá|giá rét|rét buốt|sương giá|gió bấc)(?![\wÀ-ỹ])'}
WX_RX=W+r'(mưa|tuyết|giông|sấm)(?![\wÀ-ỹ])'
def seas(t):return {k for k,r in SEA_RX.items() if re.search(r,t,re.I)}
fail=[];rows=[]
# A. composed seeds (j68 / j72 / j7): season words in the player text must sit inside the seed's month gate (or a snow need = Đông)
SEEDS=['j68sd.js','j72sd.js','j7sd.js']
SKIP={'id','type','fam','tag','src','tone','tier','a','slug','m','kind','clue','trace','owner','om','at','sk','odds'}
def strs(o,k=None):
 if isinstance(o,str):return [] if k in SKIP else [o]
 if isinstance(o,dict):return [s for kk,v in o.items() if kk not in('src','needs','roles') for s in strs(v,kk)]
 if isinstance(o,list):return [s for v in o for s in strs(v,k)]
 return []
def gate(r):
 mo=set((r.get('needs') or {}).get('month') or [])
 rn=set()
 for v in (r.get('roles') or {}).values():
  n=v.get('need') if isinstance(v,dict) else None
  rn.update(n if isinstance(n,list) else [n])
 if 'snow' in rn:mo=(mo or SEA_M['Đông'])&SEA_M['Đông']
 return mo
NOT_SKY=set(json.load(open(os.path.join(os.path.dirname(__file__),'season-truth-known.json'),encoding='utf-8')).get('notSky',[])) if os.path.exists(os.path.join(os.path.dirname(__file__),'season-truth-known.json')) else set()
fam_mo={}
for fn in SEEDS:
 src=open(os.path.join(B,fn),encoding='utf-8').read()
 arr=json.loads(re.search(r'=\s*(\[.*\])\s*;?\s*$',src,re.S).group(1))
 for r in arr:
  if r.get('type')=='open':continue
  fam_mo.setdefault((fn,r.get('fam')),[]).append(gate(r))
 for r in arr:
  ss=seas(' '.join(strs(r)))
  if not ss or r['id'] in NOT_SKY:continue
  mo=gate(r);allow=set().union(*[SEA_M[x] for x in ss])
  if r.get('type')=='open':
   # an opener joins a comp of its family only when the comp's months sit inside the opener's months (j68cV)
   om=set((r.get('needs') or {}).get('month') or [])
   ok=bool(om) and om<=allow
  else:ok=bool(mo) and mo<=allow
  rows.append((fn,r['id'],r.get('type'),'/'.join(sorted(ss)),sorted(mo) or '-','ok' if ok else 'MISMATCH'))
  if not ok:fail.append(r['id'])
# B. other player-text literals with a season / weather word (listed for review; the night lines are the fixed family)
lit=re.compile(r'"((?:[^"\\\n]|\\.){8,})"|`((?:[^`\\]|\\.){8,}?)`')
for f in sorted(glob.glob(os.path.join(B,'j*.js'))):
 n=os.path.basename(f)
 if n in SEEDS or n.startswith('all'):continue
 for i,line in enumerate(open(f,encoding='utf-8'),1):
  for m in lit.finditer(line):
   s=m.group(1) or m.group(2) or ''
   if not re.search(r'[À-ỹ]',s):continue
   ss=seas(s);wx=re.search(WX_RX,s,re.I)
   if ss or wx:rows.append((n,i,'lit','/'.join(sorted(ss)) or '-', 'wx:'+wx.group(1) if wx else '-', s[:90]))
if LIST:
 for r in rows:print(' | '.join(str(x) for x in r))
print(f'season-truth-scan: {len(rows)} lines with a season/weather word · j68 seeds out of their month gate: {len(fail)}'+(f' ({", ".join(fail[:12])})' if fail else ''))
sys.exit(1 if fail else 0)
