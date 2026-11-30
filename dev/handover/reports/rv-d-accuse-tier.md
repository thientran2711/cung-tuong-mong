PRIORITY #1 CHECK ('chTierAt|chLiteWhy|accuse-tier|punTier'): OD 1 | ledger 0 | claims 8 | main 15 | review/* 1 | archive 0
KIT CHECK: reuses kit notice rows (punRows → kitPanel notice), evidence rows (chRows → kit fact rows), the ONE act card (KK93 act-card3: accpProof data), kit result card (#rtoast.karesult). No new chip/row/frame/CSS. kit-std-scan (REPORT_ONLY, SUBS=0, Fold 755x1000 + iPad 1180x820): branch 6 (X06 4, X08 2) = base 369a3a96 6 (identical; pre-existing).
# RV-D-ACCUSE-TIER — review of review/d-accuse-tier 2ebef213 (worker session_01964izE6KnF6ewNYjj6kduw)
Reviewer: RV-D-ACCUSE-TIER session_01964izCyH6WnUnVRzJN7beC (fresh BIG, child of Foreman D c6). START_CTX ~3 % (get_session reads 0; own estimate). Rollover at 28 %.
Scope: worker delta 369a3a96..2ebef213 (act-card3 2d41e801 stack excluded — RV-210's; if act-card3 FAILs there this branch re-stacks).

## VERDICT: RV FAIL 2ebef213 — 2 items (small; the core is right)

### Gate
- 0 deletions vs LIVE main 98d3566b (kit-wear-row.js restored = main's file; look-dedupe-fix.md untouched). main 98d3566b and act-card3 2d41e801 are ancestors.
- Built index.html = sources: assemble.py output is contained byte-for-byte in index.html (CDN build step blocked here as the worker said).

### Laws checked
- Law 2 tiers: PASS. BAL.charge.more {per:2, top:"nang"}: every 2 pieces/witnesses beyond need = one step nhẹ→vừa→nặng, never tử from a count. Cost (Chứng cứ -n spent, phản tọa at the same weight on the no-queen road) and result rise together.
- Law 4 ONE CORE: PASS. chTierAt is the one reader; preview (chRows «Phạt:», chWinTxt, accpProof, AOUT, jaccw warning awX) and applied (chPunish via CHX → chXNow, chBack, chConfess/chLie, Trình HH held case t.chTr.x) read it. Family scan accuse-tier-scan.py: 69 sites, 0 bare. Probe: witnesses beyond need on vp/hd/uh → preview nặng = applied nặng (giáng + lãnh cung).
- Law 6a: PASS. chMore stops at chCapC (pieces exist only for real deeds); tử only from tuDeed/tuTgt.
- Law 7: PASS for this delta (words mức nhẹ/vừa/nặng, odds chip words). Pre-existing on LIVE, not this delta: j78 Uy hiếp risk «… khai ra ngươi: khả năng vừa» (chanceW) — check in its own seat.
- Law 9 KIT: PASS (rows/lines only, kit notice row «Giảm / hoãn», no CSS).
- Law 1 two-way: PASS (NPC accuser on her: notice «Mức tội» = core weight; jaccw warning carries it; NPC log names reasons).
- Law 3 / MAIN rules (3)(4) / law 11: FAIL items 1–2 below.
- Law 12: looked at Fold + iPad shots (evidence rows, act cards); real-tap evidenceDo win + miss on both devices (result card data kaLastResult + log).

### Tests run by me on 2ebef213 (built index.html, local server)
- accuse-tier.js 755x1000: ALL PASS (grid 60/60 + 10). 1180x820: ALL PASS. page errors 0.
- MUTATE=1: 4 FAIL (grid 30/60, owner case, hint, NPC) → the test bites.
- accuse-tier-scan.py: 0 bare of 69.
- Regression Fold: punish-tier, punish-wit, charge-followups, charge-smoke, charge-trinh-punish, accuse-ready, accuse-plaque, cover: PASS. accw.test: 84/85 once under load (road contexts), then 85/85 twice — flake, base/main 85/85.
- Pre-existing, not this delta: accw-scan «jaccw.js is the LAST module» FAILs on main too (last = jaccr.js; base last = jaccp.js; here jacct.js — jacct intentionally wraps chPunish outermost to pass the weight as an argument; the scan's invariant needs updating by its owner, FOR MAIN). punish-tier-scan raw_cold j99succ.js:115 (file untouched by this branch).

### FAIL items (to worker session_01964izE6KnF6ewNYjj6kduw)
1. chLiteWhy names a false result (law 3, MAIN rule 3). Hoàng hậu target (t.queen or rank 7, her or NPC) punished within BAL.pun.gapDays + weight vừa → returns BOTH «… vừa chịu phạt …: chỉ bị cấm túc» AND «… mất ghế Hoàng hậu»; jpun punGiang → punTwice → punLight/punish(…,1) = cấm túc, the seat is kept. Probe: chLiteWhy({queen:true,punWk:wk()}, "vua") → both lines. Fix: push «mất ghế Hoàng hậu» only when the seat really goes (nặng not held/out; vừa only when rank > 0 and not punTwice). Nit in the same fix: «mất ghế Hoàng hậu» is not a lightening/holding reason but sits in the «Giảm / hoãn» notice row — give it its own words/row or leave it to the penalty text.
2. Rule (4) «a miss shows what she loses AND WHY» is missing on the usual road (law 11 whole family). With a Hoàng hậu in the palace, Tố giác routes to Trình Hoàng hậu (chTo → "trinhhh"; real tap evidenceDo). A miss there: result card Mất = Danh −8, Đức −3, Hoàng hậu thiện cảm −5 (= the act's fail data, preview = applied ✓), sentence «Đức -3 vì tố giác không thành.», log «Hoàng hậu bác chứng cứ …» — but NO «Vì sao: Hoàng hậu không tin lời tố (khả năng …)» line: jacct appends chFailWhy only when a phản tọa fell (BACK), i.e. only on the no-queen Tố giác road. accuse-tier.js reset() sets every queen=false, so this common road's miss is never tested. Fix: every miss (Tố giác / Trình Hoàng hậu / Xử tội where it can miss, her and NPC) carries the same Mất + Vì sao line (without the phản tọa part when none falls); add a test cell with a sitting Hoàng hậu (real evidenceDo tap) on both devices.

### Notes (not blocking this branch)
- Before-tap «Mất» on the evidence act card: the data exists (trinhhh fail = Đức/Danh/Hoàng hậu thiện cảm; a.line «hỏng: …»), but the KK93 act card renders only Tốn/Thành → kit card matter for act-card3 / kit keeper (RV-210), as the worker's note 3 says. FOR MAIN / kit keeper: law 3 wants Mất on the card face.
- Ân xá (MAIN rule 3 list) is a separate later act (jagacts pardon), not a lightener inside the accuse result — OK not named there.
- D-BACK door («Đòi lại chứng cứ») not touched by this delta ✓.

### Re-review
Send the fix sha; I re-run accuse-tier.js (both devices, MUTATE), the scan, the queen-road real-tap miss, and the chLiteWhy probe.

### Addendum (30/11 ~01:52Z, Foreman D c6 note)
- New law 2 text (START_CORE 30/11 01:41Z, one flat set ≤3, no tiers inside tiers, a door opens at most one level): this delta adds NO button and no door level; the proof weight nhẹ/vừa/nặng is the penalty a charge carries, not a choice set; the accuse acts stay one flat set (Tố giác/Trình HH · Uy hiếp · Bán). PASS under the new text.
- dev/test/kit-wear-row.js: deletion ALLOWED (MAIN 209, retired by kk-wheel7). At re-review, 1 deletion of that file = OK; the restore commit may be dropped.

## RE-REVIEW r2 — f94edef7 (30/11 ~02:20Z): RV FAIL f94edef7 — 1 item (new, caused by the F2 fix)
Fixed and verified:
- F1 ✓ chSeatLoss: my probe (queen Q): twice+vừa → only the cấm túc reason, seat ""; plain vừa / plain nặng / twice nặng → «mất ghế Hoàng hậu»; pregnant vừa/nặng and out nặng → seat "" with the hold reason. Own notice row «Ghế Hoàng hậu» (kit row).
- F2 ✓ words: queen road real tap miss (evidenceDo, Fold + iPad) now logs «Mất: Đức -3, Danh -8, Hoàng hậu quý ngươi -5, chứng cứ đã trình bị hủy. Vì sao: Hoàng hậu không tin lời tố (khả năng …)»; no-queen road keeps phản tọa.
- accuse-tier.js Fold + iPad ALL PASS (now incl. seat-loss + queen-road miss unit + real tap); MUTATE=1 → 4 FAIL; scan 0/68; built index.html = sources; main 98d3566b ancestor; 0 deletions.
FAIL item r2-1 (law 3 — the result must name exactly what changed; regression from f94edef7, reproduced 2/2 on f94edef7, 0/2 on 2ebef213, same probe):
  On the queen-road miss, the appended «Mất: … Vì sao: …» text breaks the log/result annotator:
  (a) the log line's change suffix becomes FALSE: «… (khả năng vững) — Đức 24 → 27 (tiếng hiền thêm).» (her Đức FELL by 3; the true suffix on 2ebef213 was «— Danh 28 → 20 (bị chê trách), Hoàng hậu → ta: thiện cảm -5 → -10 (Hoàng hậu phật lòng)», and «(tại <nơi>)» is lost too);
  (b) the kit result card's Mất row shows a stray word: «Danh −8 · mất» (was «Danh −8»).
  The worker's note calls (a) a pre-existing log merge; it is not pre-existing: 2ebef213 gives the true suffix in the same probe. Likely cause: the annotator reads stat words already in the line («Đức -3, Danh -8 …», «Mất:») and treats them as named or as a reason. Fix: keep the Mất + Vì sao words out of what the annotator parses (for example a separate log line after it, or the result-card sentence), so the true suffix + location come back and Danh carries no stray «mất»; add a test assert on both (no «→» rise for a stat that fell; no «· mất» item).

## RE-REVIEW r3 — 3dd59ff0 (30/11 ~02:35Z): RV FAIL 3dd59ff0 — 1 small item
Fixed and checked: r2-1 ✓. The act line keeps its true suffix («Hoàng hậu bác chứng cứ … — Danh 23 → 15 (bị chê trách), Hoàng hậu → ta: thiện cảm -5 → -10 …»). The card has no «· mất». The explanation is its own line «Tố hụt — Mất: … Vì sao: …». A win logs «Tội X (vừa): … bị giáng một bậc.» Real tap win+miss on Fold + iPad. accuse-tier.js ALL PASS on both devices; MUTATE 4 FAIL; scan 0/68; built = sources; only deletion is kit-wear-row.js (allowed, MAIN 209).
FAIL item r3-1 (law 3 + law 4 — the miss line types its number instead of reading the real change). chFailWhy (jcharge:317) on the Trình HH road writes «Hoàng hậu quý ngươi ${balSg(BAL.eff.jaudit.f_3)}», always «-5». The applied change (jrcv affAdd(q,a,f_3)) can differ. In 1 of 6 real-tap misses (Fold, Hoàng hậu thiện cảm already −10) her standing with the Hoàng hậu did not move (−10 → −10). The card's Mất row rightly showed no Hoàng hậu item, but «Tố hụt» still said «Hoàng hậu quý ngươi -5». Fix: read it as the act card preview does (j78 trinhhh fail: affSg(q,a,BAL.eff.jaudit.f_3)), or better the measured change, and drop the item when it is 0 (j78NoZero), so the preview, the card and the «Tố hụt» line say the same.
Note (not blocking): «Tố hụt» lines are logged only when she is the accuser or the accused (NPC vs NPC: the chPunish NPC reason log stays). Acceptable.

## RE-REVIEW r4 — ebe5c9e5 (30/11 ~02:50Z): RV FAIL ebe5c9e5 — 1 item
Fixed and checked: r3-1 ✓ (the Hoàng hậu item is the measured aff change, dropped at 0; floor test cell). accuse-tier.js ALL PASS on Fold + iPad; MUTATE=1 → 5 FAIL; scan 0/68; built = sources; main 98d3566b is an ancestor; only deletion is kit-wear-row.js (allowed).
FAIL item r4-1 (law 3 / MAIN rule 4 «a miss shows what she loses»; same family as r3-1). She accuses the sitting Hoàng hậu herself (chTo → "accuse", Hoàng thượng judges) and fails. j8:184 adds `if(rkOf(t)>=7) punish(a,"tố hụt Hoàng hậu, phạm thượng",2)` on top of chFailAp + phản tọa. Probe (Fold, S rank 5, 4 vp pieces on the Hoàng hậu, roll lost): her real change was Danh 28 → 17 (−11) and Đức 30 → 24 (−6). The «Tố hụt» line says only «Mất: Đức -3, Danh -8, … ; phản tọa tội nhẹ: ngươi bị phạt bổng 20 lượng». The phạm thượng punishment and its numbers are not named, and the line's totals do not match what fell. Fix: name every loss that really fell on the miss (the phạm thượng punishment with its real numbers, and the phản tọa's real items), ideally from the measured before/after as in r3-1 for the stats. Add a test cell «accuse the Hoàng hậu, miss» on both devices.
Side note (not blocking): ACCT.last says «… thù -20 …» while the logged line says «… oán ngươi +12 …» (a later rewrite of the same line), so tests reading ACCT.last do not see the shown words; prefer asserting on the log line.
