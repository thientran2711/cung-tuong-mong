#!/bin/bash
# usage: tests.sh <worktree> <tag>
W=$1; T=$2; cd $W
for t in face-pace face-pace-3 face-pace-4 relshow-rt one-core-guard one-core-bind tell-face deed-duc-face; do
 [ -f dev/test/$t.js ] || { echo "$T $t MISSING"; continue; }
 s=$(date +%s); case $t in face-pace|face-pace-3|face-pace-4) a=.;; relshow-rt) a=index.html;; *) a=;; esac
 timeout 900 node dev/test/$t.js $a > /home/user/wt/rv46-scr/t-$T-$t.log 2>&1; e=$?
 echo "$T $t exit $e $(( $(date +%s)-s ))s :: $(tail -1 /home/user/wt/rv46-scr/t-$T-$t.log | cut -c1-150)"
done
s=$(date +%s); python3 dev/test/face-pace-scan.py > /home/user/wt/rv46-scr/t-$T-scan.log 2>&1; echo "$T scan exit $? :: $(tail -2 /home/user/wt/rv46-scr/t-$T-scan.log | tr '\n' ' ' | cut -c1-200)"
