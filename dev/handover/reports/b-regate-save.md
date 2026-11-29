# B-REGATE-SAVE (session_01N1tNP6ajNXYbzLks3Tf6AE, depth 6, START_CTX ~4 %) — worker of Foreman B
PRIORITY #1 CHECK ('save-fail-warn|saveBlocked|kk77'): OD 0 | ledger 0 | claims (this seat) | main: kk77 c1985419 in LIVE since LC38 ui2 81f9733c; save-fail-warn-r2 in LIVE since LC39 save unit 7bf48fc5 | review/*: save-fail-warn, -r2, lc38-save, lc39-save | reused the r2 gates (reports/save-fail-warn.md), no new code.

## Result (28/11 23:45Z): B save gate set on LIVE 7bf48fc5 = PASS
| gate | LIVE 7bf48fc5 |
|---|---|
| save-fail-warn.js (Fold + iPad) | 37/37 ALL OK (Fold chip SEEN = kk77 fix holds) |
| MUTATE=1 / MUTATE=2 | FAIL 27 / FAIL 3 (test bites) |
| same test on pre-unit LIVE fc921460 | FAIL 28 (LIVE before the unit was silent) |
| r10e-savewrite-scan.py | 16 writers / 0 silent |
| r10e-saveblocked.js | ALL OK |
| flight-save.js | ALL PASS |
| SUL save-unseen-lists.js | PASS 32/32 |
| save-rewind.js | PASS 4/4 |
| oldsave-r1.js (old = fc921460 build) | 16/16 |

Not run on 7bf48fc5: quickcheck (LC39 lands with its own; the r3 quickcheck is below).

## Earlier (now fallback only, not a landing candidate): review/save-fail-warn-r3 016b3089
= 909096b2 + merge LIVE 3211955a + merge kk77 c1985419 + merge LIVE fc921460 (2-parent merges; conflicts only index.html + sw.js, rebuilt; assets.json = LIVE; delta vs fc921460 = r2 source only). Gates: sfw 37/37 · M1 27 / M2 3 FAIL · LIVE 28 FAIL · scan 16/0 · saveblocked · one-core-guard · SUL 30/32 (see T1) · rewind 4/4 · oldsave 16/16 · quickcheck ALONE PASS (586 s, render 342/277, tab 564/574, buổi 2038/3276, tasks>200 35/35; core gates PASS). On 3211955a + kk77 (137d506e) everything incl. SUL 32/32 + quickcheck PASS. Superseded by LC39's own save unit (Foreman B lane change 21:42Z).

## T1 (LIVE-side, intermittent; FYI, not a play-stopper as far as seen)
SUL Fold flip-year s1 (Lục Hàm Yên, 1.12.2.3 → 2.1.0.0): when the «Khảo hạch tấn phong» exAsk card (jexam.js exAsk: Q.push with go-functions = code card, no regenerator at the flip) is waiting, a true reload LOSES it («LOST 1: Khảo hạch tấn phong*»). Seen on r3 (2 rows) and on pure LIVE fc921460 (1/16 Fold); the 7bf48fc5 run did not queue the card (PASS). Not in any save-fail-warn delta. Why not a play-stopper: the Hành sự card «Khảo hạch tấn phong» (exAdd) and the log line stay, so she can still sit the exam in its window. Fix owner: jexam / SUL «code cards» family (parking lot unless a robot shows a missed window). Evidence: scratch sul.txt lines (not in git).

Seat DONE. No handover needed.
