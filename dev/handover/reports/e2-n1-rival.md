# E2-N1-RIVAL — area (a) Hoàng hậu + rival pop-ups and chests: one flat set per matter (law 2)

PRIORITY #1 CHECK: OD law 2/3 (27/11 ~00:46Z, 30/11 01:24Z–01:41Z) + OD L2897 (variants kept, auto-pick best for her) | main a2e40e74 jdoor.js:195-235 (J2 rows P5–P14), jone.js (tier mode, pick, NPC haOpts0), jdf.js:96-160 (card / DOOR.more), j2.js:205-206 + jration.js:177 (chest plain buttons) | review/* review/talk-merge a6372bc8 (TALK-MERGE: Kết thân / Cầu xin / Chơi sets — STACKED ON, not redone), review/d-accuse-tier (Tố cáo, not touched), review/d-back (not touched) | claims: E2-N1-RIVAL only (CLAIMS.md 05:44Z).
KIT CHECK: reuses the pop-up plaque/option (kpk-b / ka from talkOpts), the talk-merge «<việc> · <tier>» title (TS.title), the ONE face line (optLine + tonx). No new part.
START_CTX ≈ 4 % (own estimate; get_session not read). Worker: E2 opens a successor if needed.
Branch: review/e2-n1-rival = review/talk-merge a6372bc8 + merge LIVE a2e40e74 (commit 3668fee2: assemble list = LIVE + jtalkset.js).

## 1. Before → after TABLE (live probe on 3668fee2, scenarios cao / hh / con, rival pop-up · HH pop-up · chest «Rương của …»)

«now» = what the pop-up shows today (probe `n1-scratch/probe.js`, talkOpts after every fold). «taps in pop-up» = taps after the pop-up is open.
Every after-button: tap = the BEST variant for her now inside that tier (best odds word, tie → seeded rotation, never heavier than the tier — OD L2897); face = that variant's own Tốn / Được / Mất + odds + «ra một trong: …» (the tier's other variants); result names the variant (ONE.runM log «<set> · <tier>: <variant>»).

