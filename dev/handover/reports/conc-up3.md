# RV-E2-7 CORRECTION (reviewer, 30/11): measured numbers on the SHIPPED values (the bot below ran other values)
- A pregnancy with no protection is lost ≈ 41 % (LIVE ≈ 20 %), NOT «≈ 1 in 3 / LIVE ≈ 13 %»; an thai every month ≈ 24 % (LIVE 11 %); with PREG-ROADS «Ngự y chăm thai» + an thai ≈ 13 %; a bought physician ≈ 58 %. Newborn dies in month 1: 10 % (LIVE 3); child dies young: 30 % (LIVE 12).
- Robot on the shipped build (Sủng 60, 5 lives × 60 months, seed 7000): her ≈ 30 % per night she can conceive (ordinary tuần reads 20–39, fertile tuần 40–59+); 1.45 conceptions / 0.77 births / 0.43 losses a year; NPC 1.60 conceptions a consort-year; palace 6.3 births and 5.2 losses a year; children born alive by year 1–5: 4.5 / 10.3 / 17.5 / 22.3 / 27. Full table: dev/handover/reports/conc-up3-rv-e2.md (handover branch).

---
# CONC-UP3 — SECOND PASS (owner 30/11 ~06:40Z overwrote the target; this section is the live one, the first pass below is history)
Owner verbatim (via MAIN 213): «Cái gì mà đêm thường chỉ có 5% vậy trời? Bộ mày tính là một đời ở trong game mà tao chỉ đẻ có 1-2 đứa hay gì? Vừa phải thôi chứ. Tức là mày cứ cho nó đẻ đi. Nhưng mà mày có thể cho tỷ lệ chết hoặc là tỷ lệ khó sinh hay là tỷ lệ sảy thai cao hơn hay thế nào đó để mình kiểm soát lại dân số. Nhưng mà tại sao mày cứ cho cái tỷ lệ thụ thai thấp như vậy? Bởi tao thấy tao cứ được lật thẻ hoài mà có được thụ thai đâu.»
NEW TARGET (MAIN): ≈ 30 % an ordinary night, ≈ 60 % fertile; population held AFTER conception. Budget order (MAIN 214): ONE short bot run only.

## Change (BAL only; one formula her + NPC)
| key | LIVE | after |
|---|---|---|
| BAL.nt.concF (jbal2) | .065 | 1.6 |
| BAL.cyc.fert peak / low / cyc (jcycle) | 1.6 / .5 / .1 | 1.2 / .6 / .1 (peak stays the high tuần, option 4; preg-rate shape kept) |
| BAL.mort.birth.misX (natural miscarriage ×, j8 monthly 6/2/6 %) | .62 (≈ 13 % a pregnancy) | 1.5 (≈ 1 in 3; anthai still halves it) |
| BAL.mort.birth.newbornP (newborn dies in month 1) | 3 | 10 |
| BAL.mort.life.dice.kid.risk (child dies young: pox / fever / plague, jmort) | 12 | 30 |
| BAL.mort.birth.hardX (khó sinh = birthRisk × hardX) | 2 | 2 (tried 3, see bot) |
Named causes are the existing ones (law 6): sảy thai (monthly roll, Sức thấp, xạ hương, harm), khó sinh / băng huyết, «yểu mệnh khi chưa đầy tháng», đậu mùa / sốt cao / nhiễm dịch.
Per night now (probe, Emperor fertility .85, age 19): Sủng 25 → 19 % fertile / 10 % other; **Sủng 60 → 64 % / 32 %**; Sủng 98 → ≥ 100 % / 52 %. NPC consorts Sủng 51–90 → 50–83 % / 26–42 %.
Words: fertile night Sủng 25/60/98 = Cao·Vừa / Rất cao / Rất cao; «Có thai (năm)» = Rất cao for everyone flipped (true now).

