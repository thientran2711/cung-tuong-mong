# ROBOT PLAYER REVIEW — merged report (all robot lives to 28/11)
Written 29/11 from branch `claude/cung-tuong-mong-handover-hj0h8w` (read only). This is the §C "MAIN merge" that the standing order (owner 25/11, `dev/handover/briefs/ROBOT-PLAYER-REVIEW.md`) asked for and that was never written.
Sources: every per-life `*-review.md` under `dev/handover/robot/**`, 431 `*-moments.md` logs, digests `reports/robot-review-digest-E.md` / `-nc_gian.md` / `-nc_tuc.md`, `robot/ROBOT-PLAYER-REVIEW-M2.md`, plus a close read of the 20 newest fully scored reviews (all 28/11).

## 1. Scope
| Item | Value |
|---|---|
| Per-life review files | **395** (385 in `robot/review/`, 10 in `robot/rerun-nc_vuong/`). The other ~210 `*review.md` files in `dev/handover/` are code/PR reviews and are left out. |
| Parsed with area scores | **306** (257 of them with 8–10 areas; the rest are short lives or "not enough observation" areas) |
| Not scored | 79 (honest "supervisor/log-only, no scores": all of nc_tuc, most of E-S6 R6, flight2-s2*, nc_gian lazy-1b/1c) + 10 nc_vuong "friction scores" (other scale, left out) |
| Flagged INVALID in the header | 26 (18 of them carry scores; kept in, mean 5.4 vs 5.2 for valid, so they do not bend the averages) |
| Date range (game runs) | 25/11 – 28/11 (25/11: 66 · 26/11: 150 · 27/11: 146 · 28/11: 33) |
| Devices (from file text) | iPad 1180x820 ≈221 · Fold 755x1000 ≈119 · not stated 55 |
| Personas (bot profile) | random 50 · speed 48 · cautious 42 · skilled 42 · lazy 41 · greedy 40 · lover 37 · scholar 36 · rebel 20 · schemer 6 · other/unstated ~33 |
| Roads covered | thd (tho/hoc/tro), pf (pt_hai/pt_su/pt_tang), bd (bd_hen/bd_san/bd_tuyet), nc (gian/tuc/su/vuong), cnv (chu/ma/mat) |
| Co-op | **0 per-life co-op reviews.** Only 9 co-op moment logs (54 lines). Area j is n/a everywhere. |

**Honest caveat.** These are **robots, not humans**. A tap bot (policy.js) played each life, and an AI runner wrote the review. Most runners say they wrote from harness logs, moment logs, the result JSON and a few shots, **not from watching every screen** ("first-read scores", "low confidence on pacing/story"). Persona is a bot policy, so the bot's choices are not a real player's choices. Long lives (2 000–6 000 buổi, 9–23 h of play) are something no human would sit through. Many lives also crossed several LIVE builds ("mixed build"). Read every number as a trend signal, not as player truth.

**Method (script).** `python3 -I` parser at `…/scratchpad/tools/parse.py` + `stats.py` + `replay.py` + `themes.py`. It finds the score block in each review, then reads letter markers (`a.`…`j.`, `a 4 ·`, `| a First 15 min | 6 |`) or area names, and takes the first 1–10 number while skipping "15 min", "n/a" and "–". It was spot-checked on about 40 files across formats. Dates: git history is shallow (every file lands in one 29/11 commit), so each life's date comes from text in the file (51%), from its sibling result or moment files or the same run family (41%), or from the run line by hand (8%: rrcnvma→26/11, ES8 "-h" reruns→28/11, M*/flight2→25/11). Theme counts below are files whose text matches a keyword pattern. They are approximate (±10%).

## 2. Scores (1–10)
"Older" = lives dated 25–26/11 (172 scored), "newest 2 days" = 27–28/11 (134 scored).

