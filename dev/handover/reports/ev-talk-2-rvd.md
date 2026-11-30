# EV-TALK-2 × RV-D-4 (FOREMAN D c1 session_01964izC8mKHjvakAiCM5vDZ, 21:14Z) — review/ev-talk-2
PRIORITY #1 CHECK: RV-D-4 FAIL on 37519e27 (kit-side only, caller OK) | #1 BLOCKING K-TALK-LOG-Z filed to B by Foreman D | jktalk.js T.full → kitDlgBox inline z 4 vs .ktalk-sb z 6 (kit-talk-at ad8ae6d4).

## #2 done — the check (test only), commit f4614be9
`dev/test/dlgs-play.js` two-box mode, right after «Xem thêm» opens (the test first waits out a fresh test life's day-title curtain #kdaytc): for every visible speech box whose centre lies inside the log's rect, `elementFromPoint` at that centre must be inside `.ktalk-full`; every log entry `.ktalk-b` centre must hit that same entry. One `ok` per scene: ««Xem thêm» log on top of the speech boxes».

FAILs on 37519e27 as required (STUB_CDN=1, DLGS_ONLY=j68:j68c-day-001,j7:doll, Fold + iPad → FAILED 4 / pass 118):
- Fold: `box ktk-l over log (kdw on)`, `entry 3 hit speech box`, `entry 4 hit speech box`; z = log 4, boxes auto (stacked in .ktalk z 6)
- iPad: `box ktk-l over log`, `box ktk-r over log`, `entry 1 hit speech box`, `entry 5 hit speech box`

## NEXT
Wait for B «KIT READY K-TALK-LOG-Z <sha>» (or new LIVE if lb1-7 lands first) → merge → rebuild (offline) → rerun one-unit-per-family 510 + kit-talk-ring + this check (PASS) → «SSK review/ev-talk-2 <sha>» to FOREMAN D + FOREMAN_D_STATUS line.
