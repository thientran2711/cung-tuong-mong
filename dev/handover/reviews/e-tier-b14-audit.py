import json,sys,os,glob,collections
WT=sys.argv[1]; sys.path.insert(0,WT+'/dev/tools'); import cseeds_tier as C, cseeds_rise as R
T=os.path.join(WT,'dev/handover/content/thin')
FILES={'j7':['j7seeds.md'],'j68':['j68seeds_%s.md'%x for x in 'abcd'],'j71':['fseeds_a.md','fseeds_b.md'],'wc':['wseeds_a.md','wseeds_b.md'],'j72':['j72seeds_a.md','j72seeds_b.md']}
tot=collections.Counter(); bad=[]
for fam,fs in FILES.items():
  F=C.Fam(fam); c=collections.Counter()
  for f in fs:
    p=os.path.join(T,f)
    if not os.path.exists(p): continue
    for line in open(p,encoding='utf-8'):
      line=line.strip()
      if not line.startswith('{'): continue
      r=json.loads(line); tier=r.get('tier') or 'm'
      if fam=='j72': sets=[(f"{r['id']}#{i}",st['opts']) for i,st in enumerate(r.get('steps') or []) if st.get('t')=='pick']
      elif r.get('stances'): sets=[(r['id'],list(r['stances'].values()))]
      else: sets=[]
      for sid,ways in sets:
        ways=[w for w in ways if w.get('gain') is not None]
        if len(ways)<2: c['lt2']+=1; continue
        c['sets']+=1
        if len(ways)>3: c['CAP']+=1; continue
        kinds=[(frozenset(C.base(k) for k in w['gain']),frozenset(C.base(k) for k in w['loss'])) for w in ways]
        if len(set(kinds))<len(kinds): c['MERGE']+=1; bad.append((sid,'MERGE'))
        steps=[(sum(w['gain'].values()),sum(w['loss'].values())) for w in ways]
        if fam!='j72' and sorted(steps)!=[(i+1,i+1) for i in range(len(ways))]: c['STEP']+=1; bad.append((sid,'STEP',steps))
        if any(not w['gain'] or not w['loss'] for w in ways): c['NOGAINLOSS']+=1; bad.append((sid,'gl'))
        if not any('bac' not in w['loss'] for w in ways): c['ALLBAC']+=1; bad.append((sid,'allbac'))
        if R.audit_ok(F,ways,tier): c['OK']+=1
        else: c['FLAT']+=1; bad.append((sid,'FLAT'))
  print(fam,dict(c)); tot.update(c)
print('TOTAL',dict(tot)); print(bad[:30])
