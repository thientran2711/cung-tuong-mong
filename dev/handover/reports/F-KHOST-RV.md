# F-KHOST-RV — independent BIG review of review/f-khost ef7256ed (PLAYSTOP host cover)
PRIORITY #1 CHECK: OD 0 (khost/khideout/kdreach) | main 64444069 (= LIVE flight build; 9ecf9ab0 E kpanel fix inside) | review/* review/f-khost ef7256ed, review/flight2-harness-khost a54cdf02 (harness), review/flight2-s22 f9a188a6 (evidence) | claims F-KHOST (fixer session_01UV1SzgXhZnFXqUnYYAesWh), F-KHOST-RV (this, Foreman F c3 → c4 session_01UV1SzhFGcgDnVMza5D7fYi)
KIT CHECK: reuses kpanel / #modal .dlg / kitDlgReach (KIT 32.5d) / kit ✕ (.kit-x) — dev/kit/KIT_CHECKLIST.md
START_CTX: ~8 % of the window (estimate; reviewer session started 13:23Z).

## VERDICT: FAIL ef7256ed (14:35Z)

The branch fixes the deterministic hard-stuck save («Hoàng thượng» loop) and keeps Fold 755 / iPad 1180 working, but on the Fold COVER
(?khost=1 412x1058 / 452x1158) options are still NOT reachable by a real finger in two of my repro cases. The branch's own tests pass only
because they reach options with the MOUSE WHEEL; a cover player has no wheel.

