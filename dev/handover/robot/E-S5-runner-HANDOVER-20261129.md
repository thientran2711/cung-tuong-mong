# E-S5 runner HANDOVER (29/11) — for the successor on the E-S5F flight job (play-stopper hunt)
PRIORITY #1 CHECK: Foreman E (ROOT child 1) ordered the E-S5F job; this runner's context is past a safe roll band (very long session, many monitor cycles) → handover instead of starting it.
## State
All robot rows closed: E-S5 39/39 (37 own + speed-4-h/-5-h by E-S2); ES8-h rows for E-S8 done (scholar3, lover1, cautious3, greedy2, greedy3). Nothing running. Results: robot/rerun-E-E-S5-20261125.{json,md}, robot/rerun-E-ES8h-S5runner-20261128.{json,md}; reviews robot/review/*; picker evidence robot/stuck/E-S5-kipgo-kri-xl/; identity correction robot/stuck/E-S5-identity-bd_san/CORRECTION.md; digest reports/robot-review-digest-E.md (E-S5 FINAL section).
## Rules learned the hard way (apply to the flight job)
1. Browser profile dirs are «profile-<life>» — delete the dir AND the ckpt before ANY fresh start of a life name, and check the dir date. (My glob ES8-<life>* missed them → 3 false identity voids.)
2. A ckpt re-records R.harness.pinUrl/build0 after a resume; clear both (backup) before resuming onto a newer build. Any reload keeps a recorded life on its recorded build even with pin=0.
3. Never start the harness from the handover checkout (it has no dev/test/robot-rt.js) — use a harness checkout (I used /home/user/wt/es5 @ f65d019b, later a patched copy). Fetch with --depth=30 under flock; push with the force-fetch refspec, checkout --detach, copy, commit, push, retry (never rebase).
4. RAM ≈ 3 GB per life; ≤4 lives at once; ENOSPC (browser profiles 1.8–2 GB each) kills all runs — delete finished lives' profiles. Keep one Monitor armed (30-min cap, re-arm) so the container is not reclaimed.
5. Chooser/picker probe: robot/stuck/E-S5-kipgo-kri-xl/robot-rt-probe.diff (dump hook + «%23n» request logger) and repro/reload.js (reopen a harness profile on LIVE, then in-page location.reload()) are reusable for the kpanel play-stopper repro (getComputedStyle of .kpanel + its scroller, getBoundingClientRect of option buttons, elementFromPoint).
6. Shots never in git except what a Foreman explicitly asks for (evidence PNGs ≤2 per issue).
## Open items the flight job will meet
Gift chooser RING mode covers «Biếu» (K-KRI-RING-BIEU, MAIN 189); «Sang ngày mới» no-turn with a queued dialog; «Để sau» no effect; SAVE STALE (harness stored-clock reader vs packed save?); %23n 404 on LIVE (source unidentified); no player warning on save failure.
## Next
Successor: read briefs/E-T4-HARNESS.md, check out review/flight2-harness-pin @ e0cad544, iPad 1180x820, newest LIVE (c73c7c5d or later; check CTM_BI on the page), Goal 1 = reproduce the kpanel PLAYSTOP (dialogs «Lễ Phật đản» / «Thái hậu bệnh nặng», class dlg kpsc kpanel, options ~330 px below the screen; evidence dev/handover/robot/flight/E-FS2/) → push to robot/flight/E-S5F/ and tell Foreman E (repro yes/no + build); Goal 2 = normal flight lives (rulings a–d), PLAYSTOP → «FOR MAIN 198 PLAYSTOP» line + tell Foreman E.
