# F-ONECORE-4 — RASH/FXF, BBAC load order, twin stat bounds, content tables batch 1 (law 4 + law 11)

Worker F-ONECORE-3/4, session_01UV1SzkdJGNToMrPA7t98iU, for FOREMAN F (now ROOT 11 session_01UV1SzjMSkfVkFscCd7q9j1). Ctx at start of this unit ~23 % (START ~4 %).
Branch **review/f-onecore-4 @ f007968f** = f-onecore-3-r2 9dba7f22 + merge review/f-law2-fam2 a2299a71 (b94b3332; source auto-merged, built files rebuilt), both on LIVE bc4a38e4.
PRIORITY #1 CHECK: OD 0 for «Tai mắt cap» / «BBAC» / «content table» | main: BAL.tbl (F-ONECORE-3, LIVE), BAL.ag.know.tm.cap = 10 (jbal2, jagknow tmSync) | review/*: f-law2-chain asked to move jveil VL → told it is already BAL.tbl.VL (no second key) | claims: me.

## Commits
| sha | step | behaviour |
|---|---|---|
| 57cbc5af | (a) jrash RASH + jface FXF → BAL.tbl (alias); (b) j20 BBAC written in jbal.js (j20 loads at index 36 before the rulebook; every BBAC use in j20 is at play time: the bestow wrapper and awCard; jecon's getter night → BAL.nightBac unchanged); G6 keep-list −2; the copy-check ignores an index range [0,1,2,3] (jagstaff slot count, matched RASH.wk) | none |
| 4f6972a6 | (c) one stat-bounds table **BAL.tbl.STATBD** for j65 trueText and jlogsync (was BOUNDS {th,hh} in j65 + BD {th,hh,mat:[0,10],bac:[0,1e9]} in jlogsync); mat reads BAL.ag.know.tm.cap | log text only (see below) |
| b01de766 | (d) batch 1: 14 content tables → BAL.tbl: DIL KTE (j53) · M70 ORD70 (j70) · KG82_F KG82_F85 (j82) · SUCC_END (j99succ) · RANKED_B RANKED_S (jinv) · TH_ARCH (jtrong) · KC (jkc) · KC2HAB (jkc2) · SHELF_TASTE_W (jshelf) · CDC (jcard); guard **G6b**; frozen inline list 2337 → 2331 | none |
| f007968f | index.html + sw.js rebuilt | — |

## (c) twin bounds — evidence (why this is a bug, not a rule choice)
- The real rules: j1 apply clamps th / hh to −100..100; Tai mắt = her real list capped at **BAL.ag.know.tm.cap = 10** (jagknow tmSync; apply: «mat = the real list, no clamp»); Bạc ≥ 0 with **no top** (apply `Math.max(0,S.bac)`).
- jlogsync BD matched those rules. j65 BOUNDS had no mat / bac, so trueText fell back to [0,100]: Bạc ≥ 100 counted as «full», Tai mắt was never «full» at its real cap 10.
- Same trueText code, old vs new table (Bạc 120 stated +40 real +30 · Tai mắt 10 stated +2 real +1 · Sủng 100 stated +5 real +2):
  - before: «Bạc 90 → 120 (đã đầy)» (false: Bạc has no cap) · «Tai mắt +2» (wrong amount kept) · «Sủng 98 → 100 (đã đầy)»
  - after: «Bạc +40» (jlogsync lsFix then states the real amount) · «Tai mắt 9 → 10 (đã đầy)» · «Sủng 98 → 100 (đã đầy)»
- Effect on play: log text only. Seeded saves: no change in 6 lives (see proof). If F rules this a rule choice (law 16), revert 4f6972a6 alone; nothing else depends on it.

## (d) note on the batch
Each table moved WHOLE (words + numbers) into BAL.tbl — the F-ONECORE-3 pattern (WK, SCAR70, ACC_ETQ). Splitting words from numbers inside one table changes its object shape for every reader and its save-visible key order; whole-table move keeps one object and is provable byte for byte. G6b now SEES every top-level ALL-CAPS content table with numbers: the 40 still in modules are listed with a reason (RULE next batch: 9 load before jbal.js — RANKS ORIGINS TRAITS ILL LOTS MROLES BANDS SCAUSE PERS — need the BBAC pattern after a load-time-use check; RULE next batch: BDP WHYK IEV_IT WKR J95 KCPL KC3THAY MCAL KPG; art / layout / kit: 31). A new one fails; the list only shrinks. Self-test: planting `const NEWCT=[{n:"x",p:5}]` → FAIL G6b.

## Proof
- `--static b94b3332`: all 16 moved tables (RASH FXF + 14) byte-equal; BBAC literal in jbal.js = j20's at b94b3332.
- Seeded A/B (6 lives × ≤36 months, endTurn, cards answered; crypto + clocks frozen), sequential runs:
  - base b94b3332 vs (a)+(b): **SAME PASS**, 197 month hashes, BAL keys unchanged.
  - (a)+(b) vs (c)+(d): **identical in all 6 lives** (whole hash arrays equal).
  - The (c)-only build's first run differed in life 0 only; its re-run of lives 0–1 equals both neighbours → run noise, not a change.
- Tests on f007968f: one-core-guard PASS (fails 0, inline 2331 = frozen) · one-core-bind PASS · khac / text / text-rule PASS · npc-purpose-scan PASS (419) · f-odds-typed PASS · f-odds-ladder PASS · f-law1-gaps-a PASS (exit 0) · f-law1-gaps-b PASS · f-law2-cure PASS · f-law2-fam2 PASS.
- quickcheck: gates G1–G3 PASS, old save + perf in the run; **G4 50-coop-one-world seed 3 «merge differs from the host» once**. Re-run seed 3 ×2 on this build: PASS PASS; ×2 on the base build: PASS PASS → flaky probe, not this branch. A reviewer may re-run quickcheck once.

## Sign-off hunks
- FOR FOREMAN D: j70.js M70 + ORD70 (whole tables → BAL.tbl alias, literals byte-equal).
- FOR FOREMAN E2: jkc.js KC · jkc2.js KC2HAB.
- (j65 / jlogsync bounds = (c) above: F / log-sync owner.)

## Open
1. 9 content tables that load before jbal.js (list above) and 9 more rule content tables (next batch).
2. Split words from numbers inside content tables, if F wants that shape instead of the whole-table move (a ruling, then a pass).

## F-RV17 REVIEW (F ROOT 11 order 02:54Z) — VERDICT: PASS · review/f-onecore-4-r2 32c43aaa (on f-onecore-3-r3 678623b6)
PRIORITY #1 CHECK: OD law 4 (OD:L1267) | main LIVE a2299a71 → 32d2c3f5 during review (lb1-60, test-only: kit-focus-fig, kit-std-scan, lib/boot-life, lib/roulette, tut-replay, tutorial — no game file, no index.html) | review/f-onecore-4 f007968f, review/f-onecore-3-r3 678623b6 | claims F-ONECORE-4 (worker), F-RV17 (this session).
KIT CHECK: no UI part touched.
Restack: r2 = r3 678623b6 + cherry-pick of the three source commits 57cbc5af / 4f6972a6 / b01de766 (dev/ identical to f007968f; no conflict) + one rebuild commit 32c43aaa. Lands right after r3. Both r3 and this are now one test-only commit behind LIVE 32d2c3f5: a plain rebase (no game file, built files unchanged) makes them FF; the r3 lander does r3 first, then this rebases on it.

(a) RASH (jrash) + FXF (jface) → BAL.tbl: own static check (literal at 678623b6 vs Object.assign(BAL.tbl,{NAME:…}) at r2, plus the `const NAME=BAL.tbl.NAME` alias): byte-equal + alias — PASS.
(b) BBAC: literal in jbal.js byte-equal to j20's at 678623b6; j20 (load index 37) reads BBAC only inside the bestow wrapper and awCard (play time); jecon (index 196, after jbal 59) turns BBAC.night into the BAL.nightBac getter at load — still after the declaration, so no TDZ / lost getter. PASS.
(c) STATBD: no other caller of the old BOUNDS / BD names (git grep: only unrelated locals named BD in jct2 / jts / card-deck.test); j65 (150) and jlogsync (330) read STATBD at play time; mat = getter of BAL.ag.know.tm.cap. Log text only (F ruling: bug fix). Seeded saves unchanged (below). PASS.
(d) 14 content tables WHOLE into BAL.tbl (F ruling): all 14 byte-equal + alias (same check). Guard: G6 keep-list −2 (BBAC, RASH), new G6b CONTENT_OPEN fails a new table and a stale entry (only shrinks); frozen inline list 2337 → 2331 (one-core-baseline total). Note: G6's copy-check now exempts an index range [0,1,…,n-1] (a slot count) — a narrow exemption, fine. PASS.

Seeded A/B (own harness: first-option answers, own seeds, crypto/Date/performance seeded before load, whole S JSON per month; before = r3 build, after = r2 build, http): 4 lives × 30 months = 120 months. Lives 1–3 identical (90 months). Life 0 differed from month 0 in the first after-run; re-runs of life 0 (×2 before, ×2 after): all four equal the first before-run, and the first after-run is the odd one → run noise (the same first-life noise the worker saw), not a change. BAL (minus tbl): 0 changed, 0 added. After masking clock-derived ids/timestamps: 0 real differences in the matching runs.
Tests on 32c43aaa: one-core-guard PASS (inline 2331 = frozen) · one-core-bind / khac / text / text-rule PASS · npc-purpose-scan PASS (419) · f-law2-cure PASS · f-law2-fam2 PASS · f-law1-gaps-a PASS · f-law1-gaps-b PASS · f-odds-typed PASS · f-odds-ladder PASS (2 devices) · backlash-parity PASS · two-way-oldsave PASS from r3 and from LIVE a2299a71 (20 weeks, 0 errors).
quickcheck ×1 (CTM_LIVE_REF=origin/main a2299a71): CORE GATES PASS (18 hooks; coop-one-world seed 3 no diff this time) · QUICKCHECK PASS (open 2647 ms, old save ok, median of 3 new/live: render 236/330, tab 499/514, buổi 1615/2564, tasks>200 49/54).
VERDICT: RV PASS 32c43aaa.
