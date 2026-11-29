# E-TIER-B14-RV2 — fresh BIG review of review/e-tier-b14 @ cc9eee64 (part-1 fixes + part 2) — VERDICT: PASS **930f9e69** vs LIVE e1130869 · NOT LAND-READY on LIVE 51a310e2 (merge + delta gates, see the end) · **RV2b: LAND READY on LIVE b6d0d649 = tip of review/e-tier-b14-rv2-m2** (see «RV2b MERGE» at the end)

depth 6 · START_CTX ≈ 4 % (1M; get_session read 0, own estimate) · reviewer for FOREMAN E C14 (session_01DgYSWpyWaZcbKbAEmW6RjE) · session_01DgYSWoEwxV3Dmf82Bi5pDk

PRIORITY #1 CHECK ('e-tier-b14 tier twin j70c kyngo'): OD 27/11 ~00:46Z law 2 canon overwrite | main LIVE e1130869 (unchanged during the review) | review/* e-tier-b14 cc9eee64 (this) + e-tier-b14-rv-m 4c9d3dc6 (FAIL part 1) | claims E-TIER-B14f session_01DgYSWmTK3Su37GYkf6hpT6 (no other reviewer).
KIT CHECK: reuses the kit choice card (Fold hanging plaques / iPad fanned cards), option plaques with the «Tốn» line, oddsChip on «Ra tay ngay», the ✕ on «Bày mưu»; no UI part added or changed. kit-std-scan Fold + iPad total 6 (baseline 28) {X06 4, X08 2}. dev/kit/KIT_CHECKLIST.md: no line touched.

**Land sha: 930f9e69 on review/e-tier-b14-rv2-m** = cc9eee64 + ONE test-only commit (below). LIVE e1130869 is already in cc9eee64 (no merge needed). Rebuilding cc9eee64 with dev/site/build_site.sh changes only the build line of index.html → the committed build is the sources' build.

## Fix I made (test-only, law 14)
dev/test/kyngo-unit.js test 14 still held the old r2 F5 rule «vat_ngu not eligible when Bạc < price» and **FAILed on cc9eee64** (LIVE PASS): the worker's last kyngo-unit run was f8319748, before the buy twin e39bddb3; the B14f gate list does not include it. With the C14 buy ruling every buy option has its «…, không dùng bạc» twin paid in Sức, and a Sức price never disables a button (checked: 0 Bạc + 0 Sức → the twin plaques stay enabled, only the Bạc plaques are disabled → no dead card, F5's purpose holds). Test 14 overwritten in place: poor → eligible through the twin; BAL.twin.on=false → not eligible; rich → eligible. Branch PASS · LIVE FAIL 14 (= the old rule fails the new line) ✔.

## (1) Part-1 FAIL list — fixed
| item | result (my run on cc9eee64) |
|---|---|
| FIX 1 twin cap vs reviews/e-tier-b14-twincap.tsv | bac-twin-scan ALL PASS: 145/145 rows laddered and rising (4 rows j68c-day-010 / j68c-kid-011 «from seed», not castable); ladder 0 not rising · MUT=twinoff FAIL 6 ✔ · MUT=flatcap FAIL 2 ✔ |
| FIX 2 KIND 18 → 0 | tier-text-scan KIND 0 · MUT=dropkind FAIL ✔ |
| RULING passive NẶNG 61 → 0 | PASSIVE 0 · MUT=passive FAIL ✔; my own scan: 98 Sức-only-gain ways, 0 on NẶNG, 19 on VỪA (ruled «not touched») |
| FIX 3 gates not run | run below (button-crawl alone, hooks 93–96, kit-std-scan, quickcheck, q-softlock A/B) |

