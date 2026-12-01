#!/usr/bin/env python3
"""act-face-sum.py <act-audit.jsonl> [--json out.json] — EV-FACE-NUM law-3 face checks on the doors / act surfaces that
dev/test/act-audit.js taps (OD L2677–2678: Tốn exact amount; Được / Mất / Thành / Bại / Kèm MARKS only; exact numbers only in the
result card + Sổ ghi). Same checks as dev/test/ev-face-num-scan.js (FACE=1), read from the card rows act-audit stores:
  ton-nonum  a Tốn piece names a stat (Bạc, Sức, Danh …) with no number
  raw-out    an outcome row (duoc / mat / thanh / bai / kem) shows a signed number after a stat name («Danh +6»)
  ton-paid   Tốn «Bạc N» / «Sức N» ≠ what the tap took (win run, nothing else changed that stat)
  missing    a stat of hers moved (S.* in d) and no row of the card names it (Tốn included)
Prints counts + the first rows of each; exit 1 when ton-nonum / raw-out / ton-paid / missing > 0 (FAIL list via FACE_FAIL)."""
import json,re,sys,os,collections
src=sys.argv[1];out=sys.argv[sys.argv.index('--json')+1] if '--json' in sys.argv else None
R=[json.loads(l) for l in open(src,encoding='utf-8') if l.strip()]
NM={'S.sung':'Sủng','S.danh':'Danh','S.suc':'Sức','S.bac':'Bạc','S.duc':'Đức','S.sac':'Sắc','S.tai':'Tài','S.tamco':'Tâm cơ','S.mat':'Tai mắt','S.th':'Thái hậu','S.hh':'Hoàng hậu'}
STATW='Bạc|Sức|Danh|Sủng|Đức|Sắc|Tài|Tâm cơ|Tai mắt'
OUTK=('duoc','mat','thanh','bai','kem')
F=[];C=collections.Counter();N=0
for r in R:
    c=r.get('card');d=r.get('d') or {}
    if not c or r.get('run') not in ('win','lose'):continue
    N+=1;tag={'sc':r.get('sc'),'sf':r.get('sf'),'who':r.get('who'),'name':c.get('name'),'run':r.get('run')}
    ton=c.get('ton') or []
    for t in ton:
        for m in re.finditer(r'\b('+STATW+r')\b(?!\s*[\d+\-−])',t):
            if not re.search(r'\d',t[m.end():m.end()+6]):F.append(dict(tag,c='ton-nonum',t=t));break
    for k in OUTK:
        for t in c.get(k) or []:
            if re.search(r'\b('+STATW+r')\s*[+\-−]\s*\d',t):F.append(dict(tag,c='raw-out',row=k,t=t))
    paid={}
    for t in ton:
        for m in re.finditer(r'\b(Bạc|Sức)\s+(\d+)',t):paid['S.bac' if m.group(1)=='Bạc' else 'S.suc']=int(m.group(2))
    txt=' · '.join(' '.join(c.get(k) or []) for k in ('ton','duoc','mat','thanh','bai','kem','note'))
    # EV-FACE-NUM-3 exclusion: a chapter quest («Việc ma ma dặn», jtq14 note → doneCard) the act happens to finish pays its own reward
    # (Bạc +QB, log «Xong việc «…» … Bạc +N», counted by act-audit as q14.bac) — not the act's effect; take it off the Bạc delta
    qbac=0
    q=d.get('q14.bac')
    if isinstance(q,list) and len(q)==2:qbac=q[1]-q[0]
    for k,(a,b) in ((k,v) for k,v in d.items() if k in NM and isinstance(v,list) and len(v)==2):
        try:dv=b-a
        except TypeError:continue
        if k=='S.bac':dv-=qbac
        if not dv:continue
        if k in paid and r.get('run')=='win' and dv<0 and -dv!=paid[k] and b>0:F.append(dict(tag,c='ton-paid',k=k,ton=paid[k],d=dv))
        nm=NM[k]
        if nm not in txt and not (k in ('S.th','S.hh') and re.search(r'thiện cảm|Thái hậu|Hoàng hậu',txt)):F.append(dict(tag,c='missing',k=k,d=dv))
for f in F:C[f['c']]+=1
print(f'act-face-sum: {N} tapped runs · '+' · '.join(f'{k} {C[k]}' for k in ('ton-nonum','raw-out','ton-paid','missing')))
seen=set()
for f in F:
    key=(f['c'],f.get('name'),f.get('k'),f.get('t'))
    if key in seen:continue
    seen.add(key);print('  ',json.dumps(f,ensure_ascii=False)[:260])
if out:json.dump(F,open(out,'w',encoding='utf-8'),ensure_ascii=False,indent=0)
bad=[c for c in os.environ.get('FACE_FAIL','ton-nonum,raw-out,ton-paid,missing').split(',') if C[c]]
sys.exit(1 if bad else 0)
