# F-G4-HYG — G4 96-noise-hygiene on LIVE (FOREMAN F c4; c3 FOR MAIN/D 19:59Z; D has no seat (c8 depth 8, MAIN_STATUS 21:59Z) → F takes it, NO QUEUEING)
PRIORITY #1 CHECK: claims 96-noise-hygiene 8 hits (all old qc reports citing it as pre-existing LIVE) | main dev/build/j52.js:55 (D-PLAY-A line) + jselxd «ta ta» | review/* none | claims none live.

## Job
Core gate G4 96-noise-hygiene FAILs on LIVE for EVERY branch: (a) TEXT-HYGIENE static «new 1» j52.js:55 data-why «thiếu Phúc duyên (cần ${PD_COST}, có ${pts})» (scanner reads it as raw § placeholder); (b) jselxd «ta ta» (doubled word in a player line). Decide for (a): real player-visible leak, or the scanner mis-reading a template literal → fix the side that is wrong (if the game line: reword per VANPHONG.md, numbers from BAL / kit Cần row; if the gate: teach it template literals, with mutation proof that a real raw § still fails). (b): fix the doubled word. LAW 11: family scan of every data-why and every doubled word («X X») across dev/build/*.js, before/after table. j52 is D's file: keep the D-PLAY-A meaning (Cần row = what is missing).
Gate to prove: G4 96-noise-hygiene PASS on branch (FAIL on LIVE) + quickcheck alone.

## Steps
1. Gate zero yourself. 2. Branch review/f-g4-hyg from origin/main; push review/* only; never main; no PR. 3. Report to me «F-G4-HYG RV READY review/f-g4-hyg <sha> FF of <LIVE>» + line in FOREMAN_F_STATUS.

## Laws (copy)
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217; repeated by the owner 16/11 09:20Z — she is tired of reminding)
The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window, ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
LINEAGE: first report line states "depth <get_session lineage.depth>".
Read START_CORE + START_WORKER (dev/rules on this branch) first; the 18 LAWS bind.
