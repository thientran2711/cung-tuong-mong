# BAC-TON — every price she pays stands in TỐN with its exact number

PRIORITY #1 CHECK: OD 26/11 ~22:00Z/~22:02Z «bạc là vẫn ghi rõ … tốn gì vẫn ghi rõ, được mất thì không rõ» (OD:L2678) + OD 29/11 ~19:48Z (OD:L2829) | main: K-WIN-PAY (KIT.md §6 «Bạc -30 khi thành» in Thành, jopic .kwinrow), kit-ton-row (jk2b kitHideOut ownP, «a plain fx consequence still goes»), markTxt ton (jk2b, no minus) | review/*: kit-ton-row-land / ton-nominus / wording-gain-b573 / lc25-wg2 / f-word36-bac (all older, their parts already on LIVE), odds-show-rv204 (same Kỳ nguyệt cards: STACKED on it) | claims: RV-204 (odds-show).

Base: LIVE c019fcef + review/odds-show-rv204 2549dcff (stacked, as MAIN 204 asked: same jcycle hint lines). 0 LIVE deletions outside the edited lines. START_CTX ~5 % of 1M window.

## Root causes (two) and fixes
1. **Price paid only on success sat in THÀNH as a mark** («Thành … Bạc −− khi thành», «Lót tay Nội vụ phủ»; c6 `pw`; every «thành: …, Bạc -N»). kaRows (j63, the one row writer): a Bạc / Sức / Hồi môn with a minus under «thành:» on a rolled card goes to **TỐN as «Bạc 30 (khi thành)»** (KA_PAY / KA_PAY_WIN, nbsp so the pair never splits). Other red Thành items keep K-WIN-PAY (§88).
2. **Event (hidden-outcome) cards dropped the option's own fx price** → «Tốn: không» (Kỳ nguyệt «Báo lùi» Đức 2, «Báo sớm» Đức 3; 267 cards on LIVE). kitHideOut (jk2b): the option's negative economic fx (Đức / Danh / Sủng / Tâm cơ / Bạc / Sức — the kit-ton-row-2 economic list; relations stay words) is her price and stays in TỐN with the exact number.
   - kitOptFinal (jopic): a SURE card does not repeat that price as a mark in Mất (one cost, one place).
   - kitHint (jk2b): «tốn: không» is no hint clause (fixed «Được: không, ba tuần nữa …»).
   - jcycle hints drop «tổn Đức» (now in TỐN). jeitem «Đợi Nội vụ phủ»: wardrobe tip «(trong Tư trang có áo khác thì mặc được ngay)» is a note, not Mất/Được.
- Canon overwrite in place: KIT.md K-WIN-PAY line; VANPHONG §2.8 (new, TỐN wording incl. «(khi thành)»); tests kit-win-pay.js + kit-ton-row.js assertion «fx consequence stays hidden» → «stands in Tốn».

## Family scan — dev/test/ton-exact-scan.js (law 11)
Plays 40 turns + every PEND builder + every act picker + the two reported cards, renders every option card for real, reads visible rows.

| class | LIVE c019fcef | review/bac-ton |
|---|---|---|
| dialogs / cards read | 303 / 978 | 303 / 1016 |
| PAY in THÀNH/ĐƯỢC row | 0 (hidden-outcome cards drop the bạc entirely; card-mode only showed «Bạc −− khi thành») | 0 |
| FREE: «Tốn: không» with a real payment | **267** | **0** |
| NOTE in ĐƯỢC (busy note / hint) | 0 found by the scan | 0 |

LIVE FREE by source: e68c 242; · 3; vase 2; tuyen 2; minister 2; cyrep(forced) 2; tt3 1; tt1 1; newgirl 1; ksp 1; ghost 1; empnight 1; e68rumorTH 1; e68rumorFavor 1; e68docCheck 1; doctorblack 1; condemnedmaid 1; cmTt 1; cmLand 1; ch2 1; 
(e68c = j68c content events, the biggest group; plus vase, tuyen, tt1/tt3, ch2, ghost, empnight, minister, newgirl, doctorblack, condemnedmaid, ksp, e68docCheck / rumorTH / rumorFavor bribes, Kỳ nguyệt cyrep.)

