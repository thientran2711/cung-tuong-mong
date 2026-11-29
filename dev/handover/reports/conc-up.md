# conc-up — conception a bit higher (owner 29/11 ~17:55Z «Cho tỉ lệ mang thai cao lên 1 chút đi. Game gì mà đẻ con khó quá. The sims lấy tỉ lệ thế nào»)

PRIORITY #1 CHECK: OD D57 (16/11 conc .25→.5 + cycle) | main dev/build/j8.js:65 conceiveCh, jbal.js:4 BAL.conc + :260-263, j24.js:54 emp.fert, j35.js:34, jcycle.js:133-135, jledger.js:183 (BAL.nt.concF .065), jdh.js:153, jmort.js:201 | review/* none | claims none.
Base: LIVE be5d963e (branch review/conc-up starts at it; 0 LIVE deletions). START_CTX ≈ 3 %.

## What the chain is (measured, not guessed)
Final per-night roll = raw (j8, now BAL.conceive) × BAL.conc × S.emp.fert (.5–1.2, random per game) × BAL.cyc.fert[peak 1.6 / low .5 / cyc .1] × BAL.nt.concF (.065 while the 10-night ledger runs) (+ jdh «Dễ có thai», jmort barren, j35 ở cữ, BAL.ps.npcConc year 0).
concF intent (jbal2.js:760 comment): the ledger gave 10 nights a tuần instead of 1, concF keeps NPC births ≈ .10/consort-year → it IS per night, deliberate; it is why every per-night word reads «Rất thấp».
The Sims «Thử có con» ≈ ½ per try for a healthy couple; here a «try» is one night and she gets only ≈ 20–27 nights a year, so ½ per night would make her pregnant almost always. Target taken instead: a favoured consort's real conceptions ≈ ×2–2.5, NPC palace births not flooding.

## Change (law 4 + numbers)
- j8 conceiveCh → conceiveRaw(p) reading BAL.conceive {base, sungD, sacD, pray, fert, age, ageK, lo, hi} (every typed number of the formula moved into BAL); conceiveCh = conceiveRaw, wrappers unchanged.
- BAL.conc .5 → 1.3; BAL.conceive.base 10 → −10; sungD 4 → 2 (Sủng/2): the raise lands on the FAVOURED (two-way: the same formula for her and every NPC); a low-Sủng woman stays ≈ where she was.
- jledger: conceiveWhy(p) = data-only breakdown {raw, conc, emp, cyc, phase, night, final} for a kit part to show «why» later (no UI here: KIT FIRST).
- j2 Cầu tự text «2 tháng» → ${BAL.tw.g.pray} (family scan: the other «dễ có thai» texts already print BAL / item fields; agiao item d text «2 tháng» matches its own fert:2 field).
- tests: preg-rate.js BAL.conc check .5 → 1.3; ledger.js case 4 holds BAL.conc 0 during the case (a 2nd night after a conception gave no Ân → flaky with a higher rate).

## Per-night odds word (probe, emperor fertility .85, age 19)
| her stats | before peak / low / cycle tuần | after peak / low / cycle tuần |
|---|---|---|
| owner shot Sủng 98 Sắc 99 | 2.2 / 0.7 / 0.1 — Rất thấp | 5.9 / 1.9 / 0.4 — Rất thấp (8.0 «Thấp» on peak with a fertile emperor 1.15) |
| Sủng 60 Sắc 70 | 1.6 / 0.5 / 0.1 — Rất thấp | 3.5 / 1.1 / 0.2 — Rất thấp |
| Sủng 25 Sắc 50 | 1.0 / 0.3 / 0.1 — Rất thấp | 1.2 / 0.4 / 0.1 — Rất thấp |
| tryst (low tuần), Sủng 98 / 60 / 25 | 11 / 8 / 5 | 29 / 17 / 6 |

## Bot (dev/measure/conc-bot.js, real day walk, 8 lives × 36 months each, seeded)
| run | her nights/yr | her mean %/night | her conceptions/yr | her births/yr | NPC nights/consort-yr | NPC %/night | NPC conceptions/consort-yr | NPC births/yr (palace) | kids alive at 3 y |
|---|---|---|---|---|---|---|---|---|---|
| BEFORE Sủng 25 | 21.7 | 0.92 | 0.32 | 0.14 | 29.8 | 0.88 | 0.23 | 1.02 | 7.0 |
| BEFORE Sủng 60 | 19.6 | 0.92 | 0.33 | 0.17 | 25.8 | 0.86 | 0.16 | 0.71 | 6.6 |
| BEFORE Sủng 90 | 26.7 | 1.20 | 0.41 | 0.18 | 24.8 | 0.86 | 0.24 | 1.00 | 6.9 |
| BEFORE Sủng 40 rank 5 | 28.3 | 1.00 | 0.35 | 0.13 | 26.4 | 0.86 | 0.24 | 0.78 | 6.0 |
| AFTER Sủng 25 | 21.5 | 1.62 | 0.21* | 0.08* | 24.2 | 1.55 | 0.33 | 1.54 | 8.4 |
| AFTER Sủng 60 | 20.1 | 1.93 | 0.55 | 0.32 | 25.3 | 1.53 | 0.33 | 1.65 | 8.6 |
| AFTER Sủng 90 | 22.3 | 2.79 | 0.51 | 0.34 | 23.6 | 1.38 | 0.30 | 1.20 | 8.1 |
| rejected: conc 1.5 base 0 Sủng/3 (Sủng 60) | 23.3 | 2.68 | 0.52 | 0.38 | 25.5 | 2.11 | 0.49 | 2.47 | 10.8 |
*8 lives, ≈ 4 conceptions: noise (her per-night rose 0.92 → 1.62).
Nights by rank (her): before r2 17–30, r3 23–27, r5 29, r6 24; after r2 19–21, r3 16–35 — rank barely moves her nights.

## Findings for MAIN (not applied)
1. NIGHTS are the real bottleneck: her nights/yr ≈ 20–27 at Sủng 25 AND at Sủng 90 (NPC ≈ 25) — her Sủng hardly buys nights under the Emperor agent (empPick mindPick × memory × FAIRN satiety). A favoured consort conceiving «within a season» needs more nights for the favoured; this is the AG2/ledger design (FAIRN, BAL.ag.emp) — not a clear single knob, so proposed, not applied.
2. The «Có thai mỗi lần thị tẩm» row will still read «Rất thấp» for nearly everyone: with 10 nights a tuần one night is truly small. To make the row show the gain, the row should show the chance over a tuần / a season of her nights (wording = VANPHONG, owner's call). conceiveWhy(p) gives the parts for a kit «why» line.
3. Pre-existing fails (same on LIVE be5d963e): preg-rate «peak notice not logged», title-sys fail list (gSung, gDanh…), suc-khoe.js crashes on load.

Tests: ledger.js ALL PASS (×3); preg-rate only the pre-existing notice fail; title-sys fail list identical to LIVE; 0 page errors.
