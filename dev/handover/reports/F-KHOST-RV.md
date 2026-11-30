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

# ROUND 2 — review/f-khost2 d94ae1e7 (stacked on ef7256ed; base LIVE 64444069) — reviewed 15:25Z–17:00Z, Foreman F c5 session_01UV1Szh7Zn6169nyudZSfUd
PRIORITY #1 CHECK: OD 0 | main 64444069 (unchanged) | review/* review/f-khost2 d94ae1e7, review/f-khost ef7256ed | claims F-KHOST r2 (fixer), F-KHOST-RV (this)
KIT CHECK: reuses kpanel / #modal .dlg / kitDlgReach (KIT 32.5d) / host layer rot.js (one place, KIT.md §32.5d updated)
F rulings applied: item 5 (no ✕ on forced choice cards) = NOT a fail (law 16, owner rule needed); f-khost2 lands after flight, alone.

Fix r2 = dev/site/rot.js inside the frame: while #krotf is rotated, a one-finger drag scrolls the nearest scroller under the finger along the frame
axis (preventDefault only once a scroller is picked; elements with touch-action none / pan-x keep their drags; unrotated frames untouched = native).

## Real-touch results (khrv.js, CDP touch swipes + taps through #krotf's transform, elementFromPoint)
| case | cover 452x1158 host | cover 412x1058 host | Fold 755x1000 host | iPad 1180x820 host | LIVE cover |
|---|---|---|---|---|---|
| «Lễ Phật đản» wc-phat-001 healthy | ok 4/4 | ok 4/4 | ok 4/4 (opts 151/291/431/571 = LIVE) | ok 4/4 (135/275/415/555 = LIVE) | 2/4 FAIL |
| «Lễ Phật đản» FORCE (E-FS2 dead end) | ok 4/4 | ok 4/4 | ok 4/4 | ok 4/4 | 0/4 FAIL |
| «Tin báo» kdtx FORCE | ok 1/1 | ok 1/1 | ok 1/1 | ok 1/1 | 0/1 FAIL |
| «Tin báo» 30 notices (healthy) | ok | ok | ok | ok | ok |
| «Nghỉ ngơi» door (real tap) | ok 1/1 | ok 1/1 | n/a (one-page view: door on another page; harness only) | ok 1/1 | ok |
| SAVE nohit-5 «Hoàng thượng» loop: reach + real tap moves the life on | ok 3/3, moves on | ok 3/3, moves on | ok 3/3 | ok 3/3 | 0/3 frozen |
| page errors | 0 | 0 | 0 | 0 | 0 |
«Học» (maid life door) ok 2/2 on LIVE and branch. «Dò la tin tức» and the s22p «Bắt mạch, chữa bệnh» 4-option illness card: NOT replayed — the
s22p save re-rolls on load (queue «Việc khó xử» / «Kỳ ngộ» / «Thái y bắt mạch», a forced illness + the door tap runs the pulse way with 1 khắc left).
That card is `dlg kpsc kpanel` with options below the fold = the same state as the FORCE rows above (plain kpanel, nothing scrolling), which pass.

## Law 12 (item 6 of round 1)
.kdreach fires on the «Hoàng thượng» panel on LIVE too (Fold 755 + iPad 1180: class kdreach present on LIVE) — it is not new on the priority
devices; the branch only BOUNDS the .kdreach dialog to the frame (100% − 16 px), so the panel is taller and the options sit at 427/567/707 without
scrolling (LIVE showed them after a scroll). Shots looked at (scratch): live/save-{755x1000h,1180x820h}(-after), fix/fix2 same names. Healthy
dialogs keep their exact LIVE geometry on Fold + iPad (rows above). Item 6 RESOLVED (fires only where LIVE already fired = options off the frame).
OPEN (pre-existing, not this branch): in the .kdreach look the figure («Hoàng thượng» standing figure + its small portrait/name tag) is drawn UNDER
the text lines and the first option card (overlap visible on LIVE and branch, Fold + iPad) → kit look item for the kit keeper (KIT 32.5d .kdreach
figure placement), not a reach fault.

