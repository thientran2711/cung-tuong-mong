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
