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

## E2 successor — r3 (worker E2-N1-RIVAL-3, session_01DgYSWkZxNZT3As9u4eCRBY; fixes RV-E2-13 FAIL on 7048800f)
PRIORITY #1 CHECK: OD 5 | ledger 1 | claims 8 | main 15 | review/* review/e2-n1-rival 7048800f + reviewer base review/e2-n1-rival-rv-e2 0caca6d9 | archive 0 (from the order). Reused: kit keeper KIT READY review/kit-tier-rows-r2 78f44451 (plaque face §98.20b kitFaceOf, tier range reader §28.6r kitLineRange) — stacked, no private part.
START_CTX ≈ 3 %. Read: START_CORE ★18 laws, E2-SUCC-3011, E-COMMON-3011, RV-E2-13 review, this report.
**Branch review/e2-n1-rival 22f6a938** = rv base 0caca6d9 (reviewer fix kept: P5 Dò la LIVE equal-chance pick + old seed) + merge LIVE 1570d181 (assemble list = LIVE + jtalkset.js) + merge review/kit-tier-rows-r2 78f44451 (jone.js / jdf.js conflicts: both sides kept — kit door-range face on non-flat tier doors + kitFaceOf duoc/mat on dfActs, beside TALK-MERGE tsw/sort) + r3 fix + rebuilt. Lands after talk-merge and kit-tier-rows-r2 (stacked on both).

