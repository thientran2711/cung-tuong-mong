# B-KIT-ROWS — kit keeper report (Foreman B ROOT 4 child 1; reviewer RV-213)

PRIORITY #1 CHECK ('K-HINT-BAI-GAIN'): OD 0 | ledger 0 | claims 0 | main 0 | review/* 0 | archive 0 — new kit unit; reused the existing readers (jk2b kitHint / kitHintSign / kitHintPhrase / kitOptModel / kitHideOut, j63 kitParse, jopic kitOptFinal) — no second helper. Requests read: KIT_REQUESTS on review/d-back (K-DOOR-CARDROW-SIGN, K-DOOR-ACTCARD-ROWS), review/ev-decline-2 («Tốn: <a piece of hers>»), dev/reports/ill-root.md r2 on review/ill-root-rv2 (K-HINT-BAI-GAIN).
KIT CHECK: reuses kaRows / kcls rows (j63 kitParse), the §6.2 final card (jopic kitOptFinal Tốn / Thành / Bại / Kèm rows), kitHintRow, kitOdds meter; no new CSS, no new row kind. New option field `tonIt` (data only) + `kitTonItName`.
START_CTX ≈ 4 % of the 1M window (get_session reads 0; own estimate). depth 2.

Branch **review/kit-tier-rows-r1** built on LIVE 98d3566b, merged LIVE a2e40e74 (lr16) then LIVE 93b74df9 (only build files / CHANGE.txt conflicted; EV-DECLINE-2 BAC-TON landed — the one jk2b conflict resolved: this unit's «skip every tốn: piece» loop + BAC-TON's fx-price lines in kitHideOut both kept). KIT READY sha: see the last line.

## Roots (one family: the kit READER of a row line)
1. **j63 kitParse** — a «tốn:» piece with no minus («tốn: 2 khắc, Đức 4, Bạc 19»: every card-door line, because jdf `doorLineOf` reads the kit Tốn row back as text) went to **Kèm**; kitHint then read it as a gain → LIVE «Thành: Đức +, Bạc +» on every card door P5–P14 and the Tốn row lost the price.
2. **jk2b kitHint** — a «tốn:» piece was read as a GAIN (LIVE P12 «Uy hiếp đòi bạc» «Thành: Chứng cứ +» = the SPENT Chứng cứ). Now skipped (it stands exact in Tốn).
3. **jk2b kitHideOut** — the Tốn keep-rule kept only economic stats with a minus: «Chứng cứ 1», «Ân tình 1», a piece of her chest were dropped (D-BACK «Đổi chác», EV-DECLINE-2). Now every piece the line writes under «tốn:» stays, exact (owner OD 26/11 ~22:02Z); only a LIKING price stays words (kit-ton-row-2 kept for thiện cảm / quý / thân / tình ý / lòng).
4. **jk2b kitHint, lv 0** — the failure was dropped at hint level 0 (new game, low Tâm cơ), so the face had NO Bại row (ILL-ROOT, D-BACK «nàng từ chối»). Law 3 (OD 30/11 ~01:24Z «before: Tốn / Được / Mất») → the failure is said at every level (lv 0 in its vague words).
5. **jk2b kitHint** — a word-only GAIN on failure («lần chữa sau dễ khỏi hơn») was dropped (sign ≥ 0 on a hỏng item) → K-HINT-BAI-GAIN: «hỏng thì vẫn …» → kitOptFinal prints it GREEN in Bại (a stat piece keeps «vẫn»: «Bại: vẫn Sủng +»). A need («cần … 55+») is never one.
6. **jk2b kitHintSign / kitHintPhrase**, same reader, found by the scan: marks are signs («nàng quý ngươi −−» read green); «nàng nắm N chứng cứ» read «Chứng cứ −» (as if SHE lost proof) → «nàng nắm chứng cứ về ta +» (the clause before it kept: «không ai tin: …», «bị người của nàng phát giác: khả năng thấp — …»); the sent servant's «có khi bị đánh chết» read «mất mạng» at lv 0 (her life: «Bại: mất mạng» for spilt ink) → «kẻ được sai có khi bị đánh chết»; a TARGET harm («nàng quỳ phạt: Sức −−», «nàng nổi mẩn mặt, Sắc giảm …», «nàng bị giáng một phẩm») read as HER «Sức +++» / «Sắc +» / «chẳng được gì»; «dễ lộ», «kẻ hầu bắt gặp …», «chưa được chuẩn» read GOOD (no Bại); «Bạc không đổi» / «không» read as a gain; «chờ 2 khắc (sai …)» read as a Thành gain / fell into Bại.
7. **Tốn item (EV-DECLINE-2)** — new option field `tonIt:[<inventory entry> | <name>]` (DOM form `data-tonit="a|b"`): jopic kitOptFinal prints each piece by name, red, in Tốn — face and «!» card, hidden-outcome or not; never «Tốn: không».

