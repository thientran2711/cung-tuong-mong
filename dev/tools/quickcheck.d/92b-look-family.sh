#!/bin/bash
# quickcheck hook (look-dedupe-fix 30/11, law 11): EVERY look-up panel (Tâm trạng · X for every person, Đã biết về X, Chứng cứ về X, Thỉnh tranh nhân vật)
# has a sound title (never «undefined»/«null»/blank name) and a body; one real ✕ tap closes it (after the picture-wait ring, cap 3 s). Fold + iPad. ~2 min.
KIT=${QC_KIT:-$(cd "$(dirname "$0")/../../.." && pwd)}; WT=${QC_WT:-$KIT}
grep -q "isLookCard" "$WT/dev/build/j3.js" 2>/dev/null || { echo "look-family: sha has no look-up panels kit (pre button-crawl-fix-2 build)"; exit 0; }
T="$WT/dev/test/look-family-scan.js"; [ -f "$T" ] || T="$KIT/dev/test/look-family-scan.js"
node "$T" "$QC_URL" > "${QC_OUT:-/tmp}/look-family.log" 2>&1; rc=$?; tail -1 "${QC_OUT:-/tmp}/look-family.log"; exit $rc
