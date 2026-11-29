# F-TWOTAP-ROOT — «Chọn» on a lifted plaque does nothing (flight play-stopper) — REPORT

Worker session_01UV1SzkxEYj6qAXKHivpSyf (depth 5, opus) · foreman F ROOT 8 child 4 · brief 4c75448 · 28/11.
PRIORITY #1 CHECK: brief evidence reused (OD law 3/9/11, flight plan 18:10Z, CLAIMS F-TWOTAP-ROOT); no game-side fix existed on main or review/* (review/robot-realtap-live = harness picker only).

**RV READY review/f-twotap-root dea421d5 (on LIVE main 51a310e2) — BIG** (5 game files + new scan).

## Root (found on LIVE, reproduced Fold 755x1000 + iPad 1180x820 on seat ckpt flight2-s2m)
The plaque hosts have an ACTION gate that differs from their DISPLAY gate and return SILENTLY when they refuse — the lift stays.
1. **jdfv dfTap (person view .kfoc, the s2l/s2m/s2o/s20h family «Trò chuyện với cung nữ», «Xóa dấu vết», «Xử nhân chứng», «Cài người…»)**: `if(Q.length||DF.play)return` and `if(!a||a.off)return`. dfFind recomputes the act from the LIVE pop-up card; when the state changed after the plaques hung (khắc spent / bạc / already talked to her this visit / list re-ordered / a redraw of the hidden card) the fresh act reads closed while the plaque still reads open → silent. Reproduced: plaque lifted → khắc runs out + stage redraw → «Chọn» = lift stays, nothing moved (scan «stale», 4/4 maid acts Fold, 1/1 iPad).
   Also `dfRun` returning false (DF.why «locked» / «no button» / «busy») after a game was dropped without a word.
