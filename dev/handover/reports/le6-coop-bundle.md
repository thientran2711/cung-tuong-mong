# LE-6 — co-op bundle (FOREMAN E2 c7/c8 GO 06/12 09:43Z, choice (c) 09:47Z) — 06/12 ~11:45Z
PRIORITY #1 CHECK: FOREMAN_E_STATUS 06/12 09:50Z (RV-E2-94 PASS T16 ★ LAND READY; bundle list) | main LIVE e0932001 | review/e2-coop-w8 01f42970, -n14h 9bd20114 (contains W8), -t18b-rv-e2 b09e58ac, -t16 87198ff0, -t15 22b1c727 | claims LE-6.
## Status: NOT READY — merge interaction found (T18b guard bypassed with N14h). Branch review/le6-coop-bundle d04be6d7 (pushed, NOT for landing).
d04be6d7 = LIVE e0932001 + N14h 9bd20114 (W8 inside) + T18b b09e58ac + T16 87198ff0; dev/test/lib/coop-clear-live.tmp.js dropped (RV-E2-94 N1); built-only conflicts → rebuilt once with CDN, rc 0. T15 22b1c727 HELD (real source conflict jcoopworld begin()/snapSave() vs W8; FOREMAN choice (c)).
Static: FF of LIVE; only deletion = the tmp file; non-dev = index.html, sw.js, coop/worker/* (package.json, src/index.js, merge.js, ranges.gen.js THINMAX 13, tests), .github/workflows/coop-worker.yml (all from N14h/W8); multi-unit files auto-merged clean (jcoopworld.js N14h×T18b, KIT_REQUESTS.md + test/lib/coop-clear.js N14h×T16).
## Gates (local Workers: branch coop/worker on :8788, LIVE coop/worker on :8789)
| gate | bundle d04be6d7 | single-unit / LIVE twin | verdict |
|---|---|---|---|
| Worker npm test (in-place) | 7/7 OK (merge, vault, seat, stale, thin, range, presence) | — | OK |
| G1 one-core ×5 | all rc 0 | — | OK |
| coop-e2e | 143 ok / 0 FAIL ×2 | LIVE 143 / 0 | OK |
| coop-t16-br2 · br4 | ALL PASS 12 · ALL PASS 4 | — | OK |
| coop-week-wait | 34/34 ×2 | — | OK |
| coop-n14h-qpaint | FAIL 1 (guest wantB 12 s) then ALL PASS 22, 21 | N14h alone ALL PASS 19 | flake, OK |
| **coop-t18b-relife** | **15/17 ×3** — FAIL «guest: start() (end-card onClose / newLife path) while she lives her accepted life → her life untouched» + control «new life built once (life n → n)» | T18b alone (LIVE+T18b) **17/17**; bisect: N14h+T18b **15/17 (same 2)**, T16+T18b **17/17** | **REAL merge interaction N14h(W8) × T18b** |
| **coop-emo-seat** | 24/34, 24/34, 23/34 («guest dropped the taken entry… landed once at week 1»; «after week 3 host rejoined … NO BEAT») | T16 alone 28/28; **N14h alone 23/25** («her own act on an NPC recorded once in her queue», «merged week 1 … feeling on that NPC once») | red comes with N14h (not the merge) — RV-E2-93 did not list emo-seat |
| old-save (LIVE e0932001 saves) | f-save-shape 15/15 · f-origin-null 15/15 · oldsave-r1 16/16 | — | OK |
| dupfn | LIVE 219 → 222 (+cap, +whereOut, +whereIn) | all three inside their file's IIFE (jcoopthinf6b / jcoopthine / jcoopthing) | no global clash, OK |
## Likely cause of the T18b red (for the authors, not fixed by the lander)
dev/build/jcoopthinb.js (thin guest part A, assembled AFTER jcoopworld.js) wraps `start`: `start=function(){if(!guestThin())return start0…; if(on()){…return rollAsk(d.seed,d.re|0)} …}` — on the guest with thin ON it never reaches start0 (= T18b's guarded start with `livingLife()&&relifeSkip("start")`). On LIVE + T18b the thin path is apparently not on in the test; with N14h/W8 (thin level 13, THINMAX 13) it is → the guard is skipped (law 11 family: every attach/start caller must carry the livingLife guard, incl. the thin wrapper). Fix belongs to T18b author (E2-COOP-3) or N14h author (E2-COOP-2), then RV.
## Next
FOREMAN E2 decides: fix round (T18b guard into jcoopthinb start wrapper; emo-seat red on N14h line) → RV → I rebundle; or land a smaller bundle (e.g. T16 + T18b, both clean together on LIVE: relife 17/17) while N14h/W8 is fixed. r12 paused; stack-a held; T15 held.
