# comments /* or // in template-literal TEXT (player-visible), whole file; prints those on lines added by the diff
import sys,subprocess,re
wt,base=sys.argv[1],sys.argv[2]
files=subprocess.run(['git','-C',wt,'diff','--name-only',base,'HEAD','--','dev/build'],capture_output=True,text=True).stdout.split()
diff=subprocess.run(['git','-C',wt,'diff','-U0',base,'HEAD','--','dev/build'],capture_output=True,text=True).stdout
added={};cur=None
for l in diff.split('\n'):
  if l.startswith('+++ b/'):cur=l[6:];added[cur]=set()
  m=re.match(r'@@ -\S+ \+(\d+)(?:,(\d+))? @@',l)
  if m and cur:
    a=int(m.group(1));n=int(m.group(2) or 1);added[cur].update(range(a,a+n))
def lex(s):
  hits=[];i=0;st=['code'];n=len(s);depth=[]
  while i<n:
    c=s[i];top=st[-1]
    if top=='code':
      if s.startswith('/*',i):j=s.find('*/',i+2);i=(j+2 if j>=0 else n);continue
      if s.startswith('//',i):j=s.find('\n',i);i=(j if j>=0 else n);continue
      if c in '"\'':
        j=i+1
        while j<n and s[j]!=c:
          j+=2 if s[j]=='\\' else 1
        i=j+1;continue
      if c=='`':st.append('tpl');i+=1;continue
      if c=='{':depth.append('b')
      if c=='}':
        if depth and depth[-1]=='t':depth.pop();st.pop();i+=1;continue
        if depth:depth.pop()
      if c=='/' :
        # regex literal heuristic
        k=i-1
        while k>=0 and s[k] in ' \t':k-=1
        if k<0 or s[k] in '(,=:[!&|?{};+-*%<>~^\n':
          j=i+1;cls=False
          while j<n and s[j]!='\n':
            if s[j]=='\\':j+=2;continue
            if s[j]=='[':cls=True
            elif s[j]==']':cls=False
            elif s[j]=='/' and not cls:break
            j+=1
          i=j+1;continue
      i+=1;continue
    if top=='tpl':
      if c=='\\':i+=2;continue
      if c=='`':st.pop();i+=1;continue
      if s.startswith('${',i):st.append('code');depth.append('t');i+=2;continue
      if s.startswith('/*',i) or s.startswith('//',i) and not s[i-1:i]==':':hits.append(i)
      i+=1;continue
  return hits
tot=0
for f in files:
  s=open(f"{wt}/{f}",encoding='utf8').read()
  for h in lex(s):
    ln=s.count('\n',0,h)+1
    if ln in added.get(f,()):tot+=1;print(f"{f}:{ln} {s[h:h+60]!r}")
print("comments inside template-literal text on added lines:",tot)