Files: dev/build/jk2b.js, dev/build/j63.js, dev/build/jopic.js, dev/build/jkitpage.js (kit page §53 sample «K-TIER-ROWS»), dev/kit/KIT.md (§28.6 READING RULES + lv 0 line, §13.16 keep-rule + tonIt — canon overwrite in place), dev/kit/KIT_REQUESTS.md (30/11 K-TIER-ROWS section), dev/test/kit-tier-rows.js (new), index.html / sw.js rebuilt.

## Before / after — `node dev/test/kit-tier-rows.js` (every card door × 4 rivals, lv 0; T1 Tốn price missing · T2 price shown as a gain · T3 holder proof as «Chứng cứ −» · T4 rolled row with a hỏng part but no Bại · T5 no Kèm · T6 servant's death as «mất mạng»)
| device | build | rows | T1 | T2 | T3 | T4 | T5 | T6 |
|---|---|---|---|---|---|---|---|---|
| Fold 755x1000 | LIVE 98d3566b | 155 | 118 | 106 | 122 | 25 | 0 | 106 |
| Fold 755x1000 | review/kit-tier-rows-r1 | 155 | 0 | 0 | 0 | 0 | 0 | 0 |
| iPad 1180x820 | LIVE 98d3566b | 157 | 119 | 107 | 123 | 26 | 0 | 106 |
| iPad 1180x820 | review/kit-tier-rows-r1 | 154 | 0 | 0 | 0 | 0 | 0 | 0 |
Unit checks (both devices): K-HINT-BAI-GAIN lv 0/1/2, a need is no fail gain, «tốn:» price never a gain, D-BACK row, face Bại green fail-gain chip, face Tốn «Trâm ngọc bích» (tonIt), face Tốn «Ân tình 1» + Bại + Kèm — LIVE 0/13 → branch 13/13 OK.
Mutants: MUTATE=sign (kitParse «tốn:» rule undone) → T1 FAIL; MUTATE=bai (fail clause dropped at lv 0) → T4 FAIL.

## Regression (same 14 tests, LIVE vs branch; pre-existing FAILs listed, none added)
| test | LIVE 98d3566b | branch |
|---|---|---|
| door-loss | FAIL (LOSS-ONLY «chẳng được gì; nhưng Có thai −−» …) | PASS (0 loss-only) |
| door-row-hint | FAIL ×15 (gh «Tặng quà» / «Mượn son phấn» hint) | FAIL ×7 (same pre-existing rows, fewer) |
| kit-cost-rows-home | PASS 15 | PASS 15 |
| kit-e-rows | PASS 26 | PASS 26 |
| kit-hand-dupmat | ALL OK 18 | ALL OK 18 |
| kit-hand-mat-scan fold | rc 1 (clip plate 1, dup 0) | rc 1 (clip plate 1, dup 0) — same |
| kit-hint-kem | ALL OK | ALL OK |
| kit-quynhau-scan | ok | ok |
| kit-ton-row | FAIL 3/14 (iPad open + hidden) | FAIL 3/14 — same three |
| kk78-hint-know | ALL OK | ALL OK |
| odds-meter-back | FAIL (PEND:doctorblack no meter) | FAIL — same |
| odds-no-unknown | rc 0 | rc 0 |
| opt-loss-ton | FAIL (PEND:j7c «Tốn: không», Được «Chứng cứ +») | FAIL (PEND:vase, same rule, other card) |
| tmk-warn-witcard | FAIL 2/19 | PASS 19/19 |
| kit-std-scan (REPORT_ONLY, root index.html, Fold + iPad) | 24 (X06 12 · X08 4 · X18 8) | 24 (same) |
After the merge with LIVE a2e40e74: kit-tier-rows ALL PASS (Fold 152 / iPad 156 rows, all T = 0), door-loss PASS, kit-hint-kem 2 FAIL = LIVE a2e40e74 the same 2 (SERV-ROAD doors «ndo» / «xtri» Kèm, pre-existing), kit-ton-row FLAKY (run 1 PASS 14, run 2 a whole-device block FAIL 4/14; LIVE 98d3566b showed the same whole-block flake on iPad). Quickcheck perf on 24d9929f: render 335/307 ms, tab 586/559, buổi 2211/2650, tasks>200 45/67, old save ok.
Stack check: trial merge with review/kit-act-card3 4f34d50d (conflict only jkitpage.js sample list + build files; both rows kept) → kit-tier-rows Fold ALL PASS.

## Stills looked at (law 12; shots outside git: /home/user/wt/kr-shots)
Fold 755x1000 + iPad 1180x820: P12 «Mặc cả chứng cứ» (Tốn «2 khắc · Chứng cứ 1», Thành «Bạc +++ …», Mất «… nàng ta nắm chứng cứ về ta +»), P7 «Hãm hại» (Tốn «2 khắc · Đức 4 · Bạc 20», Kèm «nàng ta nắm chứng cứ về ta +, kẻ được sai có khi bị đánh chết», Bại «oán +»), the unit hand (Tốn «Bạc 40» / «Trâm ngọc bích» / «2 khắc · Ân tình 1»). No overflow, no cut words.

