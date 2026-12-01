# E2-N15-PHUC-4 (RV-E2-8 item 9): LIVE vs branch from run_par + inpage6pd.js (stop at Hoàng hậu, cap __capY years).
# usage: python3 dev/measure/an_pd4.py live.json[+live2.json] branch.json[+br2.json]  (first = reference; '+' pools runs of one arm)
import json,sys,collections,statistics as st,math
def load(fn):
    L=[x for f in fn.split('+') for x in json.load(open(f)) if 'fate' in x]
    bad=[x for x in L if x['fate']=='TIMEOUT' or x['fate'].startswith('CRASH')]
    sel=[x for x in L if 'ban hoa' in x['fate'].lower() and x.get('wk',99)<12]
    P=[x for x in L if x not in bad and x not in sel]
    return L,bad,sel,P
def med(v): return st.median(v) if v else float('nan')
def wil(k,n,z=1.96):
    if n==0: return (0,0)
    p=k/n;d=1+z*z/n;c=(p+z*z/(2*n))/d;h=z*math.sqrt(p*(1-p)/n+z*z/(4*n*n))/d;return (100*(c-h),100*(c+h))
def stats(P):
    n=len(P);H=[x for x in P if x['fate']=='HH-STOP' or x.get('maxRank',0)>=7]
    cap=[x for x in P if x['fate']=='CAP'];died=[x for x in P if x not in H and x not in cap]
    cold=[x for x in P if x.get('cold')]
    hy=[x['hhWk']/36 for x in H if x.get('hhWk') is not None]
    return dict(n=n,hh=len(H),hhp=100*len(H)/max(1,n),ci=wil(len(H),n),hhy=med(hy),hyl=hy,cap=len(cap),died=len(died),diedp=100*len(died)/max(1,n),cold=len(cold),coldp=100*len(cold)/max(1,n),causes=collections.Counter(x['fate'][:34] for x in died).most_common(6))
A=[load(f) for f in sys.argv[1:]]
for fn,(L,bad,sel,P) in zip(sys.argv[1:],A):
    s=stats(P);print(f"{fn.split('/')[-1]}: lives {len(L)} · selection exit {len(sel)} · bad {len(bad)} · PALACE {s['n']} · HH {s['hh']} ({s['hhp']:.0f}%, 95% {s['ci'][0]:.0f}–{s['ci'][1]:.0f}) · HH median yrs {s['hhy']:.2f} · lãnh cung {s['cold']} ({s['coldp']:.0f}%) · died before HH {s['died']} ({s['diedp']:.0f}%) · cap {s['cap']}")
    print('   death causes:',s['causes'])
    by=collections.defaultdict(list)
    for x in P: by[x['origin']].append(x)
    print('   per identity (palace n · HH% · HH med yrs · died% · lãnh cung%):')
    for o in sorted(by):
        t=stats(by[o]);print(f"     {o:5} {t['n']:3} · {t['hhp']:3.0f}% · {t['hhy']:.2f} · {t['diedp']:3.0f}% · {t['coldp']:3.0f}%")
    hh=[stats(by[o])['hhp'] for o in by if len(by[o])>=3];my=[stats(by[o])['hhy'] for o in by if stats(by[o])['hyl']]
    if hh: print(f"   identity spread: HH% {min(hh):.0f}–{max(hh):.0f} · HH median yrs {min(my):.2f}–{max(my):.2f}")
if len(A)>=2:
    a,b=stats(A[0][3]),stats(A[1][3])
    print(f"Δ branch vs LIVE: HH rate {b['hhp']-a['hhp']:+.1f} pts ({100*(b['hhp']/a['hhp']-1) if a['hhp'] else float('nan'):+.0f}% rel) · HH median time {100*(b['hhy']/a['hhy']-1):+.0f}% · lãnh cung {b['coldp']-a['coldp']:+.1f} pts · death {b['diedp']-a['diedp']:+.1f} pts")
