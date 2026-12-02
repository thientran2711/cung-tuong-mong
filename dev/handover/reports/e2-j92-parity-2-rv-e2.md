# RV-E2-74 — review of review/e2-j92-parity-2 73138d31 (author E2-J92-PARITY-2 session_01DgYSWo1EhyW5HPnuKsjoWS)
Reviewer: RV-E2-74 session_01DgYSWqCCoiMBzb94Xvo3MD (opus, BIG, never the author), depth 6, START_CTX ~3 % (est.; get_session reads 0). Ordered by FOREMAN E2 root-c5 session_01DgYSWpLqCewLfbYwtQmKZs; reporting to FOREMAN E2 root-c6 session_01DgYSWnXEUCBkPeVHjZYeAH.
PRIORITY #1 CHECK: OD law 1/3/4 + L2897 (START_CORE) | main LIVE 48a27e70 (no j92 change since ba9c62c8: LIVE b11f392e/48a27e70 touch jlooks / jselxday / tests only) | review/* review/e2-j92-parity-2 73138d31 (this), review/e2-j92-parity-rv-e2 814f8c98 (RV-E2-66 FAIL merge), review/d-data-d-rv36 46f2d6ba (D: AOUT.giahoa + jbaleff j92 line; NOT on LIVE) | claims RV-E2-66 FAIL (archived), E2-J92-PARITY-2 RV READY → this seat.
KIT CHECK: reuses existing parts only — PEND card faces via j67 → kit plaque rows Tốn / Được / Thành / Mất / Kèm (kitHint, jk2b), odds ladder chip, sgOf / sgStat / balSg / fmt lines, newsAdd → Sổ ghi, kit ✕. No new UI part, no frame touched (dev/kit/KIT_CHECKLIST.md: no line touched) → UI-tour pages: none needed beyond the PEND.wdnt / PEND.wdframe faces shot below.

## VERDICT: PASS d15564cd ★ LAND READY
review/e2-j92-parity-2-rv-e2 **d15564cd** = 73138d31 + LIVE b11f392e + LIVE **48a27e70** (descendant of LIVE 48a27e70 ✓; only index.html / sw.js conflicted, rebuilt) + 2 small reviewer fixes (below). Pushed.

## Reviewer commits on the rv branch
| sha | what |
|---|---|
| b4c578dd | law 4 / 11: the last two typed numbers in the j92 family the author's scan missed → `BAL.eff.j92.wdSeenWk` (wdCause: an NPC observer keeps a seen outfit fault as a «hặc» cause for 12 tuần; was `wk()-r.w<=12`) and `BAL.eff.j92.wdAccuseSevVp` («hặc vượt phẩm» punish level, NHẸ = 0 per OD 26/11 ~05:55Z; was a typed `0`). Values unchanged. Parity «typed» row +2 regexes. |
| f8f089a7 | merge LIVE b11f392e (built only) |
| 25916432 | law 3 before-faces on HER lost-ngự-tứ card PEND.wdnt (the three roads the NPC now shares; pre-existing on LIVE, same card this unit edits → law 11): «Tự thú» read «Tốn không tốn gì» and nothing else → now «Được không bị phạt · Mất Sủng −, Danh −» (sungGo / danhGo, the keys its go() applies); «Sai thợ lén sửa / Sai người lùng tìm» (Bạc 40) and «Giấu đi» read «Thành chẳng được gì» (cost-only face) → now «Thành không bị phạt (sửa lành / tìm lại được)» / «Thành không bị phạt (chưa lộ)». Wording kept short so the iPad narrow card does not run long. |
| d15564cd | merge LIVE 48a27e70 (built only) |

