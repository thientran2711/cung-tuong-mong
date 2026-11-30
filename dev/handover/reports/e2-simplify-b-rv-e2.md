# RV-E2-14 — review of review/e2-simplify-b @ a9b03c55 (E2-SIMPLIFY-B), reviewer session_01DgYSWpsBpqgFy4JCeogRoQ (FOREMAN E2 pool)

PRIORITY #1 CHECK ('Thái hậu|cung nữ lạ|Dò la|simplif'): OD 207 | ledger 12 | claims 8 | main 15 | review/* 0 at brief time (now review/e2-simplify-b) | archive 0. Author: E2-SIMPLIFY-B session_01DgYSWn2cGUxkRAvCp2BpXi (archived). Order: SIMPLIFY ORDER MAIN 214 06:25Z (FOREMAN_E_STATUS l.883). Stacks on review/e-n4-serv-rv-e2 d79ab72d (RV-E2-5 PASS, LAND READY).
KIT CHECK: reuses the deck card (kcard ka) / jdoor tier card / master pop-up T() rows / kaRows; no new part; no CSS in the diff. Checklist: dev/kit/KIT_CHECKLIST.md. `REPORT_ONLY=1 kit-std-scan` Fold+iPad: branch FAIL 16 (2 rules) = LIVE fc86f259 FAIL 16 (2 rules).
Size BIG (time/walk + rules). Brief file dev/handover/briefs/E2-RV-COMMON.md does NOT exist on the handover branch (fbf0291d); I followed START_CORE + START_REVIEWER + the earlier RV-E2 reports' format.
Canon gap (for MAIN 214): the owner rows behind the SIMPLIFY ORDER («Coi lại toàn bộ game … dẹp hết …», OD L2934, 3-pool evidence) and the law-2 words «NO MULTI-STEP CHAINS» are NOT in dev/OWNER_DECISIONS.md (it ends at the 30/11 ~03:49Z row, 2902 lines) nor in START_CORE law 2 on the handover branch. They are only quoted in MAIN_STATUS l.1872 and FOREMAN_E_STATUS l.883. I reviewed against the order text as quoted there.

## VERDICT RV-E2-14: **PASS d457c91e ★ LAND READY** (review/e2-simplify-b-rv-e2 = a9b03c55 + 1 reviewer fix; descendant of current origin/main fc86f259; lands AFTER or WITH review/e-n4-serv-rv-e2 d79ab72d, which it contains)

Reviewer fix d457c91e:
- **«Theo hầu chủ» card face printed «khả năng cao»** (law 7 + law 4). The new face text used `chanceW()`: the old 6-band ladder with typed cut-offs (j1 chanceLvl 8/18/35/60). It now uses `word()`, the one 7-band ladder (KIT_ODDS on BAL.odds.cut). The face now reads e.g. «đến nơi chủ đang ở và hầu bên cạnh (Có cơ): Chủ tin +2 · hỏng: Chủ tin -1».
- **Built files rebuilt.** The committed index.html at a9b03c55 was STALE: it was built at LIVE f44228ee and held neither this branch's code nor e-n4-serv's (old `srvGoTo(k)`, old «Xin ân xá» / «Rời cung» deck rows, `errand` with no `tin`). d457c91e carries a correct build (`dev/site/build_site.sh`). Landers rebuild anyway, but anyone who tested the committed index.html tested LIVE.

## What the branch does (diff vs d79ab72d + LIVE: j42, jptime, jagknow, jagstaff, jsvt, jbal2 + 3 tests)
| chain | before (LIVE / base) | after | taps from home |
|---|---|---|---|
| «Việc chủ sai» (own deck card since RV-E2-5) | card › answer card › «Giúp hết lòng» › walk › chip «Làm xong» | ONE tap = real walk (`srvGoTo`, spends travel time) + errand done (`srvErrandDone`, pool: Hoàng thượng để ý · ma ma khen · hai chủ thân hơn) + result line naming the errand + công lao. The master's notice «Nghe lệnh» keeps qua loa / từ chối. | 5 → 2 (Hành sự › card) |
| «Dò la cho chủ» → «Bẩm tin dò được» | find news › hold it (S.srv.intel) › walk to master › pop-up › «Bẩm tin» | the news is bẩm in the tap that finds it (`srvTellNow`): master gets the evidence, Chủ tin +5. The pop-up button shows only for an old save still holding news. | ≥6 → 3 |
| «Theo hầu chủ» | card › walk › pop-up › «Hầu bên cạnh chủ» | ONE tap = walk + the beside roll, named result; the pop-up button stays for when she is already there | 4 → 2–3 |

