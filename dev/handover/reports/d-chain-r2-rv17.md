# RV-D-17 — DELTA review of review/d-chain-r2 5c501874 (Foreman D session_01964izFdVJRm2vBKhDEMHT8; reviewer RV-D-17)

PRIORITY #1 CHECK: OD law 2/3 + law 9 + law 11 (OD L2677 Được/Mất marks only, Tốn exact) | main LIVE 63dbf936 | review/d-chain-r2 5c501874 (this), 11b4cda2 (mutation base), d768a312 (pre-K-HINT-ROAD) | prior FAILs reports/d-chain-r2-rv12.md, -rv9.md, -rvd.md (RV-D-5) | K-HINT-ROAD keeper review/kit-hint-road 2d39a6c0, B land candidate review/kit-hint-road-rv7 cb3e94b4 | claims RV-D-12 archived, D-CHAIN-5 rolled.
KIT CHECK: reuses the kit focus plaque (jfocus kitFocus.btn / faceHTML / kitFaceOf / kitActCore), the kit option card (`button.ka` rows Tốn / Thành / Bại / Kèm + odds word), the kit hint (jk2b kitHintPhrase + KIT_HINT_ROAD) (dev/kit/KIT_CHECKLIST.md). No new kit part, CSS, chip or row in the delta. kit-std-scan REPORT_ONLY Fold + iPad: **16 (X06 12 · X08 4) = LIVE 63dbf936 16 (X06 12 · X08 4)**.
START_CTX ≈ 3 %.

## VERDICT: **PASS** review/d-chain-r2 5c501874 (unit delta on its own base; land still needs LD-1 restack after lc51-b + a quickcheck PASS on the restacked build — see §3, perf gate flipped on noise here)

Build: assemble + build_site offline (assets.py CDN 403 = expected) → index.html byte-identical to the committed one on 5c501874, 11b4cda2 and d768a312. Deletions vs 541d6edc: only dev/test/kit-wear-row.js (allowed).