## (2) Gates (re-run by me)
| check | result |
|---|---|
| build reproducible | build_site.sh on cc9eee64 → only the build line differs |
| validators j7 / j68 / fseeds / wseeds / j72 / j70 / kyseeds | 0 errors each (fseeds 31, kyseeds 18 old warnings) |
| tier-text-scan + MUT passive / dropkind / floor | ALL PASS (968 sets, 2777 ways, all matched to the writer by text) · FAIL ✔ ×3 |
| bac-twin-scan + MUT twinoff / flatcap | ALL PASS (ky 8 buy encounters listed with twin) · FAIL ✔ / FAIL ✔ |
| tier-b14-oldsave vs LIVE + MUT wcOm=id / wcOm=first / j7c4 | ALL PASS (j7/j68/j71 12 each, wc 91, j72 256) · 91 / 230 / 12 FAIL ✔ |
| j70-tier vs LIVE + MUT=all | ALL PASS (130 routes, 11 acts, old save 121 plots) · 28 FAIL ✔ |
| kyngo-oldsave · kyngo-eq · KY_BUILD=LIVE build | ALL PASS 12 saves · PASS · FAIL 304 ✔ |
| kyngo-unit | **FAIL 14 on cc9eee64** → fixed in 930f9e69 (above): PASS; LIVE FAILs the new 14 ✔ |
| play: j7c / j68c (460) / j71c / wc (91) / j72c (256) / j70c (78) / kyc | ALL PASS (j7c-play 1 flake «choice applies real changes» in the first run; then 2/2 PASS on branch and 2/2 on LIVE) |
| ag-paywin | FAIL 2, 3, 5 on branch = the SAME 3 on LIVE (pre-existing) |
| scent.test | «seed 2: T6b npc→npc copy mai/tram» on branch = LIVE (pre-existing) |
| time-spill-guard | PASS |
| button-crawl ALONE | GATE PASS · 615 s · taps 106 · 0 sure faults |
| coregates G1 / G2 / G3 | PASS (G3 Fold MISSING 328, floats none) |
| G4 hooks 30–85, 92, 94 q-softlock, 95, 96 kit-std-scan / noise-hygiene | PASS; kit-std-scan 6 (baseline 28); noise-day ADVISORY |
| G4 90 button-crawl in the sequence | crawler killed at the 600 s cap («page closed») — the known cap; alone PASS (above) |
| G4 93 press-keep | FAIL 1 «Tuyển chọn · Cúi đầu chờ xét · row covered by #kveil» in the sequence; A/B alone ×2: branch FAIL 1 / PASS, LIVE PASS / FAIL 1 (same row, iPad) → the load-veil flake, pre-existing |
| q-softlock A/B | branch 3/3 PASS (1 in coregates + 2 alone) · LIVE 2/2 PASS |
| kit-tier-lead + KMUT | ALL OK 7 tier leads · KMUT=1 FAIL 4/10 ✔ |
| quickcheck.js (old save from LIVE + perf), 3 runs | old save ok in all 3. Run 1 (while my shot script loaded) PASS 676 s: new/live tasks>200 ms 32/73. Run 2 alone FAIL: tasks>200 ms 61 vs 33 (limit 50) — per life new [61,57,69] live [32,33,65]. Run 3 alone FAIL on absolute ceilings: day life longTasks200 77 > 72, longTaskMaxMs 5057 > 5000 — LIVE in the SAME run had a 78-long-task life (would break the same ceiling); per life new [77,38,65] live [78,24,52]. Pooled 9 lives each: new [68,30,32,61,57,69,77,38,65] vs LIVE [73,67,…,32,33,65,78,24,52] = the same bimodal ~30/~65 spread on this shared 4-core box; render/tab/buổi ms equal or better. The branch changes seed data + choice rules only (no render path). → judged NOISE, not branch-born; Foreman E may rerun quickcheck on a quiet box before landing. |

