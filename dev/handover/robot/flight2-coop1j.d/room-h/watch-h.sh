#!/bin/bash
# watcher for room g: pid+port every ~60s, relaunch resume=1 on death, exit on seat stall (15 min) or after 55 min
OUT=/home/user/wt/out-coop1j-h; PORT=8786; END=$(( $(date +%s) + 3300 ))
while [ $(date +%s) -lt $END ]; do
  PID=$(cat $OUT/runner.pid)
  if ! curl -s -o /dev/null -m 10 http://127.0.0.1:$PORT/index.html; then
    echo "$(date -u +%H:%MZ) SERVER DOWN → restart"; (cd /home/user/wt/coop1j-r22 && nohup bash dev/test/rt-serve-build.sh --b f65289b9d10b --t 2026-11-28T21:12Z $PORT >> /home/user/wt/serve-h.log 2>&1 &); sleep 30; fi
  if grep -q "ROOM DONE" $(ls -t $OUT/run*.log | head -1) 2>/dev/null && ! kill -0 $(cat $OUT/runner.pid) 2>/dev/null; then echo "ROOM DONE"; exit 0; fi
  if ! kill -0 $PID 2>/dev/null; then
    N=$(ls $OUT/run*.log | wc -l); N=$((N+1)); echo "$(date -u +%H:%MZ) RUNNER DEAD pid $PID → relaunch run$N resume=1"
    cd /home/user/wt/coop1j-r22; nohup node dev/test/robot-rt-coop.js http://127.0.0.1:$PORT/ $OUT host=ipad guest=fold kiep=50 seed=2026112599 tag=flight2-coop1j-h pin=1 trueReload=1 resume=1 room=XHBV > $OUT/run$N.log 2>&1 &
    echo $! > $OUT/runner.pid; sleep 60; continue; fi
  for s in host guest; do
    F=$(find $OUT -maxdepth 2 -path "*profile*" -prune -o -name "*$s*" -type f -mmin -15 -print 2>/dev/null | head -1)
    if [ -z "$F" ]; then echo "$(date -u +%H:%MZ) STALL seat $s no file change 15 min (pid $PID)"; exit 3; fi
  done
  sleep 60
done
echo "$(date -u +%H:%MZ) watcher 55 min done, pid $(cat $OUT/runner.pid) alive=$(kill -0 $(cat $OUT/runner.pid) 2>/dev/null && echo y || echo n)"
