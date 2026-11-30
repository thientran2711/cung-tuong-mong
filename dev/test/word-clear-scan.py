# WORD-CLEAR (MAIN 210, owner 30/11 ~02:25Z): list every player-visible label (n:/tag:/title/array string) in dev/build/j*.js that starts with a vague verb.
# rep: (a door's art key) is not a label. KEEP list (already names the deed, MAIN 210 table): Dằn mặt…, Hành động (j84 word map), Ra tay đúng lúc / Ra tay (mini-game «Thời cơ» skill + its tap button), «Đối phó nhân chứng» (the new name).
# usage: python3 dev/test/word-clear-scan.py   (prints count<TAB>label<TAB>first file:line)
import re,glob,collections,os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','build'))
V=r'(Xử(?! án| công minh)|Ra tay|Giải quyết|Động thủ|Lo liệu|Xử lý|Xử trí|Hành động|Ra đòn|Xuống tay|Thu xếp|Liệu bề|Dằn mặt|Trừ khử|Đối phó|Ứng phó|Định đoạt)'
lab=re.compile(r'(?:\b(?:n|tag|title|lbl|label|name|go|btn|nm)\s*:\s*|\[\s*|,\s*)(["`])((?:(?!\1).){0,60}?)\1')
seen=collections.OrderedDict()
for f in sorted(glob.glob('j*.js')):
  for i,l in enumerate(open(f,encoding='utf-8'),1):
    for m in lab.finditer(l):
      t=m.group(2)
      if re.match(V,t): seen.setdefault(t,[]).append(f"{f}:{i}")
for t,v in seen.items(): print(f"{len(v)}\t{t}\t{v[0]}")
