"""sung-mark-scan (law 11, SUNG-MARK owner 30/11 via MAIN 212): list EVERY place in dev/build/j*.js that prints a Sủng number and say how it
reaches the player after review/sung-mark:
  PRINTER  — sgStat / sgOf / sgRange / sgFix / fmt (fx) → j1 sgReal → jsgmark sgSee: sg + the stat pace before the tap, the landed change after
  CARDTXT  — a literal «Sủng ±N» in an option / act text (x, duoc, mat, k rows, kitParse input) → j1 sgTxt rewrites HER rise through sgReal
             (kitParse / kitOptModel / actLineRaw: every card, hint mark, door face)
  NPCTXT   — a literal «nàng / <Tên> Sủng ±N» (someone else's): a FALL is never paced (shown = applied); a RISE must go through sgOf(p, …)
  MEASURED — a measured change (after − before) or «a → b»: printed as it is
  VALUE    — a Sủng level / bar / need («Sủng 40», «cần Sủng 30»), not a change
usage: python3 dev/measure/sung-mark-scan.py [--list]   → summary table; --list prints every site; exit 1 when an NPC literal RISE is left"""
import re,glob,os,sys
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','build')
PR=re.compile(r'\b(sgStat|sgOf|sgRange|sgFix)\(')
LIT=re.compile(r'Sủng(?: ngươi| ta)?\s*(?:\$\{balSg\(|\+\$\{|-\$\{|−\$\{|\$\{|[+\-−]\d)')
VAL=re.compile(r'Sủng\s*\$\{(?:p|v|S|k|row|f|N|x|t|a)\.(?:sung|s)\b|Sủng\s*\$\{Math\.round\([a-z]\.sung|cần Sủng|Sủng\s*\$\{kitNeed|Sủng\s*\$\{(?:b|s0|a)\}|Sủng\s*\$\{kaN|Sủng\s*\$\{AM_FAV|Sủng\s*\$\{RANKS|Sủng\s*\$\{BAL\.st14\.goal|Sủng\s*\$\{N\.sung|Sủng\s*\$\{wkeSign')
NPC=re.compile(r'(nàng|hắn|\$\{[a-z]\.name\}|\$\{NM\([a-z]\)\})\s*Sủng\s*(\+\$\{|\$\{balSg\()')
rows={};left=[]
for f in sorted(glob.glob(os.path.join(D,'j*.js'))):
  b=os.path.basename(f)
  if b in('jsgmark.js',):continue
  for i,l in enumerate(open(f,encoding='utf-8'),1):
    if 'Sủng' not in l and not PR.search(l):continue
    for m in PR.finditer(l):
      if l[max(0,m.start()-9):m.start()].endswith('function '):continue
      rows.setdefault('PRINTER',[]).append(f'{b}:{i} {m.group(1)}')
    for m in LIT.finditer(l):
      seg=l[max(0,m.start()-60):m.end()+40]
      if VAL.search(seg[50:]) or VAL.search(seg):k='VALUE'
      elif '→' in seg:k='MEASURED'
      elif NPC.search(seg):
        n=NPC.search(seg);k='NPCTXT'
        if '+${' in n.group(2) or re.search(r'balSg\((?!-)',seg[n.end()-7:n.end()+40]) and not re.search(r'balSg\(-|\.sungF\b|_?[Ff]ail|Hit|hit',seg[n.end()-7:n.end()+40]):left.append(f'{b}:{i} …{seg.strip()[:110]}')
      else:k='CARDTXT'
      rows.setdefault(k,[]).append(f'{b}:{i} …{seg.strip()[:110]}')
print('| kind | sites | how it shows the REAL change |\n|---|---|---|')
H={'PRINTER':'sgReal → sgSee (pace before, landed after)','CARDTXT':'sgTxt → sgReal (her rise, every kit card / hint / door)','NPCTXT':'fall = as applied; rise → sgOf(p)','MEASURED':'printed as measured','VALUE':'a level, not a change'}
for k in('PRINTER','CARDTXT','NPCTXT','MEASURED','VALUE'):print(f'| {k} | {len(rows.get(k,[]))} | {H[k]} |')
if '--list' in sys.argv:
  for k,v in rows.items():
    print(f'\n## {k}');[print('- '+x) for x in v]
print(f'\nNPC literal RISES left (must be sgOf): {len(left)}');[print('- '+x) for x in left]
sys.exit(1 if left else 0)
