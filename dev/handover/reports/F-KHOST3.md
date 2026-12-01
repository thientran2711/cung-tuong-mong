# F-KHOST3 report — host-cover «no way out» dialogs (s22r «Xử trí», s22t «Bắt mạch, chữa bệnh» / «Tiết Đông chí · Chuyện bên lề hội» / «Tin chờ người sai đi»)
PRIORITY #1 CHECK: OD 0 (khideout/kszlive/ghost) | main 265b8b62 jksize kszLiveReset3 (KIT §32.8b «reset before EVERY render»), jk4 KIT 32.5d kitDlgReach (F-KHOST/F-KHOST2) — REUSED and extended | review/* f-khost*, flight2-s22 (dumps s22r, s22t, s22m, s22n) | claims F-KHOST (archived) → F-KHOST3 (Foreman F ROOT 10 → F c1)
KIT CHECK: reuses kpanel / #modal .dlg / live v3 frame (kitFrameLive3, jksize) / KIT 32.5d guard (jk4); no new chip/row/frame/button/CSS. KIT_REQUESTS FYI line for keeper B-KIT-ROWS-5 (F c1 ruling: pure-fix exception, no look change).
START_CTX ~3 %. Branch review/f-khost3 (FF of LIVE 2f27bb49; restacked e4aca93f → d127a760 → 265b8b62 → b8f2bd02 → 541d6edc → 2f27bb49).

