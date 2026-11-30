# RV-E2-9 — review/e-n3-thai @ ee2ff664 («Giữ thai» guard + one Cầu tự set + Thái y info) — VERDICT: FAIL 1..4

Reviewer RV-E2-9 session_01DgYSWoFMWktR7muADcP2Bh (opus, BIG) for FOREMAN E2 session_01DgYSWnN256CtZ3tqnKQQ9j, 30/11 ~07:50Z. START_CTX ≈ 4 %.
PRIORITY #1 CHECK ('Giữ thai|Cầu tự|e-n3-thai|ngự y chăm thai|an thai'): OD 5 | ledger 0 | claims 8 | main 15 | review/* e-n3-thai ee2ff664, preg-roads 35572c6e («Ngự y chăm thai», same matter), conc-up3 c3df7401 (misX), preg-card/preg-due LIVE | no combined stack branch existed → made one.
KIT CHECK: reuses the Hành sự deck act card (Cần/Tốn/Thành/Bại/Kèm), event choice plaques (Long thai card), oddsChip word, tier title «· nhẹ|vừa|nặng». No private part found in the changed doors (kit-std-scan not re-run: author's 16 = LIVE's 16; FAIL verdict stands on function).
Read first: ★18 LAWS + START_CORE, START_WORKER, START_REVIEWER, REVIEWER.txt, E2-RV-COMMON, E-COMMON-3011 row L2897, brief E-N3-THAI, report e-n3-thai.md.

## Combined pregnancy stack (MAIN asked: review together with RV-E2-6 / RV-E2-7)
**review/e-n3-thai-rv-e2 01eb0f11** = LIVE 93b74df9 + preg-roads 35572c6e + conc-up3 c3df7401 + e-n3-thai ee2ff664, rebuilt (build_site.sh). Sent to RV-E2-6 and RV-E2-7.
Merge conflicts: index.html / sw.js (built only) · dev/build/assemble.py (both append a file: kept `jpregroads.js, jgthai.js`) · **dev/build/j2.js deal() — a REAL source conflict**: preg-roads adds «Xin ngự y chăm thai» on the same deck line where e-n3-thai puts the Giữ thai set. I kept both to run the stack; that is what FAIL 1 is about.

Tests on the stack 01eb0f11: gthai.test.js ALL OK (Fold + iPad, 0 page errors, old save without gt fields OK) · ag-par3 ALL PASS · preg-roads PASS · preg-card PASS. Shots looked at myself (scratch only): Fold 755x1000 + iPad 1180x820 «Long thai» card and the result after tap 2.