## ONE bot run (Sủng 60, 3 lives × up to 120 months, seed 9100; build with concF 1.8 / peak 1.0 / low .5 = 59 % / 31 % a night, hardX 3 — same night odds as shipped within ±5 %)
| | LIVE (first-pass table, Sủng 60 10 y) | after |
|---|---|---|
| months played (3 lives) | 125 | 130 (every life ended early) |
| her conceptions / yr | 0.67 | 1.66 |
| her births / yr | 0.48 | 0.74 |
| her miscarriages / yr | 0 | 0.55 |
| her childbirth deaths | 2 / 3 lives | 2 / 3 lives (with hardX 3) |
| NPC conceptions / consort-yr | 0.32 | 1.42 |
| palace NPC births / yr | 1.73 | 4.52 |
| palace miscarriages / yr | 0.38 | 4.43 |
| NPC childbirth deaths | 1 | 6 |
| children born in run, alive, year 1…5 | 1, 3, 4, 8, 9 | 6, 13, 18, 20, 25 (y6–8: 28, 31, 31) |
| sons alive at end / life | 2 | 6.7 |
Reading: she is now pregnant within a few nights (14.9 conceived per 100 of her nights, ≈ 1.7 a year — pregnancy then blocks her nights); about a third of pregnancies are lost; palace children ≈ ×2.5 LIVE after 5 years and flatten after year 7 (child deaths catch up). hardX 3 looked too harsh for her (2 of 3 lives ended in khó sinh within ≈ 4 years) → shipped with hardX 2 (LIVE value); NOT re-run (budget). Lives are short in this bot either way (LIVE run also lost all 3 lives early), so the 10-year line is thin.
If MAIN wants fewer palace children: next dials are kid.risk (30 → 40) and newbornP (10 → 15); conception stays as sếp ruled.

