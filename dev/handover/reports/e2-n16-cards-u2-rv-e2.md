RV-E2-48 = session_01DgYSWnUgvfXTt8zs7k4x1n, depth 6, START_CTX ~3 % (get_session read 0; own estimate). Reviewer of FOREMAN E2 c5 session_01DgYSWq3grLdZrSyLcutQah. Not the author.

# RV-E2-48 — review of N16 UNIT 2 (#13–#19) review/e2-n16-cards-u2 373d3632 (author E2-N16-U2-2)

PRIORITY #1 CHECK: OD 30/11 ~21:15Z L2965 (sếp: build ALL 19, reshape-not-drop, rarity tuned after she plays) + sếp's list dev/handover/reports/n16-rare-cards.md §B rows 13–19 read in full | main LIVE 482f9c25 (reused sites checked in code: j8 nightCh / evA / deedCap, j9 odA / actOdds / runAct, jroute rtCaughtEsc, jtwoway + jamove «Đút lót lật thẻ», jemoact staffOf) | review/*: review/e2-n16-cards-u2 373d3632 (under review), review/e2-n16-cards-rv3-e2 989495fb (unit 1 PASS by RV-E2-46, merged into my base), author report reports/e2-n16-cards.md «UNIT 2 r2/r3» + unit-1 FAIL reports e2-n16-cards-rv-e2.md (RV-E2-41) + -rv2-e2.md (RV-E2-43) read | claims: E2-N16-U2-2 (author).

KIT CHECK: reuses the deck card object (deal() card via cvCards), kit card rows (kaRows Cần / Tốn / Thành / Kèm / Bại), kit odds bar + word, result card + Sổ ghi lines. No new part, no private CSS in jcardv2.js. Checklist dev/kit/KIT_CHECKLIST.md. `REPORT_ONLY=1 node dev/test/kit-std-scan.js` (Fold + iPad): branch **FAIL 16 (2 rules)** = LIVE 482f9c25 **FAIL 16 (2 rules)** → nothing added.

## Base
review/e2-n16-cards-u2-rv-e2 = 373d3632 + merge LIVE 482f9c25 (conflicts index.html / sw.js only → rebuilt) = 0cdf4ae6, + merge review/e2-n16-cards-rv3-e2 989495fb (unit 1 PASS; index.html / sw.js rebuilt) = **7c75e89e**, descendant of origin/main 482f9c25. Pushed. No reviewer code fix: the items below are design / engine items for the author. **Base for the fixer = 7c75e89e.**

## Tests (mine)
| test | result |
|---|---|
| card-acts-shown.test.js (on 7c75e89e, gates e2–e4 incl.) | 444/444 PASS, 0 page errors (also 441/441 on 0cdf4ae6). NOTE: the gate does NOT see the #14 kim bạc line (it comes from the wrapped ACT poison path, not the card tap) → item 1 |
| card-acts.test.js ×3 (0cdf4ae6) + ×1 (7c75e89e) | 470/470 PASS each |
| card-acts-u2.test.js (both bases) | ALL PASS |
| card-acts-face.js (ALL 19) | 0 FAIL |
| card-deck.test.js ×3 | ALL OK ×3 |
| card-npc-play.js ×5 | 4/5 exit 0; 1 run exit 1 = her life died of illness at month 8 (0 NPC CÔNG on her in 8 months) — life flake, not a card |
| card-acts-u2-taps.js REAL TAPS Fold 755x1000 + iPad 1180x820 | 0 FAIL |
| card-acts-taps.js REAL TAPS | 2/3 PASS; 1 run «fold: real tap → kim bạc guard on (false), card spent (1)» after «tapped» PASS (flake, 2 reruns PASS) |
| my shots (scratch only): all 6 unit-2 faces scrolled into view, Fold + iPad, looked at | kit rows, odds word, no overflow, no %; faces as quoted below |
| quickcheck --runs 5 ALONE (0cdf4ae6 vs LIVE 482f9c25) | **perf PASS** (median render 223/218, tab 355/345, buổi 1547/1472, tasks>200 19/22). Core gates red, none from unit 2: G4 mk-layer-scan + anchor-table = «sha has no dev/art/…» = MY sparse worktree left out dev/art (environment); G4 90-button-crawl timeout = LIVE red (RV-E2-46 measured, foreman note); G4 95-next-dead FIX-6 FAIL 2 in the QC run → reran next-dead.js 2× on branch AND on LIVE: 2/2 PASS both (flake). look-family PASS. |
| rates card-acts-rates.js 10 lives × 36 months (0cdf4ae6) | 0 deaths, 0 page errors; table below |

Rates (unit 2 rows; her gets / her plays (win) / NPC gets / NPC plays on her / on others):
doi_bat 0 / 0 / **30** / 0 / 0 · kim_bac 5 / 2 (2) / **0** / 0 / 0 · le_chua 5 / 3 (3) / 1 / 0 / 0 · keu_oan 0 / 0 / 3 / 0 / 0 · mat_chi 1 / 0 / 1 / 0 / 0 · doi_the 8 / 6 (2) / **64** / 0 / **40** · cai_trang 1 / 0 / 3 / 0 / 1.
(For scale, unit 1: the most common NPC card is tin_nha 33 gets — a birth / Thường trực card; every other card ≤ 24.)

