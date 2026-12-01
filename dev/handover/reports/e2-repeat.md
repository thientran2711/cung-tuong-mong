# E2-REPEAT — RV READY review/e2-repeat 0ab7ac41b — play-test B59 / B61 / B65 + illness prompt (worker session_01DgYSWoo3FtJWjcvG5aCUGT, FOREMAN E2 root-c1 session_01DgYSWnTfenCcHiR8z79tmA)
PRIORITY #1 CHECK: OD «lặp» / repeat / «Kiết lỵ» / «ngự y» / «thái y» → OD 29/11 ~23:05Z ILL-ROOT (paid cure never gives nothing — in jillcure, kept), no ruling on event repeats | main LIVE 705128c6 → 269f21d2: jillcure (ILLNESS-CURE r1–r5 incl. cung nữ roads), j68 evGate (template/key cooldown for OPTIONAL cards only, E68S), jagwhy npcWhy per-actor cd (BAL.ag.why.srvWk cdM 3 / cdC 12), jmem memList (the memory ledger) | review/*: no-repeat, event-budget, illness-cure(-rv183/-rv195), look-dedupe-fix-rv1 = all ancestors of main (reused, nothing to ship); illness-cure-rv193 = a reviewer note, not code | claims none on B59/B61/B65.
KIT CHECK: reuses the existing cards only — pushDil/PEND dilemma card (cnvPend option rows), the illness door card (jillcure illOpen → DOOR.card + ONE.tierRows, Tốn/Thành/Bại kit rows), kitDialogue scenes (jdlgs). No new frame, chip, row or CSS. No KIT REQUEST.
START_CTX ~3 % · depth 2.

