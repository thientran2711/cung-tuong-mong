# E2-EV-TIER7 — law 2 content family: event cards with 4–7 buttons → ≤3 Nhẹ·Vừa·Nặng

worker of FOREMAN E2 c2 session_01DgYSWkxEpTVy9PNXxGbd75 · session_01DgYSWma84mkNRwuwydMu3H · depth 3 · START_CTX ~3 % (estimate)
PRIORITY #1 CHECK: OD law 2 (START_CORE ★2, 27/11 ~00:46Z, 30/11 ~01:34Z/01:41Z, NO MULTI-STEP 30/11 ~08:05Z) + L2897 (outcome variants kept, game auto-picks best for her, NPC best for them) | main 6d7126ea: jstory.js twin6/twinsLast/twinNpc (BAL.twin.on, «…, không dùng bạc»), j70.js PEND.j70start, jstory opts67 ALT67 alts + pledge67 | review/*: E-TIER-B14 (already in LIVE: composed stances = 3 NHẸ·VỪA·NẶNG, not redone) | claims: MAIN 216 12:40Z order → E2.
KIT CHECK: no kit part added or changed (data / engine only; the kit option rows show fewer rows).

## BEFORE (scan on LIVE 6d7126ea; scratch scripts scan1.js static seeds + p2.js/p4.js in-page ARC67/RDC)
ROOT CAUSE: every composed family already has ≤3 stances (E-TIER-B14). The 4th–7th buttons are the bạc TWIN «…, không dùng bạc» (jstory twin6 → twinsLast puts a 2nd button for EVERY bạc way after the 3 tiers) = 2 buttons in ONE tier (breaks law 2 «never 2–3 buttons inside one tier»). Main roads also add hand alternates ALT67 + the «nhận lời, lo liệu» pledge button; 98 hồi have 4–6 real ways.

| family | cards | ≤3 btn | >3 btn | how the >3 is made | samples |
|---|---|---|---|---|---|
| j68c comps (j68sd) | 460 | 170 | 290 (4: 246 · 5: 44) | 3 stances + 1–2 bạc twins | j68c-day-001 (3+1), j68c-serv-034 |
| j7c (j7sd) | 81 | 0 | 81 (4: 51 · 5: 30) | 3 stances + 1–2 twins | j7-021 (3+1), j7-061 |
| j71c fest comps (j71sd) | 80 | 30 | 50 (4: 42 · 5: 8) | 3 + twins | fc-newyear-c02 |
| jworldc (jwsd) | 91 | 44 | 47 (4: 42 · 5: 5) | 3 + twins | wc-away-001 |
| j70 «Bày mưu» card (PEND.j70start, every OWN70 act × target) | 1 builder | – | all with a bạc route: 4–7 | 3 ladder routes + ≤3 twins + «Thôi» | j70c-* (7) |
| rd main-road hồi (ARC67 + composed RDC parts) | 4896 beats | 2484 | 2412 (4: 1986 · 5: 384 · 6: 38 · 7: 2 · 8: 2) | raw ways + ALT67 hand alts / twins (+ pledge when poor); 98 hồi have 4–6 RAW ways | rd:ch_co#6, rd:thd_tro#5, tt_mat_11#t1 (5 raw), bd_san_10#x1 (5 raw), RDC 627 parts 3 ways + 0–3 twins |
| j72 / nr / ky | – | all | 0 | (ev-speech-r2: fit) | – |

