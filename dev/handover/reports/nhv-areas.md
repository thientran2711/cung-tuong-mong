# NHV-BUILD report — Ngự hoa viên areas INTO THE GAME (review/nhv-areas)
Worker: NHV-BUILD session_01V1ZZH11unC8raKPPDux51Y, child of MAIN CHÍNH 146 (session_01V1ZZH1NSJHgk3C1emdgoXE). Base LIVE origin/main 5e013076. No push to main, no PR.
PRIORITY #1 CHECK: OD 24/11 ~07:32Z–~15:40Z + 25/11 ~15:12Z/~21:50Z/~21:55Z/~22:00Z/~22:05Z read verbatim | main: jpm.js kitPalaceMap §76 (REUSED for the garden map), j95 record (REUSED: who is in the garden + what they do), jdfv dfData/dfTap + kitFocus (REUSED: the act list + the act flow), j59 tag/figure/stand-in (REUSED) | review/ring-design-3 0cc43436 AREA_PLAN (rules 1–6 → BAL.area) | review/ring-design-4 692ea370 KAR mock (ported; MAIN 127 FAIL 1–7 addressed) | review/kit-ring5 f44c657d kitPick + kitDim (MERGED, no local copy) | claims: none on the NHV build. prio1.sh: `OD 0 | ledger 0 | claims 0 | main 0 | review/* 0 | archive 0` for 'ngự hoa viên khu|kitArea|nhv-areas|BAL.area' (tool matched the literal string; real hits above are from my own reads).

