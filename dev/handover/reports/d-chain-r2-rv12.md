# RV-D-12 — DELTA review of review/d-chain-r2 d768a312 (Foreman D c3 session_01964izCigzrahTncg7N5cvD; reviewer RV-D-12)

PRIORITY #1 CHECK: START_CORE ★ law 2 «NO MULTI-STEP CHAINS» (OD 30/11 ~08:05Z) + OD L2732/L2733 + law 3/9/11 | main LIVE 482f9c25 (was 46c4d082 at brief; branch base 541d6edc) | review/d-chain-r2 d768a312 (this), then 11b4cda2 (FAIL 2 delta); prior FAILs 5ac8c29f (RV-D-5), eea9a056 (RV-D-9, dev/handover/reports/d-chain-r2-rv9.md) | report d-chain-r3.md §D-CHAIN-5 | claims D-CHAIN-5 done → RV-D-12; K-HINT-ROAD: keeper review/kit-hint-road 2d39a6c0, B-RV-7 LAND READY review/kit-hint-road-rv7 cb3e94b406 (FOREMAN_D_STATUS 01/12 ~04:45Z), NOT on main 482f9c25.
KIT CHECK: reuses the kit option card (`button.ka` / `.opt` rows Tốn / Thành / Bại / Kèm + odds word), the act «Cần» need list (kaTimeNeeds / data-kneed), the kit hint face (kitHint / kitHintPhrase jk2b), the focus plaque (kitFocus btnHTML / faceHTML, kitActCore, kitFaceOf) (dev/kit/KIT_CHECKLIST.md). No new kit part / CSS / chip in d768a312; 11b4cda2 adds only B's K-HINT-ROAD kit hunk (same hunk as 2d39a6c0, adapted to the 541d6edc base: no kitHintNamed there). kit-std-scan REPORT_ONLY Fold + iPad: **16 (X06 12 · X08 4) = LIVE 16**.
START_CTX ≈ 3 %.

## VERDICT: **FAIL 1 NOT FIXED** (one new fault on the focus-plaque path) · FAIL 2 fixed on 11b4cda2 · overall **RV FAIL** review/d-chain-r2 d768a312 (and 11b4cda2: jdf unchanged there)

Card door, in-person door, place pop-up, doAct, focus-view tap (doorFocus) are all right now (khắc / Bạc / Đức on the face = what the tap takes; take route conditional; no game before a plot face). The one thing broken is the **focus-view plaque face** D-CHAIN-5 (d) rewrote.

Build: assemble + build_site offline (assets.py 403 = expected) → index.html byte-identical on d768a312 and on 11b4cda2. Deletions vs 541d6edc: only dev/test/kit-wear-row.js (allowed). LIVE merge not judged (lc51-b, per brief).

## 1. FAIL list (for the fixer)