| Area | n scored | Mean | Median | n/a | Older | Newest 2 days | Trend |
|---|---|---|---|---|---|---|---|
| a First 15 min | 259 | 5.7 | 6 | 5 | 5.8 | 5.7 | flat |
| b Loop & pacing | 286 | **3.9** | 4 | 11 | 3.7 | 4.1 | +0.4 (still the lowest) |
| c Buttons & UI | 300 | 5.9 | 6 | 0 | 5.9 | 5.9 | flat overall (digests: 2–3 on old builds → 7–8 on LIVE ≥13f84c70) |
| d Story & drama | 294 | 5.2 | 5 | 3 | 5.1 | 5.3 | +0.2 |
| e Characters | 264 | 4.7 | 5 | 2 | 4.7 | 4.8 | flat |
| f Choices & fairness | 274 | **4.1** | 4 | 5 | 4.0 | 4.3 | +0.3 |
| g Rewards & feedback | 269 | 4.8 | 5 | 2 | 4.8 | 4.8 | flat |
| h Mini-games | 98 | 5.3 | 6 | 133 | 5.5 | 5.2 | −0.3 (few lives play boards) |
| i Visuals & sound | 287 | **7.1** | 7 | 0 | 7.2 | 7.1 | flat (the best area) |
| j Co-op | 0 | – | – | 204 | – | – | no data |

- Overall: the mean of all area scores is **5.2** (median 5). The per-life mean is 5.16. Only 7 of 306 lives average ≥7, and 11 average ≤3.5.
- By day (per-life mean): 25/11 5.45 · 26/11 4.94 · 27/11 5.33 · 28/11 4.77. **No clear upward trend.** The UI got better on newer LIVE builds, but the newest lives are the very long rank-0 and year-1-death lives, which score low on pacing and story.
- By persona: skilled 5.7 and scholar 5.6 score highest. Cautious 4.7 and greedy 4.7 score lowest (they reach rank 0 or Lãnh cung and stay there). iPad 5.2 vs Fold 5.1.
- By line: R2-cnv_chu 6.3 (n=13) is the best line. rerun-nc_gian 4.0 (n=13) is the worst (old-build loops). The other lines sit at 4.7–5.7.

## 3. Top 10 player pains
"Lives" = review files that mention it. "Hated" = how often it is named in the Hated/Top-3 line (295 such lines). Fix status is marked **only** where a review on a newer build says so.