## Sha + what is in the game
**review/nhv-areas a04a1e75** (code) + this report commit on top. Commits: 64a49d36 merge kit-ring5 · 72bc7d94 r1 · a8157e6e r2 (ART-NHV art) · 5ec19d44 r3 · a04a1e75 r4.
- `dev/build/jnhv.js` (new, last module) + `BAL.area` (jbal2.js, law 4: areas, purposes, nết pull, near, Emperor route, grpMax 2, span, art paths, look/motion numbers).
- **Dư đồ → garden map**: tapping Ngự hoa viên opens the second level = kit `kitPalaceMap` (§76) for slot `p:vuon` (jnhv only answers its kpm* questions): ART-NHV painting `img/pl2/ngu-hoa-vien-<mùa>-<buổi>` (all 16 states), one kit hotspot + label per area, one kit row per area: «N bóng người · tốn: K khắc · what is going on there». Sum of the areas = the Dư đồ chip = `countAt('vuon')` (tested).
- **Areas from the record (law 6b)**: AREA_PLAN rules 1–6 on the j95 record of the khắc she arrives (purpose → area; partner acts join; seekers follow the Emperor's route; plain walk by nết; followers behind their master; overflow → neighbour → «Lối đi»). Deterministic, NEVER from the screen: Fold and iPad show the same areas and the same people (MAIN 127 FAIL 1 — tested).
- **Area scene**: tap a row/hotspot → the game's own walk (khắc, «dẫn ai theo», Kỳ ngộ…) → the area's ART-NHV scene `img/nhv/<area>-<mùa>-<buổi>` (only xuân-sáng painted yet: fallback xuân-<buổi> → xuân-sáng, kit «tạm» chip, a newly painted state shows by itself) with its groups on the floor band (vòng nhóm: masters side by side, followers smaller beside them, one kit `.kchip` line over each group «Đang gảy đàn / Đang chuyện trò / Đang chờ gặp Hoàng thượng…»). Moving between areas = «‹ Ngự hoa viên» → map → row, 0 khắc (`BAL.area.moveKh`). Time passing inside the garden keeps her area (or the fullest one).
- **Tap a group** → kit `kitDim` on every other person (opaque copies, background untouched). **Tap a person** → she steps out to the talk spot; her followers step back in one row beside her (smaller = further back, no overlap); **THẺ GỖ TREO** = kit `kitPick` beside her with her REAL acts (`dfData`), names of people she has not learnt never shown («Người lạ» on plates; acts naming them not offered). **Choose** → the game's own act flow (kitFocus rules card «Sẵn sàng / Bỏ qua», on-figure game, result toast, log), then the plaques hang again.
- ✓/✕ confirm (OD 25/11 ~21:55Z): KK32 builds it in kitHand then kitPick («keep kitPick.open({onPick}) unchanged»). Until then the kit's current rule = tap to lift, tap again to choose. No local patch (law 9).

## Gates
- **quickcheck vs LIVE 5e013076** (a04a1e75): open 2142 ms 0 errors · old save loads + plays a buổi · perf median new/live: render 257/283 ms, tab 610/584 ms, buổi 4536/4492 ms, tasks>200 ms 27/28 · time-spill guard PASS · core gates: one-core / rules-one-source / kit-conform / coop-one-world / dialog-fixed / manifest PASS; **G4 button-crawl FAIL «Ô lưu · Lui» = PRE-EXISTING on LIVE** (crawler on origin/main index.html gives the same single fault) → QUICKCHECK line FAIL only for that.
- **coop-e2e ALONE**: 143/143 PASS.
- **my area test** `dev/test/nhv/area-test.js` (Fold 755x1000 + iPad 1180x820, one life): **54/60**. PASS: Dư đồ chip = map total = sum of areas = countAt; every area a kit row + hotspot; each area scene holds exactly the record's people; group tap dims exactly the others; person tap → kitPick; no person overlap, no see-through, no cut/overlapping plate or group line, no «???»; **BOTH devices same areas and same people per area** (map, same khắc) and same scenes where both stood at the same khắc. The 6 FAILs are ONE kit fault: closed plaque name «Bàn tán về Hoàng hậu Dư Sơ Ảnh» cut at 3 lines (kitPick fitNames) → KK32.

## Videos (LOOKED at every frame via 2 fps tile sheets)
https://ctm-img.victoria-tntt.workers.dev/img/_review/nhv-areas/index.html — `nhv-fold-1x.mp4`, `nhv-fold-2x.mp4`, `nhv-ipad-1x.mp4`, `nhv-ipad-2x.mp4`, sheets `nhv-<dev>-sheet.png`, step times `nhv-<dev>-marks.json`. One life (KSEED 23, `dev/test/nhv/mklife.js`), real kit taps: Dư đồ → garden map → walk (who goes with her) → Ngự đạo (groups) → group dim → person steps out + thẻ gỗ → plaque lifts → chosen «Chào hỏi»/«Hỏi han» → rules card → result → back to the map → Vườn hoa (group/person/plaques) → Thủy tạ → Đình cờ → Non bộ → map. Real game events appear as they come (Kỳ ngộ, a buổi turning).
Re-run: `KSEED=23 SAVE=<life.json> node dev/test/nhv/mklife.js` once, then `node dev/test/nhv/record.js <fold|ipad> <out>`, ffmpeg trim at marks.off, `python3 dev/site/cdn_sync.py img/_review/nhv-areas`.

## Known / honest notes
- Fold: the garden map fills the leather height (kit §76 fit), so Thủy tạ / Non bộ hotspots sit under the kit right column; the kit rows below name all five (MAIN's note). The area scene hides the kit right column `.kshR` on kv1 only (as the reviewed ring4 mock; the area needs the stage width).
- Kit (KK32, session inactive when I wrote): a CLOSED plaque name «Bàn tán về Hoàng hậu Dư Sơ Ảnh» is cut at 3 lines (kitPick fitNames, kv1 152 px and iPad) — kit fix with the ✓/✕ work.
- `img/pl2/hotspots.json` not edited: it is regenerated by pl2_sync.py from raw PL files I do not have; the garden hotspots live in ONE place, `BAL.area.vuon[].hs` (ART-NHV numbers), fed into `KPM_DATA.spots.nhv` at run time.
- Button-crawl core gate «Ô lưu · Lui close did not close» FAILS on LIVE 5e013076 too (ran the crawler on main's index.html) — pre-existing, not from this branch.
- Etiquette rules (bất kính / hỏi lén, OD 24/11 ~07:58Z, ~08:12Z) are Foreman D's job, not built here. Only Ngự hoa viên has areas; law-11 places of AREA_PLAN §5 not done.
- Same people on both devices is proven at the same khắc (map); a real NPC event (menEnc, Kỳ ngộ) can spend time on one device during the scripted test, then that area is compared with its own record.

- Videos: a few in-between frames are the game's own (place-arrival act page flash ~0.5 s on Fold, picture-loading petals ~1 s on iPad, «Buổi chiều» turn when the chosen act used the last khắc).

## r5 (MAIN 149/150 asks, 26/11 ~00:20Z) — review/nhv-areas 26db71bf
- MERGED review/kit-stage 979d5ed7 (KK33/34): plaques now lift + green ✓ / ✕; ✓ chooses, the body tap no longer chooses (OD 25/11 ~21:55Z). Videos tap ✓.
- All 80 ART-NHV area states used directly (BAL.area.art.areaHave "*", no «tạm» fallback); map 16 states.
- Garden map = kit kitPalaceMap .mapv inside .game.maptab #panel = the same frame as every Dư đồ (ob-phu §85.6b is only the sub-tab-row rule; no private variant). The kit right column on maps is the same chrome as the LIVE main Dư đồ.
- NEW videos: img/_review/nhv-areas/nhv5-{fold,ipad}-{1x,2x}.mp4 + sheets (looked at every frame; ✓/✕ frame checked on both).
- Area test 51/55: all FAILs kit (kitPick: closed plaque name cut at 3 lines; Fold 6-plaque band last plaque under the stage bottom at Đình cờ; Fold ✓/✕ over the neighbour plaque name) → KK35 session_01V1ZZGzHqCfzpp7k8KRq9QL, merge its sha when sent.
- quickcheck 26db71bf: open/old save PASS; NEW vs r4: G3 kit-conform FAIL «MIXED … #mb child kstg-fig kstg-sp/kstg-me» on the event dialogs = kitStage classes from the kit-stage merge (not jnhv), and perf tab 679 vs live 512 (limit 666) / buổi 3910 vs 1833 (runs 1705–4059 vs live 1623–5194, noisy). r4 a04a1e75 (before the merge) passed perf (tab 610/584) and kit-conform → both come with kit-stage 979d5ed7; KK35/MAIN to judge. button-crawl «Ô lưu · Lui» pre-existing on LIVE.

## r6 — review/nhv-areas 7f4d653f (26/11 ~01:30Z)
- MERGED review/kit-stage 3aacdd30 (KK35 kitPick name fit): PLAQUE-CUT gone. Area test 55/57: the 2 left = Fold PLAQUE-OFFSTAGE (4-line plaques push the 6th plaque under the stage bottom: Vườn hoa «Hắt nước», Thủy tạ «Cảnh báo nàng ta») → KK35.
- NEW `dev/test/nhv/art-states.js`: **96/96 PASS** — garden map 16 + 5 areas × 16, each mùa × buổi loads ITS OWN painting through the game's path functions, no «tạm».
- quickcheck 7f4d653f: open / old save / perf (render 275/268, tab 596/579, buổi 1878/1795 ms) / kit-conform / button-crawl PASS; **G4 92-look-dedupe FAIL, INTERMITTENT**: «real tap on the mood seal opens «undefined»» (home screen, realtap k:gone). Reruns: my branch 3 PASS / 2 FAIL; LIVE 5e013076 3/3 PASS; kit-stage 3aacdd30 alone 3/3 PASS → first read as this branch. BISECT (same load, paired runs): LIVE 0/10 FAIL; kit-stage 3aacdd30 ALONE 1/4 FAIL; my build with BAL.area.on=0 2/8 FAIL → the flake comes with review/kit-stage, not jnhv (the realtap finds the mood seal «gone» and a modal with no Q title). → KK35 / MAIN. Everything else in quickcheck PASS.
- Videos: nhv5-* (r5) stand (MAIN 150 LOOK PASS); r6 changes only the plaque name fit.

## r7 — LAND READY: review/nhv-areas 263668aa (26/11 ~03:20Z, MAIN 151)
- MERGED review/kit-stage 006579ae (KK36): look-dedupe flake fixed in the kit (portrait preload re-render), kitPick pages «Việc · 1/2» when no tier fits (no plaque off the Fold stage), ✓/✕ on the outer side.
- Gates on 263668aa: **QUICKCHECK PASS** (open 2159 ms · old save ok · perf render 255/243, tab 635/607, buổi 1831/2952 ms · core gates PASS incl. kit-conform, button-crawl, look-dedupe) · look-dedupe ×10 under 2× parallel load **10/10 PASS** · **coop-e2e alone 143/143** · **area test 57/57** (Fold=iPad same areas+people, no overlap / see-through / cut text / «???» / off-stage plaque) · **art-states 96/96**.
- Videos (NEW names, every frame looked at): img/_review/nhv-areas/nhv7-{fold,ipad}-{1x,2x}.mp4 + nhv7-*-sheet.png — https://ctm-img.victoria-tntt.workers.dev/img/_review/nhv-areas/index.html

## r8 — review/nhv-areas c685b0d8 (26/11 ~04:30Z, MAIN 151 look point)
- The grey shapes MAIN 151 saw = KIT §59.1 silhouette art file img/kit/unknown-fig-{f,m}.webp (.ksil), used for servants with no record object and strangers. FIXED: servants get the painted figure of their role (fig-maid / eunuch / man via figFor, stable per name); strangers keep their own painting, softened (blur + less colour). area-test now FAILS on any stand-in (GREY-STANDIN) → **60/60 PASS**.
- quickcheck c685b0d8: open/old save/perf PASS, core gates PASS except G4 next-dead «Sang buổi» which is FLAKY ON LIVE TOO (paired reruns: mine 3/3 PASS, LIVE 2/3 PASS).
- Videos NEW names: img/_review/nhv-areas/nhv8-{fold,ipad}-{1x,2x}.mp4 + sheets (looked at every frame: no grey shape on any area scene; the only grey ghosts are LIVE screens outside the garden — the home room stand-in on Fold's first frame, the Kỳ ngộ card figure on iPad → j59 / kitFocus family, not jnhv).

## Whole-family scan for the KIT §59.1 grey stand-in (MAIN 151, law 11) — callers OUTSIDE jnhv on 38da8047 (for the kit keeper; not changed here)
Grep `unknown-fig | .ksil | j59sil | j59unkSrc(` in dev/build/j*.js:
- j59.js (15: room/place stage — j59fill stand-in for people with no figure, j59unk strangers, load-wait silhouette in slot, .j59sil/.ksil CSS) — the Fold home-room ghost in the videos.
- j60.js (scene name tags + figures: strangers as grey silhouettes), j87.js (week book / kitStageFig fallback), j90.js (kitFigOf: role/sex silhouette fallback), jk4.js (kitStageFig error → silhouette), jreveal.js (krv reveal: silhouette until known).
- jhaohuu.js (hảo hữu unknown: stage figure = unknown-fig-f), jrank.js (rkFig fallback), j79.js (picker placeholder), jdfv.js / jgreet.js / jfigseal.js (skip or wait on unknown-fig), jph.js + jkit.js + jload.js (load-wait ghost img[data-kwait] .55 + body box), jkitpage.js / jfxkit.js (kit page samples), j61.js + jpm.js (k61SilChip / kpmSil, both return "" = off), jimg.js (asset note), jroute.js.
→ the people tab / Hậu cung lists / encounter (Kỳ ngộ) / home room ghosts come from j59 / j60 / j87 / j90 / jk4 / jreveal / jhaohuu. Kit keeper owns the whole-family switch to painted role figures (the jnhv rule: role figure via figFor({kind:"maid"|"man",ref:{role}}) + own painting softened for strangers).

## r9–r12 — LAND READY review/nhv-areas 5514434d (26/11 ~06:00Z, MAIN 152 look point: code-drawn loading backdrop in transitions)
- The pastel mint/pink backdrop = the in-between act page / the stage's loading look while a new painting was not yet decoded. WHOLE TRANSITION FAMILY now keeps the previous PAINTING until the new one is decoded (kit-stage rule a):
  Dư đồ → garden map (Dư đồ painting held), map → area (garden map painting held; the walk's dialogs show above), area → map (area painting held), area → area, buổi turn in the garden (scene keeps its last painting, map keeps its last state, swap when decoded), act end (area painting held while the focus layer closes). The 5 area paintings + map of the mùa × buổi are decoded in the background when the garden map opens.
- NEW `dev/test/nhv/transition-test.js` (CDP throttled 1.5 Mbit/s 150 ms, Fold + iPad, sample every 80 ms over map→area→map moves incl. a buổi turn): **1020/1020 samples show a painting** (garden map with its image, held painting, dialog, or the area scene with its painting decoded).
- Videos NEW names nhv12-{fold,ipad}-{1x,2x}.mp4 + 4 fps sheets; automatic scan of every 0.25 s frame: no flat/blank frame and no mint pastel frame (the 2 low-variance frames are the area painting under the walk dialog veil).
- quickcheck 5514434d: **PASS** (open 2213 ms · old save ok · perf render 257/270, tab 736/656, buổi 3912/5234 ms · core gates PASS). area test 55/55 (r9), art-states 96/96 (r6, art paths unchanged).
- Seen but outside jnhv: the «Buổi chiều» curtain (LIVE curtain() over the place painting) and kitFocus's blurred backdrop use the place painting `ngu-hoa-vien`, not the area painting (kit family).

~92% xong / ~80% chơi được (Ngự hoa viên khu vườn).

## LRM8 (session_01Rc5AsJkM2D2QUEQz6uUx4W, 28/11) — r4 on LIVE 5fc4bc79
PRIORITY #1 CHECK: land-remerge «LAND-REMERGE-7» OPEN (a)/(b) | main LIVE 5fc4bc79 | review/nhv-areas-lrm6-wip d9bddc97 | claims LRM7 → LRM8.
KIT CHECK: reuses kitTagKeepIn (§93.5b, own-scale K-TAG-OWNSCALE 4f752a6c, test dev/test/kit/tag-ownscale.js PASS), kitPick + kitPick.postBox (§98.1), figFor (§95.4). No new kit part.
- Merge LIVE 5fc4bc79 (built-only conflicts, index.html/sw.js rebuilt, assets.json = LIVE; MODGATE = LIVE + jnhv.js; 0 deletions).
- (a) LRM7 Fold Thủy tạ crossings (2 px / 7 px): two holes in jnhv yieldFaces, found by reading the code (the drifting life no longer reproduces the case on LIVE 5fc4bc79 nor on the rebuilt LRM7 life):
  1. per-person split: the moving members were placed BEFORE the staying members of the same group were on the floor (occ) → a mover could land on her own staying follower. Now stayers first, movers after.
  2. a group placed earlier never counted a later group that ends up staying where it stands (overlap-only with no gap, or a split stayer) → `stay(q)`: a stayer whose body crosses someone already placed steps back about her own feet (smaller) until she crosses no one (≥ BAL.area.faceMin).
- NEW (found by the FACE family on the rebuilt life): NHV.layout() during a step-out reset the speaker's z to 10+z (and her followers') while their step-out place stayed → the speaker could be drawn behind bystanders, and the scan counted her as a bystander («FACE-COVERED Hoàng hậu Hứa Thải Vi» 7 % BEFORE / 4 % with (a) only). layout keeps z 30 / 29 for the stepped-out group.
- NEW test dev/test/nhv/yield-fuzz.js (seeded, both devices, every area, first/last group as speaker): moves every bystander group by a random offset (BIAS, PACK=1 packed side by side) and re-runs the board's yield; checks OVERLAP + FACE rules. NOYIELD=1 sensitivity: 8 crossings + 27 faces in 48 trials (the test bites).
| run (life2 = mklife KSEED=4 on eaa84645, life4 = mklife KSEED=4 on 188c1da7) | BEFORE 188c1da7 | AFTER |
|---|---|---|
| plate-edge-scan life2: OVERLAP · FACE · plates off · size off | 0 · 1 (z reset) · 0/255 · 0 | 0 · 0 · 0/270 · 0 (KK60 idem 0 changed) |
| plate-edge-scan life4 | 0 · 0 · 0/243 · 0 | 0 · 0 · 0/256 · 0 |
| yield-fuzz BIAS (180 + 240 trials) | PASS | PASS |
| yield-fuzz PACK (180 + 240 trials; 280 + 343 yields) | PASS | PASS (295 + 344 yields) |
| yield-fuzz NOYIELD=1 PACK (sensitivity, 48 trials) | 8 crossing · 27 face | – |
| area-test life2 · life4 | – | 69/69 (a first run 63/64 = clock moved mid-test, stamp 1/3/0/1→1/3/0/2) · 55/55 |
| tag-ownscale.js | – | PASS |
(a)-only build showed the z-reset face 4 %; gone with the z fix.
- (b) for RV: «plate yielded 17–32 % behind the speaker's stepped-out follower» stays listed as design (PLATE-COVER «by follower/speaker group»: 3–7 per life). Cause = LRM5 stepOut puts the follower row at the floor's left end; not changed here.
- Merge LIVE e1130869 → 2cc8fcd6 (built-only conflicts; ancestor e1130869 TRUE, 0 deletions, MODGATE = LIVE + jnhv.js, assets.json = LIVE, 0 lookbehind). On it: plate-edge-scan life2 PASS (264/264 plates, OVERLAP 0, FACE 0/17, size 0, people 0/389, PLATE-COVER 0 fault · 4 design) · area-test life4 54/54.
- Stills looked (container-local /home/user/wt/l8out/edge2m, edge2a): Fold Vườn hoa / Thủy tạ, iPad Vườn hoa. (b) is plainly visible on Fold Thủy tạ person1: the yielded «Đáp ứng Người lạ» plate reads «Đáp ứ / Ngườ» behind the speaker's follower (23 %). RV decides: design, or a follow-up (the follower row is LRM5 stepOut; a fix = count the yielded group's PLATE span against the follower row too, or put the yielded plate in front, z above the follower).
- Merge LIVE 06f1c98a (LR-RULES-2 unit C) → real source conflicts assemble.py (list union: LIVE + jseason/jmcwarn kept, + jnhv.js) and KIT_REQUESTS.md (both blocks kept); gate: ancestor TRUE, 0 deletions, MODGATE = LIVE + jnhv.js, assets.json = LIVE. On it: plate-edge-scan life2 PASS (246/246, OVERLAP 0, FACE 0/14, size 0, people 0/354, PLATE-COVER 0 fault · 3 design) · area-test life4 57/57.
