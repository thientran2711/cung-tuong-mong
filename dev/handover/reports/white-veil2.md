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

# white-veil3 — part 3 (MAIN 208 law-16 ruling 29/11 ~22:55Z; RV-211 rv211.md @a201a008)
PRIORITY #1 CHECK: OD 24/11 ~10:20Z («cực kỳ ghét» half-painted rooms) + OD 29/11 ~19:30Z (veil only for real scene changes, short + painted, never white) + MAIN_STATUS 29/11 ~22:55Z ruling | main/review: review/white-veil-rv211 f33786d7 (base = LC46 bundle + part 1 + part 2) | claims: none.
KIT CHECK: reuses #kveil.kscrv + kitScrvWord place lines (§97.2), scrvWaitAll, late guard §97.3, --kscrv-gnd (jbuoi BTR_C). No new part.
Branch review/white-veil3 9d3559da (+ this report), base f33786d7.
## Fix
- PLACE / LIFE change (dest = place key, «home», «book») → the SHORT PAINTED veil again: `#kveil` background = `--kscrv-gnd` buổi sky (scrvEl calls scrvGround; CSS fallback only if no buổi), its place line, held until the room is decoded but ≤ `BAL.kscrv.place` = 1200 ms (new BAL key, law 4); then the view shows, late pictures fade in place (scrvWaitAll short mode: scrvGive + late guard, the line is NOT marked dead → no SCRV_CAPAT).
- Tab / event / board / overlay / scene / ring / stage: unchanged (never veiled, 0 ms).
- Nit 1: the dead old veil path after the early return in kitScreenVeilUntil is gone (reused as the place path; `scrvPlaceDest(d)`).
- Nit 2: KIT §97 intro + 97.1 + 97.2 rewritten in place (law 14).
## Proof
- New `node dev/test/white-veil3.js [root]` (every /img/ 2.5 s late, prefetch off; `SHOTS=<dir>` for stills): place veils 930–1144 ms (limit place+fade+300 = 1660), 0 white samples, all painted; tab changes 0 veils — PASS Fold + iPad. Mutant = f33786d7 → FAIL («veiled 0»).
- Stills looked at (Fold 755x1000 + iPad 1180x820, scratch /home/user/wt/wv3-shots): +300 ms = warm buổi-sky ground + «Đang vào phòng…» (never white); +1600 ms = whole room + figures + event box.
- white-veil2.js PASS · white-veil2-scan 26 sites PASS · kk83-veil-cap PASS · screen-veil-latebg 16/16.
- veil-freeze: every veil row PASS. The «(no veil) stage seals not rewritten» check is FLAKY on part 3 (iPad: FAIL 2 of 4 runs, 16–31 writes; base f33786d7 PASS 2/2; part 3 with place=0 PASS). Cause measured: 19 of 20 seal writes happen DURING a figure head-turn (`kidl-turn`, jfocus:190, a designed idle motion; «no turn starts under a veil»): the life-start place veil shifts the turn timer so a turn lands inside the test's 10 s window. Part 3 touches neither the seal nor the turn code. Open item for RV-211 / MAIN: seal sub-pixel follow during a head-turn (kfsBox / kitStillRect vs kidl-turn) = pre-existing, timing-exposed; fix it there, or have the test exclude turn frames.

## white-veil3b (MAIN 208 23:00Z / 23:25Z: item (a) only; (b) idle pre-decode of next-walk places → fresh worker; note §97.7 scrvPrefetch already exists — measure + extend, don't rebuild)
- (a) RV-209 «Đang thỉnh tranh…» stuck on the room me-mark after its picture loaded: jph `kitPhWaitClear(im)` returned at once for an img with no `data-kwait`, so a host re-rendered with an already-loaded img kept its caption for good. Fix (whole family, every caption host): `kitPhHostClear(p)` = clear `data-kwaitp` / `data-kwaitq` (+ `.kwaitl`) as soon as no `:scope>img[data-kwait]` is left; called from kitPhWaitClear for every img, plus a 1.5 s sweep over all `[data-kwaitp],[data-kwaitq]` (skipped when hidden). Test white-veil3.js C2 (host marked for a waiting img, slot re-rendered with a loaded one): FIX cleared on Fold + iPad; mutant 0e3e281a stuck on both. Plus a check after every place / tab step: 0 stuck hosts.
- Part-3 bug found under load (mutant run in parallel): an event / tab change arriving DURING a place veil dropped `SCRV_RUN` in the no-veil path → the place run never revealed → veil up until the next change (iPad vuon 4.2 s, painted). Fix: the no-veil path only reveals / clears a hold run; a running place veil always reveals at `BAL.kscrv.place`.
- Tests on 3b: white-veil3 PASS ×2 run in parallel (stress), white-veil2 PASS, kk83-veil-cap PASS, screen-veil-latebg 16/16, veil-freeze PASS Fold + iPad (LC48's Fold seal / book FAIL not reproduced this run; the seal check is turn-timing flaky, see part 3).