## Other checks (d94ae1e7)
- quickcheck: QUICKCHECK PASS · 691 s · open 2644 ms · old save ok (Fold: LIVE save → new build, plays a buổi, 0 errors) · perf median new/live
  render 356/348 ms, tab 665/584, buổi 2422/2273, tasks>200ms 56/52 · core gates PASS (one-core-guard · rules-one-source · kit-conform · hooks 17).
- kit-std-scan (REPORT_ONLY, Fold 755 + iPad 1180): branch FAIL 16 (X06 12, X08 4) vs LIVE FAIL 17 (X06 12, X08 5) — the same findings; the one extra
  LIVE X08 is a random person-dialog line. No new finding.
- dev/test/khost-reach.js (now REAL CDP touch, 452x1158 + 412x1058): PASS (48 ok). dev/test/kpanel-reach.js direct 1180x820 + 755x1000: PASS.
- Old saves: s22m nohit-5 + s22p dumps load on the branch at all 4 sizes, 0 page errors; quickcheck old-save step ok.
- Rotated drags: robot life on the branch (harness a54cdf02 robot-rt + branch rt-khost, cover 452x1158 host, seed 7, slice 30): mini-game board
  «banh» 10/10 moves incl. 4 CDP drags = drags still work under the new pan layer (result line below).
  Robot result: LIFE DONE rt-any-sens-cover-7 SLICE · buổi 30 · taps 336 · dead buttons 0 · stuck 0 · bugs 3 (boards banh 10/10 with 4 drags,
  mua 9/10, hat 4/10 hold); bugs = 1 harness area-tap guard, 1 two-tap plaque «Xóa dấu vết» (known TWOTAP family), 1 item pick grid «kipgo»
  confirm off-screen after 8 robot scrolls.
- OPEN (pre-existing, NOT this branch): item pick grid confirm `button.kipgo` below the fold on the cover — the same bug line is in the harness proof
  on main build 810f9d070eba before any F-KHOST change (dev/handover/robot/flight2-khost-cover-1.md, review/flight2-harness-khost). kipgo is not a
  `button.opt`, so kitDlgReach (KIT 32.5d) does not cover it; same reach family (law 11) → one follow-up worker: real-touch repro of the kipgo grid
  on cover host (I could not open that grid from a test state in time: the gift picker shows no [data-kip] tiles).
- OPEN (pre-existing): .kdreach look puts the figure under text/option cards (see Law 12 above) → kit keeper.

## VERDICT ROUND 2: SCOPED PASS d94ae1e7 (17:15Z) — review/f-khost-rv = d94ae1e7 (fast-forward of LIVE 64444069; built files are the branch's own,
quickcheck confirmed the build). Scope: kit panel options (`button.opt` in `#modal .dlg.kpanel`, all classes seen: kdscroll/kesdlg/kdper/kdpall,
kdtx, kipdlg stage hand, plain kpanel, forced dead ends) reachable by REAL TOUCH on the cover host 452x1158 + 412x1058, Fold 755 + iPad 1180
unchanged. Not in scope / open: kipgo grid confirm, .kdreach figure overlap, s22p illness card not replayed (covered by the plain-kpanel FORCE row).
Lands AFTER the flight, ALONE (Foreman F ruling).

# ROUND 3 — review/f-khost2-rb d0ecc8b3 (rebase of d94ae1e7 onto LIVE be5d963e) — PASS 18:00Z
Base be5d963e is an ancestor. Source delta (all but index.html / sw.js) identical line-for-line to 64444069..d94ae1e7. sw.js vs LIVE = build hash V
only (FIG-NEVER-GREY changes kept). build_site.sh on d0ecc8b3 reproduces index.html except the build line. Real touch (khrv.js): SAVE nohit-5
«Hoàng thượng» cover 452x1158 + 412x1058 3/3 + real tap moves the life on; Fold 755 + iPad 1180 3/3; «Lễ Phật đản» 4/4 on all four sizes, Fold/iPad
positions = LIVE; 0 page errors. Scope and open items as round 2. LAND sha d0ecc8b3 (sent to Foreman F c6 session_01UV1SziUojQhbktZiJEx35z).

