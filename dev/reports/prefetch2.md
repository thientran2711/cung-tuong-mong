# PREFETCH-2 — her next-walk places warmed on idle (KIT §97.7)

PRIORITY #1 CHECK: OD PREFETCH 2 (MAIN_STATUS 29/11 ~23:31Z, brief main209-seats «PREFETCH») | main jscrv.js scrvPrefetch §97.7 (BAL.kscrv.pre=6) | review/scrv-prefetch-url 48f7225e (already in LIVE: no doubled CDN base) | claims none.
KIT CHECK: reuses the kit part jscrv §97 (scrvWaitUrl / SCRV_OK / SCRV_KEEP / KIT_SCRV) + the game's own resolvers jres resApply, j94 scnSync, jact kitPlaceIcon, j90 kitFigOf, mdH/pFaceOf/rp, homePeople. No UI, no CSS, no new part.
Seat: PREFETCH worker (MAIN 209 → MAIN 210 session_018GAZkBxdtpsAx57pQ7Qq6u). Base LIVE 396e7b30 (includes white-veil3). Branch review/prefetch2. Reviewer RV-211 session_018GAZkAD1HCPgv9Fve4FCf7. Lander LC48.

## MEASURE FIRST — what LIVE warmed (dev/test/prefetch2.js, slow line 700 ms per CDN picture, empty cache, 43 walks home ⇄ every Dư đồ place)
LIVE scrvPrefetch read `SCIMG[placeOf(k).sc]` = the picture of the CURRENT view's state:
- every consort palace r<N> warmed the shared stand-in `phi-tan-cung-*`, but the walk shows that consort's OWN room (`dien-huy-cung-quyphi-ha-sang`, `khai-tuong-cung-phi-ha-sang` …) → every palace walk was cold (1.5–1.9 s paint);
- her own palace («home») has no SCIMG entry → warmed nothing;
- the place glyph (`place-<k>.webp`) and the people standing there (frame / crest / figure) were never warmed.
LIVE: `KIT_SCRV.stat.pre` 7–11 pictures over 43 walks; 12–17 cold walks per run.

## THE FIX (dev/build/jscrv.js scrvPrefetch, numbers in BAL.kscrv, law 4)
- Places = nearest `BAL.kscrv.pre` by travel (her Dư đồ neighbours) + her own palace «home», always.
- Room picture asked of the game itself: `scrvPlaceRooms(L)` swaps S.place in ONE synchronous pass of jres `resApply` + j94 `scnSync`, reads SCIMG, restores S.place and SCIMG exactly (checked: SCIMG byte-identical after, S.place same, 0 Math.random calls).
- Then place glyph (`kitPlaceIcon`) + people expected by `S.where` (figure `kitFigOf` 900 file + `mdH(pFaceOf(rp(v)))` face/frame/crest; at home `homePeople`).
- `BAL.kscrv.preN` 30 pictures max per settled view; `preLanes` 2 idle queues; `preIdle` 800 ms max wait for an idle slot (a busy page with buổi fx never starves the queue — before, a planned room was still cold 7 s later); a new life drops the old plan; stops while a veil runs (as before).
- The plan itself runs on idle too: 6–29 ms at 4× CPU throttle (Fold), never inside a tap (perf gate: no work added to tab / buổi taps).
- KIT.md §97.7 rewritten in place (canon overwrite). CHANGE line set.

## RESULTS
Room-hit gate (walks to places the plan chose; walk 1 after a new life excluded, reported):
| device | LIVE | branch |
|---|---|---|
| Fold 755x1000 | no plan (gate FAIL = mutant) | 15 planned walks, 0 cold rooms — PASS (firstWalk warm) |
| iPad 1180x820 | no plan (gate FAIL = mutant) | final run: 14 planned walks, 0 cold rooms — PASS (firstWalk warm); one earlier run had walk 1 cold (see limit) |
Earlier unseeded A/B (same test, totals over 43 walks): Fold cold walks 16→11 / 12→9, miss 52→35; iPad cold 17→6, median paint 506→285 ms. Paint times vary ±30 % run to run (the game's own timers roll the world even with Math.random seeded), so compare misses, not single walks.
Consort palace walk (example, same seeded life): LIVE r3 1740 ms (own room cold) → branch r3 745–811 ms (room warm).

KNOWN LIMIT: the first walk of a NEW life within ~7 s on a slow line can still find its room cold on iPad (the boot pictures fill the line ahead of the queue). Remaining non-room misses = people the plan cannot see from S.where (staff at a place: mamas, eunuchs, thái y) and arrival EVENTS' own art (ev-*, act-*) — out of scope (event art, not walk).

## TESTS
- `GATE=1 node dev/test/prefetch2.js . fold` PASS · `ipadAir` PASS (rule above); LIVE root = FAIL (mutant).
- regression (branch, fold+ipadAir): white-veil3.js PASS (place veil short + painted, tab 0) · kk83-veil-cap.js PASS (T1 max 1064 ms, T2 17 ms) · 0 page errors.
- KIT CHECK scan `REPORT_ONLY=1 node dev/test/kit-std-scan.js dev/index.html`: FAIL 24 (3 rules: X06 bare ladder word on tab court, X08 chapter ellipsis) = SAME 24 on LIVE 396e7b30 (pre-existing, court tab, not touched here).
- perf: plan 6–29 ms on idle at 4× CPU (never in a tap); queue = one Image per step; no change to tab / buổi code paths.

## FILES
dev/build/jscrv.js (scrvPrefetch + scrvPlaceRooms / scrvPlacePeople / scrvUrlsOf) · dev/build/jbal.js (BAL.kscrv preN 30, preIdle 800, preLanes 2) · dev/kit/KIT.md §97.7 · dev/test/prefetch2.js · dev/site/CHANGE.txt · index.html + sw.js rebuilt.
