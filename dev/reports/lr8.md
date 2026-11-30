# LR-RULES-8 report (rules lander, session_018GAZkDDHybbvejSKETDinc) — 30/11/2026 00:10Z–06:40Z
PRIORITY #1 CHECK (seat start): OD lr11/jkring (MAIN_STATUS 00:04Z, rv210 00:10Z) | main 9b51ff5e | review/* lr11-rules 418617fb, lr7-report | claims none · depth 1 · START_CTX ~5 %.

## Landed this session (all LIVE, pushed by MAIN)
- lr16 a2e40e74 = lr11 rules unit (lr10 night-tray + srv-count2 + bac-ton + NOTICE-ORDER + EV-DECLINE) + ILL-ROOT r2 + ITEM-CULL + ILBACK-FIX (MAIN 211 bạc-short ruling + narrator line «Trong túi còn N lượng bạc, thiếu M.») + SERV-ROAD.
- lr17 2f501f8d = PREG-CARD f2dac69c (incl. PREG-DUE r3) + EVENT-CULL a87e3b39 (dress family cut, 8 dresscode tests deleted).
- lr19 7c539e1e = WHISPER-TGT adf2e412 (see below for its READY/FAIL).

## Dropped / held
- d-accuse-tier (review/lr18-rules f8df1176): SUPERSEDED by the owner's 3-pool evidence (EVID-TRADE). Do not land.
- EV-DECLINE-2 61b39ca6: held for the kit part «item price in Tốn».

## Open, not mine
- CDN wipe of img/_review/event-cull (8 objects, dry run OK): REFUSED by this session's permission classifier → needs a session/owner allowed to delete: python3 dev/site/cdn_sync.py --wipe-review event-cull
- role-parity gap maid:P-ONLY:harm:accuse is pre-existing on LIVE (law-1 owner).
- accuse-tier.js shows a page error «r.updateLocalTransform is not a function» in this container even on the reviewed sha (external lib).

## HANDOVER (queue)
- story-truth-fix → LC50 takes it (MAIN 214 budget order 06:25Z), after RV-220 PASS.
- Lander recipe that worked: worktree from the READY sha; merge origin/main (refresh it with `git fetch origin '+refs/heads/main:refs/remotes/origin/main'` — a stale ref made one quickcheck compare against an old LIVE); resolve real source conflicts by checking each side vs the merge base (j8.js pushFront/night pair recurs); built files = ours then `bash dev/site/build_site.sh` twice in a FULL checkout (audio/ present); gates: ancestor, every added line of both sides present, SWGATE V-only + audio json, MODGATE 0 missing, dupfn = LIVE (a local function inside an IIFE can raise the count without a clash), deletions listed by name; unit tests of the units; quickcheck ALONE (no other browser work) → READY to MAIN + MAIN_STATUS.
- Test gotchas: preg-*.js need dev/index.html (they read build/all.js beside it); lost-items.js needs <url> <WxH>; ill-root.test.js <outdir> <abs index.html>; role-parity.test.js needs >15 min.
- RV-220 PASS story-truth-fix 08f641ff → LAND review/story-truth-fix-rv220 dc6b0d88 (06:38Z) — forwarded to LC50 + MAIN 214.

## lr19 (WHISPER-TGT) — QUICKCHECK FAIL (perf only), NOT READY
review/lr19-rules 7c539e1e0e9fe221f675dd80f2d21798e60f64bf = LIVE 93b74df9 + WHISPER-TGT adf2e412 (RV-217 PASS). j8.js hand merge: pushFront = whisper (rpic), night() = LIVE (PREG-SEQ). Gates ✓ (ancestor, all lines present, SWGATE V-only, MODGATE 0, dupfn 199 = LIVE, 0 deletions). whisper-tgt.js Fold+iPad ALL PASS · preg-seq PASS.
Quickcheck vs 93b74df9: CORE GATES PASS (18 hooks), open 2478 ms, old save ok, perf new/live render 291/285 tab 489/473 buổi 1693/1540 tasks>200 29/23 — FAIL: longTaskMaxMs 3327 vs live 1828 (limit 2925). LIVE's own longTaskMax ran 2348–3013 in my earlier runs today → maybe noise, but unproven.
NEXT (successor/LC50): rerun quickcheck ALONE on 7c539e1e (or restacked sha); if longTaskMax still > limit, find the long task (whisper picker / ring plaque rpic picture load) before landing. After land: check the «Chọn» plaque thumbnail on the real site (MAIN 213).
