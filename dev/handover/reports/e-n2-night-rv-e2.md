# RV-E2-10 — review of review/e-n2-night @ 79376548 (E-N2-NIGHT c4 + E2-N2-NIGHT-2), reviewer session_01DgYSWoh84YjZQHQfcvmk2v (FOREMAN E2 pool)

PRIORITY #1 CHECK ('Chặn ngự giá|Xin ân điển|e-n2-night'): OD 15 | ledger 1 | claims 8 | main 15 | review/* 1 (review/e-n2-night; review/night-twoway fa917db4 = MAIN seat, same 10-s card) | archive 0. Authors: E-N2-NIGHT (c4) + E2-N2-NIGHT-2 session_01DgYSWm9w29wcuGCz9EBGY3; author report dev/handover/reports/e-n2-night.md (its §E2 successor has the brief's PRIORITY #1 line ✓). MAIN 213 ruling (B) followed: no «Đêm nay» pre-pick, OD L1479 stays.
KIT CHECK: reuses kit dialog option card (button.ka.kopt / kaRows), kitOdds meter, §69 clock chip, jdoor/jone tier card, deck card; no new part, no CSS in the diff. Checklist: dev/kit/KIT_CHECKLIST.md. `REPORT_ONLY=1 kit-std-scan` Fold+iPad: branch FAIL 16 (X06 ×12, X08 ×4, all tab:court) = LIVE 93b74df9 FAIL 16, identical → 0 new.
Size BIG (core night rules + BAL). START_CTX ≈ 5 %.

## VERDICT RV-E2-10: **PASS 97a3b4b0 ★ LAND READY** (review/e-n2-night-rv-e2 = 79376548 + 2 reviewer fixes + merge of LIVE fc86f259, clean; descendant of current origin/main)

Review branch: **review/e-n2-night-rv-e2 88ff3071** = 79376548 (already on LIVE 93b74df9, fast-forward) + 2 reviewer fixes:
- 77c3b0be / 88ff3071 — **«Giữ chân Hoàng thượng» lost its Sủng gain on the face** (law 3). E2-N2-NIGHT-2 dropped the private hint, so o.x is read by kaRows; its «…khó thêm 1 bậc; không ai giành được thì Sủng ++» was split at «; » and the gain went to GHI CHÚ behind «!» (seen: face showed only «ai tranh đêm của ta cũng khó thêm 1 bậc»). A first fix «…, giữ được đêm thì Sủng ++» was cut on iPad («Sủng» then «++» clipped, looked at). Final: `…khó thêm N bậc, ${sgStat(keep.gain)} khi giữ được đêm` → face THÀNH «ai tranh đêm của ta cũng khó thêm 1 bậc» · «Sủng ++ khi giữ được đêm», no cut, Fold + iPad. night-multi.js line 80 reads both wordings (number check `shown === applied` still holds: ALL OK). Also dropped the duplicated «act:1» comment block in jnf showChoice.

## Laws
| law | result | evidence |
|---|---|---|
| 1 two-way | ✓ | Xin ân điển: ONE `favorW(p)` (j8) for her card, locked face, result line and NPC `ag2Roll` (probe: her rich {sung:3}, her poor {bac:60}, NPC bac 500 {sung:3}, NPC bac 5 {bac:60}). Night acts NPC side unchanged (jnf stealWant, keep.npcP). |
| 2 one flat set | ✓ | Hành sự H6 «Xem sổ Kính sự phòng» = jone TIER: Nhẹ Xem sổ thị tẩm · Vừa Hỏi sở thích HT · Nặng nguyệt sự (2 ways = variants of ONE nặng button, jone tierRows one row per tier, OD L2897). Dead grey HT «Chặn ngự giá» plaque gone; only live in nfParked rooms (act-move-reach F updated, PASS). KSP court «Hỏi chuyện» twin merged. |
| 3 before/after | ✓ after fix | Flip card is now an act card (act:1): odds word · TỐN không · THÀNH (night Sủng/Ân tình, own prize, có thai, ban thưởng). Bại/Kèm behind «!» = KIT REQUEST logged (FOREMAN_B_STATUS 07:20Z + B 07:45Z «keeper r3») → not a FAIL per brief. «thêm Sủng 0» gone (W0 filter). Xin ân điển result names the gift (fmt(favorW)). |
| 4 BAL only | ✓ | favor.ws {sung:3}, favor.poor 60, g {bac:6,sung:3} in jbal2; Tổng quản +BAL.eff.j21.meTop; no typed number. |
| 7 wording | ✓ (pre-existing note) | odds words from kit meter. Pre-existing on LIVE (stealX, not this branch): «có thai: khả năng rất thấp / ban thưởng: khả năng vừa» are chanceW words, not the 7-band ladder → NOTE for the stealX owner. |
| 9 kit | ✓ | no CSS / private part; scan identical to LIVE. |
| 11 group | ✓ | author scan of every Tranh sủng / Chặn ngự giá door outside the flip (only the HT plaque was dead). |
| 12 devices | ✓ | Fold 755×1000 + iPad 1180×820 shots looked at: attacker card, defender card (before/after fix), ledger-night card on the scratch merge; no overflow (scrollWidth ≤ innerWidth), no cut after fix. Option art shows «Đang thỉnh tranh…» / «tạm» (CDN art not reachable here; pre-existing kit art placeholder). |