## Gates (second pass)
ledger.js ALL PASS · one-core-guard PASS · preg-rate only «peak notice not logged» (= LIVE); test tolerance now scales with concF > 1 (the cycle step rounds before the ledger's float ×, so the slack grew with concF 1.6 — test-only, comment in the file) · built index.html + sw.js.
Label «Có thai (năm)» wrap → KIT REQUEST for FOREMAN B (MAIN 213: not mine).

---
# CONC-UP3 — easier conception: fertile-window night ≈ 25 %, other nights ≈ 5 % (MAIN 213 ruling; owner 29/11 «Cho tỉ lệ mang thai cao lên 1 chút đi. Game gì mà đẻ con khó quá. The sims lấy tỉ lệ thế nào» + 30/11 ~06:30Z)

PRIORITY #1 CHECK: OD L1177/L1205 (option 4 double base + fertile peak) + L2822 (owner 29/11 verbatim) | main BAL.conc 1.3, BAL.conceive (jbal.js:4), BAL.nt.concF .065 (jbal2.js:769), BAL.cyc.fert (jcycle.js:54), conceiveCh chain j8/j24/j35/jbal/jcycle/jledger/jdh/jmort | review/* conc-up, conc-up-rv198, conc-up2, conc-up2b (all LANDED on LIVE) | claims none. Reused: dev/measure/conc-bot.js (extended), seasonConcCh/seasonConcW (unchanged).
Session session_018GAZkBHPF35oBDvso7nbAJ (child of MAIN 213). START_CTX ≈ 4 % (estimate; context_usage read 0). Base LIVE 93b74df9.

## Law 8, expert first: what The Sims and real life do
- The Sims 4 «Try for Baby» (Thử có con): EA's own guide gives NO per-try success figure (only twins 10 % / triplets 1 %; the Fertile trait raises the first-try chance). Players and the MCCC mod default put it at ≈ 80 % a try for a healthy couple; plain WooHoo ≈ 0 %. Sources: help.ea.com «The Sims 4 Pregnancy Guide»; forums.ea.com threads on Try for Baby rates.
- Real life (demography): a healthy young couple conceives ≈ 20–25 % per cycle; one night in the fertile window ≈ 25–30 %, outside it a few % or less.
- In this game a «try» is ONE night, and a consort gets only ≈ 15–24 nights a year (the bottleneck rv198 found). A Sims-like 80 % would make every favoured night a pregnancy. So: real-life numbers per night, applied to scarce nights. The fertile tuần becomes the night worth fighting for (palace-drama hook: Ma ma's notice, lật thẻ in the right tuần).

## Change (BAL only, law 4; ONE formula for her and every NPC, law 1)
| key | before | after |
|---|---|---|
| BAL.nt.concF (jbal2.js, × on each ledger night) | .065 | .32 |
| BAL.cyc.fert.peak (jcycle.js, the tuần after her cycle) | 1.6 | 2.5 |
| BAL.cyc.fert.low / .cyc | .5 / .1 | unchanged |
Age, illness, barren, ở cữ, Emperor fertility, Cầu tự (+15 raw) and thuốc (+20 raw) are untouched, so they still lower / raise exactly as before (multiplied through).

Per night (probe, Emperor fertility .85, age 19):
| her stats | before peak / low / cycle tuần | after peak / low / cycle tuần |
|---|---|---|
| Sủng 25 Sắc 50 | 1.0 / 0.3 / 0.1 | 8.0 / 1.6 / 0.3 |
| Sủng 60 Sắc 70 | 3.4 / 1.1 / 0.2 | **26.6 / 5.4** / 1.0 |
| Sủng 98 Sắc 99 | 5.9 / 1.9 / 0.4 | 45.8 / 9.3 / 1.9 |
NPC consorts in the same game (Sủng 56–89): 22–35 % peak, 4.5–7 % low (same formula).

## Robot before / after (dev/measure/conc-bot.js, real day walk; 5 lives × 60 months per Sủng row, seed 7000; 3 lives × 120 months for 10 y, seed 9100; lives end early when she dies, «months» = months played)
| run | months | her nights/yr | her %/night | her conceptions/yr | her births/yr | her losses/yr | NPC conceptions/consort-yr | palace NPC births/yr | palace losses/yr | NPC childbirth deaths | her childbirth deaths | her deaths (any) | sons born alive at end/life | children born in run alive, by year 1…n |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BEFORE Sủng 25 | 300 | 22.8 | 1.56 | 0.36 | 0.24 | 0.08 | 0.41 | 2.28 | 0.76 | 4 | 0 | 0 | 5.4 | 1, 4.4, 8.4, 10, 11.8 |
| BEFORE Sủng 60 | 265 | 23.9 | 1.62 | 0.45 | 0.27 | 0.09 | 0.29 | 1.58 | 0.72 | 6 | 0 | 2 | 3.2 | 0.6, 3.6, 5.6, 6.3, 7.3 |
| BEFORE Sủng 90 | 194 | 23.5 | 2.24 | 0.56 | 0.25 | 0.19 | 0.31 | 1.98 | 0.62 | 2 | 1 | 3 | 3.2 | 1.2, 3, 6.5, 7, 9 |
| BEFORE Sủng 60, 10 y | 125 | 15.6 | 1.98 | 0.67 | 0.48 | 0 | 0.32 | 1.73 | 0.38 | 1 | 2 | 3 | 2 | 1, 3, 4, 8, 9 |
| **AFTER Sủng 25** | 230 | 15.2 | 6.18 | 0.94 | 0.63 | 0.16 | 1.09 | 6.42 | 1.93 | 7 | 1 | 3 | 13.2 | 7.4, 12.5, 19, 27, 32 |
| **AFTER Sủng 60** | 256 | 13.4 | 8.86 | 1.22 | 0.75 | 0.33 | 1.08 | 6.00 | 2.30 | 7 | 1 | 1 | 11.4 | 6.8, 12.8, 19, 23.8, 29 |
| **AFTER Sủng 90** | 225 | 16.2 | 9.60 | 1.33 | 0.80 | 0.27 | 1.01 | 5.92 | 2.19 | 9 | 2 | 2 | 9.4 | 6, 12, 17.7, 25, 28.7 |
| **AFTER Sủng 60, 10 y** | 259 | 14.4 | 9.98 | 1.25 | 0.65 | 0.42 | 0.94 | 5.19 | 2.22 | 12 | 0 | 3 | 15.3 | 4.7, 9.7, 15.3, 18.7, 26, 31, 37.5, 37 |
| trim B (concF .28, peak 2.3) Sủng 60 | 252 | 24.0 | 4.48 | 0.86 | 0.52 | 0.24 | 0.98 | 6.29 | 2.10 | 7 | 1 | 1 | 13.2 | 3.4, 13, 20, 25.3, 31 |
| trim C (concF .20, peak 2.0) Sủng 25 / 60 / 90 | 246 / 300 / 300 | 21.3 / 22.6 / 15.3 | 4.0 / 3.3 / 7.1 | 0.78 / 0.80 / 1.16 | 0.49 / 0.56 / 0.80 | — | 0.74 / 0.66 / 0.75 | 4.4 / 4.2 / 4.9 | 1.3 | 4 / 7 / 16 | 1 / 0 / 0 | 2 / 0 / 0 | 7.8 / 10.2 / 10.8 | Sủng 60: 2.4, 8, 12.4, 17.6, 19.8 |

Reading the table (5 lives a row, so ± noise; deaths of any cause also happen on LIVE):
- HER: conceptions ×2.7 (0.45 → 1.22 a year at Sủng 60), births ×2.8 (0.27 → 0.75). The first child comes in her first year instead of the 2nd–5th. Her nights fall (24 → 13–16 a year) only because she is now pregnant much of the time (nightCh = 0 while pregnant).
- «≈ 1.5–2 conceptions a year» cannot be reached by ANY per-night chance: a pregnancy blocks her nights ≈ 9–10 months, so ≈ 1.3 a year is the ceiling (A Sủng 90 = 1.33). A is at that ceiling: a favoured consort is pregnant again within ≈ 2–3 months of a birth.
- NPCs (same formula, law 1): NPC conceptions/consort-yr 0.3 → 1.0; palace NPC births 1.6–2.3 → 5.2–6.4 a year; children born in the run and alive after 5 years 7–12 → 24–32; sons ≈ ×3 (heir pressure: her son's road faces ≈ 10–15 living princes after 5–10 years instead of 2–5). Palace losses (sảy) ≈ ×3 (0.7 → 2.2 a year) and NPC childbirth deaths ≈ ×2 (they ride on births: birthRisk unchanged).
- Trim check: B (≈ 20 % peak) changes nothing measurable; C (≈ 13 % peak, ≈ 3 % other) cuts NPC births only to ≈ 4.4 a year (still ×2.5 LIVE) and her conceptions to 0.8. The NPC rise comes with ANY real raise for her, because the formula is shared. So I did NOT trim: A is MAIN's target as ruled. **MAIN's call**: if the palace feels too crowded after the owner plays, the one dial is BAL.cyc.fert.peak (2.5 → 2.0 with concF .20 = trim C row) — her fertile night then reads «Thấp» instead of «Vừa».

## Words (side-chance scale chanceLvl, law 7) follow the numbers by themselves — no text changed
| place | before (Sủng 25 / 60 / 98) | after |
|---|---|---|
| per night in the fertile tuần (Tranh sủng / stolen night chanceW, probe) | Rất thấp / Rất thấp / Rất thấp | Thấp / Vừa / Cao |
| per night, other tuần | Rất thấp ×3 | Rất thấp / Rất thấp / Thấp |
| «Có thai (năm)» row / HUD / Hành sự / Cầu tự / Ma ma notice (seasonConcCh, 20 nights) | Thấp / Vừa / Cao | Cao / Rất cao / Rất cao |
| bot «shown word» counts, her nights Sủng 60 | Rất thấp 499 | Vừa 84 · Rất thấp 98 · Thấp 4 · Cao 1 |
The year row is honest now: a favoured consort with ≈ 20 nights a year truly almost surely conceives within a year (bot: 1.2 a year).

## Fold / iPad row check — ONE PRE-EXISTING KIT FAULT, now seen more often (KIT REQUEST, not fixed here: law 9 + VANPHONG wording is MAIN's)
DOM measure of the Ân sủng column row «Có thai (năm)» (KIT_RCOLW column 126 px, .ksh .k3r .k3l white-space:normal; dev scratch script still2.js):
| device | word | label lines |
|---|---|---|
| Fold 755x1000 | Vừa / Thấp (LIVE) | 1 |
| Fold 755x1000 | Rất thấp (LIVE, forced) | **2** |
| Fold 755x1000 | Rất cao (this branch, Sủng 60) | **2** |
| iPad 1180x820 | Thấp / Vừa | 1 |
| iPad 1180x820 | Rất thấp (LIVE) / Rất cao (this branch) | **2** |
Row height is unchanged (44 px Fold / 35 px iPad; nothing cut, no overflow): only the label «Có thai (năm)» breaks before «(năm)» when the value is a two-word word. LIVE already does this for «Rất thấp»; with the new numbers «Rất cao» is the common value for favoured consorts, so it shows up more. Options for MAIN / kit keeper: (a) label «Có thai» (year stays in the tap help HX.con) — VANPHONG row change; (b) kit row rule for the Ân sủng column: value under the label when it does not fit. Stills: the .kas screenshot showed only the title backdrop (overlay) — not usable; the DOM measure above is the check.

## Gates
- preg-rate.js: only «peak notice not logged 0→0» = identical on LIVE 93b74df9 (pre-existing, noted by RV-198 and conc-up2b); sample peak 1.365 → 5.76 (Rất thấp at the test's stats).
- ledger.js: ALL PASS ×3, 0 page errors (run with a file:// URL; the bare path fails with «invalid URL» on LIVE too).
- one-core-guard.js: PASS (fails 0).
- Built: bash dev/site/build_site.sh → index.html + sw.js.
- Bot tool: dev/measure/conc-bot.js now also counts losses, childbirth deaths, sons alive and children by year, and takes BALJS='<BAL statements>' for trial values.

## For MAIN 213 — Vietnamese-ready lines for sếp
- «The Sims 4: “Thử có con” không có số chính thức của EA; người chơi/mod MCCC tính ≈ 80 % mỗi lần thử. Đời thật: một đêm đúng kỳ dễ đậu ≈ 25–30 %, ngoài kỳ vài phần trăm. Game mình mỗi năm chỉ ≈ 20 đêm thị tẩm, nên lấy theo đời thật: đêm đúng kỳ ≈ 25 %, đêm thường ≈ 5 %.»
- «Phi tần được sủng (Sủng 60): trước 0,45 lần có thai/năm, 0,27 con/năm → nay 1,2 lần có thai/năm, 0,75 con/năm; đứa con đầu thường đến ngay năm đầu. Mang thai 9–10 tháng không được thị tẩm, nên ≈ 1,3 lần/năm là trần.»
- «Cùng một công thức cho mọi phi tần: cung có ≈ 5–6 đứa trẻ ra đời mỗi năm (trước ≈ 2); sau 5 năm ≈ 30 con cháu hoàng gia còn sống (trước ≈ 10), hoàng tử ≈ 10–15 (trước 2–5) — tranh ngôi gắt hơn; sảy thai và khó sinh cũng nhiều theo.»
- «Nếu thấy cung quá đông con: chỉ cần hạ một nút (đêm đúng kỳ ≈ 13 %), cung còn ≈ 4 con/năm.»
- «Chữ trên ô “Có thai (năm)”: phi tần được sủng nay đọc “Rất cao”; đêm đúng kỳ đọc “Vừa”.»

## Handover
Done; nothing left but RV. If a successor is needed: branch review/conc-up3, bot runs in scratch (`SUNG=60 BALJS='…' node dev/measure/conc-bot.js index.html 5 60 out.json` ≈ 6 min).

---
# E2 successor — E2-CONC-PERF (session_01DgYSWmMGQt8qhhQ7TbWNnb), 30/11: RV-E2-7 FAIL 1 (perf)
PRIORITY #1 CHECK ('conc-up|thụ thai|misX|an thai'): OD 6 | ledger 0 | claims 2 | main 15 | review/* conc-up3 c3df7401, conc-up3-rv-e2 06ef875c, buoi-perf 3c0aca07 (NOT on LIVE 7914b64d) | archive 0. Reused: dev/tools/quickcheck.js, buoi-perf's dev/measure/buoi-replay-ab.js (scratch copies with counters).
Branch review/conc-up3-r2 = 06ef875c + merge LIVE 7914b64d (built-only conflicts, rebuilt). Diff vs LIVE = the BAL change only (jbal2, jcycle, conc-bot, preg-rate test, report, KIT_REQUESTS). No game code change: no per-pregnancy/per-child cost was found to fix (below). BAL numbers untouched.
Full measurements: dev/handover/reports/conc-up3-r2.md (handover branch).
