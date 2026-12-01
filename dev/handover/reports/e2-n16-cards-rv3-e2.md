# RV-E2-46 — re-review (round 3) of review/e2-n16-cards UNIT 1 (✓1–✓12) r3 0929310e

RV-E2-46 = session_01DgYSWnYxPphnACUPRNkGVs, depth 6, START_CTX ~3 % (get_session used_tokens read 0; own estimate). Child of FOREMAN E2 c5 session_01DgYSWq3grLdZrSyLcutQah. Not the author (r3 author E2-N16-FIX-2 session_01DgYSWmRjo7Erx6M8wMpzGo).

PRIORITY #1 CHECK: OD 30/11 ~21:15Z L2965 (sếp: build ALL 19) + sếp's list dev/handover/reports/n16-rare-cards.md + reports/e2-n16-cards.md (all, § r3) + e2-n16-cards-rv-e2.md (RV-E2-41) + -rv2-e2.md (RV-E2-43) read in full | main LIVE 482f9c25 (the reused LIVE sites checked in code: jnet netThCross / netCross + S.netX, jtruth deedSync / deedOnce + p.dkeys, jcard cdOf / cdDraw, j8 punish / deathSentence, jpun punCold, jroute PEND.rtNpcEsc, j9 AFF_DRY / affPreview) | review/*: review/e2-n16-cards 0929310e (unit 1 r3), -u2 6b543051 (unit 2, not reviewed here; it uses the same engine in jcardv.js, so it inherits the fixes below) | claims: E2-N16-FIX-2 (r3 author); RV-E2-41 + RV-E2-43 FAIL.

KIT CHECK: reuses the deck card object, DOOR.deck + jone TIER rows, j25 optLine labelled kline, KIT_ACT_CATS, result card + log spans `g`/`r` only (grep: the only markup in jcardv.js / jbalcv.js is `<span class="g|r">`). KIT REQUESTs filed, no private stand-in (law 9 PASS): K-HINT-PARDON-GAIN + K-HINT-RIVAL-SUC (KIT_REQUESTS.md:635, no longer blocking), K-DECK-DOOR-RANGE (:633 — the closed door face still reads «Bại: Tốn công, không được gì» on the iPad after-shot; waits on the kit), K-HINT-RIVAL-PUN (:634). kit-std-scan not re-run: no UI part touched by r3 or by my fixes (numbers / engine only). Checklist: dev/kit/KIT_CHECKLIST.md.

## Base
review/e2-n16-cards-rv3-e2 = 0929310e + merge LIVE 482f9c25 (conflicts only in the built index.html / sw.js; assemble.py auto-merged = LIVE list + jbalcd.js, jcard.js, jbalcv.js, jcardv.js at the end; rebuilt with dev/site/build_site.sh) = b332d14a → my reviewer fixes 9146edc4, 989495fb (below). **Final = 989495fb**, descendant of origin/main 482f9c25. Pushed.

