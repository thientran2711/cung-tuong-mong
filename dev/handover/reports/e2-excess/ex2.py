import json,re,sys,collections as C
def load(f):
  R=[]
  for l in open(f):
    try:R.append(json.loads(l))
    except:pass
  return R
def norm(t): return re.sub(r'\d+','#',re.sub(r'\s+',' ',t)).strip()
out={}
for f in sys.argv[1:]:
  name=f.split('/')[-2]
  R=[r for r in load(f) if r['d']!='-' and '/DEAD' not in r['d']]
  # palace period only: from first date with month >=4 of year 1 (after selection)
  ym=lambda d:tuple(map(int,d.split('/')[:2]))
  R=[r for r in R if ym(r['d'])>=(1,4)]
  months=sorted(set(ym(r['d']) for r in R)); nm=len(months)
  weeks=set(tuple(r['d'].split('/')[:3]) for r in R); nw=len(weeks)
  # openings: SHOW rows where the previous SHOW row of same layer class had a different title head, or >8s gap
  last={};opens=[]
  for r in R:
    if not r['k'].startswith('SHOW'):continue
    lay=r['k'];head=norm(r['t'])[:30]
    pv=last.get(lay)
    if not pv or pv[0]!=head and r['w']-pv[1]>1500 or r['w']-pv[1]>8000: opens.append((lay,head,r))
    last[lay]=(head,r['w'])
  lay=C.Counter(o[0] for o in opens)
  tag=C.Counter((o[1].split(' ')[0] if o[1].split(' ')[0].isupper() else '-') for o in opens if o[0] in('SHOW #modal','SHOW .dlg.kpanel'))
  heads=C.Counter(o[1] for o in opens if o[0] in('SHOW #modal','SHOW .dlg.kpanel','SHOW .kne','SHOW .kpop'))
  news=C.Counter(norm(r['t'])[:40] for r in R if r['k']=='newsAdd')
  logs=sum(1 for r in R if r['k']=='log'); kn=C.Counter(norm(r['t'])[:30] for r in R if r['k']=='kitNotice')
  mg=C.Counter(r['t'].split(' ')[1] for r in R if r['k']=='kg82Play')
  print(f'## {name}: palace months {nm} ({months[0]}..{months[-1]}), weeks {nw}')
  print('  layer openings / month:',{k.replace("SHOW ",""):round(v/nm,1) for k,v in lay.most_common(12)})
  print('  modal+panel card tags / month:',{k:round(v/nm,1) for k,v in tag.most_common(12)})
  print('  log/month',round(logs/nm,1),' news/month',round(sum(news.values())/nm,1),' kitNotice/month',round(sum(kn.values())/nm,1))
  print('  minigames total',sum(mg.values()),'per month',round(sum(mg.values())/nm,2),dict(mg))
  print('  top repeated cards (count over life):')
  for h,n in heads.most_common(18): print('    ',n,'|',h)
  print('  top news lines:')
  for h,n in news.most_common(8): print('    ',n,'|',h)
  print('  top kitNotice:')
  for h,n in kn.most_common(6): print('    ',n,'|',h)
