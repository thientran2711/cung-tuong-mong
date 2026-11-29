# ODDS-SHOW — report (worker; MAIN 203 → 204 session_018GAZkCukYKFPf6k6S8xZjt; reviewer RV-204 session_018GAZk9XSmgsLyxC4S1n4Bb)

PRIORITY #1 CHECK: OD L1657 (17/11 «Chắc chắn» leaves the ladder) + OD 26/11 ~18:25Z (word only on options that really roll) + OD 27/11 ~06:10Z («sure cards (no odds) show no badge», KIT §93.8) + VANPHONG l.66 («Chắc chắn» forbidden) | main jcycle.js:146–177 PEND.cyrep; review/m-fix-3 «delayed-risk roads» (jbal2 DELAYED-RISK, j2/j13/j92) = same family, Kỳ nguyệt was missed | review/* none | claims none.
KIT CHECK: reuses c6 option rows (j68) + kit odds meter/badge (j79 kitOdds, jopic kitOddsBadge §93.8); no new part, no CSS.
START_CTX ≈ 8 %.

## Owner question (29/11 ~18:25Z, iPad, «Kỳ nguyệt sự»)
«Tại sao có thể thì không thể hiện tỷ lệ thành bại, có thể thì lại hiện là sao?»
Cause: «Báo lùi vài hôm» rolled on the card (badge), but «Báo sớm, nói đã sạch kỳ» and «Giấu, không báo» — lies that can be caught — had their
catch roll hidden in the night scene (only if she was called) and showed only a side chance «(khả năng vừa)» in a Kèm row, so no badge.

## Fix (jcycle.js)
- The two lies ROLL ON THE CARD (c6 p = cyLieO(), the Kính sự phòng mama's check — same BAL.cyc.rep numbers, no new key) and show the true ladder word on the badge.
  Thành: thẻ bài vẫn nằm trên khay (+ giấu: rumour, phi tần ghen, mừng hụt). Bại: Sủng −lieSung, Danh −lieDanh, thẻ bài bị cất (card off this cycle), Tổng quản biết (S.ksKnows). Kèm: kẻ thù tra sổ có thể nắm chứng cứ.
- Passed lie: c.lieR = this week → the night check does not roll a second time (one roll = the shown word). A save from before (lie without lieR) still rolls at night.
- «Báo đúng ngày» cannot fail → no word, no badge (OD 27/11 ~06:10Z, KIT §93.8).
- Hints: the ladder word no longer repeats inside the Thành row (it lives on the badge), also for «Báo lùi» (same card set).
- dev/test/cycle.js updated to the new rule (lies need a ladder word; sure card none; caught-on-card branch; night check only for old saves).

## NOT built: «Chắc chắn» badge on sure cards
MAIN's order (2) asked for «Chắc chắn» in the badge slot on cards that cannot fail. That overwrites three owner rulings (OD L1657, OD 27/11 ~06:10Z, VANPHONG l.66)
and I found no owner approval → law 16/17: not built; flagged to MAIN 203 (send_message ~19:20Z); MAIN 203 answered «NO BADGE — you are right» (~19:22Z). If the owner approves, it is a kit change (kitOddsBadge sure mode) + VANPHONG/KIT canon overwrite.

## Family scan (law 11) — dev/test/odds-show-scan.js (runtime: every PEND dialog + 300 approachOne + Hành sự deck, read through kitOptModel)
| class | before (main c019fcef) | after |
|---|---|---|
| CATCH-NO-WORD (can be caught, side chance only, no ladder word) | 2 — PEND:cyrep «Báo sớm, nói đã sạch kỳ», «Giấu, không báo» | 0 |
| WORD shown | 88 | 90 |
| options scanned | 934 | 934 |
Other delayed-catch roads already show a whole-road word (review/m-fix-3: Giả bệnh j13, Giả mang thai j2, Giấu đi im lặng j92) — OK.
Existing static scan odds-unknown-scan.js (rolled option, no word) = 9 on main, unchanged by this branch (pre-existing; listed by that script, not in this order's scope).
«Shows a word but never rolls»: the only such options are the m-fix-3 delayed-risk roads (word = the whole road, rolled later by design); none new.

## Tests
- logic probe (forced rolls): đúng → off tray, no word; sớm/giấu pass → on tray, lie stored, rv som/giau; fail → Sủng 60→54, Danh 40→36, ksKnows, off tray, rv dung; báo lùi unchanged; night after a held lie with bad luck → no loss. 0 page errors.
- dev/test/cycle.js: same 3 logic FAILs + UI FAIL on main and on this branch (pre-existing: «nightWhy no reason», «never flipped outside cycle», «ksp roads missing»; harness needs BIGPAGE_MIN=1e9 because its https route breaks bigpage) — nothing new.
- Stills looked at (scratch, not in git): Fold 755x1000 + iPad 1180x820, hand (4 cards: none · Có cơ/Tùy duyên · Vững · Vững, words whole) and the enlarged «Báo sớm» card (Tốn / Thành / Mất rows, badge on picture).

## Law 2 tiers retune (MAIN 203 order 29/11 ~19:30Z)
Before: lies = rep.lieO 50 + lòng/4 + Tâm cơ/5 → often «Vững», while the milder «Báo lùi» read «Có cơ/Tùy duyên» (heavier lie safer).
After (canon overwrite of rep.lieO/lieLoyal/lieTc → rep.lieGap {som:13, giau:26}): cyLuiO() = báo lùi's odds (one function, also the card's lo);
cyLieO(k) = cyLuiO() − lieGap[k] → Báo lùi (nhẹ) ≥ Báo sớm (vừa, one band lower) ≥ Giấu (nặng, two bands lower), clamped to BAL.odds.lo.
Stills Fold + iPad: «Tùy duyên» · «Khó lường» · «Hiểm». cycle.js checks the order (lùi ≥ sớm ≥ giấu, lùi > giấu).
The night check of an old save reads the stored c.lieK (giau / som).

## Notes for MAIN (not changed)
- «tổn Đức» sits in the Thành hint while Tốn shows «không» (pre-existing hidden-outcome card for báo lùi / báo sớm).
