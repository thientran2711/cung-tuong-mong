# B-KIT-IPAD — kit unit «iPad fit» (second kit hand under keeper B-KIT-ROWS-2)
Session session_01N1tNP2FWbw1NBJproAVs6b · depth 2 · START_CTX ~3 % · coordinator Foreman B ROOT 4 child 1 session_01N1tNP2EjEdha3k5SnpevPV.
PRIORITY #1 CHECK: OD L1375/L1430 (law 10) + MAIN 211 02:52Z (N10) / 03:17Z (N11b) / MAIN 212 03:46Z (N9 KIT REQUEST PREG-CARD) / MAIN 213 04:58Z (N12, rv213.md) | main kit-person-panel (jkpp), kg82Canvas (j82, 15 callers), .khbc (jkhand) | review/* none on these parts | claims CLAIMS 05:52Z B-KIT-IPAD.
KIT CHECK: reuses kitPP / kitPPFitTab / K-PP-FIT wear row (jkpp §6.4b), kitPcFitPortrait --kpcw (jk4), kitGameFrame #kg82 + kg82Canvas (j82, §13), kitHandBigPlace / kitHandBigFit + KIT_HAND.big.fs (jkhand §101.10); no new part, no private CSS (knobs KPP.lPad/lMin/lStep/pMin/pStep, KG82_FIT in the parts themselves). kit-std-scan not re-run (no row/chip/odds markup touched).

## Branch
review/kit-ipad-fit-r1 **33130701** on base a2e40e74 (LIVE then). LIVE is now 93b74df9 → **merge newest LIVE + quickcheck + one-core-guard still TO DO before KIT READY**. Keeper sign-off (law 9) asked by send_message.

## N12 person panel (LIVE bug, kit-person-panel) — DONE
jkpp `kitPPFitTab`: before a tab scrolls (1) `kppColFit` narrows the portrait column (--kpcl stayed at kit width 209 while the short card shrank the portrait) to portrait box + 4; (2) wear row under portrait (existing K-PP-FIT, factored `kppWearLeft`); (3) `kppFigFit` portrait 157 → ≥136 (KIT §6.4 iPad range 120–140), column follows, retries (2). `kppColBack` restores widths each fit. Name/rank never cut.
| device | before (LIVE a2e40e74) | after 33130701 |
|---|---|---|
| iPad 1180x820, `ALL=14 HAB=1`, all 5 tabs | 10/38 cards scroll, worst 88 px (rv info/hab) | 0/37, worst 1 px (under the 3 px test limit), test exit 0 |
| Fold 755x1000 + Fold page 590x852 | runs still going in background at handover (S=/home/user/wt/kipad-shots a-fold/a-page/b-fold/b-page.json) — successor re-run | |
Test change: kit-person-panel.js `ALL=n` (n people per tab) + `TABS=` + shots of every overflowing card.

## N10 mini-game board (kg82Canvas) — DONE
j82 `KG82_FIT` {gap 8, act 56, picMax 340}: #kg82 sits under the top bar (.hud bottom + gap; owner 06:10Z bar always visible — this is the game-frame subset of that order, same rule), kv2 frame = screen width with picture column ≤340, height cap = room under the bar − chrome − one act row (never under the old cap), hMax scaled alike; `kg82FitBack` safety net. New scan dev/test/kit-board-ipad.js (HOST mode, 34 boards):
| device | before | after |
|---|---|---|
| iPad | canvas avg 609x424, max h 459, frame covered the bar's lower rows | avg 749x493, max h 534 (Cờ 749x534), frame under the bar, 0 scroll, 0 errors |
| Fold | avg 570x431, max h 477 | avg 570x500, max h 566, 0 scroll |
Shots looked at: ipad-co, fold-hoa (before/after).

## N9 lift plate (.khbc) — DONE
jkhand `kitHandBigFit`: still overflowing at the smallest type → grows UP over the story (under the veil) to its pane top (`__khArea.up`), type steps again from largest; never over the hand. New scan dev/test/kit-plate-grow.js (3 cards × 4 row lengths): LIVE Fold clipped L3/L4 by 4–8 px (iPad 0 but type down to 15 px) → after Fold + iPad 0 clips. Existing family scan kit-hand-mat-scan iPad LIVE: 85 dialogs clip 0 (unchanged corpus). NOTE for keeper: in the synthetic corpus the plate shows «Kèm» with an empty value and no «Mất» row for «được: … · mất: … · kèm: …» text — check kitParse with comma lists (rows unit, not mine).

## N11b iPad grid one row per flat set — NOT STARTED (handover)
Order 03:17Z (2): «iPad kit grid re-flows cards by size so one flat set (≤3 tier buttons) is not always one row → one row per set on Fold 755x1000 + iPad 1180x820». Start: dev/test/act-grid-scan.js + kit card grid (jksize kszOptN3 / act grid). Do not touch tier/door row text (B-KIT-ROWS-2).

## HANDOVER (worker rolled at ~43 % ctx; coordinator opens the successor)
1. Fetch review/kit-ipad-fit-r1 33130701, merge LIVE 93b74df9 (rebuild index.html/sw.js via dev/site/build_site.sh), re-run: kit-person-panel (iPad + Fold 755x1000 + 590x852, ALL=14 HAB=1), kit-board-ipad, kit-plate-grow, kit-hand-mat-scan, kit-hand-clip, quickcheck, one-core-guard.
2. Do N11b on the same branch.
3. Keeper OK (B-KIT-ROWS-2 session_01N1tNP2oh7Dvgd96MfTUsmM) → «KIT READY … FOR RV-210 / B-RV-1 / MAIN 214» at END of MAIN_STATUS + tell Foreman B.
Tips: run the game tests on file://<root>/index.html (direct) or lib/device serveRoot+openHost (HOST); a python http.server was refused by the sandbox classifier. Scratch: /home/user/wt/kipad-shots (not in git).

