# every HER death call die(...) / over(...,death) in dev/build/*.js, classed: OPT (inside an option go/fail = she chose) vs TICK (no option around)
import re,glob,sys
root=sys.argv[1]
kill=re.compile(r'(?<![\w.$])(die|kcDie)\(')
for f in sorted(glob.glob(root+'/*.js')):
  if '/jbal' in f: continue
  for i,l in enumerate(open(f,encoding='utf-8'),1):
    if l.lstrip().startswith(('/*','//','*')) and 'die(' not in l[:5]: pass
    for m in kill.finditer(l):
      if re.match(r'\s*function',l[max(0,m.start()-10):m.start()]) : continue
      pre=l[max(0,m.start()-300):m.start()]
      cls='OPT' if re.search(r'(go|fail|run|ok|cb|pick|fn)\s*:\s*(\(\)|\w+)\s*=>|onclick|chooseM',pre[-220:]) else 'TICK'
      gate='suc' if re.search(r'suc\s*<=',pre[-120:]) else ('roll' if re.search(r'roll\(',pre[-160:]) else '')
      arg=l[m.end():m.end()+60].split(')')[0]
      print(f"{f.split('/')[-1]}:{i}\t{cls}\t{gate}\t{arg}")
