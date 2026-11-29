# B-REGATE-RULES (Foreman B seat A, brief dev/handover/briefs/b-flight-seats.md §A) — 28/11
PRIORITY #1 CHECK ('row9-net|row26-talk'): OD row 9 / row 26 | main b9ec6aa2 (row9-net-r4 8a65d64a is an ancestor = landed in LR-RULES-3 unit D, merge 65fcc7f4) | review/* row26-talk-r2 8f62a546, row26-talk-r3 (this seat) | claims Foreman B seat A.
KIT CHECK: no UI change (re-gate only; card body = LIVE kit text + row26 svTouch call).
START_CTX ~5 % of window (estimate).

## (1) row 9 — review/row9-net-r4 8a65d64a: ALREADY LIVE
`git merge-base --is-ancestor 8a65d64a origin/main` = true. LIVE b9ec6aa2 first-parent: 29f4d89d «LR-RULES-3 unit D (row9-net-r4 + …)» via merge 65fcc7f4; b9ec6aa2 restacks jdh c_th netTh from ROW 9. No r5 needed, none made.

## (2) row 26 — review/row26-talk-r3 385d8ec54863c40896cf5fb94715d48d28b64df9
= 8f62a546 (row26-talk-r2) + merge LIVE b9ec6aa2 (2-parent, no rebase). LIVE moved a96564ad → b9ec6aa2 (45 first-parent commits).
### Conflicts — 3 SOURCE hunks (game code) + 1 test file + built files
| file | LIVE side (since a96564ad) | row26 side | resolution |
|---|---|---|---|
| jtsb tsbApCard «sv», «Thu làm tai mắt» | TAI-MAT-KNOW: cost −BAL.ag.know.tm.def.bac (was BAL.eff.jtsb.bacFx), mcwBuyX text, spyLearn(v,S) inside the leak roll | svTouch(S,s,"bribe",undefined,s) at the end of go() (arrival wrapper had its svTouch removed — auto-merged, kept) | LIVE body + row26 svTouch appended after the leak block |
| j24 svDefect fallback | cost −BAL.ag.know.tm.def.bac, mcwBuyX | kind tm→bribe, mv = s | LIVE body + row26 svTouch(S,s,"bribe",undefined,s) |
| j24 svSell wrapper | spyLeak(S,1) (TAI-MAT-KNOW) | mv = g | LIVE body + svTouch(v,g,"tm",undefined,g) |
| dev/test/servant-trust.js (3 hunks) | exact RLP-paced checks (lc34-3b oan-pace) | fell() paced share | LIVE side (same intent, stricter) |
| index.html / sw.js | — | — | rebuilt (dev/site/build_site.sh); assets.json = LIVE |
No behaviour of either side dropped; the two reviewed changes now sit in the same go() (svTouch + spyLearn both run on «Thu»). Because these are hand-merged game-code hunks, by the brief this is NOT a «built-only» re-gate → needs a short DELTA rv before LAND READY.

### Gates on r3 385d8ec5 (one browser at a time)
| gate | LIVE b9ec6aa2 | r2 8f62a546 | r3 385d8ec5 |
|---|---|---|---|
| one-core-guard | – | – | PASS |
| servant-trust.js | – | – | 108/108 PASS ×2 |
| row26-defect-tap.js (y05, Fold 755x1000 + iPad 1180x820, real taps) | FAIL 6 (svTouch on arrival ×4, «Đuổi về» ×2) | 16/16 PASS | 16/16 PASS (same numbers as r2: Chủ tin 47→47, Bạc 200→174 on «Thu», 200→194 on «Đuổi về») |
| greet_check.js | 1 FAIL (AG-MEET «she gets the kit card», known flake T1) | – | ALL 13 PASS |
| greet-stranger.js | – | – | PASS |
| q-softlock.js alone | – | – | PASS |
| oldsave-r1.js (old = LIVE b9ec6aa2) | – | – | 16/16 |
| quickcheck ALONE | – | – | CORE GATES PASS (one-core-guard · rules-one-source · kit-conform · coop-one-world · hooks 17) · QUICKCHECK PASS (open 2424 ms, old save ok, perf new/live render 320/340, tab 702/625, buổi 1910/2111, tasks>200 60/54) · 2305 s |
Open (pre-existing, not this merge): T3 «Đuổi về» unexplained Bạc −6 still shows (200→194) on LIVE, r2 and r3 alike.

## Verdict
RE-GATE DONE, all gates PASS, but 3 hand-merged source hunks → **DELTA RV NEEDED** (Foreman B). After a delta PASS: «★ FOR MAIN 191 / LR-RULES-3: LAND READY (re-gate delta) review/row26-talk-r3 385d8ec5…». If LIVE moves again before landing, re-merge once more.
