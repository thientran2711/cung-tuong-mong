# B-FINAL-LIVES — flight QA, findings only (session_01N1tNP4gZJbTKFsZPZsBGnG)
PRIORITY #1 CHECK: brief briefs/b-final-lives.md | reused harness: dev/test/robot-rt.js (real taps, realtap.js) from review/b-ps-punish d926ef6a (robot-realtap + RT_TEST_PUN hook) + pshunt hooks hook-conf/hook-demo/hook-cold | reports b-ps-roles «HANDOVER r2», b-ps-punish | claims: this seat only. No new harness: one test-only env added locally (RT_RELOAD_EVERY=n → the existing RT_TEST_RELOAD reload + «Tiếp tục» path every n buổi; not pushed).
START_CTX ~5 % (estimate, 1M window) → roll at ~30 %, ceiling 60 %.

## Setup (06:02Z)
- Game = LIVE c73c7c5d (build b 695be59a02cd t 03:42Z) served by dev/test/rt-serve-build.sh on 127.0.0.1:8811 (self-check 137 paths 200). Real taps only; reload + «Tiếp tục» every 50 buổi; slice 340 buổi (≈ year 3).
- Lives: maid-fold-11 / maid-ipad-12 (origin cnv) · cons-fold-13 (tt) / cons-ipad-14 (nc) · pun-fold-15 / pun-ipad-16 (tt; hooks cấm túc b5 → giáng b60 → lãnh cung b120, then plays on to leave).
- Known noise (not new): console 404 «/%23n» (FLIGHT-OFFLINE parking item), 429 /hello (co-op server, offline flight irrelevant).

## Progress 1 (07:08Z, LIVE c73c7c5d; coordinator now Foreman B child 8 session_01N1tNP2mF2YnkTvTBNuTjes)
| life | device | buổi (06:47Z ckpt) | reloads+«Tiếp tục» | dead buttons | stuck | page errors |
|---|---|---|---|---|---|---|
| maid-fold-11 cnv | Fold | 150 | 2 | 0 | 0 | 0 |
| maid-ipad-12 cnv | iPad | 107 | 2 | 0 | 0 | 0 |
| cons-fold-13 tt | Fold | 251 | 5 | 0 | 0 | 0 |
| cons-ipad-14 nc | iPad | 61 | 1 | 0 | 0 | 0 |
| pun-fold-15 tt | Fold | 73 (cấm túc b5 ✓, giáng b60 → Quý nhân ✓) | 1 | 0 | 0 | 0 |
| pun-ipad-16 tt | iPad | stalled b1 45 min (robot, see C1) → replaced by pun-ipad-17 (nc) | – | 0 | 0 | 0 |
PLAY-STOPPERS: 0 so far.
## Progress 2 (09:03Z; Foreman B = ROOT 4 session_01N1tNP5UqdeFK3tqRWrG332; MAIN = MAIN 199)
| life | device | LIVE | buổi | reload+«Tiếp tục» | dead (robot) | stuck | page errors | end |
|---|---|---|---|---|---|---|---|---|
| maid-fold-11 cnv | Fold | c73c7c5d | 340 (year 3) | 6 | 0 | 0 | 0 | DONE |
| maid-ipad-12 cnv | iPad | c73c7c5d | 340 (year 3) | 6 | 1 (C7 empty «Chọn sổ») | 0 | 0 | DONE |
| cons-fold-13 tt | Fold | c73c7c5d | 340 (year 3) | 6 | 0 | 0 | 0 | DONE |
| cons-ipad-14 nc | iPad | c73c7c5d | 340 (year 3) | 6 | 1 (C8 «?» under portrait) | 0 | 0 | DONE |
| pun-fold-15 tt | Fold | c73c7c5d | 340 (year 3): cấm túc b5 → giáng b60 (Quý nhân) → lãnh cung b120 → «Rời lãnh cung» Tạ ơn b182 → year 3 | 6 | 3 (C4/C8 info card on top, harness) | 0 | 0 | DONE |
| pun-ipad-17 nc | iPad | c73c7c5d | 340 (year 3): cấm túc b5 → giáng b60 → lãnh cung b120 → «Rời lãnh cung» y2 t11 → year 3 | 6 | 0 (1 PLAYSTOP kpanel, cleared by reload) | 0 | 0 | DONE |
| maid-fold-21 cnv | Fold | f27e47fe | 274 | 5 | 1 (C4+) | 0 | 0 | running |
| ttw-fold-32 nc | Fold | fa41179e | 72 (TTW check, below) | 0 | 0 | 0 | 0 | END Xuất gia |
| maid-fold-21 cnv (final) | Fold | f27e47fe | 340 (year 3) | 6 | 1 (C4+) | 0 | 0 | DONE |
PLAY-STOPPERS: 1 — kpanel family (known, fix RV-197c → LC42): iPad pun-ipad-17 «Cung nữ bị ức hiếp» class «dlg kpsc kpanel kszf ksz3 kszlive khdlg», blank panel, options unreachable, cleared only by reload; FOR MAIN 199 line 08:24Z, replayable dump CDN img/_review/b-final-lives/.
Save/reload: 0 save loss, 0 rewind in 39 reload+«Tiếp tục» cycles.
TTW (Foreman B ROOT 4 08:41Z ask, LIVE fa41179e): engine gate dev/test/tuantang-warn.js = 47/47 PASS, 0 page errors. REAL-TAP ttw-fold-32 (Fold, origin nc, seed 32; hook b5 risk B: rank ≥3, Sủng 90, Đức 10, no child; hook b70 S.mort.empDue): «Lời đồn hậu sự» card ON SCREEN at buổi 14 (tháng 4 y1; text names the risk + «cơ được tha: Vững», 4 hand cards Có cơ Chép kinh (Sức 8) · Tùy duyên Đút lót (Bạc 55) · Tùy duyên Hầu thuốc (Sức 18) · Vững Cáo bệnh (Sủng 15); fits Fold) → robot took NẶNG (S.ttw.done nang) → Emperor died at b72 → NO tuẫn táng; ending «Thanh đăng cổ Phật» = Xuất gia (childless consort at Emperor death = the known parked life-fate item, Foreman F / FOR MAIN 195). PASS.
## PHASE 1 RESULT (10:05Z) — three whole lives × Fold + iPad DONE to year 3
- maid (cnv) Fold + iPad, consort (tt Fold / nc iPad), punishment chain cấm túc → giáng → lãnh cung → out (Fold tt / iPad nc): 6 lives × 340 buổi (+ maid Fold on f27e47fe, TTW life on fa41179e).
- Counts: page errors 0 · JS errors 0 · save loss / rewind 0 in 45 reload + «Tiếp tục» cycles · stuck 0 · endings with no warning 0 · dead buttons (robot) 7, all checked = info card with ✕ on top / known robot timing (C4/C8/C9) / C7 transient empty «Chọn sổ».
- PLAY-STOPPER: 1 (iPad, known kpanel family, khdlg variant) → FOR MAIN 199 08:24Z; fix review/e-kpanel-fix-rv197c 9ecf9ab0 pending.