## Laws
| law | result | evidence |
|---|---|---|
| 1 two-way | ✓ | NPC servants get the same fold: `knTellNow` (jagknow listen → evidence + loyalty at once; scout: no 2nd piece), jagstaff ask → knTellNow. Leftover NPC `s.intel` in old saves is still consumed by the jagstaff `tellMis` act (l.67/120). NPC `beside` already walks + acts in one act (`at:` her place). Test D: NPC master evidence 0→1, loyalty credit, no pending intel. role-parity: see Tests. |
| 2 one flat set / no chains | ✓ | Each of the 3 chains is now one tap with the whole result; no tier inside a tier (the Việc chủ sai row no longer reopens the answer card). No feature cut: qua loa / từ chối stay on the master's notice; «Bẩm tin dò được» stays for old saves; «Hầu bên cạnh chủ» stays in the pop-up. |
| 3 clear result | ✓ | Faces: Việc chủ sai «đi ngay và làm xong · Chủ tin +3 · công lao +3 · có khi …» (ptime path: ptRecvRow, no Chủ tin promised, matches what it gives). Results name the errand / the consort / thành-hỏng + the real numbers. `srvTellNow` says «chủ nắm N chứng cứ» only if `evA` let a piece in, else «chưa thành chứng cứ mới» (honest after the tap; see note N2 for the face). |
| 4 one core | ✓ after fix | `BAL.errand.tin` replaces the typed `tin:3` on the «Làm xong» chip. The old Bẩm button read `BAL.eff.j42.evSrvTalk` (=1); now `SRVA.tellMis.ev` (=1, the NPC key) → same size, one key for her and NPCs. chanceW (typed cuts) removed from the new face (fix). |
| 6a real evidence | ✓ | One real piece, same tier: the same `evA(master, consort, 1)` the old bẩm called, capped by `deedCap`, into the same evidence store, so it still feeds Foreman D's 3-pool. The «Chứng cứ» door is untouched (no jaccw / jcharge / d-evid file in the diff). Scout: the old 2nd piece (chSearch piece + later bẩm piece for the same find) is gone; the chSearch piece stays. «FOR FOREMAN D» note is at the end of FOREMAN_D_STATUS (handover ef3f8c74). |
| 6b real people / place | ✓ | The servant really walks: `srvGoTo` is synchronous, checks `walkOk`/`dayFit`/`placeEnterHook`, spends travel time, sets S.place; a walk that can't go reverts the errand (er.acc=0, sent=null), so nothing is done without being there. Test A/C: she stands at the errand place / where the master is. Bẩm-at-once has no walk by design (order text: «dò la, sau đó đem chứng cứ về»). |
| 7 wording | ✓ after fix | see fix. |
| 9 kit | ✓ | no CSS / private part; scan 16 = LIVE 16. |
| 11 group | ✓ | every intel source folded (Nghe ngóng, Canh chừng, Tự đi dò la, servant chat j42 + jsvt, Hỏi thăm, NPC listen/scout/ask). chanceW: the family is pre-existing (≈97 calls in all.js, also noted by RV-E2-10 for stealX) → FOLLOW-UP F1, not this branch. |
| 12 devices | ✓ (harness) | e2-simplify-b ALL OK on Fold 755x1000 + iPad 1180x820, 0 page errors. Real-tap shots: the act-audit harness leaves the title art on top, so my real clicks did not land (same harness limit as before); deck contents read from the DOM: iPad deck shows «Theo hầu chủ», «Việc chủ sai» and the «Dò la cho chủ» door as visible kit cards. Tap counts are from code + harness runs of the deck card (as RV-E2-5). |

