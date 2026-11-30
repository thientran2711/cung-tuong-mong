# LOOK-DEDUPE FIX — report (worker LOOK-DEDUPE session_018GAZkAfZx5U4kUADm7hBkZ, for MAIN 209; reviewer RV-212)

PRIORITY #1 CHECK: OD look-dedupe 11 (MAIN 209 brief) | main dev/test/look-dedupe.js + dev/tools/quickcheck.d/92-look-dedupe.sh (no game fix for this G4) | review/* none (review/act-dedupe* = other topic) | claims none (brief main209-seats.md «LOOK-DEDUPE»).
KIT CHECK: reuses kitModal / kitPanel look-up panels, the kit ✕ (button.kit-x / #mclose), j93 kmReset, jload picture-wait ring (#modal.klifewait) — no kit or game file changed (test + quickcheck hook only), so kit-std-scan is unchanged (not re-run).

Base LIVE 9b51ff5e. Branch review/look-dedupe-fix. Changed: dev/test/look-dedupe.js, NEW dev/test/look-family-scan.js, NEW dev/tools/quickcheck.d/92b-look-family.sh, quickcheck.d/README.md. No dev/build or built file touched.

## Verdict: the 3 G4 rows are ONE harness race, not a game bug
The reported rows (MAIN_STATUS 29/11 ~23:25Z): (1) seal tap «opens a panel titled «undefined»»; (2) one ✕ tap does not close (Q stays ["Tâm trạng · Ngươi"]); (3) saved kit notices body:false.
- Repro: alone the test PASSes (also with CPU throttle ×4); with 4 copies in parallel (quickcheck-like load) it FAILed 2 of 8 runs on Fold, always these same 3 rows.
- Probe of the failing run (14 s timeline at 1 s): Q = [], #modal hidden, screen veil #kveil HIDDEN (not involved), and `elementFromPoint` at the seal = **DIV#kmrew.kmov.km-reward** for the whole 14 s.
- ROOT: a life-start REWARD STAGE (j93 kitReward → kmPush, `#kmrew` «Chạm để mở», manual, dur 60 s) that a slow page queues AFTER the test's setup clean-up (which removed #kload/#kroul/#dawn… but never the motion queue). It covers the home row and, by design, holds every dialog (j93 kmFree: no dialog while #kmrew is up). So:
  (1) realtap correctly refuses the covered seal → nothing opens → Q empty → the old message printed `Q[0].t` = «undefined». **No panel ever had the title «undefined».**
  (2) the panel then pushed by the test sits under the held modal (#modal hidden) → the ✕ cannot be tapped (tap false).
  (3) the round-trip notices are shown into the hidden modal → innerText '' → body:false.
- A real player sees the reward box and taps «Chạm để mở» / «Nhận» first — correct game behaviour (one big moment at a time).
- Mutation proof: `LD_MUTATE=stage` plants a real kitReward right before the seal tap → FAIL «NOTHING opened (tap false, top layer at the seal: kmrew)» on Fold AND iPad (deterministic).

## Fix (harness)
- look-dedupe.js: `clearLayers()` = the old layer clean-up + the game's own `kmReset()` when a motion stage / queued motion exists (same as dialog-fixed.js); used in the setup loop, after the quiet wait (which now also waits for no .kmov/#kmrew, KMQ empty, !kmBusy), before each seal (re)tap, before the ✕ step and before the kit-notice round trip.
- Before the ✕ tap it waits (as a person does) for the picture-wait ring `#modal.klifewait` (jload lDlgWait, cap 3 s) to clear.
- Honest message: a seal tap that opens nothing now prints «NOTHING opened (tap …, top layer at the seal: <id>)» instead of «undefined».

## Whole family (law 11): every look-up title source + every ✕ close path — dev/test/look-family-scan.js (+ hook 92b)
Opens every look-up panel through the game's own opener: «Tâm trạng · X» (emoBox: me, emp, th, every living rival), «Đã biết về X» (kitIntelPanel), «Chứng cứ về X» (kitEvidencePanel), «Thỉnh tranh nhân vật» (dlPanel). Checks: title in Q = title on screen (#mt), no «undefined/null/NaN/[object», name part not blank, body > 40 chars, spec look:1; then ONE real tap on ✕ (first 4 of each kind) closes it (no copy left, modal hidden), after the picture-wait ring (≤ 4 s).

| kind (title source) | before (LIVE, first scan, tap at once) | after (scan waits like a person) |
|---|---|---|
| Tâm trạng · X (jevb emoBox) | Fold 1/5 ✕ «disabled», iPad 1/5 | Fold 5/5 ok, iPad 4/4 ok |
| Đã biết về X (j79 kitIntelPanel) | Fold 0/10 bad, iPad 1/10 ✕ «disabled» | 10/10 ok both |
| Chứng cứ về X (j79 kitEvidencePanel) | Fold 2/10 ✕ «disabled», iPad 1/10 | 10/10 ok both |
| Thỉnh tranh nhân vật (jload dlPanel) | skipped (opener shows nothing on a fresh life) | skipped (same) |
| titles with «undefined»/blank | 0 | 0 |

The «disabled» ✕ = `#modal.klifewait>.dlg{pointer-events:none}`: the dialog is invisible with the spinner while the subject's portrait loads (owner rule: no picture pops in late), capped at 3 s (max seen 3356 ms Fold under load). Designed, not a dead button: the scan waits for it. Unknown people show «Tần ???» / «Quý phi ???» (she has not learned the name) — by design, the name part is not blank. Skipped rows (8–9) = openers that return nothing (e.g. a rival with no mood known yet → emoBox returns; dlPanel).
Mutation: `LD_MUTATE=title` (kitName → undefined) → FAIL on both devices («Đã biết về », «Chứng cứ về » blank names, 20/20 bad).

## Tests (local build index.html of 9b51ff5e, Fold 755x1000 + iPad 1180x820)
- look-dedupe.js alone PASS; under 4-way parallel load 7/7 PASS (before: 2 FAIL of 8, same 3 rows).
- look-dedupe.js LD_MUTATE=stage → FAIL 2 (Fold + iPad seal row) = root cause proven.
- look-family-scan.js PASS (Fold 25 panels, iPad 24, harness re-opens 0); LD_MUTATE=title FAIL 2.
- No page errors on any run.

## REVIEW r1 (RV-212, 30/11 ~01:10Z) — PASS
PRIORITY #1 CHECK: MAIN_STATUS 29/11 ~23:25Z (G4 3 rows) | main dev/test/look-dedupe.js + quickcheck 92 | review/* none | claims none.
KIT CHECK: reuses kitModal/kitPanel look-ups, kit ✕ (button.kit-x/#mclose), j93 kmReset, jload #modal.klifewait — no kit/game file changed (5 files: test, quickcheck hook, README, report), so kit-std-scan unchanged.
Merged bb7714cf onto LIVE 396e7b30 (clean; only test/docs files; index.html/sw.js = LIVE's, no rebuild; 0 LIVE deletions). Ran myself on that merge (Fold 755x1000 + iPad 1180x820):
- look-dedupe.js alone PASS (0 FAIL); 4 copies in parallel 4/4 PASS (0 FAIL each).
- LD_MUTATE=stage → FAIL Fold + iPad «NOTHING opened (tap false, top layer at the seal: kmrew)» = root cause reproduced.
- look-family-scan.js PASS (Fold + iPad, 24+ panels, no page errors); LD_MUTATE=title → FAIL 2 ✔.
- Own still: a kitReward stage on Fold + iPad = full-screen visible chest «Chạm để mở» (visibility visible, opacity 1) → a real player sees it and taps it first; the old rows (title «undefined», ✕ tap false, body:false) were the harness reading an empty Q / hidden modal under that stage. No panel ever titled «undefined» (the family scan checks every title source + mutation). Not an owner-visible game bug.
Laws: 3/4/7 not touched (no game text/number); 9 kit parts only; 11 whole family = look-family-scan over every look-up title source + every ✕ path, hooked in quickcheck 92b.
★ LAND = this merge commit (ancestor LIVE 396e7b30).
