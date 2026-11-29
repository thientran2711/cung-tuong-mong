# E-PIN-RECIPE — resume a life on its OLD build after LIVE moved (E-FS2, 29/11 03:05Z; works: life 4 resumed b901, save 245277/245277 chars, hash identical)
Why: robot auto-pin rt-serve-build.sh exits 128 → BUILD MISMATCH hard-stop on a mid-life reload once Pages moves (every life longer than ~1–2 h is exposed).
1) cd INTO your repo clone, then: bash <harness>/dev/test/rt-serve-build.sh --b <build id b> <port> <dir>   (first run ~3–4 min: git fetch + walk to the main commit; cached in /home/user/wt/rt-build-cache.txt).
2) The server the script starts DIES with the script. Start a durable one serving <dir>: python3 -m http.server <port> — run it as a harness background task (E-FS6: setsid processes got killed under container idle), or setsid nohup as fallback.
3) Resume the same life: node dev/test/robot-rt.js http://localhost:<port>/ <out> dev=<dev> bot=<bot> seed=<seed> life=<id> resume=1 pin=0   (same out dir). Expect «RESUME: save restored on http://localhost:<port>».
HYGIENE: kill the until-loop wrapper (parent bash) BEFORE the robot, else it respawns and several robots share one profile.
Flag such lives «pinned old build» in results. New lives still go on newest LIVE.
