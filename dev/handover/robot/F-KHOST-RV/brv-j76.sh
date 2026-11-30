#!/bin/bash
# BUOI-PERF RV repro (F-KHOST-RV 30/11): the skipped post-turn repaint leaves a stale board when a played stand card (j76:1, rep) is reset by j76's
# inner nextBuoi wrapper (deck.forEach a.done=0) AFTER the core pass — rtFp keys non-route deck cards by id/name only, so the fingerprint does not move.
# usage (in a checkout of review/buoi-perf, built): bash brv-j76.sh <live index.html>   → expects "would change board 0" on a fixed build
cp dev/test/buoi-render-once.js dev/test/brv-j76.js
sed -i 's/window.__T+=60000;close();const rb0/window.__T+=60000;close();try{deck.forEach(a=>{if(a.j76)a.done=1});render()}catch(e){}const rb0/' dev/test/brv-j76.js
RRCHK=1 node dev/test/brv-j76.js . "$1" --turns 8 --lives 2; rc=$?; rm -f dev/test/brv-j76.js; exit $rc
