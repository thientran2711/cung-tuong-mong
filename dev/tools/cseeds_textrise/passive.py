#!/usr/bin/env python3
"""E-TIER-B14f (E-TIER-B14-RV FIX 2 + Foreman E C14 RULING, law 2 / laws 4·7 «text = effect» / law 11): ONE re-solve for exactly the sets
dev/test/tier-text-scan.py FAILs:
  - KIND: a way that lost ALL of the writer's loss kinds (B14c textrise moved them to Sức) gets the writer's own loss kind back (scaled; Sức may only be ADDED);
  - PASSIVE: a «back off / rest» way whose only gain is Sức is NEVER above NHẸ (NẶNG must cost more AND gain more) → it moves to NHẸ, the other ways
    are re-placed on VỪA / NẶNG.
Rule per set (the textrise search, tightened): way at tier p has Σgain == Σloss == tier steps T[p] (BAL.<fam>.tier, j72 1/2/3); its gain keys are its
own (current ∪ writer, by way text), a passive way keeps a Sức-only gain; its loss keys are its own (current ∪ writer) + Sức, and it keeps every writer
loss kind the steps can hold (at least one); cost AND gain rise strictly (cseeds_rise.rises); no two ways share a result kind; no way gains and loses the
same kind; a bạc-free way is kept. Fewest changed ways, then least Sức added, then fewest mixed keys. One-shot; result table written to passive.tsv.
usage: python3 dev/tools/cseeds_textrise/passive.py [--dry]"""
import json, os, sys, itertools, subprocess, copy
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
sys.path.insert(0, os.path.join(ROOT, 'dev/tools')); import cseeds_tier as C, cseeds_rise as Rr
T = os.path.join(ROOT, 'dev/handover/content/thin/')
FILES = {'j7': (['j7seeds.md'], '7aafa990'), 'j68': (['j68seeds_%s.md' % x for x in 'abcd'], 'origin/main'),
         'j71': (['fseeds_a.md', 'fseeds_b.md'], '7aafa990'), 'wc': (['wseeds_a.md', 'wseeds_b.md'], '7aafa990'), 'j72': (['j72seeds_a.md', 'j72seeds_b.md'], 'origin/main')}
DRY = '--dry' in sys.argv; STRICT = os.environ.get('STRICT') == '1'
def mono(F, W, tier):
    c = [F.pts(w['loss'], tier) for w in W]; g = [F.pts(w['gain'], tier) for w in W]
    lo = 1 if (os.environ.get('NHEFLOOR') == '1' and passive(W[0])) else 0
    return all(c[i] < c[i + 1] for i in range(len(c) - 1)) and all(g[i + 1] >= g[i] - 0.01 for i in range(lo, len(g) - 1)) and g[-1] > max(g[:-1])
def kinds(d): return {C.base(k) for k in (d or {})}
def passive(w): return kinds(w['gain']) == {'suc'}
def git(rev, f):
    r = subprocess.run(['git', '-C', ROOT, 'show', f'{rev}:dev/handover/content/thin/{f}'], capture_output=True, text=True); return r.stdout
def rows(txt): return [json.loads(l) for l in txt.split('\n') if l.strip().startswith('{')]
def dist(keys, t):
    keys = list(dict.fromkeys(keys)); out = []
    for c in itertools.product(range(t + 1), repeat=len(keys)):
        if sum(c) == t: out.append({k: v for k, v in zip(keys, c) if v})
    return out
def solve(F, tier, ways, orig):
    n = len(ways); TT = [1, 2, 3][:n]
    bacfree = any('bac' not in w['loss'] for w in ways)
    pas = [i for i, w in enumerate(ways) if passive(w)]; k0 = len({frozenset(map(C.base, w['gain'])) for w in ways})
    best = None
    for perm in itertools.permutations(range(n)):            # perm[p] = index of the way placed at tier p
        if pas and perm[0] not in pas: continue
        if len(pas) > 1: return None
        G, Lo = [], []
        for p, j in enumerate(perm):
            w, o = ways[j], orig[j]
            gk = ['suc'] if j in pas else [k for k in list(w['gain']) + list(o['gain']) if C.base(k) != 'suc' or 'suc' in o['gain'] or 'suc' in w['gain']]
            G.append([g for g in dist(gk, TT[p]) if g])
            ok_l = list(o['loss']); lk = list(w['loss']) + ok_l + (['suc'] if 'suc' not in kinds(w['gain']) | kinds(o['gain']) else [])
            need = min(len(kinds(o['loss'])), TT[p])
            Lo.append([l for l in dist(lk, TT[p]) if len(kinds(l) & kinds(o['loss'])) >= need])
        for gs in itertools.product(*G):
            if len({frozenset(map(C.base, g)) for g in gs}) < min(n, k0): continue   # never more ways sharing a result kind than the set has now
            for ls in itertools.product(*Lo):
                W = [{'gain': gs[p], 'loss': ls[p]} for p in range(n)]
                if bacfree and all('bac' in w['loss'] for w in W): continue
                if any(kinds(w['gain']) & kinds(w['loss']) for w in W): continue
                if not (Rr.rises(F, W, tier) if STRICT else mono(F, W, tier)): continue
                ch = sum(W[p] != {'gain': ways[j]['gain'], 'loss': ways[j]['loss']} for p, j in enumerate(perm))
                sx = sum(W[p]['loss'].get('suc', 0) for p, j in enumerate(perm) if 'suc' not in orig[j]['loss'])
                mix = sum(len(w['gain']) + len(w['loss']) - 2 for w in W)
                d = (ch, sx, mix)
                if best is None or d < best[0]: best = (d, perm, W)
    return best
