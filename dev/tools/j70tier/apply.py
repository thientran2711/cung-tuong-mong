#!/usr/bin/env python3
"""E-TIER-B14e: j70 routes → law 2 NHẸ · VỪA · NẶNG (owner OD 27/11 ~00:46Z; replaces the old «2..3 cost points» equal-value rule in place).
One rule for EVERY route (law 11): the 78 composed seeds (dev/handover/content/thin/j70seeds_a/b.md), the hand-written routes of dev/build/j70.js
and jscent's «lohuong» (BAL.scent.poison). Numbers from BAL.j70c (jbal2.js, law 4): a route's tier = tier.vis[vis] (how hidden = Được);
its Tốn = tier.pts need + bac + acc must fall in the band of that tier (tier.cut). Fewest changes: prep time (need) first (text-neutral), then the
price within the same kind (a bạc road stays a bạc road, a free one stays free: text = effect), then visibility one step (weights 1 / 2 / 4).
Hand routes: their typed numbers become the BAL tier keys (nearest tier; bạc > 0 is at least «s»; ties go to the dearer tier).
usage: python3 dev/tools/j70tier/apply.py [--dry]   → writes before_after.tsv next to this file."""
import re,sys,os,json,itertools
ROOT=os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
def bal():
    s=open(os.path.join(ROOT,'dev/build/jbal2.js'),encoding='utf8').read()
    m=re.search(r'^BAL\.j70c=(.*?);\s*$',s,re.S|re.M).group(1)
    return json.loads(re.sub(r'([{,])\s*([A-Za-z_]\w*):',r'\1"\2":',m))
B=bal();T=B['tier'];TV=T['vis'];PN=T['pts']['need'];PB=T['pts']['bac'];ACC=T['pts']['acc'];CUT=T['cut']
def ton(n,b,a):return PN[n]+PB[b]+(ACC if a else 0)
def tby(t):return sum(1 for c in CUT if t>=c)
def near(x,M):return min(M,key=lambda k:(abs(M[k]-x),-M[k]))
def solve(vk,nk,bk,acc):
    best=None
    for v2,n2,b2 in itertools.product(TV,PN,PB):
        if (b2=="0")!=(bk=="0"):continue
        if TV[v2]!=tby(ton(n2,b2,acc)):continue
        c=abs(PN[n2]-PN[nk])+2*abs(PB[b2]-PB[bk])+4*abs(TV[v2]-TV[vk])
        if best is None or c<best[0]:best=(c,v2,n2,b2)
    return best
DRY='--dry' in sys.argv;rows=[]
# 1. composed seeds
for fn in sorted(os.listdir(os.path.join(ROOT,'dev/handover/content/thin'))):
    if not re.match(r'j70seeds.*\.md$',fn):continue
    p=os.path.join(ROOT,'dev/handover/content/thin',fn);L=open(p,encoding='utf8').read().split('\n');out=[]
    for l in L:
        if l.lstrip().startswith('{') and '"type": "route"' in l:
            r=json.loads(l);vk,nk,bk=r['vis'],r['need'],str(r['bac']);x=solve(vk,nk,bk,r.get('acc'))
            rows.append((r['m'],r['id'],'seed',vk,nk,bk,r.get('acc') or '',x[1],x[2],x[3]))
            l=re.sub(r'"vis": "[a-z]+"',f'"vis": "{x[1]}"',l,count=1);l=re.sub(r'"need": "[a-z]+"',f'"need": "{x[2]}"',l,count=1);l=re.sub(r'"bac": "[0a-z]+"',f'"bac": "{x[3]}"',l,count=1)
        out.append(l)
    if not DRY:open(p,'w',encoding='utf8').write('\n'.join(out))
# 2. hand routes of j70.js (method of each literal = the last «<m>:{k:» or «M70.<m>={» before it)
p=os.path.join(ROOT,'dev/build/j70.js');s=open(p,encoding='utf8').read()
MS=[(m.start(),m.group(1)) for m in re.finditer(r'(?:^ |M70\.)([a-z0-9]+)(?::|=)\{k:"',s,re.M)]
def rep(mm):
    meth=[n for a,n in MS if a<mm.start()][-1];vis,need,bac=int(mm.group(3)),int(mm.group(4)),int(mm.group(5))
    vk=near(vis,B['vis']);nk=near(need,B['need']);bk=near(bac,B['bac'])
    if bac>0 and bk=="0":bk="s"
    acc='tsv' if s[mm.end():mm.end()+12].startswith(',acc:"tsv"') else ''
    x=solve(vk,nk,bk,acc);rows.append((meth,mm.group(2),'hand',f'{vk}({vis})',f'{nk}({need})',f'{bk}({bac})',acc,x[1],x[2],x[3]))
    return f'{mm.group(1)}vis:"{x[1]}",need:"{x[2]}",bac:"{x[3]}"'
s2=re.sub(r'(\{id:"([^"]*)",n:"[^"]*",tl:\[[^\]]*\],pl:[^,]*,)vis:(\d+),need:(\d+),bac:(\d+)',rep,s)
if not DRY:open(p,'w',encoding='utf8').write(s2)
# 3. jscent lohuong (poison2, acc tsv): BAL.scent.poison
p=os.path.join(ROOT,'dev/build/jbal2.js');s=open(p,encoding='utf8').read();mm=re.search(r'poison:\{bac:(\d+),vis:(\d+),need:(\d+)\}',s)
if mm:
    bac,vis,need=map(int,mm.groups());vk=near(vis,B['vis']);nk=near(need,B['need']);bk=near(bac,B['bac'])
    if bac>0 and bk=="0":bk="s"
    x=solve(vk,nk,bk,'tsv');rows.append(('poison2','lohuong','jscent',f'{vk}({vis})',f'{nk}({need})',f'{bk}({bac})','tsv',x[1],x[2],x[3]))
    if not DRY:open(p,'w',encoding='utf8').write(s[:mm.start()]+f'poison:{{bac:"{x[3]}",vis:"{x[1]}",need:"{x[2]}"}}'+s[mm.end():])
with open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'before_after.tsv'),'w',encoding='utf8') as f:
    f.write('m\tid\tsrc\tvis\tneed\tbac\tacc\tvis_new\tneed_new\tbac_new\ttier\tton\n')
    for r in rows:f.write('\t'.join(r)+f'\t{["NHẸ","VỪA","NẶNG"][TV[r[7]]]}\t{ton(r[8],r[9],r[6])}\n')
ch=sum(1 for r in rows if (re.sub(r'\(.*','',r[3]),re.sub(r'\(.*','',r[4]),re.sub(r'\(.*','',r[5])) != (r[7],r[8],r[9]))
print(f"j70tier: {len(rows)} routes, {ch} changed keys ({'dry' if DRY else 'written'})")
