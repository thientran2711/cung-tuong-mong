B-FRAME-1 = session_01N1tNP2jzNVEfipFVz2v8bN; depth 8; START_CTX ~4 %
# B-FRAME-1 — ONE FRAME LAYOUT (OWNER ORDER 22:05Z job 5, OD 01/12 ~22:00Z ruling 5) — review/kit-frame-ratio
PRIORITY #1 CHECK: OD 01/12 ~22:00Z L2973 (5) | main: three figure-column rules = jksize KIT_SIZE.fig.cw (col/body .73-.55), jk4 KIT_DP_COL {.36, 264}, jpdlg --kpdcw clamp(110px,38%,248px) + BAL.figWideRef .65 widening (56.14); book jsl uses BAL.bookFigW .343 (owner-approved) | review/*: none covers this (ls-remote 22:40Z) | claims: B-FRAME-1 only.
KIT CHECK: reuses KIT_SIZE.fig (figure size), BAL.bookFigW (ratio), kszFigFit / kitDpFit / kitPersonDlgFit (layout), kitFigOf (src, untouched).
## Status
- 22:5xZ scan script dev/test/frame-ratio-scan.js written (walks the ui-tour-states stops); first LIVE Fold result: Hôn sự col 112 px body 62 (TINY), Lời dặn col 255/560 = 46 %, col/body .64 (WIDE). Full Fold + iPad before table running. Keeper asked for KIT OK on the plan.
- 00:40Z (02/12) BRANCH review/kit-frame-ratio 83182a28 on LIVE 918e1419 (restacked, rebuilt).
## Fix (kit only, one place each)
- ONE ratio: `kitFigColW(body)` (jksize) = body (skull top → feet) × BAL.bookFigW (.343, owner-approved book ratio) + 2 × KIT_SIZE.edge. Used by: v3 frames (kszFigFit sets --kszcw from the body it lays; KIT_SIZE.fig*.cw = kitFigColW(h)), jk4 kitDpFit (one person; KIT_DP_COL only a safety max), jpdlg kitPersonDlgFit (--kpdcw; 56.14 figWideRef .65 widening removed), book (already this ratio).
- Figure size from the kit: kszFeetFit bug — a NARROW frame (max-height 100 %) had its cap read as 100 px → figure shrunk to .3 (Hôn sự Fold; long TIN Fold + iPad). Now: narrow frames (scroll as a whole) never shrink; % max-height resolved in px; an option list under the body reserves only its kit floor (112 px).
- No figure → no column: unchanged (kpdnp, S «one» frames, kstage hands); scan finds 0 EMPTY.
- KIT.md rewritten in place: §32.2a column bullet, §84 (7), 56.14 → §84.0.
## Scan (dev/test/frame-ratio-scan.js; tables in reports/frame-ratio/)
| device | LIVE before: figure-column frames / FAIL | after: frames / FAIL |
|---|---|---|
| Fold 755x1000 | 16 / 16 (WIDE 16, TINY 1) | 19 / 0 |
| iPad 1180x820 | 12 / 12 (WIDE 11, TINY 2) | 10 / 0 |
+ 44 iPad mini-game result plates (.kgfig) = picture plate (figure painted on its subject scene, KIT §82/§33), not a figure column: reported apart, unchanged. OPEN for Foreman B: owner may read the wide plate + empty info as the same fault; needs a mini-game layout decision.
Key rows: Hôn sự Fold col 112→95, body 62→206 · iPad col 220→176, body 118→442. Lời dặn Fold col 255 (46 %)→161 (29 %), info 274→368 · iPad 244→161, info →377. Shop (kitDpFit) 140→156 (body 385).
Keeper 15 guards: (1) col ≥ painted core everywhere (col<core 0/0); figure-head-fade-scan: no new cut; only change = pdlg robe under text now a note (§84.0, like news/choice); its choice «cut at frame» FAILs are identical on LIVE (stale: kstage hides .kszfig). (2) law 10: option-list scroll before = after (only Hôn sự scrolls, on LIVE too: 4 tall options never fit; the .3 shrink never fixed it). (3) ✓.
UI tour pages hon / tut / hand-q72 Fold + iPad: reports/frame-ratio/frame-ratio-tour-before.pdf + -after.pdf (iPad before tut not captured = flaky tutorial start; owner PDF p.129 is that before).
hand-q72 «requester small at left edge»: on LIVE 918e1419 the q72 ask frame shows a full figure (before = after); the small case is on keeper r6's card-hand stage, not LIVE — re-check when r6 lands (second to land restacks).
NEXT: KEEPER OK (B-KIT-ROWS-16) → QC → RV READY.
- 01:50Z (02/12) UNIT 1 F1 (keeper 17): review/kit-frame-ratio 877b1fdd — kitDpFit one person: img/figure max-width none, the picture keeps the column-height body (spreads under text, 56.4). r7-wip alone flips 170x417 / 120x367 on the same q72 asker (timing); r7 + 877b1fdd same asker 170x417 x2. Waiting keeper 17 re-measure → KEEPER OK.
- 01:55Z UNIT 2 (Foreman B 00:37Z; keeper 17 shape B): review/kit-frame-ratio-2 d40a1aad (from 877b1fdd). kg82ResFit (j82, called by kg82ShowRes = every board's result): kv2 result only (CSS :has(.kgres:not([hidden])), so every engine that hides the result undoes it): plate .kgfig = kitFigColW(body), figure floor KIT_SIZE.fig.M.h (218), frame = smallest kit S/M/L/XL width whose info fits and keeps ≥ 210 px. KIT.md §84.0b.
  iPad mg tour (43 pages) before → after: self-practice result frame 1140 wide, plate 319 (28 %), body 196 → frame S 380, plate 85, body 218, info 350; contest after-podium → L/XL by content. Podium screen unchanged (not a plate). PDFs reports/frame-ratio/frame-ratio-2-mg-before.pdf / -after.pdf (iPad only; Fold hides the plate, unchanged).
  OPEN (honest): a self-practice result has ONE info row, so beside the 240 px plate the info column is still mostly blank inside the compact S frame — the figure floor (M) and law 10 «picture only as big as the content» pull opposite ways; keeper/RV to rule if the plate should drop below M there.
- 05:25Z (02/12) QC PASS B-QC-4 (b3c9767a/957cccea). Restacked on LIVE fd1d6205: unit 1 9ca2356f, unit 2 37e62471 (sanity scan 0 FAIL). RV READY → B-RV-11.
## HANDOVER (05:30Z 02/12, written early in case of rollover; foreman estimates ~41 %)
State: unit 1 review/kit-frame-ratio 9ca2356f + unit 2 review/kit-frame-ratio-2 37e62471 on LIVE fd1d6205. KEEPER OK (B-KIT-ROWS-17) + QC PASS (B-QC-4) done; RV READY sent to B-RV-11 05:25Z. Waiting the RV verdict only.
If RV FAILs: fix on the same branches (unit 2 sits on unit 1: rebase unit 2 with `git rebase --onto <new unit1> <old unit1>`), rebuild (bash dev/site/build_site.sh), re-run `REPORT_ONLY=1 node dev/test/frame-ratio-scan.js <fold|ipad> <out> [sections] [--shots]` (needs dev/test/ui-tour-states from review/ui-tour-hands copied in, untracked), keeper OK again for kit changes, then RV.
Restack: built-only conflicts (index.html, sw.js) → take origin/main's, continue, rebuild once per unit.
Overlaps: r7 flip-move (keeper; second to land re-runs kit-flip-move), K-END-FIT (B-KIT-PK-4; no shared hunks; second to land re-runs frame-ratio-scan). KIT-MG-BACK moved to B-KIT-PK-4.
Scratch (not in git): /home/user/wt/frame (work wt), /home/user/wt/frame-live (LIVE wt for before runs), /home/user/wt/frame-shots (shots/PDFs).
<<<<<<< HEAD
- 07:30Z (02/12) B-RV-11 REVIEW 10 PASS → LAND READY ff402f6d (LB-1). Follow-up test-only: tut-replay harness review/kit-frame-ratio-2 11ac69b5 (opening days ended + ui-tour close; A/B LIVE+branch Fold/iPad 5/5, old 0/5) → B-RV-12 + LB-1. Open ticket candidate: lib/roulette passNewLifePopups same blind spot (4 tests). DONE.
=======
>>>>>>> 62fcb600 (FOREMAN B c1: status line)
