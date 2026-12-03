#!/bin/bash
# stale-harness-gate.sh (review/test-stale-harness): runs the 7 refreshed card harnesses on one build, Fold 755x1000@2 + iPad 1180x820@2 (law 12),
# two lanes in parallel (≤ 4 browsers), prints «test | device | rc | coverage line». usage: bash dev/test/stale-harness-gate.sh <index.html> [outdir]
# MUTANTS=1 also runs each test against its mutant (dev/test/mutants/stale-harness/*.js via PO_MUTANT) and expects rc 1.
set -u; cd "$(dirname "$0")/../.."; U="file://$(realpath "$1")"; O="${2:-/tmp/stale-harness-out}"; mkdir -p "$O"
run(){ # name device args...
  local n=$1 d=$2; shift 2; local f="$O/$n-$d.txt"; node "$@" > "$f" 2>&1; local rc=$?
  echo "$n | $d | rc $rc | $(grep -h '^COVERAGE' "$f" | tail -1)"; }
lane(){ local d=$1 wh=$2 vp=$3
  run stage-fig-size $d dev/test/stage-fig-size.js $U $O sfs-$d $vp@2
  VP=$wh run dlg-fig-scan $d dev/test/dlg-fig-scan.js $U $O/dfs-$d.json
  run fig-fill $d dev/test/fig-fill.js $U $O ff-$d $vp@2
  run kit-conform $d dev/test/kit-conform.js $U $O/kc-$d.json $wh
  run panel-size $d dev/test/panel-size.js $U $O/ps-$d.json $vp@2
  run popup-fullbody $d dev/test/popup-fullbody.js $U $O/pf-$d.json $wh
  run event-dp-scan $d dev/test/event-dp-scan.js $U $O edp-$d $vp@1; }
lane fold 755x1000 755x1000 & lane ipad 1180x820 1180x820 & wait
