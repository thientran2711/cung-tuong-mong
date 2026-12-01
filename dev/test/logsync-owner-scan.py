#!/usr/bin/env python3
"""E2-LOGSYNC-FAMILY static scan (law 11): every builder that prints a stat token next to ANOTHER person's name.
usage: python3 dev/test/logsync-owner-scan.py [dev/build] [--all]
A stat token = «Sủng|Danh|Sắc|Tài|Tâm cơ|Đức|Bạc|Sức|Ân tình|Tai mắt» + a signed number / «a → b», or a printer of such tokens
(fmt / pz7 / statTxt / sgStat / plainFx …). A template literal that holds a token AND another person's name (${x.name}, NM(),
wdNm(), Nm(), npwNm() …) is a candidate: the Sổ ghi (jlogsync) would read its number as HERS unless the builder marks it
with the owner marker (j1 lwOf(p,…) / lwOther(…) / sgOf(p,…) → U+2063 before the stat word).
Classes: MARKED (inside lwOf / lwOther, or the literal itself calls them) · FACE (a pre-tap face «thành: / hỏng: / tốn: …»:
never a Sổ ghi line, jlogsync never reads it) · HERS (the literal names her «ngươi»: the token is her own change, read on
purpose) · OPEN (a result / log text left unmarked — every OPEN row is listed in the
report with why it is hers). Exit 0; prints a count line and the OPEN rows (--all: every row)."""
import re,glob,sys,os
B=sys.argv[1] if len(sys.argv)>1 and not sys.argv[1].startswith('--') else os.path.join(os.path.dirname(__file__),'..','build')
ALL='--all' in sys.argv
def tend(s,i):
  i+=1
  while True:
    c=s[i]
    if c=='\\':i+=2;continue
    if c=='`':return i+1
    if c=='$' and s[i+1]=='{':
      i+=2;d=1
      while d:
        c=s[i]
        if c=='`':i=tend(s,i);continue
        if c in '"\'':
          q=c;i+=1
          while s[i]!=q:i+=2 if s[i]=='\\' else 1
          i+=1;continue
        if c=='{':d+=1
        elif c=='}':d-=1
        i+=1
      continue
    i+=1
LB=r'(?:Sủng|Danh|Sắc|Tài|Tâm cơ|Đức|Bạc|Sức|Ân tình|Tai mắt)'
TOK=re.compile(r'(?<![\w\d⁣])'+LB+r'(?: (?:của )?(?:ngươi|ta))?:?\s*(?:[+\-−]?\s*(?:\$\{|\d)|đã đầy|chạm đáy)')
PRN=re.compile(r'\$\{(?:fmt|fx6|plainFx|kinvPlain|pz7|dTxt|fxT|bTxt|statTxt|sgStat)\(')
NAME=re.compile(r'\$\{[^{}]*(?:\.name\b|\.n\}|NMc?\(|\bnm\b|nm\(|Nm\(|wdNmC?\(|tsbNm|awNm|kitName|rtVn|NM7|npwNm|pqWho|chWho|fxWho|eaShort|A0\}|T0\})')
FACE=re.compile(r'thành:|hỏng:|tốn:|kèm:|được:|mất:|\bword\(|lộ ra thì|cần |Cần ')
rows=[]
for f in sorted(glob.glob(os.path.join(B,'j*.js'))):
  if re.search(r'/jbal',f):continue
  s=open(f,encoding='utf-8').read();i=0
  while True:
    i=s.find('`',i)
    if i<0:break
    try:e=tend(s,i)
    except Exception:i+=1;continue
    lit=s[i:e]
    if (TOK.search(lit) or PRN.search(lit)) and NAME.search(lit):
      ln=s.count('\n',0,i)+1;pre=s[max(0,i-40):i]
      if re.search(r'lw(?:Of\([^,()]*,|Other\()\s*$',pre) or re.search(r'lw(?:Of|Other)\(',lit) or (re.search(r'sgOf\(',lit) and not re.search(r'Danh|Đức|Bạc|Sức|Sắc|Tài',re.sub(r'\$\{sgOf\([^{}]*\)\}','',lit))):cls='MARKED'
      elif FACE.search(lit):cls='FACE'
      elif re.search(r'(?<!\w)[Nn]gươi(?!\w)',lit):cls='HERS'
      else:cls='OPEN'
      rows.append((cls,os.path.basename(f),ln,re.sub(r'\s+',' ',lit)[:200]))
    i+=1
from collections import Counter
C=Counter(r[0] for r in rows)
print(f"logsync-owner-scan: {len(rows)} literals with another person's name + a stat token · MARKED {C['MARKED']} · FACE {C['FACE']} · HERS {C['HERS']} · OPEN {C['OPEN']}")
for r in rows:
  if ALL or r[0]=='OPEN':print(f"{r[0]}\t{r[1]}:{r[2]}\t{r[3]}")
