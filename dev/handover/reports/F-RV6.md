# F-RV6 — review of review/f-tut (tutorial coach loop, play-stopper) · Foreman F ROOT 10 c1
PRIORITY #1 CHECK: OD/ledger: F-QC verdict 30/11 ~17:55Z (s22 #ktut loop) | main: jglink.js glSpec / KGL.m / kitCoach (jtut) / kitGoalGo (jgoal) | review/*: review/f-tut ac53db70 (this review, restacked by worker on LIVE d127a760; b2da78b8 superseded per FOREMAN F c1 msg) | claims: F-TUT session_01UV1SzhPdR1iwqK1tZYJnpG.
KIT CHECK: reuses kitCoach (§72.1), kitGoalLink / kitHowPanel (§6.2l), kitModal, closeModal (the ✕ path), kitRows; no new part, no CSS, no frame. Checklist dev/kit/KIT_CHECKLIST.md. kit-std-scan (REPORT_ONLY, Fold + iPad): X06 12 · X08 4 · all other rules 0 — every finding is on the Chí tôn tab (`button.kbtn.kppb`, `span.kone-t`), parts not touched by this branch (pre-existing).
START_CTX ~4 % (1M window).

## VERDICT: PASS ee3ed9f1 ★ LAND READY review/f-tut-rv ee3ed9f1
Ancestor = current origin/main 265b8b62 (checked after a fresh fetch). Lands ALONE (play-stopper).
- 3cf902a0 = merge of review/f-tut ac53db70 onto LIVE 265b8b62 (conflicts only in built index.html / sw.js → rebuilt with build_site.sh).
- ee3ed9f1 = reviewer small fix: KIT.md §6.2l + §72.1 now record the kit changes (law 9: the worker changed two kit parts' behaviour + the `how` contract but did not write KIT.md); CHANGE.txt line; site rebuilt (shell hash unchanged 9235a3002979 → game bytes identical to the merge).

## Independent checks (own harness, REAL touch only, files served from the worktree)
1. Dump save (review/flight2-s22 ktut-loop-dump-full.json) → «Tiếp tục kiếp này» → restored «Xong việc: Đi một nơi trong cung» card → its «Thỉnh an Thái hậu hoặc Hoàng hậu» link → «Cách làm» → «Tới thẻ việc» → card leaves → coach on the greyed card «…chưa làm được: cần Buổi sáng (đang buổi tối).» → «Đã hiểu» → «Sang ngày mới» → morning → «Đi làm: Thỉnh an» → hole on the doable card, hit-test TRUE → tap the lit card → «Xong việc: Thỉnh an Thái hậu hoặc Hoàng hậu» + «Thái hậu khen».
   | viewport | step completes | coach hole (morning) | page errors |
   |---|---|---|---|
   | Fold 755x1000 | YES | 9,406 737x313 | 0 |
   | iPad 1180x820 | YES | 595,300 572x378 | 0 |
   | host cover 452x1158 ?khost=1&krot=1 (iframe, rotated; host «Xoay ngang» tip tapped away first) | YES | 595,300 572x378 (frame coords) | 0 |
   Also 1000x755, 1366x1024, 844x390: link → «Tới thẻ việc» → card leaves → coach on the card, 0 errors; 390x844 = rotate prompt (expected).
2. MUTATE (test FAILs on LIVE, PASSes on fix):
   - B (dead link after reload): LIVE 265b8b62 Fold + iPad: restored link opens NOTHING (no «Cách làm»); fix: opens, «Tới thẻ việc».
   - A (the loop): LIVE with the link alive (relinked through LIVE's own glWrap = the in-session state): «Đi tới» → «Xong việc» card stays Q[0], coach «Chạm vào thẻ để làm» with its hole hitting the MODAL (not the card), tapping again = same card back (loop). Fix, same path: card leaves, no coach under a card.
3. Fresh life, whole Lời dặn tân thủ by real touch (seeded): FIX Fold END done (12/12 + 4 intro pages), FIX iPad END done, LIVE Fold END done. Step «Mục tiêu chương» Fold: LIVE hole NONE (left on Hành sự); fix hole on the rail goal icon 9,254 52x52 (shot looked at). Card / hole positions of every other step equal LIVE vs fix (differences only where the fresh life's own content differs: names, top-bar text, act card height).
4. Family (law 11): kitCoach callers = tour (jtut), goWhere «Đi làm»/«Tới thẻ việc» (jgoal), glMap «Xem Dư đồ» (jglink) — all go through place(); tour pauses on busy() so a dropped hole never traps (skip button stays); «ketqua» step (target inside #modal) is not dropped (same layer test). Worker's scan table (18 goal lines × here/elsewhere, 8 act goals × scrolled/covered/absent/greyed) matches what I saw on the dump save.
5. Tests: goal-links.js Fold + iPad PASS on fix and LIVE; kit-goal-link.js FAIL 2 = same pre-existing «Cách làm» row-count check; road-saves.js (LIVE save → fix): «full road tt mid-road» PASS, «no page errors» PASS, the two other lines FAIL identically on LIVE→LIVE (stale expectation, pre-existing).
6. Wording (law 7 / VANPHONG): «Tới thẻ việc», «Mở <tab>», «Xem hàng», «(đã ở đây)», «Lúc này <tab> chưa có thẻ việc này: chưa tới buổi, hoặc chưa đủ điều kiện.», «…chưa làm được: cần Buổi sáng (đang buổi tối).» — VANPHONG terms (thẻ việc, buổi, chạm), no %, no odds word. Law 3: the button now says what the tap really does.
7. Kit (law 9): logic only in the kit parts (kitCoach place(), kitGoalLink / kitHowPanel), defaults unchanged → every other caller draws the same; KIT.md now updated (ee3ed9f1).
8. Quickcheck: build_site OK; open Fold / iPad / cover 0 page errors; old saves load (s22 week-5 dump; LIVE-built road save plays on); perf: index.html +7.4 KB, no new art or assets.

## Notes (not blocking)
- kitGoalFree waits on Q only; jtut has the fuller busy() (motion moment, mini game, picker panel…). Seen once: the coach appears while the passing «Buổi tối · Lễ Vu Lan» sweep is still fading over the board (Fold, 844x390; gone within ~2 s, card not covered at its centre). Suggest kitGoalFree reuse KTUT.busy() later (one wait).
- kitGoalFree drops the action silently after its 120 s cap (no word to her).
- «Cách làm» row «Giờ mở: mọi buổi» is the PLACE's hours while the act needs Buổi sáng (law 3 clarity; pre-existing).
- Out of scope (as briefed): jtq14 «giao» goal tab → «Mở Chí tôn»; «Cách làm» row «Ai» blank.
- Shots were scratch only (/home/user/wt/frv6-shots, deleted with the verdict); no CDN review folder used.
