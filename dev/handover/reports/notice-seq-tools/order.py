#!/usr/bin/env python3
# notice order table from a robot notice.jsonl (notice-log.js rows). usage: order.py <run-dir>...
import json,re,sys
RK=['Hoàng quý phi','Quý phi','Phi','Tần','Quý nhân','Thường tại','Đáp ứng']
RKR='|'.join(RK)
def load(f):
  R=[]
  for l in open(f):
    try:R.append(json.loads(l))
    except:pass
  return R
for d in sys.argv[1:]:
  R=load(d+'/notice.jsonl');T=[r.get('t','') for r in R]
  ent=next((i for i,t in enumerate(T) if 'Tin sắc phong' in t),None)
  pre=R[:ent] if ent is not None else R
  # 1 rank shown before the entry edict: «Tú nữ <rank>», «thỉnh an <rank> tiểu chủ», a rank scene (giáng/tấn phong) before the edict
  bad=[(i,r['k'],m.group(0)) for i,r in enumerate(pre) for m in [re.search(r'Tú nữ (%s) |thỉnh an (%s) tiểu chủ|Bị giáng xuống|Từ (%s) xuống'%(RKR,RKR,RKR),r.get('t',''))] if m]
  # 2 first rows after the edict
  aft=[(r['k'],r.get('t','')[:70]) for r in R[ent:ent+3]] if ent is not None else []
  # 3 her first promotion: the scene / card vs the text
  pro=next((i for i,t in enumerate(T) if re.search(r'(Ngươi|ngươi) (được )?tấn phong|Thánh chỉ.*tấn phong',t) and (ent is None or i>ent)),None)
  # 4 an NPC birth: birth line vs evidence lines of the same day
  bi=next((i for i,r in enumerate(R) if r['k']=='log' and re.search(r'sinh hạ|hạ sinh|lâm bồn',r.get('t','')) and not r.get('t','').startswith('Ngươi')),None)
  ev=[i for i,r in enumerate(R) if r['k']=='log' and 'có thêm chứng cứ' in r.get('t','') and bi is not None and r.get('d','').split('/')[:3]==R[bi].get('d','').split('/')[:3]]
  # 5 pregnancy: bloom («Có tin vui») vs the Thái y finding
  bl=[i for i,t in enumerate(T) if 'Có tin vui' in t];ty=[i for i,t in enumerate(T) if re.search(r'Thái y.*(hỉ mạch|hỷ mạch|có thai|long thai)',t)]
  last=R[-1].get('d','') if R else ''
  print(f"## {d.rstrip('/').split('/')[-1]}  rows {len(R)} · last day {last}")
  print(f"- entry edict «Tin sắc phong» at row {ent}; rank named before it: {len(bad)} {bad[:4]}")
  print(f"- after the edict: {aft}")
  print(f"- her first promotion text at row {pro}: {T[pro][:120] if pro is not None else '-'}")
  print(f"- NPC birth line at row {bi}: {T[bi][:100] if bi is not None else '-'} · same-day evidence rows {ev} ({'AFTER' if ev and all(e>bi for e in ev) else 'BEFORE' if ev else '-'})")
  print(f"- pregnancy bloom rows {bl[:3]} · Thái y finding rows {ty[:3]}")
