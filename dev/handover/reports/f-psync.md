# F-PSYNC — header / day state out of sync (C-PLAY-1 B12 ★, B34, B63) — worker report (append-only)
Seat F-PSYNC (opus), child of FOREMAN F ROOT 10 child 3 (session_01UV1Szi3CNJMgF4UNx5HhVz). Brief: dev/handover/briefs/f-play-0112.md «SEAT F-PSYNC». START_CTX ≈ 5 % of the window.

PRIORITY #1 CHECK: (B12) 'buổi sáng|header.*buổi|hdr.*buoi|topbar.*buoi|B12': OD 18 | ledger 0 | claims 8 | main 15 | review/* 1 (review/lc19-b12-farshot = unrelated far-shot) | archive 117 — no existing fix; day-khac-audit.md is about walks (j76left), notice-seq / batch-d8 nothing on the bar.
(B34) 'cung nữ tam đẳng|master.*header|hdrMaster|B34': OD 7 | ledger 0 | claims 8 | main 4 | review/* 0 | archive 79 — no existing fix.
(B63) 'kiếp thứ|kiepName|cloud.*kiep|B63': OD 1 | ledger 0 | claims 8 | main 5 | review/* 0 | archive 39 — cloud-del.md / batch-d8.md: no Kiếp number fix. New helper names (hudClock, selxHudClock, selxHudSync, srvPend, srvMShown) git-grepped on origin/main: none (note: `selxClock` ALREADY exists in jselxday = the tuần step — avoided, my first draft clashed with it and was renamed).
KIT CHECK: reuses the existing kit top-bar parts only (jk3 .k3time chip, hud2 kit chip `c("buoi")`, #me-r plate, #me-k Kiếp chip); no new part, no CSS. kit-std-scan REPORT_ONLY Fold+iPad: every rule X1–X23 = 0 on main AND on the branch, KIT-STD-SCAN PASS, 0 page errors.

## RV READY
Branch review/f-psync @ 8adb1225 = FF of main/LIVE 269f21d2 (contains 705128c6). One commit, built (index.html, sw.js, assets.json rebuilt by dev/site/build_site.sh; CHANGE.txt +1 line).

## Root causes (one shared rule each) and fix
| Bug | Root cause | Fix (one source) |
|---|---|---|
| ★B12 top bar «Buổi sáng ●●●●» all of tú nữ day 1 | The 3 selection days keep their own day clock (jselxday `S.selx2.kh`); the 6 top-bar builders read the palace clock `S.buoi` + `used`, which do not move during the selection; nothing redrew the bar per beat. | j76 `hudClock()` = THE clock every header field mirrors ({b, left}); during the selection days it answers from jselxday `selxHudClock()` (buổi = selxBuoi(), khắc left in that buổi; tối = khắc left in the day). All 6 builders read it: j6 #me-d, j19 / j42 (cung nữ) / jkc / jkc2 (home roads) hud2 «buổi» chip, jk3 .k3time stage chip. jselxday `selxHudSync()` redraws the bar on every khắc spend (selxSpend) and every beat card (selxCard). |
| B34 «Cung nữ tam đẳng của Hoàng hậu …» before the selection, then the selection gives her to someone else | srvInit gives a cnv life a provisional mistress at once; the selection (jkc2 kc2Sel → kc2Place → srvInit again) decides the real one. Every title read srvM() = the provisional one. | j42 `srvPend()` (cnv, S.selx && !S.selx.done) + `srvMShown()`; srvTitle, srvRows, srvRoadHTML and the cung nữ self card read srvMShown() → no mistress named until the selection is done; after it, the real one. Game logic still uses srvM() (unchanged). |
| B63 iPad «Kiếp thứ nhất», Fold «Kiếp thứ hai», same save | geLifeNo() = this device's life log length («cung-luanhoi», localStorage); Sổ mây carries only the sổ, never that log. | jge `geLifeNo()` writes the number into the save (S.lifeNo) the first time it is read for a live life (new life: at its start; an older save: on the first device that opens it after this build) and every device reads it from the save. Dead / roulette (NLP) never stamps. |

## Whole family scan (law 11) — dev/test/psync-header.js (static + runtime), main vs branch
| Check | main 269f21d2 | review/f-psync |
|---|---|---|
| hud2 «buổi» chip builders reading raw S.buoi/used (j19, j42, jkc, jkc2) | 4 | 0 |
| jk3 .k3time reads raw S.buoi | yes | no |
| j6 #me-d reads raw S.buoi | yes | no |
| cung nữ title/rows/road reading the provisional mistress | 3 | 0 |
| «Kiếp thứ …» from the device log only | yes | no (S.lifeNo) |
| B12 runtime: selection beats where top-bar buổi (k3time + hud2) ≠ scene card buổi | 13 of 20 | 0 of 21 (buổi seen: d1 sáng/trưa/chiều/tối, d2 sáng/trưa) |
| B34 runtime: header/title names a mistress before the selection | «Cung nữ tam đẳng của Hoàng hậu Sử Ý Hoan» | «Cung nữ tam đẳng»; after selection «… của <real mistress>» |
| B63 runtime: same save, device log +2 lives / reloaded copy | 1 / 3 / 3 | 1 / 1 / 1 |
| test result | 7 FAIL | ALL PASS |
Other header fields checked: date (S.month/tuan, from the save), rank «Tú nữ» (jselxsc wrappers, already one rule), `used` is saved in the sổ (j6 load d.used) → after load the bar reads the saved clock.

## Tests (branch vs main, same harness)
- psync-header.js: main 7 FAIL → branch ALL PASS.
- hdr-kiep.js: PASS (both sizes, «Kiếp thứ nhất/hai/ba/mười/11»). The test changed the device log under ONE save and expected the number to move — exactly what B63 forbids now; each case now starts a fresh life (delete S.lifeNo), one line.
- maid-ladder-6: PASS both. newgame-ui 755x1000: PASS both. selx-map: ALL PASS.
- selx-days: 4 FAIL on main AND on the branch, same rows (random tt/ch lives not kept, podium 0) — pre-existing, not this seat.
- selx-flow: 2 FAIL («hidden choice cards» day 1 Đông sở, fold + ipad) on main AND on the branch — pre-existing.
- kit-std-scan REPORT_ONLY: X1–X23 all 0 both sides.

## Shots (outside git, /home/user/wt/psync-shots; looked at 3×)
- reg-after/sf/fold-05-the-dong-so.png vs reg-before/sf/fold-05-the-dong-so.png (selx-flow, Fold 755x1000): day 1 after the lesson — main bar «Buổi sáng ●●●●», branch «Buổi trưa ●●○○».
- reg-after/sf/ipad-06-sau-chieu.png (iPad 1180x820): «Buổi chiều ●●●●» after «sau chiều»; same chip layout as main (the «!» chip beside the time chip is the same on main).
- fold-B34-before.jpg / fold-B34-after.jpg, ipad-B34-before.jpg / ipad-B34-after.jpg: cnv life before the selection — main «Cung nữ tam đẳng của Phi Ôn Như Yên», branch «Cung nữ tam đẳng».
- hk2/ (hdr-kiep both sizes): Kiếp chip in the header, no overflow.

## Open notes for the coordinator (not fixed here)
1. B34 neighbour: before the selection a cnv life's S.place = "home" = the PROVISIONAL mistress's palace (stage plaque «Tích Cần viện»). The selection cards cover it, so the player barely sees it; fixing where she stands before placement is game logic (srvInit order), not a header mirror — left for a foreman decision.
2. The selection-day card says «còn N khắc» for the DAY (e.g. «Buổi trưa · còn chín khắc») while the top bar, like every palace day, counts khắc left in the BUỔI («trưa · còn 1 khắc»). Both are true; same convention as the palace day. If she wants one wording, that is a VANPHONG/kit decision.
3. The grey silhouette roommate in Dưỡng Tú viện (shots) is F-PFIG's B8, not touched.

## rv2 — answer to F-RV9 FAIL (B34 family not complete) — RV READY review/f-psync @ 05c47a1c (FF of 8adb1225)
Fixed (j42, all read srvMShown() = null while the cnv selection is pending): (1) srvHud2 — the «Chủ: <name>» hud2 chip (also shown in the status sheet .khg); (2) srvCourtRow — the «Trong cung» row; (3) srvMapFix — the «cung chủ» map tag; (4) placeInfo("home") room name «Phòng cung nữ · <palace>» → «Phòng cung nữ».
Re-scan of every srvM() in j42 (and the other 24 files using it): srvHud (hud-sung) already reads srvTitle(); the rest are game logic / event cards that only run after the selection (orders, scolds, bribes, staff tab, visits) — unchanged. srvStaffTabHTML (colleagues = the provisional house's staff) is a tab not reachable before the selection — left, noted.
| Display (cnv, before the selection) | main | rv1 8adb1225 | rv2 05c47a1c |
|---|---|---|---|
| #me-r / srvTitle «… của <mistress>» | yes | no | no |
| hud2 «Chủ:» chip / status sheet | yes | yes | no |
| «Trong cung» row (srvCourtRow) | yes | yes | no |
| map «cung chủ» tag | yes | yes | no |
| room name «Phòng cung nữ · <palace>» | yes | yes | no |
psync-header.js: static list +4 hooks; runtime B34 checks #hud2 innerHTML, kitCourtRows(), placeInfo("home"), header text at 755x1000 AND 1180x820. main 8 FAIL → rv2 ALL PASS. maid-ladder-6 PASS, hdr-kiep PASS.
Still open (logic, foreman call): before the selection S.place = the provisional mistress's palace, so she stands in that room as a real person (stage figure/name) — not a header mirror.

## rv3 — F c3 decision «the provisional mistress shows nowhere before the selection ends» — RV READY review/f-psync @ 1679bec8 (FF of LIVE 269f21d2)
Choice made (selection flow + old saves safe): she does NOT stay in the provisional palace — she waits at Nội vụ phủ until placed.
- j42 srvPend(): pending = cnv && (S.selx ? !S.selx.done : new life still on the roulette (NLP) / inside nlAccept (jkc2 window.__kc2New)) — start() already runs srvInit + deal on the roulette, so the old rule (S.selx only) let the deck / room / notices name her.
- j42 srvPendPlace() (on every render + when the selection starts): pending && S.place==="home" → S.place="nvp", S.visit=srvVisitOf("nvp"); placeOf("nvp") for a maid = «Nội vụ phủ» (a maid's places() has no nvp → it fell back to «Tẩm cung của ngươi»). Old save mid-selection: moved on its first render; old save after the selection: srvPend false, nothing changes.
- srvVisitOf / srvColleagues / srvCards read srvMShown(): no «chủ nhân của ngươi», «cùng cung», «… đi vắng, đang ở …» notice, provisional house's Đồng liêu, «Theo hầu chủ» / mistress acts.
- jkc2 kc2SelDo (cnv): after kc2Place → srvInit, S.visit + deal() are redone for her real house (before rv3 the deck dealt on the roulette kept the provisional mistress's cards after the selection too — same family, fixed).
| cnv before the selection | main | rv2 | rv3 |
|---|---|---|---|
| place / stage plaque | provisional palace «Tẩm cung …» | same | «Nội vụ phủ» |
| provisional mistress on stage / visit list | yes | yes | no |
| «… đi vắng, đang ở …» notice naming her | yes | yes | no |
| act deck «Theo hầu chủ <name>» | yes | yes | no (deck empty until placed; the selection card covers it) |
| deck after the selection = real house | no (provisional deck kept) | no | yes |
Tests (rv3 build): psync-header (B12 + B34 both sizes incl. place / stage / visit / deck + B63) main 9 FAIL → ALL PASS; selx-banhoa, save-boundary-reload (24/24), maid-ladder-6, hdr-kiep PASS (save-boundary-reload exit 2 on main = harness timeout). qcard-reload-scan: NOT CONCLUDED — in this container it crashes / times out on main AND branch (context closed, waitForFunction 120 s); an earlier half run lost «Sáng nay» ×3 on thd exam1 (not a cnv life; rv1 code only touches the clock read there) — please let F-RV9 run it on a quiet box.
Shots: /home/user/wt/psync-shots/fold-B34-rv3.jpg, ipad-B34-rv3.jpg (stage «Nội vụ phủ», no mistress, empty deck).

## HANDOVER (F-PSYNC → successor F-PSYNC-2) — 02/12 00:35Z
Rollover by context (owner OD:L1217): START_CTX ≈ 5 % of the window; now 39.5 % (394.8k / 1M); a new seat would cross START+40 % = 45 %. Coordinator (FOREMAN F c4, session_01UV1SzjKxCfHKkJABXmWZPW) opens the successor.
Done: F-PSYNC B12 / B34 / B63 PASSED by F-RV9 (review/f-psync 1679bec8 → review/f-psync-rv 851e5b32, ★ READY to MAIN).
NEXT TASK (F c4, 02/12 00:31Z, verbatim): «on iPad 1180x820 the «Về phòng» plaque shows while she is still unplaced (during cung nữ selection) and tapping it does nothing = dead button (law 3). PRIORITY #1 CHECK first (git grep «Về phòng» on main + review/*). Fix the whole family (law 11): every «go home/room» control hidden or disabled-with-reason while unplaced, Fold + iPad. Branch review/f-psync-2 from review/f-psync-rv 851e5b32 (rebase on LIVE once it lands). Tests + shots + quickcheck (bash). Claim in CLAIMS.md + FOREMAN_F_STATUS first. Report «F-PSYNC-2 RV READY <sha>» to me.»
Head start (Gate-Zero grep on review/f-psync-rv 851e5b32; main = 7b45d484):
- «Về phòng» controls: jk3.js:394 top-bar button #k3room (kitBackBtnHtml("room","Về phòng")), label wrapper jk3.js:417 (k3Shell; homeWay()), jk4.js:181/187 (Fold: icon under the menu button), jplrule.js:61 (map top row «Về phòng · N khắc»), jnotice.js:202 (notice chip chipGo running a «Về phòng» go), jk3.js:380 (kit page sample).
- ONE rule to gate them: jplrule.js:72 homeWay() (returns null → hidden) and :93 homeGo(). Unplaced = j42 srvPend() (cnv: S.selx pending or new life on the roulette NLP / jkc2 window.__kc2New); while pending S.place="nvp" (j42 srvPendPlace), so homeWay() sees «away» and offers the walk; homeGo() then refuses (Q.length = the selection card) → dead tap. Suggested fix: homeWay() returns null (or {ok:false, why:"chưa được chia về cung nào"}) while srvPend(); check every caller reads homeWay (jk3 / jk4 / jplrule map row / jnotice chip / any j42 srv «Về phòng» door: also grep srvGoTo / goTo("home") / placeEnterHook "home" for a maid).
- Test: extend dev/test/psync-header.js (it already builds a pending cnv life at 755x1000 and 1180x820): no visible enabled «Về phòng» control (#k3room, map row, notice chip) while pending; after kc2SelDo the control is back. Shots: /home/user/wt/psync-shots (fold/ipad-B34-rv3.jpg show the iPad plaque «Về phòng» while pending). Local servers: node /home/user/wt/psync-scratch/srv.js <devdir> <port>; main build dir /home/user/wt/psync-before (rebuild from origin/main first).
- Harness notes: qcard-reload-scan crashes / times out in this container on main AND branch (not conclusive); selx-days (4 FAIL) and selx-flow (2 FAIL) fail the same on main (pre-existing).
