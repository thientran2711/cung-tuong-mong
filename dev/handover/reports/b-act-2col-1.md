B-ACT-2COL-1 = session_01N1tNP6D29szfdh44CYGWhb; depth 8; START_CTX ~3 % (own estimate, used_tokens reads 0, 1M window) → roll 43 %, ceiling 60 %

# B-ACT-2COL-1 — review/kit-act-2col (MAIN 220 order 22:05Z jobs 3 + 4; OD 01/12 ~22:00Z rulings 2 + 4)

PRIORITY #1 CHECK: OD 01/12 ~22:00Z L2973-2974 (read in full) + OD 27/11 ~07:20Z L2810 (ONE SET = ONE SIZE) + OD 27/11 ~06:42Z L2799 (tabs keep act-card grid) | main: one-column act-list rules jk4 §43 `.kpanec .rbtn{flex column}` L1360, jk4 §6.3 `.pc>.pcr .pcb` 1 col L1344, KK56 `.pcb/.cards` 1 col L1327; dialog options already law 10 via jopic `kitOptTier` (2 col S → 1 col M/L, KIT §6.2h) — reused (kitOptNarrow / kitOptCut); board leak = jkpcard `scan()` wires the single `.pc` of a #panel pane | review/*: none covers 2 columns or the board leak (ls-remote 22:40Z, foreman); sibling B-ACT-ART-1 review/kit-act-art-all = art slot, not layout | claims: FOREMAN_B_STATUS 22:45Z seats.
KIT CHECK: reuses kitOptNarrow + kitOptCut (jopic §6.2h), ONE SET = ONE SIZE grid (KIT §6.2n), kitPick (jkpick §98), kitPcard (jkpcard §98.20).

## Status
- 01/12 ~23:05Z: both causes found, kit fix A + B built.
- 01/12 ~23:12Z: branch pushed review/kit-act-2col a5d60d0c (A ad0dc1d9 + B a5d60d0c), on LIVE 4cece446.
- 01/12 ~23:16Z: ★ KEEPER OK (B-KIT-ROWS-15) with 4 conditions → (1) scans below, (2) resize guard C4, (3) refused-board count W, (4) land order with B-ACT-ART-1 (second restacks + re-runs the other scan).
- 01/12 ~23:45Z: 4bf01596 scans updated for the keeper conditions; all AFTER = 0.

## JOB A — TWO COLUMNS (kit module dev/build/jkactcol.js, KIT §6.2n-2)
Cause: one-column act-list rules on LIVE — jk4 §43 `.kpanec .rbtn{display:flex;flex-direction:column}` (Tư trang › Việc), jk4 §6.3 `.pc>.pcr .pcb/.rbtn` 1 col, KK56 `.pcb/.cards` 1 col. Fix: ONE picker kitActCols for every act-card list outside dialog options; 2 columns when every card reads well in a half cell (one-line title, kitOptNarrow / kitOptCut reused from jopic §6.2h, half cell ≥ 250 px), else the old 1-column stack (data-kac="1" leaves LIVE CSS). One list = one size kept (grid-auto-rows:1fr). Dialog options keep kitOptTier. A list of ONE card stays full width (Tư trang › Việc has several .rbtn groups; «Soát đồ» stands alone).
Scan dev/test/act-cols-scan.js (FAIL C1 short list in 1 col · C2 long list squeezed · C3 one set one size · C4 resize flip-flop · W console):
| run | Fold | iPad |
|---|---|---|
| LIVE 4cece446 (before) | 5 lists · FAIL 1 (C1 Tư trang › Việc) | 7 lists · FAIL 1 (C1 Tư trang › Việc) |
| branch a5d60d0c (after) | 4 lists · FAIL 0 | 8 lists · FAIL 0 |
| branch 4bf01596 (after, + resize / warn) | 7 lists · FAIL 0 · resize start 2 end 2 (1 re-pick per resize) · warn 0 | 7 lists · FAIL 0 · same |
Before (Fold):
| scene | where | list | n | cols | list w | title max / half-cell room | short | kac | equal | fail |
|---|---|---|---|---|---|---|---|---|---|---|
| Giao tình › Phe phái | panel | rbtn | 4 | 2 | 729 | 184 / 333 | short |  | = | ok |
| Tư trang › Việc | kpanec | rbtn | 2 | 1 | 729 | 90 / 238 | short |  | = | C1 |
| Mệnh truyện › Việc nhờ | pc | pcb.kpc-src | 2 | 1 | 1 | 225 / -211 | long |  | = | ok |
| Sân khấu › thẻ người 1 | pop | pcb.kpc-src | 5 | 1 | 1 | 172 / -126 | long |  | = | ok |
| Sân khấu › thẻ người 2 | pop | pcb.kpc-src | 2 | 1 | 1 | 71 / -232 | long |  | = | ok |

