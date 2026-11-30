# BTN-COUNT 30/11: «gộp nút tới đâu rồi»

Audit only. No game code was changed. LIVE origin/main **98d3566b9** (30/11 00:43Z). Worker BTN-COUNT, opened by MAIN CHÍNH 209.
Rules read: START_CORE law 2 (three tiers, look-alikes merged), plus OD 27/11 ~00:54Z, ~01:03Z, ~01:07Z, ~01:09Z, ~01:12Z ×2 and ~06:38Z.
Reused the 27/11 E-TIER-AUDIT scripts (`reports/tier-audit/regdump.js`, `classify.js`, `tierscan.js`), `dev/tools/act-inventory.js` and the `act-inventory-tap` logic.
New for this run: `reports/btn-count-3011/btncount.js` + `rank.py` (raw ranking in `rank.txt`), plus `arc-3011.tsv` (every ARC set with its status on LIVE today).

## 1. Choice sets (event / dialog option lists): 27/11 vs today

| | 27/11 (Foreman E, LIVE fa722503) | 30/11 (LIVE 98d3566b9) | change |
|---|---|---|---|
| **total sets** | 5510 | ~5505 (5 fewer literal sets) | −5 |
| **OK** (≤3 tiers, cost and result rise together) | 838 | **~4853** | **+4015** |
| **still to convert** | 4647 | **~627** | −4020 |
| done-by-ruling + door rows | 3 + 22 | 3 + 22 (doors now show the tier words on the button, see §2) | — |
| merges proposed (look-alike options in one set) | 183 | ARC sets still MERGE: **145** (was 151) | −6 |

The ARC registry (roads, composed roads, arcs, re-read at runtime with BAL numbers) has the same 4889 sets as on 27/11:

| status | 27/11 | 30/11 |
|---|---|---|
| OK | 617 | **4632** |
| FLAT (cost and result do not rise together) | 1885 | **14** |
| CAP (>3 options) | 2236 | **98** (40 in jrd_cnv.js, 14 jrd_pt2, 9 jrd_ch) |
| MERGE (look-alike options) | 151 | **145** (21 jrd_nc, 16 jrd_pt2, 14 jrd_bd, 13 jrd_thd, 12 jrd_bd2, 10 jrd_pt, 10 j67) |

Literal sets outside the ARC files (tierscan, same filter both days): >3 options 10 → 8 · same-signature options 7 → 6 · exit mixed with stay 26 → 17.
The hand-check group is unchanged: 321 literal sets without readable BAL numbers, plus 23 with an unlabelled life-ending option. Together with the ARC 257 these make up the ~627.
Caveat: the rest-floor rule added to classify.js on 28/11 (C14) turns some FLAT sets into OK. The 27/11 column was classified before that rule existed.

**Reading:** the tier work (FLAT and CAP retunes, the composed-road generator) is almost finished. **Merging look-alikes is not**: in event sets only 6 of 151 were merged, and the person pop-ups below still list several buttons that do the same thing.

## 2. Real play: the 10 screens where she sees the most buttons (Fold 755×1000 · iPad 1180×820)

Method: built LIVE page, scenarios cao / hh / dau, every place × buổi 0 and 2. A real click on each person on the stage ([data-p]), then every pop-up tab.
«act» = action buttons with a cost or odds card, counted once per name across all tabs. «tappable» = everything tappable on screen at once, including about 25 fixed HUD and nav items.
0 page errors. Emperor, Thái hậu, KSP and thái y pop-ups were not reached by the scenario runs, so they are not ranked. Hoàng hậu uses the act-inventory.js count from the same LIVE build.
Doors that are already ONE tap with tier words on the button (DOOR-ONETAP landed): Giao hảo · Hạ uy thế · Hãm hại · Hại hoàng tự · Ra uy · Trừng phạt · Cùng chơi/Thách đấu · Dò la tin tức · Nghỉ ngơi · Rời cung.
Hành sự / Dư đồ stage is now only 4 acts.

