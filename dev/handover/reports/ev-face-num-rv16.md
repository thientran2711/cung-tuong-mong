# RV-D-16 — review/ev-face-num e369c40c (EV-FACE-NUM + EV-FACE-NUM-2) — FAIL 1

PRIORITY #1 CHECK: OD law 3 + OD L2677–2678 (Tốn exact; Được / Mất / Thành / Bại marks only; exact numbers only in result card + Sổ ghi) + law 4 + law 9 | main: brief named 482f9c25, LIVE is now 63dbf936 (F-KHOST3) | review/ev-face-num e369c40c | claims EV-FACE-NUM rows.
KIT CHECK: the work reuses kitOff / kitWhySuc (jgrey), kit «Cần ✗» row via kitOffAttr, the jnolock «Lui» net, kaRows / markTxt / kitHint (read only). No private chip / row / frame found (law 9 OK). kit-std-scan REPORT_ONLY Fold + iPad: branch 16 = LIVE 16 (X06 12, X08 4, court tab, files not touched).

## Merge
The branch is no longer a fast-forward of LIVE (LIVE moved 482f9c25 → 63dbf936). Merged on `review/ev-face-num-rv16` (70fe0307): code merges clean; the only conflict was a dev/kit/KIT_REQUESTS.md append, resolved as a union. index.html was built offline (CTM_IMG_BASE="") and is not committed.

## Verdict per claim
| # | claim | result |
|---|---|---|
| 1 | Sức cost > held Sức greyed at the core | **PASS**. j3 `optWeak` follows the same pattern as the Bạc gate in showModal / chooseM / co-op thin chooseM. The reason comes from the existing kit `kitWhySuc` through `kitOff`, so the card shows the kit «Cần ✗ thiếu 11 sức (cần 25, có 14)» row (DOM), like a Bạc grey. `__offSuc` reopens the road once she has the Sức. No soft-lock: when every road is Sức-short, the jnolock DOM net (`kitDomDead` → `__nlDom`) adds «Lui», and the chooseM wrapper keeps it. REAL TAP Fold 755x1000 + iPad 1180x820, j7 fire at Sức 14: «Lao vào cứu người» (Tốn Sức 25) is drawn grey. Tapping it changes nothing (Sức 14, card stays), the open road «Chỉ huy cung nhân dập lửa» enlarges, and «Chọn lá này» runs it. Shots looked at 3×. suc-gate.js PASS 7/7 on the merge; MUT=1 on the LIVE build FAILS 4 (grey / reason / refuse / Lui). |
| 2 | j7 doctorblack Danh from BAL + Bại row | **PASS**. `BAL.eff.j7.doctorDanh` (law 4). Face on both devices: «Bại Danh −−, bị phạt» (marks, OD L2678). REAL TAP with a failed roll: Danh −5, Đức −6 (= Tốn Đức 6). The result card says «Mất Danh −5 · Đức −6» (exact numbers, law 3). |
| 3 | jagacts3 «Cài tai mắt» face (Bạc on Thành, Danh on Bại) | **FAIL F1**, see below. Bạc is correct: the kit moves it to «Tốn 1 khắc · Bạc 15 (khi thành)», exact. Danh is NOT on the face she sees. |
| 4 | scans | suc-gate as above. ev-face-num-scan / act-face-sum numbers not re-run (each run takes about an hour, act-audit longer); scripts are additive tests and change no game code. |

## FAIL
**F1 — dev/build/jagacts3.js:27: the new Bại Danh piece is cut from the real face.**
Repro (iPad 1180x820, Hành sự → «Tai mắt» card → tier list): «Tai mắt · nặng · Hiểm — TỐN 1 khắc · Bạc 15 (khi thành) — THÀNH một vị thái giám làm tai mắt cho ta — BẠI không mất bạc». A failure applies `l:{danh:-3}` (BAL.ag.par3.eyes.l), but the face says nothing about it (law 3 «Mất clear before the tap»; the brief's claim 3 is not met).
Cause: the x reads «bại: không mất bạc, Danh −3; …», and the kit lv-0 cut (K-HINT-CUT, OPEN) keeps only the first failure piece. In doctorblack the worker put Danh first for exactly this reason; here it was put second.
Proof of fix: in-page wrap swapping the order to «bại: Danh ${balSg(X.l.danh)}, không mất bạc; …» → the same tier face reads «BẠI Danh −−».
Fix family (law 11): in every x this diff wrote, put the stat piece first in the bại / hỏng clause (here only jagacts3:27 is left), until K-HINT-CUT lands.

## Gates (on the merge 70fe0307)
- one-core-guard PASS (fails 0).
- oldsave-r1 (LIVE 63dbf936 build → branch, 755x1000 / 1180x820 / 1366x1024) RESULT 16/16.
- kit-std ≤ LIVE (16 = 16).
- quickcheck: not fully run. step 1 «own build» cannot pass on an offline box: the branch does not commit its build, and the coordinator rebuilds with the CDN on landing. coregates.sh (core gates + quickcheck.d hooks: webkit-boot, button-crawl …) was stopped by the 30-min background limit before it finished; the quickcheck.js open / old / perf steps were not reached → the coordinator runs quickcheck on landing.
- 0 page errors in every shot run.

## Notes (not blockers)
- N1: `optWeak` allows a cost that takes Sức to exactly 0, and Sức ≤ 0 at the turn end is death (j3:204 kietDue / kietSave). jnolock keeps `BAL.nolock.keep.suc` = 1 for its own swaps. This is not worse than LIVE (LIVE took any amount). FOR FOREMAN D: decide whether optWeak should use the same floor (one rule).
- N2: kitNoLock runs before j3 un-greys a Sức road whose Sức came back while it was queued, so «Lui» can sit beside an open road (a harmless extra leave).
- N3: pre-existing, OPEN at the kit: j7 fire Thành «thiện cảm +mười hai» (K-NAMED-REL-MARK).
- N4: j7 doctorblack card: «Danh −−, bị phạt» wraps «, bị phạt» onto its own line in the narrow iPad card (kit row wrap).
- Shots: scratch only, nothing in git or on the CDN; harness at scratchpad shots2*.js (casts j7 cards with the j95b motive gate and the j68 pacing gate off, dlgs off; real mouse taps; stage «Chọn lá này»).

~ctx at report: high; no rollover needed (review done).