After (Fold):
| scene | where | list | n | cols | list w | title max / half-cell room | short | kac | equal | fail |
|---|---|---|---|---|---|---|---|---|---|---|
| Giao tình › Phe phái | panel | rbtn | 4 | 2 | 729 | 217 / 333 | short | 1 | = | ok |
| Tư trang › Việc | kpanec | rbtn | 2 | 2 | 729 | 90 / 238 | short | 2 | = | ok |
| Sân khấu › thẻ người 1 | pop | pcb.kpc-src | 6 | 1 | 1 | 172 / -239 | long |  | = | ok |
| Sân khấu › thẻ người 2 | pop | pcb.kpc-src | 2 | 1 | 1 | 71 / -232 | long |  | = | ok |

Before (iPad):
| scene | where | list | n | cols | list w | title max / half-cell room | short | kac | equal | fail |
|---|---|---|---|---|---|---|---|---|---|---|
| Hành sự | panel | cards | 17 | 1 | 564 | 281 / -44 | long |  | = | ok |
| Giao tình › Phe phái | panel | rbtn | 4 | 2 | 564 | 197 / 251 | short |  | = | ok |
| Tư trang › Việc | kpanec | rbtn | 2 | 1 | 564 | 90 / 144 | short |  | = | C1 |
| Sân khấu › thẻ người 1 | pop | pcb.kpc-src | 5 | 1 | 1 | 172 / -138 | long |  | = | ok |
| Sân khấu › thẻ người 1 | panel | cards | 17 | 1 | 564 | 281 / -44 | long |  | = | ok |
| Sân khấu › thẻ người 2 | pop | pcb.kpc-src | 2 | 1 | 1 | 71 / -244 | long |  | = | ok |
| Sân khấu › thẻ người 2 | panel | cards | 17 | 1 | 564 | 281 / -44 | long |  | = | ok |

After (iPad):
| scene | where | list | n | cols | list w | title max / half-cell room | short | kac | equal | fail |
|---|---|---|---|---|---|---|---|---|---|---|
| Hành sự | panel | cards | 17 | 1 | 564 | 281 / -43 | long | 1 | = | ok |
| Giao tình › Phe phái | panel | rbtn | 4 | 2 | 564 | 210 / 250 | short | 2 | = | ok |
| Tư trang › Việc | kpanec | rbtn | 2 | 2 | 564 | 90 / 144 | short | 2 | = | ok |
| Mệnh truyện › Việc nhờ | pc | pcb | 2 | 1 | 327 | 298 / -64 | long | 1 | = | ok |
| Sân khấu › thẻ người 1 | pop | pcb.kpc-src | 6 | 1 | 1 | 172 / -227 | long |  | = | ok |
| Sân khấu › thẻ người 1 | panel | cards | 17 | 1 | 564 | 281 / -43 | long | 1 | = | ok |
| Sân khấu › thẻ người 2 | pop | pcb.kpc-src | 2 | 1 | 1 | 71 / -244 | long | 1 | = | ok |
| Sân khấu › thẻ người 2 | panel | cards | 17 | 1 | 564 | 281 / -43 | long | 1 | = | ok |

Note: Fold Giao tình › Phe phái = 2 cols already on LIVE (j63 .rbtn auto-fill 260 px); the picker reads kac 1 there (a card fails the half-cell test) and leaves LIVE CSS — unchanged look. «pcb.kpc-src» rows = the stage pop-up card's hidden rows behind its board (not on screen). Mệnh truyện › Việc nhờ iPad list (327 px) = long → 1 col (half cell < 250).

