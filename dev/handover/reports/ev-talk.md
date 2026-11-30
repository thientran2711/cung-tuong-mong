# EV-TALK report (worker, FOREMAN D session_01964izEvxzmAV45g9pjeUpY) — review/ev-talk — STAGE 1 (adapter) DONE, waiting KIT READY
PRIORITY #1 CHECK: OD L2939–2940 (12:55Z + CANON OVERWRITE ~14:45Z «TWO speech boxes», read verbatim — the brief's «vertical LOG» line is overwritten; FOREMAN_D_STATUS 14:47Z says the same) + L2943–2944 (~13:05Z flip / ~13:10Z / ~13:40Z odds squares) + L2766 (~13:15Z ✓ bottom edge) + L2849 (name tag over picture) | main jdlgs.js dlgsPlay (one player for all 9 families) + jkitsel.js §95 kitDialogue + jkhand §101 + jkstage §102/102.2 | review/*: NO review/kit-talk-log and NO new kitHand flip branch on origin at 15:2xZ (flip-hand-r1 673dafc0 = old 16/11 day-end flip, not this part); ev-speech-r2/r3 HOLD (hooks reused: dlgs-play.js, offline build recipe) | claims: B-KIT-TALK session_01N1tNP2MvKuKS8UCc5tJiX5 + B-KIT-FLIP session_01N1tNP3rjD81XawpkEyUpRM build the parts; keeper B-KIT-ROWS-5 session_01N1tNP3F5LrcyG2iWZA6rvs.

## Base
B posted no WIP branch for kitTalk / kitHand flip, so review/ev-talk is stacked on LIVE origin/main 6d7126ea (NOT on a B branch). On KIT READY: rebase on it (one seam, no conflict expected: jdlgs.js only).

## (a) INVENTORY — every two-person dialogue caller (law 11). All 9 families reach the screen through ONE player: jdlgs.js dlgsPlay (showModal wrapper plays the card's scene once, then the card).
| family | units (DLGS_DATA) | card that carries it (DLGS.R test / caller) | roles (L / R) | lines (avg / max, nar) | R ≠ her (watch) |
|---|---|---|---|---|---|
| j68 situations + composed | 550 | pid `e68<id>` / `e68c:<seed>` (EV6 j68e/f/g/q + j68c) | L = A / B / M · R = me | 5.0 / 5, 1 nar each | 0 |
| j7 intrigue + composed | 114 | pid = ev id (DLGS_J7O 32 ids) / `j7c` | L = plotter, target, v, emp, th, doc, kid, sv, ksp, a, f, tool, maid | 5.0 / 5 | **56** (two others quarrel) |
| j70 plots (tell seen) | 129 | pid `j70`, pp.s="seen" | L = M (her cung nữ) | 5.0 / 5 | 0 |
| j71 hội bên lề | 80 | j71c card `dlg:` (dlgsMk) | L = B / M | 5.0 / 5 | 0 |
| j72 việc nhờ | 370 | pid `q72o` | L = A / M | 5.0 / 6 | 0 |
| ky kỳ ngộ | 102 | evId `kyngo:<id>` | L = W / M | 4.2 / 5 | 0 |
| wc thế sự | 91 | jworldc card `dlg:` (dlgsMk) | L = A / M | 5.0 / 5 | **11** |
| nr road asks | 636 | j72 offer nr_<kind> (q72o) | L = A | 5.0 / 6 | 0 |
| rd main roads | 609 | pid `j67` first hồi | L = v v2 hh th emp eun doc dad man maid mis foe | 5.0 / 6 | 0 |
| **total** | **2681** | | | max line 167 chars | 67 |
Resolved shape today (dlgsResolve): `{bg, figs:[L,R], names:[L,R], lines:[{fig:0|1|null, who, text, focus}], watch}` — one shape, every family.
Choices after the scene = the family's own Q card (opts → kitHand §101 / kitStage §102; `thbirthday` is in KIT_STAGE.talkIds → today it becomes §102.2 thẻ gỗ plaques, NOT Bàn bài → K-TALK-CARD below). Cards with ≥ 4 options = EV-CHOICE3 (D seat), untouched here.