| # | screen | Fold act (tabs) · tappable | iPad act · tappable | look-alikes that should be ONE tap (law 2, OD ~00:54Z / ~01:12Z) | after merge |
|---|---|---|---|---|---|
| 1 | **Chạm Hoàng hậu** | 16 (Giao thiệp 7 · Lễ nghi 1 · Hại người 3 · Mưu kế 4 · Trừng phạt 1) | 16 | (a) Nhờ giúp đỡ = Xin HH che chở = Xin son phấn (all «ask her for something») → one «Cầu xin» with NHẸ son phấn · VỪA giúp · NẶNG che chở; (b) Trò chuyện = Kết giao (both thiện cảm) → one, Kết giao (30 bạc) = NẶNG; (c) Khiêu khích = Ra uy (humiliate) → one; (d) Hạ uy thế = Tố cáo (lower her standing) → one, Tố cáo = NẶNG | ~10 |
| 2 | **Chạm phi tần (rival)** | 15 (Giao thiệp 5 · Mưu kế 4 · Hại người 3 · Trừng phạt 3); 5 on first view | 16 | (a) Trò chuyện = Giao hảo (thiện cảm) → one; (b) Khiêu khích = Ra uy (humiliate) → one ladder NHẸ khiêu khích · VỪA tát · NẶNG phạt quỳ; (c) Hạ uy thế = Tố cáo → one; (d) Trừng phạt + Ban thưởng = one «Thưởng phạt» door like the servant has (KEEP-CHOICE: two directions). KEEP: Dò la (target list), Hại hoàng tự (target is the child), Mặc cả chứng cứ | ~10 |
| 3 | **Cung nữ road › Phận sự deck** | 12 | 12 | Quét sân · Dâng trà · Theo hầu chủ · Lĩnh đồ NVP · … all = công / chủ ưa (B34 on 27/11, not done) → one «Hầu việc» tiered by rank; Học lễ nghi = Luyện thêu → one «Học» | ~5 |
| 4 | **Chạm người hầu (serv)** | 8 distinct (11 counted: Tâm sự, Hỏi chuyện, Đề bạt each appear twice in the DOM) | 10 distinct | Tiến cử = Đề bạt lên … (both promote him/her) → one tiered (NHẸ lót tay NVP · NẶNG nhờ HH). Possible double draw of 3 buttons (unverified, see §3) | ~6 |
| 5 | **Chạm cung nữ (maid)** | 9 distinct (3 on first view; Cài người vào cung khác appears twice in the DOM) | 9 | Thêm cung nữ = Thêm thái giám (same 20 bạc, +1 servant) → one «Thêm người hầu» with the KIND as a KEEP-CHOICE pick; Dò la tin tức ≈ Cài người vào cung khác (both «tai mắt», B8) → one Tai mắt NHẸ dò · NẶNG cài người | ~6 |
| 6 | **Chạm người lạ / npc** | 7 | 7 distinct (Mua chuộc appears twice in the DOM) | Chào hỏi = Hỏi chuyện = Hỏi lén = «Hỏi người hầu: đó là ai?» (4 ways to learn who she is) → one «Hỏi» NHẸ chào · VỪA hỏi người hầu · NẶNG hỏi lén; Mua chuộc / Vu tội / Bắt quỳ keep | ~4 |
| 7 | **Tư trang** | 5 acts · **104** tappable | 5 · 106 | Most of the 104 are item tiles and slots, not actions (no merge). Acts: Nhờ thái giám tìm thú · Gửi quà về nhà · Kiểm tra đồ · Mua đồ · Xin đồng minh, all distinct | 5 |
| 8 | **Hậu cung › thẻ phi tần** | 2 (Tìm gặp · Ghé cung) · 47 | 1 · 49 | none: the 2 buttons are owner-approved ~01:05Z; the rest are name chips and nav | 2 |
| 9 | **Cung nhân tab** | 1 (Tìm gặp) · 46 | 0 · 51 | none: a person list | 1 |
| 10 | **Chạm ma ma (elder)** | 2 distinct (Hỏi chuyện appears twice in the DOM) | 3 + 3 stage acts leaking into the pop-up on iPad | Biếu · Hỏi chuyện distinct; only the possible double | 2 |

Also: Lãnh cung deck 4: «Nhờ người bên ngoài» = «Nhờ X đưa thư kêu oan» (B36, not done) → 3. Mệnh truyện (40–49 tappable) and Tài nghệ have 0 acts: these are nav and list screens.

## 3. Rough size of what is left
- **Person pop-ups (what she sees as «một đống nút»):** about 20 button merges across 6 pop-ups (HH 16→~10, rival 15→~10, serv 8→~6, maid 9→~6, npc 7→~4, Phận sự 12→~5). Each is one MAIN worker slice per pop-up family. They reuse the DOOR-ONETAP engine already live (tier word on the button, best-fit auto pick, real reason in the result).
- **Possible double-drawn buttons** (serv ×3, maid ×1, npc ×1, elder ×1, on both devices): one copy is the bare name, the other carries its odds and cost text. This may be a name plaque plus its card (one button to the eye), or a real double. **Unverified**: harness screenshots here only showed the Luân hồi loader layer. One real-device look settles it.
- **Event / dialog sets:** 145 ARC MERGE sets (7 road files hold 96) + 98 CAP (40 in jrd_cnv) + 14 FLAT + ~370 hand-check literal sets. These are mostly per-road BAL and data edits, not UI.
- Unreached here: Emperor, Thái hậu, KSP and thái y pop-ups (27/11 rows A2, B27, B29). A tap run that reaches those places (emp / ksp scenario) is needed to rank them.

## 4. HANDOVER → BTN-COUNT-2 (v2 not started: MAIN 210, 30/11 ~01:38Z, ctx ceiling)
v2 asks (MAIN 209/210, OD 30/11 ~01:24Z, 01:31Z, 01:34Z, 01:41Z; new START_CORE law 2 = ONE matter = ONE flat set ≤3 buttons Nhẹ·Vừa·Nặng, no tiers in tiers, no feature cuts):
1. **Per-matter flat-set table** for the person pop-ups (HH, rival, serv, maid, npc, elder), the Hành sự deck, Phận sự and Lãnh cung. Columns: matter · buttons now · **nested tier sets** (a button whose card lists nhẹ/vừa/nặng beside other buttons) · «clear?» = (1) real effect in code · (2) Tốn/Được/Mất + odds shown before the tap · (3) result names what changed · tiers after · KEEP / MERGE-into / (CUT only for duplicates of the same matter + tier + result kind).
   - Nested tier sets found on LIVE 98d3566b9 (act-inventory card text): **8 in person pop-ups**: Giao hảo jdoor.js:26 · Cùng chơi/Thách đấu jdoor.js:28 · Dò la tin tức jdoor.js:32 · Hạ uy thế jdoor.js:208 · Hại hoàng tự jdoor.js:211 · Ra uy jdoor.js:220 · Hãm hại jdh3.js:203 · Trừng phạt j79.js:1067. Plus Hành sự groups «Nghỉ ngơi» and «Rời cung».
   - Draft mapping for the rival pop-up (unchecked, for 2 to verify; MAIN decides). Today 9 plain buttons + 7 nested sets ≈ 25 choices. Proposed:
     - Kết thân: Trò chuyện / Cùng chơi / Kết giao (absorbs Giao hảo)
     - Nhờ giúp đỡ: 1
     - Làm nhục: Khiêu khích / Tát / Phạt quỳ (absorbs Ra uy; Thách đấu moves here or to Kết thân)
     - Hạ thanh danh: Tung tin / Tố cáo / Vu oan (absorbs Hạ uy thế)
     - Chứng cứ: Dò la (keeps its target list per 01:12Z) + Mặc cả
     - Hãm hại: 3 flat
     - Lấy của: 1
     - Hại hoàng tự: 2 flat
     - Quyền HH: punish 3 + Ban thưởng
     - ≈ 22 flat buttons, no nesting.
   - «clear?» source: `dev/test/act-audit.js` already checks (a) card numbers vs real change, (b) hidden effects, (c) result card. Run `node dev/test/act-audit.js file://<main>/index.html out.jsonl 755x1000@1`, then `dev/test/act-audit-sum.py`. It takes more than 10 min; my run was stopped unfinished.
