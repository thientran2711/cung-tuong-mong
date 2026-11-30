# RV-E2-22 — review of review/e2-night-flow 67dfccee (author E2-NIGHT-FLOW, archived) — BIG, core «đêm»

PRIORITY #1 CHECK: OD 30/11 ~13:35Z (hidden pregnancy nights), ~13:50Z (NIGHT FLOW A/B/C), ~14:20Z (one notice board) read verbatim (OD L2947–2951) + CHAIN-AUDIT CA-E1/CA-E2 | main = LIVE e4aca93f (moved from 5b9b9830 during the review; merged twice) | review/* e-n2-night-x-twoway-rv-e2 7cbdb392 + e-n3-thai-rv-e2 bfccc456 + voice-sieve 7321eab2 are stacked inside 67dfccee and NOT on LIVE (checked with merge-base at both LIVE shas) → they ride along in this merge | claims: RV-E2-22 only.
KIT CHECK: reuses the kit option card hand («<việc> · nhẹ|vừa|nặng» title form + odds badge + Tốn row), the kgt person ring (Nặng picker), word()/chanceW(), the jne kitNightEnd result card (rows Hoàng thượng / Kết cục / Người ấy / Được / Kèm + «Hoàng thượng ban» item rows), kitSceneEnd button. No private part. kit-std-scan (quickcheck hook, Fold + iPad): total 6 vs baseline 28 ({"X06":4,"X08":2}, none on the night screens). K-CARD-SUBLINK («đổi người» on the Nặng card) still pending with the keeper → picker step kept (allowed by the brief).
START_CTX: ~8 % of the window. Reviewer; Foreman E2 opens any successor.

## Branch
review/e2-night-flow-rv-e2 = 67dfccee merged on LIVE 5b9b9830 (dcad54be), then on LIVE e4aca93f (0d21a0a6), then on LIVE d127a760 (LD-1 bundle-3 = voice-sieve + d-notice-fix) = **ab2a973c** (head, pushed; 0 files deleted vs LIVE). Commits by the reviewer:
1. merge 1 — j8.js hand merge: the branch's new night2 + LIVE's story-truth NIGHT_SKY / nightSky(); the warm night line keeps «…nến đỏ lụi dần; ${nightSky()}.» (season-true sky, law 6) — the branch had dropped it with the VOICE-SIEVE rewrite.
2. **drop stray idx-live.html** (23.7 MB built page committed by RV-E2-9 r3 bfccc456, not a game file; it would have landed on main). CHANGE.txt line 1 = the night flow.
3. **one-core fix (law 4)**: Xin ân odds divided Ân tình by a typed /2 (j8 n2AskO + j75 NPC Xin ân) → BAL.pillow.vua.anD (quickcheck G1 one-core-guard FAILED on it). **npc-purpose rows** j75 nightPrep / sendMaid → "out" (those NPC choices are removed with the feature, law 1; quickcheck npc-purpose-scan FAILED on «done-text not found»).
4. night-flow-shot.js: picks a start not in kỳ nguyệt sự + clears the taken-night mark (random iPad start had every act locked «Đang kỳ nguyệt sự» → all-grey shots).
6. merge 3 — LIVE d127a760: j8 night2 = this unit's screen (LIVE's voice-sieve night2 is the old 4-option set this unit replaces; warm line keeps LIVE's «, ${nightSky()}»); assemble list = LIVE (+ jnseq) + jpregroads, jgthai; CHANGE night line 1 over LIVE's lines.
5. merge 2 — LIVE e4aca93f: jbal2 both blocks (BAL.pillow + BAL.kitReach), CHANGE night line 1 + LIVE line below, rebuilt. 0 files deleted vs LIVE.