## Root cause (two faults, one family)
1. STRIPPED FRAME. jksize's outermost showModal wrapper runs `kszLiveReset3` (drops kszf/ksz3/kszlive + data-* + --kszfh/--kszcw) BEFORE the inner chain.
   When an inner hold returns WITHOUT rebuilding #mb (jrbatch `renderHold` flush=false, jdfv face wait `m.__dfWait===1`), the k3 body stays in #mb
   with its frame gone: full-size portrait inside #mb, options pushed 876+ px down (Xử trí: y 1179/1327/1475 = EXACT s22r dump geometry). The
   32.5d guard stays silent (#mb overflow auto CAN scroll them in), `kitFrameLive3` cannot re-lay (no `.kpb` left). Not host-only: same on iPad
   1180x820 and Fold 755x1000 direct. (`khideout` = hidden-outcome mark, `kodw` = odds meter: red herrings, not «never dealt».)
2. GHOST. In all four s22r/s22t dumps the dialog on screen is NOT Q[0] (Xử trí: Q=[Chuyện trong cung]; Bắt mạch: Q=[Hoàng thượng, Kẻ hầu ăn bớt];
   Đông chí: Q=[Có người đến, Sắp bị trị tội]; Tin chờ: Q=[Tin đồn]). The queue is mutated in ~120 places (Q.shift / splice / unshift / Q=[…] /
   Q.filter) often with no repaint after, and a showModal can be swallowed by an inner hold that does not hide #modal, so the card on screen and
   Q[0] disagree forever (until reload). Its options are dead (stripped) or — worse — a tap acts on Q[0] (another card: closeModal / chooseM read Q[0]).

## Fix (one place each; jksize + the KIT 32.5d guard)
- jksize wrapper: `kszLiveSnap3` before the reset; after the inner chain, if #mb was NOT rebuilt and Q[0] is still the frame's own card, `kszLiveKeep3`
  puts the frame back exactly (`__ksz3`, classes, data-*, style vars). A real rebuild is untouched (per-call equivalence: rebuilt ⇒ old body left #mb).
  Every fresh paint records the card it was painted for + its body (`kszShownMark`); `kszShownGhost()` = that body still in #mb and Q[0] is another card / none.
- jk4 (KIT 32.5d) GHOST ROOT: queue head and dialog agree AT ONCE — (a) after every render() a ghost is repainted through showModal (gates still hold/hide);
  (b) a tap on a ghost dialog is swallowed at window capture (never reaches the option handlers → can never act on a different Q[0]) and the queue is
  repainted; (c) the 1.5 s watch repaints after BAL.kitReach.ghostMs = 2000 (law 4) — safety net only. Counters: KIT_GHOST_R, KIT_GHOST_TAP, KIT_GHOST (net), KSZ_KEEP.
- KIT.md §32.8b KEEP RULE + §32.5d GHOST; KIT_REQUESTS.md FYI line.

## Family scan (law 11) — dev/test/ksz-keep-scan.js (MUTATE)
Every live v3 frame here (each person's doors + the save's own talk-stage card; world cards are old-layout frames, not opened in this harness = skipped)
× paths R re-show (control), H renderHold, W face wait, G queue change + render, T queue change + TAP. Sizes cover 452x1158h, 412x1058h, Fold 755x1000, iPad 1180x820.
| path (per size, 4 sizes identical) | LIVE 265b8b62 stripped / not tappable | review/f-khost3 |
|---|---|---|
| R re-show (control) | 0 / 0 of 7 | 0 / 0 |
| H renderHold (inner chain no rebuild) | 7 / 6 of 7 | 0 / 0 |
| W jdfv face wait | 7 / 6 of 7 | 0 / 0 |
| G queue change + render() | 0 / 0 (LIVE render repaints) | 0 / 0 |
| T queue change + tap on the ghost | 6 / 6 of 6 (tap CONSUMED the real Q[0]) | 0 / 0 (tap swallowed, Q[0] kept, repainted) |
| total | KSZ-KEEP FAIL 80 | KSZ-KEEP PASS |

## Other tests (final sha)
- khost-reach (real CDP touch, 452x1158 + 412x1058): PASS 48 ok. kpanel-reach direct 1180x820 + 755x1000: PASS 46 ok.
- khrv (F-KHOST-RV real touch) phat + tin on cover 452/412 + Fold 755 host + iPad 1180 host: PASS; FORCE=1 (E-FS2 dead end): PASS.
- Pixel compare (ksz-keep-scan KSK_ONLY=R KSK_SHOT, LIVE vs fix, Fold 755x1000 + iPad 1180x820): every dialog identical; the only differing pixels
  (≈128 px, 14x14) are a rail badge dot BEHIND the dialog (game state), not the frame.
- Save replays (khrv SAVE, real taps, cover 452 + 412, LIVE and fix): Xử trí, Bắt mạch, Đông chí, Tin chờ, nohit-5 all load, 0 page errors, every option
  reached by touch (3/3, 4/4, 3/3, 4/4, 3/3) on LIVE AND fix — a reload repaints Q[0], so the ghost itself cannot be replayed from a save (it is a
  runtime state); it is reproduced by the scan's H/W/T paths. «option picked by real tap → life moves on» FAILs identically on LIVE and fix for the
  talk-stage hands (khrv taps once; a stage hand needs pick + confirm — my probe closes them with 2 taps); nohit-5 moves on (ok) on both.
- FINAL on 2f27bb49 (sha in the READY note): scan cover 452x1158h + Fold 755x1000 + iPad 1180x820: LIVE FAIL 20 per size (H 7/7, W 7/7, T 6/6), fix PASS.
  Pixel compare R path (live frames that DO rebuild) Fold + iPad + cover: dialog identical everywhere; differing pixels only BEHIND the dialog
  (rail badge dot, the stage figure's idle sway). kpanel-reach direct 1180+755 PASS 46. khost-reach: 46 ok + 2 FAIL «(3e) stripped talk-stage hand 3/4»
  at 452 + 412 — IDENTICAL on LIVE 2f27bb49 (pre-existing since LB-1 kit changes; on 265b8b62/b8f2bd02 the same test PASSED 48) → not this branch.
- quickcheck: 265b8b62 run = FAIL perf only (longTaskMax 5307 vs live 2938; tasks>200 84 new vs 99 live; buổi 2837 vs 3078); b8f2bd02 run = FAIL perf
  (longTaskMax 5356 > 5000, live 4674) + G3 kit-conform «tutorial: 1 intro pages» once — G3 re-run standalone 2/2 PASS on LIVE and fix alike (flaky).
  The box swings (F-KHOST perf notes: max task 1955…6670 on LIVE alone). Two later runs were lost to container restarts → F-QC2 pre-land check.
- Ghost-net count in a long life: ask s22 pre-land life to print KIT_GHOST_R / KIT_GHOST_TAP / KIT_GHOST / KSZ_KEEP.

## Open / not this unit
- TWOTAP hand ×2, «kipgo» off-screen ×1 (s22t notes): other families, not touched.
- The ~120 Q mutation sites are not each patched (the one guard covers them); the repaint swallowers (jrbatch/jdfv) are untouched.

## HANDOVER (F-KHOST3 stops at RV READY 9d89882691; reviewer F-RV8 restacks)
- Branch review/f-khost3; source delta = dev/build/jksize.js (kszLiveSnap3/kszLiveKeep3, kszShownMark/kszShownGhost), dev/build/jk4.js (kdrGhostNow:
  render hook + window-capture tap guard; kdrGhost net in the 1.5 s watch), dev/build/jbal2.js (BAL.kitReach.ghostMs), dev/test/ksz-keep-scan.js,
  KIT.md §32.8b KEEP RULE + §32.5d GHOST, KIT_REQUESTS FYI. Restack = rebase + `bash dev/site/build_site.sh` (index.html / sw.js conflicts: take LIVE, rebuild).
- Repro tools: scan `CTM_ROOT=<root> SAVE=<flight2-s22r nohit-xu-tri-dump-full.json> node dev/test/ksz-keep-scan.js 452x1158h,755x1000,1180x820`
  (paths R/H/W/G/T; KSK_ONLY, KSK_SHOT for pixel compare); real-touch khrv.js = handover branch dev/handover/robot/F-KHOST-RV/khrv.js (SAVE= dumps).
- Open: quickcheck perf gate (noise suspected, not proven) → F-QC2; ghost-net count in a long life → s22 pre-land life; khost-reach (3e) 3/4 FAIL
  pre-existing on LIVE 2f27bb49 (LB-1) → Foreman B; TWOTAP hand / kipgo off-screen = other families.