2. **Find-ability** (taps from home, Fold + iPad, target ≤2) for nights / lật thẻ / thị tẩm, pregnancy acts, plots: `btn-count-3011/find.js` (BFS over non-action taps from home, replays each path from one restored state, depth ≤2, records the fewest taps per core act name). It was stopped before finishing: run it with `run_in_background`, it needs about 15–25 min.
3. **Content gap** nights / pregnancy / plots (in code vs reachable): not done. Starting points: jdoor.js door tables (P5–P14 members, lines ~182–220) vs which member the one-tap best-fit actually picks; j2.js:48/58 (Cầu tự, Giả mang thai), jact2.js:94 (An thai / Báo tin), j2.js:185–186 (KSP), emp pop-up j2.js:160–162; event reach via `dev/tools/choice-value-scan.js --turns 80`.
4. **Area plan**: core areas first (nights → pregnancy → plots), with the talk family (Trò chuyện / Hầu chuyện / Phô tài, OD 01:37Z template) as the pattern; each area is done when every remaining button passes the 3 «clear?» checks and sits in a flat ≤3 set.
5. **«Acts twice in the DOM»** (serv ×3, maid ×1, npc ×1, elder ×1): unresolved. One copy is the bare name, the other carries odds + Tốn. Check whether it is a plaque + card (one visual button) or a real double, by looking at a clean still (see harness note).

**Harness note (why there are no stills):** the act-audit LIB (`AA.scen` / `AA.show`) injects state under the start screens. `#klife` (modal kpscene kload, z 2147483500), `#title` and `.km-edict` stay on top. DOM counts are fine, but every screenshot shows the Luân hồi loader.
- Hiding those three with `addStyleTag('#klife,#title,.km-edict{display:none!important}')` makes `elementFromPoint` hit `#stage`.
- Screenshots still showed the loader, so another layer paints it: maybe `#curtain` (z 35) or a kload scene inside `#game.kbook`. Not traced.
- Fix to try first: open the game with `dev/test/lib/device.js` `openHost(page,url)` (host mode, used by tier-audit/regdump.js) and play through the start (pick an origin, Tiếp) with real taps. Then load the scenario with `deser`, or play to the place, and LOOK at every still before counting.

Scripts, all in `dev/handover/reports/btn-count-3011/`:
- `btncount.js`: per-screen counts (the §2 source)
- `rank.py`: ranking (output in `rank.txt`)
- `arc-3011.tsv`: ARC sets with their status today
- `find.js`: find-ability, unfinished
- `probe.js`: overlay probe

The tier-audit scripts are reused from `dev/handover/reports/tier-audit/`. LIVE main checkout used: 98d3566b9.

---

# v2 — BTN-COUNT-2 (30/11, LIVE origin/main 98d3566b9, audit only, no game code)

PRIORITY #1 CHECK: OD 30/11 ~01:13Z, 01:24Z, 01:31Z, 01:34Z, 01:37Z, 01:41Z (read verbatim) + START_CORE law 2/3 | main 98d3566b9 jdoor.js / jdoor5.js / jone.js / jamove.js / jnf.js | review/* none for this audit | claims: BTN-COUNT (v1, this file §1–4).
START_CTX ≈ 3 % (get_session reads 0; own estimate). Rollover not reached.

**Harness fixed (v1 §4 note): every still below is a real game screen.**
- Opened with `openHost`, then played through the start with real taps: Vào cung ngay › Chơi một mình › Bắt đầu kiếp mới › origin card (Vào cung ngay ✓ › Nhận thân phận) › Tiếp/Bỏ qua › the tú nữ «Giáo tập ma ma» lines (`.kdv-next`). iPad also needs «Chơi luôn ở đây» (iOS add-to-home note).
- The loader seen in v1 is `#klife`, the portrait loader. It comes back each time `start()` runs (inside `AA.scen`) and on the first visit to a place with new faces. The harness now taps through it again after every scenario and every `goTo`.
- `goTo(place)` silently opens «Chọn người theo hầu» (j41). The harness sets `__accStay`; a real player pays that extra tap on every walk.
- Scripts are in `btn-count-3011/v2/`: `h.js` (boot + advance), `pops.js` (person pop-ups, every place), `decks.js` (Hành sự / Phận sự / Lãnh cung), `find2.js` (find-ability BFS, real taps).
- Stills were taken at Fold 755×1000 and iPad 1180×820, but they are not in git (shots rule). The ones I looked at: Dư đồ map · Càn Ninh cung stage · Hoàng thượng pop-up with «Hầu chuyện» lifted (Fold) · phi pop-up at Càn Ninh, Giao thiệp 5/6 (iPad) · Hành sự deck (Fold) · lãnh cung entry notice (Fold).
- Not clean: the Phận sự still. The cung-nữ origin card stayed on top, so that deck was read from the DOM under it and cross-checked with jdoor5.js:13-18.