## 1. RV-D-12 FAIL 1 — focus plaque Tốn (jdf dfTon) — FIXED
- Code: `dfTon(L)` (jdf.js:52) is now the ONE feeder of the plaque `ton` for both dfActs paths — card-button acts (plot face `j70TonL`, talk khắc + bạc + TALK-MERGE `tonx`, jdf.js:67) and in-person acts (`hk khắc` + `fmt(a.c)`, jdf.js:84): html stripped (dfTxt), «, » split (a «<way>: …» tonx piece kept whole), minus dropped on EVERY piece (global replace).
- plot-scan `SCAN_VIA=focus` (5c501874 test) against **11b4cda2 build: SCAN FAIL 16** (EXP «Hãm hại» ton `2 khắc · <span class="r">Đức 2</span> · Bạc 60 khi người ấy nhận`) → **5c501874: SCAN PASS, 384 plaques, bad 0** (auto + talk + focus, 4 reps; door rows card + in-person 0 bad; game on plot face 0).
- My own family probe (`plq.js`, every dfActs plaque of every live rival + every card-line plaque through kitPlaqueOfOpt, each also rendered through `kitFocus.btn` → `.kfoc-kb .kr-ton`): **5c501874: 333 plaques, bad 0** (no «<», no escaped «&lt;span» on the face, no minus, no empty piece). **Mutation** (dfTon replaced by a plain join): **FAIL 22** («Hạ độc: Đức -10 · Hạ độc: Bạc -36», «Món trong rương -1») → the check bites.
- **faceHTML family (law 11)**: the lifted face prints `a.ton` raw only when the host gives `duoc`/`mat` (jfocus `hasFace`). Hosts: jdf dfActs (both paths → dfTon), jkpcard `actOf` (textContent of the card's kit `.kr-ton .krv`), jkstage `kitPlaqueOf` / `kitPlaqueOfOpt` (textContent), jdfv `dfChoiceActs` (no duoc/mat → kitActCore `plain()` path), jkring `choices` / ring acts (no duoc/mat → kitActCore). No other path feeds pre-built html into faceHTML.
- **REAL taps, Fold 755x1000, focus view** (offline box: stub figure pictures routed in; the figure token tap opened DF.F via the token's own click handler after a mouse tap missed the zoomed canvas; every plaque / tab tap below = real mouse): Ngự hoa viên, rival with ONE «Hãm hại» pick = Hạ độc plot. Tab «Hại người» → plaque at rest «Tùy duyên · Tốn Quạt mực: 2 khắc, Đức 4 · Hạ độc: 2 khắc, Đức 2, Bạc 60 khi người ấy nhận · Đẩy xuống hồ sen …»; tap → lifted face «Tùy duyên | Tốn **2 khắc · Đức 2 · Bạc 60 khi người ấy nhận**» as 3 kit pieces (`ef t` / `ef r` / `ef r`), no html text, no minus (looked at the shot 3×). Tap → khắc 2 · Bạc 0 · Đức −2, plot `j70c-poison2-004` started, result «Mạch Nhi … không nhận bạc của ta» (take refused → nothing paid = conditional piece honest), no game screen.
- iPad 1180x820: the same figure tap opens the person pop-up CARD (jkpcard host, Tốn = kit row text) — its tabs «Giao thiệp 5/8 · Mưu kế 3/3 · Hại người 2/2 · Trừng phạt 0/1» seen; the random world gave no rival at a place with a plot pick in 8 page loads, so no iPad plaque-lift tap. iPad focus plaques are covered by plot-scan (dfActs is viewport-free) + the plottap iPad door taps below.

## 2. RV-D-9 FAIL 2 / K-HINT-ROAD — FIXED (kit content = B's)
- Content check: `dev/test/kit-hint-road.js` and the KIT.md «K-HINT-ROAD» line are **byte-identical** in 2d39a6c0, cb3e94b4 and 5c501874. jk2b: the 3 K-HINT-ROAD lines (`KIT_HINT_ROAD` const, `if(KIT_HINT_ROAD.test(p))return story()` before KIT_RUNNER_DIE, `!KIT_HINT_ROAD.test(it.p)` in the deadly test) are identical; the only diff is the base's missing `&&!kitHintNamed(it.p)` (LIVE-only function, not in 541d6edc) — correct for this base, LD-1 takes cb3e94b4's line at restack.
- plottap STRICT (5c501874 test, real mouse taps, card + in-person, Fold + iPad): **5c501874 D-CHAIN ALL PASS 17/17**; same test on **d768a312: FAIL 8/18** («Kèm: Thân thể −» on the drawn Hạ độc row, route not named) → bites.

## 3. Earlier items re-checked (RV-D-5 / RV-D-9 / RV-D-12) — all stay fixed
| item | check | result |
|---|---|---|
| RV-D-5 #1 face = road that runs, S Δ = Tốn | plot-scan auto + talk + focus, 10 acts × 4 targets × 4 | 0 reroll · 0 route ≠ face · 0 S Δ ≠ Tốn · 0 card ≠ Δ |
| RV-D-9 #1 ONE khắc on card + in-person door, take conditional | plot-scan door rows (card + in-person) + plottap real taps | door row bad 0; plottap 17/17 |
| RV-D-9 §4 no game on a plot face (doorFocus) | plot-scan focus | game 0 |
| RV-D-12 FAIL 1 plaque html | §1 | fixed |
| full d-chain (all cases incl. «tap», no stall) | `node dev/test/d-chain.js` | **D-CHAIN ALL PASS 36/36** |
| one-core guard / bind / khac / text / text-rule | node | **PASS 5/5** |
| kit-std REPORT_ONLY Fold + iPad | vs LIVE 63dbf936 | 16 = 16 |
| quickcheck (open, old save, perf) | `dev/tools/quickcheck.js`, 2 runs | open ok, **old save ok**, 0 page errors both runs. Perf gate trips by a hair, a DIFFERENT gate each run: (a) old = LIVE 63dbf936: render 409/305 ms (limit 405), tab 649/585, buổi 2505/2210, tasks>200 51/38, day lives [51,48,51] → FAIL renderMs; (b) old = 11b4cda2 (pre-delta, same base): render **350/410**, tab 755/762, buổi 2600/3272, tasks>200 59/64 (new faster on every median) but one day life 101 > ceiling 72 (other lives 59/33) → FAIL day ceiling. = box noise (4 shared cores), not the delta (jdf text pieces + one jk2b regex). **Land condition: LD-1 re-runs quickcheck on the restacked build and it must PASS.** |

## 4. Laws touched
Law 3 (Tốn exact before = after on the plaque, take conditional honest) OK · law 4 (pieces from j70TonL / fmt, no typed number) OK · law 7 (odds words only) OK · law 9 (no new kit part; K-HINT-ROAD = keeper content) OK · law 11 (one feeder for every plaque Tốn; family scanned) OK · law 2 (no new step / tier) OK · law 12 (Fold real taps; iPad via door taps + scans, see §1).

## 5. Notes for the foreman (NOT this unit — pre-existing, LIVE has them too)
1. **Law 3 family, LIVE 63dbf936 too: every ONE-door focus plaque lifts with «Được: không · Mất: không»** — «Hãm hại», «Hạ uy thế», «Dò la», «Tố cáo» (6/6 rivals each, my dm.js probe on 5c501874 AND on LIVE). The host takes Được/Mất from `kitFaceOf(<door button>)`, and a door button carries only its members' Tốn rows. A poisoning plaque saying «Được không · Mất không» is a false «before». Fix family (MAIN / B keeper): a ONE-door plaque reads Được/Mất from the picked member's own line (the same line its Tốn now comes from).
2. ONE-door «Hãm hại» plaque, act-now pick: at rest rows list «Hắt trà / Đẩy xuống hồ sen», lifted Tốn «2 khắc · Ngáng chân: Đức 4», tap took Đức −4 (Ngáng chân) — rest ≠ lifted member names (TALK-MERGE tonx; RV-D-12 note 3 family).
3. Focus «Giao thiệp» at rest: «Cùng chơi · nhẹ» / «Thách đấu · vừa» Tốn «0 khắc · 1 khắc» (two khắc pieces), lifted «0 khắc» — the ONE-khắc family (RV-D-9 #1) on the TALK-MERGE tier cards; not checked on LIVE here.
4. dfActs talk path prints «20 bạc» (word after number) where the kit rows print «Bạc 20» — wording order differs between at-rest and lifted.

## HANDOVER
Verdict given. Scratch (not in git): /home/user/wt/rv17-out (scan-new/-mut2, plottap-new/-old, dchain-full, plq-new/-mut, kitstd-new/-live, one-core-*, qc), probes /home/user/wt/rv17-probe (plq.js family + mutation, foc.js real-tap focus view with stub figures, dm.js Được/Mất empty count). Worktrees /home/user/wt/rv17 (5c501874 :8871), rv17m (11b4cda2), rv17o (d768a312), rv17live (63dbf936 :8874). Shots stayed in scratch, none uploaded.

RV PASS review/d-chain-r2 5c501874
