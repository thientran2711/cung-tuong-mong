# F-QC2 report (11/30/2026)
PRIORITY #1 CHECK: main 541d6edc (coregates.sh/quickcheck untouched since b8f2bd02), review/f-gate-log fd09cfc1, F-QC.md handover read.
## JOB 1 review/f-gate-log fd09cfc1 — result: PASS cf1f2c3d (with 1 reviewer fix) ★ LAND READY review/f-gate-log-rv cf1f2c3d (FF of 541d6edc)
- bash -n OK; diff of fd09cfc1 = logging + `timeout -k 10` only; gate logic unchanged (FAILS entries, tail -6, rc handling identical).
- coregates on built full worktree (main b8f2bd02 + branch): PASS, 18 hooks, 1850 s, start/done line per hook appears live (gates.log tee grows).
- coregates with LIVE script, same build: one hook (90-button-crawl) FAIL «vacuous home: 0 home taps» — flake of the crawl itself (same hook code, passed in both branch runs); not caused by the diff.
- FINDING (FAIL on the author's claim): `timeout -k 10` does NOT stop orphans — GNU timeout 9.4 KILLs only the direct child; a TERM-ignoring grandchild node survived (tested: 2 nodes ppid 1 after rc=124, with and without -k). Ordinary node dies on TERM either way.
- REVIEWER FIX (a0643d14): hook runs under `setsid` + watchdog (TERM after QC_HOOK_TIMEOUT or 600 s, KILL +10 s, group KILL on return). Tested with a TERM-ignoring hook and 3 s limit: rc=143, 0 orphans; healthy hook rc=0. Full coregates on final: PASS, 18 hooks, 1899 s, 0 orphan nodes.
- Branch review/f-gate-log-rv = 541d6edc + fd09cfc1 + a0643d14, only dev/tools/coregates.sh (+10/-1). Not pushed to main, no PR.
## Standing: ready for browser legs from FOREMAN F (one job at a time). START_CTX ~5 %.

## f-pfig-test review (12/01/2026) — review/f-pfig-test 8079ace1 (test-only; fig-never-grey.js, +14/-4 vs e3831aa9)
PRIORITY #1 CHECK: git diff e3831aa9..8079ace1 = dev/test/fig-never-grey.js only (no game code); rv4 52cec8a9 contains e3831aa9.
VERDICT: PASS. Built f-pfig-rv4 52cec8a9, test file from 8079ace1 placed in the worktree (not committed), BUOI=100 default.
- 3 runs × (Fold 755x1000 + iPad 1180x820): 3/3 «FIG-NEVER-GREY PASS»; every roll had ≥1 known person with figure art at outage start (re-rolls 0 in all 6 device-runs); line back 1.1–2.1 s; 100 buổi / 100 person-buổi seen, 0 grey (Fold only, as before); 404 absent-file check bounded (2–7 asks ≤ 8); no page errors.
- MUTATION A (local, not committed): first known person's figure file aborted forever after the outage → «FAIL 755x1000 line back: every known person shows HER figure within 30 s … ok:false», «FIG-NEVER-GREY FAIL 1», exit 1. The test still catches a real grey known person.
- MUTATION B (local): no person counts as known → empty stage → 8 re-rolls → «SKIP … nothing to check (not a PASS, not a FAIL)», «FIG-NEVER-GREY SKIP (vacuous on every device …)», exit 0. SKIP path works as written.
- NOT exercised: change (2) figWho(P) for unmet stranger maids (no run produced a stranger-maid false positive to compare with the old test); read from the diff only: it widens «unknown» for kind=npc without ref.
- NOTE for F: a vacuous SKIP exits 0 (gate green without checking anything); only the console line says SKIP. Fine per the order («never PASS/FAIL»), but a go-live reader must see the SKIP line, not just the exit code.
