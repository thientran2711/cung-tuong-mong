import json,re,sys,collections
TH=collections.OrderedDict([
 ('preg',r'có thai|hỉ mạch|hỷ mạch|mang thai|sảy thai|hạ sinh|lâm bồn|sinh hạ|thai|sinh con|ra đời|trở dạ'),
 ('ill',r'bệnh|ốm|sốt|cảm lạnh|cảm mạo|thái y|bắt mạch|khỏi hẳn|bình phục|thuốc|ôn dịch|dịch bệnh|lành'),
 ('death',r'qua đời|băng hà|hoăng|tạ thế|chết|quốc tang|để tang|tang lễ|viên tịch|tự vẫn|ban chết|mất rồi|từ trần|thọ chung|an táng'),
 ('rank',r'tấn phong|thăng|giáng|sắc phong|lễ sắc|biếm|hạ bậc|phong hiệu|tấn vị|phong làm|lên bậc|xuống bậc|phục vị'),
 ('lanhcung',r'lãnh cung'),
 ('trial',r'tố cáo|vu cáo|vu oan|tra xét|tra hỏi|chứng cứ|tang chứng|nhân chứng|cáo giác|luận tội|định tội|xét xử|minh oan|oan|thẩm|hỏi tội|xử tội|phạt'),
 ('theft',r'trộm|mất cắp|đánh cắp|thất lạc|giá họa|lấy cắp'),
 ('contest',r'cuộc thi|khoa thi|thi tài|hội thi|đoạt giải|đứng đầu|bảng vàng|giải nhất|so tài|đấu'),
 ('select',r'tuyển tú|tú nữ|cập kê|xuất giá|ban hôn|kén|nhập cung|tuyển phi'),
])
def norm(t): return re.sub(r'\d+','#',re.sub(r'\s+',' ',t.lower())).strip()
def load(f):
  R=[]
  for l in open(f):
    try:R.append(json.loads(l))
    except:pass
  return R
if __name__=='__main__':
  f=sys.argv[1]; th=sys.argv[2] if len(sys.argv)>2 else None
  rx={k:re.compile(v,re.I) for k,v in TH.items()}
  for r in load(f):
    if r['d']=='-':continue
    if r['k'].startswith('newsAdd') and '(toMe)' not in r['t'] and th!='npc': pass
    hits=[k for k in TH if rx[k].search(r['t'])]
    if th and th not in hits: continue
    print(r['d'],'|',r['k'][:22],'|',r['t'][:220])
