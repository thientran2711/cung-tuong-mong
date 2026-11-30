# PROGRESS review/f-khost (F-KHOST, PLAYSTOP host cover, flight build 64444069)
Fault: ?khost=1 Fold COVER (412x1058 / 452x1158 → 1180x820 frame rotated): s22m «Lễ Phật đản» (`dlg kpsc kpanel kdreach`, options y 1292+ of 820),
«Nghỉ ngơi» + F-OFFLINE-QA2 maid lives (`dlg kpsc kipdlg kpanel`, options below the frame, guard never fired). Fix in the ONE kit guard KIT 32.5d (jk4).
Root cause (4 holes in kitDlgReach after 9ecf9ab0): (a) .kdreach made #mb the scroller but never bounded the dialog → a dialog grown past the frame
kept #mb growing, nothing scrolled; (b) no second step when .kdreach itself fails; (c) the talk-stage skip (.kstalk .opts.khand) held forever, also
on a stripped stage (no .kstage) → guard never fired; (d) a dialog wholly off screen counted as healthy; a never-ending finite animation postponed forever.
Fix: jk4 kitDlgReachOk / kitDlgReach + #kit-dlg-reach CSS; BAL.kitReach.animMs (jbal2); KIT.md §32.5d «Host cover».
Tests: dev/test/kpanel-reach.js (host mode, (3d) (3e), phase S scan), dev/test/khost-reach.js. Results in dev/handover/reports/F-KHOST.md (handover branch).
Harness note: Chromium passes a page wheel delta to the rotated frame UNROTATED; rt-khost.js rotates it (-dy,dx) → its wheel scrolls nothing.