| # | Pain | Lives | Hated | Example file (robot/review/) | Status on newest builds |
|---|---|---|---|---|---|
| 1 | **Rank 0 for years / no lever to climb.** 15–23 game years at Đáp ứng/Phế phi, 3 000+ buổi of the same day. Promotion offers are taken (100–324) and nothing moves. Lãnh cung has no goal and no way out (40 lives). | 73 (+40 Lãnh cung) | 41 | E-S8-bd_san-R7-skilled5-review.md | OPEN (design). E-S8: 15/32 lives, E-S4: 7/9, nc_gian: 13/13. |
| 2 | **Monthly chest «Bổng lộc tháng N» opens over the end card**, so the ending is hidden | 80 | 50 | R2-greedy-4-review.md | **Probably fixed on LIVE.** 28/11 E-S8 lives (greedy5, lazy4, random3, skilled5) say "end card clean". The E-S7 digest says the last 8 lives showed a clean fade, and R2-greedy-5 shows a clean end card. It is still seen only on old or pinned builds. |
| 3 | **«Sang ngày mới» tapped 3×, buổi does not turn** (hidden dialog queue Q=1: «Có người đến», «Nghe đồn», «Việc của kẻ hầu»; «Chờ tin» disabled with no dialog) | 107 | 26 | ES8-bd_san-R7-lover1-h-review.md | **Old variant fixed** (SANGBUOI r4 5e013076 / 13f84c70: 0 rows in 5 h, M2, E-S6). The **Q=1 variant is still OPEN** on 28/11 LIVE (×4–×19 per life). |
| 4 | **Close buttons that do nothing / dialogs with no exit.** «Để sau» on «Danh hiệu mới/lên bậc», «Lui» on Tâm trạng/pet dialog, «Tin báo» with no ✕, «Hội phối đồ: báo đề». Duplicate «Tâm trạng · <person>» dialogs (up to 35 copies, each ✕ pops one). | ~197 | 22 | ES8-bd_san-R7-scholar3-h-review.md | **Tin báo ✕ / KK29 fixed** (E-S1, E-S6 digests). **«Để sau» and duplicate Tâm trạng still OPEN** on 28/11 (lover3, scholar3-h, greedy1). |
| 5 | **Same cards every day / boredom.** Tin báo walls (138 news, repeated lines), «Lễ tấn phong» ×130, Chương 4 queued dozens of times | 57 | 27 | E-S8-bd_san-R7-greedy1-review.md | OPEN. Moment logs: 107 BORED lines in 90 lives; the top bored screen is «Tin báo». |
| 6 | **Death by illness with no warning or cure** (Lao phổi / Kiết lỵ / Sốt rét; 3 clean-LIVE lives died in year 1 at 60–120 buổi) | 22 strict / 42 in Hated | 42 | E-S8-bd_san-R7-greedy5-review.md | Partly better: the «<bệnh> · nguy kịch» chip now shows (28/11 reviews praise it). **No cure path: OPEN.** |
| 7 | **Gift picker «Biếu quà làm lành» confirm «kipgo» unreachable**: off-screen after 8 scrolls, every item locked, picker re-opens with no gift (93 ODD moment lines) | 76 | 15 | ES8-bd_san-R7-greedy3-h-review.md | **Grid mode fixed** (ES8-bd_san-greedy2-h, 28/11: 11 gifts given). **Ring mode with many items is still covered by DIV.kscn-veil: OPEN** (K-KRI-RING-BIEU). |
| 8 | **Unexplained fall**: rank drops or «Vào lãnh cung — tội tư thông» for a bot that never flirted; the end card gives no cause | 30 | 20 | ES8-bd_tuyet-greedy4-h-review.md | OPEN (28/11: "demoted twice in year 1, no readable cause"). |
| 9 | **Odds words that lie / the first card ends the life.** All three «Lễ ra mắt» options read «Rất vững», yet «Cúi đầu chờ xét» ends the life at buổi 1. Same for «Thích khách», «Xin để muội muội đi thay», «Cha định hôn» (incl. «Thắt cổ tự vẫn — mất mạng !» labelled «Rất vững») | 43 + 26 | 17 + 16 | E-S8-bd_san-R7-lazy2-review.md | OPEN on 28/11 (lazy2, lover4). Law 7 / BAL odds check. |
| 10 | **Long-life tech: save quota, rewind, tab crashes.** QuotaExceeded at ~5.2 M chars loses every later save; SAVE REWIND loses 1–3 buổi (once ~1 game year); renderer crashes every 100–200 buổi; kitScrollCues freeze on Fold | 89 save / ~114 crash | 7 + 8 | rerun-E-S6-ES8-bd_san-speed4-h-review.md | **Save quota fixed on LIVE** (packed save 5.2 M→0.35–0.44 M, verified by E-S6 rebel-1/speed-2; 28/11 "no save-quota errors"). "SAVE STALE" rows are likely a harness false positive. **Rewind and tab crashes are still OPEN** (28/11: crashes ×3–×5 per life). |

Also seen, below the top 10:
- Covered tap targets: `.mapsc` under the Ân sủng panel `button.k3r.kasr`, `.kmov` under `img.kfr`, the pet dialog under `b.kidn` (100 lives; OPEN, KIT).
- The odds chip steals a centre tap (469× in M2).
- Late buttons 10–20 s after a scene opens (17).
- Every «hat» board scores raw 0.00 (7, all 28/11; mini-game owner).
- «Phẩm cao nhất: Đáp ứng» shown for a girl who never entered the palace.
- «???» placeholder names in news text.

## 4. Top 10 loves
Counted over 273 "Loved" lines.

