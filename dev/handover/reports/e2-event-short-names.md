# e2-event-short-names (worker E2-EVENT-SHORT-NAMES, sonnet)
PRIORITY #1 CHECK: OD 01/12 ~22:00Z + 24/11 ~15:15Z (b) + 30/11 ~13:05Z | main jkhand.js:28 kitHandShort (derived, no field) | review/opt-card-short 96188526, review/kit-hand-flip d9052ccc (kit side only, no data) | claims none.
## Field: `sn` posted to FOREMAN B (FOREMAN_B_STATUS 02/12 ~00:15Z); kitHandShort reads o.sn first, fallback = today's rule.
## BEFORE (dev/test/short-names-scan.js on LIVE 918e1419)
options 9145 literals (8403 distinct) · need a short name (full line > 4 words) 6108 · authored 0 · MISSING 6108.
Biggest: jrd_ch 502, jrd_dtq 498, j67 470, jrd_nc 435, jrd_thd 429, jrd_cnv 401, jrd_td 396, jrd_muoi 387, jrd_cn 358, jrd_pt2 295, jrd_bd 290, jrd_pt 277, jrd_bd2 270, jrd_tt 262, then 14 files < 80.
## SIZE PROBLEM
6108 distinct lines need an authored 2–4-word cổ trang name. Too big for one worker context. PLAN: data table dev/build/jsn.js `SN={"<full line>":"<short>"}` stamped onto o.sn when the card opens (no 9000 inline edits; same act = same short name by construction), authored in batches per source file by parallel sub-workers; scan → 0.
