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
