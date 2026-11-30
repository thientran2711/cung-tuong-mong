# E2-FEST-BUDGET — R3 FEST-FAVOR + W5 EVENT-BUDGET bundle (worker session_01DgYSWmuyQhbPyUomH1FMMo, Foreman E2 c2 session_01DgYSWkxEpTVy9PNXxGbd75)
PRIORITY #1 CHECK: OD L2890 («Bỏ bớt các cuộc thi»), L2891 («lễ khác … kiểu tranh sủng»), L2893 (excess), L2897 (merged results kept, auto-pick) | main 6d7126ea (event-cull LIVE; jevc/jbalsp/jctn on LIVE, no jffav/jbalff) | review/event-budget 5d173c2d + review/fest-favor 7e768fc5 (r2 74e8dcc2) — REUSED, merged, not rebuilt | claims: TASKS_OPEN OWNER SPLIT R3 + W5 → E/E2, no live owner (both seats parked/archived).
START_CTX ~3 % · depth 3.

## Branch
**review/e2-fest-budget** = LIVE 6d7126ea + merge review/event-budget 5d173c2d + merge review/fest-favor 7e768fc5 + fixes below (built files rebuilt; assemble.py = LIVE list + jbalff/jffav after jctn). Head sha: see the RV READY line.

## What the bundle does (unchanged from the two parked branches, now on LIVE)
- EVENT-BUDGET (OD L2890 rows (1)–(5)): contests only at the 4 big festivals (BAL.evc.ctFest), Hội Phượng one tuần, one card per contest (invitation + sign-up merged), Tranh ghế between-rounds merged into the round card, one daily cap + ctGap, NPCs on the same calendar; news digests / no-choice notices without a Được/Mất row → one Sổ ghi line (MAIN 211); feast sign-up never on another festival's day (evcInvT); the festival's own card never moved by jspread (evcFestCard / sp13Movable).
- FEST-FAVOR (OD L2891): the 10 other festivals = one FAVOUR NIGHT card each: ONE flat set Nhẹ · Vừa · Nặng + «Không dự» (law 2; Q2 OK by MAIN 210), odds word per tier (Monte-Carlo vs the real attending rivals, law 7), winner → thị tẩm that night through jctn ctnWin (no 2nd night system; Vu Lan = next night), rivals vie the same way (law 1), Nhẹ courtesy variant auto-picked = the one she needs most (OD L2897), no dress/colour modifier (OD L2900), no contest look (vuaMg 0).

## Fixes made in this bundle (found by my own checks)
| # | fault | law | fix | proof |
|---|---|---|---|---|
| 1 | Sổ ghi showed the SAME news twice: the world logs each item as a plain line, then EB's titled line («Tin trong cung buổi này: …», «Sứ đoàn vào triều: …») repeated it; matching failed on markup and on hidden names (card «Nhan Mạn Sương» vs stored «một vị Thường tại») | 3 / NOTICE-SEQ (c) | jevc evcSogPut: write the titled line, then compare the STORED texts (no spaces) of the same tuần: plain lines inside it are taken out; a plain line holding all of it keeps it (ours not written); the very same digest twice → once; jevc log wrap: a world line written AFTER our titled line is not written again, a FULLER world line takes over our titled line (one line). BAL.evc.sogDup 60 (cap; loop stops at the tuần's end) | dup scan (3 lives × 40 days, iPad): BEFORE 131 doubled lines / 184 EB lines → AFTER **0** / 132. Unit tests +7 |
| 2 | old EB rule replaced any same-title line of the tuần → a 2nd «Tin trong cung buổi này» digest in one tuần OVERWROTE the 1st (news lost) | 3 / 6 | our own earlier lines are never taken out (two digests = two lines) | unit test |
| 3 | favour face said «thành: … Sủng +4», real rise +2 (her rises are paced by jstatpace; face printed the raw BAL number) | 3 / 4 | jffav faces print spSee (the shared preview every face uses); result lines print the REAL change (realD) incl. the rằm Hoàng hậu line and her named losses | new dev/test/ffav-audit.js: real taps, 10 festivals × 3 tiers × seeds, Fold + iPad: PASS (Fold 60 cases, iPad 30); remaining ±1 on a few wins = stat-pace fractional carry, which spSee does not see — a jstatpace family matter for ALL faces, not this door (noted for MAIN) |
| 4 | robot metric «unresolvedFest» gap (handover item 3): cards answered were not caught by the showModal hook; day entries made by fDay7 had no year | — | ffav-robot counts a card as shown when ANSWERED (go wrap) + evcFestCard; day carries its year | robot below: iPad 73/73 resolved, 0 missing |
| 5 | watched-contest Sổ ghi line used its own writer | 11 | goes through evcSogPut (same rules) | unit test group |

