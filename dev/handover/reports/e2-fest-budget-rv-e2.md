# RV-E2-25 — review of review/e2-fest-budget 96002abe (R3 FEST-FAVOR + W5 EVENT-BUDGET bundle)
PRIORITY #1 CHECK: OD L2890 («Bỏ bớt các cuộc thi»), L2891 («lễ khác … kiểu tranh sủng»), L2893, L2897 (merged results kept, auto-pick), L2855–2856 (plaque face info) | main 265b8b62 (LE-1 bundle on LIVE d127a760; no jffav/jbalff) | review/* review/e2-fest-budget 96002abe (this unit; = event-budget 5d173c2d + fest-favor 7e768fc5 restacked) | claims E2-FEST-BUDGET RV READY → RV-E2-25 (this seat), Foreman E2 c4 session_01DgYSWmsfFnnUoWuegL6jVz.
KIT CHECK: reuses kit act cards (`opt ka kart kopt`, lifted face Tốn · Thành · Mất + kitOdds), kit result toast (KẾT QUẢ Được/Mất/Kèm), standard event frame (`p.past`, `p.g`), Sổ ghi log line (`span.ld`). No private class / style in jffav / jevc (scan: classes g, past, ld only). kit-std-scan (REPORT_ONLY, Fold + iPad): FAIL 16 (X06 12 · X08 4) = LIVE 16, same rules — no new count.
Reviewer: RV-E2-25 session_01DgYSWoD4rMgUhq2PvA1qv7 (opus), depth 4, START_CTX ~3 %. Never the author.

## VERDICT: **PASS 129d98dd ★ LAND READY** — review/e2-fest-budget-rv-e2 129d98dd = LIVE 265b8b62 + 96002abe + reviewer fixes 1–5 (descendant of current origin/main, checked 30/11 after the last fetch).

Branch **review/e2-fest-budget-rv-e2** = 96002abe merged on LIVE (first e4aca93f, then LIVE moved → merged 265b8b62) + reviewer fixes. Built-only conflicts (index.html, sw.js) rebuilt; assemble.py = LIVE list + jbalff/jffav after jctn. 0 deletions outside the assemble line. No CHANGE.txt line in the unit (lander writes it).

## Reviewer fixes (small, on the review branch; c0c93ac9 · 6cab5a6d · 129d98dd)
| # | fault found | law | fix | proof |
|---|---|---|---|---|
| 1 | favour card scene line picked ANY non-contest FV7 line: G lines showed a raw «{A} rủ ta thi dựng trứng … ăn bạc» (unfilled name; seen on Fold Đoan ngọ), G/B lines invite her to a gamble / a party the card does not offer, Thái hậu lines kept after her death | 3 / 6 | scene line = the festival's own R · W · P lines only, no placeholder, Thái hậu lines dropped when S.thDead (same filter as j71 fvPick) | ffav-audit family check: 10 festivals × 40 cards; old build 96002abe FAILs it, new PASS |
| 2 | NPC loser «bị Thái hậu quở: Thái hậu → ta: thiện cảm -4»: the loss was NEVER applied (only Danh was) and the line names «ta» (her) instead of the NPC | 3 / 1 / 6 | NPC losers + NPC winner: ap() then print the REAL change, labelled «Thái hậu → <name>»; no number claimed when nothing moved (Sủng at its top printed +2 with 0 real) | ffav-audit family: 300–500 NPC numbers checked per run, line = real change, no «→ ta» |
| 3 | Thái hậu dead: Nặng miss at Thanh minh / Vu Lan still «bị Thái hậu quở», risk line names her (Vu Lan, Trừ tịch) | 6 | thF(k) = thFest && !S.thDead → «bị chê vượt phận»; risk line drops the Thái hậu clause | ffav-audit family: thDead faces name no Thái hậu (Thánh thọ excluded: not held once she is gone, festToday/festAt7) |
| 4 | typed number `(v.sung||0)<30` in the NPC tier weights | 4 | BAL.ffav.npcW.lowSungAt 30 | grep |
| 5 | a paced rise that shows 0 printed «được khen lễ độ (Hoàng hậu → ta: thiện cảm 0)» (iPad Vu Lan Nhẹ; nothing moved) | 3 | faces drop a 0 rise (no «+0», no dangling comma); result says «được khen lễ độ» with no number | ffav-audit Fold + iPad PASS |