## The independent repro (written before the branch landed, no fixer code read)
Script: dev/handover/robot/F-KHOST-RV/khrv.js (handover branch). Built root served by dev/test/lib/device.js serveRoot (CTM_ROOT=<root>),
HOST mode via D.openHost (the real ?khost=1 path: game in #krotf, 1180x820 frame scaled + rotated 90°). Real input only: CDP touch swipes and
touchscreen taps in design space, mapped to page space through #krotf's computed transform (DOMMatrix). Reach = an enabled option whose centre
is inside the frame AND elementFromPoint hits it, at any moment while up to 16 real touch swipes (both directions) move the panel.
`node khrv.js <sizes> <cases>`; sizes `452x1158h` = host mode; cases: phat (world card wc-phat-001 «Lễ Phật đản», game builder WC_X.wcCast/wcCard,
opening scene tapped through), nghi (board «Nghỉ ngơi» door tapped), tin (30 notices → kitNoticeOpen = «Tin báo» kdtx), door:<name>, save
(SAVE=<robot dump.json>: the dump's localStorage, menu «Chơi một mình» → «Tiếp tục» → «Sang buổi» by real taps, then reach + a real tap on an
option must move the life on). FORCE=1 = the E-FS2 dead-end state forced on the open dialog (fit classes stripped, #mb not scrolling).

## Results (real touch only)

| case | size | LIVE 64444069 | branch ef7256ed |
|---|---|---|---|
| save nohit-5 «Hoàng thượng» loop (hard stuck) | cover 452x1158 | FAIL 0/3, life frozen | ok 3/3, tap moves the life on |
| same | cover 412x1058 | FAIL 0/3 | ok 3/3 |
| same | Fold 755 host | ok 3/3 | ok 3/3 (options now 427/567/707, were 290/430/570) |
| same | iPad 1180 host | ok 3/3 | ok 3/3 (options now 427/567/707, were 274/414/554) |
| «Lễ Phật đản» healthy card (kdscroll kesdlg kdper kdpall) | cover 452x1158 | FAIL 2/4 | **FAIL 2/4** (unchanged) |
| same | cover 412x1058 | FAIL 2/4 | **FAIL 2/4** |
| same | Fold 755 / iPad 1180 host | ok 4/4 | ok 4/4 |
| «Lễ Phật đản» FORCE (E-FS2 state) | cover 452 / 412 | FAIL 0/4 | **FAIL 1/4** (kdreach fired) |
| «Tin báo» kdtx FORCE | cover 452 / 412 | FAIL 0/1 (y 1818) | **FAIL 0/1** (y 1717, kdreach fired) |
| «Lễ Phật đản» / «Tin báo» FORCE | Fold 755 / iPad 1180 host | phat 3/4, tin ok | ok 4/4, ok |
| «Nghỉ ngơi» (12 opens, reduced + normal motion) | cover | ok 1/1 | ok 1/1 (intermittent s22m state not reproduced) |
| «Tin báo» 30 notices (kszlive) | all | ok | ok |
| page errors | all runs | 0 | 0 |

## Root cause the branch does not address (numbered for the fixer)
1. **Touch does not scroll inside the rotated host frame.** On cover (#krotf rotated 90°), a touch swipe in ANY page direction (up, down,
   left, right; 150 px) leaves #mb.scrollTop at 0/362; the same swipe on the unrotated host (iPad 1180x820) scrolls it 0→205. touch-action is
   `auto` everywhere (top html/body/iframe, frame html/body/#modal/.dlg/#mb). The mouse wheel DOES scroll there (that is how the robot's unstick
   and the branch's tests escape). So on the cover every option that needs a scroll is a dead end for a finger — the kdscroll world card
   «Lễ Phật đản» is unreachable even as a HEALTHY card (no guard involved: kitDlgReachOk counts #mb as a working scroller), and after
   .kdreach / .kdreach2 the options are still only reachable by scrolling.
2. The branch's tests (khost-reach.js = kpanel-reach.js with KPR_HOST, phase S scan) measure reach with `p.mouse.wheel` (header: «wheel
   unrotated»). That is not a player input on the cover; (3d)/(3e) PASS there while my touch check FAILS on the same states. MUTATE claim
   «LIVE (3d)+(3e) FAIL 0/4» holds, but the PASS side does not prove reach by touch.
3. Needed (KIT FIRST, one place = KIT 32.5d / the host layer, not per dialog): on the rotated host either (a) every enabled option is ON the
   frame without any scroll (e.g. the bounded dialog keeps its option list in view and only the text above scrolls/clips), or (b) a kit touch-drag
   scroller for the rotated host (pointer/touch move → scrollTop on the scroller under the finger) proven by a REAL touch test, and the guard
   must not count a scroller as «able to bring the option in» on the rotated host unless touch can actually scroll it. Re-run khrv.js
   (cases phat,tin with and without FORCE=1, and save) on cover 452x1158h + 412x1058h; all must be ok, Fold 755h / iPad 1180h unchanged.
4. Way out: none of the world cards / «Hoàng thượng» panels show a ✕ on any size (LIVE and branch). Brief asked «AND a way out exists»; the
   «Lễ Phật đản» and «Hoàng thượng» dialogs have none. If the owner rule is that a forced event has no ✕, say so with the OD line in the report;
   otherwise reachable options are the only exit and item 1 is a soft-lock.
5. Look change on iPad / Fold when the guard fires: «Hoàng thượng» options moved 274→427 (iPad) / 290→427 (Fold) — the bounded .kdreach now
   applies on the two priority devices too. Expected for a dialog where .kdreach fires; please include the before/after shot pair (Fold 755x1000
   + iPad 1180x820) of a .kdreach dialog in the report (law 12) — not in the branch report yet.

## Other checks
- dev/test/kpanel-reach.js (direct 1180x820 + 755x1000) on the branch: PASS. On LIVE 1180x820: PASS.
- dev/test/khost-reach.js (branch, 452x1158 + 412x1058): PASS (wheel-based, see item 2).
- Kit: the change stays inside the one guard (jk4 kitDlgReach + #kit-dlg-reach CSS) + BAL.kitReach.animMs (law 4 ok) + KIT.md §32.5d updated
  (law 9 ok). No private part found. Whole-group scan: phase S world-card scan exists (wheel-based; needs a touch variant, item 2).
- Not run because the verdict is FAIL on the core fault: quickcheck, old-save matrix beyond the s22m save (the s22m save loads and plays on the
  branch at all 4 sizes, 0 page errors), kit-std-scan. They run on the next READY sha.

Shots (scratch only, not in git): phat / save / tin at 452x1158h, 412x1058h, 755x1000h, 1180x820h for LIVE and ef7256ed.

## Addendum 15:00Z (Foreman F c4 questions)
- Workaround check on LIVE 64444069, s22m nohit-5 «Hoàng thượng» save, real touch: Fold INNER 755x1000 ?khost=1 = 3/3 + real tap moves the
  life on (PASS); cover 412x1058 and 452x1158 DIRECT (?khost=0) = 3/3 + life moves on (PASS). Only the cover HOST is frozen (0/3).
- Scoped view («fixes what it claims + no regress on Fold/iPad»): ef7256ed fixes the hard-stuck save on the cover by real touch (0/3 → 3/3);
  Fold 755 / iPad 1180 host «Lễ Phật đản» geometry identical to LIVE (options 150/290/430/570 vs 151/…; 135/275/415/555 both); kpanel-reach
  direct PASS. The remaining real-touch FAILs (Lễ Phật đản healthy 2/4, forced kdtx 0/1) are the SAME on LIVE = pre-existing, the same family
  as the fixer's «6 pre-existing» world cards (root: touch never scrolls inside the rotated #krotf; the wheel does) → f-khost2.
- Real-touch status on ef7256ed cover: «Hoàng thượng» save OK · «Tin báo» kdtx healthy OK / forced 0/1 FAIL · «Lễ Phật đản» 2/4 FAIL (LIVE same)
  · «Nghỉ ngơi» OK (stuck state not reproducible) · «Học» (maid life) OK 2/2 (LIVE same) · «Dò la tin tức» not reached by my script.
- Verdict stays FAIL against the full brief (every option reachable on the cover) until Foreman F rules the touch-scroll family out to f-khost2;
  then a SCOPED PASS after quickcheck (running) + kit-std-scan.
- quickcheck (bash dev/tools/quickcheck.sh on ef7256ed, 14:50–15:05Z): build OK (index.html rebuilt = only the build line differs), then cut by my
  900 s timeout inside coregates 90-button-crawl.sh — NOT a result; re-run with no outer timeout on the next sha. kit-std-scan not run (time).
- FINAL 15:06Z: FAIL ef7256ed (full brief). No review/f-khost-rv made (PASS only).
