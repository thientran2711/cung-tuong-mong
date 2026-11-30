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