| matter | buttons now (nested) | taps in pop-up now | after (flat, ≤3) | variants kept per tier | taps after | owner |
|---|---|---|---|---|---|---|
| Kết thân | Trò chuyện · Giúp đỡ nàng · Tặng quà (+ Kết giao when open) | 1 | unchanged | — | 1 | TALK-MERGE (not touched) |
| Cầu xin (HH) | Mượn/Xin son phấn · Nhờ giúp đỡ · Xin HH che chở | 1 | unchanged | — | 1 | TALK-MERGE |
| Chơi | Cùng chơi · Thách đấu | 1 | unchanged | — | 1 | TALK-MERGE |
| **Làm nhục** (her Danh −, she is shamed) | 2 doors: «Khiêu khích» (card: nhẹ Khoe quà ngự ban · vừa Khiêu khích, Trút giận · nặng Hạ nhục) + «Ra uy» (card: nhẹ Tát · vừa Phạt quỳ) = 2 + 6 | 2 | **Làm nhục · nhẹ · vừa · nặng** (P14 folds into P6) | nhẹ Khoe quà ngự ban, Tát · vừa Khiêu khích, Trút giận, Phạt quỳ · nặng Hạ nhục | 1 | this seat |
| **Dò la** (Chứng cứ) | rival: «Dò la» one-tap (Thử lòng / Dò la / Nghe lén, all nhẹ) · chest: «Dò la» card (nhẹ Dò la · vừa Mua chuộc cung nữ · nặng Sai cung nữ thân tín lấy lòng) + plain «Lục rương tìm chứng cứ» | 1–2 | **Dò la · nhẹ · vừa · nặng** | nhẹ Thử lòng, Dò la, Nghe lén câu chuyện · vừa Mua chuộc cung nữ · nặng Sai cung nữ thân tín lấy lòng, **Lục rương tìm chứng cứ** (folded in, v2.1) | 1 | this seat |
| Mặc cả chứng cứ | KEEP card (she picks what to do with the proof, MAIN 168 keep-choice) | 2 | unchanged | — | 2 | keep ruling |
| **Hạ uy thế** (her Danh/Đức −) | rival: card (nhẹ Tung tin đồn, Rút thẻ bài, Ly gián, Nhờ ơn người quen rút thẻ bài · vừa Vu oan · nặng Xin HH giáng) · chest: card (+ vừa Cài đồ vào rương, Giá họa trộm đồ) + plain «Cài đồ vào rương nàng» | 2 | **Hạ uy thế · nhẹ · vừa · nặng** | nhẹ Tung tin đồn, Rút thẻ bài, Nhờ ơn người quen rút thẻ bài, Ly gián · vừa Vu oan, Cài đồ vào rương, **Cài đồ vào rương nàng** (folded in; twin of a:plant, done on the spot), Giá họa trộm đồ · nặng Xin HH giáng | 1 | this seat |
| Tố cáo | KEEP card | 2 | unchanged | — | 2 | Foreman D (d-accuse-tier) |
| **Hãm hại** (her Sức / Sắc −) | card: rival nhẹ Ngáng chân, Hắt nước, Hắt trà, Quạt mực · nặng Hạ độc, Đẩy xuống hồ sen; chest vừa Bỏ phấn lạ, Thả thú dữ, Hủy dung · nặng Hạ độc, Hạ độc dần, Tặng quà ăn có độc. Each row = RANDOM member | 2 | **Hãm hại · nhẹ · vừa · nặng** | all kept as variants; pick = best for her (no random) | 1 | this seat |
| **Hại hoàng tự** | card: nhẹ Phá việc học · nặng Đẩy con nàng xuống hồ; chest nặng Bỏ xạ hương, Mua chuộc bà đỡ | 2 | **Hại hoàng tự · nhẹ · nặng** | kept | 1 | this seat |
| **Lấy của** | rival: one-tap (Ép nộp của, Giật y phục); chest: card (nhẹ Sai người lấy trộm đồ, Sai cung nữ thân tín lấy đồ, Giật y phục, Hại / Trộm thú nuôi · nặng Phóng hỏa kho đồ) + plain «Lấy trộm son phấn» | 1–2 | **Lấy của · nhẹ · nặng** | nhẹ + **Lấy trộm son phấn** (folded in) · nặng Phóng hỏa kho đồ | 1 | this seat |
| **Trừng phạt** (she is HH: Quyền HH) | card: nhẹ Khất bổng lộc · vừa Tịch thu vô cớ, Xin bế con nàng về nuôi · nặng Xử tội | 2 | **Trừng phạt · nhẹ · vừa · nặng** | kept | 1 | this seat |
| Ban thưởng · Tha tội | one-tap each (opposite result) | 1 | unchanged | — | 1 | — |
| Thỉnh an (HH) | 1 | 1 | unchanged | — | 1 | — |

Count, rival pop-up (cao): now 15 buttons + 17 nested rows = 32 choices; after ≈ 22 flat buttons, 0 nested except the 2 KEEP cards (Tố cáo, Mặc cả). Chest: now 10 + 22 nested → ≈ 13 flat. No feature cut: every member stays a real variant.

Law 1 (two-way): an NPC's harm options are already grouped per door + tier (jone haOpts0); the pick inside a group becomes the variant best for HER (the NPC: highest u, tie → seeded), not random. «Tát» / «Phạt quỳ» deeds of an NPC now sit in «Làm nhục» (DOOR.ofId reads the merged row).
Law 4: no number typed; tiers are the rows' own (BAL.charge tiers / the old P6 / P14 / P13 tables); the 3 folded chest buttons keep their own odds, costs, results.

