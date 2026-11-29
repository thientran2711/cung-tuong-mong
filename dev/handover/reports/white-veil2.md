# white-veil2 — report (worker WHITE-VEIL-2, play-stopper, for MAIN CHÍNH 207)

PRIORITY #1 CHECK: OD 29/11 ~19:30Z (VEIL-FREEZE: «the veil waits on picture decode» whole family) + owner 19:54Z «Sửa gấp cái màn hình trắng» | main: KIT §97 jscrv kitDecodeCap / scrvLateImg, jph §59.1 data-kwait ground, j59 silhouette | review/*: white-veil 4a006e0e (part 1, base), lc46-veil, fig-never-grey | claims: none.
KIT CHECK: reuses scrvLateImg + .kscrv-hide/kscrv-in (§97), jph kitPhWaitMark data-kwait ground (§59.1), j59 unknown-fig silhouette, kscnOpaque. No new visual part; one new kit door `kitFigLate` (§97, documented).
Base review/white-veil 4a006e0e. Branch review/white-veil2, commit 04ef3c43 (+ this report).

## Fix (KIT §97 rewritten in place — canon overwrite; part 1 had not updated KIT.md)
- `kitFigLate(im,onLand,onFail)` (jscrv) = ONE door: lay the figure out NOW (own ratio if loaded, else §59.1 silhouette ratio f/m/e), picture waits on its kit ground, fades in on decode; onLand re-lays before it shows; onFail = jcdn gave up.
- jkitsel `kitScene.fig`: no await (was kitDecodeCap up to 10 s). A figure moved meanwhile (selxMove) keeps height + centre on land.
- jkring `loadFig`: sync; ring opens at once; re-lays on land (R.dirty → watch → relay, never while busy/focused); a dead picture = §59.1 silhouette (as j59), was: left out of the ring after 10 s.
- jkstage `kstgFig` / `kstgIn` (`kstgLate`): figures never `visibility:hidden` (was: hidden until decoded, NO cap — KK36 MAIN 151 look rule, overwritten by the owner's 29/11 order via MAIN 207 brief); stage re-lays on land; dead = kstg-nofig (unchanged).
- jkhand `kitHandDeal`: cards wait only on pictures ALREADY loaded (MD4 decode-jank intent kept), never on the network.
- jscrv `scrvOP`: the content-hide is also pinned inline `object-position … !important` (saved / restored): `.kscrv-hide` alone LOST to `#modal×5 .kstg-fig>img{object-position:50% 100%!important}` (and j60/jk2b/jkpp portrait rules) → a half-painted stage figure could show. Found while fixing; whole family (every img through scrvLateImg).
- jph `kitPhFigG`: an `unknown-fig-*` silhouette still loading waits as a figure, not a paper box + «Đang thỉnh tranh…» (seen in the iPad ring still).

## Family scan (law 11) — `python3 dev/test/white-veil2-scan.py` (26 sites, PASS; mutant = base sources → 14 FAIL)
| site | before | after |
|---|---|---|
| jkitsel:80 kitScene.fig | awaits decode, cap 10 s (scene empty) | at once, fades in |
| jkring:82 loadFig | awaits decode per member, cap 10 s; failed = dropped | at once, re-lay; failed = silhouette |
| jkstage:86 kstgFig src swap | slot hidden until decode, no cap | in place on ground, fades in |
| jkstage:146-152 kstgIn | all figures hidden until decode, no cap | never hidden |
| jkhand:173 kitHandDeal | cards hidden ≤ readyMs waiting on network pictures | waits only on loaded pictures |
| jscrv .kscrv-hide | lost to stronger sheet rules | inline !important pin |
| j82:122 kg82Veil · jtoil:444 mirror | mini-game frame hidden ≤ 1.5 s (BAL.mgVeilMs) | **KEPT — owner rule 24/11 ~22:02Z «her face IN the mirror the moment the board shows»; law 16 → MAIN decides** |
| jk2b:831 roulette | painted kit wait card ≤ 8 s (owner 11/15 «cards never blank») | KEPT (painted, not white) |
| jflip:52 | preload ≤ 2.5 s before a queued scene; current screen stays | unchanged (no blank) |
| j79 picker ≤80 ms · jbook ≤350 ms · jkstage:259 bg swap · jemoseal | previous picture stays | unchanged (swap, no blank) |
| j86 · jload · jtoil:341 · jscrv:27 | prewarm only | unchanged |

## Measure (slow line: every figure picture 1500 ms late, fresh URLs; `node dev/measure/white-veil2-cap.js <root> <out>`; cell = layer up · figure slots standing / pictures painted)
| device | case | BASE 4a006e0e +60 / +200 / +1200 / +2200 ms | FIX +60 / +200 / +1200 / +2200 ms |
|---|---|---|---|
| Fold 755x1000 | scene (pair) | none / none / none / 1/1 | L 2/0 / 2/0 / 2/0 / 2/0 (painted +3.5 s, HD swap = 2 slow requests) |
| Fold | ring | none / none / none / 2/0 | L 2/0 / 2/0 / 2/0 / 2/2 |
| Fold | stage (c1b talk) | L 0/0 / 0/0 / 2/2 / 2/2 (figures hidden) | L 2/0 / 2/0 / 2/2 / 2/2 |
| iPad 1180x820 | scene | none / none / none / 1/1 | L 2/0 / 2/0 / 2/0 / 2/2 |
| iPad | ring | none / none / none / 2/0 | L 3/0 / 3/0 / 3/0 / 3/3 |
| iPad | stage | L 0/0 / 0/0 / 2/1 / 2/1 | L 2/0 / 2/0 / 2/1 / 2/2 |
CDN HUNG (test white-veil2.js): BASE scene stuck ≥ 3 s (cap 10 s), ring returns NOTHING after 10 s, stage figures hidden; FIX scene 48-52 ms, ring 44-57 ms, stage visible at +150 ms, all on kit ground; on release every picture shows, inline object-position put back.
Stills looked at (Fold + iPad, +200 / +2200, scratch /home/user/wt/wv2-shots, not in git): +200 = backdrop + boxes / text / ring tabs + arrows at once, figures on their faint glow; +2200 = figures in. No white, no empty layer.

## Tests (this branch)
white-veil2.js PASS (Fold+iPad; mutant base FAIL 7) · white-veil2-scan.py PASS · kk83-veil-cap PASS (T2 tightened to ≤ 500 ms: 22 / 54 ms) · screen-veil-latebg 16/16 · fig-never-grey BUOI=5 PASS (one run iPad «absent 404 asked 9 > 8» = pre-existing edge: re-runs fix 6/2, base 8/6) · kit-stage PASS · veil-freeze PASS.

## Open for MAIN
1. Mini-game frame veil (j82 kg82Veil + jtoil mirror, ≤ 1.5 s) is an explicit owner rule (24/11 ~22:02Z): kept; say if the 29/11 order overrides it.
2. KK36 «stage figure hidden until decoded» (MAIN 151 look) is overwritten here per the brief.