## (3) Law scan on a real sample — text READ
Sample 45 converted sets, LIVE vs branch side by side (my dump of j7sd/j68sd/j71sd/jwsd/j72sd): j7 10 (incl. j7-009, j7-030, j7-050), j68 10 (incl. j68c-day-001, j68c-sea-003), j71 8 (incl. fc-xb-c02, fc-newyear-c02), wc 8 (incl. wc-ngoai-003, wc-tang-001), j72 9 (incl. j72c-court-049, j72c-court-061). Plus my own structural check over ALL 968 sets: ≤3 ways, way i Σgain == Σloss == i+1 steps, every way has gain AND loss, cost in points strictly rising in tier order (0 exceptions), no Sức-only way on NẶNG.
- Law 2: every set ≤3 tiers, Tốn and Được rise by tier (1/2/3 steps; NẶNG strictly highest in cost and gain); merged stances recorded in `om` (old saves read the sibling: oldsave gate). Bạc ways all carry a matching-tier twin (scan + cards seen: j7-030 «…, không dùng bạc», j68c-day-001 NẶNG Bạc 80 → twin Sức 20).
- Law 3: no cost-only way (check over all 968). Law 4: every number = steps × BAL.<fam>.fx / BAL.altK / BAL.j70c.tier; cards print BAL values (Sức 16 = 2×8, Danh 9 = 3×3 on fc-newyear-c01). Law 7: no % on any card; odds in words («Mong manh» on «Ra tay ngay»). Law 1: wc NPC round uses the same stances + twinNpc by tier; j70 NPC plotters on the same ladder (j70-tier), kỳ ngộ NPC takes the twin (bac-twin-scan).
- Writer oddities kept from LIVE (not tier faults, already ticketed by the worker): j7-030 «lanh» friend.X gain + grudge.X loss on the same person; j72c-court-023 «Từ chối thẳng» costs Bạc; j70c-poison-002 «thuê thợ bạc» route has bạc 0.
- **REST FLOOR (33 sets) — judged OK**: one named condition (cseeds_rise.rest_floor = classify.js): exactly 3 ways, the cheapest way's whole gain is Sức; it only skips the NHẸ-vs-VỪA gain comparison; cost still strictly rising and NẶNG gain > both others (my recompute of the 33: e.g. j7-009 cost 4 / 4.5 / 12, gain 2.5 / 2 / 3; j68c-sea-037 3 / 10 / 12, gain 4 / 2 / 18). Narrow (33 of 968, all listed by name), and on the card the NHẸ «back off» way reads as the floor (j7-009 «Bảo {target} ghép lại hai nhánh gãy…» Sức 1 vs «Nhờ {maid} lấy bùn…» proof 2).
- **j72c-court-061#1 «Bổ huyết»** (LIVE +Danh 1 −Tai mắt 1 → now VỪA +Danh 2 −Sức 2): the writer's loss kind is replaced by Sức — one listed exemption. Accepted: the option text («Bổ huyết», choosing the herb) names no loss, so text = effect still holds; the worker shows no text-true placement keeps cost strictly rising. Not a FAIL; it stays listed in tier-text-scan.
- j70 routes (≥10 read in dev/tools/j70tier/before_after.tsv + the «Bày mưu» dialog): ladder = one route per tier, fresh-first; Fold/iPad card «Bày mưu» for vu oan: «Ra tay ngay» (Đức 5, Mong manh) · «dựng bài vị» Tốn không (NHẸ) · «chôn hình nhân gỗ» Bạc 20 (VỪA) · «giả thư tư thông» Bạc 40 (NẶNG) · twins Sức 11 (VỪA band 11–15) and Sức 19 (NẶNG band 16–20). Rising ✔.
- Kỳ ngộ (≥10: dev/tools/kyseeds_tier/before_after.tsv 83 choices + cards vat_ngu, kyc-vat-009, ma_giao …): NHẸ/VỪA by ×1.5 ± 1.15 (kyngo-eq PASS); all 8 buy encounters carry a twin on every buy option (bac-twin-scan table). Seen on the card: vat_ngu «Nhận về dùng» Bạc 33 · «Tiến lên Thái hậu» Bạc 33 · «Nhận về dùng, không dùng bạc» Sức 15 · «Tiến lên Thái hậu, không dùng bạc» Sức 10. Note (ruling-conformant, C14 buy ruling: one runtime price per real object): the two Bạc buys cost the same while their twins differ by kyTier.

