"""E-TIER-B14c (review note a, laws 4/7 «text = effect»; law 2 rise kept): B14b cseeds_rise.py re-keyed the 70 FLAT sets mechanically, so some ways gained /
paid a stat their text does not say. This one-shot pass (run once on review/e-tier-b14 after bf360722) re-solves exactly those sets: every way keeps the WRITER's own
gain / loss kinds (LIVE seeds, matched by way text; steps may split over them), may pay part of its cost in Sức (effort / time, the one text-neutral
cost), and only WHICH way is NHẸ / VỪA / NẶNG may change; cost and gain still rise strictly (cseeds_rise.rises), no two ways share a result kind, a
bạc-free way is kept. Search = this file; apply.py writes the seeds (2 sets hand-picked there). Result table: dev/handover/reports/e-tier-b14/textrise.tsv (handover branch)."""
import json,subprocess,sys,itertools,os
sys.path.insert(0,os.path.join(os.path.dirname(__file__),'..')); import cseeds_tier as C, cseeds_rise as Rr
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..'))
def load(rev,f):
    s=subprocess.run(['git','-C',R,'show',f'{rev}:{f}'],capture_output=True,text=True).stdout
    return {json.loads(l)['id']:json.loads(l) for l in s.split('\n') if l.strip().startswith('{')}
fam,f=sys.argv[1],sys.argv[2]; F=C.Fam(fam)
L=load('origin/main',f); A=load('e74ee37f^',f); B=load('HEAD',f)
def sets(r):
    if fam=='j72': return [(f"{r['id']}#{i}",st['opts']) for i,st in enumerate(r.get('steps') or []) if st.get('t')=='pick']
    return [(r['id'],list(r['stances'].values()))]
def nm(w): return w.get('n') or w.get('text')
out={}
for i,b in B.items():
    a=A[i]
    if a==b: continue
    lw={nm(w):w for _,ws in sets(L[i]) for w in ws}
    for (sid,wa),(_,wb) in zip(sets(a),sets(b)):
        if wa==wb: continue
        tier=b.get('tier') or 'm'; n=len(wa); T=[sum(w['gain'].values()) for w in wa]
        orig=[lw.get(nm(w)) for w in wa]
        if any(o is None for o in orig): print(sid,'NOMATCH'); continue
        bacfree=any('bac' not in w['loss'] for w in wa)
        best=None
        def dist(keys,t):
            keys=list(dict.fromkeys(keys)); R_=[]
            for c in itertools.product(range(t+1),repeat=len(keys)):
                if sum(c)==t: R_.append({k:v for k,v in zip(keys,c) if v})
            return R_
        for perm in itertools.permutations(range(n)):        # perm[p] = index of the way that sits at tier p
            G=[dist(orig[j]['gain'],T[p]) for p,j in enumerate(perm)]
            Lo=[[l for l in dist(list(orig[j]['loss'])+(['suc'] if 'suc' not in orig[j]['gain'] else []),T[p])] for p,j in enumerate(perm)]
            for gs in itertools.product(*G):
                if len({frozenset(map(C.base,g)) for g in gs})<n: continue
                for ls in itertools.product(*Lo):
                    W=[{'gain':gs[p],'loss':ls[p]} for p in range(n)]
                    if bacfree and all('bac' in w['loss'] for w in W): continue
                    if any({C.base(k) for k in w['gain']}&{C.base(k) for k in w['loss']} for w in W): continue
                    if not Rr.rises(F,W,tier): continue
                    sx=sum(w['loss'].get('suc',0) for p,w in enumerate(W) if 'suc' not in orig[perm[p]]['loss'])
                    mix=sum(len(w['gain'])+len(w['loss'])-2 for w in W)
                    d=(sx,sum(p!=j for p,j in enumerate(perm)),mix)
                    if best is None or d<best[0]: best=(d,perm,W)
        if best:
            d,perm,W=best
            print(sid,'SOLVED',d,'|'.join(f"{nm(wa[j])}={W[p]['gain']}/{W[p]['loss']}" for p,j in enumerate(perm)))
        else: print(sid,'NONE','|'.join(f"{nm(w)}={o['gain']}/{o['loss']}" for w,o in zip(wa,orig)))
