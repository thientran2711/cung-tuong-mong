# F-ORIGIN-NULL — old saves that lost their origin or a person no longer crash the resume (whole family)

Worker session_01UV1SzjD6TgzMZv5VruEhTB (F-ONECORE-6 seat) for FOREMAN F (c2 session_01UV1SzhsXD1f8s6A9fowJeP). depth 2.
Branch **review/f-origin-null @ 9b68e039** (source 934b15ac + site rebuild 9b68e039** on LIVE 6d5babcd. Save/slot fix → lands ALONE.
PRIORITY #1 CHECK: OD / ledger: none for origin-null / FLIGHT B repair beyond j6 loadSlot rank (FLIGHT B 29/11) | main: j6 deser `S.origin=originByKey(d.ok)` (no fallback), j8 normAll `d(k,x)` field defaults (reused), j1 origStartRow fallback `T.tt` (reused) | review/*: names with origin/save/slot/flight checked (f-origin*, b-oldsave-load, flight-*): none repairs a null origin | claims: CLAIMS.md F-ORIGIN-NULL = me.

## The fault (found in F-ONECORE-6)
A save whose origin key resolves to nothing (missing / unknown) loads with S.origin = null; «Tiếp tục kiếp này» then throws «Cannot read properties of null (reading 'k')» (j52 nlCardHTML, LIVE edf4bf77 and 6d5babcd).

## Whole family — scan (dev/test/f-origin-null-scan.js)
Every top-level key of a real save's S, plus d.ok: deleted, and = null; each variant is loaded through the real title button and played 3 buổi; any page error / console.error / throw = fail (missing pictures ignored; 3 controls clean).
| build | variants | real failures |
|---|---|---|
| LIVE 6d5babcd | 498 | 16 over 8 fields: ok (+ unknown ok), maid, name, kids, turn, emp, st, court |
| this branch | 484 | **0** |
(variant count follows the keys of the life the run makes.)

## Fix
- j6 deser: `S.origin=originByKey(d.ok)||originByKey("tt")` — the fallback the start numbers already use (j1 origStartRow → T.tt). The next save writes ok "tt" (a real origin).
- j8 `saveFill()`, called by deser right after S is set (deser itself reads maid / kids via homePeople / allKids, so normAll at its end is too late): start()'s own defaults — name "", kids [], turn 0, st {step:0,done:0,tag:""}; the people only when missing, through the same functions a new life uses: court = `courtNew()` (j10 staffInit's literal, now one function), close maid = `maidStart()` (start's `newMaid(nmNew("maid"),50+R(31))`, now one function, same draw), Emperor = `mkEmp()`. A whole save draws nothing new; no number changed.

## Proof
- dev/test/f-origin-null-oldsave.js (saves made by LIVE 6d5babcd: sổ 1 whole · sổ 2 unknown ok · sổ 3 ok + court + kids + maid + emp missing), Fold 755x1000 + iPad 1180x820: 3 sổ on the title; sổ 1 title row = LIVE and its loaded state = LIVE (clock stamps and the Emperor's month picture masked: LIVE draws them per load too); every sổ resumes, 3 buổi, 0 page errors, saves a real origin → **15/15**. Negative control (LIVE as the new build): 9/15.
- Seeded A/B (f-onecore-3-same, 6 lives × ≤36 months, LIVE source build vs this): **SAME PASS, 191 month hashes**, BAL unchanged.
- one-core-guard PASS (no new inline number) · one-core-bind PASS · f-origin 13/13 · f-origin-fb 6/6 · newlife-leak FAIL 10 = LIVE FAIL 10 (pre-existing, same) · origin-bd-oldsave 9/14 = LIVE 9/14 (pre-existing, same).
- quickcheck (CTM_LIVE_REF=6d5babcd, --runs 3): old save ok; CORE GATES FAIL only on G4 coop-one-world seed 3 «merge differs from the host» = **S.court.tq**, the pre-existing LIVE drift (F-RV20). Interleaved SEED=3 runs: this branch 1/7 (court.tq), LIVE 6d5babcd 4/10 (court.tq) — no new path, not a higher rate. Perf ceilings FAIL with LIVE over the same ceilings in the same run (loaded box, gates 1886 s): medians new/live render 377/373 · tab 681/711 · buổi 2565/2646 · tasks>200 79/73.

## Sign-off
None (j2 / j3 / j6 / j8 / j10 only; no D / E2 files).
