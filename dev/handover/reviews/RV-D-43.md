# RV-D-43 — review/d-wcw36 33ccb6da (D-N6-ROWS) — PASS
Reviewer RV-D-43 for Foreman D root 4 child 4. Base LIVE 3046dde8.
PRIORITY #1 CHECK: OD word-clear/witness rulings (MAIN 221: sure Đức in Tốn row) | main 3046dde8 dev/test/word-clear-wit.js | review/d-wcw d5617abc (RV-D-42 PASS) + review/d-wcw36 33ccb6da (this) | claims D-N6-ROWS session_01964izEv5v8j9uLbTJUAiLj.
Laws touched: 6b (real people, name mask), 11 (family scan), 3 (clear result, unchanged). No kit/UI change → KIT CHECK n/a (test-only).

| # | check | result |
|---|---|---|
| a | diff vs 3046dde8 test-only | PASS — files: dev/test/word-clear-wit.js, new dev/test/d-wcw36-scan.js; 0 lines in dev/build, dev/site, index.html, sw.js |
| b | no assertion weakened/removed | PASS — 0 `ok(` lines added/removed/changed in 30a8b483..33ccb6da; only state setup changed (stub guard, used=0, late-card close, find witness again, `named` = mask of the witness identity); the line-36 check itself identical |
| c | masking claim true in game code | PASS — see below |
| d | Fold 755x1000 ≥8, iPad 1180x820 ≥4 all 35/35 | PASS with note — Fold 21/22 (6 sequential, 8 in 4-parallel, 7 of 8 in a first 4-parallel batch run alongside 2 more node jobs), iPad 4/4. The one miss: 8/15 early abort «door «»» (door button not in the pop-up), not the line-36 generic-name symptom, seen once under 6 concurrent Chromium jobs; 0 of 14 further Fold runs at ≤4 jobs |
| e | MUTATE=noname must FAIL line 36 | PASS — Fold 4/4 FAIL 34/35 at «person card door … names the deed and <name>» (sequential), iPad FAIL 34/35. One Fold run passed (35/35) when the picked witness was an unnamed ref-less person: expected name is empty there, so removing the name is not observable — by design, not a hole |
| f | d-wcw36-scan.js | PASS — runs, exit 0, bad 0 (3 lives: 48 people on this run, role-only 0); worker's 10-life table 338 people / 21 role-only / bad 0 |
| g | d-wcw commit content-identical to d5617abc | PASS — `git diff d5617abc 30a8b483 -- dev/test` empty (0 lines) → lands cleanly after D-WCW |

## (c) masking, read in code
- jcover.js:188 covWitName: `nm` = real name if `!p.ref || k61Named(p.ref)`; a person with no `.ref` (another palace's cung nữ, id `mu:n:k`) therefore gets the real name written into `d.n` (door DATA).
- jcover.js:85-90 covWitId/covPerson: the witness is the ledger identity (`covPerson(id)`); for such a person the identity is not yet named (`k61Named(identity)` false), and the k61 DOM name mask (j61 ~L329-409: k61Mask/k61MaskT, «Đối phó nhân chứng cung nữ») hides the name on every screen. The test reads the DOM, sees the masked title, and the new expected value (k61Named of the witness identity itself) is exactly the law-6b behaviour: a real person whose name she has not learned is shown by role. Not a hidden real-name bug on screen; the test now matches the screen rather than hiding a leak.
- Role-only NPCs (no ledger identity) never get a witness door (real covSaw returns []); the old stub made them witnesses, which no real play can do.

## INFO for Foreman B (not a FAIL — no player-visible leak found)
1. covWitName decides «named» from `p.ref` while the screen masks by witness identity; the real name sits in door data and relies on the DOM mask. Any surface that bypasses the DOM mask (share text, log string built from `d.n`) could leak. Suggested family fix if wanted: `nm` from `k61Named(covPerson(covWitId(p)))`.
2. Residual flake ~1/22 Fold under heavy parallel CPU load (empty door title, 8/15) — suggest worker re-check the pop-up wait for a slow machine; not the line-36 flake.

Verdict: **PASS review/d-wcw36 33ccb6da** (ancestor chain: LIVE 3046dde8 → 30a8b483 → 33ccb6da, ready for coordinator fast-forward after D-WCW).