2. **j2 talk()** (every pop-up / person-card act): 8 silent `return`s (popIdx, talked, Q, tk, person gone, option gone, canPay, can(khắc)).
3. **j15 popCard** showed «không đủ bạc» only for `a.c.bac`; talk() refuses on `canPay` (pay-on-win bạc too) → an open act that did nothing.
4. **jkstage kstgTalkAsk (answer plaques, «Ta kể thêm chuyện của cha ta» family)**: the board signature held only the names, not the locks → a board hung while an answer was open was kept after it closed; `onPick` then `if(!b||b.disabled)return` → silent.
5. **jkpcard (person-card plaques, entry plaques)**: `onPick` returned silently when the hidden card button was disconnected (render() redraws #popw on every picture arrival) or disabled.

## Fix (hosts only — no kit part changed)
- jdfv: `dfNo(F)` — a waiting card shows now (marked as her tap, as doorOpen does); else the live plaques hang again from the live card, the refused one LOCKED with its own reason (KIT §98.1d: tap = kit reason pop-up). A play stub with no play layer is cleared. `dfRun()===false` → dfNo.
- j2: `talkNo()` on every refusal — waiting card shows, else renderStage() (the card's act shows closed + kwhy → plaque lock).
- j15: popCard's bạc lock uses canPay (same gate as talk).
- jkstage: signature carries each answer's lock; «Chọn» on a closed / gone answer re-hangs the live answers.
- jkpcard: «Chọn» on a redrawn card finds the SAME live button (data-* + name); closed → re-hang (lock + reason); entry plaques the same.
No BAL number, no new words (reasons are the game's existing ones: «hết khắc buổi này», «không đủ bạc», POP_DONE …).

## Before / after (dev/test/twotap-root-scan.js, seat ckpt flight2-s2m, maid plaques; plain / stale / held card)
| device | build | PASS | FAIL (lift stays, nothing moved) |
|---|---|---|---|
| Fold 755x1000 | LIVE 51a310e2 | 16 | 4 (focus stale: Trò chuyện, Giao việc phòng bị, Xóa dấu vết, Xử nhân chứng) + stage-answer rule FAIL |
| Fold 755x1000 | dea421d5 | 20 | 0 (stage rule PASS) |
| iPad 1180x820 | LIVE 51a310e2 | 9 | 1 (focus stale) + stage rule FAIL |
| iPad 1180x820 | dea421d5 | 10 | 0 (stage rule PASS) |
Info chips «Đã biết: N tin ›» / «Chứng cứ N ›» hung as plaques: 0 on LIVE (dfIsAct excludes them; the s16d/s18f records were on old builds 18003079 and earlier — not reproducible on LIVE).
Shots (looked ×3): after «Chọn» on a closed act the board re-hangs, every plaque locked, tap shows «hết khắc buổi này · Cần · Tốn · Được» — Fold and iPad (scratch, not in git).

## Checks
- quickcheck (build line only differs = built; time-spill guard PASS; quickcheck.js): **QUICKCHECK PASS** · open 2043 ms · old save ok · perf new/live render 323/255 ms, tab 413/528, buổi 1492/1779, tasks>200ms 26/30. coregates.sh did not finish inside my 25-min window (killed by my timeout, no FAIL line) → reviewer please run it.
- Robot debug lives (local build + wrapper logging every no-effect «Chọn»): 2 seats × ~50 buổi from s2m ckpt, no no-effect «Chọn» hit (the fault is rare in play: 3 per life) — the scan reproduces it deterministically instead.

## Harness / other notes (not fixed here)
- «Nghỉ một lát» (Đông sở) = HARNESS (✓ is `.khconf>button.kpk-gob`, s20l patched locally) — the seat fix belongs in robot-rt.js picker (`.kpk-conf>button.kpk-gob,.kpk-go>button` + `.khconf>button.kpk-gob`); not pushed here (game branch).
- KIT_REQUESTS (on this branch): **K-CHOOSE-TARGET** (✓ chip 24x24 px, too small for a finger on iPad) · **K-CHOOSE-NOSILENT** (kit backstop: onPick may return false/reason → kit shows the lock).
- Other family seen in my robot runs (not in brief): kitHand in a dialog «Đổ rượu lên áo nàng ta như vô tình» — «tapped, nothing lifted (2 s)» (s16d had the same «Làm lành với…»); worth one more brief.
- «Ra Dư đồ» hand (s16f) not reproduced (no state); hand path not changed.


## REVIEW F-TWOTAP-ROOT-RV
Reviewer session_01UV1Szj7y8njHoKXxuUpLqN (depth 5, opus) · BIG · 29/11 00:05Z.
PRIORITY #1 CHECK: brief F-TWOTAP-ROOT-RV (bd05476) | main LIVE b6d0d649 | review/f-twotap-root dea421d5 + 93336dc8 (harness-only robot-rt picker) | no other branch changes dfTap / talk() / popCard / kstgTalkAsk / jkpcard onPick (review/dayq-ring touches jkring actWatch only, review/dlg-clip touches kit hand khpre only — no overlap).
KIT CHECK: reuses kitPick §98.1d (plaque lock + kit reason pop-up), popCard why/kwhy; no new kit part. kit-std-scan total 6 (baseline 28) PASS.

**VERDICT: PASS review/f-twotap-root-rv 9f17105b49d27a7d330b58ce106a47ee4c0dee69** (FF from LIVE b6d0d649; merge of review/f-twotap-root 93336dc8 + LIVE, built files rebuilt, assets.json = LIVE, CHANGE line).

1. Diff vs LIVE: only j15/j2/jdfv/jkpcard/jkstage + twotap-root-scan.js + robot-rt.js (harness) + KIT_REQUESTS + built files + CHANGE.txt. No BAL change (law 4), no new player word (reasons are existing «hết khắc buổi này», «không đủ bạc», POP_DONE; law 7), no new kit part (law 9). Law 3/11 met: every refusal now answers her.
2. twotap-root-scan (seat ckpt flight2-s2m, Fold 755x1000 + iPad 1180x820, run alone on an idle box):
| build | result |
|---|---|
| LIVE 7bf48fc5 | FAIL 7: Fold focus stale ×4 (Trò chuyện, Giao việc phòng bị, Xóa dấu vết, Xử nhân chứng) + iPad focus stale ×2 (Xóa dấu vết, Xử nhân chứng) + stage-answer rule |
| rv 039afb30 (on 7bf48fc5) | PASS (33 PASS, 0 FAIL; stage rule PASS) |
| rv 9f17105b (on b6d0d649) | PASS (34 PASS, 0 FAIL; stage rule PASS) |
| mutant: dea421d5 with jdfv.js reverted to LIVE | FAIL 2 (Fold focus stale Xóa dấu vết, Xử nhân chứng) → the scan catches a reverted host |
Note: iPad focus plaques 0/1 read «SKIP no chip» on BOTH LIVE and rv (harness geometry, same both sides); scans run in parallel with quickcheck SKIP the focus host (load) — only idle-box runs counted.
3. Whole family (law 11): every kitPick onPick host grepped. Fixed hosts cover the play-stopper. Remaining jkring hosts (faction ring «Các phe» line ~403, modalRing ~327, stripRing ~349) can also refuse without a word (stale/disabled hidden button), BUT they call close(true) first, so the ring closes and she is never stuck under a lifted plaque — not a play-stopper; follow-up for the jkring owner (DAYQ-RING). jfocus onPick `if(!a)return` is unreachable (F.cur and the plaques are built together).
4. Merged onto LIVE b6d0d649 (twice re-merged as LIVE moved c2ac3711 → 7bf48fc5 → b6d0d649): quickcheck **PASS** (open 2282 ms, old save ok, perf new/live render 302/315, tab 613/538, buổi 1966/2095, tasks>200ms 36/32); **CORE GATES PASS** (G1 one-core, G2 rules-one-source, G3 kit-conform, hooks 17 incl. q-softlock PASS, next-dead PASS, press-keep PASS, button-crawl PASS, kit-std 6/28, coop-one-world PASS); time-spill guard PASS static + runtime. Earlier runs on the 7bf48fc5 merge had next-dead / press-keep FAIL under load; next-dead run alone: LIVE 7bf48fc5 FAIL 1, rv PASS → flake, rv ≤ LIVE.
5. Shots Fold 755x1000 + iPad 1180x820 (scratch, not in git), looked 3×: normal «Xử nhân chứng» lifted with ✓ → «Chọn» acts (state moved); stale (khắc spent after the lift) → «Chọn» re-hangs the board, every plaque locked, tap = kit reason pop-up «hết khắc buổi này · Cần · Tốn · Được · Ghi chú». LIVE same stale case: lift stays, unlocked, nothing moved. (Blank stage 2.5 s after «Xử nhân chứng» runs is identical on LIVE = local site without CDN pictures, not this branch.)
Foreman F c5 questions: (a) the root does NOT need any open card — the stale case clears Q/#modal and opens no help card; the s2o «LUẬT · tối» help card covering .kfoc plaques is a SEPARATE overlay fault, not fixed here. (b) «Gửi quà mừng» giftpick: not covered (separate, F-GIFTPICK opened). (c) kitHand «lift never comes within 2 s» (Trò chuyện với Hạ Tĩnh Thù, Ta đáp thẳng…, Đổ rượu lên áo…, Ra Dư đồ): NOT covered — jkhand untouched by dea421d5; separate kit (kitHand) / harness root, needs its own brief.