## v2.1 Per-MATTER table (law 2: one matter = one flat set of ≤3 buttons Nhẹ·Vừa·Nặng; law 3: «clear?»)

«clear?» has three checks:
- **①** real effect in code
- **②** shown BEFORE the tap: Tốn / Được / Mất + odds
- **③** result names what changed

Findings that apply to every pop-up, on both devices:
- **②.a Plaques.** Pop-up acts hang as wooden plaques (`button.kpk-b`). Lifted, a plaque shows only the odds and «Tốn 1 khắc»; there is no Được and no Mất. Example: Hoàng thượng › Hầu chuyện (Fold still: «Có cơ · Tốn 1 khắc»). The full card stays hidden in `#popw .pcb`.
- **②.b Mất.** The **Mất row is empty on every pop-up card read** (0 of 63). Thành/Bại show only on Hành sự deck cards.
- **②.c Door cards.** On door cards (Giao hảo, Khiêu khích, Hạ uy thế, Hãm hại, Ra uy, Dò la at a chest, Lấy của at a chest, Xem sổ nguyệt sự, Dâng lễ vật), the «Được» line holds the tier odds («nhẹ Rất vững · vừa chưa làm được · nặng Tặng quà»), not the gain. ② = FAIL.
- **③** comes from code: the doors' results name the cause (jamove.js:74-81, DOOR-ONETAP real reason). It was not re-measured live, because act-audit.js is >10 min a run (v1 note).
- **① gap.** In P5/P7–P10/P14 tier mode (jone.js:14-28, 93-97), each tier runs ONE random member (`hash(seed)%n`). She cannot aim the act («Hãm hại» may turn out to be ink, tea or Ngáng chân). The effect is real, but the outcome is unpredictable, so «named before» is impossible.

Column «now» = plaques seen live (iPad kn = Fold). «nested» = choices hidden inside a door card.

