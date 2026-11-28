#!/usr/bin/env bash
# relaunch s22c: serve pinned build, resume runner, watcher
cd /home/user/wt/rt
NS=51a310e29619815fa01cb49db41d5b624f0b81ec
(setsid nohup bash dev/test/rt-serve-build.sh $NS 8767 > /home/user/out/serve-r.log 2>&1 &)
sleep 20
R=""; [ -f /home/user/out/flight2-s22c.ckpt.json ] && R="resume=1"
(setsid nohup node dev/test/robot-rt.js http://127.0.0.1:8767/ /home/user/out dev=cover bot=cautious seed=2026114592 life=flight2-s22c pick="Tĩnh dưỡng|Truyền thái y" $R >> /home/user/out/run-c-$(date +%H%M).log 2>&1 &)
(cd /home/user/out && setsid nohup bash watch.sh >/dev/null 2>&1 &)
sleep 30; pgrep -af "robot-rt|watch.sh" | cut -c1-60
