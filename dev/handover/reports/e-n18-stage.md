# E-N18-STAGE — sắc phong stage scene (cung nữ raised) + toilette room MOCK-STAGE (Foreman E c4, 30/11)
Session session_018GAZkAn39E1q9s9K1sdDsg · depth 6 (lineage.depth, limit 8) · START_CTX ~0 % (context_usage read 0 of 1 000 000; own estimate ≈ 1 %).
PRIORITY #1 CHECK: OD 39 | ledger 4 | claims 8 | main 15 (kitScene §93, kitDialogue §95, kitEdict j93, srvRise j42:459, selection scene jselxsc — cnv excluded jselxday.js:28) | review/* 3 (mock-stage 92e8f54f = toilette mock v3.5, toilette, toilette-r6) | archive 200.
KIT CHECK: reuses kitScene.open/fig/show/close (§93.1-2), kitDlgBox (§93.3), kitDialogue.play + kitScene.light (§95), kitNameTagBox (§93.5), kitNewsRankRow/List (§93.6), kitKnowMany (§42.3), kitEdict (j93), kitName, kitNotice; no private plaque/card/button. Checklist: dev/kit/KIT_CHECKLIST.md.

## 1. BEFORE → AFTER TABLE (posted before code)
OWNER ROW OD ~22:35Z 23/11 (MAIN 113): cnv = «a SẮC PHONG scene on the same stage (narrator ma ma; the eunuch reads the edict at the maids' quarters, she kneels; the other maids react by nết — envy, joy) + the kit news of who now knows; the rank comes from the existing promotion rule, no exam».
| Beat | BEFORE (origin/main a2e40e74) | AFTER (review/e-n18-stage) |
|---|---|---|
| Rise trigger | `srvRise(why)` (j42) sets state, pushes ONE «Thánh chỉ» card (Tạ ơn) and `kmDiff` fires `kitEdict({from:-1})` over it | same rule (rank, Sủng, Bạc, old master untouched); a stage scene plays FIRST, then the existing edict chip, then the existing card |
| Scene | none | `kitScene` on existing art `img/ev-cung-nu.webp` (placeholder, ART REQUEST to C): Tổng quản/Nội vụ eunuch figure centre reads the edict (typewriter), she stands in front, 2–3 REAL maids of her mistress's household + the mistress stand beside |
| Maids' reaction | none | each real maid reacts by her nết quality (loyal → joy, greed → envy, timid → fear, sharp → cool, talk → whispers); spotlight on the speaker; mistress by `S.tin` (≥ BAL.eff… same split as today's card) |
| News | none | one kit notice (`kitKnowMany`) «Ta biết thêm N điều»: who is glad, who envies (facts she learns) + `kitNewsRankRow` row of her new rank in the scene's last box |
| Numbers | — | BAL.srvsp (max maids shown, sizes) in BAL, no typed number in text (law 4); no %, no odds (law 7: no roll here, nothing to price) |
| Skip | — | tap = next line; calm/reduced motion = lines at once; bots / tests (`__bot`, `__srvspNo`) skip the scene → old behaviour |
| Toilette | MOCK-STAGE v3.5 on review/mock-stage (throwaway) | re-run on current main, checked row by row against OD L2277–2280 (see §3) |
