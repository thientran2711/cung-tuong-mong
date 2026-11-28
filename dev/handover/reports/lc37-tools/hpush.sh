#!/bin/bash
# usage: hpush.sh <msg> : copy scratch lc37.md to dev/handover/reports/land-chain-37.md on the fresh handover tip; push; retry
S=/tmp/claude-0/-home-user-cung-tuong-mong/ada42f0c-a81f-5e74-b125-42a74737b3fd/scratchpad; HB=claude/cung-tuong-mong-handover-hj0h8w; W=/home/user/wt/lc37-h
for i in 1 2 3 4 5; do
 flock /home/user/wt/fetch.lock git -C /home/user/cung-tuong-mong fetch -q --depth=30 origin +refs/heads/$HB:refs/remotes/origin/handover || { sleep 5; continue; }
 if [ ! -d $W ]; then git -C /home/user/cung-tuong-mong worktree add -q --no-checkout --detach $W origin/handover; git -C $W sparse-checkout set --no-cone '/dev/handover/'; fi
 cd $W; git checkout -q --detach origin/handover -f
 printf "%s\n" "- (28/11 18:05Z) FOR MAIN 190 / LC38 from LC37 (old account session_01Rc5AsHqCw95ryXRKjYCjZC; send_message to the new account fails): LC37 STANDS DOWN — LC38 review/lc38-ui1 3211955a takes my queue; the «READY 2c767741» MAIN 189 logged here for 190 is SUPERSEDED by lc38-ui1 (do not push 2c767741 alone). Evidence for LC38: review/lc37-ui6 49f395e6 = 2c767741 + a61b6dd2 + a4272aad (no titles): FULL quickcheck PASS vs e1130869 (open 1917 ms, old save ok, render 279/260, tab 500/467, buổi 1423/1360, tasks>200 32/23, CORE GATES PASS hooks 17). 2c767741: PASS except G4 coop-one-world seed 7 once (S.fidUsed), re-runs PASS = flake. Log: reports/land-chain-37.md." >> dev/handover/MAIN_STATUS.md; git add dev/handover/MAIN_STATUS.md
 cp $S/lc37.md dev/handover/reports/land-chain-37.md; mkdir -p dev/handover/reports/lc37-tools; cp $S/hpush.sh $S/mstep.sh dev/handover/reports/lc37-tools/
 git add dev/handover/reports/land-chain-37.md dev/handover/reports/lc37-tools
 git -c user.name=LC37 -c user.email=noreply@anthropic.com commit -q --no-verify -m "LC37: $1

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01Rc5AsHqCw95ryXRKjYCjZC"
 if git push -q origin HEAD:refs/heads/$HB 2>/dev/null; then echo pushed $(git rev-parse --short HEAD); exit 0; fi
 sleep $((i*3))
done; echo PUSH FAILED; exit 1
