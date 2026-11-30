# F-CORE — seat (c) CORE find-ability (nights → pregnancy → plots)

**STATUS (30/11 ~10:05Z): SUPERSEDED — NOT FOR REVIEW.** F ROOT 10 09:27Z: nights + HT company + pregnancy reach are already built in E2 branches (review/e-n2-night-x-twoway-rv-e2 7cbdb392, review/e-n3-thai-rv-e2 01eb0f11; plots flat sets review/e2-n1-rival-rv-e2 0caca6d9). This branch does the same reach changes (law 13 duplicate) and is kept only for its tests (dev/test/f-core.js, dev/test/f-core-real.js + lib/btn2-boot.js), which any lander may reuse. The all-core-acts BEFORE/AFTER list + gaps (G1 plots ≤2 = HC-RING review/hc-ring-r4-rvb1 not landed; G2 E2 pairwise conflicts; G3 flip-card tier set not done) is at the END of dev/handover/FOREMAN_F_STATUS.md (handover 12b74f64).
HANDOVER: none needed (F-CORE stops; no open code). Worktrees removed.

Worker F-CORE session_01UV1SzjHRu2wHXSSGGtApsh · coordinator F ROOT 10 session_01UV1Szh118SyD3tP764hC8K · branch review/f-core (base LIVE 93b74df9).
START_CTX ≈ 5 % (get_session reads 0; own estimate). Roll at 45 %, ceiling 60 %.

PRIORITY #1 CHECK: OD L1479 (16/11 NIGHT RULE FINAL: Tranh sủng / Chặn ngự giá ONLY inside the card-flip card, 10 s) + OD L2914 (30/11 06:05Z MAIN ruling B: no «Đêm nay» pre-pick button; only the dead Chặn ngự giá button jnf.js:74 is removed) + OD L2936 (simplify) + OD 27/11 ~00:32Z (acts only by MEETING the person; Hậu cung card = info + Tìm gặp / Ghé cung) + OD 18/11 ~19:55Z ACT = A PLACE | main jamove.js:91-93, j2.js directActs, jstagehere ACT_PLACE, j21 favorBook, j41 accAsk / j77 «Vào» | review/night-twoway fa917db4 (nights rules), review/preg-roads 35572c6e (Giấu / Báo tin roads), review/kit-tier-rows-r2 398cf863 (Foreman B: plaque face Tốn/Được/Mất = the §v2.4 kit job) | claims none.
KIT CHECK: reuses the Hành sự act card (deck card from the place option, j2 directActs mk), the stage pop-up (curPeople / popIdx), the kit dialog Q card ({t,h}) for the book panel. No new kit part, no CSS. Checklist dev/kit/KIT_CHECKLIST.md.

## What changed (REACH only: same option objects, same BAL cost / odds / result, no rule moved)
1. **Dead «Chặn ngự giá» plaque removed** from the Hoàng thượng pop-up (jamove.js amEmpOpts). It was always grey (ACT.road.ok forced false, jnf.js:74) with a wrong reason. The live branch stays for a parked room (nfParked). The night choice itself stays in the card-flip card (OD L1479, L2914).
2. **Hành sự cards (1 tap from home)**, dealt by name from the place pop-up (j2 directActs mkN):
   - «Xem sổ thị tẩm» (Kính sự phòng only before, ≥6 taps). Its pop-up option SHOWS the book (j21 favorBook run → html); from the card the same book opens as a kit dialog card (law 3).
   - «Hỏi sở thích Hoàng thượng» (Kính sự phòng only, while a like is unknown).
   - «Bài thuốc dễ thụ thai» (Thái y viện only, ≥4 taps; not dealt while pregnant).
   - ACT = A PLACE (jstagehere ACT_PLACE): the three walk her to ksp / tyv; the act price holds the trip (one cost, OD L1907).
3. **«Tìm gặp» Hoàng thượng / «Ghé cung» Thái hậu (Hậu cung card) = the meeting**: when that walk lands her where he / she is, the person's pop-up opens by itself (as the consort «Tìm gặp» already did, j21 seeBtn). A granted «Xin yết kiến» no longer needs the extra «Vào» tap: the card closes itself and its line «Được yết kiến: …» is the pop-up's first line. Arrival cards (Kỳ ngộ, errands) come first; the pop-up opens when they are closed, if she is still there. Refused → the «Bị từ chối» card as before.

