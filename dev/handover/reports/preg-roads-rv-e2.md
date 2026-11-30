# RV-E2-6 — review of review/preg-roads @ 35572c6e (BIG: rules + BAL + save)

PRIORITY #1 CHECK ('preg-roads|chăm thai|khi quân|bí mật cha|giấu thai|conc-up|misX|an thai'): brief line present (OD 6 | ledger 0 | claims 2 | main 15 | review/* 5 | archive 0); author report line present (OD 7 | main 15 | review/* 0); git grep LIVE 93b74df9 + review/conc-up3 + review/e-n3-thai: «ngự y chăm thai» / kq / pgRd exist only on this branch; E-N3-THAI d140ee58 builds the overlapping «Giữ thai» set (see F2). Reused: j75 pregCard, jthaiy, j70 route «ty», jcharge, j22 affairMonth, j78 facts, jcycle cyKnows, jact2 HSD door.
KIT CHECK: reuses the event-card option hand (kaRows Tốn / Được / Mất / Kèm, showOut), the Hành sự act card + jact2 HSD door, the j19 HUD chip c(), chanceW (kit kèm-risk ladder). No new kit part, no private CSS. Checklist dev/kit/KIT_CHECKLIST.md. KIT-STD-SCAN REPORT_ONLY (Fold + iPad): branch 16 (2 rules) vs LIVE 20 (3 rules), same run box — no new hit.

Reviewer: RV-E2-6 session_01DgYSWmnJZDbaNTURH3UYYT (opus), coordinator FOREMAN E2 session_01DgYSWnN256CtZ3tqnKQQ9j. Author: PREG-ROADS session_018GAZkCUDdUMEkM5wAYV5Y1 (archived). Sibling: RV-E2-7 (conc-up3).

## VERDICT: PASS a97a240c (review/preg-roads-rv-e2; descendant of LIVE origin/main fc86f259) — ★ LANDS ONLY WITH THE e-n3-thai FIX
Foreman E2 decision 07:37Z: e-n3-thai stacks on preg-roads and folds «Xin ngự y chăm thai» into the «Giữ thai» set as its Vừa variant with ONE chest-search point; preg-roads + e-n3-thai land TOGETHER (fixer E2-N3-THAI-3 session_01DgYSWnjYdV5h8Zd4Hdnuru, re-review RV-E2-9). preg-roads alone on LIVE is law-clean after the 3 reviewer fixes; do NOT land it ahead of e-n3-thai.

Review branch: review/preg-roads-rv-e2 = LIVE 93b74df9 + merge of 35572c6e (clean) + 3 reviewer fixes + re-merge of LIVE fc86f259 (conflicts: assemble.py list = LIVE list + jpregroads last; index.html / sw.js built-only) + rebuild. Suite re-run on a97a240c: preg-roads / preg-card / preg-seq / preg-due / charge-smoke / accuse-ready / punish-tier / charge-followups / npc-purpose-scan all PASS.

## Reviewer fixes (small, on review/preg-roads-rv-e2)
1. LAW 2 — «Xin ngự y chăm thai» (new Hành sự act, j2 deal) sat loose outside its matter's door. Now in the jact2 HSD «An thai» door (m: /^Xin ngự y chăm thai$/; line «Uống thuốc an thai, báo tin có thai, hay xin ngự y chăm thai.»). The door holds at most 2 at once (Báo tin only while hidden, chăm thai only once known) — one flat set.
2. LAW 3 — the care Kèm/Mất risk «ông bị mua chuộc thì thai dễ sảy (khả năng …)» is a MONTHLY roll (BAL.pgRd.care.buyP) but did not say so → «(khả năng … mỗi tháng)», like the Giấu row. Fold + iPad plates re-shot: fits (iPad Nặng plate still holds; shots looked at).
3. QUICKCHECK GATE — npc-purpose-scan FAILED on the branch («j22.js:63 done-text not found»: the «giữ bí mật cha» gate inserted kn(S) into the G1 taimat row). The row still calls npcWhy (goal source unchanged) → registry dev/test/npc-purpose-rows.json done-text updated; scan PASS 419 rows.

