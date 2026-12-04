# BRIEF F-ONECORE-7 — one core batch 7: the MAIN-AUDIT-1 outside-guard debt (law 4)
FOREMAN F ROOT 11 child 3 session_01UV1SzkUzTUZPhxowCrm2fF, 04/12 08:30Z. Order: MAIN 225 04/12 ~07:55Z «Then (b) onecore batch 7 as the next F bundle (numbers unchanged, seeded A/B 0 diff, owner sign-offs per lane)». It lands AFTER F-SAVE-SHAPE (save fix goes alone first); build it now in parallel (NO QUEUEING), restack later.
PRIORITY #1 CHECK: OD:L1267 law 4 | main LIVE ee092cd1: BAL.tbl pattern (jbal.js, F-ONECORE-3..6), G6/G6b one-core guard | review/* f-onecore-3..6 (all landed by c1d9d1bd) | claims none (new) | source list: dev/handover/reports/main-audit-1.md §(3) items 1–3.

## Read first
START_CORE (★ 18 LAWS block first) + START_WORKER in full (handover branch claude/cung-tuong-mong-handover-hj0h8w, dev/rules/). Then reports f-onecore-5.md and f-onecore-6.md (the move pattern, TDZ lessons, A/B tool).

## Do
1. First check which of the main-audit-1 §(3) items are still outside BAL on LIVE ee092cd1 (some may have moved in batches 3–6): typed khắc j2.js:257 + jrcp.js:270 → BAL key (BAL.artLes.k exists); private tables H54 (j54), TD (j55), E68CFG/E68S (j68), OHARD69 (j69), J70CFG/SCAR70 (j70), J71 + MF cds (j71), Q72CFG (j72), R97CFG (j97), PD_V (j52), KCGTU (jkc), KC2CD (jkc2), LO (jlost), j83 craft need, CRAFT (jcraft); bare Math.random game rolls jlant.js:45 + jsgame.js:76 → roll/BAL.odds (cosmetic ones stay).
2. Move each whole table into BAL.tbl exactly as batches 3–6 (Object.assign(BAL.tbl,{NAME:literal}); const NAME=BAL.tbl.NAME; literal byte-equal; G6b keep-list shrink-only; guard extended to see them). Watch load-time reads (TDZ) as in batch 6.
3. NUMBERS UNCHANGED: seeded A/B (dev/measure/f-onecore-3-same.js with OC3_NAMES = moved tables) SAME; one-core-guard/bind/khac PASS; quickcheck core gates + old save ok.
4. Sign-off lines needed (post in your report, FOREMAN F asks): D for j68/j70/j72, E2 for jkc/jkc2.
5. Branch review/f-onecore-7 from origin/main ee092cd1; dev/site/build_site.sh; push; report dev/handover/reports/f-onecore-7.md (append-only handover commits; `git show --stat HEAD` before push). Tell FOREMAN F (send_message session_01UV1SzkUzTUZPhxowCrm2fF) «RV READY review/f-onecore-7 <sha>».
Never push main. No PR. Rules/numbers ⇒ BIG review.