# ROUND 4 — review/f-khost2-rb2 d4640712 (on LIVE 4507e4af) — PASS 21:45Z
Base ancestor ✓; source delta identical to d94ae1e7 / d0ecc8b3; sw.js = V hash only; build reproduces index.html except the build line. Real touch:
SAVE nohit-5 cover 452/412 3/3 + life moves on, Fold 755 / iPad 1180 3/3; «Lễ Phật đản» 4/4 all sizes, Fold/iPad positions = LIVE (±1 px). Land sha d4640712.

# ROUND 5 — review/f-khost2-rb3 e48ab7b2 (on e1b743b3) — PASS 21:58Z
Same checks as round 4 (source delta identical, V hash only, build reproduces, SAVE nohit-5 3/3 + moves on at 4 sizes, Fold/iPad positions = LIVE). rb2 d464071284b7b4af1b0150010fc1ef6e6f6d7719 PASS superseded. Main already at 0d2a8f23 → rb4 needed for a fast-forward.

# ROUND 6 — review/f-khost2-rb4 7f2bc2d0 (FF of main 0d2a8f23) — PASS 22:15Z
Same checks (source delta identical, V hash only, build reproduces, SAVE nohit-5 3/3 + moves on at 4 sizes, Lễ Phật đản 4/4, Fold/iPad positions = LIVE). Land sha 7f2bc2d0ae63eca8ad7c4740afd095be86d2429d.

# ROUND 7 — review/lc42-khost2 d832e272 (merge of rb4 onto e874af3d + rebuild) — PASS 22:45Z
F-KHOST-RV PASS review/lc42-khost2 d832e2723d6586d915a3f9dc7e7284d5f3dbebb9 (22:45Z, FOR MAIN 208 + LC42): ancestor e874af3d ✓; source delta vs e874af3d identical line-for-line to d94ae1e7 (8 files); sw.js = V hash only; build_site.sh reproduces index.html except the build line; real touch SAVE nohit-5 «Hoàng thượng» 3/3 + life moves on at cover 452x1158 + Fold 755 + iPad 1180, 0 page errors. NOTE main is already 6ff0c449 (not checked on it). Report dev/handover/reports/F-KHOST-RV.md.

# ROUND 8
F-KHOST-RV PASS review/f-khost2-rb5 d682a17a6508aa5e51bac7dc1e067207f7c52da2 (22:55Z): fast-forward of main 6ff0c449 ✓; source delta identical to d94ae1e7; sw.js V hash only; build reproduces index.html (build line only); real touch SAVE nohit-5 «Hoàng thượng» 3/3 + life moves on at 452x1158 + Fold 755 + iPad 1180; Lễ Phật đản Fold/iPad positions = LIVE; 0 page errors.

# ROUND 9
F-KHOST-RV PASS review/lc42-khost2 0de0ec87bdb1c8f1a149a152e7525f1ba32860e3 (23:05Z, FOR MAIN 208 + LC42): fast-forward of LIVE 6ff0c449 ✓; source delta identical to d94ae1e7 (8 files); sw.js V hash only; build_site.sh reproduces index.html (build line only); real touch SAVE nohit-5 «Hoàng thượng» 3/3 + life moves on at cover 452x1158 + Fold 755 + iPad 1180; Lễ Phật đản Fold/iPad positions = LIVE (±1 px); 0 page errors.

## ROUND 10 (30/11 02:05Z): PASS review/f-khost2-rb6 3725328669 (FF of LIVE 98d3566b) — perf fix
- Perf FAIL reproduced first: 0de0ec87 source merged on LIVE 96e7b30d, quickcheck.js perf: buổi 2376/4723/2369 vs live 2166/1905/1566 (bimodal), longTasks200 52 vs 32 (limit 48), worst 4701 vs 2756 (limit 4410) → FAIL.
- Fix 8f20cce0 (= c2328e3f): jk4 kdrLater/kdrStop, one pending guard recheck; watch tick skips while pending; KIT.md GUARD TIMERS line. Kit-only, one place.
- rb6 3725328 source == c2328e3f merged on 98d3566b (measured build a91b0ea3); index.html differs from the measured build only in CTM_BI; sw.js identical; rebuild reproduces; 0 deletions.
- Perf (3 runs vs LIVE 98d3566b): buổi 1584/1797/1903 vs 1966/1675/1560, median 1797/1675, tasks 30/26, worst 3661/2290 (limit ok) → QUICKCHECK PASS; old save ok.
- Real touch khrv.js: save «Hoàng thượng» 3/3 + life moves on at 452h/755h/1180h; «Lễ Phật đản» 4/4 all sizes, Fold/iPad positions = LIVE. 0 page errors.

