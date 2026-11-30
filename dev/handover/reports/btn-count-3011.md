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
