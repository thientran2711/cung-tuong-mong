#!/bin/bash
# 4 robot lives (fix/LIVE x Fold/iPad) with the notice recorder; seed 7
cd /home/user/wt/nf; R=/home/user/wt/nf-rt; rm -rf $R; mkdir -p $R
run(){ O=$R/$1; mkdir -p $O; RT_NOSHOT=1 RT_NOTICE=$O/notice.jsonl timeout 3000 node -r /home/user/wt/nf-tools/rt-notice-preload.js dev/test/robot-rt.js "http://127.0.0.1:8732/$2" $O dev=$3 bot=sens seed=7 life=$1 slice=${SLICE:-160} > $O/out.log 2>&1; echo "$1 exit $?" >> $R/done.txt; }
run fixF index.html fold & run fixI index.html ipad & run liveF live-main.html fold & run liveI live-main.html ipad & wait