| # | Love | Lines | Example (robot/review/) |
|---|---|---|---|
| 1 | **Art and scenes.** Trường Môn viện snow, the four dawn paintings, the Lãnh cung night, the «Hoàng thượng lật thẻ bài» wall of portraits, the rooms. Visuals are the top area in every digest (7.1–8.3). | 93 | ES8-bd_san-R7-lover1-h-review.md |
| 2 | **Cổ trang wording** and moody lines («Đêm không được triệu — … chỉ có tiếng mõ canh và gió lùa») | 47 | E-S8-bd_san-R7-lover2-review.md |
| 3 | **Big story beats.** The emperor's death as a real event, prologues «Tiền truyện» (Ba Tư hòa thân), «Thích khách», «Phụ vương ngã bệnh», Hội Phượng | 46 | ES8-bd_san-R7-scholar3-h-review.md |
| 4 | **Reward and chest art**, a generous monthly chest | 38 | ES8-bd_san-greedy2-h-review.md |
| 5 | **Stability on new builds** ("0 stuck in 17 years", clean runs) | 32 | R2-speed-3-review.md |
| 6 | **Mini-game boards** when played (boards to a result, mua 10/10) | 29 | rerun-E-S1-ES7-R8-speed-5-h-review.md |
| 7 | **Ending panels and closing text.** «Tà dương cung cũ» / «Trăng soi rèm ngọc» with NGUYÊN DO / KẺ THÙ CÒN SỐNG / MỘT KIẾP NHÌN LẠI; the clean «Mở Sổ luân hồi» fade | 26 | E-S8-bd_san-R7-random4-review.md |
| 8 | **Choice design** in «Việc khó xử» / «Kỳ nguyệt sự»: TỐN/ĐƯỢC/MẤT lines, honest odds words, a greyed option when Bạc is short ("the best choice design seen") | 16 | rerun-E-S1-ES7-R8-speed-5-h-review.md |
| 9 | **People who feel alive.** Mother's last words, sister Mộng Dao reacting, the maids' speech bubbles, the eunuch Lão Quế Tử, a rival who mocks you | 15 | E-S8-bd_san-R7-skilled1-review.md |
| 10 | **Day-frame touches**: Lịch tháng, Tuần lục scroll-book, the clear illness chip, toasts that show servants doing errands | 6 + DELIGHTED moments | flight2-s1-review.md |

Moment logs (431 files): DELIGHTED 196 lines in 137 lives, mostly the opening («Thân phận kiếp này», «Vào cung»), dawn screens and end cards. Compare FRUSTRATED 1 225 lines, CONFUSED 135, BORED 107, ODD 3 755 (mostly harness-level oddities such as «kipgo» and Tin báo).

