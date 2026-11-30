import json,re,collections,sys
d=json.load(open(sys.argv[1]))
for dn,v in d.items():
  best={}
  for r in v['rows']:
    s=r['screen'];k=re.sub(r' @ .*','',s) if s.startswith('chạm') else re.sub(r'^tab rv:.*','tab Hậu cung thẻ phi tần',re.sub(r'^tab staff:.*','tab Cung nhân',re.sub(r'^tab kid:.*','tab kid',s)))
    k=re.sub(r' \(buổi \d\)','',k)
    if k.startswith('Dư đồ'): k='Dư đồ (stage, any place)'
    na=len(set(r.get('actAllTabs') or r['act']))
    key=(na,r['n'])
    if k not in best or key>best[k][0]: best[k]=(key,r)
  print('##',dn,'perr',len(v['perr']))
  for k,((na,n),r) in sorted(best.items(),key=lambda x:(-x[1][0][0],-x[1][0][1])):
    names=list(dict.fromkeys(r.get('actAllTabs') or r['act']))
    tabs=' · '.join('%s %d'%(re.sub(r' \d+/\d+','',t['t']),len(set(t['act']))) for t in r.get('tabs',[]))
    print('%2d act · %2d first view · %3d tappable · %s [%s %s] %s'%(na,len(set(r['act'])),n,k,r['sc'],r.get('who',''),tabs))
    print('    ',' | '.join(re.sub(r'(Tốn|●|Rất v|Khó l|Có cơ|Mong|Vững|Hiểm|Tùy d|Chưa).*','',x) for x in names)[:500])
