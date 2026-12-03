# F-ONECORE-5 — content tables batch 2 into BAL.tbl (law 4 + law 11)

Worker session_01UV1SzkdJGNToMrPA7t98iU for FOREMAN F (session_01UV1SziCWx4fJkmaWkrL3wG). Ctx ~38 % (START ~4 %, limit 44 %): this is my last unit — a successor takes any batch 3.
Branch **review/f-onecore-5 @ 93e46583** on review/f-onecore-4 f007968f.
PRIORITY #1 CHECK: OD:L1267 law 4 | main none | review/f-onecore-4 f007968f (base) | claims me. jveil VL / VL_CRAFT: already BAL.tbl since F-ONECORE-3 (told F ROOT 11 and F-LAW2-CHAIN; nothing added).

## Moved (same shape as batch 1: whole table, old name kept as an alias)
| table | module | how |
|---|---|---|
| WKR (recipe ingredients) | jwkr | Object.assign(BAL.tbl,{WKR:…}) in place (jwkr then maps it in place, one object) |
| MCAL (festival calendar days) | jmcal | in place |
| J95 knobs OWN SUR FOLLOW IT KH B4 LOGW | j95 | BAL.tbl.J95K; J95 = Object.assign({errs:[]},BAL.tbl.J95K,{stat:…}) — state stays in J95, same values, same key order (SUR is switched at run time on J95, not on BAL) |
| ORIGINS TRAITS (j1) · ILL LOTS (j13) · MROLES (j22) · SCAUSE (j24) · PERS (j28) | written in jbal.js (BBAC pattern) | these modules load before the rulebook and read the tables only at play time |

Kept, with reason in the guard (G6b):
- **RANKS** (j1): with a saved game the title / resume path reads RANKS while the script loads, before jbal.js. My first commit 2316d570 moved it; quickcheck G2 (old save) caught «Cannot access 'RANKS' before initialization» (page never finished). Fixed in 93e46583. Each of the other 7 was then checked ALONE on the built site with an old save from LIVE loaded: page builds, 0 errors.
- **BANDS** (j24): read while j24 loads (TDZ at load).
- Not a rule (only 0/1 flags or effect counts beside words): BDP WHYK IEV_IT KCPL KC3THAY KPG.

## Proof
- Static: all 10 moved literals + the J95 knob slice byte-equal to f007968f.
- Seeded A/B (6 lives × ≤36 months, crypto + clocks frozen), f007968f vs batch 2 incl. RANKS: **SAME PASS**, 197 month hashes, BAL keys unchanged. 93e46583 only puts RANKS back where it was.
- one-core-guard PASS (inline 2329 frozen, was 2331) · one-core-bind / khac / text / text-rule PASS · npc-purpose-scan PASS (419) · f-odds-typed PASS · f-odds-ladder PASS · f-law1-gaps-a / gaps-b PASS · f-law2-cure PASS · f-law2-fam2 PASS.
- quickcheck on 93e46583: G1–G3 PASS (G2 rules-one-source + old save PASS now). **G4 coop-one-world seed 3 «merge differs from the host»** again — same flaky probe as on f-onecore-4: re-run seed 3 ×2 → PASS PASS. Browser step: open 2668 ms, old save ok; perf flagged «day life longTasks200 77 > ceiling 72» and buổi 4109 vs live 3102 while the box was loaded (the LIVE build in the same run had worst task 5827 ms, above its own 5000 ceiling); render 283/366, tab 547/601, tasks>200 64/85 are better than live. Data-only moves; reviewer please re-run quickcheck on a quiet box.

## Sign-off
None needed beyond F: no j68/j70/j72/jkc/jkc2 lines changed in this batch.

## Open (for a successor)
1. RANKS and BANDS: move their load-time reads to play time, then move the tables.
2. G6b list now holds 31 art / kit / layout tables + 6 flag tables + RANKS + BANDS: the content-table family is done except those two.