## Laws
| law | result |
|---|---|
| 1 two-way | PASS — holder auto-keeps for her AND every NPC (BAL.steal.keep.npcP 1); prep spend + «Tiến cử hầu thay» removed for both; NPC night = same three acts by need (Nặng = same pillowDo + pillowO odds as hers, was typed −4/−6; Vừa n2Ask for her own house; else Nhẹ); hidden NPC pregnancy → same nightHid risk; NPC maids always go. night-flow case 7 PASS. |
| 2 one flat set / no chains | PASS — her night: flip scene «Vào tẩm cung» (1) → ONE night screen, set Tựa vai lắng nghe · nhẹ / Xin ân · vừa / Thì thầm bên gối · nặng (1) → ONE result card «Nhận» (1) = **3 taps**; Nặng +1 picker (K-CARD-SUBLINK pending). Attacker set Thôi · Chặn ngự giá · Tranh sủng. Giá đáo: 2 dialogue lines → Khuyên ngài giữ long thể · nhẹ / Thắp đèn hầu rượu · vừa / Phô tài · nặng → night screen → result. nfsum / ctnsum / amNight / coop / old saves all land on the same one screen (night-flow 6, 8). |
| 3 Tốn/Được/Mất + named result | PASS — cards show Tốn không + odds badge on Vừa/Nặng + thành/hỏng rows; Nhẹ has no roll (gain named). Result card (shot fold-3b / ipad-3b) names Kết cục (sentence + THÀNH seal), Người ấy (rival Sủng −10 (26→16), Danh −3, thiện cảm −5, ghen +7, oán +3), Được (Sủng +1 · Bạc +20 · Ân tình +13 · items into Tư trang), Kèm (ghen), and the bestowed items in the same card (no second «Thánh thượng ban thưởng» modal). |
| 4 one core | PASS after fix 3 (guard PASS: inlineNow 2650 / baseline 3592, 0 fails). Residual, pre-existing (moved, not new): nightPP «−(p.vpT?2:0)» = old night1 «s-=2»; empnight «Khuyên ngài giữ long thể» fx {duc:3,sung:-1} typed on LIVE — not gated, listed for a later one-core sweep. |
| 6 real world | PASS — Xin ân asks for the real person most in need (servant in trouble / neglected son / family short of bạc); hidden pregnancy: động thai roll (BAL.pillow.hid.mis), Kính sự phòng / thái y notice → a real holder (Hoàng hậu, else her worst foe) gets the khi quân pieces (pgKqFound). night-flow 2, 5, 5b PASS. |
| 7 odds words | PASS — chanceW / word only, «no %» case 1b PASS. |
| 9 kit | PASS (see KIT CHECK). |
| 11 whole group | PASS — every summons road (ksp, nfsum, ctnsum, amNight maid, his visit, plot nightScene, coop tnTake / tnWeek, herCard) moved; titles «Kính sự phòng báo tin» → «Đêm thị tẩm» everywhere; nightCh / visCh / meOk / visOk / empnight gate on pregShown (announced only). |

## Tests (built root served locally)
| test | LIVE 5b9b9830 | this branch |
|---|---|---|
| night-flow (13 cases) | — | **13/13 PASS** (re-run on the e4aca93f merge: see verdict line) |
| night-final | F4 F7 F9 | F7 F9 — **proved: F7 + F9 fail on LIVE too** (the flip scene does not play headless); F4 fixed by the auto keep |
| night-twoway / night-multi / ledger / log-sync-night | PASS | PASS |
| preg-roads | (no test on LIVE) | PASS |
| preg-seq / preg-card | need a dev/index.html + build/all.js path; LIVE tree has none (gitignored) — not comparable here | — |
| coop-night (2 browsers, LIVE Worker) | — | **113/113 PASS**, no page errors |
| quickcheck ×5 interleaved vs LIVE 5b9b9830 | | PASS: open 2148 ms · old save ok · render 291/249 · tab 481/507 · **buổi 2417/1630 ms** · tasks>200 40/32 (all inside perfgate; buổi +48 % = the stacked units, gate = +1500 ms) |
| core gates (after fix 3) | | G1 one-core PASS, G1 text/textrule/khac/bind PASS, G2 old save ok, G4 all PASS except look-family 1 (fold «Tâm trạng · Ngươi» ✕) — **A/B alone ×2: LIVE 0/0, branch 0/0 → load flake** |
| quickcheck ×5 vs LIVE e4aca93f | | see verdict line |