| pop-up / deck | matter (result kind) | buttons now | nested inside | ① | ② | after (flat ≤3) | action |
|---|---|---|---|---|---|---|---|
| **Phi tần (rival)** 14 plaques / 4 tabs (iPad kn: Giao thiệp 6 · Mưu kế 4 · Hại người 3 · Trừng phạt 1) | Kết thân (her thiện cảm +) | Trò chuyện · Giao hảo · Kết giao · Cùng chơi | Giao hảo 3 (nhẹ/vừa/nặng Tặng quà) · Cùng chơi/Thách đấu 2 | yes | Trò chuyện: Được only · Giao hảo: FAIL ②.c · Kết giao: no card behind plaque | **Nhẹ Trò chuyện · Vừa Cùng chơi · Nặng Kết giao (absorbs Giao hảo/Tặng quà)** | MERGE Giao hảo→Kết giao |
| | Nhờ vả | Nhờ giúp đỡ | — | yes | Được text only | 1 | KEEP |
| | Làm nhục (her Danh −, ghen) | Khiêu khích · Ra uy · Thách đấu (inside Cùng chơi) | Khiêu khích 3 · Ra uy 2 (tát / phạt quỳ) | yes | FAIL ②.c | **Nhẹ Khiêu khích · Vừa Tát · Nặng Phạt quỳ**; Thách đấu stays in Cùng chơi (a contest, not a humiliation) | MERGE Ra uy→Làm nhục |
| | Hạ thanh danh (her Danh/Đức −) | Hạ uy thế · Tố cáo · (chest) Cài đồ vào rương | Hạ uy thế 3 (tung tin / vu oan / rút thẻ bài…, random) | yes; Rút thẻ bài ×2 same result (j8.js:192 = jecon.js:206) | Tố cáo: Được ok, no Mất · Hạ uy thế FAIL | **Nhẹ Tung tin · Vừa Cài đồ / vu oan · Nặng Tố cáo** | MERGE Hạ uy thế + Cài đồ → one set; CUT twin Rút thẻ bài |
| | Chứng cứ | Dò la · Mặc cả chứng cứ · (chest) Lục rương tìm chứng cứ | chest Dò la 3 | yes | Dò la: Tốn+odds, no Được | **Dò la: Nhẹ hỏi dò · Vừa mua chuộc cung nữ · Nặng lục rương**; Mặc cả = a different result (bạc) | MERGE Lục rương→Dò la; KEEP Mặc cả |
| | Hãm hại (her Sức/Sắc −) | Hãm hại | 2–3, random member | yes, unaimable | FAIL | **3 NAMED ways** (e.g. Nhẹ Ngáng chân · Vừa bỏ thuốc trà · Nặng Hạ độc), no random pick | SPLIT door into flat named tiers |
| | Lấy của | Lấy của · (chest) Lấy trộm son phấn | chest Lấy của 2 | yes | odds only | **Nhẹ son phấn · Nặng món quý** | MERGE |
| | Hại hoàng tự | Hại hoàng tự · «Đẩy con nàng ta xuống hồ» (a separate plaque, iPad kn) | P9 random of 6 | yes | FAIL | **≤3 named** (Nhẹ xạ hương · Vừa đẩy xuống hồ · Nặng tráo hài nhi) | MERGE the stray plaque into the set |
| **Hoàng hậu** v1 16 (Giao thiệp 7 · Lễ nghi 1 · Hại người 3 · Mưu kế 4 · Trừng phạt 1); live Fold «Từng người» 7 | rival rows above, plus Cầu xin | Nhờ giúp đỡ · Xin HH che chở · Xin son phấn | — | yes | text only | **Cầu xin: Nhẹ son phấn · Vừa nhờ giúp · Nặng xin che chở** | MERGE 3→1 set |
| **Hoàng thượng** 6 (Giao thiệp 3 · Hầu hạ 1 · Tranh sủng 2) | Lấy lòng (Sủng +) = the 01:37/01:41 TEMPLATE | Hầu chuyện · Hiến nghệ · Dâng lễ vật | Hầu chuyện door (Tâng bốc / Nói thật lòng / Bàn triều chính, jdoor.js:29) · Dâng lễ vật 2 | yes | Hầu chuyện: odds+Tốn only; Dâng lễ vật FAIL ②.c | **Nhẹ Hầu chuyện · Vừa Hiến nghệ (Phô tài) · Nặng Dâng lễ vật**: no inner tiers (01:41Z) | MERGE inner doors flat |
| | Xin ân điển | 1 | — | gives **Bạc +60** (jbal2.js:1434), not favour | name ≠ result | 1, renamed or its result fixed | KEEP, fix ③ |
| | Tranh đêm (night) | Đút lót lật thẻ · Chặn ngự giá **(always grey: dead, jnf.js:74; wrong reason)** | — | Chặn ngự giá: NO effect | — | **Nhẹ Đút lót KSP · Vừa Chặn ngự giá (live) · Nặng Tranh sủng (steal the night)** | revive (feature exists) |
| **Thái hậu** 5 | Lấy lòng | Thỉnh an, chép kinh · Dâng lễ vật | Dâng lễ vật 2 | yes | odds+Tốn | Nhẹ Thỉnh an · Vừa/Nặng Dâng lễ | flat |
| | Cầu xin | Xin TH đỡ lời · Xin son phấn | — | yes | no Được | Nhẹ son phấn · Vừa đỡ lời | flat |
| | Kể tội một phi tần | 1 | — | yes | Được ok | 1 | KEEP |
| **Tổng quản KSP** 6 (Tranh sủng 1 · Giao thiệp 3 · Mưu kế 2) | Tin đêm | Hỏi chuyện (Được = «xem sổ thị tẩm») · Xem sổ thị tẩm · Xem sổ nguyệt sự · Hỏi sở thích HT | Xem sổ nguyệt sự 2 | yes | mixed | **Nhẹ Xem sổ thị tẩm · Vừa Hỏi sở thích · Nặng Xem sổ nguyệt sự (xem lén)** | CUT dup Hỏi chuyện→Xem sổ |
| | Đút lót lật thẻ | 1 (= Hành sự «Hối lộ KSP» = HT pop-up: 3 places, one weekly lock) | — | yes | Được ok | 1 | KEEP one face, same act |
| | Biếu | 1 | — | yes | ok | 1 | KEEP |
| **Người hầu (serv / ma ma / NVP)** 2–3 | Biếu · Hỏi chuyện (+ NVP «Để ta xem» shop) | 2–3 | — | yes | Hỏi chuyện: odds only | ≤3 already | KEEP |
| **Cung nữ thân tín (maid)** Giao thiệp 5 + Mưu kế 1 + Trừng phạt 1 + Đi lại 1 = 8 | Thêm người hầu | Thêm cung nữ · Thêm thái giám (same 20 bạc, +1 servant; both locked) | — | yes | Tốn on plaque | **1 «Thêm người hầu», kind picked** | MERGE |
| | Gần gũi | Trò chuyện với cung nữ (also a Hành sự card) · Chọn làm thân cận | — | yes | ok | 2 | KEEP; dup card in Hành sự |
| **Cung nữ lạ** | Tai mắt | Mua chuộc cung nữ · Sai cung nữ thân tín lấy lòng | — | yes | odds+Tốn, no Được | Nhẹ lấy lòng · Nặng mua chuộc | flat already |
| **Người lạ (npc)** | Nhận mặt | Chào hỏi · Chào hỏi đúng lễ (stranger gate j61.js:215) | — | yes | Được ok | 2 | KEEP |
| **Hành sự deck** Fold 16 / iPad 20 cards, 8 category tabs | Nghỉ ngơi | 1 door (Nghỉ một lát · dưỡng sức) | 2 | yes | Thành/Bại ✓ | 2 | ok |
| | Đêm | Hối lộ Kính sự phòng · Xem sổ Kính sự phòng | — | yes | ✓ | same acts as the KSP pop-up | KEEP here (1 tap), mark same |
| | Con | Cầu tự · Giả mang thai (+ while pregnant An thai · Báo tin) | — | yes | ✓ | Cầu tự vs Bài thuốc (Thái y viện only) vs Cầu con (lantern event) = 3 roads, 1 result kind | **Nhẹ Cầu tự · Vừa Bài thuốc · Nặng (rare) Cầu con** in ONE set |
| | Y dược | Giả bệnh · Bắt mạch, chữa bệnh | — | yes | ✓ | 2 | ok |
| | Phô tài | Múa trong yến tiệc · Dâng tài nghệ (iPad) | — | yes | ✓ | same kind as HT Hiến nghệ | MERGE into the template set |
| | other | Điểm trang · Dưỡng nhan · Đọc sách · Thỉnh an TH · Thỉnh an HH · Tai mắt · Phát bạc · Trò chuyện với cung nữ · Rời cung · Nhờ TH nói giúp · Xin rút thẻ bài | — | yes | ✓ | distinct | KEEP (Trò chuyện với cung nữ dup of maid pop-up) |
| **Phận sự (cung nữ road)** 5 doors (was 12 in v1: J5 deck fold landed) | Hầu việc | 1 door | **9 ways** (jdoor5.js:14) | yes | odds+Tốn | **>3 inside one matter.** Nhẹ Quét sân · Vừa Dâng trà / theo hầu · Nặng Việc chủ sai (rank-gated) | MERGE 9→3 |
| | Dò la cho chủ / Học / Nghỉ ngơi / Kiếm thêm | 4 doors | 3 · 2 · 3 · 2 | yes | odds+Tốn | ≤3 each | ok |
| **Lãnh cung** 5 (Nghỉ ngơi · Cầu xin · Chép kinh · Kiếm sống · Rời cung) | Xin ra | Cầu xin door (Cầu xin / Gửi bài thơ cũ / Nhờ X cầu xin) + Kêu oan door (Nhờ người bên ngoài / Nhờ X đưa thư) + letter door (2 carriers) | 3 + 2 + 2 | yes | odds | one matter «Ra khỏi lãnh cung», 7 ways → **Nhẹ Cầu xin · Vừa Gửi thư / thơ · Nặng Nhờ người kêu oan** | MERGE 3 doors→1 set |