## JOB B — STAGE BOARD LEAK (tour p.84 = also p.43 Việc nhờ tab view)
Root: jkpcard scan() — «a pane with exactly one .pc → wire(pcs[0])» hung the kitPick board in #panel (host div.kpc-host < .pcg.on < .pcr < .pc.kpwide < .pgwrap < #panel). Fix: jkpcard never wires #panel cards (unwirePanel gives an old wired card its rows back); kitPick.open refuses a #panel host (closed stub + console warn). Callers of kitPick.open checked: jfocus (kitFocus layer), jkpcard (#popw stage card + #stage entry), jkstage (#modal .kstage), jnhv (#nhv on the stage), jkring (ring layer) — none in #panel; tour/scan runs warn count 0.
Scan dev/test/stage-board-leak-scan.js (L1 board in a frame · L2 stage pop-up lost its board · W refused):
| run | Fold | iPad |
|---|---|---|
| LIVE 4cece446 run 1 | 51 views · L1 1 (Mệnh truyện › Việc nhờ, .kpc-host in #panel) · L2 0* | 51 views · L1 1 (same) |
| LIVE run 2 | 28 views (walk flake) · 0 | 51 views · L1 1 |
| branch a5d60d0c | 51 views · FAIL 0 | 51 views · FAIL 0 |
| branch 4bf01596 | 51 views · FAIL 0 · W 0 | 51 views · FAIL 0 · W 0 |
(*run 1 L2 = 2/2 was a script bug: host path cut at 5 levels; fixed → L2 0 on LIVE and branch: the stage pop-up keeps its board.)

## kit-std-scan (REPORT_ONLY, Fold + iPad): LIVE PASS (all X 0) = branch PASS (all X 0).
## Shots (outside git): /home/user/wt/act2col-shots (tour-live / tour-after cap.js tabs+detail; cmp-p30-fold/ipad, cmp-p43-fold) — CDN review folder below.

## Update 02/12 ~01:40Z — branch now review/kit-act-2col 64dccffb (on LIVE 7b45d484)
Commits on LIVE 7b45d484: A e6081bd5 kitActCols · B e35a3c20 stage board leak · 8023927c scans (keeper conditions C4/W) · 027cb49a ui-tour-states helpers = review/ui-tour-hands 74f365d1 (no land conflict) · 348dfd81 QC G1 fix (kit sample types no cost, law 4) · rebuilt · C defae2df K-EF-UNIT label rule · C2 64dccffb K-EF-UNIT tail.
- QC B-QC-2 FAIL 1 on 1a215bc1 = G1 one-core (kit sample typed «Tốn 2 khắc») → fixed 348dfd81; one-core-khac + one-core-guard PASS.
- JOB C (Foreman B ROOT 5 00:48Z, LIVE fault): Mệnh truyện › Việc nhờ › Nợ ân «Nhờ <người> trả ân» card text ran out of the card on iPad. ROOT j63 kaUnit0 tagged «nợ ân của <tên> -1» a nowrap stat unit; the name link grew it past the card. FIX kaUnitLab (unit label ≤ 3 words) + kaTailNb (trailing number glued, no-break space). ★ KEEPER OK B-KIT-ROWS-17 (defae2df + 64dccffb).
  act-cols-scan C5 (every act card, text inside) + long nowrap units: LIVE 7b45d484 Fold C5 0 / iPad C5 1, long units 1 / 8 → branch 0/0, 0/3. kit-ef-unit.js: same FAIL set on LIVE and branch (pre-existing «Tâm cơ +», flaky «Sủng +2», pop-maid hidden rects).
- Scans on 0bf2044f: act-cols PASS Fold 7 / iPad 9 lists; stage-board-leak PASS 51 views each, W 0.
- UI tour (review/ui-tour-hands sections own-inv-viec + own-q72, Fold + iPad, LIVE 918e1419 vs branch): CDN img/_review/kit-act-2col/tour-act2col-before-after.pdf (16 pp). Nợ ân: cmp-noan-ipad.jpg, cmp-noanline.png.
- Next: QC B-QC-2 full x5 on 64dccffb (~02:45Z) → RV READY → B-RV-11 session_01N1tNP5p9Evyvqrm1WWy26Q.

- 02/12 ~03:10Z: restacked on LIVE b11f392e → 7248ee63 (test-helper conflict only, took LIVE). QC B-QC-2 PASS. Scans on 7248ee63: act-cols Fold 7 / iPad 12 FAIL 0; board-leak Fold 51 / iPad 52 FAIL 0. ★ RV READY → B-RV-11.
