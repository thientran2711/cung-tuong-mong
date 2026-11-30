# EV-TALK-2 × RV-D-6 delta re-review (reviewer for FOREMAN D session_01964izE1iDYgsDAn1wim9zG, 30/11 ~23:55Z) — review/ev-talk-2 b1fa99df
PRIORITY #1 CHECK: OD L2732/L2733 (law 2 one button many results), K-TALK-AT/RING/LOG-Z KIT REQUESTS 30/11 | main b8f2bd02 (LIVE) | review/ev-talk-2 b1fa99df (= 37519e27 + f4614be9 test + B KIT READY review/kit-talk-log-z 394dd92e + LIVE b8f2bd02); RV-D-4 FAIL items in dev/handover/reports/ev-talk-2-rvd.md | claims EV-TALK-2 session_01964izGQPGyTEGP5VqnJRhW (Foreman D).
KIT CHECK: reuses kitScene + §95.7 kitTalk (two boxes, «Xem thêm» kitDlgBox `.ktalk-full` + kit ✕), §101 kitHand FLIP; the only game-code delta vs 37519e27 in the talk path is the keeper's kit rule `.kscn .dlg.kscn-box.ktalk-full{z-index:12}` (jktalk.js, KIT.md K-TALK-LOG-Z line) — one kit rule for every talk caller. dev/kit/KIT_CHECKLIST.md: no line touched by the delta.

## VERDICT: **PASS b1fa99df**
FF check: origin/main b8f2bd02 is an ancestor of b1fa99df ✓ · 40 files vs main, 0 deletions ✓ · `assemble.py` reproduces dev/index.html with no diff and the build hash B in the committed index.html matches the sources ✓ (built offline; CDN blocked on D boxes → the lander rebuilds with the real CDN).

## RV-D-4 #1 — «Xem thêm» log on top: FIXED
My own probe (scratch copy of dlgs-play.js, not committed): with the log open, a 60×60 grid over the log rect (3600 points) — `elementFromPoint` must be inside `.ktalk-full` at every point; then a REAL touchscreen tap where a speech box lies under the log, with a capture `pointerdown` listener recording the target.
| build | units | grid over log | real tap target |
|---|---|---|---|
| b1fa99df, 9 families (j68 ky j70 j71 j72 j7 wc nr rd) × Fold 755x1000 + iPad 1180x820 | 18 scenes | 3600/3600 every scene | LOG every scene |
| 37519e27 (contrast), j7:doll × Fold + iPad | 2 | Fold 2913/3600, iPad 2790/3600 (holes = `.ktalk-sb ktk-l` / `kdw on`) | `kdw on` (the speech box took the tap) |

Whole run on b1fa99df: ALL PASS 582 (528 worker checks + grid + tap + target). Nothing under the log takes taps. Shots looked at (stub art): talk-<fam>-2-xemthem-{fold,ipadAir} for j7 / rd — the log «Những lời đã nói» stands over both boxes, ✕ top right, whole text readable.

## RV-D-4 #2 — the check discriminates: CONFIRMED
b1fa99df's dlgs-play.js run against the 37519e27 build (STUB_CDN=1, DLGS_ONLY=j68:j68c-day-001,j7:doll, Fold + iPad): **FAILED 4 (pass 118)** — `box ktk-l over log (kdw on)`, `entry 1/5 hit speech box`, z log 4 / boxes auto. Same file on b1fa99df: PASS.

## Gates re-run myself (b1fa99df)
| gate | result |
|---|---|
| dlgs-play one unit per family × Fold + iPad, STUB_CDN=1, TALK_SHOTS | ALL PASS 528 |
| kit-talk-ring.js (served over http) | KIT-TALK-RING ALL PASS |
| kit-talk-api.js (incl. keeper's K-TALK-LOG-Z check) | KIT-TALK-API PASS |
| ev-talk-adapter.js | ALL PASS 2687 |
| oldsave-r1 (LIVE b8f2bd02 index as .tmp/old.html) | 16 / 16 |
| kit-std-scan REPORT_ONLY SUBS=0 (dev/index.html) | 6 (2 rules: X06 4, X08 2) ≤ LIVE b8f2bd02 8 (3 rules: X06 4, X08 2, X21 2) |
| one-core-guard | PASS (fails 0) |
| quickcheck ×5 (browser part vs LIVE b8f2bd02 index) | QUICKCHECK PASS · open 2513 ms · old save ok · median new/live render 288/283, tab 549/605, buổi 1987/2165, tasks>200ms 38/37 |

## Laws touched
- 2 (one flat set / one button many results): no choice or tier change in the delta (caller diff = round 2, RV-D-4 «caller OK»). PASS.
- 3 (clear result): no result text change. PASS.
- 7 (cổ trang wording): no new player-visible words in the delta (one CSS rule). PASS.
- 9 (kit first): fix lives in the kit (keeper B-KIT-ROWS-7, KIT READY 394dd92e, KIT.md line), caller draws nothing. PASS.
- 11 (whole group): one kit selector covers the log of every talk scene (all callers); verified on all 9 families. PASS.
- 12 (two devices): every check on Fold 755x1000 + iPad 1180x820. PASS.

## Notes (not blocking)
- LOOK GATE stays with MAIN (real art; this box has stub art only). Keeper look note from round 1 (turned card over both speech boxes) is still for MAIN / sếp.
- In the stub shots a small grey ambient particle (scene weather layer, e.g. «hoa đào bay») drifts over the scene and the log; it takes no taps (grid 3600/3600) — check its look with real art at the LOOK GATE.
- quickcheck playableMs (new life → first turn) swings with random life rerolls (23 rerolls this run; LIVE runs alone 14.6 s … 53 s); not a gate, not touched by this delta (one CSS rule vs 37519e27).
- Shots/scratch: this container only (scratchpad/out), not in git, nothing on the CDN.
