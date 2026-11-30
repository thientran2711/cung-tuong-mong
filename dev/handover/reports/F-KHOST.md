# F-KHOST report — host-cover kpanel options unreachable (PLAYSTOP, flight build 64444069)
PRIORITY #1 CHECK: OD 0 (khost/khideout/kdreach) | main 9ecf9ab0 = E kpanel fix KIT 32.5d kitDlgReach (jk4) — REUSED and extended, no new part | review/* review/flight2-harness-khost a54cdf02 (robot host adapter, reused for the repro recipe), review/flight2-s22 1a4d07e5 (evidence dumps) | claims F-KHOST = Foreman F c3 13:24Z
KIT CHECK: reuses kpanel + the KIT 32.5d reach guard (kitDlgReachOk / kitDlgReach / #kit-dlg-reach); no new chip/row/frame/button.
START_CTX ~6 % (rollover not reached).
Branch: review/f-khost, commit ef7256ed (base LIVE 64444069). Lands ALONE as PLAYSTOP after an independent BIG review.

## Root cause (why 9ecf9ab0 did not save the host cover)
The 32.5d guard had four holes; the host cover (1180x820 frame scaled 0.55 + rotated 90°, isMobile) hit two of them:
(a) s22m «Lễ Phật đản» `dlg kpsc kpanel kdreach`, options y 1292–1704 of 820: the guard DID fire, but `.kdreach` only made #mb the flex scroller —
    it never bounded the dialog. A dialog grown past the frame (cap lost with the fit classes) keeps #mb growing → nothing scrolls.
(b) no second step when `.kdreach` itself fails.
(c) s22m «Nghỉ ngơi» + F-OFFLINE-QA2 maid lives `dlg kpsc kipdlg kpanel` (no `.kdreach`: the guard never fired): KK83 skips a talk-stage hand
    (`.kstalk .opts.khand`, «dealt after the lines») FOREVER — also when the stage was stripped (no `.kstage`), i.e. the hand will never be dealt.
    (`khideout` on the cards is the hidden-outcome mark, not «not dealt».)
(d) a dialog with pressable options wholly off screen returned «healthy»; a finite option animation that never ends postponed the guard forever.
Underlying layout strip (jksize kszLiveReset3 before an inner showModal that returns without a rebuild, E's note) is NOT changed (feature freeze);
the guard is the one guarantee, as 32.5d intends.

## Fix (one place: the kit guard, jk4 KIT 32.5d; KIT.md §32.5d «Host cover» paragraph)
- `.kdreach` bounds the dialog to the frame: max-height calc(100% - 16px), height auto, no transform/offset, centred — at #modal×5 specificity, above
  every layout rule (and above the frame hand's #modal×4 rules); option lists flow as one column in #mb (frame hand cards static; mounted hand `.khm` untouched).
- A second stable dead end on a `.kdreach` dialog → `.kdreach2` once: the whole dialog is the one scroller (same bound). Never more steps.
- Option wrappers out of the flow (position absolute/fixed, e.g. a stripped `.kstalk`) get `.kdrflow` → back in the flow.
- Talk-stage skip only while `.kstage` is on the dialog; a stripped stage = dead end; its held hand (`.khpre`) is released when the guard fires.
- Wholly off-screen dialog with pressable options = dead end; finite-animation wait capped at BAL.kitReach.animMs = 4000 (jbal2, law 4).
- Healthy dialogs untouched (same two-look stability rule as before).

## Tests (local build of review/f-khost vs LIVE 64444069 = MUTATE)
New: host mode in dev/test/kpanel-reach.js (?khost=1 / KPR_HOST: checks run inside #krotf, taps mapped through its transform) + two host-cover
dead ends (3d) unbounded dialog, (3e) stripped talk-stage hand + phase S (KPR_SCAN=1) world-card family scan; wrapper dev/test/khost-reach.js.
| run | LIVE 64444069 | review/f-khost |
|---|---|---|
| kpanel-reach host 452x1158 (cover) | 2 FAIL: (3d) 0/4, (3e) 0/4 | PASS 24/24 |
| kpanel-reach host 412x1058 (cover) | – | PASS |
| kpanel-reach host 390x844 (phone) | – | PASS 24/24 |
| kpanel-reach direct 755x1000 (Fold) + 1180x820 (iPad) | – | PASS 46/46 |
| kpanel-reach direct 1366x1024 (iPad Pro) | – | PASS 23/23 |
| kpanel-reach direct 390x844 | 10 FAIL (test setup: gift ✕ / card never shown in direct narrow portrait — same on LIVE, real phones run host) | same 10 setup FAIL; host 390 PASS |
| old saves (robot dumps nohit-nghi-ngoi-2 + nohit-le-phat-dan, host 452x1158) | – | load, healthy kstage hand, KIT_REACH 0, 0 page errors |
Family scan (law 11) — phase S, every world-card seed (WC_X.WC, 27 kinds incl. phat = «Lễ Phật đản»), normal + LONG text, host 452x1158, real wheel + tap:
| scan | dialogs | unreachable | guard fired | false positive |
|---|---|---|---|---|
| LIVE 64444069 | 152 | 6 | 0 | 0 |
| review/f-khost | 150 | 6 (the SAME 6) | 0 | 0 |
The 6 = su/wc-su-002, ngoai/wc-ngoai-001, tinh/wc-tinh-003 (normal + long): healthy `kdscroll kdper kdpall` cards, options 0/3–0/4 hit by a tap after the
wheel, while the guard's own geometry calls them reachable — PRE-EXISTING on LIVE, not caused or fixed here; not yet diagnosed (likely a layer over the
options or a sub-step of these three seeds). OPEN ITEM for Foreman F: one follow-up worker (repro: KPR_SCAN=1 KPR_SCAN_KIND=su,ngoai,tinh node
dev/test/kpanel-reach.js '<url>?khost=1' 452x1158). Direct Fold 755x1000 + iPad 1180x820 scan was still running at report time (results follow in the READY note if done).
30–32 seeds are not castable in a fresh life (no matching cast) — skipped, listed by the scan count.
Shots (not in git, reviewer may re-run with KPR_SHOT=<dir>): 3d/3e at 755x1000, 1180x820, 452x1158 host — dialog inside the frame, body scrolls, every option reached.

## Harness bug found (for the robot owner — not fixed here, harness only)
Chromium hands a PAGE wheel delta to the rotated #krotf frame UNROTATED (page dy → frame dy). review/flight2-harness-khost dev/test/lib/rt-khost.js
`wheel` sends (-dy, dx) → in host cover mode the robot's wheel scrolls NOTHING (measured: body scrollTop 0/615 over 8 wheels; unrotated: 300, 600).
So «nothing scrolls» in the robot dumps may partly be the adapter; the fix above holds either way. Fix: pass (dx, dy) as is.

## Open / not done
- The layout strip itself (jksize kszLiveReset3 + inner showModal hold) is left as is (feature freeze; guard covers it).
- No ✕ added to choice cards (a forced choice keeps no ✕); the way out is the options, now always reachable.

# ROUND 2 — review/f-khost2 d94ae1e7 (stacked on ef7256ed; answers RV FAIL ef7256ed)
PRIORITY #1 CHECK: OD 0 for touch/rotate scroll | main rot.js host layer (no touch handling) | review/* f-khost ef7256ed, flight2-harness-khost (rt-khost.js), flight2-s22 f9a188a6 (nohit-5) | claims F-KHOST (F c4)
## (1) ROOT — confirmed and fixed in ONE place
RV's finding reproduced with real CDP touch (dev/test/kpanel-reach.js host mode now swipes with Input.dispatchTouchEvent through #krotf's transform):
on the rotated cover host a finger swipe never scrolls (Chromium runs no native touch panning inside the 90°-rotated iframe). Fix = host layer
dev/site/rot.js (in-frame branch): while parent.__krot.rotated, a one-finger drag scrolls the nearest scroller under the finger that can still move
that way, on the finger's axis in frame coordinates (touch-action none / other-axis owners keep their drags; unrotated frames stay native).
Covers EVERY scroller of the game on the rotated host (dialogs, tabs, lists), not only #modal. KIT.md §32.5d «ROTATED-HOST TOUCH SCROLL».
| real-touch kpanel-reach, host 452x1158 | round 1 ef7256ed | round 2 d94ae1e7 |
|---|---|---|
| healthy world card (thb-001) A / B1 / B2 | FAIL 1/4 ×3 | PASS 4/4 |
| (3) E-FS2 / (3b) ipad-14 / (3e) stripped hand | FAIL 1/4 | PASS |
| (3d) unbounded dialog | FAIL 0/4 | PASS |
| total | 7 FAIL | PASS |
Round 2 final runs (d94ae1e7): real-touch host 452x1158 PASS, 412x1058 PASS, 390x844 PASS (48 ok); direct Fold 755x1000 + iPad 1180x820 (wheel) PASS 46/46 — unchanged.
Family scan S, real touch, host 452x1158, every world-card seed × normal+long: 152 dialogs (6 ring-presented, ring buttons hit; 30 seeds not castable), unreachable 0, guard fired 0, false positives 0
(round 1 same scan with the wheel: 6 «unreachable» = the ring-presented cards, test artefact).
## (2)(3) «Lễ Phật đản» healthy 2/4 + forced E-FS2 — covered by the root fix (scan S below includes kind phat with real touch). «Tin báo» kdtx forced
state: no repro script on any remote branch I can reach (khrv.js / F-KHOST-RV.md not found on origin) — same bounded .kdreach + touch path; RV to re-run khrv.js.
## The «6 kdscroll world cards» (su-002, ngoai-001, tinh-003) — NOT a dead end: these cards are presented as the KIT RING (jkring modalRing; the ring band
lies over #modal kring-held, kitRing.cur set); the panel under it is not the answer layer. Scan S now checks the ring's own buttons for them: hit by a tap
(host 452x1158: 6 ring-presented, ring buttons hit, unreachable 0).
## (5) way out — the way out of a forced choice card is its options, now reachable by touch everywhere. No ✕ added to forced choices: that would let
her skip events (game-rule change, law 16 «never change a working rule without asking») → decision for Foreman F / MAIN, not done here.
## (6) law 12 «Hoàng thượng» options moving on direct Fold/iPad when .kdreach fires — NOT reproduced here: replaying nohit-5 (f9a188a6) with the README
recipe opens «Bộ sưu tập», then no card (the event did not re-fire in my replay). rot.js does not act on Fold portrait / iPad (frame unrotated), and the
guard's rules only fire on a stable dead end. Needs RV's khrv.js SAVE run on d94ae1e7 for the before/after shots (khrv.js not on origin).
## harness: dev/test/lib/rt-khost.js wheel passes (dx,dy) unrotated (file brought from review/flight2-harness-khost; its robot-rt.js hook stays on that branch).

# PERF ROUND (MAIN 208 / F c7 30/11) — review/f-khost2-rb6 3725328669 (FF of LIVE 98d3566b)
PRIORITY #1 CHECK: measure = dev/tools/quickcheck.js step 3 (iPad 1180x820 host, CPU x4, 3 alternating runs, perfgate.json); reused as is (an instrumented copy only added counters, not committed).
Root cause found: the KIT 32.5d guard started a NEW 600 ms recheck chain from every look that had to wait, every showModal and every 1500 ms watch tick, so chains piled up while a dialog animated (probe: looks/s 2,3,4,5,5 -> 2,2,1,2,2; 19 -> 9 looks in 9 s; fire time unchanged).
Fix (jk4.js): ONE pending recheck (kdrLater) replaces the previous one; the watch skips while one is pending; a hidden / closed / replaced dialog cancels it (kdrStop). The guard only schedules looks, never holds a card / the queue / the turn. KIT.md 32.5d «GUARD TIMERS».
Not done: gating the guard to the host cover only — it is the soft-lock guard of every device (Fold / iPad direct too); removing it there brings back the dead ends. Counters show it is not in the buổi path.
Evidence: KIT_REACH fired 0 times in every timed buổi (6 new runs) and 0 times over the WHOLE perf life (3 new runs: 3 selection days + tabs + buổi). The slow runs (2 cards in the turn) happen on LIVE too: LIVE 4394 / 3181 ms, new 5444 ms.
quickcheck step 3, last two runs on LIVE 98d3566b (ms, tasks>200, max task):
| run | rb6 buổi | LIVE buổi | rb6 tasks | LIVE tasks | rb6 max | LIVE max |
| A1 | 2084 | 1827 | 46 | 33 | 2719 | 2115 |
| A2 | 2172 | 1908 | 39 | 40 | 1919 | 4233 |
| A3 | 1983 | 2647 | 31 | 88 | 2002 | 4090 |
| A median | 2084 | 1908 | 39 | 40 | 2002 | 4090 |
| B1 | 1664 | 3181 | 40 | 67 | 2944 | 6670 |
| B2 | 1920 | 1863 | 22 | 29 | 2160 | 1955 |
| B3 | 1936 | 1770 | 33 | 50 | 3560 | 3894 |
| B median | 1928 | 2476 | 28 | 59 | 2860 | 5282 |
Both QUICKCHECK PASS. Tests on the fix: kpanel-reach host 452x1158 (real CDP touch) PASS, direct 755x1000 + 1180x820 PASS, khost-reach PASS.

# HANDOVER for «BUOI-PERF» (MAIN 210, F c7 30/11 02:26Z) — F-KHOST rolls over (context near START+25 %), successor takes the job
Job (F c7 verbatim order in F c7's message): 5-run A/B of the buổi turn on CURRENT LIVE (quickcheck step 3, iPad CPU x4) with a per-turn trace; root cause in the 2-card buổi path; fix the family; 5-run A/B after; core gates + old save; branch review/buoi-perf on CURRENT LIVE; report sha + before/after table to F c7. Keep review/f-khost2-rb6 (3725328669) untouched.
Leads already measured (F-KHOST perf round, 8 quickcheck runs on 9b51ff5e / 98d3566b):
- Slow buổi = a turn that leaves 2 cards to close (bu.cards == 2 in quickcheck BUOI): LIVE 4394 ms (2 cards), LIVE 3181 ms, new 5444 ms (2 cards); all 0-card turns 1.4–2.2 s. Happens on LIVE as much as on any branch → a game-path cost, not a branch regression.
- Long tasks swing on LIVE alone: tasks>200 29…88 per run, max task 1955…6670 ms, same build, same box. playableMs (3 selection days) varies 16–182 s: the day-life length drives the long-task count.
- The KIT 32.5d reach guard is NOT in it: KIT_REACH = 0 in every timed buổi and over the whole perf life (instrumented copy).
Tools ready:
- Instrumented quickcheck copy recipe: in dev/tools/quickcheck.js add a console.warn hook in page() addInitScript and after `const lt=await g.evaluate(()=>window.__lt.slice());` log `KRALL ver bu.ms bu.cards tasks>200 maxTask`; run `node dev/tools/<copy>.js . <live index.html> --out <dir>` (step 3 only needs the built root; ~8–11 min for 3+3 runs). For the per-turn trace add a long-animation-frame observer (robot10-lag.js REAL_INIT has one with script attribution) and log Q card ids (Q[0].pid / .t) as BUOI closes them.
- PRIORITY #1 not yet done for this job: git grep origin/review/ag-deed-perf*, ag2-perf*, buoi-transition*, dev/measure/robot10-lag.js, dev/test/ag2perf-probe.js, PROGRESS files for past buổi-perf fixes.
