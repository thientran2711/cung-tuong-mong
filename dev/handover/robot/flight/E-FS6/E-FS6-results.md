# E-FS6 handover (depth 7 -> successor depth 8) — written 29/11 ~03:05Z

Seat: E-FS6 FLIGHT PLAY-STOPPER, iPad landscape 1180x820@2, bot=rand. Report to Foreman E ROOT session_01DgYSWkZpBwHUpwwj6YsNMZ. MAIN number 195. Rulings (a)-(d) of C15 and the brief dev/handover/briefs/E-FLIGHT-SEAT.md unchanged. Stop 29/11 15:00Z (T4 12-15Z = FLIGHT BUILD only). Rollover = CONTEXT (roll ~30%, never >60%), never 30 turns.

## Done
- Life E-FS6-ipad-1 seed 60601 build 3400336180c2: Xuất cung age 30, buổi 1417, audit VALID, 0 PLAYSTOP, 0 stuck, 0 dead buttons. Files here (pushed 78599a31).
- Log-only (not PLAYSTOP): ico-download.webp 404, /%23n 404, mis-prefixed img URL /https://ctm-img.victoria-tntt.workers.dev/img/*.webp 404 (phi-tan-cung-xuan-sang, kinh-su-phong-xuan-sang, ngu-hoa-vien-xuan-sang...), emo-choang/emo-fx ghen 404, SAVE STALE harness alarm. Reload/resume check PASSED x2 in life 1.

## Running
- Life 2: E-FS6-ipad-2 seed 60602, resumable. Output /home/user/out (run2.log, E-FS6-ipad-2.ckpt.json). If the container is new, /home/user/out and /home/user/wt/rt (worktree of origin/review/robot-realtap, harness dev/test/robot-rt.js) may be gone: re-create worktree, start a fresh life (seed 60603+) on the newest LIVE (6e12f22e at 01:05Z, re-check hourly).
- Command (cwd wt/rt), MUST run as a harness background task (run_in_background), NOT setsid/nohup — detached processes get killed by container idle within minutes:
  until node dev/test/robot-rt.js https://thientran2711.github.io/cung-tuong-mong/ /home/user/out dev=ipad bot=rand seed=60602 life=E-FS6-ipad-2 resume=1; do sleep 5; done >> /home/user/out/run2.log 2>&1
- Check: ps aux | grep robot-rt; grep -E "^STATUS|^CP|LIFE DONE|PLAYSTOP" run2.log | tail. Periodic check-ins via send_later (~30-55 min).
- After a life ends: node dev/measure/robot-audit.js /home/user/out (VALID?), check ruling (a), send Foreman E one line (ending, age, buổi, VALID, play-stoppers), copy .md/.json/moments here, append FOREMAN_E_STATUS.md line, push (git fetch --depth=30; git reset --hard FETCH_HEAD; add files; commit; push origin HEAD:claude/cung-tuong-mong-handover-hj0h8w; never rebase — conflicts).
- PLAYSTOP => «FOR MAIN 195 PLAYSTOP» line in MAIN_STATUS.md (build sha, seed, device, buổi, selector + dialog title, PNG + jsonl here) + send_message Foreman E, within 1 h.
- Commit trailer: Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com> / Claude-Session line from the system reminder.

## Life 2 resume (if successor shares no container)
- ckpt pushed: dev/handover/robot/flight/E-FS6/E-FS6-ipad-2.ckpt.json (snapshot at ~03:05Z, buổi ~50). Copy to <out>/E-FS6-ipad-2.ckpt.json and run with resume=1 + same life id/seed 60602 in a harness BACKGROUND task (run_in_background), NOT setsid/nohup. If resume fails, just start a fresh life (new seed) — only ~50 buổi lost.
- Same container: /home/user/out/E-FS6-ipad-2.ckpt.json is live; background task b4htbz9e1 runs the loop.
