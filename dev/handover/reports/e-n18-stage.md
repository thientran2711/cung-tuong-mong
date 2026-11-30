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

## 2. DONE — sắc phong scene (review/e-n18-stage d73c90ab)
Code: `dev/build/jsrvsp.js` (new, wired after jselxsc in assemble.py), test `dev/test/srvsp-scene.js` (Fold 755x1000 + iPad 1180x820: ALL PASS, 0 page errors).
Flow: srvRise (rule untouched) → her figure captured pre-rise → kitScene on img/ev-cung-nu.webp: eunuch (S.court.ped) reads the edict, she answers, each REAL maid of the mistress's household (2 Fold / 3 iPad) reacts by nết quality (qv: trung joy, tham envy, nhat fear, lanh cool, chuyen talk), the real mistress by S.tin (≥60 warm, else cold = the old card's split), then a «Tin sắc phong» kit news box (kitNewsRankRow rows: her, mistress, each maid with her reaction), then kitKnowMany («Ta biết thêm N điều»: who is glad/envious), then the held kitEdict chip, then the old Thánh chỉ card. Bots/__srvspNo skip → old behaviour. Numbers: BAL.srvsp. No roll, no odds, no %.
Shots looked at (scratch, not committed): Fold + iPad edict line, maid line, news box, edict chip. Words pass through dlgsVp (POV «ta»).
Findings: pre-existing card wording «cung nữ Đáp ứng <Tên> được phong Đáp ứng» (rank chip glued before the name in the Thánh chỉ card) — not touched, FOR D/B.
kit-std-scan (REPORT_ONLY): FAIL 16 (2 rules) on the whole page; the scan does not reach this scene (it reported «scene not reached»); compare with kit-std-baseline.json — not attributed to this work, not verified against main.
Not run: act-audit (no act button changed; only the srvRise door gets a display layer), btn-count path.js (no button added). Old saves: nothing persisted.
ART REQUEST → FOREMAN_C_STATUS: srv-sacphong courtyard bg + kneeling pose in maid clothes (4 age bands); today placeholder ev-cung-nu + standing figures.

## 3. DONE — toilette MOCK-STAGE (OD L2277–2280)
Mock = review/mock-stage v3.5 code (`dev/mock-stage/m3.js`, throwaway, NOT landed, NOT on my branch), re-run on current main (a2e40e74) with MKROOT/MKOUT. Row-by-row on both devices:
- L2277(1) hub: figure on the right of the room (iPad, empty floor right of the mirror) ✔; props bàn «Điểm trang» + gương «Thay xiêm y» left/centre ✔.
- (2) person scale = the standard stage figure height, matches room (Fold shot: she stands beside the table, head below mirror top) ✔.
- (3) «Thay xiêm y»: figure stays RIGHT, picker panel (real kit item grid + equipped/Xa xỉ detail) LEFT ✔ (iPad f4).
- (4) «Điểm trang»: ONLY her face in the mirror (real makeup canvas), no body figure ✔ (Fold f5; the big caption is the real mini-game instruction).
- L2278 no gold outline: only the two name labels, no frame, invisible tap zones, no ring on tap ✔.
- L2280 (24/11 00:40Z) Fold: figure in the MIDDLE of the room ✔ (Fold f2), iPad stays right ✔.
Shots m3-f2/f4/f5 × fold/ipad looked at; files in session scratch only (shots rule).

## 4. HANDOVER: none needed, worker finished at ~30 % context.