## Before / after (real taps from home; Fold 755x1000 + iPad 1180x820)
| core act | before (BTN-COUNT v2.2, LIVE) | after (review/f-core) |
|---|---|---|
| Night choice Tranh sủng / Chặn ngự giá | only the 10-s flip card + a dead grey plaque on HT | the 10-s flip card only (OD L1479 / L2914); dead plaque gone. Tier set (item 2) waits for night-twoway |
| Hối lộ Kính sự phòng | 1 | 1 (unchanged) |
| Xem sổ thị tẩm | ≥6 (Dư đồ › Ty sở › KSP › scene › Tổng quản › tab) | **1** (Hành sự) Fold ✓ iPad ✓ |
| Hỏi sở thích Hoàng thượng | ≥6 | **1** Fold ✓ iPad ✓ |
| Xem sổ nguyệt sự | 1 (Hành sự door) | 1 |
| Hầu chuyện / Hiến nghệ / Dâng lễ vật with HT | 4 (Hậu cung › Tìm gặp roll › «Vào» › tap HT) | **2** (Hậu cung › Tìm gặp on his card → his pop-up opens; «Vào» gone) Fold ✓ iPad ✓; +1 (Chí tôn tab) when Hậu cung was left on another tab; refused roll / he moved = no meeting, as before |
| Cầu tự · Giả mang thai · An thai · Báo tin | 1 | 1 |
| Bài thuốc dễ thụ thai | ≥4 | **1** Fold ✓ iPad ✓ |
| Giấu thai / Báo tin (the real choice) | event card only | owned by PREG-ROADS (3 roads card + Hành sự act) |
| Hãm hại · Hạ uy thế · Hại hoàng tự | 5–6 + tier | NOT CHANGED yet — see open question Q1 |

## Tests (built dev/index.html + site; shots outside git: /home/user/wt/fcore-shots, looked at)
- dev/test/f-core.js (engine) ALL PASS 9/9: book panel with real rows (each consort Sủng + nights, hers); walk to ksp / tyv; Hỏi sở thích pays BAL.ag.cx2.likes.c and learns a like; Bài thuốc = the Thái y viện option (cost, odds, line), S.fert = BAL.ag.cx2.fert.m; not dealt while pregnant; no «Chặn ngự giá» on HT; 7 Tìm gặp HT granted → arrival cards closed → his pop-up, first line «Được yết kiến: …»; old save (no new field) loads and deals.
- dev/test/f-core-real.js (REAL TAPS, host build, Fold 755x1000 + iPad 1180x820): Hành sự 1 tap → «Xem sổ thị tẩm», «Hỏi sở thích Hoàng thượng», «Bài thuốc dễ thụ thai» hit-testable: PASS both devices, every run (4 runs). HT: Hậu cung › Tìm gặp (his card) = 2 taps → pop-up kind emp with Hầu chuyện · Hiến nghệ · Dâng lễ vật, no Chặn ngự giá: PASS Fold + iPad (last run: iPad PASS, Fold harness missed its own tap once — random arrival cards «Kỳ ngộ», reward reveal #kmrew; 0 page errors).
- KIT CHECK scan `REPORT_ONLY=1 node dev/test/kit-std-scan.js dev/index.html`: FAIL 16 (X06 12 · X08 4) = IDENTICAL on LIVE 93b74df9 (same 16: Hậu cung card «Tìm gặp» small line bare odds word, «Trong cung: Chương 1…» ellipsis) → pre-existing, not touched here.
- Stills looked at: Fold Hành sự with the «Bài thuốc dễ thụ thai» card (Cần ✓ 2 khắc · Sức; Tốn 2 khắc · Bạc 40; Thành 3 tháng dễ có thai hơn; Bại; Rất vững) · iPad HT arrival (Kỳ ngộ card on top, pop-up under it).

## Open (for F ROOT 10 / MAIN 214)
- Q1 PLOTS ≤2: OD 27/11 ~00:32Z keeps acts only by MEETING her (Hậu cung card = info + Tìm gặp / Ghé cung). Today: Hậu cung › Phi tần › Tìm gặp (her pop-up opens) › tab Hại người › door = 4–5. Reaching ≤2 needs either a Hành sự plot card (sent people, like «Hối lộ KSP» is sent) or acts on the Hậu cung card — both touch an owner ruling (law 16). Not built; waiting for a ruling.
- Q2 the flip-card tier set (brief item 2) waits for review/night-twoway to land (it rewrites the same card).
- Plaque face Tốn/Được/Mất (§v2.4 kit job) = Foreman B review/kit-tier-rows-r2 398cf863; not built here.
