# flight2-s25a seat handover (s25 #1 session_01UV1SzkKnZQMdUZqEqX5KTW, depth 7, START_CTX ~1%, rolled at ~25% context 03:25Z)
PRIORITY #1 CHECK: brief briefs/F-SEAT-s25a.md; BANHOA tally + RECHECK lines in FOREMAN_F_STATUS; review/flight2-s25 records.
Foreman now: F c7 session_01UV1SzmDkhLKk8fUDrKq58Z (report to this id, never @parent). Foreman opens the successor.

## State 03:25Z
- Life flight2-s25e (iPad cautious seed 2026116603, main 6e12f22e build b d7d5fa351a4d t 2026-11-28T23:14Z) — buổi 514, year 4, rank 1, promo 44 seen / 11 picked (all by decree), stuck 0, dead 0, bugs 4:
  two-tap hand «Trò chuyện với Tú nữ Dư Hàm Yên» not lifted; item pick grid «kipgo» confirm off-screen after 8 scrolls; two-tap plaque «Trò chuyện với cung nữ · Tốn 1 khắc» «Chọn» does nothing; **tab crashed (Page crashed) at buổi 463 (03:05Z)** — happened while 5 Chromium lives ran together (13.4 of 16 GB used); runner auto-relaunched resume=1 (pid 22330) and continued. Probably memory pressure from my extra lives, NOT proven game bug. NOT yet logged as PLAYSTOP (told c7 as candidate).
- Runner: `cd /home/user/wt/rt && setsid nohup node dev/test/robot-rt.js http://127.0.0.1:8767/ /home/user/out dev=ipad bot=cautious seed=2026116603 life=flight2-s25e pick="Tĩnh dưỡng|Truyền thái y" resume=1 >> /home/user/out/run-e2.log 2>&1 &` (out dir /home/user/out, profile kept). Server main build: `bash /home/user/wt/rt/dev/test/rt-serve-build.sh 6e12f22e04f7b45dc6673deb3eee06a49d388b31 8767`. Keep-alive: /home/user/out/watch.sh (retargeted to s25e; 5-min checks, 55 min; re-run in background). Build cache /home/user/wt/rt-build-cache.txt already holds G2 (48ab1c96e6bc → 0d7c87e6) and keep4 (316b836afeda → edcf8a5f). Containers die when idle (container files may be gone for a successor: then resume is impossible → start a new life on the newest LIVE/FLIGHT BUILD).
- At LIFE DONE: copy flight2-s25e.json/.md/-moments.md to dev/handover/robot/ (worktree /home/user/wt/s25 on review/flight2-s25), write -bugs.md, `node dev/measure/robot-audit.js … > -audit.md`, push ×4, send «LIFE DONE flight2-s25e …» to the foreman. Tally/status lines: worktree /home/user/wt/s25h (handover branch), fetch+reset+append+push ×5.
- /home/user/out/nextlife.sh + driver.sh = retry-chain helpers for Ban hoa lives.

## Findings so far (all in FOREMAN_F_STATUS + review/flight2-s25)
- BANHOA main 6e12f22e: 4 FAIL (seeds 2026112603/3603/4603/5603) then s25e PASS. G2 0d7c87e6 (has KEEP4 BAL retune jbal2 npcMini.base 2): 2 PASS (2026119603, 2026119623) / 2 FAIL (2026112603, 2026119613); keep4 edcf8a5f seed 2026112603 PASS but different origin (seed→origin depends on build). No odds word on any audition card.
- Console 404 «/https://ctm-img…» leading slash every life (phi-tan-cung-xuan-sang, ngu-hoa-vien-xuan-sang, ngu-thu-phong-xuan-sang).
- Not seen: illness dialog/cure road, demotion (rank 0→1 yr1), NO-TURN, «Chờ tin» softlock.
- rt-serve-build.sh --b walks MAIN only: a branch build pins hang (fetch --deepen) unless its «b t sha» line is added to /home/user/wt/rt-build-cache.txt first. Stale .git/shallow.lock after killed fetch blocks later fetches → rm it when no git fetch runs.

## Open orders from c7
- Report «BANHOA RECHECK» + summary: DONE. Keep s25e alive: ongoing. Hourly ping to c7 due ~04:20Z.
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217; repeated by the owner 16/11 09:20Z — she is tired of reminding)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 25 % of the window, and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 25 % of the window, ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
