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
