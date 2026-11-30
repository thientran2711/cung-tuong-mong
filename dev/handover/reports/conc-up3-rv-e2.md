# RV-E2-7 — review of review/conc-up3 c3df7401 (CONC-UP3, author session_018GAZkBHPF35oBDvso7nbAJ) — VERDICT: FAIL 1 (perf)
PRIORITY #1 CHECK ('conc-up|thụ thai|misX|an thai'): OD 6 | ledger 0 | claims 2 | main 15 | review/* 5 | archive 0 — author CONC-UP3 (MAIN 214 seat, archived); report dev/handover/reports/conc-up3.md; routed to E2 (FOREMAN_E_STATUS 06:46Z).
KIT CHECK: no UI part touched (BAL only: jbal2 BAL.nt.concF, BAL.mort.birth misX/newbornP, BAL.mort.life.dice.kid.risk; jcycle BAL.cyc.fert); words via existing chanceLvl cells (kitOdds side scale). kit-std-scan not completed (quickcheck gate run cut by timeout); no UI diff.
Reviewer: RV-E2-7 session_01DgYSWnA8iTgYrrpxDXnC1P (opus BIG), coordinator FOREMAN E2. Base LIVE 93b74df9 (branch contained it; LIVE is now e4d1082a — re-merge needed for any PASS).
Review branch: review/conc-up3-rv-e2 06ef875c = c3df7401 + reviewer fixes (below). Combined stack (LIVE + preg-roads 35572c6e + conc-up3) built locally, merge CLEAN; RV-E2-9's 4-branch stack review/e-n3-thai-rv-e2 01eb0f11 also merges conc-up3 clean.

## Owner row
OD L2920 (30/11 ~06:40Z) verbatim present: «Cái gì mà đêm thường chỉ có 5% vậy trời? … Tức là mày cứ cho nó đẻ đi. Nhưng mà mày có thể cho tỷ lệ chết hoặc là tỷ lệ khó sinh hay là tỷ lệ sảy thai cao hơn … để mình kiểm soát lại dân số …» ✓.

## FAIL
1. **Perf gate (MAIN 213 05:28Z rule, interleaved A/B vs LIVE 93b74df9, 5+5, same box):** buổi median **3462 vs 2223 ms (+56 %)**; tasks>200 ms **93 vs 64 (+45 %, > 30 %)**; render 338/318, tab 739/698 (ok). Every new run was slower than every LIVE run (buổi new 2704–6636, live 2148–2371) → not noise. Likely cause: the ×3 palace pregnancies / losses / children (more pregMonthP / birth / loss / kid-mortality work and cards per buổi), i.e. the BAL change itself raises the per-buổi load. Wanted: profile one buổi (which function grows with the child / pregnancy count) and make it cheaper, re-merge onto LIVE e4d1082a (buoi-perf landed there — re-measure on it, the gap may shrink), rerun quickcheck perf interleaved. If the cost is inherent, MAIN decides (fewer palace children via kid.risk / newbornP, or accept).

## Laws checked
- Law 1 two-way / NPC parity: ONE conceiveCh chain for her and NPCs (j8 → j24 emp.fert → j35 ở cữ → jbal conc → jcycle fert → jledger concF → jmort barren); bot: her 1.45 conceptions/yr vs NPC 1.60 per consort-year ✓.
- Law 4 BAL only: one-core-guard PASS (fails 0); bind / text / textrule / khắc gates PASS ✓.
- Law 6 real causes: losses ride the existing named causes (động thai sảy, khó sinh băng huyết, yểu mệnh chưa đầy tháng, đậu mùa / sốt / dịch) ✓.
- Law 7: no %; chance words are the owner's side scale (VANPHONG row 67/68, OD:L221), unchanged code ✓.
- Law 3: player text unchanged; but the branch's own comment + report gave a wrong loss figure (fixed, item R1).
- Laws 2 / 9 / 10 / 12: no UI change. Pre-existing «Có thai (năm)» label wrap → KIT REQUEST filed (R3).

