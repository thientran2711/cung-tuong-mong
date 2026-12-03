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

## F-RV20 REVIEW (Foreman F order) — VERDICT: PASS · review/f-onecore-5-r2 e0d71e09 (FF of LIVE edf4bf77), with one reviewer fix
PRIORITY #1 CHECK: OD law 4 (OD:L1267) | main LIVE 052e8a4f → edf4bf77 during review (F bundle 4, gift r2; jbal PGTIER) | review/f-onecore-5 93e46583 on f007968f | claims F-ONECORE-5 (worker, idle), F-RV20 (this session). START_CTX ~3 %, depth 2.
KIT CHECK: no UI part touched.

1. Literals: own extractor, f007968f vs 93e46583 — ORIGINS TRAITS ILL LOTS MROLES SCAUSE PERS WKR MCAL byte-equal + alias; RANKS/BANDS unchanged; J95 knob slice same values and key order (state errs/stat stays on J95; SUR is a primitive, run-time switches do not touch BAL). PASS.
2. Load-before-define — **FAIL on 93e46583, fixed on r2**: probe build (every moved name turned into a window getter that logs any read before jbal.js ran; RANKS/BANDS as positive controls). Fresh open and a normal old save: no moved table read early. But a save whose `rank` is NaN (the FLIGHT B 29/11 repair case in j6 loadSlot) at the title: j6 showTitle → loadSlot → `originByKey(d.ok)` → ORIGINS in TDZ → caught → loadSlot returns null → that slot shows «Chưa ghi · Bắt đầu kiếp mới» and one tap starts a new life over her save. Real builds: f007968f and LIVE show the slot, 93e46583 shows it empty. FIX (reviewer, 90955fc1): ORIGINS stays in j1 (byte-equal), G6b lists it with that reason. After the fix the probe sees only ORIGINS / RANKS / BANDS read early (all three still in their modules); 3 slots (normal, NaN rank, dead+ill+null rank) render as on LIVE, 0 errors. Static: the only state-dependent load-time path before jbal.js is j6:202 showTitle (its pre-jbal wrappers j11/j16 only wire buttons).
3. G6b: shrink-only (48 → 39 ids, 0 added). Reasons honest except WHYK: its 3rd column is the why-breakdown neutral (all 0, Sức 100 = full Sức), not a 0/1 flag — reason rewritten (d94200c1, guard only), listed as OPEN until the Sức top has a BAL key.
4. Own seeded A/B (seeds set by init script BEFORE load; crypto/Date/performance seeded; first enabled option via chooseM; endTurn per month; hash of {S minus clock fields sp13 e68 nrl colLid rkT0 nfX, rivals}; 6 lives × 36 months): f007968f vs 93e46583 **194/194 months identical**, BAL minus tbl identical, tables by old name identical. LIVE 052e8a4f vs r2: one life split at month 16 — re-run that life 3× on each build: BOTH builds give both hashes (e4aea406 / 14a2751) → run noise; r2 vs r2 also splits once (life 1 m29). Clock fields found by a per-key diff of two runs of one build.
5. Restack: r2 = LIVE edf4bf77 + 949cb9e4 (source of 2316d570+93e46583; jbal conflict = two additions side by side, PGTIER kept) + 90955fc1 (fix) + d94200c1 (guard reason) + e0d71e09 (rebuild). dev/ = reviewed source + LIVE's gift files only.
6. Tests on e0d71e09: one-core-guard PASS (inline 2329) · bind / khac / text PASS · text-rule PASS (on 052e8a4f r2) · npc-purpose-scan PASS (419) · f-law2-cure / fam2 / gift PASS · f-law1-gaps-a (PASS flag) / gaps-b PASS · f-odds-typed / ladder PASS · NaN-rank title probe vs LIVE edf4bf77: same slots, 0 errors.
7. quickcheck --runs 3 vs LIVE edf4bf77 (load ~1): CORE GATES PASS (18 hooks, coop-one-world clean) · open 2677 ms · old save ok · medians new/live: render 313/384, tab 516/626, buổi 2955/7178, tasks>200 69/73, worst task 5675/6037. Line reads FAIL only on the ABSOLUTE ceilings (day life 73 > 72 in one of 3 runs, worst 5675 > 5000) which LIVE itself breaks in the same run (73, 6037); every new-vs-live comparison is better. Data-only change → not this branch.
VERDICT: RV PASS e0d71e09 (review/f-onecore-5-r2). Lander: F-RV18 (bundle 5). Note for F-ONECORE-6: ORIGINS joins RANKS/BANDS as a kept table (same cure: move the load-time read in j6 loadSlot to play time first).

### F-RV20 addendum (F order 09:24Z: BUNDLE 5 HOLD, G4 coop-one-world seed 3) — NOT this branch; RV PASS e0d71e09 stands
Failing path, caught with a debug copy of the probe (prints b0/h1/guest-sent/merged under S.court.tq): in the year-end month run the HOST's endTurn kills the Tổng quản (jmort:73 → same object reused for the successor: af={}, gen 1, new name/face, tho reset). The guest's own row on him (af[902] = -8, «her own row» that guestNet keeps by design) is merged onto the NEW man → merged af {902:-8} ≠ host af {}. Pre-existing co-op merge edge: a guest's personal tie to a court official survives his death into his successor.
Why it looks flaky: the probe seeds Math.random only; the life itself is drawn from crypto (j52 nlSeed, j67 rnd67) and more stays unseeded (two runs with crypto seeded too still differ), so each run is a different life and only some lose the Tổng quản in that month.
Frequency, same box, interleaved: probe as shipped SEED=3 — LIVE edf4bf77 1/18 FAIL, r2 1/17 FAIL (both on S.court.tq.af); with crypto also seeded (16 seeds) — LIVE 4/17, r2 2/17. Earlier 0/7 vs 2/7 = chance. The batch-2 moves are data-only (A/B 194/194 same, nothing iterates BAL.tbl, aliases are the same objects as before).
For F (not reviewer scope, co-op owner): (1) the merge edge — when the host replaces a court official (gen changes) the guest's rows on him must be dropped (guestNet or merge3, compare tq/ty/ksp/ped .gen); (2) make the probe replayable (seed crypto, find the remaining unseeded source) so G4 stops reading as flaky. No r3 needed for f-onecore-5.
