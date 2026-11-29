#!/bin/bash
# kills a life's node when its run log AND moments are silent > 720 s → until-loop resumes it in a FRESH browser (avoid harness self-reload boot stall, E c2)
cd /home/user/out-f2
while true; do for lg in run-*.log; do L=${lg#run-}; L=${L%.log}; m=$L-moments.md; now=$(date +%s); a=$(( now - $(stat -c %Y $lg) )); b=$(( now - $(stat -c %Y $m 2>/dev/null || echo $now) )); pid=$(pgrep -f "node dev/test/robot-rt.js .* life=$L " | head -1); if [ -n "$pid" ] && [ $a -gt 720 ] && [ $b -gt 720 ]; then echo "$(date -u +%H:%MZ) WATCHDOG kill $L pid $pid (log ${a}s moments ${b}s silent) → fresh-browser resume" | tee -a watchdog.log; kill $pid; fi; done; sleep 60; done