## SEAT 2 — B-KIT-IPAD-2 session_01N1tNP4uvDpVfNqqksxRwmV · depth 2 · START_CTX ~3 % (used_tokens read 0; estimate)
PRIORITY #1 CHECK: this report (done N12/N10/N9) + FOREMAN_B_STATUS 03:17Z (2) / 04:58Z / 06:10Z | main jkpick kitPick §98.1 (no set rule), jkpp K-PP-IPAD | review/talk-merge-rv216 e865452e (jtalkset TS.title «<việc> · nhẹ|vừa|nặng», sets first — not on LIVE) + review/kit-tier-rows-r1/r2 (keeper, row text: not touched) | claims B-KIT-ROWS-2 keeper, B-KIT-TOPBAR frame root.
KIT CHECK: reuses kitPick (§98.1 post/rail/plaque), kitPP/kitPPFitTab, kg82Canvas, kitHandBigFit; no new part, no private CSS (new knobs KIT_PLAQUE.setW/setMin, KPP.pMin).
### Branch
review/kit-ipad-fit-r1 **dffd9389** = r1 33130701 + merge LIVE 93b74df9 (b5bbcd0b, only index.html/sw.js conflicted, rebuilt) + N11b + N12 pMin.
### N12 person panel after the LIVE merge (kit-person-panel ALL=14 HAB=1)
| device | LIVE 93b74df9 | after dffd9389 |
|---|---|---|
| iPad 1180x820 | 6/37 cards scroll, worst 94 px | 0/37, worst 1 px (after merge with pMin 136: 1/36 7 px «Thói quen» → KPP.pMin 128, §6.4 range 120–140) |
| Fold 755x1000 | 0/37 | 0/37 (portrait 235–240 unchanged) |
| Fold page 590x852 | – | 0/37 |
### N11b SET ROWS (new KIT §98.1h, jkpick.js)
One flat set (act.set key, or a run of kit tier titles «<việc> · nhẹ|vừa|nặng» rising in tier order) = ONE plaque row nhẹ→vừa→nặng, alone on its row, every kitPick host (stage/ring/kitStage, kitFocus, kitPcard). Order enabled sets → enabled plain → dimmed sets → dimmed plain; cols = max(count rule, largest set); band ≥ cols×setW 140, ≤ free room; narrow 2–3 col band (iPad pop-up card ~300 px) narrows to the room (slim, ≥ setMin 80) instead of leaving the host. Boards without sets unchanged. Kit page §98.1 sample «Bộ ba bậc · mỗi bộ một hàng». Takes effect in play once talk-merge (TS.title) lands; no caller change needed.
Test dev/test/kit-set-rows.js (3 hosts × 6 boards from the real talk-set titles × Fold + iPad):
| | LIVE 93b74df9 | after |
|---|---|---|
| sets one row | FAIL 24/36 boards (B1 «Cùng chơi» shares a row; B2/B3/B4 3-sets split over 2–3 rows, order broken) | PASS 36/36 |
| iPad pop-up card, 10 plaques | 4 plaques outside the host (cw 128 × 3 > 297 px) | 0 outside (cw 93, slim) |
Shots looked at: ipad-pop-B1, ipad-stage-B2, fold-focus-B4 (/home/user/wt/kipad2-shots/sr-new, not in git).
### Re-runs on dffd9389
kit-plaque-post PASS · kit-pick ALL PASS · kit-plaque-confirm PASS · kit-board-ipad PASS (34/39 boards, Fold avg 570x500, 0 scroll) · kit-plate-grow ALL OK (6) · one-core-guard PASS · quickcheck dffd9389: gates all PASS (one core, kit, co-op one world, button-crawl, dialog-fixed, kit-std-scan 6 vs baseline 28, text hygiene, time-spill), open 2944 ms 0 errors, old save loads + plays a buổi; only «day life longTasks200 89 > 72» in one of 3 runs = noise (new median 50 vs LIVE median 60, LIVE runs reach 88; pre-existing Foreman F perf family).
### Coordination
B-KIT-TOPBAR told (send_message): N10 j82.js:140-147 KG82_FIT/kg82TopSet keeps the game frame under the bar; its frame root wins, j82 helper to route through it after it lands. Keeper B-KIT-ROWS-2 asked for law-9 OK (diff + KIT.md §98.1h + K-PP-IPAD line).
### KIT READY (07:59Z)
Keeper B-KIT-ROWS-2 OK (law 9) on 33130701+b5bbcd0b and on dffd9389. Notes for the lander: (1) TOP BAR ONE RULE — B-KIT-TOPBAR review/kit-topbar-r1 1de8d27c puts every overlay root incl. .ov at top:var(--ktb) (§107); my j82 `#ov:has(>#kg82){padding-top:var(--kg82top)}` + max-height calc(100dvh − --kg82top) would offset #kg82 twice → whichever lands SECOND: kg82 keeps only its board sizing (kg82Room measures from the .ov box / --ktb) and the padding / max-height lines go into §107's one rule. (2) review/kit-tier-rows-r2 398cf863 also edits jkpick.js (KIT_PLAQUE faceW + widen()/faceFit + CSS) → on conflict keep BOTH (setW/setMin and faceW in the one KIT_PLAQUE object); keeper re-runs kit-plaque-face.js on the stack. (3) N11b shows in play once review/talk-merge (TS.title) lands; kit-tier-rows r2 «<matter> · <tier>» titles group the same way.
