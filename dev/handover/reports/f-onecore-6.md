# F-ONECORE-6 — RANKS + BANDS + ORIGINS into BAL.tbl (law 4, finishes batch 2)

Worker session_01UV1SzjD6TgzMZv5VruEhTB for FOREMAN F (session_01UV1SziCWx4fJkmaWkrL3wG). depth 2. START_CTX ~4 %, now ~12 % (1M window).
Branch **review/f-onecore-6-r3 @ 558c30e2** (= F-RV21 rv21 f9d6ace8: slotOrigR fix 33582908 — an unknown origin key repairs to 0 as LIVE, only TDZ leaves it open — + my test-only 558c30e2: the no-origin NaN case, errors compared with BASE). Earlier: review/f-onecore-6-r2 @ 8f8961ce on review/f-onecore-5-r2 e0d71e09 (F-RV20 PASS, FF of LIVE edf4bf77). (review/f-onecore-6 2647c4a7 = my first push on a self-made restack, superseded: force-push was refused, so the restack went to -r2.)
PRIORITY #1 CHECK: OD law 4 (OD:L1267) | main LIVE edf4bf77 (BAL.tbl + G6/G6b) | review/f-onecore-5-r2 e0d71e09 (F-RV20 PASS; r3 pending for coop court.tq) | claims F-ONECORE-6 = me; F-RV20 reviews f-onecore-5.

## Base
Commits: c145f626 (RANKS + BANDS) · ef6e6d22 (ORIGINS, F scope +1) · 8f8961ce (index.html + sw.js rebuilt). Source of e0d71e09 = my own first restack of r2 on edf4bf77 (dev/ identical), so the rebase was clean. f-onecore-5-r3 (co-op S.court.tq fix): I rebase onto it when posted (only jbal.js context can touch).

## Load-time reads (moved first)
Assemble-order option rejected: jbal.js wraps j34 contestOpen (and more) while it loads; moving it before j6/j24 would change wrap order and let try-wrapped early BAL reads start working — a bigger, unprovable change.
- **RANKS**: the only read while the script loads is the boot title draw (j6 IIFE `SLOT=s;showTitle()`, index 26, before jbal 58) — slot line `RANKS[s.rank].n`. That first draw IS what the player sees (j84 rewrites «Ô n» → «Sổ …» in it; a first try that printed "" there was caught by my old-save test: «Quý nhân» missing). Now `slotRkN(r)`: RANKS read; on ReferenceError only (TDZ) it leaves `<i data-rkn=r>` and queues a microtask that writes RANKS[r].n in its place and normalizes (runs when the script has finished, before the first paint). Any other error still throws. Title list text AND innerHTML equal to base on Fold + iPad.
- **BANDS**: the only load-time read before jbal is j30 (index 46): `BANDS[2][2].push("lygian","xinhh");BANDS[3][2].push("slowpoison")`. No module touches BANDS between j30 and jbal (checked: j35/j15 comments, j28/j40 in functions), so these two pushes now run in jbal.js right after the table — same final order (A/B table compare below is AFTER all load-time pushes). RVGRP pushes stay in j30.
- All other RANKS / BANDS reads in modules before jbal are inside functions called at play time (grep table in the commit's reasoning; runtime proof below).

- **ORIGINS** (F scope +1, F-RV20 case): the only load-time read is the boot title's save repair (j6 loadSlot: rank NaN → origin rank via originByKey). Now `slotOrigR(d)`: on ReferenceError (TDZ) only, the rank stays open (else the same short-circuit repair); `slotRkN(r,n)` marks sổ n and `slotRkFill` writes RANKS[loadSlot(n).S.rank].n after the script has run (loadSlot repairs then). Negative control (ORIGINS moved, repair not fixed): sổ 2/3 read «Chưa ghi · Bắt đầu kiếp mới» → my test 9/13 FAIL; with the fix 13/13.

## Moved
RANKS (j1), ORIGINS (j1) and BANDS (j24) → `Object.assign(BAL.tbl,{NAME:<literal>});const NAME=BAL.tbl.NAME;` in jbal.js (BBAC pattern). Literals byte-equal to e0d71e09 (script check). G6b keep-list −3 (shrink-only); frozen inline 2329 → 2328.

## Proof
- Seeded A/B (dev/measure/f-onecore-3-same.js, 6 lives × ≤36 months, crypto + clocks frozen; OC3_NAMES=RANKS,BANDS,ORIGINS,TRAITS,PERS): e0d71e09 source build vs final build: **F-ONECORE-3 SAME PASS — 6 tables, 191 month hashes and boards identical**, BAL keys added: none, page errors 0/0 (BANDS compared after every load-time push).
- New dev/test/f-onecore-6-oldsave.js (saves made in LIVE edf4bf77: sổ 1 normal, sổ 2 AND sổ 3 rank = NaN — the F-RV20 3-slot title case; BASE = e0d71e09 site build; NEW = the built site index.html): on Fold 755x1000 + iPad 1180x820 the new build shows 3 sổ, the title slot list (text + HTML) = base, each sổ resumes via «Tiếp tục kiếp này», 3 buổi pass, BANDS/RANKS/ORIGINS === BAL.tbl entries (BANDS with the j30 pushes); **13/13, 0 page errors**.
- one-core-guard PASS (inline 2328 frozen) · one-core-bind / khac / text / text-rule PASS · npc-purpose-scan PASS (419) · f-odds-typed PASS · f-odds-ladder PASS · f-law1-gaps-a / gaps-b PASS · f-law2-cure / fam2 / gift PASS.
- quickcheck (CTM_LIVE_REF=edf4bf77, --runs 3) on 8f8961ce: **CORE GATES PASS** (18 hooks, coop seeds 7 + 3 PASS in the gate), open 3537 ms, **old save ok**. Perf FAIL on ceilings only, LIVE over the same ceilings in the same run (loaded box: gates took 1910 s): interleaved medians new/live render 265/270 · tab 645/699 · buổi 2682/3757 · tasks>200 83/77 · worst task 5797/5344. Data-only move; reviewer please re-run on a quiet box.
- coop-one-world SEED=3 ×7 (F order): 6 PASS, 1 FAIL «merge differs from the host» on **S.court.tq** only — the same base drift F-RV20 is fixing in r3 (e0d71e09: 2/7). Nothing here touches court; A/B above is identical. Re-run ×7 after the rebase on r3.

## Sign-off
None: no j68/j70/j72/jkc/jkc2 lines touched.

## Open
G6b content family: done (RANKS, BANDS, ORIGINS moved here). Only the 0/1-flag tables, WHYK and art / layout / kit tables remain listed.