## Tests (this box; LIVE = origin/main fc86f259 built the same way)
| test | branch d457c91e | LIVE |
|---|---|---|
| e2-simplify-b.js (A errand, B dò la, C follow, D NPC, E old save) | ALL OK Fold + iPad, 0 page errors | n/a |
| e-n4-serv.js | ALL OK | — |
| maid-mis-away.js | PASS | — |
| servant-trust.js | 1 FAIL «servMonth wrapped» = author's baseline | — |
| ag-know.test.js | run 2: G2 · loyal maid voice · TIN BÁO list · two-way Nghe lén = **identical** to LIVE run 2 (runs 1 vary on both builds: flaky) | same |
| role-parity.test.js | 25 gap cells = author's base 25 (hh:reward 8 · cx3:hire 7 · label Nội vụ phủ 6 · staffUp · cx:gift · harm:accuse · hh:judge); no cell for errand / intel / follow / beside; «law-1 families: no new GAP row» ok | 25 |
| kit-std-scan REPORT_ONLY | FAIL 16 (2 rules) | FAIL 16 (2 rules) |
| quickcheck.js --runs 5, interleaved A/B vs LIVE (iPad, CPU ×4) | medians new/live: render 312/323 · tab 608/660 · buổi 2916/2618 (+11 %, gate +50 %) · tasks>200 58/69 · longTaskMax 2774/3819 → **every median inside perfgate.json**. Script FAIL only on the absolute day-life ceiling 72 (new runs 76, 86) — LIVE runs in the same session hit 87 and 76 too → box noise, not this branch. Old save loads (0 errors). | |

## Notes (not FAILs)
- N1 Chủ tin pace: bẩm-at-once gives Chủ tin +5 for every find, where before she had to walk and tap (and pending news was capped at 3). Canh chừng now pays +5 for every NPC deed seen at the master's palace during that watch (before: max 3 held). Small and bounded by once-per-buổi cards, but the «Chủ tin 60» chapter goal comes a little sooner. MAIN may want a robot look in the next servant balance pass.
- N2 «Nghe ngóng cho chủ» face promises «chủ nắm 1 chứng cứ»; when the deed cap is full the result says «chưa thành chứng cứ mới». The after-line is honest; the face could say «tối đa 1».
- N3 «Theo hầu chủ» charges one khắc (follow.k) for walk + beside, where the old way cost a talk khắc too. This saving is the point of the fold. «Hầu bên cạnh chủ» can still be tapped again in the pop-up, the same as LIVE.
- N4 law 2 look-alike (pre-existing, from the e-n4-serv layout, not this diff): «Nghe ngóng cho chủ» is its own deck card beside the «Dò la cho chủ» door (nhẹ Canh chừng · vừa Tự đi dò la). After this branch, Nghe ngóng and Canh chừng give the same kind of result (evidence of a consort + Chủ tin +5). FOLLOW-UP F2 for FOREMAN E2: fold Nghe ngóng into the door (one nhẹ, variants auto-picked, OD 02:35Z).
- N5 Thái hậu «Cầu xin» tier words: not built (waits for talk-merge / jtalkset on LIVE); a 1-row follow-up, as the author says.

## FOLLOW-UPs
- F1 (MAIN 214 / WORD-CLEAR family): `chanceW` / `chanceLvl` (j1) is the old 6-band typed ladder and still prints «khả năng …» in many faces (≈97 calls). Law 7 + 4 → route every player-visible call to `word()` / kit odds.
- F2 (FOREMAN E2): N4.
- F3 (MAIN 214): put the SIMPLIFY owner rows (OD L2934 …) and the law-2 «NO MULTI-STEP CHAINS» words into OWNER_DECISIONS.md + START_CORE law 2 on the handover branch (canon gap above).

Shots: scratch only (/tmp session scratch), none in git or the CDN review folder.
