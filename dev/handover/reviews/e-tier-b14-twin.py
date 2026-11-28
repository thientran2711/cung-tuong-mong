import json,sys,os,collections
WT=sys.argv[1]; sys.path.insert(0,WT+'/dev/tools'); import cseeds_tier as C
T=WT+'/dev/handover/content/thin'
FILES={'j7':['j7seeds.md'],'j68':['j68seeds_%s.md'%x for x in 'abcd'],'j71':['fseeds_a.md','fseeds_b.md'],'wc':['wseeds_a.md','wseeds_b.md']}
BT=[17,20,25,40,45,51,60,70]
def tsuc(bac,rk): return max(6,min(20,round(abs(bac)*16/BT[rk]*1.2)))
def tsucU(bac,rk): return max(6,round(abs(bac)*16/BT[rk]*1.2))
st=collections.Counter(); ex=collections.defaultdict(list); fams=collections.Counter()
for fam,fs in FILES.items():
  F=C.Fam(fam)
  for f in fs:
    for l in open(os.path.join(T,f),encoding='utf-8'):
      l=l.strip()
      if not l.startswith('{'):continue
      r=json.loads(l)
      if not r.get('stances'):continue
      tier=r.get('tier') or 'm'; FX=F.FX[tier]
      ways=[w for w in r['stances'].values() if w.get('gain') is not None]
      bw=[(i,w['loss']['bac']*FX['bac'],w) for i,w in enumerate(ways) if w['loss'].get('bac')]
      if not bw: continue
      st['sets_with_bac']+=1
      if len(bw)>=2: st['sets_2plus_bac']+=1
      for rk in range(8):
        # (a) twins of bạc ways in one set must cost strictly rising Sức by tier
        s=[tsuc(b,rk) for _,b,_ in bw]
        if len(bw)>=2 and any(s[k]>=s[k+1] for k in range(len(s)-1)):
          st['a_rank%d'%rk]+=1; fams[(fam,rk)]+=1
          if len(ex[rk])<6: ex[rk].append(f"{r['id']}[{tier}] bac {[b for _,b,_ in bw]} -> Sức {s}")
        # (b) twin Sức below the Sức it would cost uncapped (cap bites)
        for i,b,w in bw:
          if tsucU(b,rk)>20: st['capbites_rank%d'%rk]+=1
print(dict(sorted(st.items())))
for rk in range(8): print('rank',rk,'examples',ex[rk][:4])
print(sorted(fams.items()))
print('=== (c) non-bạc ladder: every bạc way replaced by its twin; cost (audit scale, real amounts) must rise strictly NHẸ→NẶNG')
AW={'bac':0.1,'suc':0.5}
def cpts(loss,FX):
  v=0
  for k,n in loss.items():
    b=C.base(k); x=FX.get(b,FX.get('rel',0)) if b!='proof' else FX.get('proof',1); v+=n*x*AW.get(b,1)
  return v
res=collections.Counter(); exs=collections.defaultdict(list); fr=collections.Counter()
for fam,fs in FILES.items():
  F=C.Fam(fam)
  for f in fs:
    for l in open(os.path.join(T,f),encoding='utf-8'):
      l=l.strip()
      if not l.startswith('{'):continue
      r=json.loads(l)
      if not r.get('stances'):continue
      tier=r.get('tier') or 'm'; FX=F.FX[tier]
      ways=[w for w in r['stances'].values() if w.get('gain') is not None]
      if not any(w['loss'].get('bac') for w in ways): continue
      ways=sorted(ways,key=lambda w:sum(w['gain'].values()))
      for cap,fn in (('cap',tsuc),('nocap',tsucU)):
        for rk in range(8):
          c=[]
          for w in ways:
            L=dict(w['loss'])
            if L.get('bac'):
              b=L.pop('bac')*FX['bac']; c.append(cpts(L,FX)+fn(b,rk)*0.5)
            else: c.append(cpts(L,FX))
          if any(c[k]>=c[k+1] for k in range(len(c)-1)):
            res[(cap,rk)]+=1
            if cap=='cap': fr[(fam,rk)]+=1
            if cap=='cap' and len(exs[rk])<5: exs[rk].append(f"{r['id']}[{tier}] {[round(x,1) for x in c]}")
for cap in ('cap','nocap'): print(cap,[res[(cap,rk)] for rk in range(8)])
for rk in (0,1,2,3,7): print(rk,exs[rk])
print(sorted(fr.items()))
print('=== (a) by cause: twins of ≥2 bạc ways not strictly rising; cap-caused = would rise uncapped')
cc=collections.Counter(); lst=collections.defaultdict(list)
for fam,fs in FILES.items():
  F=C.Fam(fam)
  for f in fs:
    for l in open(os.path.join(T,f),encoding='utf-8'):
      l=l.strip()
      if not l.startswith('{'):continue
      r=json.loads(l)
      if not r.get('stances'):continue
      tier=r.get('tier') or 'm'; FX=F.FX[tier]
      ways=sorted([w for w in r['stances'].values() if w.get('gain') is not None],key=lambda w:sum(w['gain'].values()))
      bw=[w['loss']['bac']*FX['bac'] for w in ways if w['loss'].get('bac')]
      if len(bw)<2: continue
      for rk in range(8):
        s=[tsuc(b,rk) for b in bw]; u=[tsucU(b,rk) for b in bw]
        flat=any(s[k]>=s[k+1] for k in range(len(s)-1)); uflat=any(u[k]>=u[k+1] for k in range(len(u)-1))
        if flat and not uflat: cc[('cap',rk)]+=1; lst[rk].append(r['id'])
        elif flat: cc[('samebac',rk)]+=1
print('cap-caused per rank',[cc[('cap',rk)] for rk in range(8)]); print('equal bạc in 2 tiers (writer data) per rank',[cc[('samebac',rk)] for rk in range(8)])
open('/home/user/wt/rv/twin-cap-sets.txt','w').write('\n'.join(f"rank{rk}\t{len(lst[rk])}\t{' '.join(lst[rk])}" for rk in range(8)))
