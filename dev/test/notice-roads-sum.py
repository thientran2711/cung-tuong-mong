#!/usr/bin/env python3
"""notice-roads-sum.py — table from notice-roads-pre.js outputs (E2-NOTICE-FIX-4). usage: python3 notice-roads-sum.py <file.json>..."""
import json,sys
print("| life | stages | rank named before edict (tunu samples naming a rank) | «Tú nữ» at home | rank changes (from→to · stage · scenes since the last sample) | seed | kỳ notices (pre-entry / after) | NPC birth → evidence order |")
print("|---|---|---|---|---|---|---|---|")
for f in sys.argv[1:]:
  R=json.load(open(f))['rows'];st=[];
  for r in R:
    if r['k']=='stage':st.append(f"{r['to']}@{r['d']}")
  nm=[r for r in R if r['k']=='name'];tn=[r for r in nm if r['st']=='tunu'];bad=[r for r in tn if r['bad']]
  hm=[r for r in nm if r['st']=='home'];tuh=[r for r in hm if r['tuHome']]
  homeN=sorted({r['nm'].get('rkName','') for r in hm});tuN=sorted({r['nm'].get('rkName','') for r in tn})
  sc=[r for r in R if r['k']=='scene']
  rc=[]
  prev=0
  for r in R:
    if r['k']=='name':prev=r['w']
    if r['k']=='stage' and r.get('from')=='srv' and r.get('to')=='rank':
      n=[s for s in sc if prev-3000<=s['w']<=r['w']+3000];rc.append(f"cung nữ risen · {len(n)} {'/'.join(s['s'][3:] for s in n)}")
    if r['k']=='rank':
      n=[s for s in sc if prev-500<=s['w']<=r['w']+3000]  # scenes since the sample before the change was seen (the 250 ms sampler can lag a busy dawn)
      rc.append(f"{r['from']}→{r['to']} · {r['st']} · {len(n)} {'/'.join(s['s'][3:] for s in n)}")
  seed=[r for r in R if r['k']=='seed']
  ky=[r for r in R if r['k']=='ky'];kpre=[r for r in ky if r['st'] in('home','tunu')]
  ev=[(r['k'],r['w']) for r in R if r['k'] in('birth','evid')]
  bo='; '.join(k for k,_ in ev[:6]) or '-'
  print(f"| {f.split('/')[-1]} | {' → '.join(st)} | {len(bad)}/{len(tn)} {tuN} | {len(tuh)}/{len(hm)} {homeN} | {'<br>'.join(rc) or '-'} | {(seed[0]['from'],seed[0]['to'],seed[0]['npc']) if seed else '-'} | {len(kpre)} / {len(ky)-len(kpre)} | {bo} |")