**Count (choices she can actually tap, plaques plus their nested ways):**

| pop-up / deck | now (plaques + nested ways) | after |
|---|---|---|
| rival | ≈ 14 + 15 = 29 | ≈ 20 flat, 8 sets |
| HH | ≈ 16 + 13 | ≈ 21 |
| HT | 6 + 5 | 9 (3 sets) |
| KSP | 6 + 2 | 5 |
| Phận sự | 5 + 19 | ≈ 13 |
| Lãnh cung | 5 + 13 | ≈ 11 |

No feature is cut. The only CUTs are same-tier, same-result twins (Rút thẻ bài ×2, Hỏi chuyện = Xem sổ).

## v2.5 «Acts twice in DOM?» — ANSWERED: not a double

On both devices, each act exists twice in the DOM:
- the visible plaque (`button.kpk-b`, wooden board);
- its hidden source card (`#popw .pcb button.ka`, `display:none`). K-OPTS-READER pairs it to the plaque by name (dev/test/lib/kopts.js:5-6).

Live counts of names on first view:

| device | plaque + hidden card | plaque only | hidden card only (other tabs) | 2 visible copies |
|---|---|---|---|---|
| Fold | 14 | 19 | 30 | **0** |
| iPad | 18 | 5 | 24 | **0** |

She sees one button. v1's «serv ×3 / maid ×1 / npc ×1 / elder ×1» was this pairing.

Side issues:
- 19 plaques on Fold have **no card behind them**, e.g. Kết giao, Đẩy con nàng ta xuống hồ, Hoàng hậu's Từng người row. Their Tốn/Được therefore cannot be shown anywhere before the tap, which is a ② gap.
- The «Từng người / Từng nhóm» view on a crowded stage (HH at Ngự hoa viên, rivals at Thái y viện) shows all of Giao thiệp in one row and leaves the other tabs empty. Unverified: does the group view hide the Mưu kế / Hại người acts?

## v2.2 FIND-ABILITY: real taps from home (Fold 755×1000 + iPad 1180×820), target ≤2

Script: `v2/path.js` + `v2/paths*.json`. Raw lines are in `v2/paths-live.txt`.

**Method:**
- Each path starts from her room, with state restored.
- The count is real taps (scrolling is not counted).
- «✓» means the target button was hit-testable on the final still.
- The BFS version (`v2/find2.js`) was dropped: random visitors and events at each replay made it too slow and too noisy.

| core act | path (taps) | Fold | iPad | ≤2? |
|---|---|---|---|---|
| Hối lộ Kính sự phòng (= Đút lót lật thẻ) | Hành sự (1) + scroll | 1 ✓ | 1 ✓ | yes |
| Xem sổ Kính sự phòng | Hành sự (1) + scroll | 1 ✓ | 1 ✓ | yes |
| Xem sổ thị tẩm · Hỏi sở thích HT | Dư đồ › Ty sở › Kính sự phòng › **arrival scene with its own choices** («Ngồi xuống nghe lệ phạt» / «Hỏi ông việc…») › Tổng quản › tab Mưu kế | ≥6 | ≥6 | **NO** |
| Hầu chuyện / Hiến nghệ / Dâng lễ vật with HT | Hậu cung › Tìm gặp (a roll, «Có cơ», can fail) › «Vào» (result card «Được yết kiến») › tap HT | 4 | 4 (HT figure partly covered) | **NO** |
| Chặn ngự giá / Tranh sủng | dead button (jnf.js:74); the real choice is only the 10-second tối modal | ∞ | ∞ | **NO** |
| Lật thẻ / thị tẩm itself | no button, automatic at tối | — | — | **NO** (owner: «những đêm tranh sủng … giấu đi đâu mất tiêu») |
| Cầu tự | Hành sự (1) + scroll | 1 (seen in deck, run state noisy) | 1 ✓ | yes |
| Giả mang thai | Hành sự (1) + scroll | 1 ✓ | 1 ✓ | yes |
| An thai · Báo tin có thai (pregnant, hidden) | Hành sự (1) + scroll | 1 ✓ (Báo tin) | 1 ✓ / 1 ✓ | yes |
| Giữ kín / Báo tin (the real choice) | event card only (Thái y bắt mạch) | — | — | no button |
| Bài thuốc dễ thụ thai | Dư đồ › Ty sở › Thái y viện › arrival scene shows only chữa bệnh / học phương thuốc | ≥4, not seen | ≥4, not seen | **NO** |
| Tai mắt (own spies) | Hành sự (1) | 1 ✓ | 1 ✓ | yes |
| Hãm hại · Hạ uy thế · Hại hoàng tự on a rival | Hậu cung › Phi tần › Tìm gặp / Ghé cung (walk; she may not be there) › tap her › tab Hại người / Mưu kế › door › tier | 5–6 + tier | 5–6 + tier | **NO** |

