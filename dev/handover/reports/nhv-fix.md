# NHV-FIX — review/nhv-fix 84741ea3 (worker NHV-FIX session_018GAZkCQDXJCcxBECA4KBJr; START_CTX ~6 %)
PRIORITY #1 CHECK ('nhv'): OD 24/11 ~10:20Z + 29/11 ~22:58Z | main none (jnhv only on review/*) | review/lc50-nhv aba72bb9 (restack of RV-200 PASS 010ef82f) | claims LC50 lander, RV-213 reviewer.
KIT CHECK: reuses #nhv-hold (jnhv TRANSITIONS, KIT kit-stage rule a); no new UI part, no player-visible word.

## Base
aba72bb9 + merge LIVE 14ff770d (6a4a27cf: built-only conflicts index.html/sw.js + CHANGE.txt = NHV line; rebuilt). Ancestor of LIVE ✓.

## BLOCKER fixed (RV-213: map→area showed the act page before the area painting)
Root (diagnosed with the new per-sample state print): `#nhv-hold` was hidden by its rAF tick whenever `Q.length>0`, even when the Q entry was NOT on screen
(`#modal` hidden: a queued walk event / the walk card between steps) → page area showed `act+nhv` (scene not ready) or `go` with the map image not loaded.
Bad samples before: `act+nhv q1h|q2h|q3h hold:hidden @row ngudao`, `go mi:false/0 q1h hold:hidden` (fold 35, ipad 24 on this base).
Fix (dev/build/jnhv.js, the one transition family: map→area, area→area, area→map, Dư đồ→map, after-act):
1. hold steps aside for a dialog by CSS `body:has(#modal:not([hidden])) #nhv-hold{visibility:hidden}` — same frame as the dialog, a queued-but-unshown Q keeps the hold up (tick rule kept only for browsers without :has()).
2. mount(): CUR.bgReady = the area's OWN painting AND every figure painting decoded (a stand-in painting never counts as ready, owner «khung trước, hình sau»).
3. mount() with no hold up (re-mount, buổi turn, arrival by another road) raises the hold itself in the same task, before any frame paints.

## Tests (throttled 1.5 Mbit/s 150 ms for transition; Fold 755x1000 + iPad 1180x820; logs /home/user/wt/nhvfix-logs)
| test | before (this base) | after |
|---|---|---|
| nhv/transition-test ×5 | FAIL fold 35 / ipad 24 bad | PASS 5/5: fold 0/542,0/537,0/548,0/512,0/559 · ipad 0/536,0/555,0/546,0/546,0/517 |
| nhv/area-test | PASS (LC50) | PASS 55/55 |
| nhv/plate-edge-scan | PASS | PASS 188/188 plates, 177 person boxes 0 off |
| nhv/yield-fuzz | PASS | PASS 168 trials, 0 crossing, 0 threw |
| kit-ring-wire | boot timeout (garden, wants:false) | PASS 2/2 both devices (fixture at Thái y viện); LIVE A/B (garden) PASS |
| kk85-strip-scan (same boot) | — | PASS |
| map-labels-scan | harness crash (route.continue protocol) | PASS both sizes |
| bigpage-check | — | PASS (23.66 MB page alive) |
transition-test change: `held` reads computed visibility (CSS rule); bad samples now print `q<n><h|v> hold:<vis>`.

## Non-blocking harness fixes
- dev/test/kit-ring-boot.js: fixture place = RING_PLACE || 'tyv' (garden is NHV-owned, the place ring stays out); kit-ring-wire + kk85-strip-scan follow `window.__ringPL`.
  If the goTo wiring's 60 s tick misses the ring (walk frame kept up, seen once under load), the boot opens it after 8 s with the game's own call when kitRing.wants() and no frame is up.
- dev/test/lib/bigpage.js: an https request keeps the normal fulfill (continue({url}) must keep protocol); only http whole-page bodies take the local-server detour.
- jkring focusTag merge untouched (RV-213 OK).
