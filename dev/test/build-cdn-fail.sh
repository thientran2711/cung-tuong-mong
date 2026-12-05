#!/bin/bash
# build-cdn-fail.sh — build_site.sh must EXIT NON-ZERO (clear "FAIL"/"cannot" message) when the CDN img/_index.json fetch fails,
# is garbled, or lists no img/*.json manifests; it must never silently build an sw.js without the CDN manifests (RV-22 finding, b-build-cdn).
# usage: bash dev/test/build-cdn-fail.sh      (local fake CDN on 127.0.0.1; no real network; backs up and restores index.html sw.js assets.json)
R=$(cd "$(dirname "$0")/../.." && pwd); T=$(mktemp -d); PORT=${PORT:-$((20000+RANDOM%20000))}; BAK=$T/bak; mkdir -p $BAK
for f in index.html sw.js assets.json; do [ -f $R/$f ] && cp $R/$f $BAK/$f; done
restore(){ for f in index.html sw.js assets.json; do [ -f $BAK/$f ] && cp $BAK/$f $R/$f; done; kill $SRV 2>/dev/null; rm -rf $T; }; trap restore EXIT
mkdir -p $T/ok/img $T/garbled/img $T/nomanifest/img $T/missing/img
echo '{"files":[["img/ACTS.json","0123456789abcdef",10],["img/x.webp","0123456789abcdef",10]]}' > $T/ok/img/_index.json
echo 'not json <html>' > $T/garbled/img/_index.json
echo '{"files":[["img/x.webp","0123456789abcdef",10],["img/_hidden.json","0123456789abcdef",10]]}' > $T/nomanifest/img/_index.json
python3 -m http.server $PORT --directory $T >/dev/null 2>&1 & SRV=$!; sleep 1
fail=0
chk(){ # name base expect(0|nonzero)
  CTM_IMG_BASE=$2 bash $R/dev/site/build_site.sh >$T/out.txt 2>&1; rc=$?
  if [ "$3" = 0 ]; then ok=$([ $rc = 0 ] && grep -q '"http://127.0.0.1:'$PORT'/ok/img/ACTS.json"' $R/sw.js && echo y)
  else ok=$([ $rc != 0 ] && grep -qi 'FAIL\|cannot read\|cannot fetch' $T/out.txt && echo y); fi
  if [ "$ok" = y ]; then echo "PASS $1 (rc=$rc)"; else echo "FAIL $1 (rc=$rc, wanted $3)"; tail -3 $T/out.txt; fail=1; fi; }
chk refused    http://127.0.0.1:1/                   nonzero
chk http404    http://127.0.0.1:$PORT/missing/       nonzero
chk garbled    http://127.0.0.1:$PORT/garbled/       nonzero
chk nomanifest http://127.0.0.1:$PORT/nomanifest/    nonzero
chk good       http://127.0.0.1:$PORT/ok/            0
exit $fail
