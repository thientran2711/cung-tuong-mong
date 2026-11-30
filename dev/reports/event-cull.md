# EVENT-CULL — audit (step 1, BEFORE any code) · worker EVENT-CULL for MAIN CHÍNH 210 · reviewer RV-215
Base: LIVE origin/main 98d3566b. Branch: review/event-cull. Brief: dev/handover/briefs/event-cull.md (handover branch), owner row verbatim there:
«Có mấy cái sự kiện gì mà chọn trâm vài cho đúng màu gì đó, mấy cái sự kiện vô dụng chả được gì, đưa vào game làm gì» (30/11 ~02:50Z).

PRIORITY #1 CHECK ('vô dụng'): OD 2 | ledger 0 | claims 0 | main 15 | review/* 0 | archive 1 · reused: dev/test/act-audit.js snapshot (AA.snap) for the real-change diff, the EVENT-BUDGET robot harness (review/event-budget dev/measure/evbudget-measure.js: inpage6 + inbal bots, same settings, Việc nhờ left ON), j3 chooseM (the ONE option handler) + j17 dilLine (the line under every button).

## Tools (new, read-only on the game)
- `dev/tools/event-cull-audit.js` — STATIC: loads the built game, walks every seed pool that carries choices in data (J7 / J68 / J71 / JW / J72 (+ engine j72cOpt) / RDCSD / SELX yard·dorm·kept / SELX_TESTS / T72 hand-made + registered), per event: choices · fx keys per choice · hook kind · NOFX / TASTE flags · CUT/FIX/KEEP. Full rows: `dev/reports/event-cull-static.tsv` (2,372 choice sets).
- `dev/measure/eventcull-run.js` + `eventcull-table.js` — RUNTIME: robot 1 year per life, wraps chooseM: what she reads on the button BEFORE, the real change (her stats, chest, every rival's feeling/standing, staff, kids, TH/HH/emperor, clues), what the result card / toast / log NAMES after. Full table: `dev/reports/event-cull-runtime.md` (315 families).

## Counts
STATIC (data pools): every choice in every seed pool has real fx in data — 0 choices with no gain and no loss.
| pool | choice sets | choices | no-fx choices | CUT | FIX | KEEP |
|---|---|---|---|---|---|---|
| J7SEEDS (j7c Việc khó xử) | 81 | 243 | 0 | 0 | 0 | 81 |
| J68SEEDS (j68c) | 460 | 1380 | 0 | 0 | 0 | 460 |
| J71SEEDS (lễ hội) | 80 | 240 | 0 | 0 | 0 | 80 |
| JWSEEDS (tin thế giới) | 91 | 273 | 0 | 0 | 0 | 91 |
| J72SEEDS (việc nhờ, pick steps) | 256 | 641 | 0 | 6 taste | 0 | 250 |
| RDCSD (road seeds) | 803 | 2409 | 0 | 1 taste step | 0 | 802 |
| SELX yard / dorm / kept / tests | 284 | 1136 | 0 | 0 | 0 | 284 |
| T72 hand-made + registered j72c | 318 | 779 | 0 | (same 6 taste, registered form) | 0 | 311 |
| DLGS_DATA (2,685 dialogue scenes) | — no choices of their own (lines shown inside other cards) | | | | | KEEP |
Code-built pools (E68 550 hand events, EV j7 33, jrd_* roads, j71 festival code, jtoil, jdc, jty, craft, nights …) have no data fx → covered by the RUNTIME run only (a sample, see below).

RUNTIME BEFORE (robot, 9 lives · 291 game days · 0 page errors): Fold 755x1000 5 lives/147 d · iPad 1180x820 4 lives/144 d.
| | Fold | iPad | both |
|---|---|---|---|
| cards shown / day (every card incl. results) | 17.20 | 13.88 | 15.56 |
| taps on choice cards | 1766 | 1355 | 3121 |
| taps that changed NOTHING real and were not a Thôi / nav road | — | — | 1,243 (40 %) — the biggest share are deferred-effect roads (dò la, theo hầu), listed below |

## The «chọn trâm / vải / màu» family (by name)
A. Việc nhờ (j72c) pick steps where the choice is WHICH colour / pin / cloth / flower — in the live game every pick only COSTS (registered T72 form: cost + odds, the gain is the same quest «ok» whichever colour); nothing follows from the colour:
| id | title | picks (as played: cost only) | real hook? | proposal |
|---|---|---|---|---|
| j72c-court-040 | Chọn màu cho quạt thọ của họa sư | Màu xanh nhạt (Mất Tai mắt 1) · Màu ngà (Sức 5) · Màu hồng nhạt (Bạc 20, Sức 10) | none (fan colour, «kho» trace) | **CUT** |
| j72c-craft-013 | Nhuộm lụa thiên thanh cho {A} | Nhúng thêm lần nữa cho đậm xanh (Bạc 40) · Thêm lá tre cho màu biếc (Danh 3, Sức 8) | none | **CUT** |
| j72c-craft-036 | Bện dây lụa cho chủ nhân thắt áo | Phối hồng, trắng, vàng nhạt (Bạc 20) · Dùng ba màu chủ nhân hay mặc (Sức 10) | none | **CUT** |
| j72c-fam-065 | Thư tỷ tỷ: xin hoa cài ngày cưới | Hoa nở rộ · Hoa nụ · Gửi cả hai | none | **CUT** |
| j72c-court-009 | Chọn lụa mừng sinh nhật Thái hậu | Màu giữa hai bên · Màu trầm cho Thái hậu · Màu tươi cho Hoàng thượng | YES (real tastes: TH vs emperor) | **FIX**: right pick for the person = named Được (TH / emperor thiện cảm), wrong = named Mất |
| j72c-fam-043 | Con gái xin chọn cây trâm cưới | Cây giản dị hợp lễ · Cây cổ của mẹ để lại · Cây quý hiếm | YES (a real pin, a real daughter) | **FIX**: the pin becomes a real item that leaves her chest to the daughter (law 6c), each pick names its Được/Mất (daughter's fond, Danh, Bạc) |
| RDCSD pf_lich#4 (step) | Lịch và áo phẩm phục | Kiểu Đại Hy · giảm lớp áo · kiểu {land} | none (token) | **CUT the step** (road keeps its other steps) |
B. Dress-code gate «Y phục dự <lễ>» (jdc, PARKING #11 — owner-ordered feature, law 16: keep): «Cài <trâm> (<màu>) của mình — thành: có màu đỏ cho lễ» / «Mượn …» / «Mua …» / «Cứ thế vào dự — thành: vào dự lễ như đang mặc». The real stake EXISTS in code (dcEnter: Danh −cutDanh; j71 contest score «y phục −N») but is HIDDEN on every button → **FIX**: each pin road names «Được: không bị chê · giữ Danh N · hội thi không trừ y phục», «Cứ thế vào dự» names «Mất: Danh −N · y phục −N phần».
C. Toilette reactions (jtoil TOIL_EV): «Thái hậu / Hoàng hậu khen» and «Phi tần khen giản dị» = one button «Tạ ơn / Cảm tạ — nhận lời khen, không đổi gì» (21 taps, 1 real) → **CUT the card** to one Sổ ghi line that names the change already made; «Thái hậu chê dung nhan», «Hoàng thượng không vừa mắt», «Phi tần cười cợt / ghen»: buttons show NO Được/Mất (0 % shown) and «Cười trừ / Cười cho qua / Im lặng lui đi — không đổi gì» are dead roads → **FIX**: drop the «không đổi gì» roads (✕ closes), the rest name their real Được/Mất (Xin lỗi → who calms by how much; Đáp lại → Danh + or thiện cảm −).
D. «Ra ngoài khi mặc trung y?» (jty, 150 taps = 0.5/day, 1 % real): «Ở lại — không đổi gì» + «Vẫn đi — Tốn Danh 11 · Đức 1, Được không» (cost-only, law 3) → **FIX**: «Khoác y phục rồi đi» (real: dresses her, Tốn khắc) + «Vẫn đi» (Mất named); the dead «Ở lại» goes (✕).

## Other families (runtime) — CUT / FIX / KEEP
| family | taps | what is wrong | proposal |
|---|---|---|---|
| Info cards with ONE button and no change: «Kỳ nguyệt sự · Báo đúng ngày» (68), «Tiếng thơm / Tiếng xấu · Đã hiểu» (9), «Điềm báo · Đã rõ» (7), «Danh hiệu mới · Đeo ngay — Được không» (20), «Đeo «…» · Học mau tiến» (3) | 107 | a card that asks a tap and changes nothing | **CUT the card** → one Sổ ghi line naming the real fact (owner check with EVENT-BUDGET step 3: same cards — see split below) |
| Decline roads «Không dự» (j71i / j71x invitations, 70 taps, 0 % shown), «Thôi» (Kính sự phòng nfch, 23 % shown), «Để sau» (ttw), «Lễ Phật rồi về», «Đứng xem rồi về — Được không», «Ngồi xem», «Không cược, chỉ xem» | ~200 | RV-214: Thôi roads lack a card line | **FIX (whole family)**: every decline road names what she keeps and what she gives up (Được: giữ N khắc / sức · Mất: cơ hội …), via the one kit line (dilLine) |
| Craft material pick «<món>: dùng vật liệu gì?» (12 crafts, 768 taps = 2.6/day) | 768 | the plain tier reads «TỐN không ĐƯỢC không» although it makes the plain-grade piece | **FIX**: plain tier names its result («Được: <món> hạng thường, giá …»); feature KEEP |
| Kính sự phòng báo tin «Tắm gội chờ giá — Tốn không» (core night) | 75 | no Được shown on the main road | **FIX** shown line |
| Đêm thị tẩm «Hầu chuyện» (night1) | 12 | 0 % real change seen by the robot although the button promises «Sủng +++» | **VERIFY** in step 2 (forced roll, act-audit style); FIX if confirmed |
| «Sai <kẻ hầu> đi dò la», «Chọn người theo hầu» (entpick 255 taps = 0.9/day), «Có người bán tin» | ~420 | change is DEFERRED (report later), shown + named OK | **KEEP**; pacing of entpick → EVENT-BUDGET |
| Place cards (Ngự hoa viên, Đức Thọ cung, Càn Ninh cung, Thái y viện …) | ~35 | navigation | KEEP (nav) |
| Selection flow (selxD) step cards | 169 | story steps with one road | KEEP |
| every seed pool row not listed above (J7 / J68 / J71 / JW / J72 / RDCSD / SELX / T72) | 2,365 sets | real fx in data, Tốn/Được/Mất shown (runtime 90–100 % shown for j7c, e68c, j72c, rdc, kyngo) | KEEP |

## Owner split (so nobody redoes it)
- EVENT-CULL (this seat): the 7 taste picks (A), dress-code gate line (B), toilette cards (C), trung y guard (D), decline-road lines, craft plain tier, single-button no-change info cards, night1 verify.
- EVENT-BUDGET (pacing): daily caps; entpick / craft / news frequency. Its plan step 3 «info-only cards → Sổ ghi» overlaps my «single-button no-change» row → MAIN 210 decides: proposal = EVENT-CULL does the cards listed here, EVENT-BUDGET the news / notice summary cards.
- FOREMAN E excess audit: gets this file.

## Step 2 rules I will keep (on OK)
Cuts only after a family scan (no other road references the seed id / card); seeds cut at their writer file + rebuild (generated data, never hand-edit); all lines through the kit (dilLine / kit card rows), BAL numbers only; tests + robot again (cards/day after) on Fold 755x1000 + iPad 1180x820.

## STEP 2 + 3 DONE (EVENT-CULL-2 session_018GAZk9bSNSShZmbm3x7nrV, 30/11) — branch review/event-cull, base LIVE 98d3566b
PRIORITY #1 CHECK ('vô dụng', 'trung y', 'Tạ ơn', 'Thôi'): OD 2 (L2900 jdc REMOVED, the event-cull row) | ledger 0 | claims 0 | main: j72c / jtoil / jty / jdh / jdh3 / j17 / j83 / j8 / jnf / jctn | review/* 0 | reused: kitNotice §42.2, KIT 32.10 close («Thôi» = ✕), j17 dilLine labels, wdAutoFor, stat-pace spSee.
KIT CHECK: reuses kitNotice (§42.2), the kit ✕ (KIT 32.10 close-only «Thôi»), dilLine / kit option rows (tốn / được / mất / kèm), kitPanel (unchanged parts). No new kit part, no CSS.
| # | what | result |
|---|---|---|
| 1 | A: 4 taste seeds CUT (court-040, craft-013, craft-036, fam-065) + their 4 dlg rows; pf_lich step 2 REWRITTEN (premise must keep 2 hồi): «may đủ 40 bộ / 20 bộ + bạc / cho thợ {land} vào phường» (quantity / craftsmen, no style pick); fam-043 each pick hands a REAL piece to the daughter (j72c `toA` = new piece into {A}'s chest named under Được; `give:"tram"` = her own cheapest unworn free trâm leaves her chest, named under Tốn, road shut when she has none); court-009 kept (its 3 picks already trade TH ↔ Sủng ↔ Danh, real), neutral ok line | j72c-realpin ALL PASS 11, j72c-play ALL PASS, j72c-oldsave ALL PASS (count now read from the build), tier-b14-oldsave j72 256/0 (the 91 «wc» FAIL = same on LIVE) |
| 2 | C: toilette — praise with no real answer → no card, one Sổ ghi line; praise WITH jtoilr answers (Tặng lại / Hỏi bí quyết) keeps the card, «Tạ ơn / Cảm tạ» = ✕; scold / tease: «Cười trừ / Cười cho qua / Im lặng lui đi» → ✕; Xin lỗi / Đáp lại / Đáp trả name the real numbers (toilBackW, stat-paced as fmt); jtoilr matches cards by kind | toil-react (only «Hỏi bí quyết costs regard» FAIL = same on LIVE), toil-tease 0 fails, toil-react-layers OK |
| 3 | D: trung y — «Khoác y phục rồi đi» REALLY dresses her (wdAutoFor, Tốn BAL.ty.dressK = 1 khắc, Được names the robe), «Vẫn đi» Mất Danh/Đức, «Ở lại» → ✕ | d-row37 ALL PASS 18 (C1–C5 new) |
| 4 | one-button no-change cards → kitNotice + Sổ ghi: «Điềm báo · Đã rõ», «Tiếng thơm / Tiếng xấu · Đã hiểu» (Được/Mất kept in the notice text), the WORN title's «lên bậc · Đã hiểu» (fx applied at once). KEEP with proof: «Kỳ nguyệt sự» (4 real roads; Báo đúng ngày cất thẻ bài), «Danh hiệu mới · Đeo ngay» (wears it, opens the bonus pick), «Đeo «…»» bonus picker (real bonus) | dress-fix PASS 27, title-notice-tap PASS 12, notice-scan OK |
| 5 | decline roads (Không dự, Ngồi xem, Đứng xem rồi về, Lễ Phật rồi về, Không cược chỉ xem, Để sau …): j17 `dilDecl` at the ONE outer showModal entry (jnolock) gives a drawn bare decline road «được: giữ <what the other roads cost> · kèm: không có <what they win>» + the same hint for the cost-mode card; close-only «Thôi» stays ✕; roads with their own line untouched | decl-roads ALL PASS 6 |
| 6 | craft plain tier: Được «thành phẩm <bậc> khi chơi N phần» (was «ĐƯỢC không»); «Tắm gội chờ giá» ksp / nfsum / ctnsum = one kspGoX line | robot after: «giấy thường ⟨ĐƯỢC thành phẩm Thường khi chơi 5 phần⟩» |
| 7 | night1 «Hầu chuyện» VERIFIED real, NO code change: the tap grades the night and opens «Đêm thị tẩm»; every night2 road runs nightFx(s) → Sủng through stat-pace (good talk +6, poor +5 at Sủng 5). The audit's 0 % = robot measured the night1 tap alone. TALK-MERGE session was inactive (message refused) → note here for MAIN | night1-talk-real ALL PASS 10 |
| 8 | robot 1 year AFTER (eventcull-run 6 lives × 36 wk each device): cards/day **15.56 → 15.25** (Fold 17.20 → 17.40 · iPad 13.88 → 13.16; lives differ per run). Targets: trung y no-change taps 148 → 28, praise no-change 14 → 0, Điềm báo 7 → 0, Tiếng thơm/xấu 9 → 0, taste picks 0. Table: dev/reports/event-cull-runtime-after.md. Real taps + shots Fold 755x1000 + iPad 1180x820: dev/test/event-cull-shots.js ALL PASS 12; shots on CDN img/_review/event-cull/ (8 files; verdict giver wipes) | 0 page errors |
NOTES for MAIN / owners (not changed, law 16): (a) j1 fmt skips spSee for «sung» only → every Sủng mark shows the RAW rise; near the next rank bar stat-pace lands much less (Sủng 40 rank 0: raw +8 → +1..+4) — a whole-game shown-vs-landed gap for the stat-pace owner. (b) «Xin lỗi» real tap: the kit act card confirms via its hold plate `.khplate.khgo`; the shots test runs the road's go (logic), the tap path is the kit's, unchanged. (c) save-unseen-lists: see PROGRESS (long run).
