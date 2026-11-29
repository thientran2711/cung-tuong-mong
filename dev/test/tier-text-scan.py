#!/usr/bin/env python3
"""E-TIER-B14f (E-TIER-B14-RV FIX 2 + Foreman E C14 RULING; laws 2 / 4 / 7 / 11): the tiered composed sets (j7c / j68c / j71c / jworldc / j72c pick steps)
against the WRITER's seeds (j68 / j72: origin/main = LIVE; j7 / fseeds / wseeds: 7aafa990, the writer files brought in unchanged), way matched by its text.
  KIND  (text = effect): every way keeps at least one of the writer's own loss kinds (Sức / Bạc / a person's liking / Danh …, base key) — its cost may be
        scaled or get Sức ADDED, never replaced. A way whose writer loss kinds are ALL gone → FAIL (the 18 ways of the RV (2) list).
  PASSIVE (RULING C14, law 2 «NẶNG must cost more AND gain more»): a «back off / rest» way whose only gain is Sức (gain keys == {suc}) is never NẶNG (tier 2 of 3) → FAIL.
  RISE  (law 2): every set passes the tier audit (cseeds_rise.audit_ok = classify mono), with its one named exemption REST FLOOR (cseeds_rise.rest_floor, Foreman E C14 ruling).
usage: python3 dev/test/tier-text-scan.py [--list]      MUT=passive (move one passive way to NẶNG) / MUT=dropkind (replace one way's loss by Sức) /
       MUT=floor (a REST FLOOR set's NHẸ gains thiện cảm instead of Sức: non-passive NHẸ above VỪA) must FAIL"""
import json, os, sys, subprocess, copy
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
sys.path.insert(0, os.path.join(ROOT, 'dev/tools')); import cseeds_tier as C, cseeds_rise as Rr
T = 'dev/handover/content/thin/'
FILES = {'j7': (['j7seeds.md'], '7aafa990'), 'j68': (['j68seeds_%s.md' % x for x in 'abcd'], 'origin/main'),
         'j71': (['fseeds_a.md', 'fseeds_b.md'], '7aafa990'), 'wc': (['wseeds_a.md', 'wseeds_b.md'], '7aafa990'), 'j72': (['j72seeds_a.md', 'j72seeds_b.md'], 'origin/main')}
MUT = os.environ.get('MUT', '')
# the ONE way left on Sức, listed (not hidden): RV (2) puts it among the «weaker» ways («cost kind not tied to text, Sức acceptable») and no text-true
# placement exists (writer keys only: «An thần» Sức/thiện cảm 1 = 4 points is dearer than any 2-step Tai mắt + Sức cost of «Bổ huyết»)
EXEMPT = {('j72c-court-061#1', 'Bổ huyết'): 'RV (2) «weaker, Sức acceptable»; no text-true placement (writer Tai mắt 1 cannot rise above «An thần» thiện cảm 1)'}
def rows(txt): return [json.loads(l) for l in txt.split('\n') if l.strip().startswith('{')]
def git(rev, f):
    r = subprocess.run(['git', '-C', ROOT, 'show', f'{rev}:{f}'], capture_output=True, text=True)
    return r.stdout if r.returncode == 0 else ''
def sets(fam, r):
    if fam == 'j72': return [(f"{r['id']}#{i}", st['opts'], 'n') for i, st in enumerate(r.get('steps') or []) if st.get('t') == 'pick']
    if not r.get('stances'): return []
    return [(r['id'], [w for w in r['stances'].values() if w.get('gain') is not None], 'text')]
def kinds(d): return {C.base(k) for k in (d or {})}
def passive(w): return kinds(w['gain']) == {'suc'}
bad = {'KIND': [], 'PASSIVE': [], 'RISE': []}; n = {'sets': 0, 'ways': 0, 'matched': 0, 'passive': 0}; mut_done = False
for fam, (fs, wrev) in FILES.items():
    F = C.Fam(fam)
    for f in fs:
        cur = rows(open(os.path.join(ROOT, T, f), encoding='utf-8').read()); wr = {r['id']: r for r in rows(git(wrev, T + f))}
        for r in cur:
            w0 = wr.get(r['id']); tier = r.get('tier') or 'm'
            for (sid, ways, tk) in sets(fam, r):
                if len(ways) < 2: continue
                ways = copy.deepcopy(ways)
                if MUT == 'passive' and not mut_done and passive(ways[0]) and len(ways) == 3: ways = ways[1:] + ways[:1]; mut_done = True
                if MUT == 'dropkind' and not mut_done and sid == 'j68c-day-042': ways[0]['loss'] = {'suc': sum(ways[0]['loss'].values())}; ways[1]['loss'] = {'suc': sum(ways[1]['loss'].values())}; ways[2]['loss'] = {'suc': sum(ways[2]['loss'].values())}; mut_done = True
                if MUT == 'floor' and not mut_done and len(ways) == 3 and passive(ways[0]):
                    P = [F.pts(w['gain'], tier) for w in ways]
                    if P[0] > P[1]: ways[0]['gain'] = {'rel.A' if fam != 'j7' else 'friend.target': sum(ways[0]['gain'].values())}; mut_done = True
                n['sets'] += 1
                wm = {}
                if w0:
                    for (_, ww, _) in [s for s in sets(fam, w0) if s[0] == sid]:
                        wm = {x.get(tk): x for x in ww}
                for i, w in enumerate(ways):
                    n['ways'] += 1
                    if passive(w):
                        n['passive'] += 1
                        if i == 2: bad['PASSIVE'].append((sid, ['NHẸ', 'VỪA', 'NẶNG'][i], w.get(tk), w['gain'], w['loss']))
                    o = wm.get(w.get(tk))
                    if o is None: continue
                    n['matched'] += 1
                    ol = kinds(o['loss'])
                    if ol and not (ol & kinds(w['loss'])) and (sid, w.get(tk)) in EXEMPT: n.setdefault('exempt', []).append(f"{sid} «{w.get(tk)}»: {EXEMPT[(sid, w.get(tk))]}"); continue
                    if ol and not (ol & kinds(w['loss'])): bad['KIND'].append((sid, w.get(tk), 'writer', o['gain'], o['loss'], 'now', w['gain'], w['loss']))
                W_ = sorted(ways, key=lambda w: F.pts(w['loss'], tier))
                if Rr.rest_floor(W_) and F.pts(W_[0]['gain'], tier) > F.pts(W_[1]['gain'], tier): n.setdefault('floor', []).append(sid)
                if not Rr.audit_ok(F, ways, tier): bad['RISE'].append((sid, [(w['gain'], w['loss']) for w in ways]))
for x in n.get('exempt', []): print('  exempt (listed):', x)
print(f"  REST FLOOR used (NHẸ = Sức-only rest way gains more than VỪA on the rough scale): {len(n.get('floor', []))} sets: {' '.join(n.get('floor', []))}")
print(f"TIER-TEXT: sets {n['sets']} · ways {n['ways']} · matched to the writer by text {n['matched']} · passive (Sức-only gain) ways {n['passive']}")
fail = 0
for k, L in bad.items():
    print(f"  {k}: {len(L)} bad")
    if L: fail += 1
    for x in (L if '--list' in sys.argv else L[:8]): print('    ', json.dumps(x, ensure_ascii=False))
if MUT and not mut_done: print('MUT not applied'); fail += 1
print(f"TIER-TEXT{' [MUT '+MUT+']' if MUT else ''}: {'%d FAIL' % fail if fail else 'ALL PASS'}"); sys.exit(1 if fail else 0)