## (4) Law 12 shots (Fold 755×1000@2 + iPad 1180×820@2, looked 3×; scratch only, not in git)
j7c j7-030 (j7) · j68c-day-001 (j68) · fc-newyear-c01 (j71) · «Bày mưu» (j70, vu oan) · vat_ngu (buy twin): every option inside its frame, no horizontal or vertical overflow (scrollWidth = clientWidth, scrollHeight = clientHeight on every shot), 0 page errors. Harness note: the repo's j7c-shots / kyngo-shots flows leave the first-load screen (#kload «Lần đầu nhập cung», no CDN) or the origin picker on top — my script waits for jload then removes the veil (button-crawl's waitLoad way); a forced rank-up shows the «Tấn phong» notice on top (no rank change used for the final vat_ngu shot).

## (5) Old saves
My own gate: ONE LIVE e1130869 save holding running plots (48–50 per save, p.r) AND an open kỳ ngộ card (ma_giao, vat_ngu, kyc-vat-009; de_den did not fire, its save held plots only) → new build: every plot keeps p.r and its route by name, j70Tick ok, renders, a buổi passes, **0 page errors**. Plus the worker's gates re-run: tier-b14-oldsave, j70-tier F (121 plots), kyngo-oldsave (12 open cards) all PASS.

## Advisories / tickets (not blocking)
- Kit «Tốn» lead (pre-existing, c6 unchanged; kit keeper): on j68c-day-001 iPad both «Sai … sang đòi lại» and «Im lặng ghi nhớ» print «Tốn không» although «Im lặng» loses Danh 1 step (and both lose thiện cảm, shown by the person chip); fc-newyear-c01 «Cười bảo vô ý» prints «Tốn Danh 9». Law 7 «text = effect» check of the plaque lead across families → kit ticket.
- «Bày mưu» plaques show Tốn only; the rising Được (how hidden) is not on the plaque (pre-existing kit).
- dev/test/kyngo-unit.js is not in the worker's gate list — add it to the B14 gate list (it is the test that caught this).
- Flakes seen: press-keep #kveil row (both builds), j7c-play «choice applies real changes» (1 of 5 runs).