## Before → after (robot lives, dev/measure/repeat-table.js; a year = 36 tuần; «word for word» = the same card body shown again in the same 12 months)
Before = LIVE 705128c6 (9 lives, 13.0 robot years: 4 cung nữ lives × 72 tuần + 8 mixed-origin lives × 36). After = this branch before the LIVE merge (7 lives, 11 robot years, same seeds/args; the mix run ended 2 lives short). Her own prompts (send-a-maid, Chuẩn bị thị tẩm, Quà mừng, …) are left out: the prompt of her own tap is the same words by design.
| card family | cards before | word-for-word before | cards after | word-for-word after | how |
|---|---|---|---|---|---|
| **Bị vu oan** (B59) | 0 in robot (seen ×2 in the play-test, same Tiểu Thuận Tử + hộp phấn) | 2 (play-test) | 6 | **0** | cd 18 tuần (BAL.rep.cd.cnvFrame); claim from a pool of REAL variants: lấy trộm / lén mặc thử a real item of her mistress's chest (m.inv, named with «ngự ban» when from the Emperor; the item never moves), kể chuyện cho a real friend of another house, ăn vụng điểm tâm; never the last 3; the same colleague's earlier frame is named («Lần trước cũng chính … vu cho ta, bốn tháng trước») |
| **… quở mắng** (B61) | 11 | 4 | 21 | **1** | cd 6 tuần (BAL.rep.cd.cnvScold) + 11 real reasons (trait, her mistress's real mood + its cause, weak Sức, her illness, rain, low Chủ tin, the chore of this buổi, a real item of the chest «lau … chưa sạch» / «là … còn nếp nhăn»); never the last 3 |
| Chủ thưởng (same mistress card) | 45 | 32 | 44 | **5** | cd 6 tuần (BAL.rep.cd.srvRew) + real reason (vui lòng / đang vui vì <her real mood cause> / chu đáo when Chủ tin high / nhân <festival> / khéo tay) |
| Hoàng thượng dạo vườn | 89 | 81 | 32 | **10** | opening = 2 halves from real season / weather / festival + real buổi / his mood (7 × 6 variants), never the last 3 |
| Đêm thị tẩm (opening) | 50 | 29 | 18 | **2** | 2 halves from real season / rain / festival + his mood (5 × 4) |
| Việc của kẻ hầu | 24 | 5 | 5 | **0** | the same servant does not report the same matter again within BAL.rep.svCauseYr 36 tuần |
| **all event cards** | — | 222 in 13.0 y = **17.1 a robot year** | — | 84 in 11.0 y = **7.6 a robot year** | (−56 %) |
Still repeating after (not in this order, noted for the next pass): «Kính sự phòng báo tin» (formula notice, only the date changes), «Ngươi bắt gặp» (3), «Gió lạnh, đường trơn» (5, same Sức number), the guest-greeting notice when she enters another palace again and again (her own move).

## B65 — past-deed gate (law 6)
Root: kỳ ngộ seed kyc-sv-016 («thu phục kẻ hầu cung khác qua ơn nhỏ») is cast on ANY servant at the place; its card says «Ngươi nhớ nàng từng bị người ta quở trách oan …» and its scene «nô tỳ vẫn nhớ hôm trước {goi} đã không bỏ mặc nô tỳ lúc bị quở» — Lục Liễu (repro save) had never met her.
Rule (one core, jrepeat): a line / sentence that claims a past shared with her (PAST_RE «hôm trước, còn nhớ, vẫn nhớ, ngày ấy, từng … giúp …» + a her-word) stays only if the two have a REAL memory in the one ledger (jmem memList, either way); else it is left out (card: that sentence; scene: that line; < BAL.dlgs.min lines left → no scene, the card shows as before). Applies to the random-cast families BAL.rep.pastFam (ky, j68, j72, j7, j70, wc) and every kỳ ngộ card text except DEF.what encounters (true by record). Story roads (nr, rd) are not touched: their past is their own earlier chapter.
| family (dev/test/past-deed.js) | items claiming a shared past | claim lines | no memory → claim gone | → no scene (too few lines) | with memory → kept |
|---|---|---|---|---|---|
| j68 | 13 | 15 | 13 | 0 | 13 |
| ky (scenes) | 5 | 6 | 4 | 1 | 5 |
| j70 | 1 | 1 | 1 | 0 | 1 |
| j72 | 19 | 20 | 19 | 0 | 19 |
| j7 | 4 | 4 | 4 | 0 | 4 |
| wc | 3 | 3 | 3 | 0 | 3 |
| ky (card text) | 1 | 1 | 1 | 0 | 1 |
Peers calling each other by full name (B65 second half) = wording, not in my event text → for FOREMAN D.

## Illness note
Root: a cung nữ is in the jface fxIllMonth monthly roll (KIT_FACEFX kind «maid», not «player»): she caught Kiết lỵ there and it worsened there («Ngươi: kiết lỵ trở nặng.» in the repro save's Sổ ghi) — a plain log line, never her card; jillcure's alarms hook only catchIll and j13 illMonth; and her card said «bệnh không tự khỏi, cũng không tự nặng thêm» (false).
Fix: jrepeat wraps fxIllMonth: she falls ill or worsens to nặng / nguy kịch on that road → S.illAlarm (+ illNew) → her illness card (jillcure illOpen, the kit door card «Bắt mạch, chữa bệnh», Tĩnh dưỡng · nhẹ / Sang Thái y viện xin thuốc · vừa, each with Tốn / Thành / Bại + odds word) opens by itself once; Sức cap applied at once. jillcure's cung nữ danger line now prints the true monthly odds of that road (BAL.odb.jface rbFxIllMonth / _2): «không chữa, mỗi tháng tự khỏi: … · trở nặng: …». NPCs on the fx road already take the same cure roads (jillcure IC.staffRoad, law 1). A cung nữ has no «send for ngự y» road (she cannot summon a thái y — ILLNESS-CURE r4 rule, kept); «Sang Thái y viện xin thuốc» is her physician road.

## Tests (build 15dc749a5 = this work + merge of LIVE 269f21d2; head 0ab7ac41b = + Safari fix)
- dev/test/e2-repeat.js (NEW, fresh cung nữ life): 24 checks PASS, page errors 0 — frame ×6 no text twice running, every named item in m.inv, cooldown blocks, saved card (same pp) reloads the same, earlier frame named; scold ×6 ≥3 real reasons none twice running; reward cooldown 1 in 8; past-deed card + scene without / with memory; illness fx catch + worsen → alarm → card with tiers + true odds; stroll / night openings never twice running.
- dev/test/e2-repeat-taps.js (NEW, REAL TAPS on the play-test save S8B8-XNKG, loaded once on LIVE via «Chơi một mình → Nối sổ», slot text kept outside git): «Chơi một mình» → «Tiếp tục kiếp này» → illness chip tap → card with tiers + true odds → fx worsen → «Sang buổi» tap → card opens by itself → «Bị vu oan» twice (texts differ: «ăn vụng điểm tâm dâng chủ» / «lén mặc thử áo lụa Hàng Châu vân thủy ngự ban của chủ. Lần trước cũng chính Tiểu Thuận Tử vu cho ta, mới đây.») → first choice tapped, card closes → «quở mắng» twice («trách ta làm việc chậm chạp» ≠ «chê ta hầu hạ vụng về, chẳng việc gì vừa ý»). **Fold 755x1000: 12/12 PASS · iPad 1180x820: 12/12 PASS**, page errors 0. Shots looked at (scratch, not in git): Fold frame card (3 tier cards Thanh minh / Nhận tội, xin tha / Đút bạc, Tốn/Thành/Bại rows), iPad illness card (tiers + true odds).
- dev/test/past-deed.js (NEW): PASS (table above).
- dev/test/kyngo-unit.js: PASS. dev/test/one-core-guard.js: PASS (BAL.rep is the one key; no inline rule numbers added).
- dev/test/illness-cure.test.js: 4 FAIL — the SAME 4 on LIVE 705128c6 (run side by side): the r4 checks reject the risk words «khả năng vừa / cao» (chanceW) — that is B36 (FOREMAN D wording); my line uses the same chanceW core.
- QUICKCHECK on 15dc749a5 (2277 s): main part **PASS** — open 2514 ms · **old save from LIVE loads and plays** · perf median new/live render 215/251 ms, tab 376/372, buổi 1160/1459, tasks>200ms 19/24. Core gates **FAIL**: (a) G4 30-webkit-syntax — MINE: a regex lookbehind in jrepeat pastScrub (Safari < 16.4) → **fixed in 0ab7ac41b** (webkit-syntax re-run: 532 modules, 0 hits; e2-repeat 24/24, past-deed PASS, rebuilt). (b) 92b look-family (mood panel «Tâm trạng · Ngươi» covered, Fold + iPad — same panel e2-fest-budget's QC named as a life-start flake), 95-next-dead (stale S.mg heal, 4), 90-button-crawl (timeout rc 143): this branch touches no look-up panel, no S.mg / jdayq, no button set. My A/B re-run (LIVE vs branch, direct node calls) died on harness timeouts on BOTH sides, so it is unproven — reviewer: re-run `dev/tools/quickcheck.d/92b-look-family.sh` + `95-next-dead.sh` on LIVE and on 0ab7ac41b.
- Final real taps on the merged build (15dc749a5): Fold 12/12 PASS, iPad 12/12 PASS.

## Files
dev/build/jrepeat.js (NEW, after jillcure in assemble.py) · j42.js (cnvFrame / cnvScold / reward) · j24.js (svCause) · jact.js (adStroll) · j8.js (night1) · jillcure.js (cung nữ danger line) · jbal2.js (BAL.rep) · dev/measure/repeat-table.js (NEW) + evbudget-measure.js (ORIG env) · dev/test/e2-repeat.js, e2-repeat-taps.js, past-deed.js (NEW) · CHANGE.txt line · built index.html / sw.js / assets.json.

## Open / for FOREMAN
1. NPC parity (law 1): NPC maids' frames / scolds have no card text (log lines through cnvFrameOpts / cnvScoldOpts, unchanged); their cooldowns stay npcWhy's per-actor cd.
2. The remaining repeaters listed under the table (Kính sự phòng báo tin, Gió lạnh, guest-greeting notice) — next pass of the same rule if wanted.
3. B36 / chanceW «khả năng …» words in the illness lines (D).

## FIX r2 — E2-REPEAT-2 (session_01DgYSWmoh9LMzjXaaBAx9FP, depth 2, START_CTX ~4 %) — fixes RV-E2-61 FAIL 1–4 + foreman item 5, branch review/e2-repeat-2 (from 4cd22f4b)
PRIORITY #1 CHECK: OD law 1 two-way, law 6 real world (memory / death), C-PLAY-1 B59/B61/B65/illness | main LIVE 4af48caa (was 66db13f1) — jmem MEM_DEEDS/memList, jface fxIllMonth death branch (NPC maids), j13 illMonthP die() (consorts), j77 accEtqCard (guest greeting), j68 evGate/showModal | review/* review/e2-repeat-rv-e2 4cd22f4b (base) | claims E2-REPEAT (author, archived), RV-E2-61 (done).
KIT CHECK: reuses the same cards (pushDil/cnvPend, jillcure illOpen door card ONE.tierRows Tốn/Thành/Bại + odds chip, jdlgs scenes, j77 greeting card); no new frame / chip / row / CSS.
### Plan (table before code)
| # | before (4cd22f4b) | after |
|---|---|---|
| 1 | word regex PAST_RE+HER_RE cuts 46–49 lines, ~half not claims; answers left without questions | explicit per-line flags (scene id + line index + text guard + memory kind + «alt» line or «scene» drop); every other line untouched; premise events (card text itself claims the past) cast only on a person with that real past |
| 2 | any memory (also vent / humiliate) passes a thank-you | kind per line: help (her good deed in the speaker's ledger) / warm (a kind memory either way) / know (any) / emp (she has served him a night) |
| 3 | frame / scold / reward / openings stamped at card BUILD → dropped card eats cd, «Lần trước …» names an unseen frame | stamps ride on the card (pp.rs) and commit when the card is SHOWN (showModal) |
| 4 | «Nguy kịch thì có thể không qua khỏi» false for a cung nữ (fx road removes only NPC staff) | fx road death branch kills her too (same roll BAL.illCure.die3 × d.die, same as NPC maids, no mercy / first-year like them); danger line + every cure row's «hỏng» print the monthly death odds word |
| 5 | guest-greeting notice same words 3–11×/year | per-host cooldown after a bow (BAL.rep.cd.etq) + variant opening from real state; top repeats per rank table |

### Done (review/e2-repeat-2, head = see the RV READY line; base 4cd22f4b, not merged with LIVE 4af48caa — built files only would conflict)
1. **Per-line flags, no word regex** (jrepeat PAST_LN): of the 78 candidate lines (the old regex's 49 + a wider sweep's 29) only **17 are real shared-past claims**, flagged one by one (scene id, line index, text guard, memory kind) — 61 questions / promises / own past / third persons / this-scene lines are untouched (dev/test/past-deed.js: «not a claim → kept» for all 61). A flagged line either takes its written **alt** line (slyVisit #2, lc_ao #2, thuoc_cam #3 — the partner line still answers it) or takes **the whole scene** (it is the premise) — never a lone cut, so no answer is left without its question; lines of a premise scene go with it. **Premise events** (the card text itself claims the past) are not cast without it (PAST_EV: j68c-day-001, -visit-005, -serv-021, -emp-020/040/059, -court-031; j72c-court-003, tra_emp, fam_cn). Kỳ ngộ card: kyc-sv-016's sentence (PAST_KY).
2. **Memory kinds**: help (the speaker remembers a good deed of hers of the helping kind: help / care / srvshield / rescue / pardon …), warm (a kind memory either way), know (any), emp (S.nights > 0), cold (an old friend really in lãnh cung). Probe: she only humiliated / vented on the maid → kyc-sv-016 thank-you scene **gone**; with «help» → kept.
3. **Stamp on show**: repTake(…, hold) puts the stamps on the card (pp.rs / m.rs); a showModal hook writes them when the card is on screen. Probe (e2-repeat + real taps): frame dropped by evGate (template cooldown) → stamps nothing; the next frame she sees has **no «Lần trước»**; a shown frame stamps cd + person, and the one after it names it. Same road for scold / reward / stroll / night.
4. **Her death roll on the fx road** (jface): the nguy-kịch death roll (BAL.illCure.die3 × d.die, same as NPC maids, no mercy / first-year, they have none) now kills her: die(«Kiết lỵ nguy kịch, không qua khỏi»). Probe forced roll: NPC maid removed 5→4; she dies; roll missed → lives. Card: «Nguy kịch thì có thể không qua khỏi; mỗi tháng không qua khỏi: <word>» (below nguy kịch: «Đến lúc nguy kịch, mỗi tháng …»); every cure row (whole group: j13 treatX, consorts too, their own road's odds) prints «còn nguy kịch thì mỗi tháng không qua khỏi: <word>» (kit shows it as KÈM, red); the deck rows refresh their line when the stage changes (jillcure illDeck).
5. **Guest greeting** (j77 + jrepeat etqTxt): a bow is remembered BAL.rep.cd.etq = 3 tuần (no card at that host); the whole lệ once per host per BAL.rep.etqLong = 36 tuần; between, one of 12 real openings (buổi / season / rain / her illness / festival) × 4 wordings, never the last BAL.rep.vMemK.etq = 15 again; never the host's short name (she may not know it). Walking in without the bow → still owed (card again). Family: «Đồ bị tịch thu» / «Đồ cũ trở về» print the real weeks (was «Đã 8 tuần» each time).

### Repeats per rank (robot lives, evbudget-measure PROBE=1 + repeat-table.js, same args; base = 4cd22f4b, after = 4677d1c6)
| | base cung nữ (8 lives, 16.0 y) | after cung nữ (8, 15.2 y) | base phi tần (7, 13.1 y) | after phi tần (4, 8.0 y)* |
|---|---|---|---|---|
| all word-for-word / robot year | 8.6 | 6.5 | 10.2 | 10.3 |
| greeting card: one text, max in one life-year | **90** | **7** | — | — |
| greeting cards / y (her own taps; one robot life spams 122 a year at Càn Ninh) | 6.3 | 9.7 | 0 | 0 |
| greeting word-for-word / y | 6.1 | 5.4 (all from the 122-visit robot life) | | |
| «Đồ bị tịch thu» (same text) | 3 in 1 y | fixed after this run (real weeks) | | 12 in 1 y (before the fix) |
*phi tần: 5 of 10 robot lives ended on Điện tuyển day 0 (bot fails selection; base 1 of 9, same bot path, not this code).
Still > 3 a year after: «Dò la — X: tự tay làm …?» (her own tap's prompt, by design); «Tin trong cung · tổng kết tháng» body «Ngươi ngủ một đêm: Sức +18» on empty months (2–3 / y); «Phạt nhẹ» / «Cấm túc» (empty body in the probe = kit facts, not a text repeat); «Sắp bị trị tội» (3, real legal notices). Greeting: the robot taps the same palace 122× a year; no single text over 7.

### Tests (head)
- e2-repeat.js 38/38 PASS Fold + iPad (incl. orphan probe, hostile memory, illness death her vs NPC, greeting) · past-deed.js PASS (78 candidates / 17 claims / premise events / kỳ ngộ sentence) · kyngo-unit PASS · one-core-guard PASS · webkit-syntax 0 hits · illness-cure.test 4 FAIL = the same 4 B36 chanceW words as LIVE.
- **Real taps** e2-repeat-taps.js (cung nữ slot, «Chơi một mình → Tiếp tục kiếp này»): Fold 15/15, iPad 15/15; e2-greet-taps.js (NEW, consort slot): Fold 10/10, iPad 10/10; 0 page errors. Shots looked at (scratch): nguy-kịch card Fold + iPad (death line + KÈM row both tiers), frame 2 naming the SHOWN frame 1, greeting card 1 (whole lệ) / 2 (short opening). Slots made on this build, kept outside git.
- Pre-existing, not touched (noted): j77 greeting card on Fold — the text box runs under the plaque rail (same on the whole-lệ card = j77's own line); its «Được: <short name>: thiện cảm» row names a host she may not know (j77 x line); a bow tap returns silently while another card waits in Q (accEtqGo «Q.length»).
- QUICKCHECK on e3b22577 (2323 s): main part **PASS** — open 2200 ms · **old save from LIVE 4af48caa loads and plays a buổi**, 0 errors · perf median new/live render 250/225, tab 358/360, buổi 1521/1693, tasks>200ms 24/20. Core gates: G4 70-npc-purpose-scan FAIL «j24.js:55 done-text not found» = the baseline row still quoted the pre-E2-REPEAT svCause code (`const L=qv(` → `L0`) → row updated in a17a937f, scan PASS (419 rows). 92b look-family FAIL 2, 95 next-dead FAIL 4, 90 button-crawl rc 143 (timeout): the same three RV-E2-61 found LIVE-equal / flake / env stop on this family; this unit touches no look-up panel, S.mg or button set — reviewer: re-run them A/B.
- Disk: rt-serve-build.sh already uses --depth=60 under flock (no --deepen=300) — nothing patched. Base build worktree removed.
- HEAD **a17a937f** (review/e2-repeat-2). Handover: none needed (context ~45 %, finished).
