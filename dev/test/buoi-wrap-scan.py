# BUOI-PERF law-11 scan (RV FAIL 6ba137ce): every nextBuoi wrapper, in assembly order, and what it can change after the core pass draws the board.
# INNER = assembled before jroute.js (runs inside the turn, AFTER j9's core render, BEFORE jroute's repaint decision) — what it changes must move rtFp.
# usage: python3 dev/test/buoi-wrap-scan.py   (prints a table; exit 0)
import re,ast
src=open('dev/build/assemble.py',encoding='utf-8').read()
files=ast.literal_eval(re.search(r"for f in (\[.*?\])\)",src,re.S).group(1))
ri=files.index('jroute.js')
rows=[]
for i,f in enumerate(files):
    if f.startswith('..'):continue
    try:s=open('dev/build/'+f,encoding='utf-8').read()
    except Exception:continue
    for m in re.finditer(r'nextBuoi=function',s):
        body=s[m.start():m.start()+1500];end=body.find('})();');body=body[:end if end>0 else 600]
        k=[w for w,p in [('render','render\\('),('deck','deck'),('card.done','\\.done'),('Q','Q\\.(push|unshift)|showModal|rtPush'),('log','\\blog\\('),('S.P','S\\.P\\b'),('stats','(?<![.\\w])apply\\(|spAdd|relAdd')] if re.search(p,body)]
        rows.append((i,f,'INNER' if i<ri else ('jroute' if i==ri else 'outer'),','.join(k) or '-'))
print('| # | file | seat | touches after its inner call |')
for r in rows:print('| %d | %s | %s | %s |'%r)
print('wrappers',len(rows),'· inner',sum(1 for r in rows if r[2]=='INNER'),'· inner touching deck/card state',sum(1 for r in rows if r[2]=='INNER' and ('deck' in r[3] or 'card.done' in r[3])))
