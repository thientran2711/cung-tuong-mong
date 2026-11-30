# BUOI-PERF: who forces layout in a buổi turn. usage: python3 buoi-prof-callers.py <x.cpuprofile> [native fn ...]
# For every sample whose leaf is a layout-reading native (getBoundingClientRect, getClientRects, clientWidth ...) the nearest named JS caller gets the time.
import json,sys
from collections import Counter
P=json.load(open(sys.argv[1]));NAT=set(sys.argv[2:]) or {'getBoundingClientRect','getClientRects','get clientWidth','get clientHeight','get scrollHeight','get offsetWidth','get offsetHeight','getComputedStyle','elementFromPoint','get offsetTop','get offsetLeft','get scrollWidth'}
by={n['id']:n for n in P['nodes']};par={}
for n in P['nodes']:
    for c in n.get('children',[]):par[c]=n['id']
c=Counter();tot=Counter()
for i,s in enumerate(P['samples']):
    d=(P['timeDeltas'][i+1] if i+1<len(P['timeDeltas']) else 0)/1000
    fn=by[s]['callFrame']['functionName']
    if fn not in NAT:continue
    tot[fn]+=d;out=[];id=par.get(s)
    while id is not None and len(out)<3:
        cf=by[id]['callFrame']
        if cf['functionName'] and cf['url']:out.append(cf['functionName']+':'+str(cf['lineNumber']+1))
        id=par.get(id)
    c[' < '.join(out)]+=d
print('natives',{k:round(v) for k,v in tot.items()})
for k,v in c.most_common(25):print(round(v),k)
