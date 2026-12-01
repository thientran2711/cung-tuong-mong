# F-REDTESTS — B-KIT-PK-2 JOB 6 RED tests (FOREMAN F c4, order MAIN 220 01/12 21:40Z)
PRIORITY #1 CHECK: OD balance-core 4 hits (old) | main dev/test/balance-core.js, dev/test/perf*.js, dev/test/r10e-save-size.js | review/* balance-core (old, stale) — none live | claims none live (D order 21:40Z had no seat; MAIN routed to F) | source: reports/b-kit-pk.md SEAT 2 §C list items 1, 9, WATCH.

## Job (three RED results on LIVE once booted properly via lib/boot-life.js)
1. balance-core: every origin's start Sắc/Tài/Tâm cơ/Đức ≠ «LIVE start (base + origin o)» (e.g. tt 50/66/23/45). Find which side is wrong: the test's table, or the game start values drifting from BAL (law 4: every number from BAL). Real bug → fix the game so start stats = BAL table; stale test → fix the test to read BAL (never hard-code), with a MUTATION PROOF (change one BAL start value → test goes red).
2. perf: «budget OVER (firstLoadMB 463 > 62, title 222 s)». Decide whether this is a real LIVE regression (core asset list grew: assets.json core 2067 files 429.6 MB!) or a container-only measure. If core grew wrongly (files that should be lazy/background landed in core), fix the asset split in the build (law 11: whole family scan of core list, before/after table). If the test measures wrongly, fix the test with mutation proof.
3. WATCH r10e-save-size: used-up consumables 0 → 47 per year after a proper boot (gate 50). Find why it jumped from 7 to 47 (which item kinds pile up in the save), whether used-up items are kept forever (law 6c: items stay traceable, but the SAVE must not grow without bound — keep a compact ledger). Fix if a real leak; report numbers.
Each: before/after table (LIVE vs branch), Fold 755x1000 + iPad 1180x820 where UI.

## Steps
1. Gate zero yourself (git grep origin/main + origin/review/* for the test names, BAL.start / origin tables, assets core list).
2. Short TABLE in reports/f-redtests.md (cause per item, fix side) BEFORE coding; send me the line.
3. Branch review/f-redtests from origin/main; push review/* only; never main; no PR. quickcheck alone before RV READY.
4. Report to me «F-REDTESTS RV READY review/f-redtests <sha> FF of <LIVE>».

## Laws (copy)
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217; repeated by the owner 16/11 09:20Z — she is tired of reminding)
The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window, ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
LINEAGE: first report line states "depth <get_session lineage.depth>".
Read START_CORE + START_WORKER (dev/rules on this branch) first; the 18 LAWS bind.