NOTE flag (not failed): «Xạ Nguyệt đang đi dò la … về ngày mai» was not reached by the walk (no hit); the «trong Tư trang …» hint was fixed at source (jeitem). Pre-existing, not this root: «Để nàng ta chịu đòn» (vase) reads «Được: chẳng được gì» on LIVE too (law 3 matter, listed for MAIN).

## Other tests (review/bac-ton build)
- opt-loss-ton.js 755x1000 + 1180x820: PASS (527 cards, «Tốn: không» with a certain loss 0).
- kit-win-pay.js (rewritten to the new rule): PASS both devices. (On LIVE it already FAILED: it looked for a «Được» label that is «Thành» since OD 27/11.)
- kit-ton-row.js: iPad 14/14 PASS except none; Fold 755: the same 3 cases FAIL on LIVE (pre-existing Fold harness), + the overwritten fx assertion fails there for the same Fold reason. iPad passes all, incl. the new assertion.
- marks-choice-scan.js: 0 numbers left on choices (LIVE 0 too).
- odds-show-scan.js: CATCH-NO-WORD 0.

## Stills (looked at, both devices)
Fold 755x1000 + iPad 1180x820: «Xin cấp lại y phục» — «Tốn Bạc 8 (khi thành)» / «Tốn Danh 1» / «Tốn Sức 2» / «Tốn không»; Kỳ nguyệt — «Báo lùi» «Tốn Đức 2», «Báo sớm» «Tốn Đức 3». (Shots in the worker scratchpad, not in git — owner OD:L203; the dialog title «cyrep» in the Kỳ nguyệt still is the test harness label, the game shows «Kỳ nguyệt sự».)

## Kit note
This touches kit rows (j63 kaRows, jk2b kitHideOut, jopic kitOptFinal, KIT.md K-WIN-PAY): kit keeper / RV please confirm as the kit side of the owner's TỐN rule.

## r2 (MAIN 205/206 add, FAC-GAIN) — merged LIVE b27055c1
- j10 facHTML: Mời / Bán đứng / Gạch tên / Hợp mưu spend BAL.btn.fac.k khắc (facAct) but printed none → each button now names «2 khắc» (BAL). «Rời phe» spends no khắc (facAct `roi` path) → correctly none. Gates `can(2)` and refunds `spend(-2)` → BAL.btn.fac.k (law 4, typed numbers).
- jkring ring plaques (faction acts + «Các phe» group acts) had `ton:""` hard-coded → ringTon(button small) = its «N khắc» / «Bạc N» / «Sức N» price. The plaque sub-line / «Ly giánKhó lường» separator is KK93's (review/kit-act-card) — told KK93 (no jfocus/jdf edits here).
- Checked in page: facHTML «Bán đứng: 2 khắc · Danh +5 …», «Ly gián: Tùy duyên · 2 khắc», ringTon("2 khắc · Có cơ") = «2 khắc»; no page errors.

## r3 (MAIN 206): restacked on the rules bundle review/lr9-rules 4507e4af (= LIVE b27055c1 + kyn-tier-rv204 incl. odds-show …)
- Merge conflicts: jcycle hints — kept kyn-tier's text, dropped its «tổn Đức» (now TỐN); j10 — kept the bundle's faction line, re-applied «2 khắc» + BAL gates.
- Rebuilt. Kỳ nguyệt now reads: Báo đúng ngày «Tốn không» · Báo lùi «Tốn Đức 2» · Báo sớm «Tốn Đức 3» · Giấu «Tốn Đức 5» (kyn-tier's new price, shown by the generic fx fix).
- ton-exact-scan on this build: 305 dialogs / 1015 cards, PAY 0, FREE 0. kit-win-pay PASS (both devices), odds-show-scan CATCH-NO-WORD 0.
