# D-SPY-EMPTY — HANDOVER (not started; seat past its roll line)
Seat D-N6-ROWS session_01964izEv5v8j9uLbTJUAiLj · Foreman D c5 session_01964izEhtBciGHUWyQGiF6W · order 03/12 06:21Z.
Context ~47 % (start ~4 % + 40 % roll line passed after D-N6-ROWS, D-N6-NITS, D-ODDS-JSS, D-WCW, D-WCW-36) → per ROLLOVER the seat does NOT start a new unit; the coordinator opens the successor.

## Order (verbatim, from Foreman D c5)
«TASK (law 3 + 6a + 11, whole family): on LIVE 052e8a4f, a «Dò la» / maid-spy WIN that finds NOTHING (no evidence really added) must not print «chứng cứ +1» or any evidence gain — the after-text names only what truly changed (law 3), proof must truly exist (law 6a). Scan EVERY spy/dò la/nghe lén/maid-spy/scout path (player + NPC, two-way law 1) for text claiming evidence that was not added; fix the family; remove the dead j78:136 wrapper (or fold its «bị phát hiện» rel/oan add-on into spyActF if it is the only place that effect lives — check it is truly dead first, keep any live effect). Numbers only from BAL (law 4). Text only, no UI/kit/size change (if you touch any frame → stop, need B «SIZE OK»). Deliver: branch review/d-spy-empty on LIVE, scan script + before/after table, test with mutation proof, report dev/handover/reports/d-spy-empty.md, then «RV READY» line in FOREMAN_D_STATUS.md + send_message me.»
PRIORITY #1 CHECK (foreman's): OD none new (parked by RV-D-40, reports/d-bind-fix-rv40.md §37) | main j78.js:136 (dead ACT.spy.f wrapper, overwritten by jwhy.js:45 A0.f=spyActF) + «chứng cứ +1» texts j78/jwhy/jhouse (reports/one-core-dup3.md rows 101/116) | review/* svtouch-spylearn* (B, other topic) | claims none.

## Notes for the successor (from this seat's earlier work, not verified for this unit)
- Offline build + test recipe that works on D boxes: `CTM_IMG_BASE="" bash dev/site/build_site.sh` (root index.html; never commit it — `git checkout -- index.html sw.js assets.json` before commit), serve with `python3 -m http.server` from the worktree or load file://; Playwright route-abort non-localhost.
- A LIVE comparison build: second sparse worktree of origin/main, same build command; one-core-guard (`node dev/test/one-core-guard.js`) and oldsave-r1 (`.tmp/old.html` = LIVE dev/index.html) are cheap gates.
- Nothing pushed for this unit; no branch created.