## Laws checked
- **Law 2**: one flat set Nhẹ · Vừa · Nặng + «Không dự» (4th exit row = MAIN 210 Q2 ruling 02:19Z, PROGRESS_fest-favor L36; not re-opened, law 17). One tap gives the whole result (no chain); Vừa mini-game off (vuaMg 0, MAIN 210). Note: with stat-pace, Vừa and Nặng faces both print «Sủng +2» (raw 3 / 4 paced) — Nặng's gain is the better odds word; jstatpace family matter (author's open item 2).
- **Law 3**: lifted card face (real tap, Fold) = Tốn «Sức 6 · 2 khắc» · Thành «đêm nay thị tẩm, Sủng +» · Mất «Danh −−, rủi ro …» + odds word on every card; result toast names the real changes (Sủng 65→67 = «Sủng +2») and the night; lost → «Người được để ý» card names the winner and every place. ffav-audit (real taps, 10 festivals × 3 tiers × 2 seeds): Fold 60 / iPad 60 cases PASS on e4aca93f merge; khắc, Sức, Sủng, Hoàng hậu (rằm), named loss all equal the face (±1 stat-pace carry on a few wins, known family).
- **Law 4**: all numbers in BAL.ffav / BAL.evc (fix 4). Seeds / calendar constants (3 tuần a month, 36 a year) are structure.
- **Law 6**: rivals in the field are real present people (liveRivals + present7); fixes 1–3.
- **Law 7**: odds words only (Mong manh … Rất vững via oddsCl/word); no % in any new player text.
- **Law 9**: kit parts only (see KIT CHECK).
- **Law 11**: family = every favour festival × every scene line, every NPC result line, every tier — covered by the new ffav-audit family check.
- **Law 1**: rivals attend and vie with their own stats; with fix 2 their losses are now real.
- EVENT-BUDGET: dev/test/event-budget.js PASS (58), stat-pace.js PASS (cap 3, 0 days over). Sổ ghi: 40-day bot life iPad, titled lines (data-evs) 5–6, no titled line repeated / overwritten; the only repeats are the bot's own genuinely repeated acts (plain lines, also on LIVE).

## The G4 92b-look-family question (author could not prove the flake)
Re-ran `dev/test/look-family-scan.js` **interleaved, 10 on LIVE e4aca93f + 10 on the merge** (two streams A: L,N… B: N,L…):
| | runs | FAIL runs | failing panel |
|---|---|---|---|
| LIVE e4aca93f | 10 | **4** (A2, A4, B4, B5) | «Tâm trạng · Ngươi» ✕ tap missed / life-start «Tiền truyện …» card on top |
| merge | 10 | **3** (A4, A5, B4) | same panel, same cause |
Same rate on LIVE ⇒ **pre-existing flake (life-start story card over the first look-up panel), not this unit.** Ticket for MAIN / look-dedupe owner.
Also G4 95-next-dead (FIX-6) failed once in my quickcheck → re-ran next-dead.js interleaved ×3: LIVE FAIL 2/3, merge FAIL 2/3, identical lines («B stale S.mg … not healed within 2000 ms») ⇒ pre-existing, not this unit.

## Quickcheck / perf (MAIN 213 05:28Z rule: interleaved vs CURRENT origin/main)
Final sha 129d98dd, `dev/tools/quickcheck.sh --runs 5` (perf runs alternate new/live on the same box, vs LIVE 265b8b62):
- open 2295 ms, 0 errors · **old save from LIVE loads and plays a buổi** (0 errors).
- perf median of 5 new/live: **render 251/274 ms · tab 517/485 ms (+7 %) · buổi 1740/1743 ms** · tasks>200 ms 31/32 (report only) · longTaskMax 2235/2186 → **PASS**.
- core gates: G4 92b-look-family FAIL 1 in this run = the pre-existing flake above (proved 4/10 LIVE vs 3/10 merge; the run before on 15eb887e passed all core gates: `QUICKCHECK PASS`, render 247/257, tab 467/482, buổi 1649/1853, tasks 29/34).
- Earlier runs on the e4aca93f merge showed longTaskMax new 3.4 s vs live 1.9 s twice; phase-split A/B under the same 4× throttle (new life · settle · 8 tabs · buổi, ×3 each) found no longer task on the merge (new life 3.3–3.9 s vs LIVE 3.5–4.1 s; buổi ≤265 vs ≤315 ms), and on 265b8b62 it reversed (live 3465 vs new 1853, then 2186/2235) ⇒ noise of the random new-life path (NEWLIFE rerolls start() inside one task), not this unit.
- Tests on the final merge: event-budget.js PASS · stat-pace.js PASS · ffav-audit Fold 60 + iPad 60 PASS (family check ok) · ffav-tap Fold + iPad pageErr 0.

## Shots (scratch, not in git; looked at each myself)
Fold 755x1000 + iPad 1180x820: favour card (Đoan ngọ: 3 tiers + Không dự, odds word on each, Tốn on each; the field of rivals named), lifted Nặng face (Tốn/Thành/Mất), win result toast (Fold), lost «Người được để ý» card with places (iPad Trùng cửu). Scratch shots deleted with this verdict.

## Notes for MAIN / owners (not blocking)
1. Pre-existing flakes: G4 92b (life-start card over «Tâm trạng · Ngươi») and G4 95-next-dead (stale S.mg) — same rate on LIVE.
2. Fold win toast ĐƯỢC row also carried an unrelated world line («Thường tại … ghé chơi cung …, được tiếp qua loa») — result-fold / NOTICE-SEQ family, not verified as new.
3. Lost card uses «nàng ta» for her in the scene sentence and «Ta» in the rank list (voice-sieve mapping) — VANPHONG nit.
4. Author's open items 1–4 stand (plaque face kit, jstatpace spSee carry, world rumour repeats, inert dcOut guard).
