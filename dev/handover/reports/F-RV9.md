# F-RV9 — independent review of review/f-psync (C-PLAY-1 B12, B34, B63) — append-only
Reviewer F-RV9 (opus, BIG tier: time/buổi + save), child of FOREMAN F ROOT 10 child 3. START_CTX ≈ 4 % of the window.
PRIORITY #1 CHECK: read worker report f-psync.md + brief f-play-0112.md «SEAT F-PSYNC» + c-playtest-0112.md rows B12/B34/B63; no other review of review/f-psync exists (reports/ has none); worked only on the worker's branch + origin/main 269f21d2.

## VERDICT 12/01 — FAIL (one item, small; everything else passes)

### (1) FF of current origin/main — OK
`git merge-base --is-ancestor origin/main origin/review/f-psync` = true (main 269f21d2, branch 8adb1225, one commit).

### (2) Bugs, real runtime, Fold 755x1000 + iPad 1180x820
| Bug | Fold | iPad | Evidence |
|---|---|---|---|
| ★B12 top bar follows buổi/khắc on the tú nữ selection days | PASS | PASS | psync-header.js (Fold) and the same test re-run at 1180x820 by me: 21 beats, buổi seen 1:sáng/trưa/chiều/tối 2:sáng/trưa, mismatch k3time + hud2 chip vs card = 0 (main: 13 of 21). |
| B34 no mistress named before the selection ends | **FAIL (family)** | **FAIL (family)** | #me-r plate, srvTitle, rows, road, self card: OK (no name). BUT j42 `srvHud2()` still reads `srvM()` → the hud2 chip `c("mis","Chủ: <provisional>")` is in #hud2 during the pending selection (probe: `#hud2.innerHTML.includes(provisional name)` = true on both sizes; e.g. Fold «Diệp Ngọc Chiêu», iPad «Khổng Tú Uyển»). #hud2 is THE top-bar state source: j79 khGroup moves every hud2 chip into the status sheet (.khg «Tình trạng» column) when it is opened. Same for j42 `srvCourtRow()` (k:"mis", reads srvM()) = the «Trong cung» column of the same sheet (jk2b kitCourtHTML). Law 11: the fix covered 4 of the 6 mistress-mirroring header builders in the same file. |
| B63 same Kiếp on both devices after cloud/slot load, incl. OLD saves | PASS | PASS | My probe through the real slot path (ser → slotPut → loadSlot → deser): old save WITHOUT S.lifeNo loads fine, no page error; Fold (log 1) opens it → «Kiếp thứ hai», stamped 2 in the saved copy; iPad (log 0) loads that copy → «Kiếp thứ hai». Note (by design, not a fail): if both devices open the ORIGINAL untouched old copy each on its own, each stamps its own log count (iPad 1) — no source exists to do better; the first device that saves wins. |

### (3) Whole family (law 11)
dev/test/psync-header.js: branch ALL PASS (Fold; and iPad re-run ALL PASS); main 7 FAIL — reproduces the worker's table. My own scan of header/top-bar fields: buổi/khắc (j6 me-d, j19/j42/jkc/jkc2 hud2 chip, jk3 k3time) all hudClock(); date from save; Kiếp chip from S.lifeNo; master/rank: **2 left** (srvHud2 «Chủ:» chip, srvCourtRow) — see B34.
Not counted against this seat (worker open note 1, agreed): before the selection the provisional mistress stands on the stage (#tokens figure tag .j59n with her name) because S.place = her palace; it is covered by the Tiền truyện cards (elementFromPoint ≠ tag on every card). Game-logic placement (srvInit order) = foreman decision.

### (4) Regressions (same harness, branch vs main 269f21d2, dev/index.html assembled both sides)
| Test | main | branch |
|---|---|---|
| hdr-kiep (Fold+iPad, 1/2/3/10/11) | PASS | PASS (11 × pass:true) |
| maid-ladder-6 | PASS | PASS 11/11 |
| newgame-ui 755x1000 | PASS (exit 0) | PASS (exit 0) |
| selx-map | crash `TypeError … reading 'click'` (selx-map.js:11) | same crash — pre-existing, NOT a regression (worker said ALL PASS: not reproduced on either side here) |
| selx-days | 4 FAIL (kept lives / drama every day / podium 0 / edict) | 1 FAIL (drama every day) — a subset of main's; the other 3 are random-life rows |
| selx-flow (Fold+iPad) | FAIL rows: card not visible fold/ipad day 1 «Đông sở», hidden choice cards 2 | rows identical (`diff` of ok/FAIL row names = empty) |

### (5) Laws 3/4/9, VANPHONG
No new kit part, no CSS, only existing chips/plates. CHANGE.txt line cổ trang, no %, no number typed. OK.

## FIX LIST (F-PSYNC, same branch, one commit)
1. j42 `srvHud2()`: `const m=srvMShown()` (the «Chủ: …» chip and anything else in it naming the mistress).
2. j42 `srvCourtRow()`: read `srvMShown()` (return null while pending) — the «Trong cung» sheet column.
3. psync-header.js: static list += srvHud2 / srvCourtRow; runtime B34 += `#hud2.innerHTML` (and the opened status sheet .khg) must not hold the provisional name; run at BOTH 755x1000 and 1180x820.
4. Re-scan j42 (and any j* hook on srvM for a display: srvHud/hud-sung, srvMapFix plaque) once more; table before/after in the report.
