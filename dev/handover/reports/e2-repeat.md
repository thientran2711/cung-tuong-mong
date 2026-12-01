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