## 5. Story & characters
- **Scores:** story 5.2 and characters 4.7. Both are mid-low and flat across days. The best line is R2-cnv_chu (characters 7–8/10: "neighbours who gossip", two figures with a speech bubble in a lit room, the Hoàng hậu with her fox).
- **What works:**
  - Time-driven endings that follow from the plot. Example: the emperor dies in year 12, then the new Thái hậu re-opens the past and orders tuẫn táng. skilled1 (28/11) rates it 7: "fits the 12 years of play".
  - Strong opening scenes (prologue pages, «Lễ ra mắt» stakes).
  - Short princess lives with a real arc (childbirth death with the emperor's «Giữ con.», 8/10).
  - The thd mother/school arc (8/10).
- **What breaks the story:**
  1. "My choices change nothing": chapters 2–5 appear but do not branch. A plea to enter the palace changes nothing.
  2. Long lives have **no closure**. They stop by age or madness after 20 quiet years (owner 25/11 noted this too).
  3. Odd logic: released from Lãnh cung, then madness 3 buổi later. A «tư thông» charge for a bot that never flirted. A dismissal at buổi 2.
  4. Events repeat (Chương 4 «Mã cầu và săn hổ» queued dozens of times, so it never reads as one event).
  5. Tuẫn táng arrives with «khả năng: rất thấp», and the player cannot see how to prevent it ("show the Thái hậu's grudge earlier").
- **Characters:**
  - Almost no one visits Lãnh cung, which is where most long lives are spent ("Characters 2 — only Trường Môn viện").
  - In the thd_tho home road only the father appears.
  - Named consorts are well drawn but rarely met («Còn 17 phi tần chưa gặp mặt»).
  - On the plus side, rivals react to favour and news text names who did what.

## 6. Suggestions (as players)
Under the feature freeze (law 18), new features are **recorded for `dev/PARKING_LOT.md`, not built**. Bug/UX items are in §8. Counts are from 218 suggestion lines plus the digests.

| Group | Lines | Type |
|---|---|---|
| Hold or draw the end card before the chest; nothing may pop over an ending | ~55 | bug/UX (mostly done on LIVE) |
| «Sang ngày mới» must drain the queue / show a «còn tin chưa đọc» hint / say why it is greyed | ~37 | bug/UX |
| Illness: early warning, countdown, a cure or heal option | ~34 | **parking lot** (cure path = new content) |
| Collapse duplicate Tâm trạng / Tin báo / tấn phong cards into one line | ~27 | UX (dedupe = fix) |
| A visible promotion path / nudge for rank-0, lazy and quiet players | ~23 | **parking lot** |
| «Để sau» / ✕ / «Lui» must close | ~22 | bug |
| One-line cause on every demotion and on the ending card | ~20 | UX (reuse the NGUYÊN DO panel) |
| Give Lãnh cung a goal: a visitor per season, a petition, use your trade (embroidery for coin or pardon) | ~18 | **parking lot** |
| Save: keep it packed, warn before quota | ~17 | done on LIVE / warning → parking lot |
| First ceremony must not end a new life; odds words must match life-ending branches; no odds word on exit options | ~10 | BAL check (law 7) |
| Gift picker confirm always reachable | ~9 | bug (KIT) |
| Short epilogue for very long lives; use the «Thái phi theo con ra phủ» end panel as the model for all endings | digests | **parking lot** |
| Show the Thái hậu's grudge earlier (hint card before tuẫn táng) | ~5 | **parking lot** |

## 7. Would replay
- Of the 265 lives whose review states an answer: **yes 69%**, maybe 9%, yes-only-if (e.g. "with a rank lever") 5%, **no 18%**.
- Older (25–26/11, n=154): yes 66% / no 16% / maybe 14%. Newest 2 days (27–28/11, n=111): yes 73% / no 21% / maybe 1%. Fewer answer "maybe", so the views are more split.
- Answers track the scores: "yes" lives average 5.5 and "no" lives average 4.4.
- The usual reason for "no" is "not on this road without a rank lever" or "22 years at rank 0".

## 8. Recommended actions (after the flight; concrete, ≤8)
1. **Dialog queue:** make «Sang ngày mới» / «Chờ tin» open or drain the queued Q=1 dialog («Có người đến», «Nghe đồn», «Việc của kẻ hầu») instead of no-turning. This is still on 28/11 LIVE. Owner: game dialog queue. Repro: ES8-bd_san-R7-lover1-h.
2. **Dead closes and duplicates:** fix «Để sau» on «Danh hiệu mới» / «Danh hiệu lên bậc», the no-exit «Hội phối đồ: báo đề», and dedupe «Tâm trạng · <person>» (one card, not N). One family fix per law "sửa cả nhóm".
3. **Gift picker ring mode:** the confirm is covered by DIV.kscn-veil / kri-back when there are many items (K-KRI-RING-BIEU). Ship the KIT fix and re-run one long bd_san life to confirm.
4. **BAL odds check (law 7):** «Lễ ra mắt · Cúi đầu chờ xét», «Thích khách · Tự mình chống trả», «Xin để muội muội đi thay», «Cha định hôn» all read «Rất vững» but end the life. Fix the labels or the outcomes. Print no odds word on exit options.
5. **Cause lines:** show a one-line reason on every rank drop / Lãnh cung entry and on every ending card. Reuse the existing «Thái phi theo con ra phủ» panel (NGUYÊN DO / KẺ THÙ / MỘT KIẾP NHÌN LẠI) for all endings. This is a reuse, not a new system.
6. **KIT overlap:** fix the z-order of `.mapsc` hot-spots under the Ân sủng side panel (`#kshR`, `button.k3r.kasr`), `.kmov` buttons under `img.kfr`, and the odds chip catching a centre tap. File them in KIT_REQUESTS if any part is missing.
7. **Owner decision (parking lot, law 18):** pacing is the weakest area (3.9) and 15–23-year rank-0 lives are the top pain and the top "no replay" reason. Put to sếp, as one item: a promotion nudge, a Lãnh cung goal, an illness cure path and an epilogue for long lives. Build nothing until she rules.
8. **Next robot round:** run on one current LIVE build (no mixed builds), with real moment logs and per-area scores (79 lives here have none), at least 5 **co-op** lives with full reviews (zero exist), and re-check items 1–4 plus the "probably fixed" end card and save quota. Also check hat-board scoring (raw 0.00 on every hat board).