## Laws checked
| law | result |
|---|---|
| 2 one flat set, one tap | PASS: each of the 7 = one tier, one tap gives the whole result (#13 the giver swaps, #19 the escape night itself, NPC #19 in the play) |
| 3 shown = applied, Bại on every rolled row, no «chẳng được gì» | FAIL items 1, 3, 6, 7 (faces: Bại present on every rolled row; Thành never «chẳng được gì» — PASS) |
| 1 two-way | FAIL items 2, 5 (#16 / #18 / #19 NPC lines reach her — PASS) |
| 4 BAL only | PASS (static scan; numbers in jbalcv2.js) |
| 6 real people / objects | PASS for givers (court thái y / Tổng quản / KSP thái giám / her cung nữ / father by name); item 6 (mật chỉ named fact) |
| 7 wording | PASS (no %, odds words) |
| 9 kit only | PASS (kit-std-scan 16 = LIVE 16; faces are kit rows) |
| RARITY (sếp: «Lá bài việc hiếm … một cơ hội hiếm») | FAIL items 4, 5 |

## VERDICT: FAIL 7c75e89e — numbered list for the author

1. **#14 Thử bằng kim bạc — law 3 shown ≠ applied** (the RV-E2-43 #1 family; the author's own r3 table said «switch to cvEvA», not done). The catch line always prints the BAL constant «ngươi nắm chứng cứ +3 về <kẻ hạ độc>», while `evA` is capped by `deedCap`. Runtime (NPC Tào Trầm Bích → her, S.cvKim on, catch forced): poison: evidence 0 → 4 of which the kim part is +2 (line «+3»); slowpoison: +2 (line «+3»); pgift: **+0** (line «+3»). Use `cvEvA` and print its return («không có thêm chứng cứ mới» at the cap); add this path to card-acts-shown (it is not covered today).
2. **#14 — law 1 two-way dead at runtime**: the NPC door never opens. `CV.kim_bac.src(npc)` = null for 9/9 NPCs of my life, although Tôn Uyển Thanh (rank 5) has staff maid/maid/eunuch: `cv2Maid(npc)` returns null (debug: maid null, rank 5 ≥ gate 3). Rates: NPC gets 0. The report claims «same for NPC holders». Make the NPC door real (her own maid in the staff she really has) and test NPC get + NPC guard.
3. **#18 Đổi thẻ ở Kính sự phòng — law 3 shown ≠ applied**: when she cannot be flipped this week (nightCh(S) = 0, my life at T3/1), the face says «lật thẻ **không có khả năng → khả năng vừa** (chỉ một tuần)» but the nightCh wrapper only adds when r > 0: after a won tap nightCh(S) is still 0, Bạc 999 → 969 and the card is spent for nothing. Lock the card with a «Cần» (she can be flipped this week) or show the real (no) change; never spend bạc + card on a promised rise that cannot land.
4. **#18 — RARITY**: the most common card of all 19: NPC **64 gets / 40 plays** in 10 × 36 (next: tin_nha 33, a birth card); her 8 gets. Its gate is only «bạc ≥ 60» (nearly every NPC) at src 2/100 per month, and it acts on the CORE (thị tẩm weights of every rival every week) — sếp's list row 18: «Thị tẩm là việc chính». A rare card that fires this often is not «việc hiếm». Tighten the real door (e.g. only through a nợ-ân KSP debtor, or a real KSP gate + lower src) so its rate sits with the other rare cards; give the rate after the fix.
5. **#13 Đổi bát nước nghiệm máu — law 1 asymmetric door + RARITY**: her door opens only while a real blood test of her child is set; an NPC's door opens any month with Tâm cơ ≥ 35 at src **25**/100 (the 25 was meant «only while a blood test is set») → NPC gets 30 in 10 × 36, plays 0 (they sit in hands). Same real gate for both sides (an NPC gets it only when she is the accuser in a real set test, or the same event-bound door), so the rate becomes rare and the card is real when held.
6. **#17 Dò mật chỉ lập trữ — law 3 gain / named fact**: a NẶNG card (3 khắc, Hiểm, Bại «giáng hay cấm túc 2 tháng») whose Thành is knowledge only: runtime with no heir the face still promises «**biết tên trong mật chỉ**» and the line says «Mật chỉ: Hoàng thượng chưa định ai. Tâm cơ +1»; on my Fold/iPad shot life (Tâm cơ 90) the face shows NO stat at all — cost-and-risk with no real gain (law 3 «no option is cost-only»; RV-E2-41 law-11 list (c) «biết tên … only if a real mật chỉ exists» not done). Either lock / reword when no mật chỉ exists, and give the knowledge a real use in the game (sếp reshaped it off the throne path — the knowledge must still change something real, e.g. a real relation / evidence / standing with the named heir's mother), or lower the tier to match the gain.
7. **#19 Cải trang nam nhi theo quân — law 3 / law 11 (the ✓7 family RV-E2-46 just fixed)**: (a) Bại «bị bắt như trốn cung: lãnh cung hay ban chết» omits the real mercy outcome of `rtCaughtEsc` (giáng / cấm túc) and «nhà bị liên lụy» — ✓7 nặng now reads «ban chết, hay được tha chết mà giáng vị, cấm túc hoặc đày lãnh cung; nhà bị liên lụy» (same function); (b) the NPC caught line «<tên> cải trang trốn theo đoàn quân, bị bắt ở cổng Thần Vũ.» names no outcome (runtime 40/40 sent to lãnh cung, never said) — ✓7 uses `cvNpcCaught` (gate e4 names giáng / cấm túc / lãnh cung / ban chết). Reuse cvNpcCaught / cvNpcFled for #19 NPC so the family has one path, and extend gate e4 to #19.

Not FAIL (notes): #19 her win cvCaiWin «phụ thân bị cách chức» = S.dad − dem.dadCut (same as ✓7 cvFlee, accepted there); #18 her two-way line names no size (accepted by the author's honest limit); «một vị Tổng quản thái giám» = name reveal. Flakes reported above (taps 1/3, npc-play 1/5, next-dead QC run) — not unit-2 code.

Shots: scratch only (/home/user/wt/rv48-out, deleted with this verdict); none in git, none on the CDN.
