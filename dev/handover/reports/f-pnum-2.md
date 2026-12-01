# F-PNUM-2 — «Cầu tự · nhẹ» Danh +1 untold (C-PLAY-1 number family follow-up)
Worker F-PNUM-2 (session_01UV1SzkZaXS28WKzpnuBNDU, opus) for FOREMAN F c3 · depth 4 · START_CTX ≈ 3 % (get_session reads 0; own estimate).
Branch: **review/f-pnum-2 4cd50843** = FF of LIVE main 918e1419 (contains review/f-pnum-rv 74718a9c, not landed yet; merge of LIVE: built files + CHANGE.txt conflict only, rebuilt with build_site.sh).

PRIORITY #1 CHECK: OD «kỳ ngộ» × card/kết quả: no owner rule on how a Kỳ ngộ result is shown; the read card rule is MAIN 217 chain-audit CA-B2 (jky.js comment: «a no-choice kỳ ngộ stays one read card (its result is on it)») | main: jky.js fireMe / runOpt, jlooks.js lkAfterAct, jstagehere.js ACT_PLACE «Cầu tự · nhẹ»:"tn" | review/*: f-pnum, f-pnum-rv, f-pnum-rv2 (= f-pnum-rv on LIVE 4cece446, same sources); *-look branches are old art work, no lkAfterAct change | claims: CLAIMS.md 01/12 22:10Z F-PNUM-2 (this seat). Reused: pnum-scan.js (extended), rkVal one reader, kit result card rows (kaResultRows) — no new kit part, no new CSS, no new number.

## Root (traced with a Danh setter + stack, real seeded scan life, phi deck, Fold)
«Cầu tự · nhẹ» → its result card is drawn (runOpt) → the act wrapper walks her to Đức Thọ cung (jstagehere actMove → goTo) → jky goTo wrapper → kyArrive → fireMe → a **no-choice Kỳ ngộ** runs at once (jky runOpt: Danh +1 / +2, thiện cảm) and is told on its own **read card** («… Danh +1; Hoàng tử Vĩnh Trinh thiện cảm +24.», the real rise, stat-pace exact). Came with LIVE e3831aa9 because that build made «Cầu tự · nhẹ» walk to «tn» (ACT_PLACE). Thanh minh was only the day's festival there.
- So the Danh +1 IS applied by rule (BAL.kyngo / dev/design/KYNGO.md, CA-B2) and IS told with its number — on the read card. The scan only read j63 result cards + result notices: a **scan blind spot**, not a game fault. Law 16: nothing stopped or changed.
- pnum-scan now counts a no-choice Kỳ ngộ read card's «past» line as told (like a result notice). Forced proof (PNUM_KY=1, every arrival rolls a Kỳ ngộ): without the read-card reader the same branch shows «Thỉnh an Hoàng hậu» Danh +3 told 1 (the other +2 sits on the read card); with it 0.

## Same family found while tracing (law 11) — fixed: looks after the card
jlooks `lkAfterAct` (tóc rối, móc chỉ, ám khói, bùn… = Sắc −N; say nắng = Sức −8) ran AFTER runOpt / chooseM returned, i.e. after the tap's result card was drawn → the bar's Sắc moved, the card said nothing (only a Sổ ghi line). Seen in seeded scans: cnv «Theo hầu chủ» Sắc 79 → 76 («Tóc rối», «Vạt áo móc chỉ»), cnv «Nghỉ lấy sức» Sắc −3 (LIVE 918e1419 seed 2), selx «Ta sắc thuốc cho nàng trong đêm…» Sắc −2 (kitchen smoke).
Fix (one path, jlooks only): the act's looks wait as PENDING and land at the START of the tap's result card (resultShow, and the selection card selxRes), so the card's one diff (j19 rkVal) names «Sắc −N»; an act with no card (refused / nav) gets them right after, as before. Same rolls, same BAL.looks numbers, same Sổ ghi line. CHANGE.txt line added.
Not changed: Kỳ ngộ arrivals keep their own read card (CA-B2); arrival Kỳ ngộ «with choices» already make their own result card.

## Tests
pnum-scan (seeds 1,2,3; LIVE and branch play the same lives):
| run | LIVE 918e1419 | branch 4cd50843 |
|---|---|---|
| Fold 755x1000 | **4** (3× Dúi bạc Bạc −40 untold = fixed by f-pnum-rv; cnv «Nghỉ lấy sức» Sắc −3 untold) | **0** (selx 240 · cnv 35 · phi 77 taps) |
| iPad 1180x820 | **3** (3× Dúi bạc) | **0** (selx 236 · cnv 34 · phi 77 taps) |
| info (not counted): Sổ ghi logWrong, Fold / iPad | 22 / 34 | 23 / 22 |
Before the merge (base 74718a9c, LIVE 98fc3b0d): branch Fold 0 in 4 × 3 seeded runs with the read-card reader; the «Cầu tự · nhẹ» Danh row showed in about 1 of 6 runs without it (lives are not fully deterministic: other randomness than Math.random).

dev/test/pnum-after.js (new, deterministic forcing; `node dev/test/pnum-after.js <index.html> <WxH> [seed]` → «PNUM-AFTER faults N»):
A = every act outdoors in Ngự hoa viên, looks rolls forced: the act's card must name the Sắc the looks took (4 deck acts + 1 dialog option); B = no-choice Kỳ ngộ on arrival: its read card must name the real Danh / Đức / Sức move.
| | LIVE 918e1419 | base 74718a9c (before fix) | branch 4cd50843 |
|---|---|---|---|
| Fold | 4 (A: 4 cards silent on Sắc −3/−4; B 4/4 OK) | 2 (A) | **0** (A 5/5 «Sắc −N» on the card; B 4/4) |
| iPad | 2–5 by life (A) | — | **0** (A 4/4; B 4/4) |

Regressions: kk87-fcond-scan fails 0 · selx-know-len ALL OK 7 · selx-days2: 3 FAIL on branch = the SAME 3 FAIL on LIVE 918e1419 (PHÂN CUNG hook n=1, selection thiện cảm carry, Day-3 pool — pre-existing, already noted by F-RV11). quickcheck: not run.
Shots: NOT taken (the scripted shot stayed on the boot cover; the card form is unchanged — one more «Sắc −N» item in the kit result card's Mất row via kaResultRows). Reviewer: please shoot Fold + iPad.

## Notes for the foreman
- pnum-scan new flags: PNUM_KY=1 (every arrival rolls a Kỳ ngộ), PNUM_LOOKS=1 (looks env rolls hit). Default runs unchanged.
- Lives in pnum-scan are not fully deterministic between runs (Math.random seeded, something else is not): a rare row can come and go; pnum-after forces the two paths so they are tested every run.
- Rollover: not needed.