## RV-E2-66 items
1. **#1 her defence faces name the real evidence gain (law 3)** — PASS. `wdClearGain(t,cu,sp)` walks jcharge's per-charge rules on a copy of her store, after the road's own spend; face «thành: minh oan, nắm thêm N chứng cứ về kẻ giá họa» only when N > 0. Parity row face-gain: face = real gain on 9 states (incl. the capped 0 cases). Shot fold/ipad C1: «Tốn 1 chứng cứ về … · Thành minh oan, nắm thêm một chứng cứ về kẻ giá họa». «kẻ giá họa» (not the name) before the tap is right: she does not know the planter yet (law 6).
2. **#2 AOUT.giahoa (grudge + evidence)** — WAITS D (review/d-data-d-rv36 46f2d6ba not on LIVE 48a27e70; checked merge-base). Not a FAIL of this unit. Exact line in the author report checked against D's j92:363: the «hoặc nàng minh oan được: ngươi Danh …, bị phạt» half gets «, thù ${balSg(BAL.eff.j92.clear)}, nàng nắm ${balAb(BAL.eff.j92.evWdFrameResolve)} chứng cứ về ngươi» — keys are the ones wdFrameClear really applies (relAdd(cu,t,clear) = −15, evA(t,cu,evWdFrameResolve) = 1) ✓. One note for whoever lands it: AOUT is a static string, so it prints the key (1) while evA may give 0 when the target already holds evidence up to the deed cap — same «up to» reading as the existing «nàng nắm evWdFrame chứng cứ» half; acceptable, no per-target face exists for AOUT. Also drop the now-unread `BAL.eff.j92.danhGuilty` / `sungGuilty` from D's jbaleff j92 line then (0 readers verified: only jtruth's own `BAL.eff.jtruth.danhGuilty` remains).
3. **#3 NPC lost ngự tứ = her 3 roads (law 1, L2897), real witness at due (law 6)** — PASS. `wdNtNpc`: Tự thú (sungGo + danhGo, no punishment, Sổ line) · Sai người tìm/sửa (bacFx, found at the same `wdNtFindOdds` her card prints, else hidden with `wdFindDue`) · Giấu đi (hidden, `wdHideDue`). Picks the best for HER on the «never punished» odds her card prints (`wdNtRoadOdds`), search only if she can pay and stay ≥ BAL.ag.why.wd.poor, confess when the best is below cut[wdConfessBand]. Coming-out `wdNtOut`: hers = roll(wdHideCatch); an NPC's = npcTell from a real witness inside her house (npwIn) — law 6 ✓; the −10 / sev 2 now only hits a hidden piece that really comes out. Same keys both sides (parity nt-roads + nt-sung). NPC `p.wdNtHide` rides the save (ser walks rivals wholesale); old saves have none → no-op. Note (not a FAIL, author flagged it): with today's BAL the NPC confesses only when hide odds fall to Hiểm or worse, so she almost always hides/searches; and her real coming-out chance is the witness's tell rule, not wdHideCatch — that is the law-6 design the brief asked for.
4. **#4 typed numbers → BAL.eff.j92, values unchanged; whole-family scan** — PASS after reviewer fix b4c578dd. My own scan (every numeric literal inside roll / oddsCl / punish / ap / apply / relAdd / evA / chanceW / aRoll / cl / R, every `due:`, every compare / multiply ≥ 2 digits in j92.js + jwd92b.js): author's 11 spots all read BAL.eff.j92 with the old values (jbaleff diff checked number by number). Two left that the author's scan missed: j92:204 `<=12` (wdCause seen window) and j92:295 `punish(t,"ăn mặc vượt phẩm",0)` → fixed by me (table above). What stays, all mechanical / not this family: `roll(50)` slot coin flips (235/243/248/458), shop restock / NPC start pieces `R(2)` `R(4)` `R(7)`, grade cap 8, hash `*31`, CSS `*100`, mini-game scoring (498–517, its own family), j92:306 −40 / −4 = D-DATA-D's.
5. **#5 report rows 4/6/7 match code** — PASS. reports/e2-j92-parity.md row 4 = LIVE `ntLoss` (wdNtLoss dropped); rows 6/7 = ONE pair `BAL.rl.j92.danhWdFrameResolve_2` + `BAL.eff.j92.sungWdFrameResolve` — her guilty() and the NPC verdict both read them (j92:378 ✓); danhGuilty / sungGuilty unread ✓; jbalarc untouched ✓.
6. **#6 rebuild + A/B** — PASS (below).