rep = []; cnt = {'sets': 0, 'solved': 0, 'none': []}
for fam, (fs, wrev) in FILES.items():
    F = C.Fam(fam)
    for f in fs:
        path = os.path.join(T, f); lines = open(path, encoding='utf-8').read().split('\n'); wr = {r['id']: r for r in rows(git(wrev, f))}; out = []
        for line in lines:
            if not line.strip().startswith('{'): out.append(line); continue
            r = json.loads(line); w0 = wr.get(r['id']); tier = r.get('tier') or 'm'; changed = False
            if fam == 'j72':
                S = [(f"{r['id']}#{i}", st, 'n') for i, st in enumerate(r.get('steps') or []) if st.get('t') == 'pick']
                W0 = {f"{w0['id']}#{i}": st for i, st in enumerate(w0.get('steps') or []) if st.get('t') == 'pick'} if w0 else {}
            else:
                S = [(r['id'], r, 'text')] if r.get('stances') else []; W0 = {w0['id']: w0} if w0 and w0.get('stances') else {}
            for sid, holder, tk in S:
                ways = holder['opts'] if fam == 'j72' else [v for v in r['stances'].values() if v.get('gain') is not None]
                if len(ways) < 2: continue
                ow = W0.get(sid); om = {x.get(tk): x for x in (ow['opts'] if fam == 'j72' else ow['stances'].values())} if ow else {}
                orig = [om.get(w.get(tk)) or w for w in ways]
                kindbad = any(kinds(o['loss']) and not (kinds(o['loss']) & kinds(w['loss'])) for w, o in zip(ways, orig))
                pasbad = len(ways) == 3 and passive(ways[2])      # RULING C14: a Sức-only «back off / rest» way is never NẶNG (the 61 sets of RV (2))
                if not (kindbad or pasbad): continue
                cnt['sets'] += 1; b = solve(F, tier, ways, orig)
                if not b: cnt['none'].append(sid); rep.append(f"{sid}\tNONE\t" + ' | '.join(f"{w.get(tk)}={w['gain']}/{w['loss']}" for w in ways)); continue
                d, perm, W = b; cnt['solved'] += 1
                for p, j in enumerate(perm):
                    w = ways[j]; rep.append(f"{sid}\t{['NHẸ','VỪA','NẶNG'][p]}\t{w.get(tk)}\twas {['NHẸ','VỪA','NẶNG'][j]} {w['gain']}|{w['loss']}\t→ {W[p]['gain']}|{W[p]['loss']}\t{'KIND' if kindbad else ''}{' PASSIVE' if pasbad else ''}")
                if fam == 'j72':
                    new = []
                    for p, j in enumerate(perm): x = dict(ways[j]); x['gain'], x['loss'] = W[p]['gain'], W[p]['loss']; new.append(x)
                    holder['opts'] = new
                else:
                    keys = [k for k, v in r['stances'].items() if v.get('gain') is not None]; rest = {k: v for k, v in r['stances'].items() if v.get('gain') is None}
                    new = {}
                    for p, j in enumerate(perm): k = keys[j]; v = dict(r['stances'][k]); v['gain'], v['loss'] = W[p]['gain'], W[p]['loss']; new[k] = v
                    new.update(rest); r['stances'] = new
                changed = True
            out.append(json.dumps(r, ensure_ascii=False, separators=(',', ':')) if changed else line)
        if not DRY: open(path, 'w', encoding='utf-8').write('\n'.join(out))
print('sets', cnt['sets'], 'solved', cnt['solved'], 'none', cnt['none'])
open(os.path.join(os.path.dirname(__file__), 'passive.tsv'), 'w', encoding='utf-8').write('\n'.join(rep) + '\n')