## For the hosts (after KIT READY lands)
- ILL-ROOT (review/ill-root-rv2 938e13ed): nothing to change — the face now shows «Bại: lần chữa sau dễ khỏi hơn» (green) from its own treatX line.
- EV-DECLINE-2 (review/ev-decline-2 61b39ca6): jil PEND.ilback swap road add `tonIt:[sw]`. Merge note: its jk2b kitHint loop line («tốn: không» skip) conflicts textually with this unit's line — take this unit's (it skips EVERY «tốn:» piece, a superset); its kitHideOut fx-price lines and j63 KA_PAY / jopic sure-card de-dup sit beside this unit's edits.
- D-BACK (review/d-back 0b77b9ed): nothing to change — Tốn «Ân tình 1» / «Chứng cứ 1», Bại, Kèm now on the door act card.

## Notes / open for MAIN (not changed)
- Law 16 note: lv 0 now always names the failure (vague words). This follows law 3 (OD 30/11 ~01:24Z) over the 15/11 clarity rule; KIT.md §28.6 line overwritten in place. If MAIN reads the clarity rule as still hiding a lv 0 failure, the one line to revert is in jk2b kitHint («if(fl.length)…»).
- Pre-existing, other owners: P12 «Bán cho phe khác» reads «Bạc không đổi» when j78pay gives 0 (the act's own line is «Bạc +0»; now no longer shown as a gain); K-GAIN-DEADLY (F-TIER-B5) family is wider than the runner phrase.

## HANDOVER (for the next kit seat — Foreman B opens it)
Queue after this unit (FOREMAN_B_STATUS ~03:17Z / 03:50Z ORDERS): r2 = ONE-door tier FACE shows the tier's Tốn / Được / Mất RANGE over its kept outcome variants (OD L2896–L2897; today jone `tierRows` shows the PICKED member `m`'s line: build one kit range reader over `T` = the tier's members — Tốn per stat min–max, Được / Mất / Kèm union, odds word range — and feed it as the row's x; WORD-CLEAR-2 door-face Tốn/Mất rows ride on it), then (a) iPad kit grid: one flat set (≤3 tier buttons) = one row per set (Fold 755x1000 + iPad 1180x820), (b) mini-game board size on iPad (kg82Canvas cap). Reuse dev/test/kit-tier-rows.js as the scan base. TALK-MERGE-2 «FLAT TIER SET TITLE» / span.ktw sign-off pending.

## QUICKCHECK (24d9929f → e488aad6, on LIVE a2e40e74)
PASS: build reproduces, old save loads + plays, open 2731 ms, perf median of 3 new/live render 335/307 · tab 586/559 · buổi 2211/2650 · tasks>200 ms 45/67; G1 one-core (kit page sample now prints no typed count). Remaining gate: G4 96-noise-hygiene TEXT-HYGIENE runtime «long 73>70 [resrow] Hoàng hậu Đổng Uyển Âm: tính Khiêm nhường, Thật thà → thiện cảm với ta +7» — a RESULT-card row seen by the robot life (name-length dependent; result rows = kitRowFit family, B-RESGON-9 seat); this unit touches no result row. noise-day = advisory (0 full days, robot lives ended early).
After merging LIVE 93b74df9: kit-tier-rows ALL PASS (Fold 154 / iPad 159 rows, every T = 0).

KIT READY: review/kit-tier-rows-r1 553fd2e2 (on LIVE 93b74df9).

## HANDOVER r2 (B-KIT-ROWS stops at ctx ~37 % of 1M; START 4 % + 40 % = 44 % would not hold r2 + its scans). Successor = next kit keeper, branch review/kit-tier-rows-r2 ON TOP of 553fd2e2:
1. PLAQUE FACE (MAIN 213 order, FOREMAN_B_STATUS 04:52Z + E 05:28Z, btn-count-3011.md §v2 @1c94214d item 2): lifted plaques (button.kpk-b, jkpick btn → kitFocus.btn small line; jkpcard §98.20) show only odds + Tốn, Mất EMPTY on all 63 cards; door cards put tier odds in «Được». Every plaque (incl. the 19 Fold plaques with no card behind) shows Tốn / Được / Mất + odds word each in its own place (law 3). Reader to reuse: kitHint + the r1 reading rules (jk2b), never a second parser. Scan all 63 before/after, both devices. Foreman D/E seats E-N2-NIGHT / E-N3-THAI / E-N4-SERV wait on it.
2. N8 markTxt band per set (NẶNG «+++»): jk2b markTxt / kitMk bands per flat set (BAL.mark.cut).
3. ONE-door tier RANGE (OD L2896–L2897): jone tierRows shows the picked member m's line; build ONE kit range reader over T (Tốn per stat min–max, Được/Mất/Kèm union, odds range) as the row's x; WORD-CLEAR-2 door-face Tốn/Mất rows ride on it.
Second kit hand B-KIT-IPAD (iPad-fit family) sends its kit diff to the keeper for OK. TALK-MERGE-2 «FLAT TIER SET TITLE» / span.ktw sign-off pending.
Scratch (not in git): worktree /home/user/wt/kit-rows (branch r1), shots /home/user/wt/kr-shots, regression runner /home/user/wt/kr-scratch/reg.sh.
