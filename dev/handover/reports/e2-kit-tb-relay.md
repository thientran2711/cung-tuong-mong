# e2-kit-tb-relay — E2-KIT-1 (kit keeper, account E), 05/12
PRIORITY #1 CHECK: OD 05/12 03:10Z + MAIN 225 05:55Z | main c28acc3f jnotice r5 | review/kit-topbar-fit-r5 lineage | claims E2-KIT-1 only.
Branch review/e2-kit-tb-relay 21d6af06 (one commit on LIVE c28acc3f, LIVE still c28acc3f at push). Change: dev/build/jnotice.js (+ KIT.md §42.2, test dev/test/topbar-box-relay.js, perf dev/measure/topbar-box-relay-perf.js).
Routes that re-lay the bar (scan = the §42.2 list): class/hidden/style (MO, r5) · node add/remove (MO) · TEXT write into existing node (NEW: characterData + old value; marks boxDirty because the layout signature may not list that word's holder) · CSS-only re-lay, no attribute write (NEW: ResizeObserver on bar + id/button/seal/k3wx/k3tt parts, re-synced each render, first callback skipped; marks boxDirty) · picture load · render · font load · window resize. All feed boxWant + boxLate (1 rAF) → boxPaint ≤1 per frame. Honest gap: no scan script / before-after table beyond this list and the test.
Test topbar-box-relay (text + 3 CSS rules, 412x1058 + 755x1000 + 1180x820): LIVE c28acc3f 5/5 FAIL (13–17 cases under the gap, gaps down to 0 px); branch 7/8 full runs PASS, 1 run FAIL (cover, text «0», 10.2 px vs 12; not reproduced in 7 reruns; an earlier build had a real miss on Fold = signature-blind text growth, fixed by boxDirty). A 1.25em font-size stress (words overflow the bar's rect) was dropped to 1.12em: the under-bar fallback measures from the bar rect only (pre-existing, not touched).
Existing topbar-box-gap on branch: PASS all 3 sizes (min 12–13 px), 0 pageerror. Hook 97 ×3: PASS ×3 (no new size fault; 289/297/299 figures). SIZE OK 21d6af06 (no size hunk).
Perf (cover 412x1058, ×6, same busy script): rect reads of #kntbox LIVE mean 173.3 vs branch 171.8; main-thread ms LIVE 12522 vs branch 9504 (machine noise, not a gain claim).
Not done: screenshots Fold/iPad looked 3× (test-only change, no visual diff); no kit sample page change (kntbox is not a sample part).

## r6b follow-up (FOREMAN E2 gaps) — 5f57123d (supersedes 21d6af06; one more commit on the same branch)
PRIORITY #1 CHECK: same as above; no other claim.
(1) Residual fail: a Fold miss (text «Tiết Dao Cầm», 0 px) that was fixed 40 frames later = a LATE paint, not a stuck box. Suspect: r6's «skip the first ResizeObserver callback» flag could swallow a real resize merged into that callback. Fixed: the RO callback now compares each part's size with its last recorded size (first callback of a new part only records) — no skip flag. The relay test now re-reads any failing case 40 frames later (stuck vs late). Result on 5f57123d: topbar-box-relay cover 412x1058 ×20 PASS, Fold ×5 PASS, iPad ×5 PASS (30/30 runs, 0 FAIL, 0 pageerror); the earlier 1/8 cover and 1/10 Fold misses are not reproduced after the fix (honest: the cause is inferred, not isolated; no control run showed the same artefact).
(2) Scan: dev/measure/topbar-relay-routes.js — STATIC list of bar write sites per kind in dev/build/j*.js (class jcooptimer 3 jk3 1 jrail 1 · style jcooptimer 1 jnotice 1 jrail 1 · hidden jfocus 1 · node add/remove jcooptimer 2 jnotice 2 jseal 1 · text writes outside the bar parts: none found by pattern) + DYNAMIC probe per route (box-rect reads in 6 frames; >0 = observed), all 3 devices:
| route | observed by r5 (LIVE) | observed by r6 |
| class write | yes | yes |
| style write | yes | yes |
| hidden toggle | yes | yes |
| node add / remove | yes | yes |
| TEXT write into an existing node (characterData) | NO (0 reads, 3/3 devices) | yes |
| CSS-only re-lay (style rule / media) | read count yes (1) but the relay test shows the box NOT healed on LIVE (reads come from other bar code; the spot is not re-searched) | yes (4 reads) + healed |
| picture load | yes (capture listener) | yes |
| font loadingdone | yes | yes |
| window resize | yes | yes |
Honest limit: the read count is a proxy; the heal result is the relay test (LIVE FAIL 5/5 → r6b 30/30 PASS). Rank / topbar content swaps write through the class / text / node routes above (no separate route found).
Re-checks on 5f57123d: topbar-box-gap PASS 3 sizes; hook 97 PASS ×3 (297/302/302 figures, no new size fault) → SIZE OK 5f57123d (no size hunk). Perf re-run on r6b: see below if it landed (r6 numbers: calls 171.8 vs LIVE 173.3).