1. **LAW 3 + law 9 — the person focus-view plaque of a ONE door whose pick is a prepared plot shows raw HTML in its Tốn row.** jdf.js `dfActs` (D-CHAIN-5 (d)) sets the plaque's host `ton` to `j70TonL(P70).map(x=>String(x).replace(/ -(\d+)/," $1")).join(" · ")`. `j70TonL` returns the kit `fmt` html (`<span class="r">Bạc -20</span>, <span class="r">Đức -2</span>`), and the replace only drops the FIRST minus in each piece. Since dfActs also sets `duoc` / `mat` (kitFaceOf), `hasFace(a)` is true, so jfocus `faceOf` hands the host `a.ton` straight to `faceHTML`, which `esc()`s each piece → the player reads the tags as text.
   - Proof (d768a312, Fold, the game's own `dfData(0)` → `kitFocus.btn(D,0)`, the plaque of «Hạ uy thế» whose ONE pick is Tung tin đồn as a plot): lifted face text = «Khó lường **Tốn 2 khắc · <span class="r">Đức 2</span>** Được không Mất không»; at rest the same plaque reads «Tốn Tung tin đồn: 2 khắc, Đức 2 · Vu oan: 2 khắc». dfActs `ton` = `2 khắc · <span class="r">Đức 2</span>` on 8/8 targets where the pick is a plot (poison or rumor). With a paid price the piece is `<span class="r">Bạc 20</span>, <span class="r">Đức -2</span>` (second minus kept). Before the delta the host ton was plain text (`talkK + " khắc"`, bạc, tonx).
   - Who sees it: every focus view (BAL.df.on = 1, the figure view her devices open) on a rival whose «Hãm hại» / «Hạ uy thế» ONE pick is a plot (the ONE door option carries `k` = the picked member, so `j70PlotOf(p,o)` is true for the door button itself). The offline box has no figures, so I could not draw it on screen; the strings above are the exact html the plaque renders.
   - Fix: the plaque Tốn must be plain kit pieces: strip the html and split on «, » (one piece each: «1 khắc», «Bạc 20», «Đức 2», «Bạc 40 khi người ấy nhận»), minus dropped on EVERY piece (global replace) — or simpler, leave `ton` to the source card's own Tốn row (kitActCore already reads C.ton from `src`) and pass only the plot pieces as plain text. Then add a focus-plaque check to d-chain-plot-scan `SCAN_VIA=focus`: dfActs `ton` has no «<», its pieces = the drawn door row Tốn pieces (ONE khắc = c.kh, take conditional). Law 11: this is the only host `ton` built from j70TonL (j70FaceLine uses it inside a kit line, which is right).

## 2. What PASSES (FAIL 1 delta)
- **Card door** (Hậu cung consort card, mkP("door") → doorCardBtn) — my real mouse taps, d768a312:

| device | act (plot face) | drawn Tốn | tap Δ (khắc · Bạc · Đức) | started |
|---|---|---|---|---|
| Fold | Hạ độc | 1 khắc · Đức 2 · Bạc 40 khi người ấy nhận | 1 · −40 · −2 (servant took it) | plot «mua cung nữ rắc độc nước rửa tay» |
| Fold | Hủy dung | 1 khắc · Đức 2 | 1 · 0 · −2 | plot |
| Fold | Tung tin đồn | 1 khắc · Đức 2 | 1 · 0 · −2 | plot |
| Fold | Rút thẻ bài | 1 khắc · Đức 2 | 1 · 0 · −2 | plot |
| iPad | Hủy dung | 1 khắc · Đức 2 | 1 · 0 · −2 | plot |
| iPad | Tung tin đồn | 1 khắc · Đức 2 | 1 · 0 · −2 | plot |
| iPad | Rút thẻ bài | 1 khắc · Đức 2 · Bạc 40 khi người ấy nhận | 1 · 0 · −2 | refused («Mưu bị lộ», nothing paid) |
| Fold / iPad | Hắt trà (act now) | 1 khắc · Đức 3 | khắc 1 | act now (eea9a056: face «2 khắc», tap 1 → «Cần» khắc fixed) |

- **In-person door** (doorOpen): Fold Hạ độc «1 khắc · Bạc 20 · Đức 2» → 1 · −20 · −2; Fold Tung tin đồn «1 khắc · Đức 2» → 1 · 0 · −2; iPad Hạ độc «1 khắc · Đức 2» → 1 · 0 · −2. (Hủy dung / Rút thẻ bài are not members of the in-person door — same as plot-scan «no door member».)
- **Place pop-up** (the j15 person pop-up, ONE door button): drawn door face «Ngáng chân: 2 khắc, Đức 4 · Hạ độc: 1 khắc, Đức 2, Bạc 40 khi người ấy nhận» (take route conditional, ONE khắc per member); the button's own handler talk(oi) ×8 targets: every Hạ độc pick spent khắc = c.kh (spend wrapped: one call, from c.go), Bạc = face (0 or 20), Đức −2. (I tapped the pop-up through its handler, not the mouse: on this box the stage pop-up sits under the dawn / kxcatch layer.)
- **Focus view tap** (doorFocus): plot-scan `SCAN_VIA=focus` — no on-figure game on a plot face (game 0 / eea9a056 16).
- **d-chain plottap** (DC_DOOR person,card): d768a312 **ALL PASS 14/14**; eea9a056 **FAIL 3/13** (card door «2 khắc · 1 khắc · Bạc 40», flat take) → the new checks bite.
- **d-chain-plot-scan** auto + talk + focus, 4 reps: d768a312 **SCAN PASS** (door rows card + in-person 0 bad); eea9a056 (2 reps) **SCAN FAIL 140** (card rows «2 khắc, 2 khắc» rowTon khắc −4, flat take, focus game 16).
- **«Cần» khắc / Bạc** (j63): plot = c.kh + paid-now price; act now = harmK (the khắc doAct spends). No typed 2. Read from plot / BAL (law 4).
- **one-core** guard / bind / khac / text / text-rule: **PASS 5/5**.
- **dialog-fixed**: 1 FAIL (#80 755x1000) = the known base/LIVE fault.
- **quickcheck.js** (old = 541d6edc index.html): **QUICKCHECK PASS · open 2402 ms · old save ok** · perf median new/live: render 250/246, tab 461/512, buổi 2079/1747 ms, tasks>200 ms 36/31.
- Law 7 (odds words), law 1 (NPC plots: unchanged), law 9 (no new part): OK.

## 3. FAIL 2 (K-HINT-ROAD) — delta check on 11b4cda2
- 11b4cda2 = d768a312 + B's K-HINT-ROAD hunk (jk2b, same as 2d39a6c0 bar the base) + KIT.md line + kit-hint-road.js + plottap strict («drawn row names the road», «no false Thân thể − / Bạc −»).
- plottap 11b4cda2: **ALL PASS 18/18** (all 4 door rows Fold/iPad × card/in-person show «Bày mưu <route> …», no «Thân thể −»). The same strict test on d768a312: **FAIL 8/18** (bites).
- kit-hint-road.js 11b4cda2: **PASS (1179 checks, bad 0)**; KMUT=1: **FAIL 846**.
- On d768a312 itself the drawn rows still read «Kèm: Thân thể −» (person door Hạ độc) / «Kèm: Bạc −» (card door Hủy dung) — fixed only by 11b4cda2.
- Kit state: B posted LAND READY K-HINT-ROAD review/kit-hint-road-rv7 cb3e94b406 (B-RV-7 PASS); it is **not on main 482f9c25** yet. → FAIL 2 = fixed on the branch, land still waits for the kit to reach main (or land together with it).

## 4. Notes (not this delta; for the foreman's list)
- Take route when she has less Bạc than the price: newPlot70 pays `min(r.bac, S.bac)` and the «Cần» row does not ask for the take Bạc (conditional) — the face says «Bạc 60 khi người ấy nhận», a poor player pays less. Favourable, pre-existing.
- Act-now «Hắt trà» (card door): face «Đức 3», tap took Đức 0 on both d768a312 and eea9a056 (sent-servant act; Đức likely lands with the later result) — pre-existing, outside the plot family.
- dfActs «Hãm hại» plaque when the ONE pick is an act-now Hạ độc: host ton «2 khắc · Hạ độc: Đức 10 · Hạ độc: Bạc 4x» — pre-existing tonx text, not judged here.

## HANDOVER
Verdict given. Scratch (not in git): /home/user/wt/rv12-out — tap.js (real-tap probe `node tap.js <url> Fold|iPad card|person|popup <act> [now]`), foc.js (dfActs / kitFocus.btn plaque probe), pt.js (pop-up ONE door handler probe), logs plottap-*.log, scan-new/old.log, taps*.jsonl, onecore.log, kitstd.log, dialog.log, qc.log. Worktrees /home/user/wt/rv12 (d768a312), rv12old (eea9a056), rv12b (11b4cda2) — tests run on file:// URLs.

RV FAIL (FAIL 1 not fixed: focus plaque raw html) · FAIL 2 fixed on 11b4cda2, land waits K-HINT-ROAD on main