## Pictures (Fold 755x1000 + iPad 1180x820, dev/test/night-flow-shot.js, looked at all)
CDN upload NOT possible: no CLOUDFLARE_API_TOKEN in this container. Shots kept in the reviewer's scratch (e2-night-flow/): fold|ipad-1-night-screen, -2-rival-picker, -3-result (scene title, reduced motion), -3b-result-card (full card, normal motion), -4-hidden-pregnant, -5-nhe-result. MAIN / lander: rerun `node dev/test/night-flow-shot.js <url>/index.html <outdir>` on a box with the key and upload to img/_review/e2-night-flow/.
Seen: one card hand of 3 on the chamber backdrop, notice line «Hoàng thượng lật thẻ bài của tiểu chủ. Canh một, xin tiểu chủ tắm gội chờ giá.» + 2 chamber lines + the season sky; Vừa/Nặng odds badges; hidden-pregnant risk line + «Báo tin có thai · vừa» card with its painting; picker = kit ring with names; result card fits both screens, button «Nhận».

## Notes (not FAIL, for the foreman)
- Pre-existing (jne.js untouched): with prefers-reduced-motion the kitNightEnd card shows only the title — rows and «Nhận» never appear in the headless reduced-motion run (both devices, 16 s). Worth one check on a real device with «Reduce motion» on (play-stopper if real).
- Owner-visible beyond the rulings (author note): the paid prep is gone, base grade = old VỪA rung (+ jewellery) for her and NPCs.
- WHISPER-TGT picker name tag and the «Hầu chuyện · nhẹ» painting: not this unit.

## Re-run on the d127a760 merge (ab2a973c)
night-flow 13/13 PASS · night-twoway / night-multi / ledger / log-sync-night PASS · night-final F7 F9 only (as LIVE) · quickcheck ×5 interleaved vs LIVE d127a760: open 2517 ms, old save ok, render 275/247, tab 543/567, buổi 2185/1483, tasks>200 36/38 (inside perfgate) · look-family: alone LIVE 1/2 FAIL, branch 0/2 → flake (in-qc FAIL = load).
**FIX-6 (dev/test/next-dead.js, quickcheck hook 95, play-stopper family «greyed Sang buổi with nothing on screen»): branch FAIL 3 of 4 runs** (qc on e4aca93f merge: iPad B real; alone run 1: fold B stale ×2; alone run 2: PASS; qc on d127a760 merge: fold + iPad B stale ×4: «stale S.mg with no mini-game on screen → healed within 2000+ ms» {"mg":true,"next":true} and then «Sang buổi» does not turn) — **LIVE 0 of 2 alone, interleaved on the same box.**
**preg-roads** (from the stacked e-n3-thai unit): PASS on the 5b9b9830 merge, FAIL 1/1 on the d127a760 merge: «ipad: NPC hidden: she is not ready to accuse kq (0/3) ready null» — after LIVE's d-notice-fix («tin vui chỉ hiện khi Thái y bắt mạch»); not re-run (reviewer context ceiling).

## VERDICT: FAIL (ab2a973c)
1. FIX-6 regression: a stale S.mg is no longer healed within BAL.dayq.wake and «Sang buổi» stays dead (Fold + iPad, 3/4 runs; LIVE 0/2). Bisect first: next-dead.js on f10aa447 (stack without this unit) vs 67dfccee (this unit) — both built, served root index.html, ×3 each interleaved — then fix in the unit that breaks it (suspects: the night card / NSTART path or the auto-keep `mine("keep")` with no dialog leaving the jdayq queue state; or the stacked units' buổi cost +40 % making the 2000 ms window miss). Re-run hook 95 ×3 green.
2. preg-roads on the d127a760 merge: «NPC hidden: not ready to accuse kq» — re-run ×2; if it stays red, make the NPC hidden-pregnancy khi quân road work with d-notice-fix (law 6a evidence must exist).
3. Keep the reviewer commits on review/e2-night-flow-rv-e2 (merge on LIVE d127a760, stray idx-live.html dropped, BAL.pillow.vua.anD one-core fix, npc-purpose rows, shot-script fix, CHANGE line): build the fix ON ab2a973c.
Everything else PASSES (laws 1/2/3/4/6/7/9/11, taps 3 (+1 picker), night-flow 13/13, co-op 113/113, old save, perf, pictures looked at). Next reviewer: only items 1–2 + one quickcheck ×5.
