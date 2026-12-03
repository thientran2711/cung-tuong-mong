#!/bin/bash
# G4 hook (B kit keeper, owner OD L2984-L2985 03/12 ~03:15Z, ENFORCEMENT (1)): KIT SIZE GUARD — dev/test/kit-size-guard.js on Fold 755x1000 + iPad 1180x820.
# Every person figure in every frame kind (kit-conform cases + every PEND card + the person focus) must equal KIT_SIZE for its frame tier (±2 px);
# two people in one frame = one scale; no figure size typed outside KIT_SIZE (static). FAIL = a FAIL group / typed size NOT in the frozen LIVE baseline
# dev/test/kit-size-baseline.json (may only shrink; only the B kit keeper / MAIN change it), any two-scale frame, or 0 figures measured.
# The guard table (frame kind | device | tier | expected | measured | verdict) is $QC_OUT/kit-size/kit-size-guard.md — paste it with «SIZE OK <sha>».
# Env from coregates: QC_WT QC_URL QC_OUT QC_KIT.   exit 0 = PASS
KIT=${QC_KIT:-$(cd "$(dirname "$0")/../../.." && pwd)}; WT=${QC_WT:-$KIT}; OUT=${QC_OUT:-/tmp/kit-size-guard}/kit-size; mkdir -p "$OUT"
B=$WT/dev/test/kit-size-baseline.json; [ -f "$B" ] || B=$KIT/dev/test/kit-size-baseline.json
U=${QC_URL:-}; [ -n "$U" ] && [[ "$U" != *.html ]] && U=$U/_aa.html
KSG_BUILD=$WT/dev/build KSG_BASE=$B KSG_TIMEOUT=${KSG_TIMEOUT:-560} timeout 600 node "$KIT/dev/test/kit-size-guard.js" "$U" "$OUT" > "$OUT/guard.txt" 2>&1; RC=$?
tail -1 "$OUT/guard.txt"; [ $RC = 0 ] || { grep -E 'NEW|two scales|spread' "$OUT/kit-size-guard.md" 2>/dev/null | head -14; exit 1; }
