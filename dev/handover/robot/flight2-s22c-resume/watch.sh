#!/usr/bin/env bash
# keep-alive: check runner pid + server port every 10 min for ~55 min; relaunch resume=1 if dead
END=$(( $(date +%s) + 3300 ))
while [ $(date +%s) -lt $END ]; do
  if ! pgrep -f "robot-rt.js.*flight2-s22c" >/dev/null; then
    cd /home/user/wt/rt && bash dev/test/rt-serve-build.sh 51a310e29619815fa01cb49db41d5b624f0b81ec 8767 >> /home/user/out/serve.log 2>&1 &
    sleep 20
    cd /home/user/wt/rt && setsid nohup node dev/test/robot-rt.js http://127.0.0.1:8767/ /home/user/out dev=cover bot=cautious seed=2026114592 life=flight2-s22c pick="Tĩnh dưỡng|Truyền thái y" resume=1 >> /home/user/out/run-a2.log 2>&1 &
    echo "$(date -u +%H:%MZ) relaunched" >> /home/user/out/watch.log
  fi
  sleep 600
done