## Law check (laws this unit touches)
- Law 1 two-way: defence roads, verdict pair, clearing fx, plant price, and now the ngự tứ loss — one path both sides ✔.
- Law 2 / L2897: no new button; her card keeps 3 flat roads; the NPC auto-picks the best for her ✔.
- Law 3: after-cards name the change ✔; before-faces — defence card ✔ (#1), ngự tứ card ✔ after reviewer fix 25916432; AOUT.giahoa waits D (#2).
- Law 4: every number in the touched family reads BAL ✔ (after b4c578dd); one-core-bind 1645 prints / 0 mismatches ✔.
- Law 6: NPC coming-out only by a real witness in her house ✔; evidence gained = evA's real (capped) gain ✔.
- Law 7: odds words only (Vững / Tùy duyên / khả năng vừa) ✔. Law 9: kit parts only ✔. Law 11: whole-family scan done ✔. Law 12: Fold + iPad ✔.

## Tests (on d15564cd unless said)
- `node dev/test/e2-j92-parity.js`: **ALL 11 PASS**. LIVE ba9c62c8: 8 FAIL of 9 (+ ERR wdNtRoadOdds). Flake noted: row plant-price reached the plant 0× in 2 of 9 runs on the rv branch (0 of 7 on the author head) — the row's start() world is not fully seeded (paid 50 vs 54 between runs = different worlds); when the chosen NPC is not eligible for ACT.giahoa.ok the plant never fires. Test setup, not the code (my fixes do not touch that path). Not gating; worth pinning the world in a later test tidy.
- `SHOTS=<scratch> node dev/test/e2-j92-parity-tap.js` (Fold 755x1000 + iPad 1180x820, real taps): **PASS 26/26**, pageerror 0.
- `node dev/test/one-core-bind.js`: 1645 prints / 0 mismatches, PASS.
- Own shot script (scratch): her PEND.wdnt card brought forward on Fold + iPad, looked at: three roads read «Tự thú — Tốn không tốn gì · Được không bị phạt · Mất Sủng −, Danh −» / «Sai thợ lén sửa — Tốn Bạc 40 · Thành không bị phạt (sửa lành) · Kèm … khả năng vừa · Vững» / «Giấu đi — Tốn không tốn gì · Thành không bị phạt (chưa lộ) · Kèm Bị phạt + · Tùy duyên»; no cut text, no horizontal overflow, pageerror 0. Observation (kit, pre-existing, not this unit): on iPad 1180x820 the three choice cards sit narrow in the middle so long Kèm lines wrap to many short lines — kit keeper's card-width rule, same on LIVE.
- Old save: quickcheck browser step «old save ok» (LIVE build save loads, plays a buổi, 0 errors) — both runs.

## QUICKCHECK — playableMs re-measured (interleaved, runs not overlapping, machine idle otherwise)
- Full `quickcheck.sh --runs 7` on 25916432 vs LIVE b11f392e: browser step **QUICKCHECK PASS** · open 2160 ms · old save ok · medians new/live render 250/254, tab 351/354, buổi 1479/1766 ms, tasks>200ms 20/20 · **playableMs median 22.5 / 23.7 s** (per run new 106.6*, 18.9, 18.8, 37.4, 34.8, 22.5, 22.6 · live 23.7, 19.4, 23.7, 32.0, 19.5, 24.7, 24.6; *cold-start outlier dropped by the gate). → no playable regression; the author's 29/19 s was overlap noise (the path includes random «ban hoa → new life» rerolls).
- Final browser step (`quickcheck.js --runs 7`, interleaved) on **d15564cd vs LIVE 48a27e70**: **QUICKCHECK PASS** · open 2056 ms · old save ok · medians new/live render 233/230, tab 348/295 (gate PASS; the previous run read 351/354 on the same code → run noise), buổi 1419/1370 ms, tasks>200ms 18/18 · **playableMs median 21.6 / 23.6 s** (new 19.5, 36.8, 39.1, 21.6, 11.9, 24.0, 11.1 · live 21.0, 22.9, 24.2, 69.6, 37.9, 39.1, 21.8). No regression.
- Per-gate A/B (each hook alone, branch then LIVE b11f392e, 2400 s cap, same server):

  | G4 hook | rv branch | LIVE | verdict |
  |---|---|---|---|
  | 90-button-crawl | **PASS** 0 sure faults (524 s; the 600 s gate watchdog killed it inside the full gate run) | PASS 0 (489 s) | same; watchdog flake under load |
  | 92b-look-family | FAIL 2 | FAIL 1 | same known panel both sides: «Tâm trạng · Ngươi» look-up behind a random cover (Tiền truyện page / «Tâm trạng · Ta»); no j92 on that path |
  | 95-next-dead | **PASS** (FIX-6 PASS) | FIX-6 FAIL 2 | not worse (known stale S.mg flake) |
  | 96-noise-hygiene | rc 1: NOISE-DAY 0 days measured, TEXT-HYGIENE PASS | rc 1: NOISE-DAY over budget, TEXT-HYGIENE FAIL 1 | same known |
- G1–G3 PASS in the full gate run. No gate fault is caused by this unit.

## For the lander
LAND review/e2-j92-parity-2-rv-e2 **d15564cd** (FF of LIVE 48a27e70). After D-DATA-D lands: the AOUT.giahoa append + drop of danhGuilty / sungGuilty (item 2 above) is a small follow-up on D's line.
Shots: scratch only (/home/user/wt/rv74-shots), no CDN review folder used → nothing to wipe.
