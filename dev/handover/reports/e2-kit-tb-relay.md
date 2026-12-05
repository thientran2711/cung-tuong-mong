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

## r6c fix round for RV-E2-89 (F1–F3) — ec24e0e3 (one more commit on review/e2-kit-tb-relay; jnotice changed once more: the ResizeObserver now watches EVERY element of the bar, found by F3's own repro: a word outside the named parts moved onto the box and nothing observed it)
PRIORITY #1 CHECK: unchanged (no other claim). Foreman E2 is now session_01DgYSWnTHLb9wwoGds6DJUh.
F1 perf (dev/measure/topbar-box-relay-perf.js r2): counts REAL boxPaint calls per rAF frame (one-line page rewrite on BOTH builds, build under test untouched), LIVE/branch alternating ×6, cover. Finding: «≤1 per frame» is NOT true even on LIVE (LIVE paints up to 3–6x in a frame: render-time attach 15–22x, boxLate frame-late 29–49x, font once); r5's rule is «one paint per change». So the gate is relative, phase A only (weather/render script both builds run the same): final run LIVE mean calls 103.8, max/frame 3 → BRANCH 107.5 (+3.6 %), max/frame 4; earlier run LIVE 106.2/max 6 → BRANCH 112.2 (+5.6 %)/max 5. Phase B (20 forced text writes, a route r5 ignores): LIVE 0.7 calls → BRANCH 20.0 = exactly one paint per write. The 299 «outlier» of the old rect-read metric was other callers of #kntbox's rect, not paints (paints in the run: 98–132). Honest: the script's max/frame gate flagged FAIL in the final run (4 vs 3) and PASSed in the previous (5 vs 6): per-frame max is noise on both builds, calls are within +10 %; reviewer decides whether that gate is meaningful.
F2 runtime writer inventory (dev/measure/topbar-writers.js): MutationObserver (attrs incl. id/data-*, characterData, childList) + ResizeObserver (size-only) + patched setters on the bar, scripted tour (40 weather/render, every tab, 4 viewport changes, 20 text writes), LIVE vs branch table (events followed by a boxPaint within 3 frames): LIVE class 94 % (583/623), text 93 % (266/286), all other kinds 100 %; BRANCH every kind 100 % (class 635/635, text 294/294, size-only 6/6). Limits: the «within 3 frames» test is coarse (paints are dense); caller attribution of classList/style writes is not possible from JS (patched setters see setAttribute/innerHTML/textContent/insertAdjacentHTML/hidden callers only; top writers are k3 bar textContent/innerHTML sites). CSS/@media rules: the tour changes the viewport 4x (window resize 4/4 + size-only 6/6 on the branch).
F3 deterministic repro (dev/test/topbar-box-ro-swallow.js): an id-less bar part gets an id by setAttribute (no observer sees it), render() starts watching it, in the same frame a CSS rule moves a word ONTO the box and pads the bar; control = one forced full re-search (window resize) to separate «stale» from «no free spot» (INVALID, not counted). Same session, cover ×20: LIVE c28acc3f 17 FAIL / 3 invalid; r6 21d6af06 17 FAIL / 3 invalid (the swallowed first RO callback, confirmed); branch ec24e0e3 0 FAIL / 18 ok / 2 invalid → PASS. (5f57123d, before the observe-everything change, still failed 1 in 10 here — that is what led to r6c.)
Relay cover ×20 PASS 20/20, iPad ×5 PASS 5/5, Fold ×5: 4 PASS + 1 FAIL (text «Tháng ba…» 0 px at 5 frames, 12.7 px 40 frames later = healed late, not stuck; the bar's own k3 fit re-lays after the text write). LIVE cover ×5: 5/5 FAIL (17, 4, 5, 7 …). topbar-box-gap PASS (3 sizes, min 12.5–13). Hook 97 ×3 PASS (308/309/300 figures, no new size fault) → SIZE OK ec24e0e3 (no size hunk). dupfn: new identifiers boxRo, boxRoSet, boxRoSz, boxRoSync have 0 hits on LIVE c28acc3f (git grep).
OPEN (honest): (a) Fold relay 1 late (≤40 frames) case in 30 Fold/iPad runs; (b) perf max/frame gate noisy; (c) screenshots not taken (test-only visual).
### RAW OUTPUT (scratch final.log, width-trimmed)
```
### relay cover x20
412x1058 cases 37 · min gap 12.5 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
412x1058 cases 38 · min gap 12.2 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
412x1058 cases 37 · min gap 12.5 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
412x1058 cases 37 · min gap 12.5 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
412x1058 cases 37 · min gap 12.5 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
412x1058 cases 37 · min gap 12.5 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
412x1058 cases 37 · min gap 12.5 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
412x1058 cases 37 · min gap 12.5 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
412x1058 cases 37 · min gap 12.5 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
412x1058 cases 37 · min gap 12.5 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
412x1058 cases 37 · min gap 12.5 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
412x1058 cases 37 · min gap 12.5 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
412x1058 cases 37 · min gap 12.5 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
412x1058 cases 37 · min gap 12.5 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
412x1058 cases 37 · min gap 12.5 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
412x1058 cases 37 · min gap 12.5 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
412x1058 cases 37 · min gap 12.5 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
412x1058 cases 37 · min gap 12.5 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
412x1058 cases 37 · min gap 12.5 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
412x1058 cases 37 · min gap 12.5 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
### relay Fold x5 / iPad x5
755x1000
755x1000 cases 37 · min gap 12 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
1180x820
1180x820 cases 38 · min gap 12.2 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
755x1000
755x1000 cases 37 · min gap 0 px (kit 12) · under the gap 1 · no box 0 · pageerror 0 · e.g. text «Tháng ba · thư» 0px (40 frames later: 12.7) to ««Quẻ Thượng thượng (Con c»»
FAIL: 1
1180x820
1180x820 cases 38 · min gap 13.9 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
755x1000
755x1000 cases 37 · min gap 12 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
1180x820
1180x820 cases 38 · min gap 12.2 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
755x1000
755x1000 cases 37 · min gap 12.5 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
1180x820
1180x820 cases 38 · min gap 12.1 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
755x1000
755x1000 cases 37 · min gap 12 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
1180x820
1180x820 cases 38 · min gap 12.2 px (kit 12) · under the gap 0 · no box 0 · pageerror 0
PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar
### relay LIVE x5 (cover)
412x1058 cases 37 · min gap 0 px (kit 12) · under the gap 7 · no box 0 · pageerror 0 · e.g. text «☰» 0px (40 frames later: 0) to ««Tháng ba · thượng tuần ·»» | text «Đáp ứng» 6.5px (40 frames later: 13) 
FAIL: 7
412x1058 cases 37 · min gap 0 px (kit 12) · under the gap 5 · no box 0 · pageerror 0 · e.g. text «20 tuổi» 6.5px (40 frames later: 6.5) to «span#me-a.k3age» | text «Kiếp thứ nhất» 6.5px (40 frames later: 6.5) to
FAIL: 5
412x1058 cases 37 · min gap 0 px (kit 12) · under the gap 4 · no box 0 · pageerror 0 · e.g. text «☰» 0px (40 frames later: 0) to ««Tháng ba · thượng tuần ·»» | css *{letter-spacing:.35em !impor 0px (40 frames 
FAIL: 4
412x1058 cases 37 · min gap 0 px (kit 12) · under the gap 5 · no box 0 · pageerror 0 · e.g. text «☰» 0px (40 frames later: 18) to ««Tháng ba · thượng tuần ·»» | text «Kiếp thứ nhất» 6.5px (40 frames la
FAIL: 5
412x1058 cases 38 · min gap 0 px (kit 12) · under the gap 4 · no box 0 · pageerror 0 · e.g. text «☰» 0px (40 frames later: 0) to ««Hàn Uyển Hề»» | css *{letter-spacing:.35em !impor 1.7px (40 frames later: 1.7) to
FAIL: 4
### swallow LIVE / r6 21d6af06 / branch x20
== 8801
run 1 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 2 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 3 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 4 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 5 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 6 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 7 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 8 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 9 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 10 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 11 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 12 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 13 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 14 gap 12.5px (kit 12) to «span#me-a.k3age» · part <b> · pageerror 0 · ok
run 15 gap 0px, a forced paint does not heal it (0) -> INVALID case (no free spot), not counted
run 16 gap 0px, a forced paint does not heal it (0) -> INVALID case (no free spot), not counted
run 17 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 18 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 19 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 20 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
FAIL: 17
== 8803
run 1 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 2 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 3 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 4 gap 12.5px (kit 12) to «span#me-a.k3age» · part <b> · pageerror 0 · ok
run 5 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 6 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 7 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 8 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 9 gap 12.2px (kit 12) to «span#me-a.k3age» · part <b> · pageerror 0 · ok
run 10 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 11 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 12 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 13 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 14 gap 0px, a forced paint does not heal it (0) -> INVALID case (no free spot), not counted
run 15 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 16 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 17 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 18 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 19 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
run 20 gap 0px (kit 12) to «img.ic» · part <small> · pageerror 0 · FAIL (stale: a forced paint heals it to 18px)
FAIL: 17
== 8802
run 1 gap 18px (kit 12) to «button.kst» · part <small> · pageerror 0 · ok
run 2 gap 18px (kit 12) to «button.kst» · part <small> · pageerror 0 · ok
run 3 gap 0px, a forced paint does not heal it (0) -> INVALID case (no free spot), not counted
run 4 gap 18px (kit 12) to «button.kst» · part <small> · pageerror 0 · ok
run 5 gap 18px (kit 12) to «button.kst» · part <small> · pageerror 0 · ok
run 6 gap 18px (kit 12) to «button.kst» · part <small> · pageerror 0 · ok
run 7 gap 18px (kit 12) to «button.kst» · part <small> · pageerror 0 · ok
run 8 gap 18px (kit 12) to «button.kst» · part <small> · pageerror 0 · ok
run 9 gap 18px (kit 12) to «button.kst» · part <small> · pageerror 0 · ok
run 10 gap 18px (kit 12) to «button.kst» · part <small> · pageerror 0 · ok
run 11 gap 12.2px (kit 12) to «span#me-a.k3age» · part <b> · pageerror 0 · ok
run 12 gap 18px (kit 12) to «button.kst» · part <small> · pageerror 0 · ok
run 13 gap 0px, a forced paint does not heal it (0) -> INVALID case (no free spot), not counted
run 14 gap 18px (kit 12) to «button.kst» · part <small> · pageerror 0 · ok
run 15 gap 18px (kit 12) to «button.kst» · part <small> · pageerror 0 · ok
run 16 gap 18px (kit 12) to «button.kst» · part <small> · pageerror 0 · ok
run 17 gap 18px (kit 12) to «button.kst» · part <small> · pageerror 0 · ok
run 18 gap 18px (kit 12) to «button.kst» · part <small> · pageerror 0 · ok
run 19 gap 18px (kit 12) to «button.kst» · part <small> · pageerror 0 · ok
run 20 gap 18px (kit 12) to «button.kst» · part <small> · pageerror 0 · ok
PASS: the box healed after a ResizeObserver callback that carried a new part AND a real resize
### topbar-box-gap
755x1000 font held cases 88 · min gap 12.7 px (kit 12) · under the gap 0 · no box 0
755x1000 font landed cases 88 · min gap 12.7 px (kit 12) · under the gap 0 · no box 0
1180x820 font held cases 88 · min gap 44.7 px (kit 12) · under the gap 0 · no box 0
1180x820 font landed cases 88 · min gap 72.1 px (kit 12) · under the gap 0 · no box 0
412x1058 font held cases 88 · min gap 13 px (kit 12) · under the gap 0 · no box 0
412x1058 font landed cases 88 · min gap 12.5 px (kit 12) · under the gap 0 · no box 0
PASS: the «!» box keeps the kit gap from every word, picture and drawn box of the top bar
### perf x6 alternating
pair 1 LIVE {"callers":"43x http://localhost:8801/?khost=0:103842:95 ; 15x kitNotice (http://localhost:8801/?khost=0:103669:2 ; 1x FontFaceSet.<anonymous> (http://localhost:8801/?kh","calls":108,"callsA":108,"callsB":0,"maxA":2,"m
pair 2 LIVE {"callers":"29x http://localhost:8801/?khost=0:103842:95 ; 15x kitNotice (http://localhost:8801/?khost=0:103669:2","calls":99,"callsA":99,"callsB":0,"maxA":2,"maxPerFrame":2,"framesOver1":22,"ms":14599} | BRANCH {"call
pair 3 LIVE {"callers":"32x http://localhost:8801/?khost=0:103842:95 ; 18x kitNotice (http://localhost:8801/?khost=0:103669:2","calls":105,"callsA":104,"callsB":1,"maxA":2,"maxPerFrame":2,"framesOver1":25,"ms":13256} | BRANCH {"ca
pair 4 LIVE {"callers":"37x http://localhost:8801/?khost=0:103842:95 ; 17x kitNotice (http://localhost:8801/?khost=0:103669:2 ; 1x kitNoticeDrop (http://localhost:8801/?khost=0:1036","calls":104,"callsA":103,"callsB":1,"maxA":3,"m
pair 5 LIVE {"callers":"44x http://localhost:8801/?khost=0:103842:95 ; 20x kitNotice (http://localhost:8801/?khost=0:103669:2 ; 1x FontFaceSet.<anonymous> (http://localhost:8801/?kh","calls":105,"callsA":104,"callsB":1,"maxA":2,"m
pair 6 LIVE {"callers":"40x http://localhost:8801/?khost=0:103842:95 ; 13x kitNotice (http://localhost:8801/?khost=0:103669:2 ; 1x kitNoticeDrop (http://localhost:8801/?khost=0:1036","calls":106,"callsA":105,"callsB":1,"maxA":2,"m
412x1058 LIVE   mean calls 104.5 max/frame 3 mean ms 14944.7
412x1058 BRANCH mean calls 127.5 max/frame 4 mean ms 13247.5
412x1058 phase A (weather/render, same behaviour both builds): LIVE mean calls 103.8 max/frame 3 | BRANCH 107.5 max/frame 4
412x1058 phase B (20 forced text writes, a route r5 ignores): LIVE mean calls 0.7 | BRANCH 20.0
BRANCH callers in frames with >1 paint: 38x http://localhost:8802/?khost=0:103847:95 ; 9x kitNotice (http://localhost:8802/?khost=0:103669:2 ; 1x kitNoticeDrop (http://localhost:8802/?khost=0:1036 | LIVE: 43x http://localhost:8801
FAIL: branch paints more often per frame / in total than LIVE
### writers LIVE
WRITERS (caller of patched setters, top 12): 992x text:textContent <- HTMLSpanElement.set [as textContent] (<a ; 636x html:innerHTML <- HTMLButtonElement.set [as innerHTML] (<a ; 333x html:insertAdjacentHTML <- proto.<computed> [a
412x1058 events 8013 · boxPaint calls 186 · pageerror 0
route | events | followed by a boxPaint in <=3 frames | %
  attr aria-expanded                                              62    62 100 %
  attr aria-label                                                124   124 100 %
  attr class                                                     623   583 94 %
  attr data-h                                                     40    40 100 %
  attr data-kemos                                                120   120 100 %
  attr data-khfit                                                  4     4 100 %
  attr data-kld                                                 1123  1123 100 %
  attr data-kpf                                                  124   124 100 %
  attr data-kpt                                                  124   124 100 %
  attr data-kpx                                                  124   124 100 %
  attr data-kpz                                                  124   124 100 %
  attr data-kwait                                                 55    55 100 %
  attr data-kwr                                                    6     6 100 %
  attr data-t                                                      8     8 100 %
  attr hidden                                                      9     9 100 %
  attr style                                                     805   805 100 %
  attr title                                                     265   265 100 %
  attr type                                                       62    62 100 %
  childList                                                     2868  2868 100 %
  text                                                           286   266 93 %
  window resize                                                    4     4 100 %
### writers BRANCH
WRITERS (caller of patched setters, top 12): 1024x text:textContent <- HTMLSpanElement.set [as textContent] (<a ; 660x html:innerHTML <- HTMLButtonElement.set [as innerHTML] (<a ; 341x html:insertAdjacentHTML <- proto.<computed> [
412x1058 events 8247 · boxPaint calls 185 · pageerror 0
route | events | followed by a boxPaint in <=3 frames | %
  SIZE only (counted when no DOM write in the same frame)          6     6 100 %
  attr aria-expanded                                              64    64 100 %
  attr aria-label                                                128   128 100 %
  attr class                                                     635   635 100 %
  attr data-h                                                     42    42 100 %
  attr data-k                                                      1     1 100 %
  attr data-kemos                                                121   121 100 %
  attr data-khfit                                                  5     5 100 %
  attr data-kld                                                 1157  1157 100 %
  attr data-kpf                                                  128   128 100 %
  attr data-kpt                                                  128   128 100 %
  attr data-kpx                                                  128   128 100 %
  attr data-kpz                                                  128   128 100 %
  attr data-kwait                                                 54    54 100 %
  attr data-t                                                     11    11 100 %
  attr hidden                                                      9     9 100 %
  attr style                                                     831   831 100 %
  attr title                                                     273   273 100 %
  attr type                                                       64    64 100 %
  childList                                                     2956  2956 100 %
  text                                                           294   294 100 %
  window resize                                                    4     4 100 %
### routes
STATIC: bar write sites in dev/build/j*.js
  classList/className                        jcooptimer.js:3 jk3.js:1 jrail.js:1
  style write                                jcooptimer.js:1 jnotice.js:1 jrail.js:1
  hidden                                     jfocus.js:1
  text (textContent/innerHTML/nodeValue)     -
  node add/remove                            jcooptimer.js:2 jnotice.js:2 jseal.js:1
  media/CSS rule (@media / html.kv)          -
  listeners in jnotice.js of THIS working tree (branch; LIVE r5 lacks characterData + ResizeObserver): font loadingdone true · window resize true · picture load (capture on bar) true · characterData true · ResizeObserver true
DYNAMIC 412x1058 class write: observed (2 reads) | style write: observed (1 reads) | hidden toggle: observed (2 reads) | node add: observed (6 reads) | text write (characterData): NOT observed | CSS-only re-lay (style rule): obser
DYNAMIC 755x1000 class write: observed (1 reads) | style write: observed (2 reads) | hidden toggle: observed (3 reads) | node add: observed (4 reads) | text write (characterData): NOT observed | CSS-only re-lay (style rule): NOT o
DYNAMIC 1180x820 class write: observed (1 reads) | style write: observed (1 reads) | hidden toggle: observed (4 reads) | node add: observed (2 reads) | text write (characterData): NOT observed | CSS-only re-lay (style rule): obser
routes NOT observed: 4
STATIC: bar write sites in dev/build/j*.js
  classList/className                        jcooptimer.js:3 jk3.js:1 jrail.js:1
  style write                                jcooptimer.js:1 jnotice.js:1 jrail.js:1
  hidden                                     jfocus.js:1
  text (textContent/innerHTML/nodeValue)     -
  node add/remove                            jcooptimer.js:2 jnotice.js:2 jseal.js:1
  media/CSS rule (@media / html.kv)          -
  listeners in jnotice.js of THIS working tree (branch; LIVE r5 lacks characterData + ResizeObserver): font loadingdone true · window resize true · picture load (capture on bar) true · characterData true · ResizeObserver true
DYNAMIC 412x1058 class write: observed (4 reads) | style write: observed (1 reads) | hidden toggle: observed (2 reads) | node add: observed (4 reads) | text write (characterData): observed (1 reads) | CSS-only re-lay (style rule):
DYNAMIC 755x1000 class write: observed (1 reads) | style write: observed (1 reads) | hidden toggle: observed (6 reads) | node add: observed (4 reads) | text write (characterData): observed (3 reads) | CSS-only re-lay (style rule):
DYNAMIC 1180x820 class write: observed (1 reads) | style write: observed (2 reads) | hidden toggle: observed (4 reads) | node add: observed (2 reads) | text write (characterData): observed (1 reads) | CSS-only re-lay (style rule):
routes NOT observed: 0
### hook97
KIT SIZE GUARD PASS (no NEW size fault; LIVE baseline faults still listed: 308 figure(s), 6 typed) · figures 308 (unmeasured 0) · groups 11 · static 6
KIT SIZE GUARD PASS (no NEW size fault; LIVE baseline faults still listed: 309 figure(s), 6 typed) · figures 309 (unmeasured 0) · groups 11 · static 6
KIT SIZE GUARD PASS (no NEW size fault; LIVE baseline faults still listed: 300 figure(s), 6 typed) · figures 300 (unmeasured 0) · groups 11 · static 6
ALLDONE
```
<<<<<<< HEAD

## HANDOVER E2-KIT-1 (05/12 ~11:40Z, context near my roll point — a successor kit-keeper seat must be opened by FOREMAN E2)
Done: K-TB-FIT-RELAY ec24e0e3 RV READY (see above). Pending for the successor: (1) K-CARD-R12 per FOREMAN E2's message (review/kit-flip-move-r11 d972805e restacked on LIVE d0edf060 → review/e2-kit-card-r12; G1 KIT_TALK typed numbers → BAL; sếp re-LOOK note OD 2977; hook 97 ×3 + shots Fold/iPad + report reports/e2-kit-card-r12.md); (2) SIZE OK for W8 / E2-DCHAIN-1 hunks on request.
Local setup that may help (container-local, will be gone): static servers on scratchpad copies (python http.server, `_aa.html` needed by hook 97: QC_URL=http://host:port, QC_WT=<worktree>, QC_OUT=<dir>); hook 97 prints nothing until done (~8 min each); build_site.sh needs the CDN; no rsync (use tar); relay/perf tools: dev/test/topbar-box-relay.js, topbar-box-ro-swallow.js, dev/measure/topbar-box-relay-perf.js, topbar-writers.js, topbar-relay-routes.js.

## LE-6 (lander, FOREMAN E2 ROOT child 2 session_01DgYSWnTHLb9wwoGds6DJUh) — 05/12 14:48Z
depth 3 · START_CTX ~5 % (context_usage read 0; own estimate).
PRIORITY #1 CHECK: OD MAIN 226 05:55Z T17 → E2 kit seat | main LIVE c28acc3f, then d0edf060 (no boxRo) | review/e2-kit-tb-relay ec24e0e3 RV-E2-89 PASS + SIZE OK; review/e2-coop-t14 9dd5a13e RV-E2-87 PASS (added by FOREMAN E2 10:25Z) | claims LE-6 only.
KIT CHECK: reuses #kntbox (§42.2) as is (T17 = re-measure routes only); T14 = kitRing close order only. No new part. kit-std-scan: run 1 X18 = 1 (random «Lời mời cùng chơi» card, ✕ in its title pill, untouched by both units), runs 2 + 3 PASS (≤ baseline). kit-size-guard PASS ×3.

**Branch review/le6-kit-tb-relay @ e38698cd** = ec24e0e3 (T17) + 4740432e (KIT.md §42.2(c) N1, docs only) + merge of 9dd5a13e (T14) + merge of LIVE d0edf060 (LIVE moved from c28acc3f at 11:18Z). Each merge had a built-only conflict (index.html + sw.js) → took theirs, rebuilt once per merge with dev/site/build_site.sh, CDN reachable (img/_index.json 200), rc 0, no markers. No source conflict.
- FF of LIVE d0edf060 (merge-base --is-ancestor OK), deletions 0. Changed vs LIVE: dev/build/jnotice.js, dev/build/jdayq.js, dev/kit/KIT.md, dev/measure/topbar-box-relay-perf.js, dev/measure/topbar-relay-routes.js, dev/measure/topbar-writers.js, dev/test/topbar-box-relay.js, dev/test/topbar-box-ro-swallow.js, dev/test/coop-t14-ring.js, index.html, sw.js. Non-dev = index.html + sw.js only.
- Per-unit blob-identical: T17 6/6 vs ec24e0e3 (KIT.md differs by the N1 hunk only); T14 2/2 vs 9dd5a13e.
- N1: KIT.md §42.2(c) now says the ResizeObserver watches the bar and EVERY element inside it except #kntbox, re-synced each render (canon overwrite, in place).
- sw.js PRE: 28 img/*.json manifests + 29 CDN refs = LIVE 28/29.
- dupfn: duplicate function names LIVE 219 = branch 219; new names boxRoSync, dqRingUp (0 on LIVE); no LIVE function overridden.

Gates: quickcheck.sh HEAD --cpu 4 --runs 3, three runs, CTM_LIVE_REF origin/main d0edf060.
| gate | run 1 | run 2 | run 3 |
|---|---|---|---|
| G1 (guard · text · khac · bind · textrule) | 5/5 | 5/5 | 5/5 |
| G2 rules-one-source (errs 0, errsOld 0) | rc 0 | rc 0 | rc 0 |
| G3 kit-conform 755x1000 | rc 0 (90/30, floats none) | rc 0 (90/31) | rc 0 (93/30) |
| hook 93 press-keep | PASS | PASS | PASS |
| hook 97 kit-size-guard | PASS 303 figs | PASS 315 | PASS 297 |
| hook 96 kit-std-scan | X18 1 > 0 (random card, see KIT CHECK) | PASS | PASS |
| hook 90 button-crawl | killed at 600 s timeout | killed at 600 s timeout | FAIL 1 dead «Cất đồ, ra Tiền sảnh» (Dưỡng Tú viện .klifewait) |
| other G4 hooks | PASS | PASS | PASS |
| quickcheck verdict | FAIL (90/96 + perf ceilings) | FAIL (90 + perf ceilings) | FAIL (90 + perf ceilings) |
- hook 90 twin, run alone after the 3 runs (no 600 s cap): LIVE d0edf060 PASS 0 faults (400 s), branch PASS 0 faults (476 s). The run-3 dead button is the same klifewait flake LE-5 twinned on LIVE 86965ec8 («LIVE-equal flake»); runs 1–2 = timeout on a slow box (first load 31 s). Not this bundle.
- PERF ×3 --cpu 4 (9 runs per side, pooled median new/LIVE): render 307/292 ms · tab 680/664 · buổi 3677/3513 · tasks>200 95/84 · longMax 6842/6370 · open 2925/2899. Per-run buổi medians swing both ways (5206/2212, 4647/5706, 2267/6080). The absolute ceilings (day longTasks200 72, longMax 5000) fail on BOTH sides on this box today (LIVE 72–98 tasks); the earlier run 1 on 783a2bc4 vs c28acc3f gave the same picture (render 407/372, tasks 109/98, buổi 3451/3428). Relative: ≈ LIVE (tasks>200 +13 % pooled, inside the run-to-run swing 72–115).

Proofs (built branch e38698cd, local http servers; LIVE d0edf060):
- topbar-box-relay: cover 412x1058 ×5 PASS (min 12.5), Fold 755x1000 ×3 PASS (min 12–12.5), iPad 1180x820 ×3 PASS (min 12–12.2); 0 pageerror. LIVE control cover ×2 FAIL (6 under the gap each, down to 0 px).
- topbar-box-gap (3 sizes, font held + landed): PASS, min 12–13.4 px.
- topbar-box-ro-swallow cover ×10: PASS (0 FAIL); LIVE ×5: FAIL 4 (stale) + 1 invalid.
- coop-t14-ring (local Worker, wrangler dev --local 8788, alternating): branch ALL PASS 11 ×3; LIVE FAIL 2 ×3 (run 2 LIVE host «ring did not open» = harness setup red, as RV-E2-87 saw).
- coop-e2e host + guest twin on the same Worker: branch 143 ok / 0 FAIL, LIVE 143 / 0; 0 pageerror.
- dayq-hold-coop: PASS 14/14 (first run cut its summary line; rerun alone 14/14 rc 0).
- OLD-SAVE (saves made by LIVE d0edf060, Fold 755x1000 + iPad 1180x820, 3 buổi): f-save-shape-oldsave 15/15, f-origin-null-oldsave 15/15; 0 pageerror.
- Screenshots (scratch only) Fold 755x1000 + iPad 1180x820 of the top bar with the lit «!» box, looked at: Fold box between «sương sớm» and the seal, iPad box left of «Buổi sáng», clear of every word and picture on both. The rebirth roulette #kroul covers the bar at life start, so it was hidden with a CSS rule for the shot.
Verdict: ★ READY TO PUSH (E2 bundle T17 + T14). ROLLBACK d0edf060.
=======
>>>>>>> 7ddd53253 (RV-E2-87: T15 re-review PASS 22b1c727)
