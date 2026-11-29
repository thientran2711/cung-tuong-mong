# E-S4F — flight play-stopper seat (iPad Pro landscape 1366x1024@2, style bold = rebel/greedy)
Runner: session_01DgYSWpN3dDzQf4UbZcWfrP (E-S4 runner, re-tasked 28/11 21:00Z by Foreman E C15; now reports to C16 session_01DgYSWm3SbNhEFhKYNbwCkJ). Brief: dev/handover/briefs/E-FLIGHT-SEAT.md + C15 rulings a–d (unplayed debut board = INVALID; SAVE STALE on CTMZ save = harness false alarm; kipgo / 404 / «Ban hoa» b1 known families = log only; PLAYSTOP only for what a real player hits).
## Setup (honest)
- Harness review/robot-realtap f65d019bb, real taps (jsClicks 0), LOCAL unpushed one-line patch: env RT_VP=1366x1024 overrides the iPad viewport (1180x820); RT_DSF=2. Nothing else changed.
- LIVE github.io unpinned; lives crash→resume with patch_build0 (clears pinUrl, rewrites build0, «mixed build» flag). 2 slots (a, b), lives restart sequentially until 29/11 15:00Z; origins rotate pf/pt_hai · pf/pt_tang · thd/thd_tho · pf/pt_su.
- Pace ≈100–150 buổi/h per slot on this viewport: a full life (2 000–3 000 buổi) takes 15–30 h → most lives will NOT finish before the deadline; play-stoppers are reported from the running logs.
## Lives
| life | origin/road | seed | started | state (00:00Z 29/11) | builds | play-stoppers |
|---|---|---|---|---|---|---|
| E-S4F-a1 | pf/pt_hai | 3605739418 | 28/11 21:00Z | running, buổi ≈500 year 4 | 64c74245 (LIVE moved to 6df77f90 ~22:30Z; not reloaded yet) | none yet |
| E-S4F-b1 | pf/pt_su | 1432481755 | 28/11 21:00Z | running, buổi ≈550 year 4 | 64c74245 | none yet |
## Play-stoppers found
(none so far; each will be listed here with build sha, seed, device, buổi, selector + dialog title and PNG/jsonl path, and mirrored as «FOR MAIN 192 PLAYSTOP» in MAIN_STATUS.md within 1 h)
## Notes
- SAVE STALE rows («stored clock unreadable») ignored per C15 ruling b.