## PHASE 2 (in flight, 11:06Z) — kpanel fix LIVE 9ecf9ab0 (= likely FINAL sha; re-check `git ls-remote origin main` at 12:00Z)
| life | device | buổi | reload+«Tiếp tục» | no way out | empty «Chọn sổ» (C7) | stuck | page errors |
|---|---|---|---|---|---|---|---|
| fin-ipad-53 cnv | iPad | 110 DONE | 2 | 0 | 0 | 0 | 0 |
| kpf-ipad-51 nc | iPad | 110 DONE | 2 | 0 | 0 | 0 | 0 |
| kpf-ipad-52 nc | iPad | 110 DONE | 2 | 0 | 0 | 0 | 0 |
| fin-fold-55 nc | Fold | 110 DONE | 2 | 0 | 1 ★ (after the b50 reload + «Tiếp tục»: empty shell, ✕ «Lui» 3× no effect, cleared itself) | 0 | 0 |
Baseline on fa41179e (no fix): kpb-ipad-41/42/43 = 96/90/146 buổi, no way out 0 (the fault is rare; one hit in ~1100 iPad buổi on c73c7c5d).
Offline: flight-offline.js on 9ecf9ab0 Fold → «Tải hết» ran 4 min (stopped at headless quota «Máy hết chỗ · ~910 MB», test-env limit), then the renderer CRASHED in its own online-play phase («Target crashed», 5 other Chromiums on the box) → re-run ALONE owed. Earlier dry run on c73c7c5d: PASS SW controls the page · PASS offline reload boots to the title · PASS the online save loads offline (its built-in bot is JS-click and stalls at buổi 0 → not a game finding).