## PLAN (one rule, whole family — law 11)
1. FOLD THE TWIN INTO ITS WAY (engine, jstory twin6 / opts67 alts / j70start): ONE button per way. The bạc way and its no-bạc twin (or hand alternate ALT67) are the SAME tier's two real cost variants; the card shows the one she can pay NOW — Bạc if she has it, else the twin «…, không dùng bạc» with its Sức (exactly what twinNpc already does for every NPC, law 1). Face = that variant's Tốn/Được/Mất (law 3, nothing hidden); the button never reads «thiếu bạc» dead. Pledge «nhận lời, lo liệu» stays only where the hồi has room (<3 buttons).
2. CONTENT: the 98 hồi with 4–6 raw ways → merge to ≤3 by cost+result (look-alikes of the same result kind merge; the merged way's outcome kept as a variant — L2897).
3. j70 «Thôi»: cut where the kit choice frame has its own ✕ (law 3: no-effect button), else kept — checked at runtime.

## FOREMAN E2 RULING (c2, 30/11 ~14:50Z) — twin fold STOPPED
Law 2 end «the player picks by what she can pay / is willing to lose; a bạc road always has another road of matching tier» → her twin stays a real choice. The twin fold (06e792c6) was REVERTED (1e55a11b). Twins stay a 2nd button «…, không dùng bạc» until the kit plaque can switch Bạc ↔ Sức on ONE button:
**KIT REQUEST pay-with switch on kitPick plaque (bạc twin, law 2)** — filed at END of dev/handover/FOREMAN_B_STATUS.md (ec9d8a95, keeper B-KIT-ROWS-5). When KIT READY: the fold is one small change (jstory twin6 / opts67 alt67 / j70start / jky give the plaque option.tw instead of a 2nd option); the reverted commit 06e792c6 + its test rewrite (bac-twin-scan rich/poor) is the starting point. NPC twinNpc auto-pick unchanged (law 1).

## WHAT SHIPS (review/e2-ev-tier7 from LIVE 6d7126ea)
1. **rd hồi law-2 guard** (dev/build/jstory.js `mg67`, wraps opts67 before the twins): a hồi that shows MORE than 3 of its own ways (79 hand-written road hồi have 4–6 distinct ways: cnv 26 · pt 21 · ch 9 · bd 6 · thd 5 · dtq 3 · tt 2 · td 2 · ke14 2 · cn 1 · nc 1 · tm96c 1) shows 3 buttons. The most alike ways join (same ending +3, same stance flag +2, shared Được / Tốn kinds +1 each; ties: nearer in the hồi), until 3 are left. Each joined group = ONE button = the variant best for her when the hồi is first shown (every Tốn payable → a road to a «win» ending → best odds → lighter Tốn → a random one of equals), kept on the thread `A.mg[beat]` = {sig, k, g} so the face, the tap (res67 re-reads opts67) and a reload read the same way; the other variants stay real (another life / another moment). Indices = the shown list (stable, checked). BAL.mg67.max = 3 (law 4). No data file edited, no way deleted (L2897).
2. **j70 «Bày mưu» card** (dev/build/j70.js PEND.j70start): «<act> ngay» + 3 ladder routes = 4 non-twin buttons → «ngay» (NHẸ: no prep, most easily caught) · VỪA = the ladder's two lighter routes as ONE button (the one she can pay, else the lighter; the other stays a route of the method) · NẶNG route. «Thôi» is already the kit ✕ (KIT 32.10 kitCancelIx), not a button.
3. j68c / j7c / j71c / jworldc / ky: NO non-twin excess (3 stances each since E-TIER-B14) → unchanged.

## AFTER (build e5d8e332; scratch p9.js / bac-twin-scan / j70-tier / shots.js)
| family | BEFORE >3 (own ways) | AFTER >3 (own ways) | with twins (waits kit) |
|---|---|---|---|
| j68c 460 | 0 (3 stances) | 0 | 290 cards 4–5 «twin, waits kit» |
| j7c 81 | 0 | 0 | 81 «twin, waits kit» |
| j71c 80 | 0 | 0 | 50 «twin, waits kit» |
| jworldc 91 | 0 | 0 | 47 «twin, waits kit» |
| j70 Bày mưu (11 acts) | all: ngay + 3 routes = 4 | 0 (≤3: j70-tier C) | + ≤2 twins «waits kit» |
| rd hồi 4896 (test life) | 79 hồi 4–6 distinct (static); 19 visible in the scan life | 0 (own ways: 3 → 4436, 2 → 458, 1 → 2) | 4 → 1937 · 5 → 357 · 6 → 27 «twin, waits kit» |
| ky | 0 | 0 | twins «waits kit» |
Merge check: 19 merged groups in the scan life; 3 groups hide a variant with a different ending when the «win» variant's Tốn is not payable then (ch_co_6#x1, ch_co_8#x1, ch_benh_7#x1) — the win way shows whenever she can pay it. Rebuild of every hồi twice = same buttons (0 unstable).

## SHOTS (scratch, not committed; Fold 755x1000 + iPad 1180x820 @2, Bạc 0, taken on the twin-fold build before the revert: rows = the same kit plaques)
j68c-day-001 · j7-021 · fc-newyear-c02 · j70 Bày mưu · rd tt_co_11#x1 (merged hồi): 3 kit option plaques each, inside the box, ✕ on the Bày mưu frame; nothing cut. Fold j68c-day-001 cast failed once (random roster; iPad shot fine).
FINDING (pre-existing, not changed): j70 «Hạ độc ngay» costs Bạc 20 (ACT cost) with no twin and shows while she has 0 Bạc; its Tốn (Đức 10 + Bạc 20) is above the VỪA route's «không» — law 2 «cost rises by tier» on the ngay button → FOR FOREMAN E2.

## TESTS (branch vs LIVE 6d7126ea, same box)
| test | branch | LIVE |
|---|---|---|
| bac-twin-scan / MUT=twinoff | ALL PASS / 6 FAIL (mutant must fail) | – |
| j7c-play · j68c-play · j71c-play · wc-play | ALL PASS ×4 | – |
| j70-tier / MUT=all | ALL PASS (130 routes, 11 acts) / FAIL (mutant) | – |
| rdc-play | ALL PASS (59) | – |
| road-end | 51/51 | 51/51 |
| road-saves | 5/7 | 5/7 (same 2 random-road FAILs) |
| tier-b13-b3 · hadoc-loop · story-deadline · chap-label | PASS | – |
| ag-paywin | 3 FAIL | 3 FAIL (same) |
| tier-b13-oldsave / tier-b14-oldsave (old = LIVE) | 2 / 91 FAIL | 2 / 91 FAIL (same: the tests expect a pre-B13/B14 old build) |
| rdc-oldsave (old = LIVE) | 1–2 FAIL (random slot) | 1–2 FAIL (random slot) |
| kyngo-oldsave | ALL PASS (12 saves) | – |
| act-audit dau,cao Fold 755x1000@2 | done errs=0 · blind-before 0 · plaques 0 · KOPTS reads 1305 | done errs=0 · blind-before 0 · plaques 0 · KOPTS reads 2084 (fewer reads = fewer buttons per card) |
| quickcheck HEAD e5d8e332 (run 3, full; runs 1–2 cut by my 25-min cap) | FAIL: core gate LOOK-FAMILY 1 (iPad «Tâm trạng · Ngươi» covered by a «Tiền truyện» scene) + perf buổi 3450/1796 (median of 3; new runs 3450,1516,4743) · old save ok · other core gates PASS | – |
| look-family-scan ×3 each (pre-existing flake check) | PASS, FAIL 1, PASS (fail = «Tiền truyện» scene over the «Tâm trạng» panel) | FAIL 1, PASS, FAIL 2 (same «Tâm trạng · Ngươi» fail) ⇒ pre-existing, not this change |
| quickcheck.js perf --runs 7 (new/live medians) | render 276/266 · tab 596/551 · buổi 1818/1834 (buổi gate clears) · tasks>200ms 39/34 · old save ok | FAIL longTaskMaxMs 3433 vs 2071 (limit 3314): per run new 3704,1876,3639,3233,3306,3559,2084 · live 6524,2010,1588,2117,3064,2132,1846; in run 3 this gate PASSED (new 3905,1749,3286 vs live 2899,3110,…). 19 selection rerolls (random lives) ⇒ reviewer please re-run; mg67 does work only on the 19 hồi with >3 ways (cached per beat) |

## r2 fix (E2-EV-TIER7-2 session_01DgYSWnxx2rhMXZDcqU9vZF · depth 5 · for FOREMAN E2 c4 · fixes RV-E2-29 FAIL)
PRIORITY #1 CHECK: OD law 2 (27/11 ~00:46Z, 30/11 ~01:34Z/01:41Z: merge only same-tier duplicates, keep every FEATURE) + L2897 | main d127a760: jstory mg67/opts67, jroad rdHpTag/hpNo (b.o.indexOf), j96 tm96 copies, j70 PEND.j70start, jecon econSchemePrice, jtamco econLack/ptLand, jptime ptHarmSend | review/*: review/e2-ev-tier7-rv-e2 020ac049 (base) | claims: RV-E2-29 FAIL (report e2-ev-tier7-rv-e2.md).
KIT CHECK: reuses kitPick option plaques + oddsChip + the Bày mưu frame ✕ (no kit part added or changed; data / engine only).
Branch: review/e2-ev-tier7 = 020ac049 (branch on LIVE d127a760) + r2 commit(s) below. LIVE has since moved (265b8b62); the reviewer merges as usual.

### 1. mg67 — no forced join (law 2 keep FEATURE, RV-E2-29 item 1)
mg67 (jstory) now joins ONLY (a) the hand-tiered pairs of `MG67H` (17 beats, each pair read from the road text: same endings, same stance flag, same result kind, same kind of act; never ✦ rare, never a help-ask way) and (b) true duplicates (same name + endings + flag; never rare). Nothing else: a beat still above 3 keeps every way → «FOR MAIN content ruling» below. The «best for her» pick ranks by what the variant gives first: payable → better ending (win > mid > lose) → more Được → odds → lighter Tốn → random. A.mg cache is versioned (v:2) so a life saved with the old forced joins recomputes. Pledge (S.pl67.i) saved on a 4–6-way hồi is re-found by name, else dropped (reviewer's minor note).
Scan (law 11, ALL 98 beats > 3 ways in 66 hồi; 79 of them have > 3 distinct names): `dev/tools/mg67-scan.js` + `dev/tools/mg67-maxshow.py` fold the if/need pairs that exclude each other (need th ↔ S.thDead, A.n2 ↔ thdHocTwo, egKidBig/KIDX, CHU_R ↔ srv.risen, MATQ ↔ qOn, pfO pairs …) → only 25 beats can really SHOW 4+ ways together; the other 73 never show more than 3 (no join needed, none done).

| beat | ways together → buttons | joined (one button, both kept as real variants) | why same tier / same kind |
|---|---|---|---|
| tt_co_11 x1 | 4 → 3 | «Xin Hoàng thượng nghe lời cha» ⊕ «Xin giữ cha ở lại» | both petitions for cha's side, mid/lose, Sủng cost (NHẸ «chọn người hiền» free · NẶNG «nhắc tên môn sinh» Sức 5 win/lose) |
| dtq_bien_7 x1 | 4 → 3 | «Đề cử lão tướng» ⊕ «Chịu tướng Binh bộ làm phó» | both the compromise appointment, win/mid |
| dtq_binh_10 t1 | 4 → 3 | «Chạy sang Đức Thọ cung xin Thái hậu nhắn ngài» ⊕ «Viết vội mấy chữ xin ngài đừng động binh» | same plea to ngài, same wx/lx/loss; the help-ask way («Nhờ {eun}») untouched |
| pt_hai c1 | 4 → 3 | «Mời {v} xem danh mục» ⊕ «Đáp: biển lấy của ai…» | both answer v's question (VỪA); NHẸ silent · NẶNG rumour |
| pt_su_5 c1 | 4 → 3 | «Tâu xin bỏ câu ấy» ⊕ «Đổi ‘mỗi năm’…» | both petition to change the clause, Sức 1 |
| pt_su_6 c1 | 4 → 3 | «Xin cho mình ngồi gần dãy sứ» ⊕ «Tâu Hoàng hậu: phi tần không nên ngồi gần sứ» | both keep v from the envoys by asking |
| pt_su_7 c1 | 4 → 3 | «Rủ Thái hậu cùng xem» ⊕ «Xin Hoàng hậu cấm…» | both ask a senior lady to stop it |
| pt_su_9 c1 | 4 → 3 | «Đáp: người giỏi…» ⊕ «Mời em trai {v} cùng Trọng Lữ đọc sách» | both answer v's jab openly |
| pt_su_11 c1 | 4 → 3 | «Mời {v} đứng cạnh mình tiễn sứ» ⊕ «Đáp: {tx} về rồi…» | both answer v openly |
| pt_tang c1 | 4 → 3 | «Đáp: y có độ điệp…» ⊕ «Cười: cung {v} cũng có đạo sĩ…» | two verbal retorts (talk family, law-2 example) |
| pt_tang_5 c1 | 4 → 3 | «Từ chối: khoang thuyền là ân…» ⊕ «Chỉ nhà {v} sang thuê thuyền Tân La» | both decline the hold |
| pt_tang_9 c1 | 4 → 3 | «Xin … cho khám phòng hắn» ⊕ «Sai người bắt thái giám ấy tra khảo» | both seize the relic from him (Tai mắt gain) |
| pt_dang_7 c2 | 4 → 3 | «Đáp: ngọc là của {mh}…» ⊕ «Mời {v} góp một phần chuộc» | both answer v about the pearls; the bạc way gets a same-tier non-bạc road (law 2) |
| ch_co_5 x1 | 4 → 3 | «Chép sổ, dâng cô mẫu» ⊕ «Dâng thẳng lên Hoàng thượng» | copy the book and hand it to a patron, win/lose, Sức 4 both |
| ch_co_7 x1 | 4 → 3 | «Tiến cử tướng trẻ» ⊕ «Xin chia: một chính một phó» | both name a non-kin general, win/mid |
| ch_co_11 x1 | 4 → 3 | «Xin cô mẫu cho ngồi cùng bàn» ⊕ «Đứng ra nhận phần của cô mẫu» | both take up her mantle, win/lose, Sức 5 |
| ch_benh_6 x1 | 4 → 3 | «Mời Hoàng hậu đứng, ngươi đứng kề» ⊕ «Nhường {v} để nàng nợ ngươi» | both yield the place, mid/lose, free |

**FOR MAIN content ruling** — left unmerged (4 ways each), no honest 3-tier fit without losing an act / ending / feature:
| beat | the 4 ways (endings) | what a merge would lose |
|---|---|---|
| ch_co_8 x1 | Làm theo lệnh (mid/lose) · Chôn gói vải nơi không ai đào (win/mid) · Đến báo {v} (win/lose) · Trả gói vải, từ chối (mid) | obey vs fake vs betray vs refuse — 4 different acts |
| ch_co_6 x1 | Nhận là mình xem sổ (win/lose) · Để lời nghi dồn về {v} (win/mid) · Xin Thái hậu ra mặt (mid/lose, needs th) · Quỳ im, nhận phạt chung (mid) | confess vs deflect vs ask TH vs silence |
| ch_co_10 x1 | Đề nghị lối giữa (win/lose) · Để cô mẫu tự đánh (mid/lose) · Đứng về phía Càn Ninh cung (mid/lose, flag cn) · Nâng chén lảng đi (mid) | the cn side flag (later chapters) |
| ch_benh_7 x1 | Đưa bã thuốc cho lương y (win/lose) · Đặt bẫy (win/mid, Bạc 20) · Lặng lẽ thay người sắc thuốc (mid, Bạc 30) · Tâu ngay (mid/lose) | 4 different acts and endings |
| thd_hoc_10 x1 | Tâu tên {n1} (win/lose) · Tâu: mỗi đứa một tài (win/mid) · Tâu tên {k} = her own son (mid/lose) · Chỉ dạy chữ (mid) | her son's road (core feature: có thai / con) |
| dtq_bien_9 t1 | Dâng thư can (thu) · Nhờ Hoàng hậu chuyển lời (thu, help-ask RDHP) · Thêu bản đồ ải bắc · Giữ lời, chờ | the help-ask road (law 6b) |
| td_tha_6 t1 | Bỏ bạc chuộc đất mộ · Nhận lời nhà {v} (hate) · Nhờ {foe} (mercy, help-ask; only when foe exists) · Gác lại | stance flags hate/mercy + help-ask |
| tm96c c6 | Chôn chặt tình cũ (c_ally/c_dead) · Xin ban hôn (c_wed) · Gặp chàng một đêm cuối (c_bimat/c_lo) · ✦ Giả chết, theo chàng rời cung (c_tron, RARE) | a rare ending (RARE_ENDINGS); 4 endings |
Suggested ruling options for MAIN (not done here): (a) allow 4 at these story climaxes, or (b) a content rewrite per beat (e.g. ch_co_8: NHẸ Trả gói vải · VỪA Chôn nơi khác / Đến báo {v} as one «làm trái lệnh» with both outcomes · NẶNG Làm theo lệnh) — that joins two different acts, so it is hers to rule.

### 2. help-ask identity (RV-E2-29 item 2, whole family)
mg67 returns the ORIGINAL way objects. The other copies of road ways (jstory bạc-price copy, j96 tm96 cost copy) now carry `src67` → their original; jroad rdHpTag, the hpNo filter and the refusal flow find a way by `b.o.indexOf(o.src67||o)` (a bạc-priced tagged way lost its tag on LIVE too — fixed with the family).
Gate `dev/test/mg67-gate.js` (new): static S1 originals · S2 joins = hand pairs / true duplicates only, never ✦ · S3 no tagged way joined away, every tagged shown way keeps rdHpTag · runtime R: the real opts67 chain on all 98 beats → «0 lost». MUT=copy (copies again) → 29 FAIL.

### 3. j70 «<act> ngay» (RV-E2-29 item 3, reviewer ruling)
- ngay's tier follows its Tốn on the SAME BAL scale as the routes (BAL.j70c.tier.pts: no prep, its Bạc band; cut → NHẸ/VỪA/NẶNG): Hạ độc 20 / Bỏ xạ hương 30 / Hủy dung 30 → NHẸ · Mua chuộc bà đỡ 50 / Rút thẻ bài 40 → VỪA · no-bạc acts → NHẸ. The card stands in tier order; ngay and a route of the SAME tier are ONE button (never two in one tier; the one she can pay, the act itself before the route, else the lighter Tốn). Acts whose ladder has 2 tiers (pond, rumor) show 2 buttons.
- every bạc ngay has its twin «<act> ngay, không đợi thời cơ, không dùng bạc» (waits-kit twin form, after the ladder like every twin): Tốn = the act's other costs + Sức of its tier (twinSuc). Engine: `S.nb70` marks her flow; the act's own Bạc checks (ACT ok, jtamco econLack/econRoadOk) see the price lent, and the act's own run (ACT f) gets it lent and takes back what it spent, paying Sức instead — inside the check / run only, so her Bạc never moves and the Sổ ghi writes only «Không dùng bạc: … Sức -N» (checked: direct, «cách làm» card, sent-servant errand landing via ptLand, «Thôi» drop; pay-on-success refusal = no Sức).
- Gate j70-tier C2 (new): every act at Bạc 0 and rich: ≤3 own buttons, one per tier, rising; ngay tier = BAL; bạc ngay has its no-bạc twin. MUT=all still FAILS.

### Shots (scratch only, not in git; Fold 755x1000@2 + iPad 1180x820@2, built from rdc-shots flow; looked at)
ch_co_8 x1: 4 kit plaques «Làm theo lệnh» back (FOR MAIN, not merged), nothing cut · tm96c c6 (rare forced on): all 4 incl. «✦ Giả chết, theo chàng rời cung» · tt_co_11 x1: 3 plaques (merged VỪA) · j70 Hạ độc at Bạc 0: «Hạ độc ngay» (Tốn Đức 10 · Bạc 20) + its twin «…, không dùng bạc» (Tốn Đức 10 · Sức 10, odds word) + routes and their twins, ✕ on the frame, inside the box. 0 page errors both devices. Plaque art showed «Đang thỉnh tranh…» (CDN blocked in the box) — pre-existing, not this change.

### Tests (branch 8c08a2ff vs LIVE d127a760, same box)
| test | branch | LIVE |
|---|---|---|
| mg67-gate (new) / MUT=copy | ALL PASS (98 beats static, 98 runtime, 0 help-ask lost) / 29 FAIL | – |
| j70-tier (+C2) with old save / MUT=all | ALL PASS (130 routes, 11 acts, old save 118 plots) / 17 FAIL | – |
| bac-twin-scan | ALL PASS | – |
| rdc-play | ALL PASS (59) | – |
| road-end | 50/51 (Pixi «updateLocalTransform» page error) → rerun 51/51 | 51/51 |
| kyngo-oldsave (old = LIVE) | ALL PASS (12 saves) | – |
| hadoc-loop | ALL PASS | ALL PASS |
| ag-paywin | 3 FAIL | 3 FAIL (same, pre-existing) |
| quickcheck (perf runs alternate new/live) | QUICKCHECK PASS · old save ok · render 259/267 · tab 455/522 · buổi 1775/1927 · tasks>200 33/33 · longTaskMax 2030/1779 (gate clears) | – |
| twin ngay probe (scratch) | Bạc 0: poison/huydung via errand + direct → Bạc stays 0, Sức −10…−17, one «Không dùng bạc» line; block refused → no Sức; Thôi → nothing | – |

RV READY review/e2-ev-tier7 8c08a2ff.
