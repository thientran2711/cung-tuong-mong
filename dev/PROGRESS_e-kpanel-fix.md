# PROGRESS review/e-kpanel-fix (E-KPANEL-FIX, PLAY-STOPPER, kit) — FOR KK83
Bug: world-card dialogs (Lễ Phật đản / Thái hậu bệnh nặng / Cấm cung giới nghiêm) rendered `dlg kpsc [kgiftdlg] kpanel` without fit classes → options below the screen, no scroll, no ✕ (E-FS2 dumps).
Lead check (LIVE c73c7c5d, 1180x820): kgiftdlg DOES leak (giftpick → ✕ → wc-thb-001 card carries kgiftdlg) but is NOT causal (with the E-FS2 class list forced, #mb still scrolls; the Phật đản dump has no kgiftdlg). The common factor is that the fit classes are missing AND the body does not scroll. Candidate path: jksize kitFrameLive3 strip + kszLiveReset3 before s0 + an inner wrapper returning without a rebuild (jdayq hold). Not reproduced end to end.
Fix: (1) jgift.js clears kgiftdlg before every paint. (2) KIT 32.5d kitDlgReach guard in jk4.js (.kdreach makes #mb the scroller when an option can't be reached). KIT.md §32.5d.
Test: dev/test/kpanel-reach.js (PASS 1180x820 + 755x1000; MUTATE both parts → FAIL).
