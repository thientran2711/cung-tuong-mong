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

## FIX r3 (E2-N16-U2-FIX)
E2-N16-U2-FIX = session_01DgYSWnG68w5aZ7T5ojL2XG, depth 7, START_CTX ~4 %. Fixer of FOREMAN E2 c6. Branch **review/e2-n16-cards-u2 0755d60e** (FF from the reviewer base 7c75e89e; merge LIVE 63dbf936 = 1ae3501e, conflicts index.html / sw.js rebuilt, KIT_REQUESTS.md both sides kept; code 85d7de1d; tests 0755d60e).

PRIORITY #1 CHECK: OD 30/11 ~21:15Z L2965 (build all 19, reshape-not-drop, rarity tuned after she plays) | main LIVE 63dbf936 (reused: jcardv cvEvA / cvEvW / cvNpcCaught / cvNpcFled / cvSee / cvSeeN, j9 affAdd / affPreview / hostility, j51 kvOrder + emperorDies pick, jroute rtNgSet / rtNgDue / rtNgKid / rtCaughtEsc, j8 nightCh, jemoact EA_H.staffOf) | review/*: review/e2-n16-cards-u2-rv-e2 7c75e89e (base), review/e2-n16-cards-rv3-e2 989495fb (unit 1, inside the base) | claims: RV-E2-48 FAIL → this fixer.
KIT CHECK: reuses the deck card (cvCards), kaRows Cần / Tốn / Thành / Kèm / Bại, odds word, kit marks (WORDING-GAIN «+ ++»), result card. No new part, no CSS. `REPORT_ONLY=1 node dev/test/kit-std-scan.js` (Fold + iPad) = **FAIL 16 (2 rules)** = LIVE 16 (RV-E2-48 measured) → nothing added.

### Old → new per item (old = 1ae3501e build = 7c75e89e code + LIVE; new = 0755d60e)
| # | fault (RV-E2-48) | fix | proof old → new |
|---|---|---|---|
| 1 | #14 kim bạc line prints BAL +3, real +2/+2/+0 | catch = `cv2KimCatch` → `cvEvA` (deedCap, witnesses), line = `cvEvW` («+n» or «không có thêm chứng cứ mới»). Law 11: gate **card-acts-shown (e5)** now covers the ACT-wrapper path: poison / slowpoison / pgift × NPC→her bowl / her→NPC bowl × with room / at the cap; the kim step is measured on the world (wrapped) and never more than the whole act moved | (e5) old **18 FAIL** (e.g. pgift at cap: line +3, real +0) → new **12/12 PASS** (poison at cap +0, slowpoison +2, pgift +0 — line = real) |
| 2 | #14 NPC door dead: cv2Maid(npc) null | `staffOf` is inside jemoact's closure — the bare call threw, the catch hid it. Now `EA_H.staffOf` (its public face). Law 11 scan: every function name called in jcardv.js + jcardv2.js checked for `typeof … === "function"` in the page → **only staffOf** was missing | u2 test item 2: old door «null» FAIL → new: door «cung nữ <name>», NPC gets it via cvDoors, plays it (guard on), her poison odds on the holder 49 → 23 — PASS; rates NPC gets **0 → 8** |
| 3 | #18 nightCh = 0: promise, bạc −30, nothing lands | Cần «tuần này thẻ bài có thể được lật» (`cv2Night` > 0, her and NPC — cvNpc reads the same need); a face with n = 0 reads «tuần này thẻ không thể được lật: lá này chưa đổi được gì» (no promise) | u2 item 3: old not locked, bạc 999 → 969 FAIL → new locked, bạc kept, card kept; when open the flip chance really rises (15 → 40). Real taps Fold / iPad: locked with its Cần; open tap 8 → 33 / 5 → 30, bạc −30 = Tốn |
| 4 | #18 rarity NPC 64 gets / 40 plays | door = KSP officer named + bạc ≥ gate.bacThe + **Sủng < gate.theSung 30** + rank ≥ gate.rank (both sides; her KSP nợ-ân debtor still opens it); `BAL.cva.src.doi_the` 2 → **1** | rates 10×36 NPC gets / plays: **42 / 30 (this base) → 10 / 4**; RV-E2-48 measured 64 / 40 |
| 5 | #13 door asymmetric, NPC src 25 any month | ONE door `cv2NgDoor`: a real blood test set and not held — her: her own child tested; an NPC: she is the accuser of that test. The NPC accuser plays it when the test is held (`rtNgDue` hook): the oil is sure, card spent; her own swap (P.swap) still empties the bowl | u2 item 5: old NPC door open with no test FAIL, accuser does not play FAIL → new no test → shut both; test set → open for her + the accuser only; accuser plays at the test (oil true, card spent). Rates NPC gets **35 → 0** (no blood test in these 10 lives: the door is the event) |
| 6 | #17 Thành = knowledge only, face ≠ result | the name is REAL = the son who would be crowned now (j51 emperorDies pick: named heir, else first đích, else first in kvOrder); Cần «trong cung đã có hoàng tử để mật chỉ ghi tên» (door shut too); Thành = Tâm cơ (mc.win) + the son's mother's **thiện cảm toward the holder** (affAdd one way, BAL.cva.mc.rel 12) or, own son, **Tâm** (mc.tam 8). Face = affPreview / cvSee of the same steps | card-acts-shown: mat_chi rival-son and own-son runs: face = line = real (e.g. rel +10 / +11, Tâm +8). u2 item 6: line names the son, thiện cảm 24 → 32. Real taps: face Thành «biết tên hoàng tử…, Tâm cơ +, mẹ hoàng tử ấy thiện cảm ++», line names the prince + numbers. Old: no son → still promised «biết tên» (u2 item 6 old ReferenceError / FAIL) |
| 7 | #19 Bại omits mercy; NPC caught line names no outcome | Bại = ✓7 nặng words «ban chết, hay được tha chết mà giáng vị, cấm túc hoặc đày lãnh cung; nhà bị liên lụy»; NPC flees / is caught through `cvNpcFled` / `cvNpcCaught` (new optional `how` words, ✓7 unchanged) → the line names the outcome; gate **e4b** for #19 | old e4b FAIL («… bị bắt ở cổng Thần Vũ.») → new 40/40 PASS; card-acts-face Bại PASS |

