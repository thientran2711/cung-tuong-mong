# flight2-s16f HANDOVER (s16 #3, ctx ~50%, roll) — 11/29 00:45Z
Life: flight2-s16f | iPad 1180x820 | bot=bold | seed 2026112587 | no pick
Build pin: main 06f1c98a, CTM_BI b 66feb9cc6a7c t 2026-11-28T15:49Z; pin server port 8865 (8700 + parseInt(b[0:6]+t digits[-4:],16) % 250).
Harness: review/robot-realtap-live-r22c 795f87ec WITH dev/build (sparse worktree /home/user/wt/rt2: /dev/test /dev/measure /dev/build /dev/kit).
State at ckpt 00:40:20Z: buoi ~850 (year 7), bugs 2 (two-tap hand «Ra Du do»; two-tap plaque «Tro chuyen voi cung nu»), stuck 0, dead 0, passed Dien tuyen (no Ban hoa). Runner STOPPED cleanly after ckpt; life frozen.
Ckpt: dev/handover/robot/flight2-s16f-ckpt/flight2-s16f.ckpt.json (+ json/md/moments). Put the 4 files in <out>/ as flight2-s16f.*.
Resume: from the main repo dir `bash <rt2>/dev/test/rt-serve-build.sh --b 66feb9cc6a7c --t 2026-11-28T15:49Z 8865` (wait for self-check OK), then
  cd <rt2> && setsid nohup node dev/test/robot-rt.js http://127.0.0.1:8865/ <out> dev=ipad bot=bold seed=2026112587 life=flight2-s16f pin=1 resume=1 > <out>/run.log 2>&1 &
Expect «RESUME: ... content identical». Else stop and report; never start fresh.
Lessons: (1) container freezes whenever the session is idle → run a watcher as a run_in_background Bash (≤50 min, then restart) + send_later self-wake every ~20 min; (2) fresh start needs the pinned URL (8865) as <url>, not a dummy port; (3) ping the foreman named in the last message (child 6 = session_01UV1SzkGCkvEATWNdhrfrrJ); (4) PLAYSTOP/BANHOA lines appended at END of FOREMAN_F_STATUS.md on the handover branch (OK by F c4); (5) leading-slash image 404s seen only 3x in console, never visible.
At LIFE DONE: copy json/md/moments/bugs to dev/handover/robot/ on review/flight2-s16, node dev/measure/robot-audit.js → -audit.md, push, send «LIFE DONE flight2-s16f <ending> <age> VALID/INVALID <sha>».