## Tests (3 builds on this box: LIVE 93b74df9 · branch · scratch merge with night-twoway)
| test | LIVE | branch 88ff3071 | scratch 7cbdb392 |
|---|---|---|---|
| night-final run 1 | 4/7/9 ✗ | 4/7/9 ✗ | 4/7/9 ✗ |
| night-final run 2 | **4/7/8/9 ✗** | 4/7/9 ✗ | 4/7/9 ✗ |
| night-multi | ALL OK | ALL OK (after fix) | ALL OK |
| steal-mg-nf | PASS | PASS | PASS |
| night-coop-park | ALL OK | ALL OK | ALL OK |
| act-move-reach | PASS | PASS | PASS |
| timed-choice-fit Fold+iPad | — | OK | OK |
| night-twoway | — | — | ALL PASS (exit 0, twice) |
| old save (LIVE save → branch) | — | loads, renders, plays, 0 page errors; favor shows bạc for bạc 20 | — |
| kit-std-scan | FAIL 16 | FAIL 16 (same) | — |
→ **night-final #8 is flaky on LIVE origin/main itself** (failed 1 of 2 LIVE runs; passed 2/2 on branch and scratch). 4/7/9 fail on LIVE too. Not this branch.

Find-ability: KSP info ≥6 → 2 (Hành sự › H6 › tier; code read + door rows). HT «Tìm gặp» 4 → 2 to his face: code read (jgift kgmEmpMark/kgmEmpOpen, in-memory only, goTo wrapper clears on any other walk); my end-to-end harness reached «Xin yết kiến › Được yết kiến › Vào › Đi một mình» but the arrival Kỳ ngộ event covered the stage on both builds (same noise as the author's path.js) → author's forced-roll t2 stands; not re-proved end to end here.

## NOTES (not blocking)
- N1 «Xem sổ thị tẩm» now gives Tổng quản +meTop (merged «Hỏi chuyện» outcome). Deck card: 1 khắc, once per deal. At the KSP pop-up it is a 1-khắc talk (old «Hỏi chuyện» cost BAL.btn.courtHoi.k = 2 khắc) → regard a bit cheaper; acceptable, flag for balance.
- N2 NPC pick weight favor.g = {bac:6, sung:3} is static; the real gift is favorW(v) (bạc if poor, else Sủng). A rich NPC picking it for the bạc need gets Sủng (and the reverse). Better: score by favorW(v). Small; for the agent-loop owner.
- N3 KSP pop-up «Xem sổ Kính sự phòng» (jdoor so/so2) keeps ONE/2-tier shapes while Hành sự H6 is now 3 tiers — two shapes of one matter (pre-existing pop-up side). FOLLOW-UP law 11.

## INTERACTION with review/night-twoway fa917db4 (MAIN seat; same 10-s card on ledger nights)
Merged both on LIVE in **review/e-n2-night-x-twoway-rv-e2 7cbdb392** (scratch, not for landing as is).
- ONE conflict: dev/build/jnf.js showChoice attacker options (night-twoway moved them into `attOpts(t,pick,thanh)`; e-n2-night removed `hint:nfHint(…)`). Resolution: take attOpts, drop its two `hint:nfHint` (as e-n2-night).
- DOUBLE BEHAVIOUR (silent, no conflict): night-twoway's ledger-night card (ldAsk, pid «nfld») has no `act:1` → it would render in the kit EVENT form (odds + «Tốn: không» only, no Được) while the played-tối card (nfch) renders as the act card — same 10-s choice, two looks (law 3 / law 11). Fix in scratch: `act:1` on the nfld Q.unshift. Shot Fold+iPad: nfld card = same act card (odds · TỐN không · THÀNH «Hoàng thượng sang cung ta đêm ấy: Sủng +, Ân tình +, thêm Sủng +, có thai …»).
- ldX (night-twoway) prints `M.win` without the W0 zero filter that e-n2-night added to stealX → «thêm Sủng 0» can come back on the ledger card. Use the same filter.
- **FOLLOW-UP for MAIN:** whichever of the two lands second must (1) take attOpts without hint, (2) add `act:1` to ldAsk's nfld card, (3) give ldX the W0 zero-prize filter. Scratch 7cbdb392 has (1)+(2) and passes night-twoway / night-multi / night-final(=LIVE) / steal-mg-nf / coop-park / timed-choice-fit.

## Perf (quickcheck.js interleaved A/B vs LIVE 93b74df9, --runs 5, same box; full quickcheck.sh timed out at 25 min in coregates → ran the browser part alone, old-save inside it ✓ «Cao Tuyết Kiến», 0 errors)
Run 1: render 362/295 · tab 656/714 · buổi 2321/2238 · tasks>200 73/50 · longTaskMax 4725/2672 → script FAIL (longTaskMax, day-life ceiling 72).
Run 2: render 329/307 · tab 625/609 · buổi 2709/2144 · tasks>200 44/40 · longTaskMax 2224/2797 → every median inside perfgate.json; tasks +10 % (< 30 %, MAIN 213 rule); only one single day-life run 75 > ceiling 72 (day lives 45/75/37/43/62) → script FAIL on that one absolute ceiling.
Reading by MAIN 213 05:28Z rule (render/tab/buổi medians = gate; tasks>200 report only, FAIL only if >30 % over same-run LIVE): run 2 PASS, run 1 FAIL (tasks +46 %, longTaskMax). The two runs disagree → box noise (LC48: LIVE alone 28–103 tasks). **The lander re-runs quickcheck on its own bundle as usual.**

## Final re-merge on LIVE fc86f259 (moved during the review)
Clean merge; LIVE's changes in j15/j2/j8/jbal2/jone are other matters (WHISPER-TGT kid picker, word-clear, mg bundle). Re-run on 97a3b4b0: night-multi ALL OK · act-move-reach PASS · steal-mg-nf PASS · night-final 4/7/8/9 ✗ (= LIVE's set incl. flaky #8) · probe (KSP deck cards, Xin ân điển variants) unchanged, 0 page errors.
The branch adds no per-render work (directActs runs only in deal(); favorW is O(1); jgift adds one capture click listener + a goTo wrap).