## Laws touched
- Law 1 two-way: PASS — NPCs hire care (npcP), rivals buy anyone's physician (her too via her own j70 «Hại thai» route ty), kq found both ways (her Tai mắt on NPC; NPC finders on her; belly → most hostile incl. her), father secret for every consort (j78 fact + j22 kn gate on NPC rows).
- Law 2 one flat set: PASS after fix 1 — card «Báo hay giấu thai» = Nhẹ Giấu · Vừa Báo tin · Nặng Báo tin + ngự y (Tốn bạc), cost and result rise by tier; Nặng road = ONE BUTTON, MANY REAL RESULTS (each honest visit picks one of an thai / bồi bổ Sức / finds a xạ hương gift → tang vật); no chain, ≤2 taps.
- Law 3: PASS after fix 2 — Tốn bạc (real number), Được (risk «còn một nửa»), Mất/Kèm with odds word; after: log names the physician, the halving and the visit result with real numbers («Sức a → b», «N chứng cứ»). See F4.
- Law 4 BAL: PASS — BAL.pgRd (care/kq/father) + BAL.charge.C.kq / deed / w in jbal2; no typed numbers in jpregroads (costM × BAL.thy.cost[rank], riskX/badX/buyP/buyBac/npcP/seeP/seeCap/suc/taintEv/bellyP/ev).
- Law 6 real: PASS — a; kq proof only when someone really found the pregnancy (leak note, Thái y viện, book reader cyKnowMe, belly, her Tai mắt); bought physician leaves a real «tycare» deed (Mưu hại) on the buyer; b: the physician is S.court.ty (named when hired, k61Know); c: see F5.
- Law 7: PASS — odds via chanceW / chanceLo (kit ladder), no %.
- Law 9 kit: PASS — no private part (KIT CHECK above).
- Law 11 group: the j22 secret gate is applied to her row AND the NPC rows (foes + her watcher) — whole group.
- Law 12: preg-roads.js real taps Fold 755x1000 + iPad 1180x820 PASS; shots looked at (ipad-care / fold-care / hide / after): plates not cut, Tốn Bạc 24 / 40 by rank, no overflow.
- Old save: quickcheck step 2 (LIVE save → new build loads + plays a buổi) — PASS (LIVE save loads, name kept, 1 buổi played, 0 errors). New fields (pgCare, pgAnn, pgHW, kqBy, fsBy) are lazy/optional.
- Perf: quickcheck interleaved A/B vs CURRENT origin/main 93b74df9 (MAIN 213 05:28Z rule) — render / tab / buổi medians PASS; tasks>200 noise-bound. Run A (5+5, quickcheck.sh): render 341/332 · tab 703/717 · buổi 4519/2964 (FAIL by noise: new runs 1.9–6.4 s) · tasks>200 77/90. Run B (8+8, quickcheck.js alone, quiet box): render 308/308 · tab 698/650 · buổi 2539/2398 PASS · tasks>200 78/44 (LIVE runs 25–99). Pooled 13+13: buổi 2539/2525, tasks>200 72/56 (+29 %, under the 30 % line). Branch adds no per-render work beyond one HUD-chip check; its hooks are monthly. Lander: re-run the A/B on the final stack (with e-n3-thai). Core gate look-family FAIL 1 (Fold «Tâm trạng · Ngươi» ✕ tap) fails identically on LIVE = pre-existing..

## Tests (on review/preg-roads-rv-e2)
preg-roads PASS · preg-card PASS · preg-seq PASS · preg-due PASS · charge-smoke PASS · accuse-ready PASS · punish-tier ALL PASS · charge-followups ALL PASS · kk87b-thaiy-scan 0 fails · npc-purpose-scan PASS 419 (after fix 3) · thaiy.js 16–18/34 on BOTH LIVE and branch (same pre-existing failures; one row flaky either way) · cycle.js / cycle-roll.js harness not runnable here (author note; pre-existing).