## 2. Open item for E2 / MAIN — ANSWERED (E2 05:57Z: OD L2838 reach tags GẦN / XA / QUA NGƯỜI; no owner question)
- **Plots ≤ 2 taps from HOME** (brief, OD 30/11 01:41Z) vs **OD 27/11 ~00:32Z / ~00:42Z** («Hậu cung = info only; acts only by MEETING the person … PERSON-bound acts only face to face»; the card holds only Tìm gặp + Ghé cung — seen live). This seat removes the inner tier card (−1 tap: pop-up › button). From HOME it stays: Hậu cung › Tìm gặp / Ghé cung (walk) › tap her › button = 4 when she is found. Reaching ≤ 2 from home needs a remote plot entry, which overturns the 27/11 ruling (law 16: ask her). Proposal for MAIN to ask: a «Âm mưu» row on the consort card = only the plots that need no face-to-face (send a servant: Tung tin đồn, Dò la vừa/nặng, Lấy của nhẹ), each priced with its walk/servant. Not built here.
  → follow-up: L2838 ring/Hành sự reach for XA / QUA NGƯỜI acts belongs to the HC-RING audit (MAIN) / seat (c); this seat adds no ring code. The flat sets here are what that ring can show.

## 3. DONE on review/e2-n1-rival 4c724f40 (stack: talk-merge a6372bc8 + LIVE a2e40e74 at 3668fee2)
Code (jone.js + jtalkset.js only; no number typed, no kit part made):
- `ONE.FLAT` = P5 P6 P7 P8 P9 P10 P13 in rival / hh / chest pop-ups: the tier card is gone; each door = up to 3 flat buttons «<việc> · nhẹ|vừa|nặng» (talk-merge title form), adjacent nhẹ→vừa→nặng (jtalkset sets fP*); each face = the variant its tap WILL run (its own odds + Tốn/Được/Mất line, costX for the other variants' costs); locked tier = its own why; the tap = `ONE.go(…, tier)`; log/result line «<set> · <tier>: <variant>».
- harm pick (her doors + deck tier rows) = best odds word among the tier's open variants, tie → seeded rotation (was: equal random). NPC grouped harm option = her highest-u variant, tie seeded (law 1).
- P14 «Ra uy» folded into P6 renamed «Làm nhục» (tiers kept: Tát nhẹ, Phạt quỳ vừa); `DOOR.ofId(a:tat|a:phatquy)` → P6 for her and NPCs.
- chest look-alikes folded in as tier variants: Lục rương tìm chứng cứ → Dò la nặng · Cài đồ vào rương nàng → Hạ uy thế vừa · Lấy trộm son phấn → Lấy của nhẹ. Flat rows are `solo` (a lone member still shows «<việc> · <tier>»).
Tests (Fold 755×1000 harness, 0 page errors each):
- NEW dev/test/e2-n1-rival.js: **ALL PASS** — 291 flat buttons, 196 real taps, 196 results named «<set> · <tier>: <variant>», face variant = ran variant = best word, no tier card / P14 / plain look-alike left, NPC grouped 167.
- dev/test/door-onetap.js (C/D updated: harm = best-for-her, rest «dominated»): **PASS** — 16 791 doors, 270 252 picks, 16 real taps incl. P5 P6 P7 P8 P9 P10 P13; never-picked 4, all dominated (P8 Ly gián, P7 Ngáng chân, hs-thaiy Tĩnh dưỡng, hs-tainghe Đánh cờ).
- dev/test/act-merge-j2.js: base 3668fee2 FAIL 94 → this branch FAIL 74, **0 new FAIL lines** (all remaining = pre-existing on talk-merge/LIVE: T3 «fired «»», T4 petcare/gift/ally not run by NPCs). T5 rival pop-up 12 → 16 buttons (the tiers now visible as flat buttons).
- role-parity / uismoke: see §4.
Overlap notes: D-EVID-DOOR (OD 06:21Z one-button «Vu oan» / «Minh oan» + Chứng cứ door) will pull the framing variants (Vu oan, Cài đồ vào rương [nàng], Giá họa trộm đồ) out of «Hạ uy thế · vừa»; «Mặc cả chứng cứ» / «Tố cáo» untouched here. Stack order: this branch needs talk-merge first (it is stacked on it).

**RV READY sha: 7048800f.**

## 4. r2 (FOREMAN E2 06:12Z / 07:07Z / 07:35Z / 07:40Z) — branch review/e2-n1-rival, base LIVE e4d1082a + talk-merge a6372bc8 (d-accuse-tier NEVER merged)
- «Chứng cứ» side OUT (owned by **D-EVID-DOOR**): Dò la (P5) stays as on LIVE/talk-merge (its own door), «Lục rương tìm chứng cứ» and «Cài đồ vào rương nàng» stay plain buttons, Vu oan / Tố cáo / Mặc cả chứng cứ untouched. ONE.FLAT = P6 P7 P8 P9 P10 P13.
- Law 2 (START_CORE, repeated 30/11 ~07:00Z «ONE BUTTON, MANY REAL RESULTS … read differently each time») + L2897 (favour her): a harm tier picks among her best odds word AND the word just below (never a far worse way), the seed moves with every logged deed (S.logSeq) → the next tap reads another real outcome; the face, painted with the same seed, names the variant the tap runs. NPC (law 1): one of her two most useful variants (u), same seed rule.
- §2 resolved by OD L2838 (reach tags GẦN / XA / QUA NGƯỜI; HC-RING owns the ring/reach table): no code here.

### Tests r2 (Fold 755×1000 harness unless named; 0 page errors in every run)
- dev/test/e2-n1-rival.js: **ALL PASS** — 236 flat buttons · 131 real taps · 131 results named «<set> · <tier>: <variant>» · face = ran · 42 faces changed after a tap (many real results) · NPC grouped 177.
- dev/test/door-onetap.js (harm rule = best word or the one below; C/D/«door word» updated): **PASS** — 15 528 doors, 234 204 picks, 17 real taps incl. P6 P7 P8 P9 P10 P13; members seen 95 / picked 95.
- dev/test/act-merge-j2.js (r1 build): base FAIL 94 → branch FAIL 74, 0 new FAIL lines.
- dev/test/role-parity.test.js (r1 build): branch 25 gap cells = base 3668fee2 25 cells, **0 new** (all pre-existing: maid accuse/gift, staffUp, «Răn dạy» / «Trả về Nội vụ phủ» labels, hh:reward).
- dev/measure/uismoke.js (old save = LIVE e4d1082a index → this build, http server): Fold 755×1000@2 + iPad 1180×820@2 loaded:true, overflowX false, 0 page errors (its «play» still is the asset-download card — harness limit, same as LIVE).
- find-ability (btn-count v2/path.js) NOT re-run (budget order 06:24Z); counted from code: every plot of this area is ONE tap inside her pop-up (was 2: door + tier row).

### BEFORE → AFTER (short list for MAIN 214 → sếp)
| pop-up | before | after | taps inside pop-up |
|---|---|---|---|
| Phi tần | Khiêu khích (3 tầng) + Ra uy (2 tầng) + Hạ uy thế (3) + Hãm hại (2–3) + Hại hoàng tự (2) + Lấy của = 6 cửa, ~15 lựa chọn ẩn | Làm nhục · nhẹ/vừa/nặng · Hạ uy thế · nhẹ/vừa/nặng · Hãm hại · nhẹ/(vừa)/nặng · Hại hoàng tự · nhẹ/nặng · Lấy của · nhẹ — nút phẳng, mỗi nút nói trước cách sẽ ra | 2 → 1 |
| Hoàng hậu (khi nàng là HH: Quyền HH) | Trừng phạt (thẻ 3 tầng) | Trừng phạt · nhẹ/vừa/nặng (phẳng) · Ban thưởng · Tha tội | 2 → 1 |
| Rương của nàng | Hãm hại / Hạ uy thế / Hại hoàng tự / Lấy của (thẻ tầng) + «Lấy trộm son phấn» lẻ | cùng bộ phẳng; «Lấy trộm son phấn» vào Lấy của · nhẹ | 2 → 1 |
Taps from HOME: GẦN plots = Hậu cung › Tìm gặp/Ghé cung › chạm nàng › nút (L2838: XA / QUA NGƯỜI reach = HC-RING).