## (b) ADAPTER (commit on review/ev-talk; jdlgs.js only + test)
- `dlgsTalk(d)` → the ONE kit shape: `{bg, people:[{src,name,side:"L",box:"top"},{src,name,side:"R",box:"bottom"}], lines:[{side:0|1|null, who, text, focus}], watch, log:true}` (TOP box = left person, BOTTOM box = right person = her or the 2nd person of a quarrel; side = whose box the line types into; null = narration; log = «Xem thêm» full log). Name tags are data only (kit places them off the picture, L2849).
- `dlgsPlay`: `kitTalk.play(Sc, dlgsTalk(d)+onDone)` when `window.kitTalk` is on the page (and `BAL.dlgs.talk !== false`), else the §95 one-box path EXACTLY as LIVE. On the last line: `kitTalk.hold(Sc,{card})` (if the kit has it) keeps the scene as the backdrop of the card (Bàn bài cards + result in the same scene, OD 26/11 ~18:15Z); no hold → closes as today.
- The card a scene played for is flagged `m.evTalk=1` (+ `DLGS.card`), so the kit can always deal it as the Bàn bài flip hand.
- Nothing drawn here (law 9); no number (law 4); no wording change.

## KIT REQUESTS → B-KIT-ROWS-5 (written in FOREMAN_B_STATUS + KIT_REQUESTS.md)
- K-TALK-API: `kitTalk.play(Sc, {bg, people, lines, watch, log, onDone})` → `{skip, stop, index}` on the kitScene the caller opened with the two figures (figs[0] left, figs[1] right). Two boxes, speaker + own box lit, typewriter in its own box replacing that box's previous line, narration (side null) placement = kit's, «Xem thêm» opens the scene log.
- K-TALK-HOLD: `kitTalk.hold(Sc, {card})` — the scene stays (bg + two figures) under the next card; kit closes it when that card leaves Q[0] / result ends.
- K-TALK-CARD: a Q item with `evTalk:1` is always dealt as the kitHand FLIP hand (OD ~13:05Z) over the held scene — never §102.2 kitPick plaques (KIT_STAGE.talkIds, e.g. thbirthday), never the LONG-NAME list fallback (≥ 4 options → EV-CHOICE3).
- K-TALK-TAG (L2849): the two name tags never print over a picture / each other.

## TESTS (stage 1)
- `node dev/test/ev-talk-adapter.js`: every unit of the 9 families → two-box shape (2681/2681), seam: kit → kitTalk.play + hold (no close); kit w/o hold → close; no kit / BAL.dlgs.talk=false → §95 path unchanged. ALL PASS 2687.
- Gates on the offline build (STUB recipe: assets.py skipped, CDN manifest list from LIVE sw.js; CDN blocked in this box): see «GATES» below.
- NOT YET (needs the kit): LOOK GATE pictures Fold 755x1000 + iPad 1180x820 + video, real-tap per family, flip frame times, perf ×5 render path.

## GATES
Branch review/ev-talk 0d843caa (= LIVE 6d7126ea + 15ba605b adapter + 242d1e63 built-only rebuild + 0d843caa test hook); 0 file deletions vs main. Offline box: CDN blocked → STUB_CDN=1 (hook ported from review/ev-speech-r3 into dev/test/dlgs-play.js).
| gate | NEW (review/ev-talk) | LIVE 6d7126ea (same box) |
|---|---|---|
| ev-talk-adapter.js (2681 units, seam 4 modes) | ALL PASS 2687 | — |
| one-core-guard | PASS (fails 0) | — |
| kit-std-scan (REPORT_ONLY, SUBS=0) | 6 (2 rules) | 6 (2 rules) = LIVE |
| oldsave-r1 (old solo save in new build, 3 sizes) | 16 / 16 | — |
| dlgs-play STUB_CDN=1 DLGS_STEP=90, Fold + iPad (LIVE §95 path, kitTalk absent) | 2266 pass / 2 fail | 2266 pass / 2 fail (same: j68:j68c-kid-027 «no scene resolved», a LIVE casting miss, not this branch) |
Built CHANGE line = this commit's English subject (offline build); the lander rebuilds with its own line.

## NEXT / HANDOVER
On «KIT READY kitTalk + kitHand flip»: rebase review/ev-talk on it; adapt `dlgsTalk` keys to the real API if B named them differently (one function); extend dev/test/dlgs-play.js (two boxes + Xem thêm + flip hand) ; LOOK GATE shots + video (one full scene, typewriter + flip) Fold + iPad → Foreman D → MAIN; real-tap ≥ 1 card per family both devices; flip frame times (kit-hand-perf.js); oldsave; kit-std-scan ≤ LIVE; one-core-guard; perf quickcheck ×5. Then «SSK review/ev-talk <sha>».