### Item 1 (law 3) — FIXED: each flat plaque shows ITS OWN tier only
- jone.js: a flat tier button (`ftier`) gets `kline` = kitLineRange(its tier's POOL lines, note «ra một trong: A, B, C»; one way = its name «(Hạ độc)»): odds word (lowest, «khả năng từ X đến Y» when they differ), Tốn lowest–highest, Được / Mất / hỏng union. The kit optLine wrapper reads `kline`; the WORD-CLEAR-2 door face (`face(d)`) now returns null for `ftier` (it painted the door's whole table on every flat button). Family (law 11): every flat tier door P6 P7 P8 P9 P10 P13 in rival / hh / chest. Talk-merge sets do NOT share that face (their doors are ONE «one»-mode: the face = the picked way's own line, deterministic best-for-her) — checked, not changed.
- POOL = what the tap really draws from (`ONE.pool`: her best odds word + the word just below, same function as pick) — the face never lists a way the pick cannot run. After the tap the result names the variant (ONE.runM log «<set> · <tier>: <variant>», unchanged).
- Rendered (Fold, before → after): «Hãm hại · nhẹ» = «Tốn Nhẹ Hãm hại: 2 khắc, Đức 4 · Nặng Hạ độc: … Bạc 22» (same as «· nặng») → «Rất vững · Tốn 2 khắc · Đức 2 đến 4 · Được áo nàng ta ướt, phấn son lem … · Mất …» + card Ghi chú «ra một trong: Hắt nước, Hắt trà, Quạt mực»; «Hạ uy thế · vừa» → «Mong manh · Tốn 2 khắc · Bạc 0 đến 88 · Được món đồ nằm trong rương nàng ta …», ways «Cài đồ vào rương, Giá họa trộm đồ».
- **KIT REQUEST (plaque note)** — the lifted plaque face (jfocus kitFaceOf) reads odds / Tốn / Được / Mất only and drops the card's Ghi chú row, so the ways' names («ra một trong …», «(Hạ nhục)») show on the card / ⓘ but not on the lifted plaque (Fold 148, iPad 171 plaques). Written at END of FOREMAN_B_STATUS.md; not changed here (law 9).

### Item 2 (law 2) — KIT REQUEST written, jkpick untouched (law 9)
«KIT REQUEST kitPick keeps one Nhẹ/Vừa/Nặng set together, locked tier dimmed in place (talk-merge sets same family)» at END of dev/handover/FOREMAN_B_STATUS.md (handover 78a7f601). Rendered today (Fold): «Làm nhục · nhẹ | Làm nhục · vừa | Mượn son phấn · nhẹ | Nhờ giúp đỡ · vừa | Làm nhục · nặng», chest «Hạ uy thế · nhẹ | · vừa | Dò la | · nặng», hh «Lấy của · nhẹ | Hại hoàng tự · nặng | Lấy của · nặng». Check O1 in the new rendered test (ORDER=1 gates it once KIT READY). send_message to keepers B-KIT-ROWS-4 / -5 failed («resource not found») — FOREMAN E2 please relay.

### Tests r3 (22f6a938 build; one browser at a time — a first parallel try crashed Chromium on memory, rerun alone)
- NEW dev/test/e2-n1-rival-face.js (RENDERED: #popw pop-up → kitPick plaques + the card behind, scenarios dau/cao/hh/con × places × rival/hh/chest × tabs): **ALL PASS** Fold 755×1000: 468 flat plaques, F1 other-tier label/way 0 · F2 names no own way 0 · F3 «ra một trong»/outside pool 0 · F4 Tốn/Được/Mất missing 0 · F5 odds 0; iPad 1180×820: 500 plaques, all 0; 0 page errors. Report-only (KIT): O1 set split 119 / 116, P1 plaque note 148 / 171.
- dev/test/e2-n1-rival.js (B rewritten for r3: face = own tier pool, no other tier's way / label, ran ∈ pool): **ALL PASS** — 288 flat · 173 real taps · 173 results named · NPC grouped 164 · 0 page errors.
- dev/test/door-onetap.js: **PASS** — 15 327 doors, 232 824 picks, 18 real taps incl. P5–P11 P13; members 95 / picked 94, never-picked 2 dominated (hs-tainghe Đánh cờ, hs-thaiy Tĩnh dưỡng); 0 page errors.
- dev/test/role-parity.test.js (alone, ~45 min): 25 gap cells = RV-E2-13 base count 25, same families (up staffUp, maid gift/accuse, hh:judge N-ONLY, t1–t7 / up hh:reward + labels) → **0 new**; riseCore ok; 0 page errors.
- dev/test/act-audit.js scenario hh, Fold (branch vs LIVE 1570d181): 0 page errors both; the area doors read the same families as LIVE (hidden Đức/thiện cảm marks on Hãm hại · nhẹ, Lấy của, Trừng phạt nhẹ, Làm nhục = LIVE Khiêu khích/Ra uy lines); SAI 2 vs 1 = «Hành sự › Đọc sách» / «Xem sổ Kính sự phòng» deck harness «no option» (not an area door, not touched). Runs differ in life/people (branch 170 buttons, LIVE 365: tier-card rows are gone), so no 1:1 count.
- dev/tools/quickcheck.js ×5 interleaved vs LIVE (iPad CPU ×4): open ok · **old save (LIVE → new) ok** · render 344/382 ms, tab 661/734, buổi 2499/2869, tasks>200 median 55/100 → better than LIVE; script FAIL only on the absolute day ceiling (one new run 99 > 72; LIVE runs 83–104) = report-only per MAIN 213 → PASS. Note: playable ms median 58 823 / 48 930 (not gated).
- Shots: not kept (in-game event cards cover the pop-up in the harness); the rendered DOM text of every plaque is checked instead — reviewer to shoot Fold + iPad.

**RV READY review/e2-n1-rival 22f6a938.**

## E2-N1-RIVAL-4 (fixer of RV-E2-19 FAIL on 22f6a938; worker session_01DgYSWoXB2E6NirvHRKJpTD, opened by FOREMAN E2 c2)
PRIORITY #1 CHECK: OD law 3 (START_CORE ★3) + L2897 | main = LIVE origin/main 5b9b9830 | review/e2-n1-rival-rv2-e2 d84d1cf7 (RV-E2-19 base = 22f6a938 + LIVE 016a8c7c) · review/kit-tier-rows-r3 e6b7942b / **r5 181b1092 (posted, keeper B-KIT-ROWS-5)** | claims: E2-N1-RIVAL-4 only. Reused: kitLineRange (§28.6r), kitLineOf, kitFaceOf (§98.20b), the jaccr (4b) «<span class="g">» gain convention — no new kit part, no number typed.
START_CTX ≈ 3 %. **Branch review/e2-n1-rival b15b8e33** = d84d1cf7 + r4 fix + rebuilt (index.html / sw.js). Lands with/after kit-tier-rows r5 (item 2).

### Item 1 (law 3 + law 11) — FIXED: one labelled reader for every flat tier face
Cause (two layers, both data side): (a) a LOCKED tier used the face of its picked way = the raw act text «<way>: <x>» (no thành/hỏng labels), and that way's own kit line was painted as a SHUT card, which files the deed under «Mất» (j63 kaBody drops red Thành pieces on a disabled card → «Không được gì thêm»); (b) an OPEN tier's «thành» piece about the target carries red marks («Sức −−», «Danh nàng −−−»), so the kit sorted it by colour → Mất, Được empty.
Fix (dev/build/jone.js only, the whole family P6 P7 P8 P9 P10 P13 × rival / hh / chest, open one way + open many ways + locked):
- every flat tier face = kitLineRange over its ways' labelled kit lines (open: the pool the tap draws from, note «ra một trong: …» / the one way's name; locked: the tier's own ways, note «gồm: …», the lock and its why unchanged);
- `fLine`: a locked way's line is read as if open (optLine of an unlocked copy) — never its shut-card line;
- `fGain` (ONE.gain): in «thành», the deed piece (first) and every later piece about the target («nàng …») are marked gain (`<span class="g">`, jaccr (4b) convention) so the kit files them under Được; her own cost inside the same piece (thiện cảm / oán) is split off and stays red → Mất; hỏng / kèm untouched.
Rendered after (iPad, dau rival locked «Hãm hại · nhẹ», was «Được không · Mất nàng ta vấp ngã: Danh −− …»): line «tốn: 2 khắc, Đức 4 · thành: nàng vấp ngã: Danh nàng −− (có thai: có thể động thai) [Được] · thiện cảm −−, oán ta ++ [Mất] · hỏng: bị thấy: nàng nắm 1 chứng cứ … · (Ngáng chân)». act-audit card «Làm nhục · vừa» = «THÀNH nàng quỳ phạt: Sức −−, đi lại chậm một tuần · KÈM thiện cảm −−−, nàng oán ngươi ++»; locked «Làm nhục · nặng» = «THÀNH Danh nàng −−».

| scan (dev/test/e2-n1-rival-face.js G0 = Được empty / «không» / «Không được gì thêm» on a flat plaque) | before (d84d1cf7) | after (b15b8e33) |
|---|---|---|
| iPad 1180×820 open plaques | 45 | **0** |
| iPad 1180×820 locked plaques | 103 | **0** |
| Fold 755×1000 open + locked | (not run before) | **0 + 0** |
(counts per plaque per tab; RV-E2-19 counted 40 open + 101 locked on its sweep.)

Test changes (dev/test/e2-n1-rival-face.js): NEW **G0** content check (open + locked: Được not empty / not «Không được gì thêm» — F4 only checked the rows exist); P1 regex case-insensitive (kit row reads «Ra một trong»); «nàng ta» = «nàng» in the name match (RV-E2-19 F2 nit); BAD list keeps non-O1 lines first.

### Item 2 (law 2 set split) — KIT dependency, no author code
Probe = b15b8e33 + merge review/kit-tier-rows-**r5 181b1092** (jdf.js conflict → kit side, adds A.ways; CHANGE union; scratch worktree, not pushed): `ORDER=1 node dev/test/e2-n1-rival-face.js` → **iPad 1180×820: 503 plaques, G0 0, F1–F5 0, O1 0, P1 0, ALL PASS; Fold 755×1000: 437 plaques, all 0, O1 0, P1 0, ALL PASS**, 0 page errors. Without the kit (this branch alone) O1 = 121–143, P1 = 111–133 (report-only). → This branch must land TOGETHER WITH or AFTER kit-tier-rows r5.

### Tests r4 (b15b8e33 build; one browser at a time; 0 page errors in every run)
- dev/test/e2-n1-rival-face.js: **ALL PASS** iPad 508 plaques / Fold 450 plaques (G0 0, F1–F5 0; O1/P1 report-only as above); with r5 ORDER=1 ALL PASS (above).
- dev/test/e2-n1-rival.js: **ALL PASS** — 304 flat · 184 real taps · 184 named «<set> · <tier>: <variant>» · 30 faces changed after a tap · NPC grouped 172.
- dev/test/door-onetap.js: **PASS** — 13 289 doors, 204 408 picks, 16 real taps (P5–P11, P13, P13r …); members 97 / picked 96, never-picked 2 dominated (tk Xin hầu cờ / Xin đánh đàn).
- dev/test/act-audit.js scenario hh, Fold 755×1000@1 (branch vs LIVE 5b9b9830): branch errs 0, KOPTS reads 1063, blind-before 0; area cards read THÀNH = the target's loss on every flat tier (open + locked); LIVE errs 0, KOPTS reads 949, blind-before 0 (runs differ in life/people, no 1:1 count; the LIVE pop-up still holds tier-card doors).
- dev/tools/quickcheck.js ×2 (A/B vs LIVE 5b9b9830 inside the script, iPad CPU ×4): **PASS ×2** · **old save (LIVE → new) ok ×2** · render 277/279 · 262/289 ms, tab 567/534 · 591/570, buổi 2538/2483 · 2075/3614, tasks>200 43/53 · 44/45 → no regression.
- law 4 / 7: no number typed, no % (diff read); odds words from the kit only. Law 9: no UI part (jone.js data + test only).
- Shots: none kept (shots rule); the plaque rows are checked as rendered DOM text on both devices.

**RV READY review/e2-n1-rival b15b8e33** (lands with/after review/kit-tier-rows-r5).

## r5 fix — E2-N1-RIVAL-5 (fixer of RV-E2-24 FAIL on b15b8e33; worker session_01DgYSWp2Bn9StKMv5mPiJhZ, depth 5, opened by FOREMAN E2 c4)
PRIORITY #1 CHECK: OD law 3 gain-and-loss (OD 18/11 ~09:20Z, 30/11 ~01:24Z) + law 7 wording | main = LIVE d127a760 (jaudit.js:190 provoke line, jone fGain) | review/e2-n1-rival-rv3-e2 d267d211 (rv base) · review/kit-tier-rows-r6 216dce77 (kit dep) | claims: RV-E2-24 FAIL (archived), E2-N1-RIVAL-5 = this seat.
KIT CHECK: reuses kit line grammar (kitParse «thành / kèm» labels, a whole «(…)» piece = Ghi chú row, j63 kaRows), kitLineRange, kitFaceOf; no CSS / frame / new part (law 9). `kit-std-scan` (quickcheck gate) total 6 (baseline 28) {X06 4, X08 2}.
START_CTX ≈ 5 %. **Branch review/e2-n1-rival c3602f7f** = d267d211 + 942bdef4 (fix + rebuilt index.html / sw.js) + c3602f7f (test F5 narrowing). Lands **with/after the FIXED kit review/kit-tier-rows-r6 216dce77** (FAIL 2 = kit dependency, see «Kit» below).

### FAIL 1 (law 3 + law 11) — FIXED at the source
Cause: the rival «Khiêu khích» talk option (jaudit.js:190) set `x = «thiện cảm −−, oán ta ++, nàng ta ghen ++»`; j25 optLine joins w + x with «, » into ONE «thành» piece, and kaRows does not split a piece holding «nàng» → one green chip «Danh +, thiện cảm −−, oán ta ++, nàng ta ghen ++» under Được (fGain skips already-green pieces). j25 also copied the same cost into «hỏng» (a sure act has no Bại). Separately jtperc (her reason gate) appended `cớ: <motiveOK why>` = raw numbers («cớ: ghen 31») into the same «thành».
Fix (data only):
- **jaudit.js (provoke line)**: a labelled line `thành: <fmt(w)>, nàng ta ghen +N · kèm: <pvRel(−rel)>`; `risk:""`. Được = the deed (Danh +, the rival stung: nàng ta ghen ++ — RV-E2-24 fix (b)); her own cost (thiện cảm −−, oán ta ++) = its own red «kèm» → Mất. Labelled x is passed whole by optLine, so jtoil's look reaction («kèm ngay») stays a piece of its own (an unlabelled «kem» was glued into one red chip with it — seen and avoided).
- **jtperc.js**: the reason goes to `a.note` in WORDS (`tpWhyW`: oán N → «oán nàng», ghen N → «lòng ghen», ghét (thiện cảm N) → «ghét nàng», động cơ N → «có động cơ»; khác phe / tính xảo quyệt / bị khống chế … unchanged), joined with «, » (the kit splits a line at « · »).
- **j25.js optLine**: `a.note` → one «(…)» piece at the end of the line = the card's Ghi chú row (kit j63: a whole «(…)» piece is a note) — never inside «thành».
- Header comment of jtperc (design example «cớ: oán 42 · ghét») rewritten to the worded form.

LAW 11 family scan (scratch script, every act line optLine builds: talk options of every person × every place × scenarios dau/cao/hh/con + flat-set members + the deck; Fold 755×1000; a non-red chip under Thành/Được holding thiện cảm −, oán ta|ngươi +, her ghen +, quý ta|ngươi −; plus raw «cớ: … N» and «ta ta»):
| scan | before (d267d211) | after (942bdef4) |
|---|---|---|
| act lines read | 1 615 | 1 876 – 2 050 (random lives) |
| her own loss under Thành/Được | **3** (all «Khiêu khích», rival) | **0** |
| raw motive number «cớ: … N» | **2** | **0** |
| «ta ta» in a line | 0 | 0 |
Only the rival Khiêu khích was in the family; the Hoàng hậu Khiêu khích (j2:197, w hh −15) already reads red (Mất), the other P6–P10/P13 ways 0.

Rendered (dev/test/e2-n1-rival-face.js, real DOM, both devices):
| check | before d267d211 Fold / iPad | after c3602f7f Fold / iPad |
|---|---|---|
| G1 her own loss under Được (open + locked) | 64 / 70 hits (32 / 35 plaques, all locked «Làm nhục · vừa») | **0 / 0** |
| R1 raw «cớ: … N» on plaque or card | 14 / 8 | **0 / 0** |
| TT «ta ta» on the raw face (no kit) | 0 / 0 | **0 / 0** |
| G0 · F1–F5 | 0 | **0** (ALL PASS, 489 / 496 plaques) |
Lifted face after (shots looked at, scratch, deleted): Fold «Làm nhục · vừa» locked ĐƯỢC «nàng ta chuộng giản dị: quý ta + · Danh +, nàng ghen ++» · MẤT «chỉ uổng công · không mất gì khác · thiện cảm −−− · oán ta ++», reason popup «chưa có cớ»; iPad same plaque ĐƯỢC «Danh 0, nàng ghen ++» · MẤT «… thiện cảm −− · oán ta ++».

Test changes: dev/test/e2-n1-rival-face.js NEW **G1** (reviewer's check: Được holds thiện cảm −, oán ta|ngươi +, her ghen +, quý ta|ngươi −; the TARGET's «nàng ghen +» is the deed and allowed), NEW **TT** («ta ta» on the RAW face + card text — T() folds «nàng ta» and hid it), NEW **R1** (raw «cớ: … N»); all three fail the run. **F5** narrowed: fails when the card shows an odds word and the plaque drops it (the Empress's sure ways «Khất bổng lộc» / «Tịch thu» have no roll and no odds word on either — they tripped F5 intermittently on Fold, hh scenario). dev/test/temper-perception.js gateYes regex «cớ: oán 45» → «cớ: oán nàng» + no number.

### FAIL 2 + «ta ta» — KIT dependency (kit-tier-rows r6), not author code
Probe (scratch worktree, not pushed) = c3602f7f's fix 942bdef4 + merge LIVE d127a760 + merge review/kit-tier-rows-r6 216dce77 (sources merge clean; only index.html / sw.js / CHANGE.txt conflicted → built side + union). `ORDER=1 e2-n1-rival-face.js`: **O1 0, P1 0, G0 0, G1 0, R1 0, F1–F4 0** both devices (Fold 469 plaques, iPad 486) — the set split is fixed by r6. **BUT TT 79 (Fold) / 84 (iPad)**: r6's plaque face (jfocus `faceHTML` → j19 `kNwMk`, K-MK-NOWRAP) wraps the last word + sign in `<span class="knw">`: «Danh nàng ta −−» → «Danh nàng <knw>ta −−</knw>»; the wording pass (j84 VP, per text node) then sees «Danh nàng » alone and adds «ta» → **«Danh nàng ta ta −−»** (every target-loss chip «… nàng ta ±»: Hạ nhục, Ngáng chân, Tung tin …). This is the reviewer's «also seen». LIVE and this branch alone: TT 0 (faceHTML has no kNwMk there). → **KIT REQUEST kNwMk/faceHTML: keep «nàng ta» whole inside the .knw join (or VP-fix before the split)**, filed at END of FOREMAN_B_STATUS.md. The TT check in e2-n1-rival-face.js will fail this unit's land run until r6 carries that fix.

### Tests r5 (one browser job at a time; 0 page errors in every run)
- e2-n1-rival-face.js (c3602f7f build): **ALL PASS** Fold 489 / iPad 496 plaques, G0 G1 TT R1 F1–F5 0 (O1/P1 report-only without the kit). Probe with r6 ORDER=1: all 0 except TT (kit, above).
- e2-n1-rival.js: **ALL PASS** — 259 flat · 136 real taps · 136 named · 27 faces changed · NPC grouped 182.
- door-onetap.js: **PASS** — members 94 / picked 93, never-picked 2 dominated (hs-tainghe Đánh cờ · hs-thaiy Tĩnh dưỡng).
- temper-perception.js: FAIL 4 = gateNo + gateYes × 2 devices — **identical on the base d267d211** (the test finds no button / no door: `btn null, door false`, stale vs the flat set; not this diff); eaHook, math, label, npcMood, oldsave PASS. My wording is checked directly instead (probe: motive «ghen 33» → note «cớ: lòng ghen»; «ghen 28, lòng đang bức bối» → «cớ: lòng ghen, lòng đang bức bối»).
- quickcheck (vs LIVE d127a760): core gates all PASS except **G4 92b look-family FAIL 2** (iPad «Tâm trạng · Hoàng thượng» panel ✕ — not touched; the known LIVE flake RV-E2-24 also saw); noise-hygiene ALL 9 PASS; time budget: the full script ran > 28 min here, so `quickcheck.js` was run on its own: **QUICKCHECK PASS** · open 2 384 ms · **old save (LIVE → new) ok** · perf median new/live: render 282/287 ms, tab 489/583, buổi 2 062/2 016, tasks>200 ms 32/37.
- law 4 / 7: no typed number, no % (the numbers stay BAL.talk.provoke via pvRel / fmt); law 9: no UI part.
INFO (not this unit): «Danh 0» under Được when the stat pace (jstatpace) holds her Danh rise at 0 this week — real number, reads odd; the stage narration line can sit over a lifted plaque (Fold + iPad shots) — kit/stage layer.

**RV READY review/e2-n1-rival c3602f7f** (lands with/after the FIXED review/kit-tier-rows-r6 216dce77 + the kNwMk «nàng ta» KIT REQUEST).
