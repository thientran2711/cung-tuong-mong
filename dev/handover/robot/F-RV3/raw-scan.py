# F-RV3 law-11 family scan: loop bodies (for(...){..} / .forEach(..=>{..})) in dev/build/*.js that BOTH write layout-affecting state
# (classList add/remove/toggle, .style.x=, setAttribute/removeAttribute, appendChild) AND read layout (getBoundingClientRect, getComputedStyle,
# offsetW/H/Top/Left, clientW/H/Left/Top, scrollW/H) -> candidate per-element read-after-own-write loops. Heuristic; prints file:line + function.
import re,sys,glob,os
R=re.compile(r'getBoundingClientRect|getComputedStyle|\.offset(Width|Height|Top|Left)\b|\.client(Width|Height|Left|Top)\b|\.scroll(Width|Height)\b')
W=re.compile(r'classList\.(add|remove|toggle)|\.style\.[a-zA-Z]+\s*=[^=]|style\.setProperty|setAttribute\(|removeAttribute\(|appendChild\(|\.className\s*=[^=]')
def blocks(s):
  for m in re.finditer(r'(\bfor\s*\(|\.forEach\s*\()',s):
    i=m.end();d=1
    # find the loop body brace
    j=s.find('{',i)
    if j<0 or j-i>400: continue
    k=j;d=0
    while k<len(s):
      c=s[k]
      if c=='{':d+=1
      elif c=='}':
        d-=1
        if d==0:break
      k+=1
    yield m.start(),s[j:k+1]
root=sys.argv[1]
out=[]
for f in sorted(glob.glob(root+'/dev/build/j*.js')):
  s=open(f,encoding='utf8').read()
  for st,b in blocks(s):
    if len(b)>6000: continue
    if R.search(b) and W.search(b):
      # inner loops reported once (skip if this block contains another qualifying for: crude)
      ln=s.count('\n',0,st)+1
      fn=re.findall(r'function\s+([A-Za-z0-9_$]+)\s*\(',s[:st]);fn=fn[-1] if fn else '?'
      out.append((os.path.basename(f),ln,fn))
seen=set()
for f,l,fn in out:
  k=(f,fn)
  if k in seen: continue
  seen.add(k);print(f"{f}:{l} {fn}")
print("TOTAL functions",len(seen))