Kim bạc rarity (so item 2 does not make a new common card, law 11 with item 4): door also needs a real foe — someone (her too, for an NPC) bears the holder hostility ≥ `BAL.cva.gate.kimHate` 30. Rates NPC gets by threshold: none 28 · 25 → 7 · **30 → 8** · 40 / 50 → 0 (dead again). New BAL keys (jbalcv2.js): gate.theSung 30, gate.kimHate 30, mc.rel 12, mc.tam 8; jbalcv.js src.doi_the 1 (in place). No typed number in jcardv2.js (static scan PASS).

### Rates (card-acts-rates.js 10 × 36; unit-2 rows: her gets | her plays (win) | NPC gets | NPC on her | NPC on others)
| card | old base 1ae3501e (289 months, 3 deaths) | new (360 months, 0 deaths) |
|---|---|---|
| doi_bat | 0 · 0 · **35** · 0 · 0 | 0 · 0 · **0** · 0 · 0 |
| kim_bac | 5 · 4 (4) · **0** · 0 · 0 | 4 · 4 (4) · **8** · 0 · 5 |
| le_chua | 4 · 4 (4) · 1 · 0 · 1 | 7 · 6 (6) · 1 · 0 · 0 |
| keu_oan | 0 · 0 · 0 · 0 · 0 | 0 · 0 · 2 · 0 · 0 |
| mat_chi | 1 · 1 (1) · 6 · 0 · 4 | 3 · 2 (1) · 1 · 0 · 1 |
| doi_the | 2 · 2 (1) · **42** · 0 · **30** | 0 · 0 · **10** · 0 · 4 |
| cai_trang | 0 · 0 · 1 · 0 · 0 | 0 · 0 · 2 · 0 · 1 |
(for scale: tin_nha, a birth card, NPC 29 gets both runs.) Every unit-2 card now ≤ 10 NPC gets.

