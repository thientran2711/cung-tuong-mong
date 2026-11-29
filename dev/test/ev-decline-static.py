#!/usr/bin/env python3
"""ev-decline-static.py — EV-DECLINE (owner OD 29/11 ~20:24Z «Rồi nút chọn không chuộc đâu?»), the static half of the family scan (the live
ev-decline-scan.js opens only the PEND families it can fill). For every PEND.<id> builder: option names written in it; a builder with ONE action
name and only a bare close word («Thôi» / «Lui» / «Đóng», which KIT 32.10 turns into the ✕) or no other option = DECIDE-1 (the NO road missing).
Builders that map a list (pickers) are skipped. usage: python3 dev/test/ev-decline-static.py"""
import re,glob,os
R=os.environ.get('BUILD') or os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','build')
CLOSE=re.compile(r'^(Thôi|Lui|Đóng|Đã hiểu|Đã rõ|OK|Xong)$')
rows=[]
# not a decision (reviewed by EV-DECLINE 29/11): pickers built in loops (several actions when live; the bare «Thôi» is the ✕ of a picker), story
# steps («Tiếp tục» / «Tạ ơn» / an edict she receives), info cards («Đã xem» / «Biết rồi» / «Về tẩm cung» after a robbery), lists of ch70 / opt / rtOpt rows
KNOWN={'cnvFest','j70scar','wkgive','pgpick','pmLad','rashcard','rtNg2','sgAcc','kiet','tsgift','tsgiftpick','ttw','vlnvp',
 'j27.js:49','jemoact.js:525','jemoact.js:572','jfeel.js:299','jge.js:150','jge.js:151','jkcco.js:97','jkcco.js:100','jkitpage.js:189','jne.js:219','jpma.js:427','jrd_pt2.js:71','jty.js:109'}
DECLF=re.compile(r'\bkspDecl\(\)')
for f in sorted(glob.glob(os.path.join(R,'j*.js'))):
    s=open(f,encoding='utf8').read();b=os.path.basename(f)
    starts=[m for m in re.finditer(r'(?m)^\s*PEND\.([A-Za-z0-9_]+)\s*=',s)]
    for i,m in enumerate(starts):
        end=starts[i+1].start() if i+1<len(starts) else min(len(s),m.start()+6000)
        body=s[m.start():end]
        nm=re.findall(r'\bn\s*:\s*(["`])((?:(?!\1).){1,60})\1',body)
        names=[x[1] for x in nm]
        if not names: continue
        if re.search(r'\.map\(\s*\(?\[?[\w,\s]*\]?\)?\s*=>\s*\(?\{\s*n\s*:',body): continue
        acts=[n for n in names if not CLOSE.match(n)]
        if len(acts)==1 and not DECLF.search(body) and m.group(1) not in KNOWN:
            rows.append((b,s.count('\n',0,m.start())+1,m.group(1),acts[0],'/'.join(n for n in names if CLOSE.match(n)) or '-'))
print('DECIDE-1 builders (one action, the NO road only as ✕ or missing):',len(rows))
for r in rows: print('  %s:%d PEND.%s  card «%s»  close=%s'%r)
# part 2: Q / pushFront cards with an inline «opts:[…]» / «o:[…]» list of ONE option (or one + a bare close word)
def arr(s,i):
    d=0;q=None;j=i
    while j<len(s):
        c=s[j]
        if q:
            if c=='\\':j+=2;continue
            if c==q:q=None
        elif c in '"\'`':q=c
        elif c in '[{(':d+=1
        elif c in ']})':
            d-=1
            if d==0:return s[i:j+1]
        j+=1
    return s[i:]
rows2=[]
for f in sorted(glob.glob(os.path.join(R,'j*.js'))):
    s=open(f,encoding='utf8').read();b=os.path.basename(f)
    for m in re.finditer(r'\b(?:opts|o)\s*:\s*\[\s*\{\s*n\s*:',s):
        a=arr(s,m.end()-len(m.group(0))+m.group(0).index('['))
        # top-level elements of the array (depth 1), each one's own n:
        els=[];d=0;q=None;st=1
        for j,c in enumerate(a):
            if q:
                if c=='\\':continue
                if c==q:q=None
                continue
            if c in '"\'`':q=c
            elif c in '[{(':
                d+=1
            elif c in ']})':
                d-=1
                if d==0:els.append(a[st:j]);break
            elif c==',' and d==1:els.append(a[st:j]);st=j+1
        nm=[]
        for e in els:
            mm=re.match(r'\s*\{\s*n\s*:\s*(["`])((?:(?!\1).){1,60})\1',e)
            nm.append(mm.group(2) if mm else '?')
        acts=[n for n in nm if not CLOSE.match(n)]
        key='%s:%d'%(b,s.count('\n',0,m.start())+1)
        if len(acts)==1 and '?' not in nm and not DECLF.search(a) and key not in KNOWN and not re.search(r'\]\s*\.concat|\.\.\.',a[:200]):
            rows2.append((b,s.count('\n',0,m.start())+1,acts[0],'/'.join(n for n in nm if CLOSE.match(n)) or '-'))
print('INLINE one-action lists:',len(rows2))
for r in rows2: print('  %s:%d card «%s» close=%s'%r)
