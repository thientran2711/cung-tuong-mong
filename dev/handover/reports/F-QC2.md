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