## Combined pregnancy stack (MAIN 214: LIVE + preg-roads + conc-up3; E-N3-THAI still in work)
Merge LIVE 93b74df9 + preg-roads + conc-up3 c3df7401: CLEAN (conc-up3 touches only jbal2 BAL.mort/BAL.nt, jcycle fert, tests). preg-roads / preg-card / preg-seq / preg-due PASS on the stack.
Miscarriage per pregnancy (in-page sim, real j8 pregMonthP + jpregroads, 3000 pregnancies per cell, Sức 80, birth stubbed; script kept at /home/user/wt/prr-sim/mis.js):

| road | misX .62 (LIVE) | misX 1.5 (conc-up3) |
|---|---|---|
| no protection | 18.9 % | 40.9 % |
| An thai every month | 11.1 % | 25.7 % |
| Ngự y chăm thai (honest) | 9.8 % | 23.9 % |
| chăm thai + its monthly visit pool | 7.3 % | 18.4 % |
| chăm thai BOUGHT (× badX 1.5) | 28.6 % | 57.5 % |

An thai and chăm thai stack (× .25). conc-up3's jbal2 comment says misX 1.5 ≈ «1 in 3 pregnancies lost» — measured ≈ 4 in 10 unprotected (sent to RV-E2-7).

## FOLLOW-UPS (not FAILs of this branch)
- F1 (cross-foreman, Foreman D / D-EVID-DOOR / EVID-TRADE seat): OD L2934 + owner «Ok» 30/11 06:21Z = 3 evidence pools. «Khi quân giấu thai» (BAL.charge.C.kq) must map to the Vừa pool (deed hidepreg → Vừa; tycare → Nặng). This branch already gives kq tier «vua» and only calls deedOnce / evA / chNeed(p,"kq") / chTierN — two call sites to retarget. The branch does NOT break L2934 (it predates the rework and uses the one charge pipeline).
- F2 (stack with review/e-n3-thai d140ee58): E-N3-THAI turns P3C.anthai into the «Giữ thai» set An thai · Canh giữ long thai · Xin che chở long thai (Hành sự + Thái y pop-up). With preg-roads the one matter «giữ thai» shows 4 roads → law 2 breach at the stack. Whichever lands SECOND folds «Xin ngự y chăm thai» into that set (e.g. as its Nặng, or merged with «Xin che chở» if the same result kind) — MAIN / Foreman E2 decide. E2-N3-THAI-2 session is inactive (send_message refused) → routed via Foreman E2.
- F3 (RV-E2-7): the «1 in 3» claim in conc-up3 vs 41 % measured.
- F4 (law 3, KIT REQUEST already filed by PREG-CARD): the Nặng plate names the main Được but not the visit pool (an thai / bồi bổ / tang vật); the iPad lift plate has ~0 px spare — needs the plate-height kit request before more words.
- F5 (law 6c, whole game, pre-existing): a found tainted gift is spliced out of the inventory as «tang vật» (same as LIVE j8:666) — the object is not stored anywhere traceable; the father's «tín vật, thư từ» are still the count m.letters (author note).
- F6 (RV-E2-7 bot, conc-bot Sủng 60, 5 lives): on the stack her losses 0.88/yr vs 0.43 conc-up3 alone; the bot takes the first option on «Báo hay giấu thai» = Giấu (no care, no an thai). preg-roads changes miscarriage only through pgCareX (×1 without care), so this is bot path / noise — re-check in the joint bot run with e-n3-thai.

Shots (scratch only, never git): /home/user/wt/prr-shots/pr2 (fold/ipad hide · care · after) — looked at. No CDN review folder used.
