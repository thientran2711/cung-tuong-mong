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
