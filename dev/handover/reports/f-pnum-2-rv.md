# F-PNUM-2 review (F-RV11, BIG tier numbers) — PASS

Reviewer F-RV11 session_01UV1SzjeRTKRJagEmPo8Mbc for FOREMAN F c4. Branch review/f-pnum-2 4cd50843 (delta over f-pnum-rv3 7b45d484: jlooks.js + dev/test/pnum-after.js + pnum-scan.js).
PRIORITY #1 CHECK: claims F-PNUM-2 session_01UV1SzkZaXS28WKzpnuBNDU | f-pnum-rv3 7b45d484 landed in LIVE ba9c62c8 | no other review/* on jlooks pending.
KIT CHECK: no UI part touched — data only into the existing kit result card (j63 kaResultRows) / selx card.

## Result: PASS → review/f-pnum-2-rv **726c4b1c** = FF of LIVE ba9c62c8 (built files + CHANGE.txt only; delta vs LIVE = jlooks.js + 2 tests)
| check | branch | LIVE |
|---|---|---|
| pnum-scan Fold seeds 1,2,3 | 0 faults (233+33+78 taps) | 3 (Dúi bạc, LIVE 918e1419 before rv3) |
| pnum-scan iPad 1180x820 seeds 4,5 | 0 | — |
| pnum-scan PNUM_LOOKS=1 PNUM_KY=1 (every looks roll + every arrival Kỳ ngộ forced) Fold 1,2 | 0 | 2 |
| pnum-after Fold / iPad | 0 / 0 | 4 / 4 |
| kk87-fcond-scan | 0 fails | — |
| selx-days2 | 3 FAIL = the same 3 pre-existing on LIVE (PHÂN CUNG hook, selection thiện cảm carry, Day-3 pool) | same 3 |
| quickcheck 4cd50843 | «QUICKCHECK PASS · open 2650 ms · old save ok · perf render 302/330, tab 500/465, buổi 2252/2119 ms, tasks>200ms 35/38»; core gates: only G4 96-noise-hygiene = j52.js:55 known LIVE (runtime NEW 0) | |
| on 726c4b1c (after restack) | pnum-after Fold 0 · pnum-scan Fold seed 1 0 | |
(1) «Cầu tự · nhẹ» Danh +1: the arrival's no-choice Kỳ ngộ read card already names the real Danh («Danh +1; … thiện cảm +30.») on LIVE too — the fault was a scan blind spot (it did not read no-choice read cards). The scan now reads the card's «past» line and compares the NUMBER with the real move (pnum-after B: 4/4 OK both builds) → no blind spot; law 3 holds (told on a card she sees).
(2) jlooks: looks an act leaves (ám khói, tóc rối, móc chỉ = Sắc −N; say nắng Sức −8) wait as pending and land at the start of the tap's result card (resultShow / selxRes) so the card's one diff names them; acts with no card still get them right after; same rolls / BAL.looks numbers. Real proof on both devices (dialog «Hái hoa dâng Thái hậu», looks forced): card rows «Được: Đức +1 · thử» · «Mất: Sắc −3» (Fold) / «Sắc −4» (iPad); the top bar shows «Tóc rối · Vạt áo móc chỉ». Family (law 11): ~45 runOpt/chooseM wrappers in dev/build; measured by the forced-looks/forced-Kỳ-ngộ pnum-scan over every deck act and dialog option of three lives = 0 untold changes.
UI rule 22:05Z: no frame / layout / button changed (only the numbers inside the existing result card). My Fold 755x1000 + iPad 1180x820 shots show the home stage with the looks chips; the card itself closed before the capture (harness) — its rows were read from the live kit card object (kaLastResult). Not blocking.