**Reading:**
- What sits in the Hành sự deck is 1 tap: KSP bribe, KSP book, Cầu tự, Giả mang thai, An thai, Báo tin, Tai mắt.
- What the owner calls the core is NOT within 2 taps: the NIGHT choice itself, the emperor's company, plots against a rival, and KSP or Thái y information.
- Two hidden costs that a player feels as «giấu đi»:
  - every walk silently adds the «Chọn người theo hầu» dialog (j41);
  - KSP and Thái y viện open an arrival scene with other choices before their pop-up.
- Seat (c) proposal, for MAIN to decide; no feature is cut, only an entry point is added:
  - **«Đêm nay»**: Hành sự card or HUD chip «Lật thẻ: Vừa». One tap opens a flat Nhẹ Đút lót KSP · Vừa Chặn ngự giá · Nặng Tranh sủng, the same acts as today.
  - **«Âm mưu»**: from Hậu cung › thẻ phi tần, the plot set without walking, or with the walk priced on the card.

## v2.3 Content gap: nights / pregnancy / plots (in code vs reachable)

Source: a code sweep of LIVE 98d3566b9 (file:line below), cross-checked with the live pop-ups in v2.1.

**A. Nights (tranh sủng)**

| act | in code | reachable how | gap |
|---|---|---|---|
| Lật thẻ (the flip) | jnf.js:1-20 | automatic at tối, no button | she can never ask for the night; HUD «Lật thẻ: Vừa» is the only trace |
| Tranh sủng / Chặn ngự giá / Thôi | jnf.js:252-254 | ONLY inside a **10-second timed modal** after someone else is flipped (jnf.js:241-259); the default is «Thôi» | the core «tranh đêm» is a timed pop-up she can miss |
| Tranh sủng / Chặn ngự giá as cards | j2.js:75-78, jamove.js:91-93 | **DEAD.** `ACT.road.ok` is forced false (jnf.js:74); HT pop-up «Chặn ngự giá» is always grey with a wrong reason (seen live) | revive as the Vừa/Nặng of «Tranh đêm» |
| Giữ chân Hoàng thượng | jnf.js:248 | same modal, only when she is flipped | — |
| Đút lót lật thẻ / Hối lộ KSP | j2.js:214, j2.js:97, jamove.js:95-96 | 3 faces (Hành sự 1 tap · HT pop-up · KSP pop-up), one weekly lock (jact.js:19) | dup faces; fine |
| Hỏi sở thích HT · Xem sổ thị tẩm | j2.js:215-216 | **KSP only**: Dư đồ › Ty sở/KSP › Tổng quản › tab (≥3 taps + walk) | deep |
| Xem sổ nguyệt sự | jcycle.js:248-258 | KSP pop-up + Hành sự (door H6) | dup |
| Hầu chuyện / Hiến nghệ / Dâng lễ vật with HT | jamove.js:40-44, jdoor.js:29-30 | HT pop-up, only where his schedule puts him (vuon / thu / dtd; dtd needs Sủng ≥ 50, jbal.js:231) | she must find him |
| Thắp đèn hầu rượu · Chuẩn bị thị tẩm | j7.js:56 · j75.js:107 | random event only · after winning a night | — |

**B. Pregnancy**

| act | in code | reachable how | gap |
|---|---|---|---|
| Cầu tự ở Phụng Tiên điện | j2.js:48 | Hành sự (seen live, Mưu kế/Con tab) | ok, 1 tap |
| Bài thuốc dễ thụ thai | j2.js:207 | **Thái y viện only** | deep; same result as Cầu tự |
| Cầu con | jact2.js:57 | lantern-festival event only | same result |
| Giả mang thai | j2.js:58 | Hành sự (seen live), Tâm cơ ≥ 50 | ok |
| Báo sảy thai / Hối lộ KSP sửa sổ | j22.js:59-70 | Hành sự while the pregnancy is fake | ok |
| Giữ kín / Báo tin cho HT | j75.js:91-92 | **event card only** («Thái y bắt mạch», 3–6 weeks after conception, j75.js:78-85) | owner 01:20Z: she does not know what Giấu thai gains/loses; the card has no Được/Mất for «Giữ kín» |
| Báo tin có thai (card) | j2.js:86 | Hành sự while hidden and tháng ≤ 3; removed while not yet found (j75.js:43) | **same result as j75.js:92** (dup) |
| An thai / Tự bào chế thuốc an thai | jagacts3.js:28-30, j2.js:85 | Hành sự while pregnant (door hs-anthai off, jone.js:71) | + item «Thuốc an thai» j8.js:251 same result |
| Mời thái y / Xin bắt mạch (×3 wordings) | jthaiy.js:130-160 | Hành sự, Thái y viện, nausea event | 3 faces; the Thái y pop-up has **no pregnancy button** |
| Thúc sinh · Phá thai / Thú tội | jagacts3.js:212 · j22.js:73-77 | Hành sự, narrow states | — |
| Sinh nở | j8.js:484 | automatic, no choice | — |
| Defence against hại thai | j70.js:47-55 counter-roads, Xin HH che chở j2.js:195 | no direct «Giữ thai» button | gap (law 1, two-way: they can harm her pregnancy; her direct guard is missing) |