## RV-E2-43 items 1–6, verified at runtime with my own probes (scratch, not committed)
| # | RV-E2-43 item | my runtime check | verdict |
|---|---|---|---|
| 1 | ONE shown = applied engine | gate card-acts-shown.test.js on the OLD build 5fb03019: **35/165 = 130 FAIL** → r3: 382/382, 378/378 (0929310e+LIVE) and 381/385/385 (final). My probes: (a) face = line with NATURAL randomness inside the tap (outcome forced via go/fail, not the gate's Math.random=0/0.999): every card × tier × win/loss 3/3 (36 rows); (b) face builds draw **0** Math.random (counted), write no log line, leave Math.random restored, survive an exception inside a face (cvEnd in finally), save body S unchanged; (c) deep diff of S + rivals + houses + news around one face build, 164 states (all stats −60…100, rivals near levels, hidden deeds): found **3 real leaks** on 0929310e — see fixes 1–3. After my fixes: only lazy maid uid numbering (chMaidId: a stable id, harmless) | PASS after reviewer fixes 1–3 |
| 2 | ✓5 real house only | gate + face: house → «nhà Tể tướng (Tể tướng …) thế lực +5»; no house → no «thế lực» on the face | PASS |
| 3 | ✓6 real deed + evA | deed 3→4 on the faker; line «Ngươi nắm chứng cứ +3 … (1 là nhân chứng); X Đức −8» = evidence pieces +2 + 1 witness (gate measures both) | PASS |
| 4 | ✓7 NPC flight in her log, seen or not | my probe 40 NPC plays, natural random: fled 12 / caught 25 / seen 3, **0 silent**; seen → LIVE «Bóng người đổi áo»: Báo / Uy hiếp / Làm như không thấy each end the flight with a line in her log. Found: caught + spared (~15 %) printed a vague «bị trị tội» while she was really giáng + cấm túc 3 tháng → fix 4 | PASS after fix 4 |
| 5 | sev from BAL.cva | mt.sev {lo,hi} via cvMtSev, th.sev, nl.sev, dem.sev[tier]; no typed severity left in jcardv.js | PASS |
| 6 | minors | ✓11 one name (cvOffN ×7 uses); ✓8 «không có thêm chứng cứ mới … (chứng đã đủ …)»; ✓7 nặng Bại names the LIVE mercy outcomes | PASS |
| RV-E2-41 1–13 | after the engine change | card-acts.test.js 349/349 ×3 (face scan: Bại on every rolled row, never «chẳng được gì»; ✓3 night; ✓8 thai/life; ✓9 đại lễ + Tân Giả khố + NPC line; ✓10 LIVE impeachment; ✓11 nợ ân; ✓5 bắt thư both ways; named givers) + taps both devices | still PASS |

Minor, not blocking (for the author / kit keeper): her Thái hậu line reads «ngươi Thái hậu → ta: thiện cảm −4» (LIVE NAMES.th label after «ngươi»); the closed door face after a tap still shows the spent set until the next deal, with «Bại: Tốn công, không được gì» = K-DECK-DOOR-RANGE (filed).

## Reviewer fixes (small, on review/e2-n16-cards-rv3-e2; jcardv.js + card-acts-shown.test.js only)
1. **Leak: jnet S.netX** (law 3 after). A face that crosses Thái hậu's «ghét»/«thân» level on the dry copy left `S.netX["th>me"]` set (not in CV_PK), so the REAL crossing line was swallowed. Probe: th at ghét+3, faces built (as the game always does), real loss of «Thái hậu nhắc khéo» → no «Thái hậu thở dài, từ nay không gọi ngươi sang hầu chuyện nữa»; control (netX reset) → the line shows. Fix: `netX` in CV_PK.
2. **Leak: jtruth p.dkeys** (law 6a). A face runs deedSync on a rival; deedOnce wrote a derived deed (e.g. hidden «tư thông») + its once-key; cvEnd put the deed back but kept the key → the real deed could NEVER be written (probe: Tô Diệu Âm, key without deed, real deedSync then wrote nothing). Fix: `dkeys` in CV_PK.
3. **Leak: a rival's deck born inside the face** (jcard cdOf lazy → cdDraw shuffle with the sandbox's fixed 0.999 = no shuffle, kept for good). Fix: cvSbx lists rivals without a deck, cvEnd drops a deck born inside; it is born for real at its next real use.
4. **✓7 NPC caught + spared** (law 3 after, law 11 = RV-E2-43 6c on the NPC side): cvNpcCaught now names «được tha chết, bị giáng xuống <hàm>, cấm túc N tháng» (and «bị giáng xuống … rồi bị đày vào lãnh cung») instead of «bị trị tội» (60-run probe: 9 of 60 were this case).
Gates added to dev/test/card-acts-shown.test.js: e2 (netX + the real crossing line), e2b (no once-key without its deed), e3 (no deck born in the sandbox), e4 (spared NPC line names giáng / cấm túc). **Old build (0929310e+LIVE) 5 FAIL → new PASS.** Unit 2 (jcardv2.js) uses the same cvSbx/cvEnd, so it gets fixes 1–3 by rebasing.

## Tests (final 989495fb unless said)
| test | result |
|---|---|
| card-acts-shown.test.js ×3 | 381/381, 385/385, 385/385, 0 page errors (old 5fb03019: 130 FAIL; pre-fix 0929310e+LIVE: 382/387 → the 5 new gates) |
| card-acts.test.js ×3 | 349/349 ×3 |
| card-deck.test.js ×3 | ALL OK ×3 |
| card-npc-play.js ×6 | exit 0 ×6 (NPC CÔNG on her 2–6; one life ended at month 14, still ≥1 of each) |
| my probes (scratch): sandbox deep diff 164 states, RNG counter, exception, natural-random face = line, Thái hậu crossing, dkeys, ✓7 NPC ×40, caught ×60 | as in the table / fixes |
| card-acts-taps.js REAL TAPS Fold 755x1000 + iPad 1180x820 (9146edc4) | PASS both, 0 errors, no overflow. Shots looked at (scratch, deleted): fold-door / ipad-door (3 kit rows, Bại on rolled rows, nặng locked «Cần: đang chịu cấm túc hay khất bổng», odds words), ipad-after (result card «Sủng −5, ta Danh +1», pop Danh +1, bar 14→15) |
| quickcheck --runs 5 ALONE vs LIVE 482f9c25 | perf + old save **PASS** (633 s, open 2058 ms; median new/live render 210/224, tab 343/367, buổi 1414/1459, tasks>200 19/20). Core gates: G4 look-family + G4 button-crawl red → side by side alone: look-family-scan LIVE FAIL 1 ×2 / new FAIL 1 ×2 (same Fold mood panel «Tâm trạng · Ngươi» ✕); button-crawl LIVE FAIL ×2 / new FAIL 1, PASS 1 (same fault: «Dưỡng Tú viện · Cất đồ, ra Tiền sảnh» DEAD BUTTON on the selx screen) = LIVE red, not this branch. noise-day advisory only |

## VERDICT
**PASS 989495fb** (= 0929310e + LIVE 482f9c25 + reviewer fixes 1–4), descendant of origin/main 482f9c25 — ★ LAND READY (lands with / after review/e-n15-phuc). Laws touched: 1 (✓7 NPC flight reaches her, both ways), 2 (one flat set ≤3, door), 3 (face = line = real, checked with natural randomness), 4 (BAL only), 6a (deeds/evidence real; fix 2), 7 (odds words), 9 (kit only, 4 requests filed, no stand-in), 11 (gates cover every card × tier, fixes cover the engine family), 12 (Fold + iPad taps looked at) — all PASS on 989495fb. Unit 2 (E2-N16-U2-2) should rebase on 989495fb.