## ★ LIVE moved during the review (found at the end): e1130869 → **51a310e2** (180 commits) — NOT land-ready until merged
Trial merge of origin/main 51a310e2 into 930f9e69 (aborted, nothing pushed): CONFLICTS dev/handover/content/thin/j72seeds_a.md + j72seeds_b.md, dev/build/j72sd.js, index.html, sw.js.
Cause (checked per id): LIVE (97552f62 LAND-REMERGE titles-daycard) only ADDED one field `dh` («day-card title/short», e.g. j72c-court-001 dh «Thỏi mực ngự thư/Mực ngự sai thỏi») to all 129+ j72 seeds; this branch changed only the pick `opts` (tiers). → mechanical union per seed id: the branch's seed + LIVE's `dh`; rebuild dev/build/j72sd.js with dev/build/j72sd_build.py (must be byte-identical to a build from the merged md), then dev/site/build_site.sh for index.html / sw.js.
After the merge, re-run on the merge (and A/B vs LIVE 51a310e2 where listed): j72seeds_validate + tier-text-scan (+3 MUT) · bac-twin-scan (+2 MUT) · tier-b14-oldsave (+3 MUT) · j70-tier (+MUT) · kyngo-oldsave · kyngo-eq (+KY_BUILD) · kyngo-unit (930f9e69 version) · j72c-play · coregates (button-crawl alone if it caps) · q-softlock A/B · quickcheck (quiet box). Then push the merge to review/e-tier-b14-rv2-m (or the worker's branch) and a delta reviewer confirms.

## Handover — ROLLOVER (context ≈ START 4 % + 25 %), FOR FOREMAN E (C15 session_01DgYSWnTXDSciYd2r1G7UtT): open the successor for the LIVE-51a310e2 merge above (or give it to E-TIER-B14f). Everything else in this review is done; scratch scripts (combo-oldsave.js, shots*.js, order.py) were in this container only.

## RV2b MERGE — E-TIER-B14-RV2b (session_01DgYSWme8fSWnojVNuvcmrH, depth 7, START_CTX ≈ 3 %) · reviewer for FOREMAN E C15
PRIORITY #1 CHECK ('e-tier-b14 j72seeds dh titles-daycard'): OD 27/11 ~00:46Z law 2 + C14 rulings (1)-(3) | main LIVE 51a310e2 → fc921460 → 7bf48fc5 → **b6d0d649** (moved 3× during this run) | review/* e-tier-b14 cc9eee64 + e-tier-b14-rv2-m c5d5b245 (RV2 PASS 930f9e69) | claims E-TIER-B14-RV2 (rolled) → this seat.
KIT CHECK: no UI part added or changed by the merge (same kit choice card / option plaques / «Tốn» line as RV2); kit-std-scan (quickcheck hook 96) total 6 (baseline 28) {X06 4, X08 2} = RV2. dev/kit/KIT_CHECKLIST.md: no line touched.

**Land sha: the tip of review/e-tier-b14-rv2-m2 (= merge 3e23f677 + this file; sha in the STATUS posts) on review/e-tier-b14-rv2-m2** = c5d5b245 + 4 merges of LIVE (51a310e2, fc921460, 7bf48fc5, b6d0d649) + this file.

### Merges (law 14: one version only)
| LIVE | conflicts | resolution |
|---|---|---|
| 51a310e2 (212 commits) | j72seeds_a.md, j72seeds_b.md, j72sd.js, index.html, sw.js | seeds: 3-way union per seed id by script = the branch's seed (tier `steps`/opts) + LIVE's new `dh` at LIVE's key position; checked: LIVE changed NOTHING but `dh` on every seed (0 other keys, 0 ids added/removed, non-JSON lines equal), 127 + 129 `dh` added, key order = LIVE on 256/256, branch lines unreformatted. j72sd.js rebuilt by dev/build/j72sd_build.py → vs LIVE only `steps` differ, vs the branch only `dh`. index.html / sw.js: build_site.sh. Auto-merged files both sides touched (checked, orthogonal): j70.js / jky.js (LIVE: affTxt / affGot print line), jscent.js (LIVE: copy.ghen → netTh; branch: j70cKey wrap — different lines), jbal2.js (LIVE: dh / illness / other units; branch: tier keys), j72seeds_validate.py (LIVE: dh check; branch: tier rule) → merged validator runs both: 0 errors. |
| fc921460 (unit F wx-garden + LC38 ui2) | index.html, sw.js only | rebuilt; LIVE sources = HUD Sắc phong / weather / kit (jk4, jrail, jhudsp, jweather …), no tier-family file. |
| 7bf48fc5 (unit S flight-save + LC39 save-fail-warn) | index.html, sw.js only | rebuilt; LIVE touches jky.js `meet` and j67.js `histAdd67` = saveOk / saveBlocked around a localStorage write only (no tier logic); kyngo-oldsave re-run PASS. |
| b6d0d649 (LC39 ui34: ui3 dress-contest-off + kk78/kk80 frame-bleed A + kk81 + thoi-cards + f-tdworks + kc-title-dup) | index.html, sw.js only | rebuilt; the one shared source jbal2.js: LIVE only removed `jts:{rbSmart}` (dress contest). THOI-CARDS folds only an effect-free «Thôi…/Để sau/Bỏ qua» option into the ✕ — every tier way has gain AND loss (law 3, 968/968) so none is folded (shots: all 3 tier plaques still drawn). |
CHANGE.txt = LIVE's (the lander writes the landing line).

### Delta gates on the merge (final merge; the same set also PASSED on the 51a310e2, fc921460 and 7bf48fc5 merges)
| check (final merge 3e23f677 on LIVE b6d0d649; A/B vs that LIVE where listed) | result |
|---|---|
| j72seeds_validate (merged: tier rule + LIVE dh rule) | 256 seeds, 0 errors |
| tier-text-scan + MUT passive / dropkind / floor | ALL PASS (968 sets, 2777 ways, all matched by text) · FAIL 1 ×3 ✔ |
| bac-twin-scan + MUT twinoff / flatcap | ALL PASS · FAIL 6 / FAIL 2 ✔ |
| tier-b14-oldsave (LIVE b6d0d649 build) + MUT wcOm=id / wcOm=first / j7c4 | ALL PASS · 91 / 230 / 12 FAIL ✔ |
| j70-tier (LIVE build) + MUT=all | ALL PASS (130 routes, 11 acts, old save 119 plots) · 28 FAIL ✔ |
| kyngo-oldsave (LIVE build) | ALL PASS 12 saves |
| kyngo-eq · KY_BUILD=LIVE | PASS (tier [2,3] ± 1.15) · FAIL 304 ✔ |
| kyngo-unit (= 930f9e69 version, checked byte-equal) | PASS (22 ok) |
| j72c-play | ALL PASS (256 built) |
| q-softlock A/B | branch 2/2 PASS · LIVE 2/2 PASS (+ hook 94 in coregates PASS) |
| quickcheck.sh alone (quiet box, nothing else running) | QUICKCHECK PASS · old save ok · perf median of 3 new/live: render 303/290 ms, tab 487/472, buổi 1654/1755, tasks>200 ms 23/29 (earlier merges: 45/53, 33/36, 29/31 — never worse than LIVE in the same run) |
| coregates G1 / G2 / G3, G4 hooks 30–85, 92, 94, 95, 96 | PASS; kit-std-scan 6 (baseline 28) {X06 4, X08 2}; noise-hygiene PASS |
| G4 90 button-crawl in the sequence | crawler killed at the 600 s cap («page closed») on all 4 merges = the known cap (RV2 too) → **button-crawl ALONE: GATE PASS** (80 taps, 0 sure faults, 530 s; also PASS alone on the 51a310e2 and 7bf48fc5 merges) |
| G4 93 press-keep | in the sequence FAIL 1 «Tuyển chọn · Cúi đầu chờ xét · row covered by #kveil» (iPad); A/B alone ×2: branch FAIL 1 / PASS, LIVE PASS / PASS; on LIVE 51a310e2 earlier in this run LIVE FAILed the SAME row (1 of 2) → the load-veil flake, pre-existing (RV2 saw it on both builds) |

### Law 12 shots (Fold 755×1000@2 + iPad 1180×820@2, looked 3×; scratch only, not in git)
j72c-court-001 (Hoàng thượng «Chọn thỏi mực cho ngự thư phòng»): the pick card «Bước này 0/3» shows the 3 tiers — NHẸ «Chọn thỏi vừa, hợp bức tranh» Tốn Tai mắt 1 → Danh ++ · VỪA «Chọn thỏi đậm, hợp chữ ngài» Tốn Bạc 40 → Sủng ++ · NẶNG «Mang cả hai thỏi cho ngài tự chọn» Tốn Sủng 6–8 (scales with her) → Sủng +++; odds in words (Tùy duyên / Có cơ / Vững), no %. Finishing it (q72End ok) awards LIVE's `dh` title «Thỏi mực ngự thư» (bad twin «Mực ngự sai thỏi» registered): Danh hiệu panel → Phụ tuyến shows the plate «Thỏi mực ngự thư» + «Việc nhờ «Chọn thỏi mực cho ngự thư phòng»: làm xong…». scrollWidth = clientWidth on both devices, 0 page errors; LIVE's new «Sắc phong» HUD slot sits beside it without overlap.

### Advisory (not a FAIL — outside the C11 Q4 ruling scope j7c/j68c/j71c/jworldc/j67 + kỳ ngộ buys; RV2 PASS stands)
- j72c bạc ways carry no «…, không dùng bạc» twin (seen: j72c-court-001 VỪA «Bạc 40»); bac-twin-scan does not cover j72c. Law 2 «a bạc road always has another road of matching tier» → Foreman E to rule whether j72c joins the twin hook (after-flight ticket).
- Kept from RV2: kit «Tốn» lead text = effect (kit keeper), «Bày mưu» plaques show Tốn only, add kyngo-unit to the B14 gate list; flakes: press-keep #kveil row (LIVE too), button-crawl 600 s cap inside coregates (alone PASS).

**VERDICT: LAND READY the tip of review/e-tier-b14-rv2-m2 (= merge 3e23f677 + this file; sha in the STATUS posts)** (review/e-tier-b14-rv2-m2) on LIVE b6d0d649. If LIVE moves again before landing: re-merge the same way (seeds = union, built files rebuilt) and re-run this gate list.