**C. Plots (cung đấu)**
- Every plot needs her face-to-face (meet her on stage) or a walk to her palace or chest, then pop-up › tab › door.
- P7 Hãm hại has 9 members (jlooks.js:146-152, j9.js:236-237, j70.js:525, jrash.js:54, jtsb.js:54, j8.js:178, j30.js:28, jpoison.js:112).
- P9 Hại hoàng tự has 6 (j8.js:194-206).
- P8 Hạ uy thế has 7.
- P5 Dò la has 3, plus Tự đi dò la (hidden).
- **Each tier runs ONE random member**, so Hạ độc, Hủy dung, Bỏ xạ hương and the other named plots can never be chosen.
- Folded and dead for the player: tocao, expose, trinhth, trinhhh, tieuhuy (j78.js:183). Unverified whether they still show standalone (jdf.js:68).
- P10 «Lấy của» also contains arson and pet harm (jlost.js:279-281, jtsb.js:74/93): the label does not match the result.

**Gap summary:**
- In code but unreachable: Chặn ngự giá / Tranh sủng cards, 5 folded P11 members.
- Reachable only by chance: the 10-second night modal, and random door members.
- Reachable only deep: KSP info, Bài thuốc, every plot.
- Same-result duplicates: Báo tin ×2 · An thai card vs item · Cầu tự / Bài thuốc / Cầu con · Hối lộ KSP ×3 faces · Rút thẻ bài ×2 · Dò la ×4 faces · Xem sổ nguyệt sự ×2.

## v2.4 AREA PLAN — 3 worker seats (owner 01:13Z (3): one whole area per seat until done)

Every seat follows the 01:37Z/01:41Z TEMPLATE:
- one matter = ONE flat row of ≤3 named buttons, Nhẹ · Vừa · Nặng;
- no door-inside-a-button, no random member;
- each button passes ①②③ (Tốn / Được / Mất + odds on the plaque face, result names the change);
- no feature cut, only same-tier same-result twins merge.

Talk family first as the pattern: HT «Lấy lòng» = Nhẹ Hầu chuyện · Vừa Hiến nghệ · Nặng Dâng lễ vật.

Shared kit job before or at seat start (law 9, one owner): the plaque face (`kpk-b`, jkpick / jkpcard §98.20) must print Được + Mất + odds, not only Tốn. One kit change fixes ② for every pop-up (law 11).

| seat | area | scope | done when |
|---|---|---|---|
| **(a) HH + rival pop-ups** | rival + Hoàng hậu person pop-ups and chests | sets from v2.1: Kết thân · Làm nhục · Hạ thanh danh · Chứng cứ · Hãm hại (named, no random) · Lấy của · Hại hoàng tự · Cầu xin (HH) · Thưởng phạt (HH power). Doors jdoor.js:24-32, 200-220, jone.js tier mode, jdh3.js:203, j79.js:1067, jface.js:179-185 | rival ≈ 20 flat buttons, 0 nested, 0 random members; every plot member nameable |
| **(b) serv / maid / Phận sự** | own staff pop-ups, cung nữ lạ, Phận sự deck, Lãnh cung deck | Thêm người hầu (merge), Phận sự «Hầu việc» 9→3, Lãnh cung «Ra khỏi lãnh cung» 7→3, Dò la for the chủ; jdoor5.js:13-28 SRVG/COLDG, jdoor.js:32 | no door >3, no twin buttons |
| **(c) npc + CORE find-ability** | HT, Thái hậu, KSP, Thái y pop-ups + nights / pregnancy / plot reach | revive Chặn ngự giá / Tranh sủng as a «Tranh đêm» set (jnf.js:74); a non-timed way into the night choice; Giấu thai / Báo tin with Được/Mất (owner 01:20Z); one Cầu tự set; pregnancy guard; KSP info (Hỏi chuyện dup → Xem sổ). Plus one 1-tap «Đêm nay» / «Thai» entry from home (see v2.2) | each core act ≤2 taps from home on Fold + iPad (re-run v2/find2.js) |

Order inside each seat: nights → pregnancy → plots (owner 01:41Z: «những đêm tranh sủng … khi mà có thai … âm mưu hãm hại»).

## v2 — open items (honest limits)

- **③ «named after» was NOT measured live.** It comes from code (jamove.js:74-81, the DOOR-ONETAP reason). One live example: Hành sự «Múa trong yến tiệc» → THÀNH card with real Sủng +4 · Danh +3 · item · Mất Sức −20 / Bạc −10 · ghen per person, so ③ passes on that card. A full ③ pass needs `dev/test/act-audit.js` (>10 min per run) on the seat branches.
- **Phận sự deck:** the cung-nữ origin card stayed on top of the still. Deck content was read from the DOM and matches jdoor5.js:13-18.
- **Hoàng hậu Mưu kế / Hại người tabs:** in the «Từng người» crowd view the HH tabs came back empty. The per-tab counts are v1's.
- **Rival plot paths:** not completed end to end, because «Tìm gặp» walked her to a palace where the rival was not standing. The 5–6 tap count is the shortest path seen (Hậu cung › Phi tần › Tìm gặp › her › tab › door).
- 0 page errors in every run. Worktree `/home/user/wt/btn2` (LIVE 98d3566b9). Stills are in scratch `/home/user/wt/btn2-shots`, not in git.