## Tests (final build)
- dev/test/event-budget.js: **PASS** (58 checks; was 51).
- dev/test/stat-pace.js: **PASS** (49 bot days, max big events/day 3 = cap).
- dev/test/ffav-tap.js (real taps Fold 755x1000 + iPad 1180x820): Đoan ngọ Nặng → won → «đêm nay ngươi thị tẩm», Trùng cửu Vừa → straight favour outcome; pageErr 0 both.
- dev/test/ffav-audit.js (NEW, law-3 audit of the changed door — act-audit's door crawl cannot reach a festival-day card): Fold 30 + 60 cases PASS, iPad 30 cases PASS, pageErr 0.
- Find-ability (btn-count v2 path.js): n/a — the bundle adds no door/button to a panel; the favour card comes to her on the festival day.
- QUICKCHECK ×5 vs LIVE 6d7126ea on 96002abe (2704 s, run alone): **FAIL — 1 core gate**: G4 92b-look-family, iPad only, 1 of 24 panels: «Tâm trạng · Ngươi» was covered by the life-start «Tiền truyện · Cung nữ được sủng hạnh · 1/4» card (Fold 25/25 PASS, page errors 0). Everything else PASS: old save from LIVE loads and plays a buổi; perf median of 5 new/live: render 273/236 ms, tab 542/419 ms, buổi 1665/1831 ms, tasks>200ms 33/30, open 2036/2157 ms.
  My read (NOT verified): the bundle does not touch look-up panels, jevb emoBox or the life-start story card (files: jevc, jbalsp, jffav, jbalff, assemble.py); look-dedupe-fix already named a «late life-start reward stage» G4 flake. My A/B re-run of this one gate (LIVE vs bundle ×3) was blocked by the session's permission classifier, so this is unproven — the reviewer / Foreman should re-run `dev/tools/quickcheck.d/92b-look-family.sh` on LIVE and on the bundle before PASS.

## Robot (dev/measure/ffav-robot.js, final hook, 72 days per life)
| | Fold 755x1000 | iPad 1180x820 |
|---|---|---|
| lives · favour days · cấm túc | 7 · 76 · 5 | 6 · 73 · 1 |
| resolved | 75 (1 = card still waiting at the robot's life cut, day 72) | 73 |
| card missing / unresolvedFest | 1 / 1 (same day) | 0 / 0 |
| double-resolved · days with 2 nights | 0 · 0 | 0 · 0 |
| contest cards on favour days | 0 | 0 |
| her wins / NPC wins | 1 / 74 | 1 / 72 |
| pageErr | 0 | 0 |
(The bot picks Nhẹ or Không dự; per-tier odds and wins are in ffav-audit: her wins 33/60 with real tier choices on the «cao» state.)
EVENT-BUDGET measure on the bundle (Fold, 3 live lives, 148 days): popups/day mean 2.21 · p95 6 · max 10; contests/day max 1, days with ≥2 = 0; contests per 7 days mean 0.40 · max 2; pageErr 0 (EB AFTER-2 was 2.59 / 7 / 8 — same band).

## Shots (scratch, not in git; looked at each)
- Favour card Fold + iPad (ffav-tap): one flat set of 3 tiers + «Không dự», odds word on each plaque, Tốn on each; the field of attending rivals named.
- Sổ ghi Fold + iPad (real taps Mệnh truyện → Sổ ghi; save → reload so the bot's render hook is gone): «Tin trong cung buổi này», «Sứ đoàn vào triều», «Lễ Phật đản» each ONE titled line, no repeat below.

## Open / for MAIN (not done here, by rule)
1. KIT (law 9): the plaque face prints odds + Tốn only; Được/Mất on the face = Foreman B kit unit kit-tier-rows (in flight); the full Tốn/thành/hỏng text is in each option's x row. No new KIT REQUEST (already filed by others).
2. jstatpace family: spSee peeks without the fractional carry → any face in the game can show +1 more/less than the real rise (seen 4–7 times in 60 wins here). Owner of stat-pace to decide (law 11, whole family).
3. World lines outside EB (pre-existing): rumour lines repeated inside the world's own aggregate rumour line («Trong cung truyền tai nhau: …» twice), and «cung ta. .» double stop in the visit-news text — NOTICE-SEQ family.
4. dcOut guard in jffav is inert on LIVE (jdc dress code removed by EVENT-CULL); harmless, kept.
