#!/bin/sh
# RING-BUILD-2 family scan (law 11). KK85 (owner 29/11 ~17:50Z «danh sách hồi xưa xem còn dễ hơn»): face strips (pager) are the kit LIST again on every site (jkring wiring B removed);
# a site whose items carry p: is still listed (p: = the person, for name masks / rings opened elsewhere). Any [data-kring-pg] in the build = FAIL.
cd "$(dirname "$0")/../build" || exit 1
echo "pager call sites (face strips):"
grep -n 'pager("[a-z0-9]*",\|pager(key,\|pager("ks"' j*.js | grep -v 'function pager' | while IFS= read -r l; do
  f=${l%%:*}; n=$(echo "$l" | cut -d: -f2); if echo "$l" | grep -q '({p:\|p:x\.p\|p:{kind'; then s=LIST/p; else s=LIST; fi; echo "  $s $f:$n"; done | sort
echo "picker frames: generic (#modal list, every card a person, ≤1 aside card) → vòng người via jkring.js modalRing()"
echo "stage tokens: dfOpen → kitRing.stageRing()"
n=$(grep -c "data-kring-pg=" j*.js 2>/dev/null | awk -F: '{t+=$2}END{print t+0}'); echo "one-person strip ring buttons in code: $n"; [ "$n" = 0 ] || exit 1
