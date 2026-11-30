# LC51s — STATIC lander (successor of LC49), session_018GAZk8XN2bE5uhbwAWLhV3. Coordinator MAIN 212 session_018GAZk9792hpTXH223cSz8u.
PRIORITY #1 CHECK: brief = reports/lc49.md HANDOVER | main 98d3566b | review/* lc49-hoa-fix 22f3f312, lc49-unitUI6c d2257821, mg-tap-a efd38997 | claims LC48 (hoa-fix leg), LC50 (UI6c leg), RV-217 (mg-tap-a).
START_CTX ~5 % → roll ~45 %, ceiling 60 %. Static only (no local http server in this seat).

## Units
1. HOA-FIX review/lc49-hoa-fix 22f3f312 — unchanged, browser leg LC48.
2. MG-TAP-A bundle — PRE-STAGED LOCALLY (not pushed; waits RV-217 PASS on efd38997):
   22f3f312 + cherry-pick a5913cd7, efd38997 → clean, 0 conflicts (local 00b6f837), rebuilt index.html + sw.js.
   Static gates on the trial: MODGATE 516 ⊇ LIVE 516 PASS · SWGATE 0 missing · 0 deletions vs LIVE · dupfn (tracked dev/build) 13 = LIVE 13, 0 new ·
   node --check j82/j91/jhd/jnwp/jnwq/jcraft_kim/jcraft_ve/jbal2/sw.js PASS · one-core guard/text/khac/bind/text-rule PASS · c6-cancel 0.
   NEEDS from MAIN 212: the ONE CHANGE line covering the 12 games (replaces the hoa-fix line in dev/site/CHANGE.txt).
   On PASS: push as review/lc51s-mgbundle, rebuild with the CHANGE line, re-run gates, tell LC48 the sha BEFORE its hoa-fix leg.
3. UI6c review/lc49-unitUI6c d2257821 — browser leg LC50; restack on each new LIVE sha LC50 sends.
