# flight2-s16d HANDOVER (s16 #2, depth 2, ctx ~37% > roll point) — 11/28 16:30Z
Life: flight2-s16d | iPad 1180x820 | bot=bold | seed 2026112569 | pick="Tĩnh dưỡng|Truyền thái y"
Build pin: LIVE main 18003079, CTM_BI b 8af7b3429f38 (t 2026-11-27T21:15Z, s 5fb13d60+); harness review/robot-realtap-live-r22c 795f87ec WITH dev/build (worktree /home/user/wt/rt2).
State at FINAL ckpt 16:29:47Z: buoi 2575, bugs 24, stuck 0, dead 0. Runner STOPPED cleanly (killed after ckpt); life frozen. Save packed (CTMZ); read with rt-save.js state().
Ckpt: dev/handover/robot/flight2-s16d-ckpt/flight2-s16d.ckpt.json (1.6MB; origin http://127.0.0.1:8813; the pin server picks port 8700+b%250 itself, 8813 for this b). Profile NOT in git: resume restores from ckpt.
Resume (successor box): put ckpt in <out>/ ; serve: from main repo dir `bash <rt2>/dev/test/rt-serve-build.sh --b 8af7b3429f38 --t 2026-11-27T21:15Z 8813` (slow first walk ~8 min; wait for self-check OK and CTM_BI b); then
  cd <rt2> && setsid nohup node dev/test/robot-rt.js http://127.0.0.1:8933/ <out> dev=ipad bot=bold seed=2026112569 life=flight2-s16d 'pick=Tĩnh dưỡng|Truyền thái y' pin=1 resume=1 > <out>/run.log 2>&1 &
Expect «RESUME: save restored … content identical». If the save is not identical or life differs → stop, report; never start fresh.
Lessons: (1) pinned port must answer BEFORE launch (pre-serve with --t) or the harness' own spawn walks slowly and the loop piles up servers; (2) do not pkill chrome while runner is starting; (3) run lives with setsid nohup, check pid + port each ping.
Bugs so far: dev/handover/robot/flight2-s16d-bugs.md. Illness scan: not yet done on moments (4 illness-word lines at buoi 123; grep moments for bệnh/ốm/thái y/Tĩnh dưỡng at the end).
At LIFE DONE: node dev/measure/robot-audit.js (handover branch) → -audit.md, push on review/flight2-s16, send «LIFE DONE flight2-s16d …».

## s16 #3 END — 11/28 18:35Z
FLIGHT-SWITCH (not LIFE DONE): stopped by order of F c4 (MAIN 190). Resumed twice from ckpt (content identical each time, hashes a53da201, 6dce662c, 5b309ccb, f3ea4f10). Last ckpt buoi ~2700, year 19, bugs 24, stuck 0, dead 0. Idle kill: container froze whenever the session was idle; a run_in_background watcher kept it alive.
Resume command and pin: see s16 #2 END above (b 8af7b3429f38, t 2026-11-27T21:15Z, harness 795f87ec).
