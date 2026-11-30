#!/bin/bash
cd /home/user/cung-tuong-mong; R=/tmp/claude-0/-home-user-cung-tuong-mong/ce8f4fca-e929-5ad8-9d95-ad1a126dc301/scratchpad/rt; mkdir -p $R
run(){ O=$R/$1; mkdir -p $O; rm -f $O/notice.jsonl; RT_NOSHOT=1 RT_NOTICE=$O/notice.jsonl timeout 4800 node -r /tmp/claude-0/-home-user-cung-tuong-mong/ce8f4fca-e929-5ad8-9d95-ad1a126dc301/scratchpad/tools/rt-notice-preload.js dev/test/robot-rt.js "http://127.0.0.1:8732/index.html" $O dev=$2 bot=sens seed=$3 life=$1 slice=${SLICE:-300} > $O/out.log 2>&1; echo "$1 exit $?" >> $R/done.txt; }
run F7 fold 7 & run F11 fold 11 & run I7 ipad 7 & run I11 ipad 11 & wait
