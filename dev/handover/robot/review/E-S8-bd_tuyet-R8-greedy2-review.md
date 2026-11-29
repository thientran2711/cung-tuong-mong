# E-S8-bd_tuyet-R8-greedy2 — end-of-life review (player + reviewer, persona: greedy = takes the money/status option)

PRIORITY #1 CHECK: ROBOT-PLAYER-REVIEW.md followed. Harness f65d019b on resumes (first start earlier), iPad 1180x820 real taps, jsClicks 0, seed 2330018193, ~35 resumes (same life). Build note: **flag «mixed build»** — 4 builds (b16b4b93+ → 066d9af0+ → ca4a1689 → 5fb13d60+ LIVE); the early part ran on pinned local builds (pin-server resume), after the pin-clear (Foreman E's note, ckpt backup kept) the rest on LIVE. VALID per Foreman E ruling (real game-imposed ending, exitPick none).

## 1. Summary
- origin bd, road bd_tuyet, iPad, persona greedy (bot `bold`). Rank 0 all life, 40 tuổi at the end, Bạc 49, Sức 93/93, Quê «Thượng thượng (Sủng)».
- 23 game years, 3212 buổi, 30987 taps, 264 turns, offers 489/285 picked. Ending: **Lãnh cung — «Tuổi xuân qua đi»**, end card «Xuân tàn lãnh cung · Mở Sổ luân hồi» + «Tiếp theo» (shot end.png). exitPick none, jsClicks 0, stuck 0, dead buttons 3, 54 bug rows. The last taps show the ordinary result exit of a finished board (BOARD mua 24 moves 9/10 raw 10.00 → #kg82 «Quay lại») — not a skipped playing board. audit MIXED-BUILD (valid with flag).

## 2. Scores (evidence: moment log, shot end.png, dead-ipad-1795839251692.png)
- a. First 15 min 5. b. Pacing 2 — 23 years at rank 0 / Lãnh cung; the loop repeats (Kính sự phòng, boards, Sang ngày mới). c. UI 5 — 3 dead-button rows (`.kmov` portrait image `img.kpor.kporz` over the button ×2; «Danh hiệu lên bậc» close stays), the gift picker «Biếu quà làm lành» breaks (below), 54 bug rows; end card clean. d. Story 3 — a greedy persona with Quê «Thượng thượng (Sủng)» never gets favour; the court moves on («Lễ Lạp bát · Thi điều trầm hương dâng Phật» is the last screen). e. Characters 4. f. Choices 4 («Chặn ngự giá · Hiểm · dựa vào nhan sắc, ân sủng» — honest «Hiểm» odds). g. Rewards 3. h. Mini-games 5. i. Visuals 8. j. n/a.
## 3. Loved: honest «Hiểm» labels on risky choices; the clean end card. Hated: 23 years with no rise; the gift picker that cannot give a gift.
## 4. BUGS (54 rows, no new play-stopper)
- **Gift picker «Biếu quà làm lành»**: confirm «kipgo» stays off-screen after 8 real scrolls; the picker re-opened 3× by «Đồ trong rương · Tốn · món đồ 1 (rẻ nhất bán đ…» with no gift given (every item locked / confirm never usable) — present from the early builds through LIVE 5fb13d60+.
- **DEAD / no-effect**: `.kmov` button covered by `img.kpor.kporz` ×2 (portrait image over the button); «Danh hiệu lên bậc» close tapped 3× for real, dialog stays.
- **Save**: SAVE REWIND ×1 (old pinned segment); harness NO-EXIT #kload (no button for 30 s); late button «Ta biết rồi» 10.1 s after .kmov opened.
- **Renderer tab crashes** ×30+ (buổi 335, 432, 482, 664, 757, … 1077 … up to the end) — harness resumed each time from the ckpt.
## 5. Suggestions (freeze → recorded): the gift picker confirm must stay reachable; portrait images must not cover cut-scene buttons.