### Tests (new build 0755d60e; dev/index.html)
| test | result |
|---|---|
| card-acts-shown.test.js | new **495/495 PASS** ×3 (493–505 cases by life) · old 463/482 (19 FAIL: e4b + e5) |
| card-acts-u2.test.js (items 2–7 added) | new 0 FAIL · old 10 FAIL |
| card-acts.test.js | 470/470 ×6 (tests only: #18 Sủng under gate for the door check, a flippable NPC; #17 a son; kim foe set for its door check and put back — first try left ghen 100 on every rival and pinned her mood at −100 → a tin_nha flake 2/3, fixed, 6/6 PASS) · old 5/5 |
| card-acts-face.js (all 19) | 0 FAIL |
| card-deck.test.js ×3 | ALL OK ×3 |
| card-npc-play.js ×3 | exit 0 ×3, 0 page errors |
| card-acts-taps.js / card-acts-u2-taps.js REAL TAPS | 0 FAIL / 0 FAIL |
| NEW card-acts-u2r4-taps.js REAL TAPS Fold 755x1000 + iPad 1180x820 (#17 face + tap, #18 open tap + locked, #19 Bại) | 0 FAIL ×3 · old build: crashes (no cv2Mc) = FAIL |
| kit-std-scan | FAIL 16 (2 rules) = LIVE |
| quickcheck.js --runs 5 ALONE (0755d60e vs LIVE 63dbf936) | **PASS**: open 2185 ms 0 errors · old save (LIVE sổ 3) loads + plays a buổi · perf medians new/live render 198/227, tab 380/361, buổi 1533/1712, tasks>200 ms 22/23 |
| quickcheck.sh core gates (same run, stopped at my 30-min background limit inside 96-noise-hygiene) | all hooks reached ran; only red = **92b look-family FAIL 1** = known LIVE flake (brief list); 90-button-crawl 583 s (known LIVE slowness); 95 next-dead, 94 softlock, 96 kit-std-scan done without FAIL |

Shots (scratch only, /home/user/wt/u2fix-shots, looked at; none in git / CDN): Fold + iPad Hành sự with #17 (Thành «biết tên hoàng tử trong mật chỉ · Tâm cơ + · mẹ hoàng tử ấy thiện cảm ++», Bại «giáng hay cấm túc 2 tháng · lòng buồn tủi»), #19 (Bại 4 lines incl. giáng vị / cấm túc / lãnh cung / liên lụy), #18 open (khả năng thấp → khả năng vừa) and locked (✗ Cần: tuần này thẻ bài có thể được lật); result card after the #17 tap «Tâm cơ +1 · Hậu cung: thiện cảm +9 (1 người)». Kit rows, odds words, no %, no overflow (0 px both).

Honest limits: (a) #13 rates show 0 for both sides because no blood test happened in these 10 lives — the door is the test itself (proved in u2 item 5); (b) #18 her gets 0 in 10 lives (her Sủng rarely under 30 while a KSP officer is named; a KSP nợ-ân debtor still opens it); (c) kim bạc gate 30 chosen from the threshold table — sếp tunes after play (OD L2965).

## RV-E2-53 (r3 review)
RV-E2-53 = session_01DgYSWoU9T6a2hSgbCQrUq6, depth 7, START_CTX ~6 % (get_session read 0; own estimate). Reviewer of FOREMAN E2 c6. Not the author.

PRIORITY #1 CHECK: OD 30/11 ~21:15Z L2965 (build all 19, reshape-not-drop, rarity tuned after she plays) + sếp's list n16-rare-cards.md §B rows 13–19 | main LIVE 4bc3de03 (moved since 0a9925ca; reused sites read: jroute rtNgSet / rtNgDue / rtNgNpcRes / rtNgNpcAuto / PEND.rtNgNpc, jkh khWorld / khNgNpc, jcard cdSeason / cvGive, jcardv cvMonth / cvDoors / cvNpc / cvCards / cvEvA, j8 nightCh / wk, j3 endTurn / monthTick) | review/*: review/e2-n16-cards-u2 0755d60e (under review), unit 1 review/e2-n16-cards-rv3-e2 989495fb (inside the base) | claims: RV-E2-48 FAIL → E2-N16-U2-FIX → this reviewer.

KIT CHECK: reuses the deck card (cvCards), kaRows Cần / Tốn / Thành / Kèm / Bại, kit odds bar + word, kit marks «+ ++», result card. No new part, no CSS in the diff. Checklist dev/kit/KIT_CHECKLIST.md. `REPORT_ONLY=1 node dev/test/kit-std-scan.js` (Fold + iPad): see Tests.

### Base
review/e2-n16-cards-u2-rv2-e2 = 0755d60e + merge LIVE 4bc3de03 = **f439830a** (conflicts: assemble.py — LIVE jev3.js and the 6 card modules both kept, jev3 after jktop; index.html / sw.js rebuilt). Pushed. No reviewer code fix (the open items are design items). rt-serve-build.sh line 23 patched LOCALLY only (--deepen=300 → --depth=30), not committed.

### Tests (mine, on f439830a)
| test | result |
|---|---|
| card-acts-shown.test.js | 501/501 PASS, 0 page errors |
| card-acts-u2.test.js | 0 FAIL |
| card-acts.test.js | 470/470 PASS (old save loads) |
| card-acts-face.js (all 19) | 0 FAIL |
| card-deck.test.js | ALL OK |
| card-npc-play.js | exit 0 (36 months, 0 page errors) |
| REAL TAPS card-acts-u2r4-taps / card-acts-u2-taps / card-acts-taps, Fold 755x1000 + iPad 1180x820 | 0 FAIL / 0 FAIL / 0 FAIL |
| my shots (scratch /home/user/wt/rv53-out/shots, deleted with this verdict; none in git / CDN), looked at: Fold #17 + #19 faces, iPad #18 open face, iPad #18 locked, Fold result card after #17 | kit rows, odds words, no %, no overflow; #18 locked shows its Cần and «tuần này thẻ không thể được lật: lá này chưa đổi được gì» (no promise); #19 Bại 4 lines (ban chết / giáng vị / cấm túc / lãnh cung / liên lụy) |
| rates card-acts-rates.js 10 × 36 (360 months, 0 deaths, 0 page errors) | unit-2 rows (her gets · plays (win) · NPC gets · NPC on her · on others): doi_bat 0·0·0·0·0 · kim_bac 1·1(1)·5·0·5 · le_chua 4·3(3)·0·0·0 · keu_oan 0·0·1·0·0 · mat_chi 0·0·1·0·1 · doi_the 0·0·8·0·2 · cai_trang 0·0·7·0·6 (scale: tin_nha NPC 37) |
| my in-play probes (scratch p13.js / p2.js / p3.js / p4.js) | below per item |
| quickcheck perf | not run: verdict is FAIL on design items (fixer's ALONE run 0755d60e vs LIVE 63dbf936 PASS stands for the code measured) |

### Items 1–7 checked IN PLAY
| # | result | evidence |
|---|---|---|
| 1 #14 kim bạc shown = applied | **PASS** | real NPC holder (door by her cung nữ, cvNpc play → cvKim set, card spent); her poison / slowpoison / pgift on the holder with the catch forced: line «+2» where evidence rose by the act + 2; at the cap the line reads «không có thêm chứng cứ mới» (pgift 10 → 10). Gate e5 in card-acts-shown 501/501 |
| 2 #14 NPC door real, both ways | **PASS** | cv2Maid(npc) names the real maid for 5/6 NPCs; door needs a real foe (hostility ≥ BAL gate.kimHate) — rates NPC gets 5 / plays 5 |
| 3 #18 no empty promise at nightCh = 0 | **PASS** | locked by «Cần: tuần này thẻ bài có thể được lật», face says nothing changes; real taps: bạc + card kept; open week: flip chance 13 → 38 (+BAL the.add 25), word «thấp → cao» = applied |
| 4 #18 rarity, BAL only | **PASS** | NPC 8 gets / 2 plays (was 64 / 40); gate.theSung, gate.rank, src.doi_the 1 all BAL |
| 5 #13 đổi bát same door both sides, NPC really gets + plays | **FAIL** | see item 1 of the verdict |
| 6 #17 face = result; gain rising by tier | face = result **PASS**; gain by tier **FAIL** | see item 2 of the verdict |
| 7 #19 Bại names mercy; NPC caught line names the outcome | **PASS** | face Bại 4 lines (Fold shot); cvNpc forced fail: «Uông Yên La cải trang trốn theo đoàn quân không thành, bị bắt ở cổng Thần Vũ: bị giáng xuống Quý nhân rồi bị đày vào lãnh cung.»; e4b PASS |

### Laws
| law | result |
|---|---|
| 1 two-way | FAIL (#13, verdict item 1) |
| 2 one flat set ≤ 3, one tap | PASS (each unit-2 card one tier, one tap = whole result); tier-vs-gain FAIL for #17 (item 2) |
| 3 Tốn/Được/Mất + odds before, exact after | PASS for #14 #18 #19; #13 card can never be tapped (item 1) |
| 4 BAL only | PASS (u2 static scan: jcardv2.js no typed number; new keys in jbalcv2.js) |
| 6 real people / objects | PASS (maid, KSP / Tổng quản officers, named prince in Sổ ghi) |
| 7 wording | PASS (no %, odds words) |
| 9 kit only | PASS (kit rows, no CSS); kit-std-scan Fold + iPad **FAIL 16 (2 rules) = LIVE 16** (court-tab ladder words + one ellipsis, not card code) → nothing added |
| 11 family | PASS for items 1, 2, 7 (fixer's staffOf scan + e5 / e4b gates); FAIL for #13 (the in-play chain is not tested, the token is hand-placed) |
| face sandbox no side effects | PASS for numbers: a second cvCards render changes nothing; NOTE: the FIRST render of #17 runs kvOrder() (cv2Mc), which lazily rolls the kids' talents (S.kids[i].tc / tv / tw…) and NPC kids' bt — the same lazy init j51 / Hoàng tự would do; no stat / relation / item moves. Same kind of note on unit-1 faces (S.maidSeq, cvImpPk) — not unit 2. Not FAIL. |

### VERDICT: FAIL f439830a — numbered list for the fixer
1. **#13 Đổi bát nước nghiệm máu — law 1 / law 3: the card is dead in play for her AND for NPCs.** The door is one rule now (good), but it never meets a draw + a tap:
   (a) every rtNgSet sets `at = wk()+1` and rtNgDue holds the test at the next deal(); the door draw is cvDoors inside cvMonth (month boundary only) and cvGive puts the card in **kho**, which reaches the hand only at a season draw (cdSeason). Probe in the real order (monthTick → deal; BAL src.doi_bat forced to 100 to test the door only): **A** NPC accuser, test set in-week in tuần 2 (rtReport / rtCaughtBy): door open at cvMonth → card in **kho**, test held at the next deal, **oil false** (the NPC never played it); **A2** same in a season-start month: NPC card still in kho; HER card reached the hand **locked «Cần: con đang sắp bị nghiệm máu»** with «Trích huyết nghiệm thân» already in Q; **B / D** test set inside monthTick (khWorld «lệch sổ», rtMonth frame — the common setters): no cvMonth inside the window → no door at all; **C / C2** her child, in-week tuần 2: card in kho, test held at the next deal. u2 item 5 passes only because it puts the token straight into the hand (cdTok at "hand") and calls the hook — a path play never reaches.
   (b) **NPC child's blood test**: every NPC-child test (her «Tâu xin nghiệm thân» PEND.rtNgNpc, khNgNpc, rtNgNpcAuto) is instant through rtNgNpcRes, and cv2NgDoor reads only S.rt.ng → an NPC mother can never get or play «Đổi bát» to save her child from an accuser's oil (her «Sai người nhỏ dầu vào bát» or a framer's) — the mirror of her own use; law 1 dead on that side.
   Fix direction: make the door the event itself — at rtNgSet roll the door (BAL src) for her (own child) and for the accuser and put the card straight into the HAND (she can tap it in the buổi left before the test; the accuser plays it at rtNgDue); at rtNgNpcRes the NPC mother may hold / get it the same way and swap the bowl (oil void; her alum path untouched). Test the whole chain through monthTick + deal + her real tap, not a hand-placed token; give rates with a forced-test scenario.
2. **#17 Dò mật chỉ lập trữ — law 2 «cost and result rise together by tier»**: face = result now (PASS), but the NẶNG gain is smaller than the vừa cards beside it: in play «Tâm cơ +1, một vị Quý phi thiện cảm +9» (BAL mc.win tamco 3 paced to +1, mc.rel 12 → +9/+10) for 3 khắc, Hiểm odds (28) and Bại «giáng hay cấm túc 2 tháng»; #15 lễ chùa VỪA pays Thái hậu thiện cảm +5, Đức +4, Danh +2, Tâm +6. Either raise the nặng gain clearly above the vừa cards (BAL keys) or move it to vừa with a vừa Bại / cost (RV-E2-48's own alternative); sếp tunes after play (OD L2965).

Not FAIL (notes): locked card rows print «Cần:» twice (title line + ✗ chip) — kit cvCards / LIVE pattern, unit-1 too; result card files the mother's thiện cảm under «Kèm · Hậu cung» while the face had it under Thành (kit result card); first-render lazy init (above).
Shots: scratch only, deleted with this verdict.

## FIX r4 (E2-N16-U2-FIX-2)
E2-N16-U2-FIX-2 = session_01DgYSWky9tFBNKjX69zZ5FQ, depth 7, START_CTX ~3 % (get_session read 0; own estimate). Fixer of FOREMAN E2 c6. Branch **review/e2-n16-cards-u2 10730435** (reset to the RV-E2-53 base f439830a = 0755d60e + LIVE 4bc3de03; LIVE has not moved since, no merge needed). rt-serve-build.sh line 23 patched LOCALLY only (--deepen=300 → --depth=30), not committed; .git 824 MB.

PRIORITY #1 CHECK: OD 30/11 ~21:15Z L2965 (build all 19, reshape-not-drop, rarity tuned after she plays) + sếp's list n16-rare-cards.md §B rows 13 («chỉ khi con nàng bị nghi … giống lá Thủ hay Hộ mệnh hơn là một việc») and 17 («Xem trộm mật chỉ lập Thái tử … chạm đường ngôi báu») | main LIVE 4bc3de03 (reused: jroute rtNgSet / rtNgDue / rtNgNpcRes / rtNgNpcAuto / PEND.rtNg / PEND.rtNgNpc / rtNgCards / rtNgEst / rtRefresh, jkh khNgNpc, jcard cdTok / cdDraw / cdSeason, jcardv cvGive / cvNpc / cvSettle / cvCards / cvDoors, j9 affAdd) | review/*: review/e2-n16-cards-u2-rv2-e2 f439830a (base) | claims: RV-E2-53 FAIL → this fixer.
KIT CHECK: reuses the deck card (cvCards → kit card rows Cần / Tốn / Thành / Kèm / Bại, odds bar + word, kit marks «+ ++ +++»), the LIVE ceremony modal (rtOpt rows), the kit mini-game frame (rtNgScene), the result log. No new part, no CSS. kit-std-scan Fold + iPad: **FAIL 16 (2 rules) = LIVE 16** (court-tab ladder words X06 ×12 + one ellipsis X08 ×4, not card code) → nothing added.

### Old → new per item (old = f439830a build, new = 10730435)
| # | fault (RV-E2-53) | fix | proof old → new |
|---|---|---|---|
| 1a | #13 her side dead: door only at cvMonth, card into the Kho, hand only at a season draw → it reached her LOCKED after the test | **the door is the event**: `rtNgSet` (every setter: rtReport, rtCaughtBy, the rtMonth frame, khWorld «lệch sổ») rolls her door once (`cv2NgGet`, BAL.cva.src.doi_bat × debt) and `cvGive(…, hand)` puts the card **straight into her hand**; set inside a buổi it joins the Hành sự cards at once (rtRefresh + cvCards); set inside monthTick, the deal that follows carries it; the season draw (`cdDraw`) keeps it in hand while its test is pending; the monthly door (cvDoors) never opens it (`CV2_EV`). Test held at the next deal (LIVE at = wk()+1): she has the rest of that week | new test **card-acts-u2r5-ng.js** A1 / A2 / UI: old **FAIL** (f439830a: A1 accuser «oil false», her card «null» (never in hand), face empty; A2 card «null»; N1 the oil wins (child taken) even with the door forced; N2 no swap; UI: no «Đổi bát nước» on Hành sự Fold / iPad, LIVE twin shown; ceremony est 65 — **21 FAIL / 18 PASS**, the passes being the plain chain steps that exist in LIVE) → new **PASS ×3**: A1 in-buổi set → card in HER HAND + on Hành sự OPEN at once, still open in the last buổi, test held at the next deal (endTurn → deal), card locked after; A2 set INSIDE monthTick in a season month → the season draw keeps it in hand, the next deal carries it OPEN, held a week later. REAL taps Fold 755x1000 + iPad 1180x820: card on Hành sự OPEN (Thành «con thoát nạn …», Bại «Lời ra tiếng vào +++»), real tap → bowl swapped, card spent; weeks run (endTurn → monthTick / deal) → «Trích huyết nghiệm thân» → real tap «Bằng lòng nghiệm máu» → the accuser's oil is void → «Hai giọt máu hòa làm một» (bowl scene looked at) |
| 1b | #13 NPC accuser never plays it (card in the Kho) | at the same `rtNgSet` event the NPC accuser rolls the SAME door and plays at once through the ONE engine (`cvNpc` → need, the card's odds, `cvSettle` → T[7] oiled bowl `N.oil` / T[8] caught → `N.saw`: her «Tố ngược … gian lận» opens — the mirror of her caught man's Lời ra tiếng vào). The old hand-placed hooks (set-time oil, rtNgDue play) are gone | A1: accuser gets it IN HAND and plays it at the event (oil true, card spent); card-acts.test.js «an NPC accuser holding it plays it at the event» PASS |
| 1c | #13 NPC-child tests instant (rtNgNpcRes) → an NPC mother never gets it (law 1 dead) | `rtNgNpcRes` (the one copy for jkh khNgNpc + rtNgNpcAuto) opens the door for the NPC accuser (oiled bowl) and then the **NPC mother** (clean bowl: the oil is void; her alum path untouched), both through cvNpc; her own «Tâu xin nghiệm thân» (PEND.rtNgNpc) runs the mother's door + play on both roads; on «Sai người nhỏ dầu vào bát» a won swap = the truth decides (line names the swap); the oil road's face Kèm now says «mẹ đứa trẻ cũng có thể sai người đổi bát» (law 3 before) | N1 (khNgNpc inside a real monthTick, oil forced): mother gets + plays → innocent child lives, accuser bears vu cáo; control without the card → oil wins, child taken. N2 (her oil road): mother's card → blood mixes, she bears vu cáo, line names the swap; control → oil wins. card-npc-play.js ×3: forced NPC-child test — mother gets 1 · plays · child lives · test held |
| 1d | (found while proving 1a, law 2) her card + the LIVE prep card «Sai người đổi bát nước» = two look-alike buttons with the same result (a clean bowl) | while her card is in hand for this test, the LIVE prep card steps aside (`rtNgCards` filter `ng_swap`); it returns if the card is spent without the swap | A1 + UI Fold / iPad: one bowl-swap button on Hành sự (before this the Fold shot showed both) |
| 1e | (found, law 3) after the card's swap the ceremony face «Bằng lòng nghiệm máu» still multiplied the sleight odds («Khó lường») though no sleight is left (mg 1) | `rtNgEst`: a bowl already swapped (mg 1) counts as done | UI Fold / iPad: est 95 = top band (was Khó lường in the shot) |
| 2 | #17 nặng gain below the vừa cards (Tâm cơ +1, thiện cảm +9) | keep NẶNG (sếp's row 17: it touches the throne road — a capital-crime act, Hiểm odds, Bại giáng / cấm túc) and raise the result in BAL: `mc.win.tamco` 3 → 20 (paced to +4/+5), `mc.rel` 12 → 30 (paced +12), `mc.tam` 8 → 20 (own son), new `mc.tamR` 8 (another's son: Tâm too). Face = the same cvSee / affPreview steps (unchanged path) | table below; u2r4 real taps Fold + iPad: face Thành «biết tên hoàng tử · Tâm cơ +++ · Tâm +++ · mẹ hoàng tử ấy thiện cảm ++», line «Tâm cơ +4, Tâm +8, một vị Thường tại thiện cảm +12»; card-acts-shown face = line = real |

#### #17 gain by tier (in play, probe: Tâm cơ 45, rank 5, won roll; 6 lives each)
| card · tier | Tốn | odds | Được (real, after pacing) | sum |
|---|---|---|---|---|
| Theo Thái hậu đi lễ chùa · VỪA | 2 khắc, Sức −8 | sure | Thái hậu +6, Đức +4, Danh +2, Tâm +6 | 18 |
| Mẹ vào cung thăm (tin nhà) · VỪA | 2 khắc | sure | Tâm +7/+8, Sức +6 | 14 |
| Về phủ tỉnh thân (tin nhà) · NẶNG | 3 khắc, Sức −8 | sure | Danh +5/+6, Tâm +6, (thế lực nhà +5), Sủng −4 | 12–17 |
| **Dò mật chỉ · NẶNG — old** | 3 khắc | Hiểm | another's son: Tâm cơ +1, mother thiện cảm +8/+10 · own son: Tâm cơ +1, Tâm +8 | 9–11 |
| **Dò mật chỉ · NẶNG — new** | 3 khắc | Hiểm | another's son: **Tâm cơ +4, Tâm +8, mother thiện cảm +12** · own son: **Tâm cơ +5, Tâm +20** | **24–25** |
Bại unchanged (nặng: giáng hay cấm túc 2 tháng). Every number BAL (jbalcv.js mc.win, jbalcv2.js mc.rel / tam / tamR); sếp tunes after play (OD L2965).

#### #13 rates at the default door (BAL.cva.src.doi_bat 25, forced tests, card-acts-u2r5-ng.js RATES, 120 + 120 tests)
| run | her: gets · plays and wins | NPC accuser of her child: gets · oiled bowl (win) | NPC accuser of an NPC child: gets · oils | NPC mother: gets · swaps (win) |
|---|---|---|---|---|
| 1 | 31 · 22 | 25 · 9 | 32 · 22 | 36 · 25 |
| 2 | 32 · 19 | 26 · 16 | 24 · 14 | 32 · 18 |
| 3 | 31 · 19 | 29 · 12 | 22 · 10 | 34 · 19 |
| old f439830a | 0 · 0 | (hand-placed only) | — | 0 · 0 |
One door rule, one chance (25 per party per test), both sides alike (law 1).
(10 × 36 natural lives show 0 blood tests on either side — the card only exists inside a test, as sếp's row 13 says.)

### Law 11 (family): event-bound doors
The fault was a door rolled at the month while the need is a ONE-WEEK event. Scan of all 19 card doors vs their Cần: only #13 has a need that lasts ≤ 1 week (a blood test set → held at the next deal). The other state-bound cards (✓ Thái hậu nhắc khéo / #16 kêu oan: while punished, months; #19 cải trang: lối riêng open; ✓ ân điển: door in a fest month, no fest need; ✓ nghe lén: target = a pending impeachment, need checked at the tap) keep a card that stays playable for later; none dies. No other change.

### Tests (new build 10730435; dev/index.html)
| test | result |
|---|---|
| NEW card-acts-u2r5-ng.js (A1 / A2 / N1 / N2 / rates + REAL taps Fold + iPad) | **41/41 PASS ×3**, 0 page errors (old build: 21 FAIL) |
| card-acts-u2.test.js (item 5 rewritten: monthly door shut, event door → accuser plays, her card in hand + on cards, non-party nothing) | 0 FAIL / 43 PASS |
| card-acts-shown.test.js ×3 | 515/515 PASS, 0 page errors (final build; earlier ×3 on the pre-final build 513/517/519 PASS) |
| card-acts.test.js | 463/463 PASS (old save loads) |
| card-acts-face.js (all 19) | 0 FAIL / 69 PASS |
| card-deck.test.js ×3 | ALL OK ×3 |
| card-npc-play.js ×3 (+ forced NPC-child #13 test) | exit 0 ×3 of 4 runs, 0 page errors, forced NPC-child #13 test each time: the mother gets 1 · plays · innocent child lives · test held. Run 3: her life ended at month 7 (sốt rét, a natural death) → the 36-month run was cut short and the #13 block skipped (exit 1 on «0 NPC CÔNG plays on her», no page error); run 4 re-run: months 36, exit 0, #13 PASS |
| REAL TAPS card-acts-u2r4-taps / card-acts-u2-taps / card-acts-taps (Fold + iPad) | 0 FAIL / 0 FAIL / 0 FAIL (26 / 18 / 26 PASS) |
| kit-std-scan Fold + iPad | **FAIL 16 (2 rules) = LIVE 16** (court-tab ladder words X06 ×12 + one ellipsis X08 ×4, not card code) → nothing added |
| quickcheck.js --runs 5 (new vs LIVE 4bc3de03) | **PASS** 610 s · open 2125 ms 0 errors · old save (LIVE sổ 3) loads + plays a buổi · perf medians new/live: render 239/214, tab 333/345, buổi 1603/1343, tasks>200 ms 22/19 (all inside perfgate) |

Shots (scratch only /home/user/wt/u2fix2-scratch, looked at; none in git / CDN): Fold + iPad Hành sự with «Đổi bát nước» open (Cần ✓ 2 khắc · Sức, Thành, Kèm, Bại; the LIVE twin gone), the ceremony modal («Bằng lòng nghiệm máu» / «Nhận tội»), the bowl scene «Hai giọt máu hòa làm một — Hoàng tử Thử Ngọc là cốt nhục hoàng gia», #17 face (Thành 4 lines) and result line. Kit rows, odds words, no %, no overflow (0 px both).

Honest limits: (a) the NPC accuser now plays with the card's odds (as hers, law 1) instead of «the oil is sure»; (b) her as the ACCUSER of an NPC child keeps her LIVE road «Sai người nhỏ dầu vào bát» (the same act) — the card door on her side is her own child's test; (c) the event card sits in hand beside the season draw (hand + 1 while the test is pending); (d) rates are sếp's to tune after play.
<<<<<<< HEAD

## RV-E2-54 (r4 review)
RV-E2-54 = session_01DgYSWmun1SxeA8YWEXv2Rp, depth 8, START_CTX ~4 % (get_session read 0; own estimate). Reviewer of FOREMAN E2 c7 session_01DgYSWmxyVPAfQgvbUmkinC. Not the author.

PRIORITY #1 CHECK: OD 30/11 ~21:15Z L2965 (build all 19, reshape-not-drop, rarity tuned after she plays) + sếp's list n16-rare-cards.md §B rows 13 / 17 | main LIVE 9cc0b52a (moved since 4bc3de03: lb1-15 K-HINT-ROAD, jk2b + KIT.md only; reused sites read: jroute rtNgSet / rtNgDue / rtNgCards / rtNgEst / rtNgRun / rtNgNpcRes / rtNgNpcAuto / rtNpcMonth / PEND.rtNg / PEND.rtNgNpc, jkh khWorld / khNgNpc, jcardv cvGive / cvNpc / cvCards, j1 roll) | review/*: review/e2-n16-cards-u2 10730435 (under review), rv base review/e2-n16-cards-u2-rv2-e2 f439830a, unit 1 review/e2-n16-cards-rv3-e2 989495fb (PASS, not live) | claims: E2-N16-U2-FIX-2 (done, archived) → this reviewer.

KIT CHECK: reuses the deck card (cvCards → kaRows Cần / Tốn / Thành / Kèm / Bại, kit odds bar + word, kit marks «+ ++ +++»), the LIVE ceremony modal (rtOpt rows, big face + ✓), the kit mini-game frame (rtNgScene), result log. No new part, no CSS in the diff. Checklist dev/kit/KIT_CHECKLIST.md. `REPORT_ONLY=1 node dev/test/kit-std-scan.js` Fold + iPad: branch **FAIL 16 (2 rules)** = LIVE 9cc0b52a **FAIL 16 (2 rules)** (court-tab ladder words X06 + one ellipsis X08, not card code) → nothing added.

### Base
review/e2-n16-cards-u2-rv3-e2 = 10730435 + merge LIVE 9cc0b52a (conflicts index.html / sw.js only → rebuilt) = 825282d9, + reviewer fix fb56c8d8 (#13 alum sleight, below) + test fix 28605f35 (u2r5-ng A2 flake) + merge LIVE **59bfd421** (LIVE moved during the review: LE-2 bundle 5b + LD-1 bundle-6; conflict assemble.py → LIVE's jnotefix kept + the 6 card modules after jev3; index.html / sw.js rebuilt) = **e699bf6b**, descendant of origin/main 59bfd421. rt-serve-build.sh deepen → depth=30 patched LOCALLY only, not committed.

### Reviewer fix (law 3, the #13 family) — found in play
The card's won tap set `N.mg=1` («sleight done»), and `rtNgRun` / `rtNgEst` read ONE sleight flag for the swap AND her alum. So «Đổi bát» card + her LIVE prep «Lén bỏ phèn vào bát» = the alum's trò nhỏ is never asked, and the alum face Kèm «hôm nghiệm phải ra tay lúc không ai nhìn (trò nhỏ)» is false — a free bypass on the core road (her lover's child passes the test). Fix: the card marks `N.cvSw=1` (the giver's man swapped — no SWAP sleight); `rtNgRun` / caught check / `rtNgEst` ask the sleight for `P.alum || (P.swap && !N.cvSw)`. Old saves: a pending test with mg 1 still reads as done. New gate **dev/test/card-acts-u2r6-alum.js** (lover's child, mini-game failed):
| case | before (825282d9) | after (fb56c8d8) |
|---|---|---|
| alum alone | trò nhỏ asked 1× · est 47 · caught, child taken | same |
| card + alum | trò nhỏ asked **0×** · est **95** · child **passes** | trò nhỏ asked **1×** · est **47** · caught |
| card alone (lover's child) | no sleight · est 5 · blood does not mix | same |
| card alone (innocent child, u2r5 UI) | est 95 «Rất vững» = real (blood mixes) | same |
Tests updated: card-acts-u2.test.js #13 win reads `cvSw 1, mg null`; u2r5-ng UI reads the same.

### Checks IN PLAY
| # | result | evidence |
|---|---|---|
| 1a #13 door = the blood-test event, card straight to HER hand | **PASS** | u2r5-ng A1 / A2 / UI **41/41 ×4** after the A2 test fix (one run before it: A2 «card null» = the forced door `src 100` is capped by BAL.odds.hi 85 → 15 % of runs drew no card; A2 now forces the roll as A1 does). Real taps Fold 755x1000 + iPad 1180x820: card on Hành sự OPEN, tap → bowl swapped, card spent, weeks run (endTurn → monthTick / deal) → «Trích huyết nghiệm thân» «Rất vững» → «Hai giọt máu hòa làm một» (shots looked at) |
| 1b NPC accuser gets + plays (cvNpc) | **PASS** | A1 (oil true, card spent); card-acts.test «an NPC accuser holding it plays it at the event» |
| 1c **NPC MOTHER** path, in play | **PASS** | MY real-tap run (scratch mom.js, Fold + iPad, 8 tests): her «Tâu xin nghiệm thân» ceremony (PEND.rtNgNpc) → REAL tap «Sai người nhỏ dầu vào bát» + ✓ (her sleight outcome forced won; mother's door src 100 = 85 cap; the mother's play rolls for real): mother got the card **7/8**; swapped **5** → «Máu hòa … ngươi mang tội vu cáo» + «Một vị thái y (người <mẹ> nhờ) sai người đổi bát … dầu nhỏ vào bát mất tác dụng», child lives; caught **2** → «Người của một vị thái y bị bắt lúc đổi bát … bát giữ nguyên», the oil holds, child taken; 1 no door. card-npc-play.js forced #13 block (real khNgNpc inside a real monthTick) ×3: mother gets 1 · plays · child lives · test held (run 1 her life died at month 28 → block skipped, exit 1 = the known life flake; runs 2–3 exit 0). u2r5-ng N1 / N2 PASS. |
| 1d LIVE twin «Sai người đổi bát nước» (law 2) | **PASS** | hidden only while her card is in hand AND its door is open (one swap button, Fold + iPad shots); after the card's swap `P.swap` hides it for good (LIVE `mk` skips a done prep); card spent on a FAILED swap → the twin comes back (a second try, never two at once); no card (75 % at src 25) → the twin stays: no dead road, no duplicate |
| 1e rtNgEst counts a swapped bowl (law 3) | **PASS after the reviewer fix** | innocent child: est 95 = real 100 % mix; with her alum: est now counts the alum trò nhỏ (above) |
| 2 #17 nặng gain + Tốn by tier | **PASS** (note) | MY probe, 3 lives, Tâm cơ 45, won roll, face = line: **Tâm cơ +5, Tâm +8, mẹ hoàng tử thiện cảm +12 (25)**. Vừa cards in the same lives: lễ chùa Đức +3/+4 · Danh +1/+2 · Tâm +6 (10–12); ban hôn Tể tướng / Đại tướng quân +15 · Đức +3/+4 · Danh +1/+2 (19–21, + an ân tình); ngự giá Sủng +1…+9; nghe lén Tâm cơ +1 + chứng cứ +2; th_tay vừa nàng Sủng −3 + cấm túc. Tốn: 3 khắc (BAL.cva.k nhẹ 1 · vừa 2 · nặng 3, the same ladder as every other nặng: cai_trang / th_tay 3 khắc), odds Hiểm 36–40 vs vừa 50–100, Bại giáng / cấm túc. Numbers BAL only (jbalcv mc.win, jbalcv2 mc.rel / tam / tamR). NOTE for sếp's tuning (OD L2965): by plain sum «Bày đại yến» (vừa, 120 bạc, Có cơ) gives Danh +1…+4, Sủng 0…+3 and four guests +4…+8 = 26–30, ≥ #17's 25 — spread over four people, each grant below #17's +12 |
| 3 RV-E2-53 PASS items 1–4, 7 (no regression) | **PASS** | card-acts-shown **517/517** 0 errors (e5 kim bạc, e4b cải trang); card-acts-u2 **44/0**; real taps u2r4 26/0 · u2 18/0 · card-acts 26/0 (Fold + iPad; #17 / #18 / #19 faces looked at: kit rows, odds words, no %, no overflow); face 66/0; card-acts 463/463 (old save loads); deck ALL OK |
| 4 gates | see Tests | |

### Tests (mine, on the rv3 build)
| test | result |
|---|---|
| card-acts-u2r6-alum.js (new) | 5/5 PASS (before the fix: card + alum FAIL) |
| card-acts-u2r5-ng.js | 41/41 ×4 (1 earlier run A2 FAIL = test flake, fixed) |
| card-acts-u2.test.js | 44 PASS / 0 FAIL |
| card-acts-shown.test.js | 517/517 (28605f35), 505/505 (e699bf6b; count follows the life), 0 page errors |
| card-acts.test.js | 463/463 (old save loads) |
| card-acts-face.js | 0 FAIL |
| card-deck.test.js | ALL OK |
| card-npc-play.js ×4 | exit 0 ×2; exit 1 ×2 = «0 NPC CÔNG cards on her» in a natural 36-month life (1 run) and her life died at month 28 (1 run) — the known life flake; #13 forced NPC-child block PASS every run that reached it |
| REAL TAPS u2r4 / u2 / card-acts / u2r5 UI, Fold 755x1000 + iPad 1180x820 | 0 FAIL; shots in scratch (looked at: #13 face Fold Tùy duyên / iPad Có cơ, ceremony «Rất vững», bowl scene, #17 face Hiểm + Thành 4 rows, mother path ceremony + big face) |
| kit-std-scan Fold + iPad | 16 (2 rules) = LIVE 9cc0b52a 16 |
| quickcheck.sh --runs 5 (interleaved new / LIVE 9cc0b52a) | on 28605f35 vs LIVE 9cc0b52a: full quickcheck.sh core gates red on 1 = G4 92b look-family (mood panel ✕ tap) → A/B ALONE: branch PASS, LIVE 9cc0b52a FAIL 1 (same mood ✕) = not the branch; G4 noise-hygiene noise-day is ADVISORY (branch: 0 days measured = the robot's build-pin waited 6 min for a non-main build, `pinFail: timeout 6 min`; LIVE alone: noise-day over budget too). Perf leg (quickcheck.js, interleaved 5 + 5): PASS render 234/240 · tab 369/356 · buổi 1684/1440 · tasks>200 20/21, old save ok. **Re-run on the final e699bf6b vs LIVE 59bfd421: QUICKCHECK PASS · open 2129 ms · old save ok · render 211/232 · tab 373/352 · buổi 1415/1503 · tasks>200 19/22** |

### Laws
| law | result |
|---|---|
| 1 two-way | PASS (her / NPC accuser / NPC mother all get the card at the same event, one door rule `cv2NgDoor`, one engine `cvNpc`) |
| 2 one flat set, one tap; no twin | PASS (card = one vừa row, one tap; LIVE twin steps aside); #17 nặng above the vừa cards per grant (note above) |
| 3 Tốn/Được/Mất + odds before, exact after | PASS after the reviewer fix (alum sleight); faces = lines (shown 517/517) |
| 4 BAL only | PASS (src.doi_bat, mc.*; no typed number in the diff) |
| 6 real people / objects | PASS (named thái y / mother / prince in lines) |
| 7 wording | PASS (odds words, no %) |
| 9 kit only | PASS (no CSS; kit-std 16 = LIVE) |
| 11 family | PASS (event-bound door scan by the fixer; reviewer fix + gate for the sleight flag) |
| 12 devices | PASS (Fold + iPad shots looked at) |

Notes (not FAIL): (a) PRE-EXISTING LIVE, not this unit: jroute rtNpcMonth `roll(k.tf?1:.15)` — j1 `roll` takes a percent, so an innocent NPC child's auto blood test fires 0.15 % a month (a lover's child 1 %): in 4 lives × 10–13 months with a real foe ready, 0 tests. The NPC-mother door is therefore reached in play mostly through her own «Tâu xin nghiệm thân» and khWorld «lệch sổ» → for the foreman to file. (b) an NPC mother's man caught at the swap costs her nothing beyond the bowl (NPCs have no Lời ra tiếng vào) — same as LIVE's NPC side. (c) wording nit: «… Thử nhi Mẹ (Một vị Quý phi sai)» capital «Một» mid-sentence (cvNm name reveal). (d) her card for a test that is cancelled stays in hand, locked, back to the Kho at the season draw; it opens again at a later test (no dead card).
Shots: scratch only (/home/user/wt/rv54-out, deleted with this verdict); none in git / CDN.

Re-run on the FINAL e699bf6b (after merging LIVE 59bfd421): u2r6-alum 5/0 · u2r5-ng 41/0 · u2 44/0 · shown 505/505 · card-acts 463/463 · face 69/0 · deck ALL OK · npc-play exit 0 (#13 mother gets · plays · child lives) · real taps u2r4 26/0 · u2 18/0 · card-acts 26/0 · kit-std 16 (2 rules) = LIVE · quickcheck perf + old save PASS.

### VERDICT: PASS e699bf6b (review/e2-n16-cards-u2-rv3-e2) — ★ LAND READY (descendant of origin/main 59bfd421; lands after N16 unit 1 review/e2-n16-cards-rv3-e2 989495fb / e-n15-phuc per FOREMAN E2)
=======
>>>>>>> f1cd776f1 (B-RV-8: REVIEW 17 interim)
