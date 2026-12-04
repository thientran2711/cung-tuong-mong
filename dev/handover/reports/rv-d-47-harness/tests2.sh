#!/bin/bash
# usage: tests2.sh <worktree> <tag>
W=$1; T=$2; cd $W
for t in face-pace face-pace-3 face-pace-4 face-pace-5 relshow-rt one-core-guard one-core-bind tell-face deed-duc-face; do
 [ -f dev/test/$t.js ] || { echo "$T $t MISSING"; continue; }
 s=$(date +%s); case $t in face-pace|face-pace-3|face-pace-4|face-pace-5) a=.;; relshow-rt) a=index.html;; *) a=;; esac
 timeout 1200 node dev/test/$t.js $a > <wt>/rv47-scr/t-$T-$t.log 2>&1; e=$?
 echo "$T $t exit $e $(( $(date +%s)-s ))s :: $(grep -v '^\s*$' <wt>/rv47-scr/t-$T-$t.log | tail -1 | cut -c1-150)"
done
for sc in face-pace-scan face-pace-5-scan; do [ -f dev/test/$sc.py ] || continue; python3 dev/test/$sc.py > <wt>/rv47-scr/t-$T-$sc.log 2>&1; echo "$T $sc exit $? :: $(tail -2 <wt>/rv47-scr/t-$T-$sc.log | tr '\n' ' ' | cut -c1-200)"; done
