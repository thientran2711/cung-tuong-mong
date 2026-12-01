# D-FOCUS-GM-5 (session_01964izCdk6NLUcrie5iTmJn, worker for FOREMAN D) — review/d-focus-gm-b **dee63278** (from 2a6e063d)

PRIORITY #1 CHECK: OD law 2/3 + OD 26/11 ~22:43Z («Thôi» = the ✕) + OD 25/11 ~04:12Z DELEGATE-NOMG (the «Tự ra tay» card stays) + OD L2677–2678 (marks) + law 9 / 11 | main f6fbea44 | review/d-focus-gm 2a6e063d (RV-D-20, untouched) | review/thoi-cards 797ff6ca THOI-CARDS (kitCancelIx soft close words) is already in main + base; dev/test/thoi-live-scan.js reused | claims: D-FOCUS-GM-5 row.
KIT CHECK: reuses kitFaceOf (jfocus), kitParse, kitCancelIx / kit-x (KIT 32.10), jdf dfOneFace / dfActs; no jk* / j19 / CSS touched.

## Findings + what changed
| item | finding (evidence) | change |
|---|---|---|
| (b1) «Thôi» on the 2nd card | The data option `{n:"Thôi",fx:{}}` IS the kit ✕ (KIT 32.10: j3 kitCancelIx finds it, never draws it; jk4 kitModalCloser hangs the ✕ on it). Real taps base 2a6e063d: no «Thôi» card drawn, ✕ present, every job (act / place / Nghe lén / Mua chuộc), Fold + iPad. Dropping the option at the source REMOVES the ✕ (probe: kit-x 1 → 0, `data-kx` 0 = forced card) — so it is NOT dropped (law 16: the leaving road would break). Game-wide family: thoi-live-scan.js on base, Fold + iPad, ranks 0/3/6: **PROBED 369 · WITH CLOSE CARD 0**. | none needed (already right on LIVE); guarded by the new harness |
| (b3) exact stat numbers on its rows | Drawn card (lifted, real tap): stats already marks («thiện cảm −−», «Tâm cơ ++», «oán ta ++») — the exact numbers are only in the raw option `x` the -3 harness read. BUT evidence counts are MARKED by the kit («chứng cứ +1» → «chứng cứ +»; «nàng nắm 1 chứng cứ» → «nàng nắm chứng cứ về ta» on some faces) — against the Foreman D ruling (counts exact). ≈30 source lines share `chứng cứ ${balSg(..)}`: a kit-reader fix (law 11). | KIT REQUEST **K-EVID-EXACT** |
| (e) iPad «Hãm hại» plot-pick plaque Mất holds the plot hint | j70FaceLine writes the road as «kèm:» pieces; the card draws them in its own Kèm row (fine), but the ONE face reader kitFaceOf folds Kèm into Mất → every plaque Mất showed «Bày mưu … chuẩn bị N tuần …» + «ra tay ngay chỉ … bỏ mưu». | **jdf `dfNoHint`** (data side, focus plaques): the three kitFaceOf reads (dfOneFace, card-button plaque, in-person act plaque) drop road / act-now pieces from Mất. Plaque has no note row → KIT REQUEST **K-PLAQUE-NOTE** (+ jkpcard actOf same filter). Tried first: rewriting the road as a note «( … )» in j70 — the card-door hint reader split it at «; » and read «đau ốm» as «Thân thể +» (plottap FAIL 4/16) → reverted. |
| (d) «Lấy của» plaque Tốn cut | still cut on both devices (shots) | KIT REQUEST **K-PLAQUE-TONCUT** |
| (c-2) kitLineRange double range | REPRODUCED: iPad + Fold rival «Dò la» P5 plaque «0 đến 2 khắc · Bạc 0 đến 66 · 1 đến 2 khắc · Bạc 0 đến 25» (harness tier check FAIL 2) | KIT REQUEST **K-TIER-RANGE-DUP** |
All four KIT REQUESTs: dev/kit/KIT_REQUESTS.md (branch) + lines in FOREMAN_D_STATUS «FOR FOREMAN B keeper».

## Checks (FAIL before / PASS after, mutation)
| check | base 2a6e063d | dee63278 | mutation |
|---|---|---|---|
| NEW dev/test/d-focus-gm-b.js — real taps Fold 755x1000 + iPad 1180x820 on «Tự ra tay / Giao cho người làm», every job: no close-only card + ✕; lifted card Được/Mất marks; Mất no hint; evidence REPORT | ALL PASS 126/126 (b1/b3 already right on LIVE) | **ALL PASS 138/138** | kitCancelIx → −1: FAIL (the «Thôi» card is drawn, no ✕) |
| d-focus-gm.js real taps (+ new «Mất holds no hint» per plaque) | FAIL 4/96 — all 4 «Mất holds no hint» (Hãm hại / Hạ uy thế, Fold + iPad) | FAIL 2/95 — 0 hint; the 2 = K-TIER-RANGE-DUP (kit, c-2) | dfNoHint → identity: FAIL 6/109 (all «Mất holds no hint») |
| d-focus-gm-lines.js (+ gate (g) hint-in-Mất, plaque reader) | **LINES FAIL 122** (hint-in-Mất ×122) | **LINES PASS** (bad 0, page errors 0) | dfNoHint → identity: LINES FAIL 131 |
| plottap (DC_ONLY=plottap d-chain.js) | – | **D-CHAIN ALL PASS 18/18** (1st run hung at iPad CARD door 0 % CPU, killed; rerun clean) | – |
| plot-scan SCAN_VIA=auto,talk,focus | – | auto + talk 0 faults; focus: 32 = the scan's OWN expectation read raw kitFaceOf → updated to the plaque reader (dfNoHint) → **SCAN PASS** | – |
| one-core-guard | – | PASS (fails 0) | – |
| kit-std REPORT_ONLY SUBS=0 Fold+iPad | 6 (2 rules: X06 4, X08 2) | 6 (2 rules), per-rule identical | – |
| deleted files vs 2a6e063d | – | 0 (6 files, +112 −7) | – |
Shots (offline, images blocked; /home/user/wt/dfgm5-shots, not in git), looked 3×: Fold + iPad lifted «Tự ra tay: Nghe ngóng» / «Truyền lời» (Tốn exact, Thành/Mất marks, the road in its own Kèm row, Ghi chú = game note, ✕ top, no «Thôi»); Fold + iPad «Hãm hại» plaque (Mất = real outcomes only; «Lấy của» Tốn cut = K-PLAQUE-TONCUT).

## Notes for the foreman
- index.html is NOT committed (offline build, CTM_IMG_BASE=""); landers rebuild. Files: dev/build/jdf.js, dev/test/d-focus-gm-b.js (new), d-focus-gm.js, d-focus-gm-lines.js, d-chain-plot-scan.js, dev/kit/KIT_REQUESTS.md.
- Not mine, seen: the home-maid «no cur» / day-card flake class of d-focus-gm.js (this run clean); Fold plaque «Đức −\n−» mark wraps inside the plaque (kit, nit).
- Worktree /home/user/wt/dfgm5 (branch), base copy /home/user/wt/dfgm5-base; offline build `bash /home/user/wt/dfgm5-build.sh <wt>`; serve+run `node /home/user/wt/dfgm5-probe/srun.js <root> <test.js> [args]`; outputs /home/user/wt/dfgm5-probe/g-*.txt.
~91% xong / ~73% chơi được
