# RV-E2-31 — review/le1-test-gaps c82d6387 (= b051db26 test-only + drop of idx-live.html) on LE-1 bundle 2 2c058f7b
Reviewer RV-E2-31 session_01DgYSWpH2keDnRsRWEVLgs8 · Foreman E2 c4 · author LE-1 session_01DgYSWoYc6EvzGwTHLv8dcv (not me).
PRIORITY #1 CHECK: Foreman E2 c4 order (UNIT 2) | main: dev/test/act-merge-j1-deck.test.js, dev/test/coop-guest-maid.js; jone.js K-TIER-RANGE tierRows; BAL.promo.cap (OD L1794 table) | review/*: review/le1-test-gaps, review/le1-bundle-2 | claims: none other.
KIT CHECK: n/a (test-only, no UI).

## VERDICT: PASS c82d6387 (test-only; lands inside LE-1 bundle 2, not a main descendant on its own)
| check | result |
|---|---|
| no game code changed | diff 2c058f7b..c82d6387 = dev/test/act-merge-j1-deck.test.js (1 line), dev/test/coop-guest-maid.js (3 lines), idx-live.html deleted (23.7 MB LIVE copy, never ship). No dev/build, no built file. |
| j1-deck not weakened | a tier row is now legal when its bare name is a way OR the door's own name. Checked jone.js tierRows: one open way → «<way> · <tier>»; several open ways → range face titled by the door (K-TIER-RANGE). Any other row still FAILs; the non-tier exact-match assert is unchanged. Runs on the b2 build: after 3/3 FAIL 0, before 3/3 FAIL 0 here (the multi-way «Hầu việc» case did not come up in my 3 lives; LE-1's 2/4 before-FAIL accepted on the code reading). |
| coop-guest-maid not weakened | setup only: the rank given to B (and in RISE when the household is full) = the lowest rank with BAL.promo.cap[r][0] ≥ 2 (law 4: read from BAL, was a typed rank 1 that the OD L1794 table now gives [1,0]); the assert `cap[0]>=2 && has<=cap` is unchanged. Before: FAIL step B {"rank":1,"cap":[1,0]} + FAIL path 1. After: step B ok (rank 2, cap [2,0]) + the whole live path 1 ok (rise, stand-in, relay, same consort both sides, links moved). |
| still open (not this unit) | path 2 (relay dropped → rejoin) rows FAIL in my after-run: «second maid rose», «request and stand-in survive», host «nothing yet» / «applied from her blob». LE-1 reports these relay rows FAIL on LIVE 2/3 too = co-op world flake, OPEN for its owner; the change does not touch path 2's logic. |