## CLOSE (11:35Z, this seat stops; successor B-FINAL-LIVES r2 session_01N1tNP5k2gSwPntcQab9Nqi)
- On LIVE 9ecf9ab0 (kpanel fix): 4 lives × 110 buổi (3 iPad, 1 Fold), 8 reload + «Tiếp tục»: kpanel no-way-out 0, page errors 0, stuck 0, save loss 0.
- C7 empty «Chọn sổ» shell (dead ✕) REPRODUCED on Fold 755x1000 on 9ecf9ab0 (fin-fold-55, right after the b50 reload + «Tiếp tục», y1 t4) — 2nd device, 2nd sha; Foreman F fix review/f-chonso-rv ef549e03 not in 9ecf9ab0. Shot CDN img/_review/b-final-lives/fin-fold-55-empty-chonso-9ecf9ab0.png (+ maid-ipad-12-empty-chonso.png). Successor: re-check on the final sha after ef549e03 lands.
- Owed to r2: offline check (flight-offline.js ALONE) + short lives on the FINAL 12:00Z sha.

## HANDOVER (11:06Z, ctx 33 % ≥ START_CTX 5 % + 25 %) — for the successor Foreman B opens
- Container-local run kit (gone with this container): harness = worktree of review/b-ps-punish d926ef6a (dev/test/robot-rt.js) + LIVE dev/build/*.js copied in (for slotDec) + local env RT_RELOAD_EVERY (one-line patch on the RT_TEST_RELOAD condition: `R.buoi >= (R._rlNext || +RT_TEST_RELOAD) && (!R._rlT || RT_RELOAD_EVERY)`, push `R._rlNext = R.buoi + every`). Serve a build: `bash dev/test/rt-serve-build.sh <sha> <port>`; run: `RT_PIN=0 RT_TEST_RELOAD=50 RT_RELOAD_EVERY=50 node dev/test/robot-rt.js http://127.0.0.1:<port>/index.html <out> dev=fold|ipad origin=nc|cnv|tt seed=<n> life=<id> pin=0 stuckMin=6 resume=1 slice=110` in a `until …; do sleep 5; done` loop. Origin tt often ends «Ban hoa» at buổi 1 (tú nữ selection) → use nc (consort) / cnv (maid).
- OWED by 14:30Z on the FINAL sha: (1) one short life per device (100+ buổi, reload + «Tiếp tục») — if this seat is gone, a fresh run of the above on Fold + iPad; check no empty «Chọn sổ» after «Tiếp tục» (Foreman F fix review/f-chonso-rv ef549e03 may land); (2) offline: `GAME_ROOT=/home/user/wt/build-<sha> node dev/test/flight-offline.js dev=fold|ipadAir min=4 pre=4 buoi=20 out=<dir>` ALONE on the box (it crashed with 5 lives running); judge on its PASS lines (SW controls · offline boot · save loads offline · offline buổi); (3) final lines «FOR MAIN 200» + Foreman B ROOT 4.

### BUG candidates (after flight)
- C1 (06:2xZ, pun-ipad-16, iPad, LIVE c73c7c5d, tú nữ y1 tháng 3): «Đông sở» stage (div.dlg.kpsc.kstage): real tap on hand card «Trò chuyện với Tú nữ Chân Vân Tịch · Tốn 1 khắc» did not lift (2 s); robot saw no button 62 s, then recovered by taps. Shot (iPad): hand cards shown, «Sang buổi» live. Machine load avg >20 (6 lives on 4 cores) → likely timing; same family as kstg-pick-recover / «two-tap plaque» lines (B-PS-LIFEEND, KK79). Not a play-stopper (way out existed).
- C2 (cons-fold-13 / cons-ipad-14): «late button» «Vào cung ngay» 11.7–14.2 s after #klife opened; «Trâm ngọc bích» 10.5 s after #kmrew. Load avg ~17 on 4 cores → most likely machine load, re-check on the 12:00Z short lives (1–2 lives at a time).
- C1 RESOLVED (07:05Z, hand repro on pun-ipad-16 save, iPad 1180x820 real mouse): «Đông sở» card tap lifts it + preview with a green ✓ (top-right of the preview); tap ✓ → «THÀNH Trò chuyện» result card with «Tiếp ▸». Game works for a person. The 45-min loop (reload did not help) = robot-rt does not find the ✓ (not a button/label it reads) → FOR FOREMAN E harness (same as b-ps-roles «iPad tú nữ selection» gap). NOT a play-stopper.
- C3 (wording, pun-ipad-16 same save): header chip «Tú nữ», Đông sở lines say «Tú nữ Hạ Vân Khanh», the result card says «Thường tại Hạ Vân Khanh»; title «Tiếp tục: Quý nhân Phương Nhu Gia» while she is still Tú nữ in Đông sở (selection not done). Rank label of the same person differs by screen → BUG candidate (after flight), shots /home/user/wt/flout/probe/b.png d.png (not in git).
- C4 (pun-fold-15, Fold, lãnh cung y2 b~150, Phế phi person view): robot «DEAD BUTTON» «Đưa cơm áo › Chọn» = a «LUẬT Sắc» info card (has ✕) was on top of the plaque. Known family (b-ps-punish report 2: «Đưa cơm áo» works by real touch; harness timing). Way out existed (✕) → not a play-stopper.
- C5 (maid-ipad-12, iPad, after reload b201): robot «dead close button «Lui» on Chọn sổ» once; the life went on at once via «Tiếp tục kiếp này» (no stuck). Not a stopper; a quick hand probe was inconclusive (time) → after-flight check that «Lui» on Chọn sổ returns to the title.
- C6 (visual, Fold 755x1000, pun-fold-15 lãnh cung): «LUẬT Quẻ Thượng · Danh» card — the text column («Tuần này…», «Giảm: Tố giác…», «Quẻ đầu tuần…») runs over the Thái hậu figure's sleeve/book (text on top of the picture). Not a stopper. Shot /home/user/wt/flout/pun-fold-15/shots-pun-fold-15/dead-fold-1795937113985.png (not in git). Robot «DEAD BUTTON Đưa cơm áo» ×2 = this info card on top (has ✕) → harness noise (C4 family).
- C7 ★ (maid-ipad-12, iPad 1180x820, LIVE c73c7c5d, right after reload + title «Chơi một mình» → «Tiếp tục kiếp này» at b201, y2 tháng 7): an EMPTY «Chọn sổ» shell (title + subtitle, no slots) stayed on top of the loaded board; its ✕ «Lui» tapped 3× for real = no effect; then the queued «Chủ thưởng» card replaced it and play went on (no reload, no stuck). Same robot line once more at b201-ish (C5). Not a play-stopper (cleared itself), but a person sees a dead ✕ on a blank box after «Tiếp tục» → after-flight / or MAIN if cheap. Shots (not in git): /home/user/wt/flout/maid-ipad-12/shots-maid-ipad-12/m-new-202-121.png, noeffect-1795936954884.png.
- C4+ (maid-fold-21, Fold, LIVE f27e47fe): robot «DEAD BUTTON Giao hảo › Chọn» = the «ĐIỀU Chương 2: Một ánh mắt rồng» card (has ✕) on top → harness noise, same as C4.
- C8 (nit, Fold, pun-fold-15 b~250): «Hoàng thượng lật thẻ bài» scene (.kmov) — its «?» help button sits under the big chosen-consort portrait (img.kpor.kporz covers it); «Ta biết rồi» works. Not a stopper.

## r2 FINAL (29/11 13:35Z, B-FINAL-LIVES r2 session_01N1tNP5kgSwPntcQab9Nqi; START_CTX ~4 %)
PRIORITY #1 CHECK: brief briefs/b-final-lives.md + r1 «## HANDOVER» | reused: dev/test/flight-offline.js + dev/test/robot-rt.js + dev/test/rt-serve-build.sh (main 64444069), punish hooks pshunt/hook-conf/demo/cold.js (review/b-ps-punish d926ef6a) | claims: this seat only. No new harness. Container-local test-only patches (not pushed): robot-rt RT_RELOAD_EVERY (r1 patch) + RT_TEST_PUN hook (ported from d926ef6a) + RT_SW=1 (service worker allowed) + RT_OFFLINE_AT=n (context.setOffline(true) at buổi n: real-tap OFFLINE play + offline reloads); flight-offline random JS-clicker no longer picks exit roads (it chose «kiếp mới»-type options → new person mid-test).
FINAL LIVE sha = **64444069** (MAIN 200 PUSHED 11:47Z, build b fa4c99882edd, s e124b118); ls-remote main = 64444069 at 12:01Z and 13:30Z (no push after 12:00Z). All results below on 64444069, served locally by rt-serve-build (self-check 137/137 paths 200). Max 2 Chromiums at once, load avg ≤ 3.5.

**PLAY-STOPPERS: 0.**

### 1. Offline (flight-offline.js, «Tải hết» 4 min → stopped by headless quota «Máy hết chỗ ~690–920 MB» = test-env limit; pre=4, buoi=20)
| check | Fold 755x1000 | iPad 1180x820 |
|---|---|---|
| SW controls the game before offline | PASS | PASS |
| offline reload boots to title (no network) | PASS | PASS |
| online save loads offline (same name + turn) | PASS | PASS |
| 20 buổi offline (JS clicker) | FAIL 7/20 (harness) | FAIL 10/20 (harness) |
| background music offline | PASS | PASS |
| save after offline play restores after offline reload | PASS | PASS |
| no file outside assets.json | FAIL img/_index.json (+ junk «#n») | FAIL same |
| every cached file answers offline | FAIL sfx-rain.mp3 ERR_ABORTED (aborted play, not missing) | PASS |
| no JS error offline | PASS | PASS |
- «20 buổi» FAIL = harness: its JS clicker does not press the «Tiếp theo» of the scene card (shot: «Bình minh mùa xuân · Tháng ba» card, «Tiếp theo» visible = way out) and waits 12 s per try. Picture blank there only because the bounded download (quota) never fetched it.
- Real-tap OFFLINE play instead (robot-rt, SW allowed, network cut by setOffline): nc-ipad-2 iPad origin nc cut at b25 → 35 buổi offline + 1 offline reload/«Tiếp tục» (b40); resumed b60, cut again at b61 → 29 buổi offline + offline reloads b61, b81 → save restored each time, 0 rewind, 0 page errors, life to b90. 
- Dry runs on 9ecf9ab0-chain builds: db076d7d Fold dry run FAILED boot («Cửa cung chưa mở được», rkOfFace/promoReqP «reading 'n'/'s'») — cause = harness-made life (nlNew()+start() + random clicker took an exit road → S.rank broken), same as MAIN 201 13:27Z triage line; not seen on 64444069 runs, not reachable by real taps in 6 lives.

### 2. Real-tap lives (robot-rt, 60–90 buổi each, reload + «Chơi một mình» → «Tiếp tục» every 20 buổi)
| life | dev | origin / road | buổi | reload+«Tiếp tục» | dead btn | stuck | page err | save rewind | bugs |
|---|---|---|---|---|---|---|---|---|---|
| maid-fold-1 | Fold | cnv (cung nữ) | 60 | 2 | 0 | 0 | 0 | 0 | 0 |
| cons-fold-6 | Fold | nc (phi tần) | 60 | 2 | 0 | 0 | 0 | 0 | 0 |
| pun-fold-3 | Fold | nc + cấm túc b5 → giáng b25 → lãnh cung b45 | 70 | 2 | 0 | 0 | 0 | 0 | 0 |
| maid-ipad-5 | iPad | cnv | 60 | 2 | 0 | 0 | 0 | 0 | 0 |
| nc-ipad-2 | iPad | nc (kpanel khdlg path) + OFFLINE b25–60, b61–90 | 90 | 3 (2 offline) | 0 | 0 | 0 | 0 | 2 (R2-1) |
| pun-ipad-4 | iPad | nc + cấm túc b5 → giáng b25 → lãnh cung b45 | 60 | 1 | 0 | 0 | 0 | 0 | 1 (R2-2) |
- kpanel no-way-out («Cung nữ bị ức hiếp» family): 0 in all 6 lives (2 iPad origin nc).
- Empty «Chọn sổ» shell (C7): 0 in the lives; plus a hand probe on copies of the maid-fold-1 / nc-ipad-2 profiles: 3× Fold + 3× iPad page reload → «Chơi một mình» → «Tiếp tục kiếp này» → straight to the board, no «Chọn sổ» dialog left, 0 page errors (shot cs-fold-2: clean Tích Cần viện board). C7 = FIXED on 64444069 (F-CHONSO c2f32fbf).

### BUG candidates (after flight, none blocks play)
- R2-1 (iPad, OFFLINE, nc-ipad-2 y1 t4 and y1 ~t6): full-screen «Đang bày cảnh…» veil (#kveil, no button) right after real taps on scene areas («Đi làm: tới Dư đồ» → AREA taps); robot flagged «no way out» ~7 s later and its unstick reload (title → «Tiếp tục») went on fine (save intact). Hand probe offline, same profile: goTo 6 places → veil never shown → not reproduced; unknown if it clears by itself given time. If it hangs for a person offline, reload + «Tiếp tục» is the way out. Shot (not in git): /home/user/wt/r2/nc-ipad-2/shots-nc-ipad-2/nohit-1795955413000.png.
- R2-2 (iPad, pun-ipad-4 ~b30): robot «item pick grid: the confirm «kipgo» stays off-screen after 8 real scrolls» — known family E-S5-kipgo (dev/handover/robot/stuck/E-S5-kipgo-kri-xl); life went on, 0 stuck.
- R2-3 (offline both devices): the game asks for img/_index.json, which is not in assets.json → never cached by «Tải hết»; offline the request fails with no JS error and play goes on. Cheap after-flight add to the manifest.
- R2-4 (smoke on db076d7d, Fold): robot «DEAD BUTTON» on exit road «Xin chủ cho đi hầu cung khác › Chọn» covered by div#mb.body (Tích Cần viện) — once, not on 64444069 lives.
