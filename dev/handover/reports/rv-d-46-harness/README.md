# RV-D-46 review harness (face-pace family) — for the next reviewer
All in-process static server + Playwright, never a background python server. Paths inside the scripts point to /home/user/wt/rv46-*; pass your own worktree roots.
- ab.js `<rootA> <rootB> [seeds] [rounds]` — A/B: seeded RNG/clock/crypto, random option picks (separate picker), all faces forced, logs apply/ap/spAdd/ghenUp/oanAdd/affAdd + save hash + RNG count per round.
- probe.js / probe2.js `<root>` — her spPiece face vs apply() for every plain-BAL spPiece amount × stat 0..100 × ranks × fresh/week 17; result-line rows (probe2 = spGot form).
- npc2.js `<root>` — spPieceOf(NPC) vs ap(NPC) + peek purity; npc4.js `<root> br|live` — copy an NPC's reputation title (dh) to her, face vs real.
- pure.js — save/RNG purity of the face helpers; lazy.js — lazy AOUT/ACT faces update with state; bench.js — face/render microbench new vs LIVE; errs.js — page errors Fold + iPad.
- miss.py `<build_dir>` — typed-sign / other-number her-stat faces with the scan's own opener classifier (edit the scan path at the top).
- tests.sh `<worktree> <tag>` — the face-pace test set + scan.
