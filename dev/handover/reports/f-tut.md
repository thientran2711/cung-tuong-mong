# F-TUT — tutorial coach loop (s22 #ktut) · review/f-tut
PRIORITY #1 CHECK: OD/ledger: owner bug fast lane (play-stopper) | main: jglink.js glSpec (L55-66), jgoal.js goWhere/kitGoalGo (L52-60), jtut.js kitCoach place() (L108+), jopic.js kitGoalLink/kitHowPanel (§6.2l) | review/*: none on «ktut coach scrollIntoView» | claims: F-TUT row (17:55Z) only.
KIT CHECK: reuses kitCoach (§72), kitGoalLink / kitHowPanel (§6.2l), kitModal, closeModal (the ✕ path); no new part, no CSS, no new frame.
Base: LIVE e4aca93f. Files: dev/build/jtut.js, jgoal.js, jglink.js, jopic.js (+ rebuilt index.html, sw.js), dev/test/ftut/* (replay / scan / tour kit).

## Verdict on the bug (FIRST STEP, sent 18:2xZ)
Pre-existing: identical on ROLLBACK 5b9b98301 and LIVE e4aca93f (same real-touch path) — not caused by F's landing.
Real root (4 faults, one family «a goal tap that lights / walks to a thing the player cannot reach»):
- A. «Đi tới» from a goal link inside a result card («Xong việc: …»): glSpec.closeInfo dropped only kind:"info" frames, so the result card stayed ON TOP of the board; kitGoalGo lit the act card UNDER it (hit-test false); «Đã hiểu» closed the coach, the card stayed, she tapped the same link again = the robot's 200-tap loop. Same fault silently killed walks/shops from such a card (glGo / glShop return when Q is not empty).
- B. After a reload every «Cách làm» link inside a card restored from the sổ is DEAD (KGL.m registry is memory-only, the saved html keeps data-kglink="g7"; F-QC caveat a). Worse: ids restart at g1 each load, so an old id could open ANOTHER line's panel.
- C. Already at the target place, «Đi tới» promised «tới Đức Thọ cung, gặp Thái hậu» though the tap only opens Hành sự (law 3). Tab-only goals (Tư trang, Tài nghệ, Cung nhân…) said «Đi tới · được: tới nơi ấy» — vague, never a walk.
- D. kitCoach: a target outside the screen got a 0-high hole (clip() to the viewport) with tap blockers over the whole screen; a target under a dialog was still «the lit card»; a lit card she cannot do now (needs Buổi sáng) said «Chạm vào thẻ để làm»; a missing card gave no word at all. Tour step 10 «Mục tiêu chương» on Fold lit nothing (goalEl checked before the rail is painted → sent to Hành sự, where the rail is hidden).
In the dump save itself the honest truth is: «Thỉnh an Thái hậu» needs Buổi sáng and she stands there in buổi chiều with 4/4 khắc spent — the step can only be done next morning.

## Fix (root, whole family)
- jopic (kit §6.2l, logic + 2 optional words, no look change): link ids carry a per-load stamp (g<stamp><n>); a missing entry is rebuilt by the caller hook window.kitGoalLinkMiss(el); the tapped link's frame is remembered (KGL.src); kitHowPanel takes optional how.goN / how.goX (button name + result line when «go» is not a walk) and how.here («Ở đâu: … (đã ở đây)»). Defaults unchanged → kit sample + every other caller pixel-equal.
- jglink: closeInfo also leaves the read-only card the link sat in, the same way her ✕ does (closeModal, onClose runs; a card with a real choice is never closed); walk / shop / Dư đồ ring wait for a free board (kitGoalFree); kitGoalLinkMiss rebuilds a dead link from its own words (questOf / isGoalLine → glTarget → glSpec); not-a-walk buttons say what they do: «Tới thẻ việc · tốn: không · được: mở Hành sự, thẻ việc này sáng lên», «Mở Tư trang · được: mở Tư trang», «Xem hàng · được: xem hàng của Thái giám X»; tab names from the tab button (tabLabel), never the inner key «act».
- jgoal: kitGoalFree(fn) = the ONE wait (Q empty: queued cards are shown to her first, 120 s cap); goWhere waits, re-opens «Tất cả» when a category filter hides the card, prefers the doable card of several matches, scrolls it to centre, and words the coach by the truth, re-read every tick (spec.say): doable → «Thẻ đang sáng là việc này. Chạm vào thẻ để làm.»; greyed → «Thẻ đang sáng là việc này, nhưng lúc này chưa làm được: cần Buổi sáng (đang buổi tối).» (the card's own unmet «Cần», data-kneed; look-only step, no tap through); absent → «Lúc này Hành sự chưa có thẻ việc này: chưa tới buổi, hoặc chưa đủ điều kiện.» (no hole).
- jtut kitCoach place() (kit §72, logic only): an off-screen target is scrolled into view ONCE in its own scroll box and measured again after layout; a hole under 8 px or a target under a dialog layer (#modal/.dlg/.kmov/#ov/.kbk/.kroul) = no hole (never a 0-high hole, never «the lit card» under a card); optional spec.say(miss)/spec.miss words. Tour step «muctieu»: goRoom() re-draws the stage rail when the room view has no goal icon (k3Home does not re-draw it on the phone one-page view) and the step re-checks the rail (350 ms, twice) before falling back to Hành sự.
Words: VANPHONG terms only (Hành sự, Tư trang, buổi, khắc; Tốn/Được lines; no %, no odds word added).

## Proof (real touch, look at every shot)
1. Dump save (s22 ktut-loop-dump-full.json) on the FIXED build, real touch only (link tapped as-is, no relink): Fold 755x1000 direct, iPad 1180x820 direct, host cover 452x1158 ?khost=1&krot=1 (rotated frame):
   restored card link opens «Cách làm» → «Tới thẻ việc» (Ở đâu «Đức Thọ cung (đã ở đây)») → result card leaves, «Bộ sưu tập» shown, ✕ → coach lights the card in view (Fold y454, iPad y368, cover y332; was off-screen/under the card) with «…chưa làm được: cần Buổi sáng (đang buổi tối)» → «Đã hiểu» closes it → «Sang ngày mới» → (dawn / news cards) → goal rail → «Đi làm: Thỉnh an» → coach on the doable card, hit-test TRUE (Fold hole y406 h313, iPad y300 h378, cover y304 h370) → tap the lit card → «Xong việc: Thỉnh an Thái hậu hoặc Hoàng hậu» + «Thái hậu khen» = the tutorial step completes on all 3 viewports. Page errors 0.
   LIVE / ROLLBACK same path: card covered, hit-test false, «Đã hiểu» → same card back (loop). On LIVE the restored link is dead (no panel).
2. Fresh new life, REAL touch from the title (download cover, Luân hồi, Tuyển tú scenes, Nhập cung …) through the whole Lời dặn tân thủ: FIXED Fold END done 12/12 (16 cards incl. 4 intro pages), FIXED iPad END done 12/12, LIVE Fold END done (reference). «Làm thử một việc» tapped through its hole on both. Fold step 10 «Mục tiêu chương»: LIVE + first fixed run lit NOTHING (hole null, she was left on Hành sự); final build: hole on the rail goal icon (9,254 52x52), END done 12/12.
3. Zero visual change in the normal case: same sổ, every tour step's kitCoach on LIVE vs FIXED (dev/test/ftut/geo.js): hole / card / tap blockers / marks geometry IDENTICAL 13/13 on iPad and 12/13 on Fold — the one difference is the intended fix: Fold «muctieu» hole «-» → 9,323 50x50 on the rail goal icon (shot looked at); pixels: iPad 13/13 equal within noise; Fold 8/13 bit-equal, the other 5 differ only in stage figures (sub-pixel figure placement, outside #ktut; diff mask looked at).
4. Family scan (dev/test/ftut/scan.js, dump save, Fold + iPad identical):

| goal line (jtq14, 18) | LIVE elsewhere | LIVE already here | FIXED elsewhere | FIXED already here |
|---|---|---|---|---|
| Thỉnh an Thái hậu hoặc Hoàng hậu (tn) | Đi tới · 2 khắc · tới Đức Thọ cung, gặp Thái hậu | Đi tới · không · tới Đức Thọ cung, gặp Thái hậu ✗ | same | Tới thẻ việc · mở Hành sự, thẻ việc này sáng lên · (đã ở đây) |
| Đến Nội vụ phủ, nhờ … mua (nvp, shop) | Đi tới · 2 khắc · tới Nội vụ phủ, gặp … | Đi tới · không · tới Nội vụ phủ … ✗ | same | Xem hàng · xem hàng của Thái giám … · (đã ở đây) |
| Đến Ngự hoa viên (vuon) | Đi tới · 2 khắc | Đi tới · không · tới Ngự hoa viên ✗ | same | Mở Dư đồ · mở Dư đồ · (đã ở đây) |
| 7 act-card goals (Điểm trang, Trò chuyện với cung nữ, việc hầu hạ, lễ nghi, chải chuốt, thêu khăn, luyện thêu) | Đi tới · không · tới nơi ấy ✗ | ✗ | Tới thẻ việc · mở Hành sự, thẻ việc này sáng lên | same |
| 8 tab goals (Đi một nơi ×2, Tư trang ×2, Hậu cung, Tài nghệ, Cung nhân ×2) | Đi tới · không · tới nơi ấy ✗ | ✗ | Mở <tab> · mở <tab> | same |

| kitGoalGo act goals (8) | LIVE | FIXED |
|---|---|---|
| card far down the list (scrolled to top) — 3 found | hole 352, hit ✓ | hole 352, hit ✓ (unchanged) |
| a read-only card on top — 3 found | coach UNDER the card, hit ✗ (the loop) | no coach while the card is up; after ✕: hole 352, hit ✓ |
| card not on the board (cung-nữ goals in a consort life) — 5 | tab opens, no word | coach without hole: «Lúc này Hành sự chưa có thẻ việc này: …» |
| card greyed (needs another buổi) | «Chạm vào thẻ để làm» on a card that cannot be tapped | «…chưa làm được: cần Buổi sáng (đang buổi tối)», look-only |

| kitCoach callers | before → after |
|---|---|
| tour 12 steps | unchanged geometry (proof 3); «muctieu» Fold: lit nothing → re-checks the rail after paint |
| jgoal «Đi làm» / glSpec «Tới thẻ việc» | rows above |
| glMap «Xem Dư đồ» ring | now waits for a free board (was: ring under the card) |

5. Existing tests, LIVE vs FIXED: goal-links.js PASS/PASS (Fold + iPad); kit-goal-link.js FAIL 2 / FAIL 2 (same pre-existing «Cách làm» row-count check, not touched); goal.js 3 fails / same 3 fails (stale entry flow: «goal card never shown», «tour did not start», «no ring» — pre-existing on LIVE). Quickcheck: build OK (build_site.sh), open Fold/iPad/cover with 0 page errors, old save (the s22 dump, a week-5 sổ) loads and plays.

Old save: the dump sổ (week 5, robot life) loads by real touch on Fold / iPad / cover; no page errors in any run.

## Found, not fixed (other owners)
- jtq14 quest «Làm một việc với một phi tần trong Hậu cung» targets tab "court" = the «Chí tôn» tab, not «Phi tần» (tl says «Hậu cung › Phi tần»); the honest button now reads «Mở Chí tôn», which shows the data slip.
- «Cách làm» row «Ai» is empty for Thái hậu (label shown, value blank) — pre-existing kit-goal-link FAIL.
- VANPHONG says read-only boards use ✕, the coach keeps its kit «Đã hiểu» button (kit §72 as is).

## Handover
Context at report ~30 % (START_CTX 4 %). Tools: dev/test/ftut/README.md. Suggested CHANGE line: «Lời dặn «Đi tới» trong mục tiêu nay nói đúng việc sẽ làm; thẻ việc sáng luôn nằm trong tầm mắt, không còn bị thẻ khác che.»
