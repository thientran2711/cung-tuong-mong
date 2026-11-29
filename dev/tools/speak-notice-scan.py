#!/usr/bin/env python3
"""EV-SPEECH family scan (law 11): every card in dev/build that has a SPEAKER (`who:`) — the «person speaks» family of KIT §95.5.
Before (LIVE b27055c1): jdh kitDhCap moved the speaker's name plate (title chip + rank + name) INTO the card picture whenever the speaker
wore a title (owner 29/11 ~20:25Z «Cái gì vậy trời»). After: kitDhSpeaks(m) keeps it with the portrait for every card of this list.
usage: python3 dev/tools/speak-notice-scan.py [--md]"""
import re,glob,os,sys,collections
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','build')
rows=[]
for f in sorted(glob.glob(os.path.join(R,'j*.js'))):
    b=os.path.basename(f)
    if b in('all.js',):continue
    t=open(f,encoding='utf-8').read()
    for m in re.finditer(r'Q\.(?:push|unshift)\(\{',t):
        i=m.end();d=1;j=i
        while j<len(t) and d>0 and j-i<4000:
            c=t[j]
            if c=='{':d+=1
            elif c=='}':d-=1
            j+=1
        body=t[i:j]
        if not re.search(r'(^|[,{])\s*who\s*:',body):continue
        tt=re.search(r'(?:^|[,{])\s*t\s*:\s*(`[^`]*`|"[^"]*"|\'[^\']*\'|[A-Za-z_][\w.]*)',body)
        title=tt.group(1)[:60] if tt else '?'
        kind='choice' if re.search(r'(^|[,{])\s*opts\s*:',body) else 'notice'
        rows.append((b,t.count('\n',0,m.start())+1,kind,title))
c=collections.Counter(k for _,_,k,_ in rows);files=collections.Counter(b for b,_,_,_ in rows)
md='--md' in sys.argv
print(f"«person speaks» cards (Q.push/unshift with who:): {len(rows)} sites in {len(files)} files — notice {c['notice']} · choice {c['choice']}")
if md:
    print("| file | line | kind | title | before (LIVE) | after |\n|---|---|---|---|---|---|")
    for b,l,k,t in rows:print(f"| {b} | {l} | {k} | {t.replace('|','/')} | plate → picture when the speaker wears a title | plate once with the portrait, picture clean |")
