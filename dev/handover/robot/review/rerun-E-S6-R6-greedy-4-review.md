# R6-greedy-4 (ipad, bot=sens, seed 56038910, pf/pt_tang) — end-of-life notes — COUNTED, flag «mixed build»
Ending **Lãnh cung — «Tuổi xuân qua đi»**, age 40, year 23, **buổi 3147**, 29927 real taps, 0 JS clicks, 10 bug rows, 0 dead buttons, 1 stuck. robot-audit VALID (natural end). Written from the result JSON + moment log, not played by eye; 330 offers seen / 224 picked (68 %). The last of my 31 seeds.
## Builds / flags
Started 11-27 on build 07fd4084f856 (b16b4b93+); stalled at b378 on the thêu board (the harness's «BOARD theu 0 moves» loop, the F fix then pending); parked ≈ 27 h at ckpt b378; resumed 11-28 09:25Z on Pages 166bd0a3 (b ab73feec1114) with ckpt build0 synced (**«mixed build»**), pinUrl cleared. After the resume the thêu board did NOT stall again and the life ran to its true end at 20:33Z (≈ 11 h) with a packed save of ≈ 0.35M: no quota error.
## Findings
1. HARNESS/GAME (new after the resume): a «cờ» board at ≈ b1500 sat at «0 moves» for 6 min (BOARD co still in play after 6 min) and two board give-ups of 6 min with no buổi/clock/screen change on #kg82 («stuck frozen board»); the life continued, 1 stuck row. The same board-never-ends family as the thêu stall; it needs the DOM + KG82.phase capture next time (I did not catch it in the act: it cleared by itself).
2. GAME: SOFTLOCK ×4 — «Sang ngày mới» tapped 3× in one buổi but the buổi does not turn, with a queued dialog each time (Q=1: «Việc của kẻ hầu», «Nghe đồn», «Một ánh mắt», «Có người đến»); the robot's unstick got out. The same family as cautious-4/5 and lazy-2.
3. GAME (JS, before the resume, old build): «sx is not defined» (fixed by LIVE 8330e8b8).
4. DESIGN: Lãnh cung at 40 — the fifth «Tuổi xuân qua đi» (cautious-2, speed-2, cautious-5, + this) — a greedy persona with 68 % of offers picked still ends at rank 0.
5. HARNESS: «SAVE STALE … stored clock unreadable» ×4 = false positives on the packed save format.
