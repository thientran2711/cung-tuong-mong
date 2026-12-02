#!/usr/bin/env python3
"""robot10 E-FIX-3 scan (law 6c, fix the whole group): every place an allotment consumable (al* candle / hair oil, lx* son phấn box) leaves a
person's bag in jallot / jration / jstip. Each site must say where the piece went: ilUsedUp (spent: S.il.used count), ilStock (uses left: the
Nội vụ phủ counted stock), or the copy carries the uses (lxGive) / a guarded route (stipRestore → «kho» record). usage: python3 dev/test/r10e-consume-scan.py [rev]"""
import re,subprocess,sys
rev=sys.argv[1] if len(sys.argv)>1 else None
def src(f):
    return subprocess.run(['git','show',f'{rev}:{f}'],capture_output=True,text=True).stdout if rev else open(f).read()
rows=[];bad=0
# F-REDTESTS 01/12: the file list is DERIVED (every game file that names an allotment consumable: alOf / lxOf / ssFam), never typed —
# the typed list missed jseason.js ssCeil (the stipend ceiling took full bottles / boxes out with no route → «net» records, r10e-save-size 0 → 47)
import glob,os
def files():
    if rev: L=subprocess.run(['git','ls-tree','--name-only',rev,'dev/build/'],capture_output=True,text=True).stdout.split()
    else: L=sorted(glob.glob('dev/build/j*.js'))
    return [f for f in L if re.fullmatch(r'dev/build/j[^/]*\.js',f) and os.path.basename(f)!='all.js' and re.search(r'\b(alOf|lxOf|ssFam)\(',src(f))]
for f in files():
    for i,l in enumerate(src(f).split('\n'),1):
        for m in re.finditer(r'(\w+)\.inv\.splice\(',l):
            seg=l[max(0,m.start()-260):m.end()+200]
            fn=(re.findall(r'function (\w+)\(',l[:m.start()]) or ['(wrap)'])[-1]
            how='ilUsedUp' if 'ilUsedUp' in seg else 'ilStock' if 'ilStock' in seg else None
            if how=='ilStock' and re.search(r'if\(e\.stk&&typeof ilStock',seg): how='PARTIAL (only stock-taken pieces routed)'
            if not how and fn=='ilOut': how='the ledger itself (ilOut: every caller routes the piece, ilGone / lostReturn)'
            if not how and fn=='ssBan' or (not how and 'm.inv.push(Object.assign({},e' in seg): how='moves to her maid\'s chest (same piece, same iu)'
            if not how and fn=='stipRestore': how='guarded stipRestore → store record «kho» (a real piece, uses left)'
            if not how and fn=='stipGoods' and 'staff' not in seg: how='?'
            if not how and 'stipTeaIx' in seg: how='not an allotment consumable (tea served; IL_USED_KD «Trà», used up)'
            if not how: how='NONE'
            if how in ('NONE','?') or how.startswith('PARTIAL'): bad+=1
            rows.append((f.split('/')[-1],i,fn,how))
print('| file:line | function | where the piece goes |\n|---|---|---|')
for r in rows: print(f'| {r[0]}:{r[1]} | {r[2]} | {r[3]} |')
print(f'sites {len(rows)} · unmarked {bad}');sys.exit(1 if bad else 0)
