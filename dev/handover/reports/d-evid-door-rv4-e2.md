# RV-E2-26 — review/d-evid-door 97ec6aeb (E2-EVID-DOOR-4, fix round of RV-E2-23 FAIL 1; author worker session_01DgYSWoshJ3e7sQ9WE9x8vg) — reviewer session_01DgYSWoozZCrFs9HihuLJrg (coordinator FOREMAN E2 c3 session_01DgYSWm6eLUGEUK9U7eZ6fw)

PRIORITY #1 CHECK: OD law 3 (OD 18/11 ~09:20Z, 30/11 ~01:24Z) + Vu oan rulings (L2934/L2935) in reports/d-evid-door.md | main none (unit not LIVE; origin/main now d127a760) | review/* d-evid-door 97ec6aeb (this unit), d-evid-door-rv3-e2 0c850e3e (old base), lc51-b 45bbdf7c (moved on from 5c674f50, still NOT in main) | claims E2-EVID-DOOR-4 RV READY, RV-E2-26 = me. Read in full: E2-RV-COMMON, START_CORE (★18 laws), START_WORKER, START_REVIEWER, REVIEWER.txt, d-evid-door-rv3-e2.md, d-evid-door.md § E2-EVID-DOOR-4.
KIT CHECK: reuses DOOR P16 (jone TIER), PEND.door / dbask / wdframe / vuoan option rows, j70 ch70 rows, j79 kitEvidencePanel (kaRows, button.opt) — dev/kit/KIT_CHECKLIST.md; kit-std-scan gate (96-kit-std-scan.sh, Fold + iPad, SUBS=0) on the merge: total 6 (X06 4 · X08 2) vs baseline 28 → PASS. Fix diff 0c850e3e..97ec6aeb = 5 text lines in jevdoor / j70 / jevtrade / jdback / j92 + tests; 0 style / class / % added.
Size BIG, opus. Depth 4, START_CTX ~4 %.

## VERDICT: PASS 4a3dc3f2 ★ LAND READY (with / after review/lc51-b)
review/d-evid-door-rv4-e2 **4a3dc3f2** = review/d-evid-door 97ec6aeb + review/lc51-b **45bbdf7c** (latest) + origin/main **d127a760** (latest); origin/main is its ancestor.

## MERGE
- 97ec6aeb + lc51-b 45bbdf7c: only index.html / sw.js (built) in conflict → rebuilt.
- + origin/main d127a760 (LD-1 bundle-3: d-notice-fix + voice-sieve): assemble.py = branch order (jevtrade / jdback / jevdoor after jone, jaccp / jacct) + main's new `jnseq.js` at the end; jtruth.js = branch's ONE «Minh oan» (best road auto-picked, tried road named) + main's voice-sieve intro line («Cung Chính ti lục tẩm cung … kspGoi() …») — the only line main changed there; index.html / sw.js rebuilt (build_site.sh). Everything else auto-merged.

## RV-E2-23 FAIL 1 — re-checked on the RENDERED card (my own probe + shots, not only the author's scan)
- P16 «Vu oan» (her), Fold 755x1000 + iPad 1180x820, hint level 0 and 2: Nhẹ «TỐN 2 khắc·Đức 2 · THÀNH nắm thêm hai chứng cứ về nàng ta (mức nhẹ)[, tin cậy <cung nữ> +++] · KÈM … · BẠI lộ: ta mang tội vu oan giá họa (tội vừa)» + Khó lường; Vừa «Đức 4·Bạc 30 … (mức vừa) và một nhân chứng mua được» + Hiểm; Nặng «Đức 6·Bạc 60 … (mức nặng) và một nhân chứng mua được» + Mong manh. No «chẳng được gì», no duplicate, no « · » inside a gain. With no free runner Vừa / Nặng show locked with «CẦN ✗ cài đồ / thư mạo bút tích / mua người khai», Nhẹ still names its gain. **FIXED.**
- start70(v,"frame") opens that same P16 card in one tap (no chain). j70 «Lời cảnh báo» row «Vu oan nàng trước» Được = «nắm thêm chứng cứ về nàng ta (chọn mức Nhẹ, Vừa hay Nặng)».
- evid-card-scan.js on the merge: Fold ALL PASS · iPad ALL PASS, 0 page errors. Rows read by me: PEND.vuoan / wdframe Minh oan (NPC → her) name «kẻ vu oan / giá họa bị lộ»; dbask Nhận đổi / Không bán / Không đổi now «nàng ta mất một món đang nắm về ta» / «vẫn nắm bốn chứng cứ về nàng ta» (the old fake «Chứng cứ +» is gone); P11 L2 Mua / Bán / Đổi right; the result after her tap names the letter, the pieces, the tier and the witness.

## Laws touched
- Law 1 ✓ she ↔ NPC (P16 her / PEND.vuoan + wdframe NPC → her; NPC mind lands vovua / vonang — evid-door #1 PASS; NPC Minh oan finds and burns the letter — #4 PASS).
- Law 2 ✓ one flat set of three tiers, one level, one tap; cost and gain rise by tier (Đức 2/4/6, Bạc 0/30/60; mức nhẹ/vừa/nặng + witness). Note: BẠI is «tội vừa» on all three tiers — this is the standing RV-E2-18 ask «door-tier words vs case tier» (with MAIN, law 16/17 — not re-asked, not a FAIL here).
- Law 3 ✓ (above). Law 4 ✓ one-core-guard / -text / -khac / -bind / -text-rule PASS; numbers print BAL. Law 6 ✓ real letter item, real bought servant, Minh oan can fail. Law 7 ✓ odds words only, no %. Law 9 ✓ data only, kit scan 6 ≤ 28. Law 11 ✓ whole family scanned on the rendered face (author's before/after table confirmed by my rows). Law 12 ✓ shots below.

## Checks (merge 4a3dc3f2, built root index.html)
- evid-card-scan Fold + iPad ALL PASS · evid-door Fold + iPad ALL PASS · dback ALL PASS · evid-trade.test 0 fail · charge-smoke 0 fail, 0 page errors.
- QUICKCHECK (node dev/tools/quickcheck.js, new = this merge, old = origin/main d127a760 index.html, interleaved 3 + 3): **QUICKCHECK PASS** · open 2082 ms · **OLD SAVE OK** · medians new/live render 271/253 ms, tab 643/514 ms, buổi 1945/1994 ms, tasks>200 43/35. The tab gap is the lc51-b part (author saw 574/505 on the old base; this fix is text only) — watch it at the lc51-b landing.
- Shots (scratch only, looked at, deleted): p16 lv0 / lv2 Fold 755x1000 + iPad 1180x820, j70 → P16 Fold + iPad. No overflow, no cut text, 0 page errors. Card-art slots read «Đang thỉnh tranh…» under file:// (CDN not fetched) — not this unit.

## LAND ROUTE (FOREMAN D / LD-1 / MAIN)
Land review/d-evid-door-rv4-e2 **4a3dc3f2** — it already carries review/lc51-b 45bbdf7c, so it lands only WITH or AFTER lc51-b (lc51-b needs its own PASS). If main moves first: re-merge main (expect assemble.py list + jtruth intro line + built files only).

## FOR MAIN asks
RV-E2-18 / RV-E2-23 asks stand unchanged (door-tier words vs case tier, tử tội roads, tieuhuy fold, witness rank plus, find-ability, «Bán» odds word, Pixi error) — not decided here (law 16). Side note (not this unit): the j70 «Lời cảnh báo» card already on LIVE has 5 act rows + «Để sau» at one level (law 2 «at most three») — for D-CHAIN / the whole-game law-2 audit.