## Checks
| law | result |
|---|---|
| 2 one flat set / one button many results | Giữ thai set OK on its own (Nhẹ An thai: item / tự bào chế / mua · Vừa Canh giữ: thái y tâm phúc / cung nữ nếm / đóng cửa · Nặng Xin che chở: HH or TH, whichever is higher). Cầu tự set OK (Nhẹ / Vừa / Nặng, festival variant). **FAIL 1 + 2** on the stack and the door. |
| 1 parity | NPC provider cx3:gt2 / gt3 and P3C.anthai = gtNhe (one Nhẹ builder) OK (ag-par3 PASS). **FAIL 4** co-op. |
| 3 Tốn/Được/Mất + named result | faces print Tốn + odds word; go/fail write the named sentence (author's act-audit). Pass. |
| 4 BAL | BAL.gthai.* OK; **FAIL 3** trip typed 25 in the same family. |
| 6 real people / objects | patron is the real HH/TH; chest item is used up (useItem). Pass. |
| 7 odds words | no %, odds words. Pass. |
| old saves | gt/gtTo absent = 0 (gtOn try/guard). Pass. |
| find-ability Fold + iPad | chip «Mang thai» / Ân sủng cell → Long thai card = 1 tap, act = 2 taps; deck 1 tap. Pass. |
| perf quickcheck | not run: FAIL on function; run interleaved A/B on the fixed sha. |

## FAIL list
1. **Law 2 (stack, with PREG-ROADS): two button sets for ONE matter.** On LIVE + preg-roads + e-n3-thai a known pregnancy shows in Hành sự: «An thai · nhẹ», «Canh giữ long thai · vừa», «Xin che chở long thai · nặng» **and** «Xin ngự y chăm thai» (measured, Fold + iPad, `deck` = 6 pregnancy buttons incl. the 2 bắt mạch). «Ngự y chăm thai» has the same result kind as Giữ thai (miscarriage odds ×½ till birth, an thai this month, finds a tainted gift in her chest), so it is a look-alike of the set, not a fourth button. The «Long thai» door does not show it at all (find-ability differs by door). The chest search also exists twice (jgthai taintHit hook for Vừa+ and the pgRd care pool). Fix (one seat, on the stack): fold «Ngự y chăm thai» into the Giữ thai set as a tier variant (natural fit: Vừa «Canh giữ long thai», variant «ngự y chăm thai» when S.court.ty and the pregnancy is known; its bribe risk badX stays its real downside), ONE chest-search effect point, the j75 «Báo tin, xin ngự y chăm thai» option calls that same act; resolve the j2 deal() conflict that way. Foreman E2 + Foreman D (PREG-ROADS owner) decide who carries it.
2. **Law 2 (door): the «Long thai» card opens 5 buttons + Lui** (3 Giữ thai + «Mời thái y bắt mạch» + «Xin bắt mạch»). Law 2: «a door opens at most ONE level of 1–3 buttons», «never 2–3 buttons inside one tier». The two bắt mạch are one result kind (bạc road / Sức road, OD L627); per L2897 they merge into ONE «Bắt mạch» button whose variant the game picks for her (bạc if she can pay, else Sức) — or bắt mạch stays on the Thái y door and the Long thai door holds only the Giữ thai set + info. Pick one, same in deck / physician card / nausea card / Thái y viện (law 11).
3. **Law 11 + law 4: «Ngáng chân» (ACT.trip, j9.js:174) ends a pregnancy with a typed `roll(25)` and ignores the guard**, while the author moved its twin one line above (pushPond typed 60 → BAL.gthai.pond[tier]). Scan of every road that ends a pregnancy by another's hand: musk (oSee ✓), taint xạ hương (taintHit ✓ Vừa+), jpoison xạ hương (pgGuard/oSee ✓), pond (✓), **trip ✗**. Fix: BAL.gthai.trip[tier] (old 25 at [0]) read the same way; NPC/her same.
4. **Law 1 (co-op): the guard does not cross to a co-op friend.** jcoopworld famLive / STAT copy preg but not gt/gtTo (nor anthai), so a friend player's «Bỏ xạ hương» on her rolls oSee on a mirror with gtOn = 0 — her Giữ thai does nothing against the one attacker who is a real player. Fix: carry gt + gtTo in famLive and the mirror build (old blobs: absent = 0). Small.

## misX 1.5 × Giữ thai (asked by MAIN / Foreman E2)
Natural loss uses j8 pregMonthP: monthly risk 6/2/6 × misX (+Sức), ×½ if p.anthai (this month only), × pgCareX (ngự y ½, bought 1.5). Whole term (9 months, Sức ≥ 30):

| | whole-pregnancy natural loss |
|---|---|
| LIVE misX .62, no guard | ≈ 23 % |
| misX 1.5, no guard | **≈ 48 %** (conc-up3's comment says «≈ 1 in 3» — told RV-E2-7) |
| misX 1.5 + An thai every month (any Giữ thai tier sets anthai for its month only) | ≈ 27 % (Bạc 20 × 9) |
| misX 1.5 + ngự y chăm thai only | ≈ 27 % |
| misX 1.5 + An thai monthly + ngự y (stack today) | **≈ 15 %** — lower than LIVE's 23 %, against the owner's «losses after conception higher» (30/11 ~06:40Z) |
| misX 1.5 + ngự y bought (badX 1.5) | ≈ 63 % |

Hại thai (gthai robot, ACT.musk ×400, real rival): stopped unguarded 17 / 40 · nhẹ 57 / 75 · vừa 73 / 133 · nặng 147 / 175 (Fold / iPad) → the guard is meaningful (×3–8 over unguarded) and not over-protective (Nặng still lets ≥ 56 % through, odds capped by oddsCl). The guard tiers do not touch misX except through the one-month an thai, so misX 1.5 leaves the guard meaningful; the only over-protection is the multiplicative stack of two halvings (An thai × ngự y) — FAIL 1's fold (one set, one halving per tier) removes it.

## Shots (scratch, not in git)
fold-1-long-thai, ipad-1-long-thai (5 plaques + info lines), ipad-2-result (Bạc 500 → 470 after Vừa), fold/ipad-nang.

## RE-REVIEW r2 — review/e-n3-thai @ fde6202d (E2-N3-THAI-3; carries PREG-ROADS PASS a97a240c) — VERDICT: **PASS bfccc456 ★ LAND READY**
30/11 ~12:20Z, RV-E2-9. PASS sha **bfccc456** = review/e-n3-thai-rv-e2 = LIVE 1a63f5e8 (TALK-MERGE) + fde6202d + 2 small reviewer fixes, rebuilt; descendant of current origin/main. ONE bundle: e-n3-thai + PREG-ROADS land together (Foreman E2 ruling). conc-up3 is NOT in it (not landed; its misX numbers below are measured with the BAL value 1.5 for the question asked).
PRIORITY #1 CHECK: as above + Foreman E2 rulings 07:37Z (carrier = Giữ thai set, ngự y = Vừa variant) and 10:04Z (cost ladder per rank).
KIT CHECK: deck act card, event choice plaques (Long thai), oddsChip word, tier title form — no private part.

| FAIL r1 | now (measured on bfccc456 / fde6202d merges) |
|---|---|
| 1 law 2 two sets | «Xin ngự y chăm thai» is the Vừa variant of «Canh giữ long thai» (gtVuaWay k:"ngy" when the court physician can be hired and she can pay); no standalone card (deck while pregnant + known = An thai · nhẹ / Canh giữ long thai · vừa / Xin che chở long thai · nặng + the 2 bắt mạch deck cards, Fold + iPad); j75 «Báo tin, xin ngự y chăm thai» and the NPC hire call gtNgy; ONE chest search gtSoat (taintHit Vừa+ and the honest ngự y's visit pool both call it; the object becomes a tracked tang vật, law 6c). An thai × honest ngự y = ×min (BAL.gthai.anX vs BAL.pgRd.care.riskX), bought ngự y still worsens (×anX×badX). ✓ |
| 2 Long thai door 5 buttons | 3 Giữ thai plaques + ✕; bắt mạch stays in Hành sự / Thái y viện, the card says where (Fold + iPad shots looked at). ✓ |
| 3 trip typed 25 | j9 trip = BAL.gthai.trip[guard tier] [25,20,15,8]; road scan: musk, taint, jpoison, pond, trip all meet the guard. ✓ |
| 4 co-op | famLive / famIn / friend build carry gt + gtTo (absent = 0). ✓ |
| cost ladder (Foreman E2) | Tốn bạc Nhẹ < Vừa < Nặng at ranks 0..7 (gthai.test row per rank, e.g. rank 3: 20 < 48 < 60). ✓ |

**Reviewer fixes on review/e-n3-thai-rv-e2 (small, pushed):**
- `9299db63` dev/test/preg-roads.js: «ngay hôm ấy» visit result made optional. gtNgy gives this month's an thai itself, so with Sức 100 and no tainted gift the first visit's pool is legitimately empty; the strict regex failed ~40 % of runs (2/4, then 1/3 on 43e2fbeb). After: 6/6 + 4/4 green.
- `785163d9` BAL.gthai.m `[0,1,2,3]` → `{1:1,2:2,3:3}` (only tiers 1–3 are read: gtSet / j70 / faces). The literal in BAL made one-core-guard (core gate G1) read 24 index lists across the game (j17, j53, j68h, jlant, jbuoi …) as copies of it: LIVE 0 → branch 24 → 0. Same behaviour.

**Tests on bfccc456:** gthai.test ALL OK (Fold + iPad, 0 page errors, old save) · ag-par3 ALL PASS · preg-card PASS · preg-due PASS · preg-roads PASS 4/4 after the LIVE merge (1 earlier red = the kq flake below) · result-gon-scan exit 0 · door-onetap exit 0 · j70-tier exit 0 · door-loss = LIVE (same known «Hãm hại · nhẹ» pregnant-rival LOSS-ONLY row, B-RV-2 item 2, not new) · one-core-guard PASS.
**Quickcheck (785163d9 vs LIVE 7914b64d; TALK-MERGE is in both sides after the merge, no pregnancy code in it):** open 2725 ms 0 errors · old save from LIVE loads + plays a buổi · perf INTERLEAVED 6+6 medians new/live: render 348/350 · tab 623/649 · **buổi 2588/2493 ms (+4 %, noise; the fixer's «+21 %» not reproduced)** · tasks>200 51/50 (report-only rule: not > live +30 %). The absolute «day life longTasks200 79 > 72» = one outlier run; LIVE's own run hit 73 > 72 in the same session. Core gate G4 look-family FAIL 1 = «Tâm trạng · Ngươi» ✕ tap not registered in one Fold run; the branch touches no look-panel / modal-close code (diff scan 0) → not this branch; landers' quickcheck reruns it.
**misX 1.5 (conc-up3 value) × Giữ thai, whole term:** none ≈ 48 % · An thai every month ≈ 27 % · An thai + honest ngự y ≈ 27 % (×min, no more stacking) · bought ngự y + an thai ≈ 39 % · bought, no an thai ≈ 63 %. Best protection stays above LIVE's unguarded 23 % → not over-protective; hại-thai guard unchanged (meaningful, Nặng stops 37–44 %).
**Open, not blocking (preg-roads, pre-existing):** preg-roads.js «NPC hidden: she is not ready to accuse kq (0/3)» ~1 in 8 runs (deedCap on the random NPC) — told RV-E2-6; test should pick an NPC under the cap.