## ROUND 11 (30/11 03:55Z): PASS lc50-khost2 323e2f2f vs LIVE 98d3566b (5-run: 2063 vs 4175, LIVE 3/5 spikes) — then stale (LIVE 14ff770d).
## ROUND 12 (30/11 05:05Z): HOLD f-khost2-rb7 4ece1b8c — see MAIN_STATUS 05:05Z table: vs LIVE 14ff770d rb7 is slower in two 5-run A/Bs (pooled median 2138 vs 1688; runs >3 s 2/10 vs 0/10). Gate PASS, touch PASS, build OK. Not landed until a probe explains / fixes the slow rb7 turns.
## ROUND 13 (30/11 05:45Z): ★ LAND READY f-khost2-rb7 4ece1b8c — cards-matched 8-run A/B vs LIVE 14ff770d: 0-card turns 1780 vs 1806, card turns 3330/4239 vs 5662, overall 1860 vs 1855, tasks 36/52. HOLD lifted.

## HANDOVER (30/11 07:00Z, F-KHOST-RV session_01UV1SzjeBKmbUf3UfqBXGgk → successor; ctx ≈ 40 %, past roll mark)
State:
- F-KHOST2: ★ LAND READY review/f-khost2-rb7c adbb6fa3 FOR MAIN 213 (MAIN_STATUS 06:25Z). Rule (F ROOT 10): if LIVE moves, the LANDER does a build-only restack + quickcheck alone; no new RV A/B. Nothing open for the reviewer.
- BUOI-PERF: FAIL review/buoi-perf 6ba137ce (MAIN_STATUS 06:55Z): stale board after «Sang buổi» when a j76 stand card was played (j76.js:127 resets a.done after the core pass; jroute rtFp keys deck cards by id only). Waiting for BUOI-PERF-2 session_01UV1SzgxJuevjYT1TJ5joQo's fixed sha.
Next for the successor when the fixed sha arrives:
1. FF of LIVE, 0 del, rebuild reproduces index.html (CTM_BI only), sw.js V only.
2. Correctness: `bash dev/handover/robot/F-KHOST-RV/brv-j76.sh <live index.html>` must print «would change board 0 · save 0»; also the branch's own `RRCHK=1 node dev/test/buoi-render-once.js . <live> --turns 12 --lives 6`. Look for other per-card state the face reads (price / done / rep counters) that an inner nextBuoi wrapper changes; the inner wrappers are the files before jroute.js in assemble.py (j41 j42 j68 j76×2 j77 j70 jmen).
3. Perf: quickcheck step 3 `--runs 5` (the branch's quickcheck.js now logs buoiCards per run) — judge like for like: 0-card turns vs 0-card turns, card turns vs card turns (card turns cost ~1–2 s per card on every build). PASS if the 0-card median is not worse than LIVE and no new spikes.
4. Core gates (bash dev/tools/coregates.sh), old save (quickcheck step 2), real touch Fold 755 + iPad 1180: branch test `node dev/test/buoi-touch.js . --taps 6`, plus `CTM_ROOT=. SAVE=<ht5 dump> node khrv.js 755x1000h,1180x820h save` (khrv.js here; the s22m nohit-5 «Hoàng thượng» dump = review/flight2-s22 f9a188a6 flight2-s22m/nohit-5-hoang-thuong-loop-dump-full.json).
5. Write PASS + «★ LAND READY review/buoi-perf <sha>» FOR MAIN 213 (or FAIL with table) at the END of MAIN_STATUS, tell Foreman F ROOT 10 session_01UV1Szh118SyD3tP764hC8K and BUOI-PERF-2.
Tools: khrv.js (independent real-touch reach; usage in its header), brv-j76.sh (MUTATE). Worktrees: sparse, fetch --depth=30 under flock /home/user/wt/fetch.lock.
