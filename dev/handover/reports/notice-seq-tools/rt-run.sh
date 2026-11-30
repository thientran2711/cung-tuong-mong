#!/bin/bash
# run.sh <tag> <url> <dev> : one robot life with the notice recorder
SP=/tmp/claude-0/-home-user-cung-tuong-mong/9eaaf875-1832-5e1c-9f8f-fdf0e3de1fca/scratchpad; T=$1; mkdir -p $SP/rt/$T; rm -f $SP/rt/$T/notice.jsonl
cd /home/user/wt/dnf; RT_NOSHOT=1 RT_NOTICE=$SP/rt/$T/notice.jsonl node -r $SP/tools/rt-notice-preload.js dev/test/robot-rt.js "$2" $SP/rt/$T dev=$3 bot=sens seed=7 life=$T slice=${SLICE:-200} > $SP/rt/$T/out.log 2>&1; echo "$T exit $?" >> $SP/rt/done.txt
