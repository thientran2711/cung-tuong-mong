
## 3. BUILT: review/e2-simplify-b 91c8c57f

**Base:** review/e-n4-serv 80661e5f (same Phận sự door), plus LIVE e4d1082a, then LIVE fc86f259 merged. Both merges were clean.

**Files (sources only):**
- dev/build: j42.js, jptime.js, jagknow.js, jagstaff.js, jsvt.js, jbal2.js
- tests: dev/test/e2-simplify-b.js (new), plus 2 test expectations updated (below)

FOREMAN E2 07:46Z guard: «Merge LIVE before RV READY». Done: fc86f259.

| fold | what changed (file) | taps from home (Fold = iPad, same deck path) |
|---|---|---|
| **Việc chủ sai** | jptime.js srvCards wrap: the Phận sự row IS «Giúp hết lòng». One tap = walk + errand done + result. Before, the row opened the SAME answer card again (tiers inside a tier). The master's notice (status icon «Nghe lệnh») keeps all 3 answers (qua loa / từ chối), so nothing is cut. A walk that cannot go now keeps the order (as ptErrGo always did). The result names the errand + công lao. The no-parallel-time path (j42.js srvCards) gets the same fold: walk + done in one tap, Chủ tin = BAL.errand.tin (law 4: was a typed 3 on the «Làm xong» chip). The done errand's chip leaves the stage (j42 srvErrandDone, whole group incl. the old chip path). | LIVE 5 (Hành sự › Hầu việc › nặng › answer card › Giúp hết lòng) → **3** |
| **Dò la cho chủ → Bẩm tin** | j42.js srvTellNow: news is bẩm to the master in the tap that finds it: the master gets SRVA.tellMis.ev (1) piece and Chủ tin +5, and the line names what REALLY changed (a piece only if the deed cap let it in, law 3/6a). Whole group (law 11), every intel source: Nghe ngóng (jagknow.js:265), Canh chừng (jagknow.js:259), Tự đi dò la (jagknow.js:267; its 2nd duplicate piece is gone), servant chat (j42.js:366), Hỏi thăm (j42.js:549), jsvt.js:149. «Bẩm tin dò được» shows only for a save still holding old news. NPC servants the same (law 1): jagknow.js:233 knTellNow (listen report → evidence + loyalty at once; scout no 2nd piece), jagstaff.js:130 ask. Hence no pending tellMis act. | LIVE ≥6 (door › row, then walk › master › Bẩm tin) → **3** |
| **Theo hầu chủ** | j42.js: walk + «Hầu bên cạnh chủ» roll in one tap (the NPC maid's `beside` act with `at:` her place). The card face shows the odds word + Chủ tin +2 / hỏng −1. The pop-up button stays for when she is already there. srvGoTo(k, qOk) lets the tapped walk pass a notice the same tap queued (a goal done), which made the walk silently fail. | LIVE 4 → **2–3** |

**Evidence (FOREMAN E2 guard):** «FOR FOREMAN D» note at END of FOREMAN_D_STATUS (handover ef3f8c74), with file:line.
- It is the same evA call and the same single piece.
- Only the scout duplicate is removed.
- The «Chứng cứ» door and the pool rules are not touched.

**Tests** (scratch outputs /home/user/wt/simpb-out, not in git). Baseline = the branch base 6627bfa6 (e-n4-serv + LIVE e4d1082a), built the same way.

| test | this branch | baseline |
|---|---|---|
| dev/test/e2-simplify-b.js (A errand one tap, B dò la bẩm at once + no dead button + old news kept, C follow + beside, D NPC listen at once, E old save) | **ALL OK**, Fold 755x1000 + iPad 1180x820, 0 page errors (also after the fc86f259 merge) | n/a |
| e-n4-serv.js | ALL OK (after the merge too) | ALL OK |
| maid-mis-away.js | PASS after the update: «Bẩm tin dò được» is no longer a standing master act (only with old news), comment in the test | PASS |
| servant-trust.js | 107/108; only «servMonth wrapped» fails, the same as the baseline. The «she talks» check was updated: news bẩm at once, nothing pending, covert-talk cost still lands | 1 FAIL (the same) |
| role-parity.test.js | 25 gap cells, **identical** to the baseline (no cell in my area; the same 25 RV-216 saw on LIVE) | 25 |
| ag-know / ptime / ptime2 / kn-late | the same FAIL lines as the baseline, line for line (kn-late 4/4 PASS) | same |
| kit-std-scan (REPORT_ONLY) | FAIL 16 = LIVE 16 (X06/X08, pre-existing) | 16 |

**Not run, honest limits:**
- **act-audit:** it has no cung-nữ scenario (see the e-n4-serv note). The e2-simplify-b test plays the three changed doors' ③ named result instead.
- **find-ability path.js:** it has no maid-road path. The tap counts above are from code, and the test proves each fold runs in ONE tap from the deck door.
- No new UI part (law 9): only card text and results changed.

**Not built: Thái hậu Cầu xin tier words.**
- It is one jtalkset SETS row: `["xinth",["th"],[["nhẹ",/^Xin son phấn/],["vừa",/^Xin Thái hậu đỡ lời/]]]`.
- jtalkset.js lives on talk-merge, which is not yet on LIVE (fc86f259). The lander or TALK-MERGE can add the row once it lands. It is a 1-line follow-up and not a chain.

**For the reviewer:**
1. On LIVE (parallel time on), «Giúp hết lòng» gives công lao but no Chủ tin, while the old chip «Làm xong» gave Chủ tin +3. That split is pre-existing and was kept as is (no balance change).
2. «Theo hầu chủ» can still trigger the separate «order missed» line of an earlier master order when she walks away. That is the ptime order queue, not this fold.

RV READY review/e2-simplify-b 91c8c57f

## 4. Restack on review/e-n4-serv-rv-e2 d79ab72d (FOREMAN E2 08:21Z / 08:51Z)

**New sha: review/e2-simplify-b a9b03c55.**
- It is now based on e-n4-serv-rv-e2 d79ab72d (RV-E2-5 PASS fixes) + LIVE fc86f259. The merge was clean.
- RV-E2-5 moved «Việc chủ sai» onto its OWN Phận sự card. My fold works on that card unchanged: one tap = walk + errand done + named result. Taps from home: Hành sự › «Việc chủ sai» = **2** (LIVE 5).
- Test A now taps the own card (runOpt on the deck card).
- Results after the restack:
  - e2-simplify-b.js ALL OK (Fold 755x1000 + iPad 1180x820, 0 page errors)
  - e-n4-serv.js ALL OK (the reviewer's version)
  - maid-mis-away PASS
- The other runs in §3 are unchanged: my files were not touched by d79ab72d (its diff: jdoor5 / jone / 2 tests).

RV READY review/e2-simplify-b a9b03c55
