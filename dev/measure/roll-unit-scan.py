#!/usr/bin/env python3
"""E2-ROLL-PCT scan: every roll(<arg>) in dev/build/*.js whose argument holds a numeric literal in (0,1) -
roll() (j1.js) takes a PERCENT 0..100, so a bare fraction like .15 means 0.15 %. Prints file:line, arg."""
import re,glob,sys,os
d=os.path.dirname(os.path.abspath(__file__))+'/../build'
num=re.compile(r'(?<![\w.])(0?\.\d+)(?![\w.])')
hits=0
for f in sorted(glob.glob(d+'/*.js')):
    src=open(f,encoding='utf8').read()
    for m in re.finditer(r'(?<![\w.])roll\(',src):
        i=m.end();dep=1;j=i
        while j<len(src) and dep:
            c=src[j];dep+= (c=='(')-(c==')');j+=1
        arg=src[i:j-1]
        fr=[x for x in num.findall(arg) if 0<float(x)<1]
        if fr:
            hits+=1;ln=src.count('\n',0,m.start())+1
            print(f"{os.path.basename(f)}:{ln}\troll({arg[:140]})\tfractions={fr}")
print(f"TOTAL {hits}",file=sys.stderr)
