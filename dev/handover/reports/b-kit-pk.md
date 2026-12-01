# B-KIT-PK — report (Foreman B ROOT 4 child 5 worker; depth 6; START_CTX ~4 % of 1M)

## JOBS 1–3 — K-RANGE-NOTE-KEM + K-TON-LATER + K-PLAQUE-KEM → review/kit-plaque-kem c64d50b9
PRIORITY #1 CHECK: KIT_REQUESTS on review/d-play-a 62df2fe7 (K-RANGE-NOTE-KEM), review/ev-face-rescan-d b87bb1af (K-TON-LATER, j70 «Bạc -P khi ra tay»), review/ev-face-rescan-c c3bbfd36 (K-PLAQUE-KEM); git grep main + review/*: no reader did it (kaRows already sent a whole «(…)» value to Ghi chú; KA_PAY_WIN «(khi thành)» = the Tốn-price pattern reused); CLAIMS / FOREMAN_B_STATUS: only B-CHAIN-3 handover (not started). B-KIT-D-2 file split agreed (its jobs 6–8 frozen on review/kit-hint-winloss-u 5270078a; it no longer edits jk2b / j63 / jopic / jkpick / jfocus) → my base = 5270078a (union 97a95b33 + winloss) + merge LIVE 66db13f1 (c047f075).
KIT CHECK: reuses kaRows / kaModelStr / kaSplitNote / markTxt «ton» (j63/jk2b), kitOptModel, kitLineRange note, kitFaceOf / faceHTML §98.20b rows (.kr-kem = the cards' Kèm row class), KIT_FACE_ROAD; no new part (dev/kit/KIT_CHECKLIST.md). kit-std-scan REPORT_ONLY: FAIL 1 (X08 «Chương 1» ellipsis, fold tab:court) = the same on base c047f075.
Causes (measured): (1) kitOptModel split the range note «(khả năng từ Có cơ đến Rất vững; một trong: …)» at «; » / «, » and at a « · » inside brackets → red Kèm pieces; (2) «Bạc -25 khi ra tay» was a Kèm item → markTxt «Bạc −−»; on D's real j70 lines the whole Kèm list mentions «nàng» so it is kept whole (KP21(2)) — a naive Tốn rule would swallow it (seen and fixed: kaPayOut); «, chỉ khi mưu thành» split off as a red orphan; (3) kitFaceOf put every .kr-kem piece into Mất; jdf writes its own Tốn from the act price (later prices lost); jkstage dropped road / ways.
Fix (kit parts only): jk2b kitOptModel (kitWholeParen → M.notes; kSplitTop for « · » and «; »; kaSplitNote on values; later price → «tốn»); j63 KA_PAY_LATER (whole piece) + kaJoinCond + kaPayOut → kaRows TỐN exact («Bạc 25 khi ra tay»); jfocus kitFaceOf o.kem + o.tonX, faceHTML Kèm row (only when present) + missing later Tốn pieces; hosts jkpcard / jdf (2) / jkstage / jkitpage pass them. KIT.md §98.20b entry; kit page sample «Nhờ giúp đỡ».
Family gate dev/test/kit-plaque-kem.js (A: every tier-door line of the life + KLR cache + 7×7 odds × notes × member side chance; B: 54 later-price shapes incl. a «nàng» list; C: every Kèm card on screen, every place + pop-up card, + RCVK «kèm ngay» shape):
| build | Fold A1/A2/A3 · B1–B5 · C1/C2/C3 | iPad |
|---|---|---|
| before c047f075 (union+winloss+LIVE) | 96/221/0 · 42/9/36/54/54 · 1111×3 → FAIL | FAIL (same kinds) |
| KMUT (fixes put back in page) | 0/221/0 · 0/0/0/0/54 · 996×3 → FAIL | FAIL |
| after c64d50b9 | 0 · 0 · 0 (A 217 lines / 68 real, B 54, C 1132 / 1130 real) → PASS | 0 · 0 · 0 (218 / 71, 54, 1028) → PASS |
D's own lines, kit files copied onto D scratches (D never touched those files; jdf hand-merged on c3bbfd36):
| D branch | check | before | after |
|---|---|---|---|
| ev-face-rescan-d b87bb1af | probe every j70 «Bày mưu» route with «khi ra tay» (card Tốn exact, no Kèm piece, opt-model «tốn», plaque Tốn, Fold) | 101/101 bad | 98/98 ok (0 bad) |
| ev-face-rescan-d | scheme-bac-face.js | — | PASS rows 460 wrong 0 · taps 96 |
| ev-face-rescan-c c3bbfd36 | rcv-sab-face.js · kit-plaque-kem (Fold+iPad) | — | PASS · ALL PASS |
| d-play-a 62df2fe7 | e-n4-serv.js · kit-plaque-kem (Fold+iPad) | — | ALL OK · ALL PASS |
Regression on c64d50b9 (Fold + iPad): kit-plaque-face ALL PASS (F3 now also accepts the plaque Kèm row) · kit-plaque-confirm PASS · kit-pick ALL PASS · kit-wear-plaque ALL PASS · kit-plaque-toncut ALL PASS 8/8 · kit-hint-kem 834/834 ALL OK · kit-hint-road PASS · kit-hint-road-nghi PASS · kit-tier-rows ALL PASS · kit-hint-winloss ALL PASS 135/135 · kit-rows-b FAIL 4/18 = KP13 + KP15 (pre-existing on LIVE, b-chain-3) · one-core-guard PASS.
LOOK (CDN img/_review/kit-plaque-kem/: plaque-kem-fold(-full).png, plaque-kem-ipad(-full).png): kit page plaque «Nhờ giúp đỡ» Fold + iPad — Tốn «2 khắc · Bạc 20 chỉ khi người ấy nhận» exact, Được «Ân tình ++», own «Kèm» row «… có thể đem chuyện đi kể: Danh −−», whole inside its frame (250×172, no scroll). Note (pre-existing kit, not changed): an empty Bại block reads «Tốn công, không được gì» in the plaque Mất.
Laws: 3 (Tốn exact, Kèm never the act's own loss, notes never fake losses) · 4 (one reader each: kaRows / kitOptModel / kitFaceOf; hosts pass fields) · 9 (kit parts only) · 11 (family scans both devices + D's real lines) · 7 (no new player words except the kit page sample).
Status: pushed c64d50b9 → KEEPER OK asked of keeper 14 → then B-QC-3 → «★ KIT READY FOR FOREMAN D» + RV READY B-RV-9.

## JOB 4 (carried) K-HINT-ROAD-NGHI: waits B-RV-9 LAND READY on union 97a95b33 (keeper 14 OK still open, FOREMAN_B_STATUS 17:20Z).

## RESTACK (01/12 ~18:55Z): review/kit-plaque-kem-u2 e8d803a9 = review/kit-hint-winloss-u2 b93a382a (union 38635d10 LAND READY + winloss, LIVE 66db13f1) + the same kit patch (c64d50b9 kept on review/kit-plaque-kem; force-push not allowed → new name). Re-run on e8d803a9: kit-plaque-kem ALL PASS Fold+iPad · kit-plaque-face ALL PASS · kit-plaque-confirm PASS · kit-hint-kem 691/691 ALL OK · kit-hint-road-nghi PASS · kit-tier-rows ALL PASS · kit-hint-winloss 125/125 · one-core PASS. KEEPER OK / qc / RV READY are for e8d803a9.
## JOB 4 DONE: ★ KIT READY FOR FOREMAN D — K-HINT-ROAD-NGHI posted (union 38635d10).
Status 20:15Z: KEEPER OK keeper 14 on e8d803a9 → qc asked of B-QC-3.

## JOB 5 — kit-hint-all census 27 on LIVE e3831aa9 (FOREMAN B c6 20:20Z) → review/kit-hint-all-census f4335e27 (test only, from LIVE e3831aa9)
PRIORITY #1 CHECK: no claim (Foreman B c6); b-chain-3 had seen «a 27-option world» once and called it world-dependent; dlgs-off.js is the precedent of one shared test switch + a scan of every test.
Bisect (same e3831aa9 test, each main build's root index.html): 705128c6 27 · 269f21d2 27 · 66db13f1 27 · c1a791c8 27 · 4af48caa 959 · e3831aa9 27 (3/3 runs). No landing broke the game: the TEST races Luân hồi. Its BOOT called bare start() → j52 nlBegin makes the life after the cover (async); the census walked with S undefined, places() / curPeople() / PEND.door threw into try/catch, only the no-param PEND cards counted (27); B-RV-9's 1118 and 4af48caa's 959 = runs where the life arrived in time. The `for(let life…)` loop also stopped at the first life (`tot.opts>0`).
Fix (tests only): dev/test/lib/boot-life.js bootLife (one boot: __nlInner start + servant redraw + wait for S / places() / curPeople(); ok:false = loud FAIL) · kit-hint-all uses it, draws the next life while ≤ 50 options, prints WORLDS, KMUT=bare mutant · kit-hint-kem uses it (its RETRY-life loop hid the race) · dev/test/boot-life-scan.js (every test by boot style; `--census` = no census KIT test boots bare).
| check on LIVE e3831aa9 build | before | after |
|---|---|---|
| kit-hint-all Fold 755 | 27 options → FAIL | 952 options, HIDDEN 0 → ALL PASS |
| kit-hint-all iPad 1180 | 27 → FAIL | 1113, HIDDEN 0 → ALL PASS |
| kit-hint-all KMUT=bare / KMUT=cut | — | FAIL (BOOT FAIL S undefined) / FAIL (HIDDEN 259) |
| kit-hint-kem Fold / iPad | (retry-masked) | 386/386 · 430/430 ALL OK |
| boot-life-scan --census (kit census tests) | BARE 1 (kit-hint-all) · WAITS 1 (kit-hint-kem) → FAIL | BARE 0 · WAITS 0 → PASS (NLINNER 9, NLLOOP 6) |
INFO for the foreman (not kit tests, not changed): boot-life-scan without --census lists 30 non-kit tests that boot bare (balance-*, perf*, voice-trait*, road-triggers, …) — if any of them counts a world, it races the same way.
Status: pushed f4335e27 → KEEPER OK asked of keeper 14 → B-QC-3 → RV READY B-RV-9.
