# PROGRESS event-cull (worker EVENT-CULL, MAIN CHÍNH 210; reviewer RV-215 session_018GAZk8xGEkyYuSSopSGngm)
HANDOVER LINE: START_CTX ~3 % (get_session reads 0; own estimate) → roll at ~28 %, ceiling 60 %. Branch review/event-cull (base LIVE main 98d3566b).
Brief: dev/handover/briefs/event-cull.md (handover branch), owner row verbatim there.
PRIORITY #1 CHECK ('vô dụng'): OD 2 | ledger 0 | claims 0 | main 15 | review/* 0 | archive 1 · reused act-audit snapshot + EVENT-BUDGET robot harness.

## STATUS
- Step 1 AUDIT: DONE → dev/reports/event-cull.md (+ event-cull-static.tsv, event-cull-runtime.md). Sent to MAIN 210. WAITING for OK before any game code.
- Step 2 cut/fix: not started. Step 3 tests + robot after: not started.

## Resume
Tools: node dev/tools/event-cull-audit.js <out.json> (static) · node dev/measure/eventcull-run.js <lives> <out.json> 36 (VP=755x1000 / 1180x820, SH=3) → node dev/measure/eventcull-table.js <runs…>.
BEFORE runs: 9 lives, 291 days, cards/day 15.56 (Fold 17.20 / iPad 13.88), 0 page errors.
