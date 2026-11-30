#!/usr/bin/env python3
"""VOICE-SIEVE inventory (owner OD 30/11 ~14:20Z): list every player-facing notice / scene in dev/build/*.js
(PEND.* dialog cards, Q.push cards, kitNotice lines, pushFront titles) with file:line, title, first text, a
LẶP (repeats) / CHUYỆN (story, one-time) guess and the length of its narration (sentences).  Usage:
  python3 dev/tools/voice-sieve-scan.py [out.tsv]"""
import re,os,sys,glob,html
B=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','build')
STORY_F=re.compile(r'^(j4|jrd_|jstory|jchap|jnroad|jsideq|jreign|jroad|jend|j99succ|jrcv|jroute|jkc|jkcco|jge|jdh)')
REP_T=re.compile(r'thị tẩm|Kính sự phòng|ban thưởng|bổng lộc|thỉnh an|Tin báo|ngự giá|quà|tặng|chợ|đầu tuần|đầu tháng|Thái y|bắt mạch|mua|bán|phạt|Lệ|lệ|hầu thay|trúng độc|thai|Cung nữ|kẻ hầu|thưởng|nhận|soát|Ân|dâng',re.I)
def strip(s):
  s=re.sub(r'\$\{[^{}]*(\{[^{}]*\}[^{}]*)*\}','…',s);s=re.sub(r'<[^>]+>',' ',s);s=html.unescape(s)
  return re.sub(r'\s+',' ',s).strip()
def sents(s):return len([x for x in re.split(r'(?<=[.!?…”])\s+',s) if len(x)>3])
rows=[]
for f in sorted(glob.glob(B+'/*.js')):
  n=os.path.basename(f)
  if n.startswith('all') or n.startswith('j0') and 0:continue
  if n.startswith('all'):continue
  L=open(f,encoding='utf-8').read().split('\n')
  for i,l in enumerate(L,1):
    for m in re.finditer(r'PEND\.([A-Za-z0-9_]+)=',l):
      t=re.search(r'\bt:\s*[`"]((?:<p[^>]*>).*?)[`"]\s*,\s*(?:o:|opts|who|cls)',l[m.end():]+(' '.join(L[i:i+12])))
      rows.append((n,i,'PEND.'+m.group(1),'',strip(t.group(1))[:220] if t else ''))
    for m in re.finditer(r'Q\.(?:push|unshift)\(\{t:\s*"([^"]+)"',l):
      h=re.search(r'\bh:\s*[`"](.*?)[`"]\s*[,}]',l[m.end():])
      rows.append((n,i,'Q.push',m.group(1),strip(h.group(1))[:220] if h else ''))
    for m in re.finditer(r'pushFront\(mkP\("([A-Za-z0-9_]+)"[^)]*\)\s*,\s*"([^"]+)"',l):
      rows.append((n,i,'pushFront',m.group(2),'→ PEND.'+m.group(1)))
    for m in re.finditer(r'kitNotice\(\{[^}]*?line:\s*[`"]([^`"]+)[`"]',l):
      rows.append((n,i,'kitNotice','',strip(m.group(1))[:220]))
out=[]
for n,i,k,t,x in rows:
  kind='CHUYỆN' if STORY_F.match(n) else ('LẶP' if REP_T.search(t+' '+x+' '+k) else 'LẶP?')
  out.append(f"{n}:{i}\t{k}\t{t}\t{kind}\t{sents(x)}\t{x}")
o=sys.argv[1] if len(sys.argv)>1 else '/dev/stdout'
open(o,'w',encoding='utf-8').write('file:line\tkind\ttitle\tLẶP/CHUYỆN\tsentences\tfirst text\n'+'\n'.join(out)+'\n')
from collections import Counter
c=Counter(r.split('\t')[3] for r in out);print(len(out),'entries',dict(c),'· long (>=3 sentences):',sum(1 for r in out if int(r.split('\t')[4])>=3),file=sys.stderr)