## Measured on the SHIPPED values (the author's bot ran concF 1.8 / peak 1.0 / low .5 / hardX 3, not the shipped set)
Per-night conception (bot, her, Sủng 60, real day walk): **30.1 % per night she can conceive** (103 nights); ordinary-tuần nights read 20–39, fertile-tuần nights 40–59 (some 60+) → ≈ 30 / ≈ 60 target met. NOTE: 131 of her 234 nights (56 %) fell in the 1-month ở cữ right after a birth and read «Không có» (khOcu, BAL.kh.ocuMo 1 — rule correct) — she gets many nights in that month; this is the «lật thẻ hoài mà không thụ thai» feeling and is pre-existing → MAIN may want to check why the Emperor turns her card so often in ở cữ.

Miscarriage per pregnancy (Monte Carlo 4000 × real j8 pregMonthP; RV-E2-6 and RV-E2-9 got the same independently):
| case | LIVE (.62) | conc-up3 (1.5) | stack + preg-roads |
|---|---|---|---|
| no protection | 20.4 % | 41.4 % | 42.2 % |
| an thai every month | 11.4 % | 23.8 % | 22.5 % |
| honest «Ngự y chăm thai» alone | — | — | 23.5 % |
| chăm thai + an thai | — | — | 12.9 % |
| bought physician (badX 1.5) | — | — | ≈ 58 % (by hand; RV-E2-6 sim 57.5 %) |
| newborn dies month 1 | 2.9 % | 10.7 % | 9.4 % |
| child dies young (< 10 y) | 11.9 % | 30.6 % | 30.0 % |

Bot conc-bot.js, Sủng 60, 5 lives × 60 months, seed 7000, 0 page errors:
| | LIVE (author's table, Sủng 60) | conc-up3 | stack (LIVE + preg-roads + conc-up3) |
|---|---|---|---|
| months played | 265 | 249 | 285 |
| her conceptions / births / losses per yr | 0.45 / 0.27 / 0.09 | 1.45 / 0.77 / 0.43 | 2.02 / 0.67 / 0.88 |
| NPC conceptions per consort-yr | 0.29 | 1.60 | 1.55 |
| palace NPC births / losses per yr | 1.58 / 0.72 | 6.31 / 5.20 | 6.19 / 5.39 |
| NPC childbirth deaths | 6 | 15 | 16 |
| her childbirth deaths | 0 | 1 | 1 |
| children born in run alive, yr 1…5 | 0.6, 3.6, 5.6, 6.3, 7.3 | 4.5, 10.3, 17.5, 22.3, 27 | 6.4, 13, 19.2, 25.5, 27.8 |
| sons born in run alive at end / life | 3.2 | 11.6 | 13.8 |
Reading: births and losses now about equal in the palace; children alive after 5 years ≈ ×3.7 LIVE. Her losses on the stack (≈ 44 % of her pregnancies) are above conc-up3 alone (≈ 30 %); 5 lives = noisy, and the bot takes the first non-exit option on «Báo hay giấu thai» (may be Giấu → no care) — RV-E2-6's call.

## Gates
one-core-guard PASS · preg-rate only «peak notice not logged» (= LIVE, pre-existing) · preg-seq PASS · preg-due PASS · ledger.js ALL PASS (0 page errors) · preg-roads PASS on the stack · coregates: bind/c6cancel/guard/khac/text/textrule PASS, webkit syntax+boot PASS, odds-cap PASS, coop-one-world PASS, mk-layer 0 bad, manifest PASS, npc-purpose PASS, dialog-fixed PASS, dead-card 0, button-crawl PASS, look-dedupe PASS, press-keep 0, q-softlock PASS, next-dead PASS, **look-family FAIL 1 (Fold, «Tâm trạng · Ngươi» ✕ tap did not close; iPad PASS)** — branch touches no UI; my LIVE rerun was blocked in this session (local server denied), so pre-existing not proven: lander re-checks. kit-std-scan cut by timeout. Old LIVE save loads + plays a buổi, 0 errors. Open 2821 ms.

## Reviewer fixes on review/conc-up3-rv-e2 06ef875c
R1. jbal2 BAL.mort.birth comment: «≈ 1 in 3 pregnancies lost» → measured figures (41 % / LIVE 20 %, an thai 24 %, care + an thai 13 %). Comment only, rebuilt.
R2. dev/handover/reports/conc-up3.md: correction block at the top (shipped-value numbers).
R3. dev/kit/KIT_REQUESTS.md: KIT REQUEST «Có thai (năm)» label wrap (Ân sủng column, Fold + iPad; whole-group rule or VANPHONG label «Có thai» = MAIN).
Shots: none taken (no UI change). Scratch only.
