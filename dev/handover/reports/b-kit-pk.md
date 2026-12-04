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

## HANDOVER (01/12 ~20:30Z; ctx 41 % of 1M, start ~4 % → JOB 6 (30 tests) would pass START+40 %; Foreman B c6 opens the successor)
Done in this seat: jobs 1–3 (review/kit-plaque-kem-u2 e8d803a9, KEEPER OK keeper 14 20:12Z, qc asked of B-QC-3 — NOT yet KIT READY); job 4 (★ KIT READY FOR FOREMAN D — K-HINT-ROAD-NGHI posted, union 38635d10); job 5 (review/kit-hint-all-census f4335e27 test-only, keeper 14 asked).
OPEN for the successor, in this order:
 A. PLAQUE-KEM RESTACK: B-RV-9 FAILed its base winloss-u2 b93a382a (0-piece drop removes the whole Bại row); B-KIT-D-2 session_01N1tNP5UoQ4JL9cEhCDFHcE posts a new winloss sha → cherry-pick e8d803a9's single kit commit onto it (conflicts only in built index.html / sw.js: take theirs + `python3 dev/build/assemble.py && bash dev/site/build_site.sh`), push as a NEW branch name (force-push is refused here; e.g. review/kit-plaque-kem-u3), re-run: dev/test/kit-plaque-kem.js <root url> (Fold+iPad), kit-plaque-face, kit-plaque-confirm <file path>, kit-hint-kem, kit-hint-road-nghi <dev/index.html path>, kit-tier-rows, kit-hint-winloss, one-core-guard → tell keeper 14 + B-QC-3 the new sha → on qc PASS: «★ KIT READY FOR FOREMAN D — K-RANGE-NOTE-KEM + K-TON-LATER + K-PLAQUE-KEM» at END of FOREMAN_D_STATUS + RV READY B-RV-9 session_01N1tNP5ZmHyApzA9Y3vaRYq. Keeper merge note: auto-merges with review/kit-flip-move-r5 e5d74de1 except KIT.md (keep both entries).
 B. JOB 5 gates: keeper 14 OK on f4335e27 → B-QC-3 → RV READY B-RV-9.
 C. JOB 6 (Foreman B c6 20:28Z, NOT STARTED): move the 30 non-kit tests that boot bare onto dev/test/lib/boot-life.js bootLife (new commit on top of f4335e27 or review/boot-life-family); `node dev/test/boot-life-scan.js` whole repo BARE 30 → 0 (the --census flag limits to kit-*; drop the kit- filter or add a --all gate); each moved test still PASS on LIVE (and FAILs under its KMUT where it has one); a test that turns RED once booted properly = a real hidden bug → list it to Foreman B, do NOT fix the game. Non-kit tests go straight to B-QC-3 + B-RV-9 (no keeper). The 30: balance-core balance-night bd-legacy-save cdn-play cdn-timing collect-ms fig-fill fig-headtop flight-mem fxkit lazy-offline newgame-ui newlife-leak night-steal-bot or20-j68q pace-all perf-fx perf r10e-save-size road-triggers roadhp-scan shown-odds-spend.test trong-check tut-replay voice-pool-sim voice-trait-b voice-trait-c voice-trait weather-perf wx-khac2 (check each: some may run game code in node / a vm, or test the new-life flow itself — newgame-ui, newlife-leak, tut-replay — where bare start() IS the subject; mark those as by-design in the scan instead of moving them).
Notes: serve a build with `python3 -m http.server <port> --bind 127.0.0.1` from the worktree root; tests need the ROOT index.html URL (dev/index.html for kit-hint-road*). bootLife API: `const {bootLife}=require('./lib/boot-life'); const B=await bootLife(page,{srv:false}); if(!B.ok) FAIL`. Worktrees: /home/user/wt/pk (plaque-kem), /home/user/wt/pk-live (kit-hint-all-census), /home/user/wt/pkbase (base c047f075), /home/user/wt/pk-ho (handover); scratch /home/user/wt/pk-shots.
Status 20:30Z: JOB 5 KEEPER OK keeper 14 (20:28Z) on f4335e27 → qc asked of B-QC-3 (verdict also to Foreman B c6). Item B of the HANDOVER is now: wait qc → RV READY B-RV-9.

## SEAT 2 (B-KIT-PK-2, depth 7, START_CTX ~5 % of 1M)
### A — review/kit-plaque-kem-u3 89cd5c7f (restack, supersedes e8d803a9)
= B-KIT-D-2 review/kit-hint-winloss-u3 fb990245 + e8d803a9's single kit commit (source auto-merged incl. jk2b; built index.html/sw.js → theirs + assemble + build_site). Gates Fold 755 + iPad 1180: kit-plaque-kem ALL PASS ×2 · kit-plaque-face ALL PASS ×2 · kit-hint-kem 407/407 · 470/470 · kit-tier-rows ALL PASS ×2 · kit-plaque-confirm PASS · kit-hint-road-nghi PASS · kit-hint-winloss 888/888 · one-core-guard PASS. KEEPER OK keeper 14 (20:59Z). B-QC-3 queued (after winloss-u3).
### C — JOB 6 boot-life family → review/boot-life-family 63e21868 (test only; = f4335e27 + merge LIVE 3edaeb16 + 1 commit)
PRIORITY #1 CHECK: lib/boot-life.js bootLife (job 5) + lib/dlgs-off pw (the drop-in wrapper pattern) reused; no claim on the 32 tests.
Cause (measured in j52): bare start() = nlBegin → sync only when nlFigsReady(), else up to 2.5 s async; it also seeds Math.random from the stored next-life record (a re-roll loop without nlNew re-makes the SAME life) and opens the NLP card. A test that reads S right after it races.
Fix: lib/boot-life.js `pw(base)` (drop-in like dlgs-off pw: every context/page gets LIFE_START init script) + `installLife` + in-page `__lifeStart()` (start() under window.__nlInner). 27 tests: chromium from `require('./lib/boot-life').pw(<their old source>)`, every code `start()` → `__lifeStart()`. 5 tests marked in header: by-design (newgame-ui, newlife-leak, tut-replay, cdn-timing — the new-life flow / its timing IS the subject) and waits (collect-ms waits NLP && S.name). boot-life-scan: no flag = EVERY test, BYDESIGN class + markers; `__lifeStart(` = NLINNER.
| gate | before (LIVE tests) | after 63e21868 |
|---|---|---|
| boot-life-scan (all tests, counting/playing) | BARE 32 → FAIL | BARE 0 · BYDESIGN 4 · WAITS +1 → PASS |
| boot-life-scan --census | PASS | PASS (unchanged) |
Per test, LIVE 3edaeb16 build, Fold 755 (before = run with 4 in parallel; one chrome OOM-killed in it):
| test | before | after |
|---|---|---|
| bd-legacy-save | crash (rc1, OOM run) | PASS |
| fxkit | timeout 900 s | PASS |
| wx-khac2 | FAIL 1 | ALL OK |
| or20-j68q | 12/18 | 14/18 (still RED) |
| balance-night · collect-ms · fig-headtop · cdn-timing · newgame-ui · lazy-offline · night-steal-bot · night-tray-scan · pace-all 32 · perf-fx · trong-check · voice-pool-sim · voice-trait · weather-perf · flight-mem (40 buổi cut by time) · fig-fill · r10e-save-size | rc 0 | rc 0 |
| cdn-play | not run (OOM) | rc 0 |
| balance-core · act-dedupe-bot · road-triggers 4/31 · roadhp-scan 611 · shown-odds-spend 5/6 · voice-trait-b · voice-trait-c · perf (budget OVER) | RED | RED (same) |
| newlife-leak · tut-replay (by-design, unchanged) | RED | RED |
RED ONCE BOOTED PROPERLY (= red on LIVE either way; not fixed here, game code untouched) — for Foreman B:
 1. balance-core: every origin's start Sắc/Tài/Tâm cơ/Đức ≠ «LIVE start (base + origin o)» (e.g. tt 50/66/23/45) — stale test table or start values drifted.
 2. or20-j68q: lãnh cung / servant / Hoàng hậu j68 families fire ~0 cards in 6 months; law 6a «chứng cứ clears her name» FAIL.
 3. road-triggers: OR16 no hồi opens on a real reason (0), r2 fix 2 «no chapter / next hồi / cast».
 4. roadhp-scan: 611 UNTAGGED «Nhờ» options (bd_san… composed roads newer than RDHP).
 5. act-dedupe-bot: hap {} (no hạp event in 2 lives × 4 weeks) → FAIL 1.
 6. shown-odds-spend: 5/6 shown==rolled. 7. voice-trait-b: ma ma staff line not from her tone pool. 8. voice-trait-c: «real offer has no tone lead: NO QUEST».
 9. perf: budget OVER (firstLoadMB 463 > 62, title 222 s here — container, not device). 10. newlife-leak FAIL 10 (kDlgFront / SELX_QEND / KIT_AV / AG keep old-life people; J7I, __smgSt … bigger) — by-design test, real leak class.
 WATCH: r10e-save-size used-up consumables 0 → 47 per year after a proper boot (was 0 → 7; gate 50) — near the floor.
Status: pushed 63e21868 → B-QC-3 qc → RV READY B-RV-10 (non-kit, no keeper).
### JOB 6 add-on (Foreman B c6, B-RV-10 1/10) → review/boot-life-family-2 4bb31d2d (test only; supersedes 63e21868 + f4335e27)
95-next-dead / 94-q-softlock judged a visible reward tray («Mâm thưởng … · Chạm để mở», .kmov/#kmrew) as «nothing on screen». lib/roulette takeTrays (taps it open + «Nhận», real taps, until none) runs before «Sang buổi» is judged; next-dead NEXT_TRAY=1 forces the tray. Runs on LIVE 3edaeb16: next-dead PASS fold ×2 ipad ×2 · NEXT_TRAY=1 PASS fold+ipad · NEXT_TRAY=1 NEXT_NOTRAYFIX=1 (old gate) FAIL 3 · q-softlock PASS ×2. next-dead / q-softlock keep the REAL start() (their subject is the day-queue flow).
kit-hint-all census Fold ×5 on LIVE: LIVE test 27 options FAIL 5/5 · fixed test ALL PASS 5/5.
JOB 8 (life-start heal) RETRACTED: the «not healed on __nlInner» case was the girlChest «Rương đồ khuê các» tray a __nlInner life shows at turn ≤ 1 (jdayq rightly holds while a tray is up); with takeTrays the __nlInner path heals (fold 3/4 + 1 load flake, ipad 2/2). No game change.
### JOB 7 → review/kit-newlife-leak 8f1fda66 (on 4bb31d2d): 71ba4f43 (7b, test only) + 8f1fda66 (7a)
PRIORITY #1 CHECK: j1 lifeStore + j93 kmReset = the existing one reset path (reused); shown-odds tests' own roll capture reused.
7b shown-odds-spend 5/6: the GAME is right (phonghoa shown 19 = aRoll 19). Test capture looked through ONE aRoll frame; aRoll is wrapped (wrapper + core both «aRoll») → the act's own roll was missed (noroll) or a later detail roll (roll(35) = how many things burn) was taken. Family fix in shown-odds-spend + shown-odds:
| test | before | after |
|---|---|---|
| shown-odds-spend | 5/6 compared (67 noroll) FAIL | 43/43 PASS (30 noroll = acts with no success roll / not ok) |
| shown-odds | 0/15 compared FAIL | 79/79 PASS |
7a newlife-leak: the test itself was broken — the old life played 2 weeks, not 2 years (accept() left before the async Luân hồi card; a servant life; the loop dropped the jnf night card so endTurn held). Fixed → 100 weeks. Then every leak it found registered with lifeStore (one line after each declaration): kDlgFront, SELX_QEND, EMOX + __emoHalf/__nsnap, AG (nc/sc/na/mwc/askc/q/last/syQ: keys = ids of that life, ids restart each life → a new rival could read an old one's cache), AGD.oc/bo, KFP_MAP, KIT_PICK, KIT_AV.P, KAK (base kept monotone), KA_AIM, VO.last/lastCard, CHS/CHLAST/CHX/CHLASTC/CHSKIP, CHWS, CHM, KFS_REG, KGL.m, WHY_NIGHT, NP_REF (a stale 1 skipped the first refill of the new life), kmmLast, SN rows/rew/last, KSFX log/drop/last/card, NSV.log, NT.shown/log. Allow-listed with reasons: static (J7I, KSZ_NAT, KG82_MGBG Proxy), measure counters (__smgSt, kneLastDay, __kbkWeek, __rcvN, __stf2N, __pbN, __tcN, NFSTAT, kszRepT, KPM_LOG), size-only of THIS-life caches (CHM, EMOX, CHLAST, WHY_NIGHT, WHYL; their leaks are judged by the person-ref walk).
| newlife-leak (fixed test, old life 100 weeks) | LIVE 3edaeb16 | 8f1fda66 |
|---|---|---|
| person refs of the old life in the new life (start) | 17 (CHLAST, CHLASTC, CHWS, EMOX, KFP_MAP, KIT_AV) | 0 |
| old-life names in the new life's state (start/rebirth/load) | 60 / 60 / 60 | 0 / 0 / 0 |
| stores bigger than a fresh life (start) | 19 | 0 |
| total | FAIL 9 | FAIL 0 (×2) |
life-store-scan (census, all written module-level stores 803): LIFE 25 → 52 · ALLOW 22 → 24 · OPEN 756 → 727 (OPEN = mostly static tables; the gate is newlife-leak).
Regression on 8f1fda66: one-core-guard PASS · kit-pick ALL PASS Fold+iPad · kit-plaque-face · kit-hint-kem 382/382 · kit-tier-rows · kit-plaque-confirm · next-dead · q-softlock · balance-night · pace-all 32 · voice-pool-sim · collect-ms · kit-std-scan Fold FAIL 1 = X08 «Chương 1» (same on LIVE).
Status: keeper 15 OK asked (kit files jk2b / j79 / j3 / jopic: one lifeStore line each) → B-QC-3 → RV READY B-RV-10.

## HANDOVER seat 2 → seat 3 (01/12 ~23:45Z; ctx ~42 % of 1M, start ~5 % → roll at 45 %; Foreman B c7 opens the successor)
State of my branches:
 - A review/kit-plaque-kem-u3 89cd5c7f: keeper 14 OK, gates PASS; B-QC-3 qc pending → on PASS: «★ KIT READY FOR FOREMAN D — K-RANGE-NOTE-KEM + K-TON-LATER + K-PLAQUE-KEM» at END of FOREMAN_D_STATUS + RV READY B-RV-10 session_01N1tNP6x9TtBYkp3XidvtBq.
 - B+C review/boot-life-family-2 4bb31d2d: B-QC-3 census part PASS; family part FAIL 2 on LIVE 4cece446 → being fixed in worktree /home/user/wt/bl (branch boot-life-family, NOT yet pushed): merge LIVE 4cece446 (clean) + card-acts.test / card-deck.test moved onto __lifeStart (LIVE test 463/463 + ALL OK, fixed 470/470 + ALL OK; boot-life-scan no-flag PASS) + next-dead B waits ON the buổi turn (loop ≤15 s: tap Sang when enabled, takeTrays, close result cards) instead of a fixed 2.5 s. Running: next-dead ×10 (fold/ipad), NEXT_TRAY ×2, old gate, q-softlock ×2 → /home/user/wt/bl-run/nd10.txt. NEXT: if 10/10 → commit + push as review/boot-life-family-3 → B-QC-3 qc → RV READY B-RV-10.
 - JOB 7 review/kit-newlife-leak 8f1fda66 (on 4bb31d2d): keeper 15 OK (23:16Z). NEXT: restack on boot-life-family-3 (cherry-pick 71ba4f43 + 8f1fda66; built index/sw conflicts → theirs + assemble + build_site) as review/kit-newlife-leak-2, rerun newlife-leak (≈12 min, FAIL 0) + shown-odds pair → tell keeper 15 (same patch) + B-QC-3 → RV READY B-RV-10.
 - JOB 8 retracted (girlChest tray; Foreman c7 told 22:50Z, no reply yet).
Servers: python http.server 8731 (/home/user/wt/bl = LIVE + tests) and 8761 (/home/user/wt/nl = job 7 build). Scratch: /home/user/wt/bl-run.
### HANDOVER UPDATE (01/12 ~00:10Z 02/12; ctx ~43 % → ROLL)
 - B+C DONE: review/boot-life-family-3 9ee81871 pushed (= 4bb31d2d + merge LIVE 4cece446 + card-acts/card-deck on __lifeStart + next-dead waits on the buổi turn). On this tree: next-dead ×10 PASS (fold 5 ipad 5), NEXT_TRAY=1 PASS fold+ipad, old gate FAIL 3, q-softlock PASS ×2, boot-life-scan PASS, card-acts 470/470, card-deck ALL OK. B-QC-3 re-QC asked → on PASS: RV READY B-RV-10 session_01N1tNP6x9TtBYkp3XidvtBq for boot-life-family-3 (⊃ f4335e27 census; census evidence: LIVE test 27 options FAIL 5/5 vs fixed ALL PASS 5/5 Fold).
 - OPEN for seat 3, in order: (1) A plaque-kem-u3 89cd5c7f — wait B-QC-3 → KIT READY line in FOREMAN_D_STATUS + RV READY B-RV-10. (2) JOB 7 restack: new worktree from origin/review/boot-life-family-3, cherry-pick 71ba4f43 then 8f1fda66 (index.html/sw.js conflicts → theirs + python3 dev/build/assemble.py && bash dev/site/build_site.sh), push review/kit-newlife-leak-2, rerun newlife-leak <root url> (≈12 min, expect FAIL 0) + shown-odds.test / shown-odds-spend.test index.html + kit-pick / kit-hint-kem / kit-std-scan REPORT_ONLY (X08 «Chương 1» is LIVE) → keeper 15 session_01N1tNP2NeUcq22Y56Y3gpK1 (same patch, OK'd on 8f1fda66) + B-QC-3 → RV READY B-RV-10. (3) JOB 8 retracted — confirm with Foreman c7.
 - Worktrees: /home/user/wt/bl (boot-life-family-3), /home/user/wt/nl (kit-newlife-leak 8f1fda66 build), /home/user/wt/pk3 (plaque-kem-u3), /home/user/wt/ho2 (handover). Servers may die: restart `python3 -m http.server <port> --bind 127.0.0.1` from the worktree root.

## B-KIT-PK-3 = session_01N1tNP6PVw1pKpFAWDY7sRP; depth 8; START_CTX ~6 %
PRIORITY #1 CHECK: HANDOVER seat 2 (above) + FOREMAN_B_STATUS since 22:27Z read; LIVE main 918e1419 (lb1-30); origin review/boot-life-family-3 9ee81871, review/kit-plaque-kem-u3 89cd5c7f, review/kit-newlife-leak 8f1fda66 exist; no other seat holds these units.
JOB 1 boot-life-family: merged LIVE 918e1419 (clean; LIVE delta and branch share no file) → boot-life-scan no-flag FAIL 1 = kit-hint-winloss.js (new on LIVE lb1-30) boots BARE (start()) → same fix as card-acts/card-deck (lib/boot-life pw + __lifeStart ×2) → no-flag PASS, --census PASS. kit-hint-winloss LIVE test ALL PASS 823/823, fixed ALL PASS 784/784 (Fold+iPad). Pushed review/boot-life-family-4 f3d691d5 (test only; game code = LIVE 918e1419). next-dead ×5 + NEXT_TRAY on this tree running.
JOB 1 next-dead on f3d691d5: ×5 FIX-6 PASS (ipad buổi 1→2 each) + NEXT_TRAY=1 PASS. Sent to B-QC-3 (re-QC supersedes 9ee81871).
JOB 2 plaque-kem: 89cd5c7f merged with LIVE 918e1419 → review/kit-plaque-kem-u4 89d52be2 (built-only conflict index.html/sw.js → rebuilt; source delta vs LIVE byte-identical to 89cd5c7f's own commit, 12 files). kit-plaque-kem ALL PASS Fold + iPad (0 fail); kit-plaque-face ALL PASS Fold+iPad; kit-hint-winloss 606/606. Sent to B-QC-3 (core gates, gates dir kept).
JOB 7 newlife-leak-2: 71ba4f43 + 8f1fda66 cherry-picked onto f3d691d5 (built-only conflict) → review/kit-newlife-leak-2 7751a039 (source delta identical). shown-odds 78/78, shown-odds-spend 44/44, kit-hint-kem Fold 435/435 + iPad 388/388, kit-pick ALL PASS Fold+iPad, kit-std-scan PASS (X08 now clean on LIVE). newlife-leak: FAIL 3 = CV_REC (jcardv, NEW on LIVE) → registered. Repeated runs show the test is a RANDOM SAMPLE (each run plays a different 100-week life): more leaks surface run by run. Not the restack: 8f1fda66 itself ×3 = FAIL 4 (CHLASTC, RK) / 0 / 0; restack ×3 = FAIL 7 / 0 / 0. Seat 2's «FAIL 0 ×2» was 2 lucky lives.
Family tally over 11 runs (store: hits): KFS_REG 13 · KOT_MEMO 8 · CV_REC 6 · __kotLog 4 · DLGS 4 · __kitNoGain 3 · __kitKem 3 · RK 3 · RCP 3 · KLO 3 · KPORK 2 · KFX_L 2 · kfsT2 1 · __khLog 1 · KAS_ORD 1 · CHLASTC 1.
Fix r2: lifeStore for RCP (jrcp), DLGS.log/n (jdlgs), KOT_MEMO + __kotLog/__kitNoGain/__kitKem/__khLog (jopic; the 4 logs also grew without bound), KLO/KLR (j19), KFX_L drops layers whose picture left the page (jk2b); KFS_REG (jfigseal, already reset) was REFILLED after kmReset by the old life's last card → kfsGc every 64 seals drops seals older than the newest 200 whose picture is off the page. ALLOW in the test (with reasons): RK lives board (account-level), KPORK picture URL load state, kfsT2 timer id, KAS_ORD + CHLASTC THIS-life memos (size-only; names judged by the walk). life-store-scan LIFE 52 → 60 · ALLOW 24 → 27 · OPEN 740 → 729. Running ×6.
JOBS 1 + 2 DONE by others' gates: boot-life-family-4 f3d691d5 B-QC-3 PASS → B-RV-11 REVIEW 4 PASS (LAND READY review/boot-life-family-rv11 e193c460); kit-plaque-kem-u4 89d52be2 B-QC-3 PASS (button-crawl PASS this time) → B-RV-11 REVIEW 3 PASS (LAND READY review/kit-plaque-kem-rv11 51ddfa89).
JOB 7 (newlife-leak family r2 + shown-odds family r2) → review/kit-newlife-leak-2 10e82f83 (= family-4 + 71ba4f43 + 8f1fda66 + r2 fixes, merged with LIVE ba9c62c8; built-only conflicts → rebuilt).
 r2 newlife-leak (container restart mid-run lost nothing on disk): after the fixes listed above + DQ (jdayq: held turn, fight token, parked / own cards, preQ), KFX_L layers whose picture left (jk2b kfxGone, sweep relays), KFS_REG sweep (jfigseal kfsGc 2 s after a seal; a figure only in the CLOSED card #modal[hidden] is not live; a dropped seal falls through to the token path; reschedules for seals made while a pass waited); test ALLOW + reasons: RK, KPORK, SCRV_OK, KES_HAVE (URL/asset state), kfsT2 (timer id), KAS_ORD, CHLASTC, KFX_L (THIS-life, size-only), bounded perf memos/logs KOT_MEMO KLO KLR __kotLog __kitNoGain __kitKem __khLog; test snapshots after the 2 s seal sweep.
 | newlife-leak runs | FAIL 0 | FAIL >0 |
 |---|---|---|
 | 8f1fda66 (seat 2) | 2/3 | 1/3 (CHLASTC, RK) |
 | 7751a039 restack r1 | 2/3 | 1/3 (+ CV_REC every run before its fix) |
 | r2b | 6/8 | 2/8 (KFS_REG, DQ) |
 | r2d 9caa8b00 + final 10e82f83 | 10/10 | 0 |
 life-store-scan LIFE 52 → 62 · ALLOW 24 → 29 · OPEN 740 → 725.
 r2 shown-odds family (job 7b, REAL game bug found by re-running): «Cài đồ vào rương nàng» chest card showed +4..8 over the plantpick roll in lives with the Ngôn virtue — the j85 virtue talk wrapper added its odds to EVERY talk option, also to an option that opens its own pick / servant screen (that screen reads and rolls its own odds). Fix j85: no virtue odds on an `open` option (card == roll). Same on 8f1fda66 (3/6 runs FAIL 3) and 7751a039 (3/6): seat 2's 79/79 was a life without the virtue. New scan dev/test/talk-virtue-open-scan.js (virtue forced +6 vs 0 over 23 talk targets): LIVE FAIL 10 → PASS. shown-odds 75/78 (3/7 runs) → 78/78 ×7; shown-odds-spend 44/44.
 Regression on 10e82f83 (or 9caa8b00/f6b305fa where marked): kit-q-raw ALL PASS · kit-pick ALL PASS Fold+iPad · kit-hint-kem Fold 461/461 + iPad 288/288 · kit-std-scan PASS · kit-hint-winloss 927/927 · next-dead ×2 FIX-6 PASS · boot-life-scan both PASS · fig-seal / seal-say / avatar-fxstack Fold = LIVE (same figs/seals/layers, rc 0).
 Status: keeper OK asked (B-KIT-ROWS-17; kit files touched since keeper 15's OK on 8f1fda66: jk2b kfxGone, jopic KOT_MEMO + logs reset, j19 KLO/KLR reset, jfigseal kfsGc + kfsPerson fall-through) → B-QC-3 → RV READY B-RV-11.
JOB 7 update: ★ KEEPER OK B-KIT-ROWS-18 on 10e82f83 (nit: a seal in an OPEN old-life card stays until it closes — fine). Restacked on LIVE b11f392e (game delta jlooks only) → 62ada712, + test-only ALLOW FP_PF (picture prefetch by URL) → review/kit-newlife-leak-2 4f80512b. On 62ada712: newlife-leak 10 runs = 8 FAIL 0 · 1 FP_PF (now allowed) · 1 FAIL 3 with text not kept (my gap); shown-odds 78/78; talk-virtue-open-scan PASS; boot-life-scan PASS. B-QC-3 asked (full output per run kept). Then RV READY B-RV-11.
JOB 7 RV READY: B-QC-3 QUICKCHECK PASS (b05983ba) + extras PASS except newlife-leak run 4/4 = KA_SID (monotone snapshot id counter) + __kitLastEvArt (already reset; refilled by the next event card) → ALLOW with reasons (test-only). + dev/test/chest-virtue-shot.js (OD rule 6 probe; LIVE card 6 over its pick screen ×4, 2 cross a band; fixed equal ×4; hand-view shots CDN img/_review/newlife-leak-2/; turned-card shot not obtained: event overlays in the seeded life). «RV READY review/kit-newlife-leak-2 f31bf72d» sent to B-RV-11. newlife-leak on f31bf72d ×2 FAIL 0.

## K-END-FIT (B-KIT-PK-3 author; E2 KIT REQUEST 02/12 01:40Z; keeper 18 WIP c58ef842 was the start) → review/kit-end-fit e7b4ee78 (LIVE 48a27e70)
PRIORITY #1 CHECK: request line FOREMAN_B_STATUS 01:40Z read in full; CLAIMS row 02/12 ~04:00Z (this seat); keeper 18 WIP on review/kit-end-fit (jksize only); B-FRAME-1 kit-frame-ratio b3c9767a touches other jksize hunks (told); 56.32b text-first / 56.6 ladder / 56.21 .k3foot reused, nothing new invented.
ROOT CAUSES: (a) .kszbs min-height rule hit .k3foot → «Chuyển kiếp» 112 px (LIVE 44) [keeper WIP]; (b) kszOver3 blind under .kszbs [keeper WIP]; (c) a .k3foot button-only frame was not a text frame for kszTextFirst3 / the Fold text step [keeper WIP]; (d) NEW: jend (ending screen) wraps kszLivePick3_0 and FORCES XL for any ending with a person → the Fold text step never ran (lãnh cung / Nhị thánh end cards scrolled 100-180 px); (e) NEW: the stacked frame can be taller than the screen (button 1013/1000) while nothing inside scrolls.
FIX: kszTextStep3(dlg,P) = the Fold text step as ONE kit function (reads .k3right overflow before .kszbs; takes NL>NM>NS only when text unscrolled, #mb not scrolling, option floor / .k3foot, AND the buttons inside the screen); called by kszLivePick3_0 and by jend's forced XL (one line in jend.js). kszOver3 counts a .k3foot frame's button below the screen as overflow → the 56.6 picture ladder steps the scene picture in every pass. KIT.md 56.32c.
| n22-endcard-fit (E2 test, 48 cards/device) | LIVE+E2 (test tree eb) | branch+E2 (eft) |
|---|---|---|
| Fold FAIL | 29 | 0 |
| iPad FAIL | 19 | 0 / 1 (intermittent: iPad ge-roi or ge-quyen «dd» kpmain 440/420, picture at strip 84 — late row after the passes? OPEN) |
| «Chuyển kiếp» height | 112 on kszbs cards | 44 everywhere |
end-fit-scan (NEW dev/test/end-fit-scan.js = kit-conform dialog cases, figure frames only, info column / #mb scroll): Fold 18 frames 0 scroll (LIVE 0) · iPad 16-18 frames 0-2 scroll — the 2 = SRV:ksp / SRV:night2 choice 114/108, intermittent, ALSO on LIVE (first LIVE run) → not this change; family outside the end card is clean.
Regression LIVE = branch: timed-choice-fit OK 6 · kit-std-scan PASS · fullbody-frames-scan FAIL 33 both (pre-existing).
LOOK (OD rule 6, CDN img/_review/kit-end-fit/, before/after lãnh cung + ge-quyen max, Fold + iPad): after fits, button in view. DESIGN POINT FOR KEEPER: on Fold the stacked NL end card shows her figure SMALL (112 px column, figure ~40 px wide) — law 10 wins over jend's «figure never small»; keeper / E2 decide if NL's portrait should be bigger.
Test trees (not pushed): /home/user/wt/eb = E2 endcard-3 + LIVE 48a27e70; /home/user/wt/eft = eb + kit-end-fit (copy dev/build/jksize.js + jend.js from /home/user/wt/ef, then assemble + build_site); helper copies dev/test/_ecshot.js / _ecshot2.js (ONLY=case list, button bottom + layout print) in eft.
NEXT: (1) keeper 18 plan answer + KEEPER OK on e7b4ee78; (2) the iPad intermittent 20 px «dd» case (run DEV=iPad n22-endcard-fit ×3; if it recurs, probe the late row / 350 ms re-run in kitFrameApplyLive3); (3) qc B-QC-4 session_01N1tNP5FVxDK1tzyDAmnpfm → RV-11; (4) «FOR FOREMAN E2: K-END-FIT KIT READY <sha>» in FOREMAN_B_STATUS.
 K-END-FIT iPad intermittent: 2 more full iPad runs on e7b4ee78 = 48/48 PASS each (so 1 FAIL in 4 iPad runs, 20 px «dd» case).

## HANDOVER seat 3 → seat 4 (02/12 ~05:20Z; ctx ~40 % of 1M, start ~6 % → roll at 46 %; Foreman B ROOT 5 session_01N1tNP6sPj2Jv9G79ieQpWh opens the successor)
DONE: boot-life-family (RV-11 PASS, LAND READY boot-life-family-rv11 e193c460) · plaque-kem (RV-11 PASS, plaque-kem-rv11 51ddfa89; KIT READY FOR D written in B/D/MAIN status) · newlife-leak-2 f31bf72d (RV-11 REVIEW 8 PASS → LAND READY review/kit-newlife-leak-rv11 6bb9ff08; LB-1 has it).
OPEN = K-END-FIT only: review/kit-end-fit 2d585066 (= e7b4ee78 + merge LIVE fd1d6205, built-only conflict, rebuilt; NOT re-measured on fd1d6205).
 Keeper 18 (session_01N1tNP3eSGnsWNeZzeHmCQw): code direction KEEPER OK on e7b4ee78; NOT KIT READY until:
 (A) FIGURE SIZE (OD:L177 one kit figure scale, never shrink to fit): the stacked NL end card on Fold shows her full-body figure ~40 px wide in the 112 px NL column. Required: in the stacked end card the figure fills its NL3 slot (KIT_SIZE.fig.NL3 h 246, cw 112) via kszFigFill3 / kszFeetFit for NL; or, if the card only fits with a smaller figure, the step lands on NM3 (h 171) with the figure at that class height — never smaller than its class. Report figure px (w×h) per case Fold before/after + 1 Fold shot pair → keeper finalizes KIT.md (my 56.32c draft stays) → KEEPER OK.
   Measure helper: /home/user/wt/eft/dev/test/_ecshot2.js (prints «BB case variant buttonBottom/innerHeight dlg <bottom> lay <K> fig <w>x<h>»; ONLY=lanh-cung,nhi-thanh,ge-quyen; DEV=Fold|iPad). Today: stacked cases lay NL fig 112x121..140 (that is the .kszfig box; the drawn body inside is ~40 px wide — measure the img too).
   Also keeper's condition from the PLAN OK: report how many end-card cases end with the picture «out» per device (picture steps out LAST, after the stacked NS try; it comes back on the next lay).
 (B) iPad intermittent 20 px case (ge-roi / ge-quyen «dd», kpmain 440/420, picture at strip 84): seen 1 in 4 full iPad runs on e7b4ee78 (2 later full runs 48/48). Foreman B: close it or prove a harness flake with A/B vs LIVE ×5 BEFORE qc; keeper: note as open with a repro seed. LIVE+E2 baseline tree = /home/user/wt/eb (E2 endcard-3 + LIVE 48a27e70 — re-merge fd1d6205 first).
 Then: qc B-QC-4 session_01N1tNP5FVxDK1tzyDAmnpfm → RV READY B-RV-11 session_01N1tNP5p9Evyvqrm1WWy26Q (OD rule 6: shots CDN img/_review/kit-end-fit/ exist for e7b4ee78; re-shoot after (A)) → line «FOR FOREMAN E2: K-END-FIT KIT READY <sha>» in FOREMAN_B_STATUS.
 Test trees: /home/user/wt/ef = review/kit-end-fit (served http 8817); /home/user/wt/eft = eb + kit-end-fit build (copy dev/build/jksize.js + jend.js from ef, then assemble + build_site); /home/user/wt/live = origin/main (http 8816). Servers die on container restart: restart `python3 -m http.server <port> --bind 127.0.0.1` from the tree root. These dirs exist only in my container: the successor recreates them (worktree eb from origin/review/e2-n22-endcard-3 + merge origin/main; eft = eb + merge review/kit-end-fit).
 B-FRAME-1 (session_01N1tNP2jzNVEfipFVz2v8bN): no shared hunk (kitFigColW / kszFigFit / kszFeetFit vs my kszOver3 / kszTextFirst3 / kszTextStep3 / .kszbs rule); second to land restacks; frame-ratio-scan on the union. NOTE: (A) may touch kszFigFill3/kszFeetFit = B-FRAME-1's area → coordinate first.
 UPDATE 05:15Z: keeper is now B-KIT-ROWS-19 session_01N1tNP4R6Nz84zdXTcupSTS (18 rolled; its r20 handover item (c) holds the K-END-FIT condition). Send the figure px table + Fold shot pair + «out» count to keeper 19.

## B-KIT-PK-4 = session_01N1tNP2Msr44o95BAdjgDCL; depth 1, START_CTX ~5% (roll at 45%)
PRIORITY #1 CHECK: HANDOVER seat 3 → seat 4 (above) read in full; FOREMAN_B_STATUS 05:15-05:25Z; CLAIMS L1319/L1325/L1327 (this seat holds K-END-FIT + KIT-MG-BACK); LIVE main fd1d6205; review/kit-end-fit 2d585066, review/kit-frame-ratio-2 957cccea, review/e2-n22-endcard-3 exist; review/kit-mg-back not yet.
KIT CHECK: reuses kszLivePick3_0 / kszTextStep3 / kszFigFill3 / kszFeetFit / KIT_SIZE.fig.NL3/NM3 (dev/kit/KIT_CHECKLIST.md).
### K-END-FIT (A) figure size — ROOT + where it is fixed (02/12 ~06:45Z)
Re-measure on LIVE fd1d6205 (+E2 endcard-3): n22-endcard-fit on 2d585066 Fold 48/48 + iPad 48/48. Figure probe (dev/test/_ecprobe.js = n22 test + px print, not committed): EVERY end card, Fold AND iPad, XL too, had `__kszShrink` 0.30 (the floor): XL3 body 118 px, NL3 61 px — same on LIVE+E2 (not this branch).
ROOT: jktop K-TOPBAR caps every `#modal>.dlg` at `max-height:100%!important`; kszFeetFit read it with `parseFloat("100%")` = 100 px cap → floor. Family (end-fit-scan, figure frames of every kit-conform dialog case): LIVE Fold 3/17 frames shrunk (SRV night1 / giftpick / plantpick XL, cap 100%), iPad 3/17 same; frames with cap `none` were at class.
B-FRAME-1's review/kit-frame-ratio-2 37e62471 already reads a % cap against its box (+ narrow frames never shrink) = the same line. My duplicate (kszCapPx, pushed as fd27cd46 on review/kit-end-fit, SUPERSEDED) was dropped.
→ review/kit-end-fit-2 5408d1b6 = frame-ratio-2 37e62471 + merge review/kit-end-fit 2d585066 (carries LIVE fd1d6205; built-only conflict, rebuilt) + end-fit-scan counts «figure below its class (shrunk)» (exit 1) + KIT 56.32c (5).
| Fold end card figure (48 cards) | LIVE+E2 / 2d585066 | kit-end-fit-2 (+E2) |
|---|---|---|
| XL cards body px (class XL3 393) | 118 (×0.30) all | 579-621 (×1.47-1.58, 56.17 fill) |
| stacked NL cards (lanh-cung max/dd, nhi-thanh max) body | 61 (×0.30) | 205-212 = narrow NL3 class 205 (×1.00) |
| n22-endcard-fit Fold | 48/48 | 48/48 |
| iPad XL cards body | 118 (×0.30) | 393+ (class; probe on my interim build 42/42 ×1.00) |
LOOK: Fold death max + nhi-thanh max, class-only vs fill side by side: fill = figure fills the column (56.17, no short figure floating), class-only left empty space under her → fill kept (B-FRAME-1's rule).
### K-END-FIT result (02/12 ~08:40Z, others' gates)
★ KEEPER OK B-KIT-ROWS-19 on review/kit-end-fit-2 5408d1b6 (condition (c) met) · B-QC-2 QC PASS (on LIVE 0f13127a, 18 hooks, perf ≈ LIVE, end-fit-scan 0/0) → RV READY B-RV-12 (Foreman B c2). Gates on 5408d1b6 (mine): n22-endcard-fit Fold 48/48 + iPad 48/48; iPad A/B ×5 flaky prefix LIVE+E2 FAIL 5/5 (2-4 cards each, different cards = random life text) vs branch PASS 5/5; end-fit-scan LIVE shrunk 7 → 0 (scroll 0 both); kit-std-scan PASS = LIVE; timed-choice-fit = LIVE (FAIL 2 on 390x844 both); fullbody-frames-scan FAIL 33 → 29 (rest pre-existing). Picture out: Fold 25/42, iPad 6/42. Shots CDN img/_review/kit-end-fit/pk4-death-max-before-after.webp + pk4-lanh-cung-max-before-after.webp. Lands AFTER frame-ratio-2. After RV PASS: «FOR FOREMAN E2: K-END-FIT KIT READY <sha>» in FOREMAN_B_STATUS.
### JOB 2 KIT-MG-BACK → handed to B-KIT-D-5 (Foreman B c2 08:00Z ruling)
Roots found (LIVE fd1d6205, test harness): mg-back check 1 = the first-run download screen #kload (z9600, fresh localStorage) and then the day title card #kdaytc (z12000) over the game ✕ on the first callers; check 6 = S.__mkAt (jmoodknow re-stamp after jfeel clears it, mkNow unchanged); mghelp-back Fold FAIL 1 = S.hall (jnhv memo per kpmStamp, made on read); jtd «refs 1/0» = a visitor leaving (all S→rival refs at boot sit in S.visit). My test-only fix review/kit-mg-back-pk4 e102b558 (lib/s-ambient.js one ambient list + liftCovers + static scan LIVE FAIL 4 → PASS; mg-back REFS skip ambient; check-1 text names the screen; mg-back Fold 12/12 + iPad 12/12 on LIVE build). D-5 folded it as ONE list into review/kit-mg-back 1e730c39 (with its own 32.10b game fix).
### JOB 3 K-PDLG-PIC (B-RV-11 FYI «Lời dặn iPad big picture while text scrolls», law 10) → review/kit-pdlg-pic f67d6dba (LIVE 0f13127a)
PRIORITY #1 CHECK: only the RV-11 FYI; review/*tut* none; only jtut builds .kpdlg.
KIT CHECK: reuses kitPersonDlg / kitPersonDlgFit (§32.2b), .kdpban slot, 56.32b text-first ladder.
Fix: jpdlg kitPersonDlgPic at the end of kitPersonDlgFit, every .kpdlg: text .kpdt scrolls with the picture → .kpdpicmin (--kpdpmin 84 px, the floor of its own clamp) → still → .kpdnopic (out); re-measured each fit. KIT §32.2d. New scan dev/test/ui-tour-states/pdlg-pic-scan.js.
| pdlg-pic-scan (tour «tut», every coach card) | LIVE 0f13127a | f67d6dba |
|---|---|---|
| Fold picture over cut text | 3/14 | 0/14 |
| iPad | 4/8 | 0/8 |
Regression: kit-std-scan PASS · tutorial.js «tour did not start» Fold = LIVE 0f13127a (harness, webdriver) · one card longer than the dialog keeps scrolling with the picture out. LOOK CDN img/_review/kit-pdlg-pic/pk4-muctieu-fold-ipad-before-after.webp. Keeper 20 OK asked.
### JOB 4 K-MG-GUIDE (mg-craft LIVE FAIL 15/50 «hint visible in play» on kim/vẽ/hoa) → review/kit-mg-guide 4bde4524 (LIVE 0f13127a)
PRIORITY #1 CHECK: canon = OD 21/11 ~00:50Z «guiding words stay» (overwrites OD 20/11 «no text in play») + MG-TAP-A (owner OD 30/11 ~02:15Z, j82 KG82_STEP / kgStepLine): «the step line IS the kit's ONE guiding line kg82Guide (KIT §13.7.2), never a second part». No branch / claim on it.
ROOT: (a) TESTS stale — mg-craft whitelisted only Công's guide lines, so every board that got its kit step line later (kim, vẽ) failed; mg-visual B flagged banh's kit line + the data-kgkeep «Quạt lửa» button (OD 21/11 keeps it). (b) GAME — the hoa board painted its step line with a private kg82Lbl (mid-board), not the kit kg82Guide.
FIX: dev/test/lib/kit-guide.js = ONE rule: a word painted while kg82Guide is on the call stack is the kit line (allowed); any other word fails; + static family scan (LIVE FAIL 5 → PASS 5: mg-craft, mg-noword-a/-b/-kit, mg-visual). mg-visual / mg-noword-b DOM: a [data-kgkeep="1"] button keeps its word. jcraft_hoa: the step line through kg82Guide (same place, kit tone go/bad/wait, size 13). Test-only except jcraft_hoa (one line, uses the kit part; no kit part changed).
| Fold (LIVE 0f13127a build) | LIVE tests | fixed tests | + hoa fix |
|---|---|---|---|
| mg-craft | FAIL 16/50 (kim 5, vẽ 6, hoa 4 + tut 1) | FAIL 4 (hoa only) | running |
| mg-visual | FAILS 2 (banh words, td_dung ring) | FAILS 1 (td_dung ring = separate, pre-existing) | — |
| mg-noword-kit / -a / -b | PASS / PASS / ALL OK | running | — |
NOT changed, for a ruling (Foreman / keeper): j91 boards paint other sentences with kg82Lbl — hát «Giữ ngón tay: lên giọng · buông: xuống giọng» (a how-to line = step-line candidate), «Mẫu nặng về … · độ khớp …» (result label), dauho «Gió lặng / Gió ngược …» (owner 21/11 kept), «Cân thế hoa». Separate pre-existing: mg-visual td_dung «kit ring/glow on the bowl» FAIL.

## HANDOVER seat 4 → seat 5 (02/12 ~09:55Z; ctx ≈ 40 % of 1M est., start ~5 % → roll at 45 %; FOREMAN B opens the successor)
DONE / with others:
 - JOB 1 K-END-FIT: review/kit-end-fit-2 5408d1b6 — KEEPER OK (keeper 19) + B-QC-2 QC PASS → at B-RV-12. When RV PASS: write «FOR FOREMAN E2: K-END-FIT KIT READY <sha>» at the END of FOREMAN_B_STATUS (E2 is another account). Lands AFTER frame-ratio-2 (stacked on it; frame-ratio LAND READY ff402f6d). review/kit-end-fit fd27cd46 = superseded.
 - JOB 2 KIT-MG-BACK: owner B-KIT-D-5 (folded my review/kit-mg-back-pk4 e102b558 into review/kit-mg-back 1e730c39). Nothing left here.
OPEN:
 - JOB 3 K-PDLG-PIC review/kit-pdlg-pic f67d6dba: keeper 20 (B-KIT-ROWS-20 session_01N1tNP2qsLfs9f9dudVFtp6) OK asked ~09:40Z → then QC (B-QC-2/3/4, whoever Foreman names) → RV READY B-RV-12. Gates: pdlg-pic-scan Fold 0/14 + iPad 0/8 (LIVE 3/14, 4/8); kit-std PASS; tutorial.js «tour did not start» = LIVE (harness). Shot CDN img/_review/kit-pdlg-pic/.
 - JOB 4 K-MG-GUIDE review/kit-mg-guide 4bde4524: finish the table (batch /home/user/wt/run/nw2.sh results: fixed tests on LIVE build, Fold all 5 + iPad mg-craft / mg-visual + LIVE iPad baselines), then run mg-craft Fold + iPad on the BRANCH build (serve /home/user/wt/mg4 → expect hoa 0) + LOOK at the hoa board line (Fold + iPad shot, CDN img/_review/kit-mg-guide/) → keeper 20 FYI (uses kit part, no kit change) → QC → RV-12. Ask Foreman for the j91 kg82Lbl ruling (list above).
Trees (this container only): /home/user/wt/live2 = LIVE 0f13127a (http 8823), /home/user/wt/pd = kit-pdlg-pic (8822), /home/user/wt/mg4 = kit-mg-guide (8824 after the hoa fix), /home/user/wt/ef2 = kit-end-fit-2 (8821), /home/user/wt/eb + efr = E2 n22 test trees (8818 / 8820). Probes in /home/user/wt/run (_ecprobe.js figure px; tutp / mgx / refs probes). The successor recreates trees from the branches (sparse, fetch --depth=30 under flock).

## SEAT 5 — B-KIT-PK-5 = session_01N1tNP6rTAxkcG8mPn4837h; depth 3; START_CTX ~3 % of 1M (roll at 43 %, ceiling 60 %)
PRIORITY #1 CHECK: reports/b-kit-pk.md «HANDOVER seat 4 → seat 5» | review/kit-pdlg-pic f67d6dba, review/kit-mg-guide 4bde4524, review/kit-end-fit-2 5408d1b6 | OD 21/11 ~00:50Z (OD:L1998 canon overwrite «guiding words stay», «dòng chữ hướng gió»), OD:L2064 (huong closeness words), OD:L2892 (30/11 Cắm hoa step line) | claims: this seat only — reuse, nothing rebuilt.
KIT CHECK: reuses kitPersonDlg / kitPersonDlgFit / kitPersonDlgPic (§32.2b/d), kg82Guide (§13.7.2), KG82_TAP / kgTapRow (kit rules screen). dev/kit/KIT_CHECKLIST.md.
- Keeper 20 KEEPER OK on K-PDLG-PIC f67d6dba confirmed (reports/b-kit-rows.md: «cond: tutorial.js + std-scan PASS; nit: 84/150 px clamp ends → one size table»). Nit done: one size table on .kpdlg (--kpdpmin 84 / --kpdpmax 150), KIT §32.2d line updated; no visual change.
- K-PDLG-PIC nit → review/kit-pdlg-pic 258b12e8: pdlg-pic-scan Fold 0/15, iPad 0/7 (exit 0). JOB 5 («Lời dặn» iPad big picture while text scrolls, framed-dialog family) = this same fix: every .kpdlg caller (kitCoach coach cards + tips, kesdlg) runs kitPersonDlgPic; the v3 frames already follow the 56.32b text-first ladder — no second family left open.

### K-MG-GUIDE → review/kit-mg-guide 3813c897 (4bde4524 + j91 hát line; LIVE 0f13127a) — RV READY after keeper FYI + QC
Ruling applied (Foreman B 02/12, law 16 + 11): only a HOW-TO line that is not owner-kept and duplicates the kit guide moves into the ONE kit guiding line kg82Guide; owner-kept lines stay exactly; live feedback stays.
| j91 line (board) | words | when shown | class | OD ref | change |
|---|---|---|---|---|---|
| L72 Hát (hold) count-in | «Giữ ngón tay: lên giọng · buông: xuống giọng» | count-in only (t < 0), gone in play | MOVED (how-to, = KG82_TAP.hat on the rules screen) | ruling (2); MG-TAP-A | private kg82Lbl → kg82Guide, same words, same moment (pill y +8 px to clear the count digit) |
| L72 Hát count-in | the count digit 3·2·1 | count-in | feedback (number) | — | none |
| L69 Hát | «♪» notes on the ribbon | play | feedback (symbol, no word) | — | none |
| L115 Đầu hồ (fling) | «Gió lặng / Gió ngược·xuôi nhẹ·vừa·mạnh» | play | KEPT-BY-OWNER | OD:L1998 (21/11 ~00:50Z verbatim «dòng chữ hướng gió») | none |
| L120 Đầu hồ | «↙» | aim phase, before the drag | feedback (symbol) | — | none |
| L219 Cắm hoa engine arrange (live via jwkr bhoa) | «Cân thế hoa» (names the live balance scale) | play | feedback (short guiding cue) | OD:L1998 keep rule | none |
| L311/L313 Điều hương (blend) | «Hương mẫu» / «Hương ngươi pha» (the two smokes) | play | KEPT-BY-OWNER (closeness cue family) | OD:L2064 + OD:L1998 | none |
| L318 Điều hương | «Mẫu nặng về … · độ khớp: còn xa/đã gần/rất gần/khớp» | play | KEPT-BY-OWNER | OD:L2064 («gần được, gần đạt») + OD:L1998 | none |
| L323 Điều hương | scent jar names (Trầm, Hoa nhài …) | play | feedback (object labels) | OD:L2064 | none |
| k91Say L170/L217/L318 | verdict words (judge phase) | after each step | feedback (result) | — | none |
| L290 Nấu ăn | fire/step line | play | already kg82Guide | OD 21/11 mg-5s-clear | none |
Gates (branch = 3813c897 tree, http):
| test | LIVE 0f13127a Fold | LIVE iPad | branch Fold | branch iPad |
|---|---|---|---|---|
| mg-craft | FAIL 16/50 (kim 5, vẽ 6, hoa 4, +1) | FAIL 16 (kim 5, vẽ 6, hoa 4, 15/50) | PASS 50/50 | PASS 50/50 |
| mg-visual | FAILS 2 (td_dung ring, banh words) | FAILS 2 (same) | FAILS 1 (td_dung ring = pre-existing, separate) | FAILS 1 (same) |
| mg-noword-a / -b / -kit (Fold) | PASS / ALL OK / PASS | — | no page errors / ALL OK / PASS 39 kinds 0 words (hát 0 words) | — |
| lib/kit-guide.js family scan | FAIL 5 own lists | | PASS 5 tests | |
| kit-std-scan (REPORT_ONLY, Fold+iPad) | | | X01–X23 all 0 · PASS | |
LAW-5 table (mg-craft --measure, branch): skilled ease 5 / 0 = kim 10.00/9.41, vẽ 10.00/7.88, hoa 10.00/9.99, công 9.52/5.78 (Fold); iPad alike.
LOOK (Fold left + iPad right, looked 3×): CDN img/_review/kit-mg-guide/pk5-hoa-fold-ipad.webp (hoa step pill «Chọn hoa đúng mùa trong khung cửa», kit pill, clear of the tray) · pk5-hat-countin-fold-ipad.webp (hát count-in: the kit pill under «1», full words, no cut) · pk5-hat-play-fold-ipad.webp (in play: no line). 0 page errors.
Open, not mine: mg-visual td_dung «kit ring/glow on the bowl» FAIL = LIVE, pre-existing.

### K-END-FIT r3 → review/kit-end-fit-2 fcd0c877 (on 5408d1b6; B-RV-13 REVIEW 2 FAIL 1) — KEEPER OK keeper 21 (B-KIT-ROWS-21) → RV READY B-RV-13
ROOT (traced with a call-order probe on the ge×max Fold cards, wrappers on kitFrameApplyLive3 / kszTextStep3 / kszPicStep3 / kszEvLaw10 / kszTextFirst3 / kszBodyFit3): FAIL card ge-quyen-dead max — after the early passes the picture is 102 px and the text fits; a LATE pass (a picture loads late → kszPicStep3 steps it to the 82 px strip, then the 350 ms pass) runs kszTextFirst3 with .kpmain 688/688 («fits») while the info column .k3right is 838/751 (overflows: .kszbs is not set yet, so .k3right is the scroller). kszTextFirst3 only tested .kpmain → returned at once → kszBodyFit3 then set .kszbs → the scroll moved onto the text (.kpmain 688/601) with the 82 px strip kept. = the RV's «picture-out does not hold on a late pass», random card by load timing.
FIX (kit, one line, jksize kszTextFirst3): on a button-only frame (ft = no .opts, .k3foot — the existing flag) the text-first ladder also starts when .k3right overflows. Frames with .opts untouched. KIT 56.32c (3) sentence.
| gate | 5408d1b6 (RV-13) | fcd0c877 |
|---|---|---|
| probe ge×max Fold (8 cards) | FAIL 1/8 run 1 (ge-quyen-dead, pic 82, kpmain 688/601) | 8/8 × 4 runs |
| n22-endcard-fit Fold ×5 (+E2 e2-n22-endcard-3 f5854594, local union tree) | FAIL 1 in 2 of 3 | 48/48 × 5 (runs 2–5 with iPad / end-fit-scan in parallel) |
| n22-endcard-fit iPad ×3 | 48/48 | 48/48 × 3 |
| end-fit-scan iPad / Fold | scroll 0, shrunk 0 | frames 18 / 17 · scroll 0 · shrunk 0 |
| kit-std-scan REPORT_ONLY Fold+iPad | PASS | FAIL 1 = X08 tab:court «Trong cung: Chương 1…» ellipsis — LIVE 0f13127a same FAIL (ONLY=tabs Fold), branch rerun PASS → LIVE-flaky, not this unit |

### JOB 5 — «Lời dặn» iPad big picture while text scrolls: whole framed-dialog family (law 10 + 11) — (11:40Z)
| family | scan | LIVE 0f13127a Fold / iPad | after Fold / iPad |
|---|---|---|---|
| kit person dialog .kpdlg (tour coach cards «Lời dặn», tips, kesdlg) | ui-tour-states/pdlg-pic-scan.js | 3/14 · 4/8 | 0/15 · 0/7 (review/kit-pdlg-pic 258b12e8) |
| life end card (.k3foot button-only v3 frame) | n22-endcard-fit (E2) | 29 · 22 FAIL | 48/48 ×5 · 48/48 ×3 (review/kit-end-fit-2 fcd0c877) |
| v3 / T1–T7 framed dialogs in the kit-conform case list (panel sizes, place cards, chapter, notice/news/result/rule, servant-road PEND) | NEW dev/test/pic-scroll-scan.js (review/test-pic-scroll-scan 180f63c4, test only) | 0 of 26 · 0 of 25 (3–4 carry a picture) | 0 of 27 · 0 of 25 (on 258b12e8) |
| v3 figure frames info column | end-fit-scan | scroll 0 | scroll 0 |
TICKET (law 11, test harness, not fixed here): in the kit-conform-derived scans (kit-conform / end-fit-scan / pic-scroll-scan) the MAIN-LIFE PEND cards never open: pushDil+showModal leaves Q[0] queued and #modal hidden (probe: 73/73 hidden; a life-gate «klife» card sits on top; with KLIFE.off + #klife removed still hidden after 4.5 s) — only the servant-road PEND are measured. So those scans have no main-life event coverage (false PASS risk for every RV that relies on them).

### JOB 6 — mg-visual td_dung «kit ring/glow on the bowl» LIVE FAIL → review/test-td-dung-ring 3f2650f4 (test only, LIVE 0f13127a)
Root = STALE TEST: the static check wanted the literal kg82FxRing(g,W/2+dir…); jtd.js L72 draws the kit ring on the bowl at hx (the bowl moves since the Đi đứng rework), no fillRect box — game is right. Check now = «if(dir)kg82FxRing(g, …) and no fillRect(dir<0». mg-visual Fold LIVE: td_dung FAIL → ok; the one left (banh words) is fixed by K-MG-GUIDE 3813c897 (lib/kit-guide). Family: every other static source check in mg-visual passes on LIVE (none stale).

### K-PDLG-PIC r2 (B-QC-5 QUICKCHECK FAIL perf on 258b12e8) — review/kit-pdlg-pic (sha in the status line)
Root (most likely, traced in code): kitPersonDlgFit re-runs on every figure retry / late load (again() via rAF, kitFigWaitBody; quickcheck aborts CDN pictures, so the figure never loads and the retries keep coming); 258b12e8 added kitPersonDlgPic at the end of EVERY run = classList.remove (style invalidation) + up to 3 forced layouts per .kpdlg per retry. r2: (1) kitPersonDlgPicSoon() = ONE pass per animation frame over the open dialogs; (2) the ladder runs only when its inputs changed — key = viewport, text box width, frame cap --kph, text, scene picture loaded, + the step it left; same key → read-only, no style write. A first try keyed only on dialog width broke the result (pdlg-pic-scan Fold 1/15, iPad 1/8) → key now uses the text box width + --kph: Fold 0/15, iPad 0/6. Branch merged on LIVE bd4e5a98.

 - JOB 8 (Foreman c3 12:13Z, mg-visual family): answered — banh FAIL = fixed by K-MG-GUIDE 3813c897 (kit-guide rule), td_dung = JOB 6 PASS; mg-visual on mg-guide = td_dung only → 0 with both landed. Wait for Foreman: new branch only if asked.
## HANDOVER seat 5 → seat 6 (B-KIT-PK-5; ctx ≈ 40 % of 1M est., START ~3 % → roll at 43 %; FOREMAN B (c3 session_01N1tNP4Rk4uG4Eph1Z1Txmu) opens the successor)
WITH OTHERS (watch replies, act on FAILs):
 - K-END-FIT r3 review/kit-end-fit-2 fcd0c877: keeper 21 OK; QC re-check B-QC-4 (Foreman routed); RV B-RV-13 session_01N1tNP325W7xjytLaPZhQ6W. On RV PASS → write «FOR FOREMAN E2: K-END-FIT KIT READY <sha>» at the END of FOREMAN_B_STATUS. Test tree for n22 = branch + review/e2-n22-endcard-3 f5854594 (assemble.py list union: add 'jendcard.js' after 'jend.js' and 'jrebirth.js' at the end; index/sw take any side then build_site.sh).
 - K-PDLG-PIC r2 (see section above + last status line for the sha / quickcheck ×3 result) → B-QC-5 session_01N1tNP3TGZnAL3N3KFQWvQy → RV B-RV-14 session_01N1tNP2jLRPfc8AxozqiPPH. If perf still FAILs: per-card A/B on the same seed (wrap kitPersonDlgFit / kitPersonDlgPic with performance.now counters inside quickcheck's day life) to tell box noise from real cost.
 - K-MG-GUIDE review/kit-mg-guide 3813c897 → B-QC-5 (after pdlg) → B-RV-14. NOTE: base LIVE 0f13127a; LIVE is now bd4e5a98 — QC merges.
 - review/test-td-dung-ring 3f2650f4 (JOB 6) + review/test-pic-scroll-scan 180f63c4 (JOB 5 scan) → RV B-RV-14.
 - K-PDLG-PIC r2 WIP review/kit-pdlg-pic 9a0cbd99 (on LIVE bd4e5a98): quickcheck ×3 (my box, cpu default, vs LIVE bd4e5a98 index) STILL FAIL and noisy: buổi new/LIVE 5568/2740 · 2522/3372 (new faster) · 10607/2754; day-life longTasks200 90–106 > ceiling 72 every run. NEXT (seat 6 FIRST): ISOLATE — build the same tree with kitPersonDlgPicSoon a no-op and run quickcheck ×3: if it still FAILs the cost is not this unit (box noise / LIVE merge) → tell B-QC-5 + Foreman with that A/B; if it PASSes → measure calls/ms of kitPersonDlgFit + kitPersonDlgPic in the day life (performance.now counters) and cut the real hot path. Also compare LIVE vs LIVE (old index both sides) once to see the box noise floor. Only then send r2 to B-QC-5.
OPEN = JOB 7 (Foreman B c3 11:41Z, verbatim brief in its message): fix the TICKET in the test harness — kit-conform / end-fit-scan / pic-scroll-scan must also open MAIN-LIFE PEND cards (drain Q / show #modal through the real game path, no hidden-modal false PASS), test-only (dev/test/** only). Gates: before/after coverage table (main-life cards measured, before 0), LIVE Fold 755x1000@2 + iPad 1180x820@2; any card that then fails = REAL GAME FAULT line (never weaken). Branch review/test-mainlife-pend-cover → RV READY B-RV-14.
 What I found (probe /home/user/wt/run5/pendprobe2.js, this container only): after start() on a main life, PEND[id]({}) gives 151 openable cards of 734; pushDil(mkP(id,pp),id)+showModal() leaves Q[0] queued and #modal hidden (73/73); a life-gate card sits in #klife (jload.js lCover / lifeGate, KLIFE = LIFE, test hook KLIFE.off = no gate); with KLIFE.off=true + #klife removed #modal is STILL hidden after 4.5 s → some showModal wrapper holds it (suspects: jdayq.js L229 DIALOG-ORDER dqPull/flight rule, j74.js L182 park(), j68 evGate, jdfv visitor wait; the servant road path does open cards). Next step: trace which wrapper returns early (wrap each s0 chain link or step showModal in DevTools), then open cards the way n22-endcard-fit / quickcheck do (they finish the life's opening screens first: nlAccept, kmReset, KLIFE taps «Tiếp theo»).
Trees (this container): /home/user/wt/pd = kit-pdlg-pic (http 8822), /home/user/wt/mg = kit-mg-guide (8824), /home/user/wt/ef = kit-end-fit-2 (8825), /home/user/wt/eft = n22 test tree (8821, local only), /home/user/wt/live = LIVE 0f13127a (8823; branches tdring / psscan), /home/user/wt/ho = handover branch (post: /home/user/wt/run5/post.sh <status-line-file> [report-file]).

## SEAT 6 — B-KIT-PK-6 = session_01N1tNP3gJPtehcNJJJFeR2a; depth 4; START_CTX ~4 % of 1M (roll at 44 %, ceiling 60 %)
PRIORITY #1 CHECK: reports/b-kit-pk.md «HANDOVER seat 5 → seat 6» (32692528) | review/kit-pdlg-pic 9a0cbd99, review/kit-end-fit-2 fcd0c877, LIVE d2afcb94 → e070cba6 → c9f2eca8 | reused: dev/test/lib/coop-clear.js (player taps), dev/tools/quickcheck.js (perf), firstrun-probe priority list | claims: this seat.
KIT CHECK: reuses kitPersonDlgFit / kitPersonDlgPic (§32.2b/d), kszTextFirst3 / kszEvStrip3 / kszEvMin3 / kszBodyFit3 (56.32b/c). dev/kit/KIT_CHECKLIST.md.

### (1) K-PDLG-PIC r2 perf isolate → review/kit-pdlg-pic ddc4bc60 (r2 + LIVE d2afcb94) → B-QC-5 → B-RV-16
quickcheck.js perf only (iPad 4x CPU, 3+3 runs each, same box, sequential, built trees; the full quickcheck.sh spends ~15 min on gates):
| check | result | buổi ms new/live (median) | tasks>200 per run new · live |
|---|---|---|---|
| LIVE d2afcb94 vs LIVE (noise floor) | FAIL buổi 5548/1971 | — | [52,43,61] · [55,73,39] (LIVE's own day run 73 > day ceiling 72) |
| NO-OP (kitPersonDlgPicSoon(){}) #1–3 | PASS ×3 | 2124/1970 · 1807/2659 · 2346/2230 | [54,42,47]·[47,50,47] · [35,30,40]·[52,34,48] · [32,45,32]·[54,36,37] |
| r2 #1–3 | FAIL 1 (day 74>72) · PASS · PASS | 2296/2598 · 4847/4699 · 5889/7489 | [59,74,59]·[65,43,38] · [51,52,40]·[63,34,36] · [54,62,50]·[40,57,64] |
COUNTERS (instrumented local copy dev/tools/qc-pk6.js, not committed; performance.now wrappers on the globals, r2 build, 3 day lives + 3 LIVE): kitPersonDlgFit / kitPersonDlgPic / kitPersonDlgPicSoon / kitPersonDlg = 0 calls in every run; wrappers live (kszFigFit 5–45, kitFrameApplyLive3 5–16, render 67–130 calls = 16–25 s, showModal 132–315). That run: QUICKCHECK PASS (buổi 2330/3442, tasks 45/39). → the unit never runs in the perf life (its CSS matches .kpdlg only); the FAILs are box + random-life noise (buổi follows the cards each life rolls). Unit gates ddc4bc60: pdlg-pic-scan Fold 0/13, iPad 0/7; kit-std-scan PASS; open + old save ok, 0 page errors.

### (2) K-END-FIT r4 → review/kit-end-fit-2 eb66975f (c4a08dca fix + LIVE c9f2eca8) — KEEPER OK keeper 22 (cond. 1–4 met) → B-QC-4b → B-RV-15
ROOT (B-RV-13 REVIEW 2 r3, ge-giu-dead max Fold .kpmain 706/629, picture at its 56 px floor): kszTextFirst3 strip → min → outTry; when the TEXT still scrolled with the picture out (77 px over > ~64 px freed) outTry returned false and the !ok branch restored the picture at its old step. FIX: picture stays OUT whenever the text (.kpmain, or .k3right on a .k3foot frame) still scrolls with it out; only an option-list-only scroll gives it back. KIT 56.32c (3).
| gate | result |
|---|---|
| n22-endcard-fit Fold ×8 (union tree + e2-n22-endcard-3 f5854594) | 48/48 every run; ge-giu-dead max pic 0 (out), no scroller |
| n22-endcard-fit iPad ×3 | 48/48 every run |
| end-fit-scan Fold+iPad | 35 frames · scroll 0 · shrunk 0 |
| picture-out before (c4a08dca^ jksize) / after | 28/34 → 28/35; 0 frames changed picture state (+1 = random SRV:shop case) |
| kit-std-scan | PASS |
LOOK (looked 3×; death scene tapped through): CDN img/_review/kit-end-fit-r4/pk6-giu-dead-max-fold-ipad.webp, pk6-lanhcung-fold-quyen-dead-ipad.webp. Nit (E2 test): n22 --shots catch the ink death scene over the card; the measurement is on the laid-out card.
end-fit-scan gained report-only fields ev / picc (keeper cond. 3).

### (3) JOB 7 → review/test-mainlife-pend-cover 6d29c42d (test-only, on LIVE c9f2eca8) → RV READY B-RV-16
ROOT: jdayq holds every main-life card while #dawn is up (dqDawn) and behind a kit reveal a panel case leaves (dqActEl .kmov.kfgain); scans read MISSING. FIX: dev/test/lib/pend-open.js (clearOpen = player taps: coop-clear tap, life cover «Vào», first-run priority list with a real tap, single-road card; openShown = wait until #modal shows the card; tally) used by kit-conform + pic-scroll-scan; held / 0 shown = COVERAGE FAIL exit 1.
| scan | device | before | after |
|---|---|---|---|
| kit-conform | Fold | 276 PEND entries, 0 measured; CONFORMS 11/345 | main-life shown 54 · held 0 · servant 25 · CONFORMS 86–91 · rc 0 (82 s solo) |
| kit-conform | iPad | 277, 0 measured; CONFORMS 11 | shown 51–52 · held 0 · servant 25 · CONFORMS 83–89 · rc 0 |
| pic-scroll-scan | Fold | 0/29 (servant only) | 79 frames · 1 fault · rc 1 |
| pic-scroll-scan | iPad | 0/28 | 81 frames · 5 faults · rc 1 |
REAL GAME FAULT (law 10, LIVE c9f2eca8, twice): PEND.shop dev/build/j8.js:752 Fold+iPad (190 px picture, #mb 2094/531 · 2337/531) · PEND.vlget dev/build/jveil.js:132, vlcraft :139, vlout :151 iPad (140 px picture while the option list scrolls) · PEND.pmLad dev/build/jpma.js:423 iPad (56 px picture, .kpmain 457/365).
Follow-up: end-fit-scan (on review/kit-end-fit-2) switches to lib/pend-open after K-END-FIT lands.

### SEAT 6 results since the first SEAT 6 post (15:40Z → 19:15Z)
- JOB 7 r2 → B-RV-16 REVIEW 11 ★ PASS → LAND READY review/test-mainlife-pend-cover-rv16 fed07492 (RV-16 REVIEW 9 FAIL fixed: «embezzle» left Q via j68 evGate / or played as a jdfv encounter scene; openShown now classifies shown / scene / ring / dropped / held(real hold only); keepQ clear never taps a card on screen; proof switch PO_NOCLEAR=1). Fold ×3 + iPad ×3 + b59 ×2 rc 0 held 0 (shown 51–53); PO_NOCLEAR red rc 1 (held 277). pic-scroll-scan red on LIVE by design (6 law-10 faults → keeper 25 K-PIC-LADDER folds it).
- K-END-FIT r4 → B-QC-4b QC PASS d5192fed (core 18 hooks, perf 5+5, end-fit-scan 0/0, n22 48/48) → restacked on LIVE 90fafe4f = review/kit-end-fit-r4 c221fa8a (built-only; n22 Fold+iPad 48/48 on it) → RV-15 (RV READY sent; waiting verdict). On RV PASS: write «FOR FOREMAN E2: K-END-FIT KIT READY <land sha>» at the END of FOREMAN_B_STATUS.
- K-PDLG-PIC r2 598d5fac (on LIVE b59d1b4b): perf proof on its own build (instrumented quickcheck.js copy, ×5 interleaved): vs its own NO-OP longTaskMax med 3617/4159 (no gap); vs LIVE rebuilt 4275/3542 (inside LIVE spread 2367–4822); kitPersonDlg* 0 calls in 20 runs. Foreman c6 accepted the NO-OP proof. B-QC-5 QC (19:11Z): pdlg-pic-scan iPad 0/8, Fold 0/14 BUT «harness NO CARD REACHED» in ~half the Fold runs; perf PASS; 3 core hooks red (coop-one-world, look-family, button-crawl) not caused by the unit (red on LIVE too / pass on branch alone). → Foreman + RV-16 decide.

## HANDOVER seat 6 → seat 7 (02/12 ~19:15Z; ctx 71 % of 1M — over START 4 % + 40 % and over the 60 % ceiling; FOREMAN B c6 session_01N1tNP3415dYdwrgRDmCUok opens the successor)
OPEN (in order):
1. K-PDLG-PIC r2 598d5fac: QC-5's «NO CARD REACHED ~½ Fold runs» in the unit's own dev/test/ui-tour-states/pdlg-pic-scan.js = a flaky harness (the scan exits 1 on no card — never weaken). Likely the same family as JOB 7 (a main-life opening / layer holding the tour coach card): check which hold (dqDawn / dqActEl / KTUT.paused) with the HOLD probe from dev/test/lib/pend-open.js, make the scan reach the coach card the player way (lib/pend-open clearOpen), prove Fold ×5 + iPad ×3 card reached every run, then restack on LIVE 90fafe4f (built-only) → B-QC-5 delta → B-RV-16. Perf proof is done/accepted (numbers above + FOREMAN_B_STATUS ~17:35Z line).
2. K-END-FIT r4 review/kit-end-fit-r4 c221fa8a at B-RV-15 session_01N1tNP5oUJ7ubwXR8Uwikic: act on FAIL; on PASS write the «FOR FOREMAN E2: K-END-FIT KIT READY <sha>» line at the END of FOREMAN_B_STATUS.
3. Follow-up after K-END-FIT lands: dev/test/end-fit-scan.js has the same PEND loop as kit-conform → switch it to lib/pend-open (clearOpen + openShown + tally + COVERAGE exit), test-only.
PEOPLE: Foreman B c6 session_01N1tNP3415dYdwrgRDmCUok · keeper 25 session_01N1tNP5Fk5XeH1PVjyg3NMb · QC-5 session_01N1tNP3TGZnAL3N3KFQWvQy · QC-4b session_01N1tNP33oRzMguFBN7njvm3 · RV-15 session_01N1tNP5oUJ7ubwXR8Uwikic · RV-16 session_01N1tNP5jKmTuMugYZNwC4tp.
TREES (this container only, recreate from branches): /home/user/wt/pd = kit-pdlg-pic 598d5fac (untracked dev/tools/qc-pk6.js = instrumented quickcheck copy: wraps globals with performance.now counters, prints pk per run), /home/user/wt/ef = kit-end-fit-r4 c221fa8a, /home/user/wt/j7 = test-mainlife-pend-cover fed07492, /home/user/wt/ho = handover (post helper /home/user/wt/run6/post.sh <status-file> [report-file]).

## SEAT 7 — B-KIT-PK-7 = session_01N1tNP3mFoFEwk1Abobe561; START_CTX ~4 % of 1M (roll at 44 %, ceiling 60 %); depth 7
PRIORITY #1 CHECK: reports/b-kit-pk.md «HANDOVER seat 6 → seat 7» (38f5fd27) | review/kit-pdlg-pic-rv16 20496088, review/kit-end-fit-r4 c221fa8a, review/test-mainlife-pend-cover-rv16 fed07492 (lib/pend-open.js reused byte-identical, blob 046374c6) | LIVE 90fafe4f → 3046dde8 (FOREMAN_B_STATUS ~19:46Z: restack all) | claims: this seat.
KIT CHECK: reuses kitPersonDlgFit / kitPersonDlgPic (§32.2b/d), kszTextFirst3 / kszEvStrip3 / kszBodyFit3 (56.32b/c). dev/kit/KIT_CHECKLIST.md. r3 + r5 change no game code (restacks + dev/test only).

### (1) K-PDLG-PIC r3 → review/kit-pdlg-pic-r3 b297c0b5 (FF of LIVE 3046dde8, 0 removed) → B-QC-5 delta → B-RV-17
QC-5 «NO CARD REACHED ~½ Fold runs» = THREE harness holds, fixed for the whole ui-tour-states group (law 11; users: the tour, pdlg-pic-scan, stage-board-leak-scan, act-cols-scan) in 317f0f03:
| # | hold | proof | fix |
|---|---|---|---|
| 1 | j52 nlBegin: start() DEFERS the life ≤ 2.5 s while the figure index loads (nlFigsReady false) → seed.rich read S undefined «reading 'origin'» | probe ×4 parallel: start() → typeof S 'undefined' (1 of 8) | lib.gameFrame hands out the frame only after the game's own nlFigsReady() (60 s cap = harness error); seed.rich throws a named error if S is not built |
| 2 | coach paused (jtut busy()) behind a day card on #modal (Q 1) / kit reveal #kmrew; H.clean hid them BY HAND, the day queue re-posted → paused for ever | TUT_DEBUG waits: #modal Q:1 ×9, #kmrew ×6, #modal.klifewait ×2 | player clear: lib/pend-open clearOpen + tapPri (coop-clear taps, «Vào», priority list / one road / ✕, real tap); klifewait + page turns waited; H.clean only while still busy with no tap (printed «by hand», 0–1 per run) |
| 3 | the seeded life DIED inside seed.rich (S.dead) → busy() true for ever (iPad) | wait line dead:true ×8 | seed.rich seeds again ≤ 4 tries (result reseeded / dead) |
| run | before (20496088) | after (b297c0b5, ×5 parallel = loaded box) |
|---|---|---|
| Fold | 2 of 3 NO CARD; later 3 of 14 (1 more with 1 card) | 15/15/15/15/15 cards · NO CARD 0 · LAW10 0 · rc 0 |
| iPad | 1 of 4 NO CARD (dead seed) | 8/6/8 · NO CARD 0 · LAW10 0 · rc 0 |
Also on b297c0b5: kit-std-scan PASS; on 317f0f03: stage-board-leak-scan PASS (Fold+iPad 51 views), act-cols-scan PASS. TUT_DEBUG=1 prints each coach wait + what makes busy(). Restack = built-only (index.html / sw.js rebuilt with build_site.sh); source delta vs LIVE = r2 jpdlg.js + KIT.md + dev/test.
Note: pend-open.js is the same blob as LAND READY review/test-mainlife-pend-cover-rv16 → no conflict when both land.

### (2) K-END-FIT → restack r5 review/kit-end-fit-r5 3130200b (= r4 c221fa8a + LIVE 3046dde8; FF, 0 removed; built-only) → B-RV-15 (verdict on r4 carries)
| gate on 3130200b | result |
|---|---|
| n22-endcard-fit Fold / iPad | 48/48 PASS / 48/48 PASS |
| end-fit-scan Fold+iPad, interleaved ×3 vs LIVE 3046dde8 (same scan file) | new: scroll 2/0/0 · shrunk 0/0/0 — LIVE: scroll 0/0/2 · shrunk 7/7/7 |
| merge test r5 × pdlg-pic r3 b297c0b5 | jpdlg.js + KIT.md auto-merge; only index.html / sw.js (rebuild) |
REAL GAME FAULT (law 10, LIVE 3046dde8, random servant life, on BOTH trees): SRV:ksp choice XL .kpmain 114/108, SRV:night2 choice XL .kpmain 130/127 — picture already out, fig x1 → keeper 25 (text fit of the XL choice frame). Waiting RV-15 verdict → then «FOR FOREMAN E2: K-END-FIT KIT READY <sha>» (lands only with K-PIC-LADDER 219bfe21).
(3) end-fit-scan → lib/pend-open: after K-END-FIT lands (open).
TREES (this container): /home/user/wt/pd7 = kit-pdlg-pic-r3, /home/user/wt/ef7 = kit-end-fit-r5 (http 8835), /home/user/wt/live7 = LIVE 3046dde8 + untracked end-fit-scan.js (8836), /home/user/wt/ho7 = handover; outputs /home/user/wt/pd7-out.

### (3) end-fit-scan → lib/pend-open → review/test-end-fit-pend-open 6e80a481 (test-only, on K-END-FIT r5 3130200b) → RV READY
Same change as kit-conform on LAND READY review/test-mainlife-pend-cover-rv16 (clearOpen + openShown + tally; pend-open.js byte-identical); held / 0 shown main-life = COVERAGE FAIL exit 1 even with REPORT_ONLY; COV in the out json.
| run (Fold+iPad, 3130200b tree) | figure frames | main-life PEND measured | servant | held | rc |
|---|---|---|---|---|---|
| before (r5 scan) | 35 | 0 | 35 | (not counted) | 0 (silent) |
| after | 128 | 88 (shown Fold 54 · iPad 50) | 38 (25/25 shown) | 0 | 0 |
| after, PO_NOCLEAR=1 (proof switch) | 38 | 0 | 38 | 276 | 1 COVERAGE FAIL |
Faults after: PEND:night2 + SRV:night2 XL choice .kpmain 130/127 (pre-existing on LIVE, ticket keeper 26). QC-5 (21:37Z): pdlg-pic r3 18 hooks PASS, scan NO CARD 0/6; perf 3/4 (run 1 card-driven) → Foreman c7: QC-2b ×3 decides.

### (4) K-UNION-PERF (Foreman c7 22:12Z, before K-AUDIT1-ROWS) → review/kit-union-perf d5f3c9f1 (on union (B) 8275e429) → UNION-2 + RV-17
PRIORITY #1 CHECK: reports/b-union-1.md §B-UNION-2 (culprit KIT-MG-BACK × K-SPK-FACE-2) | union (B) 8275e429 | claims K-UNION-PERF = this seat.
| change | before | after |
|---|---|---|
| jk4.js KIT-MG-BACK 32.10b | CSS `body:has(#ov:not([hidden])) #kdaytc` (page-wide :has re-matched on every recalc) | `body.kov-on #kdaytc`; class set in the MO callback itself from `#ov.hidden` (no layout read, before paint = no frame gap) |
| jkstage.js kstgSpkFace caps() | `getComputedStyle(faces).display` per stage paint | `f.hidden` (the only rule hiding a whole row, `.kpmain.ksay>.faces`, is already tested by the ksay class) |
Family (dev/build body:has): jk4 fixed; jkslide `.k3body:has(.kmuc)` = modal-scoped, on LIVE already (not this cost); jnhv / jvfrz = comments.
| quickcheck --cpu 4 vs LIVE 3046dde8 | day lives tasks>200 new | live | verdict |
|---|---|---|---|
| run 1 | 36,34,30 | 30,33,39 | PASS |
| run 2 | 31,37,33 | 25,27,35 | PASS |
| run 3 | 42,30,28 | 27,33,26 | PASS |
(ceiling 72; before: union (B) 72,68,63 / 89,91,68). Units: mg-layer-scan Fold+iPad 0 covered / 40 · mg-back Fold+iPad 12/12 · kit-face-r3 ALL PASS (+ FAILSPK=1 ALL PASS).

### (5) K-AUDIT1-ROWS (MAIN-AUDIT-1 C/D/E, Foreman c7 order + 22:14Z rulings) → review/kit-audit1-rows 26369475 (TEST-ONLY, FF of LIVE 3ca8c801) → RV-15
KIT CHECK: kitPick «CHỌN» confirm v2 (jkpick.js:133), kitInfoOneLine + «!» (KIT §6.3h). No game code.
| fault | finding | fix | LIVE before → after |
|---|---|---|---|
| E iPad focus tap «did not call onAct» | not a game fault: act buttons are plaques; owner OD 27/11 ~03:17Z tap 1 lifts + ✓, tap ✓ acts; kit-focus-fig tapped once (failed on Fold too) | test: real tap plaque → real tap ✓ (.kpk-gob; missing / covered ✓ = FAIL) | FAIL Fold+iPad → ok Fold+iPad |
| D X08 court row «Trong cung: … cu…» | owner one-line rule (21/11 #86 A); kitInfoOneLine adds .kone-t + «!» ~100 ms after render, kit-std-scan measured inside that window | scan runs the kit pass first; a cut row without «!» still X08 | X08 1 → 0 (×3) |
| D stage plaque «“Hoàng thượng lật thẻ bài c» | NOT REPRODUCED (one night-flow try, per ruling): real PEND.ksp card on Fold = plaque «MẬT BÁO Kính sự phòng báo tin» w298, the quoted line (j8.js:493 nightNote) wraps in the story box; a 55-char forced title wraps/fits (kptitle white-space normal, max-width 100%−96) | none (stop per ruling) | — |
| C coach band (Fold) | LIVE: kesdlg 560x574, name tag 85–100, column kesf top 104 h467, image box top 160 h401 (body 342 = one body) | OPEN → option (a) APPROVED by Foreman c7: name tag down to sit just above the crown, one body + feet line kept, no frame size change; kit change in kitPersonDlgFit (jpdlg.js) built on lb1-51 24c3543c (pdlg-pic r3 restack on 89c2845f), scan before/after Fold+iPad, KIT.md in place | — |
Seen: kit-focus.js + duodo-focus-view.js red on LIVE for older reasons (layout probe expects .kfoc-col / mock shape) — not touched. On LIVE the coach pages «Mục tiêu / Chơi thế nào / Được·mất» are LAW10 (picture over scrolling text) = what K-PDLG-PIC r3 fixes.

## HANDOVER seat 7 → seat 8 (02/12 ~23:40Z; ctx ~38 % of 1M, START ~4 % → roll line 44 %: handing over before C (a kit change + full gates will not fit); FOREMAN B c7 session_01N1tNP2L8uvGXQ9qNqjQPxz opens the successor)
OPEN (in order):
1. K-AUDIT1-ROWS (C) coach band, option (a) APPROVED: in kitPersonDlgFit (jpdlg.js) place the name tag (.kname) just above the painted crown (top of the one body + cRef crown room), keep the one body (342 Fold) + feet line, no frame size change; base = lb1-51 24c3543c; whole family = every kitPersonDlg card (coach / Lời dặn / pdlg / kesdlg); measure before/after Fold + iPad with a gap probe (name bottom vs crown top; recipe: pdlg-pic-scan shot() + c.querySelector('.kname') rect vs .kesfi box + body top from kitFigTop); KIT.md §56.17 / §32.2 line in place (canon overwrite); gates: core hooks + kit-conform + quickcheck --cpu 4 ×3 interleaved vs LIVE; QC → B-QC-4b, RV → B-RV-15.
2. Waiting verdicts: K-AUDIT1-ROWS part 1 26369475 at RV-15; K-UNION-PERF d5f3c9f1 at UNION-2 / RV-17; test-end-fit-pend-open 6e80a481 (Foreman routes RV); K-END-FIT r5 3130200b at RV-15 (carry of REVIEW 3 PASS) → then write «FOR FOREMAN E2: K-END-FIT KIT READY <sha>» in MAIN_STATUS (lands with K-PIC-LADDER 219bfe21); pdlg-pic r3 b297c0b5 = RV-17 PASS, QC-2b perf decides (Foreman c7 may send a NO-OP A/B ×3 with buoiCards logged).
3. Ticket at keeper 26 session_01N1tNP6o1J9WAZYmvLF4iYv: SRV/PEND night2 + SRV ksp XL choice .kpmain 130/127 · 114/108 (law 10, LIVE).
PEOPLE: Foreman B c7 session_01N1tNP2L8uvGXQ9qNqjQPxz · keeper 26 session_01N1tNP6o1J9WAZYmvLF4iYv · QC-5 session_01N1tNP3TGZnAL3N3KFQWvQy · QC-4b session_01N1tNP33oRzMguFBN7njvm3 · RV-15 session_01N1tNP5oUJ7ubwXR8Uwikic · RV-17 session_01N1tNP5xz3uvmoLYeC6KFin · UNION-2 session_01N1tNP3PC11yy3hsVvANRnu · LB-1 session_01N1tNP6VmxsKFvgvw4UcDCK.
TREES (this container only, recreate from branches): /home/user/wt/pd7 = kit-pdlg-pic-r3, /home/user/wt/ef7 = test-end-fit-pend-open (on kit-end-fit-r5), /home/user/wt/au7 = kit-audit1-rows (http 8837), /home/user/wt/up7 = kit-union-perf, /home/user/wt/live7 = LIVE 3046dde8, /home/user/wt/ho7 = handover; probes in /home/user/wt/au7-out (kspprobe.js = open PEND.ksp after a main-life clear), /home/user/wt/pd7-out.

## SEAT 8 — B-KIT-PK-8 = session_01N1tNP2vnkrKmK5QaGEF3Wu; START_CTX ~4 % of 1M (roll at 44 %, ceiling 60 %); depth 8
PRIORITY #1 CHECK: OD (coach Lời dặn band = MAIN-AUDIT-1 (C); Foreman B c7 ruling 22:24Z option (a)) | main dev/build/jpdlg.js kitPersonDlgFit | review/lb1-54 18133af0 (pdlg-pic r3 on LIVE 3ca8c801) | claims K-AUDIT1-ROWS = B-KIT-PK seat (this seat).
KIT CHECK: reuses kitPersonDlg / kitPersonDlgFit (§50.2, §32.2b, §56.15/56.16), KIT_SIZE (jksize), kitFigTop / __KITFB body boxes. dev/kit/KIT_CHECKLIST.md.

### K-COACH-BAND (MAIN-AUDIT-1 (C), ruling (a)) → review/kit-coach-band 028fd4a8 (one commit on review/lb1-54 18133af0) → RV READY
Fault: the person-dialog figure column keeps the room of the tallest Hoàng hậu crown (cRef × body) for everybody; Tống ma ma (no crown) left that room + the gap EMPTY between the name tag and her head (Fold coach: tag bottom 100, painted top 145–160 → band 46–61 px; header → head ~100 px).
Fix (kit, whole family): `kitPersonDlgFit` (jpdlg.js), after the figure is laid, moves the name tag `.kpsn` DOWN by CSS transform so its bottom stands `KIT_SIZE.tagCrown` (8 px, new key in jksize.js, one core) above THIS figure's painted top `b.t` (crown / hair). Never up, never over the painting; a crowned Hoàng hậu keeps the tag where it was. No layout change: ONE body, feet line, column, frame size unchanged. offsetTop ignores the transform → no reset read, no extra layout.
Family (law 11) = every `.kpdlg` with a figure column = `kitPersonDlg` without noPerson: tutorial coach `kitCoach` (jtut.js:99, «Lời dặn tân thủ») + person tips `kitTip({person:true})` (jtut.js:176). `.kpdnp` (no person) has no tag/figure. #modal person frames use kitDpFit / kszFigFill3 (not this part).
Docs: KIT.md §32.2e new (rule + numbers + gate), §32.2b coach bullet and §50.2 Figure line overwritten in place; kit sample page §50.2 «where» note (jkitpage.js, its live tip sample shows the rule). New gate: `node dev/test/ui-tour-states/pdlg-band-scan.js <fold|ipad> [tut]` (band = tag bottom → painted top ≤ 24, feet 0–14, exit 1 on miss / no card).
| scan (LIVE 3ca8c801 → branch 028fd4a8) | frame | tag | band tag→painted top | body | feet |
|---|---|---|---|---|---|
| coach Fold 755x1000 (15 / 14 cards) | 560x574 = | 85–100 → 122–137 | 61 / 46 → 8 (BAND 15/15 → 0/14) | 401 = | 12 = |
| coach iPad 1180x820 (8 / 8 cards) | 560x574 = | 85–100 → 122–137 | 61 → 8 (BAND 8/8 → 0/8) | 401 = | 12 = |
| person tip Fold + iPad (kitTip person) | 560x504 = | bottom 96 → 128 | 40 → 8 | = | 12 = |
Looked (Fold + iPad side by side, cap.js tut, LIVE left / branch right): name «Tống ma ma» now sits right above her hair; figure, text, picture, buttons unchanged. Shots kept local only (/home/user/wt/band8-out/cmp-*.jpg), not in git.
GATES (branch 028fd4a8):
- core gates (quickcheck.sh --cpu 4): G1 / G2 / G3 kit-conform / G5 PASS; G4 all hooks PASS except 50-coop-one-world (seed 3 «merge differs from the host», path S.court.tq). Twin check alone (law: red counts only with LIVE twin or ×5 both): branch 3/10 red, LIVE 3ca8c801 0/10, BASE review/lb1-54 18133af0 WITHOUT this unit 1/5 red (run 6) → the red comes with the lb1-54 base, not with this unit (a CSS transform on the dialog tag cannot touch world state). NOT self-healed → FOR FOREMAN B: lb1-54 (pdlg-pic r3 on 3ca8c801) shows coop-one-world seed-3 S.court.tq merge flake ~1 in 5 vs LIVE 0/10; logs /home/user/wt/band8-out/coop/.
- kit-std-scan hook PASS; pdlg-pic-scan (law 10, no regress) Fold 0/15 · iPad 0/8.
- perf quickcheck --cpu 4 ×3 interleaved vs LIVE 3ca8c801, alternating first run (all day lives, ceiling 72):
| run (order) | tasks>200 branch | LIVE | buổi ms branch | LIVE | verdict |
|---|---|---|---|---|---|
| 1 new-live | 47,48,54 | 51,56,54 | 2415,2088,2341 | 6102,2258,2885 | PASS |
| 2 live-new | 32,48,42 | 44,60,42 | 1161,2268,1607 | 1843,2015,5152 | PASS |
| 3 new-live | 36,32,37 | 41,37,45 | 2704,1214,1567 | 5177,3425,4007 | PASS |
Merge test with sibling review/lb1-55 1d988f7e (K-PIC-LADDER + K-END-FIT r5, also jpdlg.js / KIT.md): jpdlg.js + KIT.md auto-merge; conflicts only jksize.js (adjacent new KIT_SIZE keys tagCrown / infoMin: keep both) + index.html / sw.js (rebuild). LIVE moved to bc4a38e4 meanwhile → restack (built-only) when the lander asks.
ALSO: K-END-FIT r5 not on LIVE yet (main bc4a38e4; lb1-55 not landed) → «FOR FOREMAN E2: K-END-FIT KIT READY <sha>» NOT written yet; whoever lands lb1-55 (LB-1) writes it, else next PK seat.
TREES (this container): /home/user/wt/band8 = kit-coach-band, /home/user/wt/live8 = LIVE 3ca8c801 (+ untracked pdlg-band-scan.js), /home/user/wt/base8 = lb1-54 18133af0, /home/user/wt/ho8 = handover; out /home/user/wt/band8-out.

### SEAT 8 · Foreman c7 order: coop-one-world seed-3 «merge differs» (S.court.tq) — is pdlg-pic r3 the cause? → NO; covered by review/coop-seed3-drift-r2 409dcdea
PRIORITY #1 CHECK: review/coop-seed3-drift-r2 409dcdea (B-SEED3-TQ-DRIFT: jfacerng face stream, agLzRun one batch, rnd67 → NLR.story; probe 289fc795) | LIVE bc4a38e4 | lb1-57 bd8c39f8 (= lb1-54 on bc4a38e4).
Code: the pdlg-pic r3 game delta (jpdlg.js) is DOM/CSS only (kitPersonDlgPic ladder + one rAF batch); no S write, no Math.random / crypto draw. It can only shift WHEN frames run → it moves a wall-clock / asset-arrival-dependent draw, which is exactly the root 409dcdea removes.
| A/B ×10 interleaved, SEED=3, coop-one-world.js (same probe file) | red «merge differs» (S.court.tq 1) |
|---|---|
| lb1-57 bd8c39f8 (old probe) | 4/10 (runs 6, 8, 9, 10) |
| LIVE bc4a38e4 (old probe) | 3/10 (runs 1, 5, 8) |
| local merge lb1-57 + 409dcdea (built, not pushed), 409dcdea probe | 0/10 |
| LIVE bc4a38e4, 409dcdea probe | 0/10 |
| local merge lb1-57 + 409dcdea, OLD probe (= the game fix alone) | 0/10 |
Verdict: the seed-3 split is a LIVE fault (3/10 on bc4a38e4), not added by pdlg-pic r3 (4/10 vs 3/10 = same family, same path); 409dcdea's GAME fix alone clears it on top of lb1-57 (0/10 with the old probe). No new branch (no duplicate). Merge lb1-57 × 409dcdea: source auto-merges; only index.html / sw.js conflict (rebuild). → lb1-57 is not blocked by this; it lands best together with / after 409dcdea. Logs /home/user/wt/band8-out/ab57/.

### SEAT 8 · Foreman c8 perf QC: lb1-61 31e06ebb (union B) + lb1-62 5b689f79 (co-op stack 409dcdea) vs LIVE a2299a71
PRIORITY #1 CHECK: units already reviewed, no new code | LIVE a2299a71 | lb1-61 31e06ebb + lb1-62 5b689f79 both FF of a2299a71, own build = committed index.html (only the CTM_BI line differs).
Method: quiet box, one run at a time, units interleaved (u61 r1, c62 r1, u61 r2, …), quickcheck.js --cpu 4 (iPad, 3 day lives per side per run), first-run order new-live / live-new / new-live; a local copy dev/tools/qc-pk8.js (untracked, in the LIVE tree, same code + the ids of the cards left after the buổi) for every run. Day tasks>200 floor (QC-5): 49–71.
| run (order) | unit | tasks>200 new | live | longMax ms new | live | buổi ms new | live | left cards new | live | gate |
|---|---|---|---|---|---|---|---|---|---|---|
| r1 new-live | lb1-61 | 54,49,34 | 40,53,46 | 5508,5272,4767 (med 5272) | 4931,4749,3722 (4749) | 6000,2303,1328 | 1491,5112,2111 | Có khách tới thăm | Lời mời cùng chơi | FAIL longMax 5272 > 5000, LIVE same run 4749 = NOT twinned |
| r2 live-new | lb1-61 | 39,44,36 | 51,35,38 | 4383,4980,4400 (4400) | 3468,4456,3698 (3698) | 1483,1533,1216 | 4831,1186,890 | — | Có người bán tin, Tin mua được | PASS |
| r3 new-live | lb1-61 | 45,42,41 | 33,52,50 | 4272,4092,5213 (4272) | 4461,5335,4699 (4699) | 2194,1211,2609 | 1221,7499,2690 | — | Có khách tới thăm ×2 | PASS |
| r4 live-new (tie-break) | lb1-61 | 54,53,55 | 40,43,39 | 3733,4556,4062 (4062) | 3559,4313,5136 (4313) | 2115,2592,5793 | 3569,4734,3904 | Có khách tới thăm | Việc chủ sai, Có khách đến chơi, Việc chủ sai | PASS |
| r5 new-live (tie-break) | lb1-61 | 42,45,53 | 52,40,39 | 7968,4281,5016 (5016) | 3886,4388,3844 (3886) | 1292,4634,2606 | 5944,2252,1756 | Việc chủ sai | Có khách tới thăm | FAIL longMax 5016 > 5000, LIVE 3886 = NOT twinned |
| r1 new-live | lb1-62 | 36,39,35 | 52,35,42 | 4411,3189,5369 (4411) | 4962,3302,7467 (4962) | 1629,2004,1452 | 4467,1949,2082 | — | Có khách tới thăm | PASS |
| r2 live-new | lb1-62 | 43,40,59 | 42,45,36 | 4989,3265,4790 (4790) | 4726,4397,3798 (4397) | 2278,1350,6183 | 1543,1357,1454 | Có người bán tin, Tin mua được | — | PASS |
| r3 new-live | lb1-62 | 53,45,42 | 37,43,44 | 5636,4529,5041 (5041) | 7468,3504,7719 (7468) | 2554,1826,1676 | 1494,1811,4442 | — | Có khách đến chơi | FAIL 5041 > 5000 but LIVE same run 7468 > 5000 = twinned → accepted |
coop-one-world on lb1-62 5b689f79: SEED=3 ×3 PASS, SEED=7 ×3 PASS; LIVE twin a2299a71 same 6/6 PASS.
VERDICT: lb1-62 (co-op stack) = PERF PASS (3/3; the one ceiling red twinned by LIVE) + coop 6/6. lb1-61 (union B) = PERF FAIL by the rule: longTaskMax median over the 5000 ceiling in 2 of 5 runs (5272, 5016) with LIVE under it in the same run (4749, 3886); margins small (+5 %, +0.3 %); median of medians 4400 vs LIVE 4313; tasks>200 inside the floor; buổi and leftover cards no worse than LIVE (leftover cards are ordinary turn cards on both sides). Logs /home/user/wt/pk8perf/.

### SEAT 8 · lb1-61 31e06ebb (union B) set 2 ×3 (start live-new) + long-task attribution (Foreman c8 order)
Method: as set 1, plus in BOTH columns (same overhead): a longtask PerformanceObserver with start time + the step it fell in (newlife / tabs / buoi), and a CDP CPU profile (1 ms sampling) per run, samples cut to each top long task window; ring = samples whose stack holds a /ring|hcr/ function. Profiles kept local (/home/user/wt/pk8perf/<run>/prof-*.cpuprofile).
| run (order) | tasks>200 u61 | LIVE | longMax u61 (median) | LIVE (median) | buổi u61 | LIVE | left cards u61 | LIVE | gate |
|---|---|---|---|---|---|---|---|---|---|
| s2r1 live-new | 40,46,58 | 44,50,50 | 4123,4984,5172 (4984) | 5511,5508,5304 (5508) | 2486,2187,2329 | 2274,2673,2487 | — | — | LIVE over the ceiling, u61 under |
| s2r2 new-live | 54,36,50 | 35,34,45 | 4266,5293,5042 (5042) | 3942,4051,5107 (4051) | 6467,1457,5885 | 1498,3590,4850 | Có khách tới thăm ×2 runs | Thái hậu ban thưởng; Có khách đến chơi | FAIL longMax 5042 untwinned + buổi 5885 vs 3590 (u61 runs 1+3 each left a «Có khách tới thăm» card) |
| s2r3 live-new | 55,49,59 | 50,41,61 | 4054,5380,4888 (4888) | 5622,6395,5547 (5622) | 2490,2387,2480 | 1503,1179,6108 | — | Có khách đến chơi | LIVE over the ceiling, u61 under |
WHAT IS IN THE > 5000 TASK (all 18 runs of set 2, both builds): ALWAYS the new-life build `start()` (step newlife: start → nlBegin → go → nlRun → normAll / placeWhere / render / showModal / j95sync), self time = layout reads: (anon)→getClientRects, k3Shell→getBoundingClientRect, kitHdMe / kitHudSlotWidth / kitHandRoom →getBoundingClientRect, k3RW→clientWidth, showModal→focus — the SAME callers in the same order on u61 and LIVE. Ring (jhcring / kitRing) samples inside the top task: 0–2 of ~3200–5400 (< 0.1 %) on both. start() total per run (ms, profile): u61 3813, 4643, 4449, 3748, 4473, 4753, 3568, 4377, 4799 (mean 4291) · LIVE 4777, 4858, 4933, 3584, 4623, 3600, 4996, 4884, 5688 (mean 4660).
VERDICT set 2: longMax ceiling red untwinned 1 of 3 (s2r2 5042); LIVE itself over the ceiling in 2 of 3 (5508, 5622). Both sets together: u61 over 3 of 8 runs (5272, 5016, 5042), LIVE over 2 of 8 (5508, 5622); median of the 8 run medians u61 4936 vs LIVE 4506 (u61 sits higher, LIVE swings wider); per run the > 5000 task is LIVE's own start() layout-read cost, no union / ring code in it; the 5000 ceiling sits inside this box's LIVE spread (3698–5622). Foreman judges (set 1 + set 2 above).

### SEAT 8 · K-PDLG-BTNROOM (B-RV-15 ticket 1, Foreman c8 order) → review/kit-pdlg-btnroom 7d003faf (one commit on review/lb1-67 523bfe40 = LIVE a2299a71 line + pdlg-pic r3 + coach-band + co-op stack) → QC + RV READY
PRIORITY #1 CHECK: B-RV-15 REVIEW 8 ticket (pre-existing, base too) | main a2299a71 jpdlg.js (no pdlg-pic / coach-band yet) | review/lb1-67 523bfe40 carries both → built on it | no branch / claim on «kpbh» or the button-row room.
KIT CHECK: reuses kitPersonDlg / kitPersonDlgFit (§50.2, §56.15), the .kpdr column gap. dev/kit/KIT_CHECKLIST.md.
Fault: the right column kept `--kpbh` = row height + 10 typed under its text, but the floating row stands 10 px above the frame bottom while the frame body's bottom padding is 2 px on Fold (.kv1) / 12 px on iPad → Fold text box ran 4 px under the row top (half a line of «Tư trang …» drawn under «Bỏ qua lời dặn / Tiếp» on a scrolling page), iPad only 4 px clear.
Fix (kit, jpdlg.js): `kitPersonDlgBtnRoom(dlg)` (called where --kpbh was set, once per viewport) = column bottom − the row's TOP + the column's own row-gap (8 px); static row (no-person variant) → 0; not laid out (hidden tip) → measured on the next fit. No typed number; row and column both hang from the frame bottom → no loop.
Family (law 11): every button row drawn OVER a text column = only `.kpdlg>.kpopts` (position absolute; grep dev/build: no other absolute button row over text). `.k3foot` (ksz3 / kszlive) is in the flow at the END of the info column (sticky) → never over standing text, not this fault. Users of `.kpdlg` with the row: kitCoach (jtut.js:99), kitTip person (jtut.js:176); no-person `.kpdnp` row static.
| pdlg-btn-scan (new gate, dev/test/ui-tour-states/pdlg-btn-scan.js) | LIVE a2299a71 | base lb1-67 | branch 7d003faf |
|---|---|---|---|
| Fold 755x1000 coach cards | 13/13 COVER (text 4 px under the row) | 14/14 COVER (4 px) | 0/14 (8 px clear, --kpbh 62) |
| iPad 1180x820 coach cards | 0/7 (4 px clear) | 0/8 (4 px clear) | 0/6 (8 px clear, --kpbh 54) |
Looked: Fold «Chơi thế nào · trang 3/4» before / after (cap.js tut): before a half line under the buttons, after the text stops 8 px above them and scrolls. No regress: pdlg-pic-scan Fold 0/14 · iPad 0/8; pdlg-band-scan Fold 0/14 · iPad 0/8. KIT.md §32.2f new + §56.15 line overwritten in place.
GATES: core gates (quickcheck.sh --cpu 4) PASS — one-core-guard · rules-one-source · kit-conform · coop-one-world · 18 hooks (no red).
Perf vs LIVE a2299a71 ×3 (new-live / live-new / new-live): branch day tasks>200 48,43,53 | 57,59,58 | 56,59,76 vs LIVE 52,48,51 | 45,50,52 | 56,56,45; longMax med 5051 / 5577 / 5521 vs 4218 / 4992 / 5226; reds: r1 longMax 5051 (LIVE 4218), r2 day 76>72 (branch run), r3 longMax 5521 + buổi 4756 vs 2243 → the lb1-67 BASE line is heavier than LIVE (same family as the lb1-61 longMax note above: start() layout reads).
Perf vs its BASE lb1-67 ×3 (= this unit alone; new-base / base-new / new-base, plain quickcheck.js): branch tasks>200 43,39,34 | 57,41,50 | 45,53,60 vs base 50,47,47 | 42,43,50 | 55,55,39; longMax med 4764 / 4248 / 4457 vs 4555 / 3463 / 4057; branch side 0 reds (the r2 red = BASE buổi 4006 vs branch 2356). → the unit is perf-neutral; the vs-LIVE gap belongs to the base line (lb1-67), not to this unit.

## HANDOVER seat 8 → seat 9 (03/12 ~04:35Z; ctx ≈ 40 % of 1M est., START ~4 % → roll line 44 %; FOREMAN B c8 session_01N1tNP3rZY3vS5io8LfsCgR opens the successor)
DONE this seat: K-COACH-BAND 028fd4a8 (RV-15 PASS, in lb1-67) · seed-3 coop split answered (LIVE fault, covered by 409dcdea, lb1-62 landed path) · perf QC lb1-61 / lb1-62 (sets 1+2, profile: >5000 task = start() layout reads on both builds) · K-PDLG-BTNROOM 7d003faf QC + RV READY.
OPEN (in order):
1. K-PDLG-BTNROOM review/kit-pdlg-btnroom 7d003faf (on lb1-67 523bfe40): RV READY sent to B-RV-18 session_01N1tNP64hM3saMkv5E9KgDv, QC READY to B-QC-5 session_01N1tNP3TGZnAL3N3KFQWvQy (Foreman c8 routing); act on FAIL. Restack = merge the landed line + rebuild (jpdlg.js + KIT.md only).
2. K-END-FIT r5: when it lands on LIVE, «FOR FOREMAN E2: K-END-FIT KIT READY <sha>» in MAIN_STATUS (check LB-1 did it; don't duplicate).
3. lb1-61 RULED LAND READY by Foreman B c8 (set 2). LIVE PERF TICKET (Foreman logged): the new-life build start() is the >5000 ms long task on LIVE too — self = layout reads k3Shell / kitHdMe / kitHudSlotWidth / kitHandRoom getBoundingClientRect, (anon) getClientRects, k3RW clientWidth, showModal focus (profiles /home/user/wt/pk8perf/*/prof-*.cpuprofile, analyzer prof.py); the lb1-67 line shows the same family heavier vs LIVE (SEAT 8 K-PDLG-BTNROOM perf table).
4. Ticket 2 PEND:pmLad text scroll Fold+iPad = keeper 27 (not this seat).
TOOLS (this container only): /home/user/wt/lva = LIVE a2299a71 built + untracked dev/tools/qc-pk8.js (quickcheck.js + leftover card ids + longtask/phase + CPU profile per run; analyzers /home/user/wt/pk8perf/sum.py, prof.py); /home/user/wt/br8 = kit-pdlg-btnroom; /home/user/wt/b67 = lb1-67; /home/user/wt/band8 = kit-coach-band; /home/user/wt/u61 + c62 = lb1-61 / lb1-62; /home/user/wt/ho8 = handover. Gates in git: dev/test/ui-tour-states/pdlg-band-scan.js, pdlg-btn-scan.js.

## SEAT 9 — B-KIT-PK-9 = session_01N1tNP5KDh7gMNNGewgJQTK; depth 1; START_CTX ~4 % of 1M (roll at 44 %, ceiling 60 %)
PRIORITY #1 CHECK: OD 0 | ledger 0 | KIT_KEEP only in jk4.js on review/lb1-89 1abd9269 + review/kit-card-keep (unit 80; not on LIVE) | K-TB-FIT r1 = review/kit-topbar-fit 9b479bb8 (keeper 27), RV-15 REVIEW 9 FAIL (reports/b-rv-15.md) | no other branch / claim on either. Reused both.
KIT CHECK: reuses KIT §56.19b kitKeep (jk4), §42.2 box #kntbox (jnotice boxPaint / scan / hits, chip §42.2 (b) keep list kitToastKeepRects), KIT_SIZE.edge; dev/kit/KIT_CHECKLIST.md.

### (1) Unit 80 K-CARD-KEEP → BAL: review/kit-card-keep-bal ed85809f (= lb1-89 1abd9269 + fix d490a25b + merges of LIVE 8424b65f → c1d9d1bd → a98f9b96)
Fault: one-core-guard G6b FAIL (law 4): `const KIT_KEEP={ms:3000,again:[0,120,360,700],sel:[…]}` in jk4.js = a content table with rule numbers outside BAL.
Fix (jk4.js): `Object.assign(BAL.tbl,{KIT_KEEP:{…same values…}});const KIT_KEEP=BAL.tbl.KIT_KEEP;` (the F-ONECORE-3 pattern; jbal loads before jk4; one object, same behaviour; selectors ride in the same entry). KIT §56.19b line in place.
| gate | lb1-89 1abd9269 | branch |
|---|---|---|
| one-core-guard | FAIL 1 (G6b jk4.js:KIT_KEEP) | PASS (inlineNow 2328 = LIVE frozen 2328) |
| quickcheck (on c1d9d1bd merge) core gates | — | G1 PASS; only G4 80-dialog-fixed red once (Fold XL left figure h 393 vs 134) → re-run alone ×2 branch PASS / LIVE PASS (load flake) |
| quickcheck perf vs LIVE (×3, --cpu 4) | — | render 287/206 · tab 624/510 · buổi 3023/1793 · tasks>200 62/59 · day 74 > 72 · longMax 5467 > 5000 → RED, but the delta here is a pure alias (no code path change); the weight is the unit-80 line itself (lb1-80/89 content; cf. SEAT 8 start() layout-read family). QC to judge vs base lb1-89. |
Note: the first try on lb1-89 alone failed G1 «frozen list grew 2328→2331» = lb1-89's baseline was older than LIVE's; the LIVE merge fixes it.

### (2) K-TB-FIT r2 (+ ticket T6, whole top-bar family): review/kit-topbar-fit-r2 b4887e63 (= 9b479bb8 + LIVE a98f9b96 + r2 + r2b)
Root of REVIEW 9: with the r1 gap (KIT_SIZE.edge) the Fold cover bar had NO free spot, because the «me» button (portrait + name + chips, no frame of its own) counted as one solid box 63..399 × 11..83 → scan null → the fallback put the box ON the «TRẦN NỮ» seal by design.
Fix (jnotice.js, box only; the passing chip keeps its own reading):
- the box reads what is DRAWN: every word, every picture (img/svg/canvas: seal, portrait, icons) and every box with its OWN frame (border / fill / background picture: chips, ☰, framed rows) whole; a holder with no frame and no words of its own (the «me» button) counts by what it holds → its empty corner is free room (cover: box sits right of the date line, under the seal, 12+ px from all);
- no free spot in the bar at all → the box hangs just UNDER the bar at its right, kit gap below it, over nothing kept (chip §42.2 (b) keep list + .maptools), re-scanned every paint; seal = last resort only;
- the bar observer also re-checks on class / style / hidden (found on Fold: the k3 bar re-flows the weather word to the next row after render once the web font lands — «trời quang», «mai nở trong tuyết» — the box stayed on the word).
Test dev/test/topbar-box-gap.js r2: the gap is read to every word AND every picture / drawn box of header.hud; Fold cover 412x1058 added to the default sizes. KIT §42.2 box line in place.
| topbar-box-gap (88 cases × font held / landed) | LIVE 8424b65f | r1 9b479bb8 | r2b b4887e63 (×2) |
|---|---|---|---|
| Fold 755x1000 | min 4 px, under 88 / 88 (svg = seal) | 0 / 1 («hoa đào bay dưới trăng» landed) | 0 / 0, min 12 · 12 px |
| iPad 1180x820 | min 3 px, under 11 / 1 | 0 / 0 | 0 / 0, min 12 · 12.2 px |
| Fold cover 412x1058 | min 6.7 px, under 88 / 87 | 88 / 88 (box ON the seal) | 0 / 0, min 13 · 12.5 px |
Fold-only loop ×3 after the observer fix: 0 under in 528 cases (before: 1–6 per run).
LOOK (header shots @2, sticky notice, looked 3×): cover — box right of «Tháng ba · …», under the seal, seal whole, «sương sớm» row clear; Fold — box in the free room right of «Quẻ …» under «sương sớm», 12+ px from all; iPad — box left of «Buổi sáng …», clear of «Quẻ», «Về phòng», seal. Forced no-room case (a test filler over the whole bar): box hangs under the bar at the right, clear of the place plaque.
quickcheck (b4887e63 vs LIVE a98f9b96): open / old save / perf PASS (render 310/291 · tab 592/556 · buổi 2908/2718 · tasks>200 44/50); core gates: G1 PASS; one G4 red per run, each a different known-flaky gate that passes when re-run alone: run c (c1d9 merge) 50-coop-one-world seed 3 S.court.tq (branch alone ×5 PASS; SEAT 8: LIVE fault 3/10), run b 92b-look-family first-panel life cover (branch ×2 PASS, LIVE ×2 PASS), run d 93-press-keep iPad «Tuyển chọn» veil row (re-run below).
Side note RV-15 (cover «Kiếp thứ nhất» chip off the right edge): not seen in my cover shots (5 lives); the cover's «80/100» Sức chip and «Bình thản» under the mood bar sit tight at 412 — pre-existing (LIVE same), not this unit.
93-press-keep re-run (branch b4887e63 vs LIVE a98f9b96, alternating ×3, plus 1 single): branch 3/3 PASS (+ the single 1 FAIL = 1/4 red) · LIVE 1/3 FAIL (same summary «PRESS-KEEP FAIL · 1») → flaky on LIVE too, twinned; not this unit (box code does not touch dialogs / veil rows).
RV READY → B-RV-20 session_01N1tNP6rRBk7SdPF1h31Hwq: (1) review/kit-card-keep-bal ed85809f (on LIVE a98f9b96); (2) review/kit-topbar-fit-r2 b4887e63 (on LIVE a98f9b96). Re-run: `node dev/one-core-guard` → `node dev/test/one-core-guard.js`; `node dev/test/topbar-box-gap.js file://<tree>/index.html` (default = Fold + iPad + cover); LIVE / 9b479bb8 must stay red.
OPEN: perf red of unit 80 line (alias-only delta here) → QC vs base lb1-89; if LIVE moves again both branches restack by merge + rebuild (built-only conflicts so far).

### SEAT 9 · K-TB-FIT r3 (Foreman B c3 order, QC-2b T7: observer + boxPaint cost) → review/kit-topbar-fit-r3 1ec7be78 (one commit on r2b b4887e63, LIVE a98f9b96)
PRIORITY #1 CHECK: QC-2b T7 counters (Foreman msg 20:53Z) | main a98f9b96 | review/kit-topbar-fit-r2 b4887e63 | claims PK-9.
Cause: render() rebuilds the bar (childList on every render) → every paint ran the full spot search (hudRects = a style read of every bar element).
Fix (jnotice.js): (1) the spot is searched again only when the bar's LAYOUT signature changed — bar size + child count + offset boxes (offsetLeft/Top/Width/Height, no style reads) of the shown named parts / buttons / seal / word rows (pictures by their holder #me-p, so the portrait's per-render zoom does not count) — or font / resize marked it dirty; (2) observer narrowed to childList + attributes class / hidden (no characterData, no style); one ResizeObserver on the bar (a word re-flowing to the next row grows the bar); still one rAF, own writes ignored; (3) the under-bar spot is kept while the bar is unchanged (__ok 2), searched again on any bar change.
Counters (tb9out/cnt.js: fresh life + sticky notice, 40 render() 250 ms apart + 10 s idle; MutationObserver callbacks of ALL header.hud observers, getComputedStyle calls on bar elements):
| build | Fold 755 MO cb | Fold getComputedStyle (bar) | iPad 1180 | cover 412 |
|---|---|---|---|---|
| LIVE a98f9b96 | 451 · 451 | 3167 · 3134 | — | — |
| r2b b4887e63 | 859 · 859 | 13826 · 14040 | — | — |
| r3 1ec7be78 | 837 · 821 · 878 | 1160 · 954 · 1504 | 931 cb · 1354 | 859 cb · 1180 |
(MO cb include LIVE's own bar observers; ours are now ~0 cost each: total callback time 3–6 ms per window; one early r3 try read 19.5k = the under-bar state rescanning every paint → fixed by (3).)
topbar-box-gap on r3 ×2 (Fold / iPad / cover, font held + landed): 0 under, min 12 · 12.3 · 12.5 px. LOOK: forced no-room case → box under the bar between the stage people, clear; normal Fold box right top beside the seal 12+ px.
→ QC-2b perf re-run on 1ec7be78 + RV-20.

### SEAT 9 · K-TB-FIT r4 (Foreman B c4 order 22:31Z: r3 not landable — RO storm ~44 % runs + Fold font-landed gap 11.1 px) → review/kit-topbar-fit-r4 52a373f7 (r3 + merge LIVE 9f16ddc4 + one commit)
PRIORITY #1 CHECK: QC-2b r3 table (FOREMAN_B_STATUS 22:31Z) + RV-21 REVIEW 1 nit T8-rv (11.2 px = gp-1 keep tolerance) | main 9f16ddc4 | review/kit-topbar-fit-r3 1ec7be78 | claims PK-9.
Fix (jnotice.js): (1) NO ResizeObserver (the storm source); a word that re-flows after render is caught by ONE frame-late re-check per render (boxLate, shared rAF with the bar observer; the r3 layout signature decides whether to search); (2) keep-tolerance gp-.25 (was gp-1: a kept spot could sit 11 px from a bar part — the «tuyết dày» 11.1 px / RV-21 11.2 px family; every bar part goes through the same hits check, so the whole bar group is covered); (3) box writes only on change (class kbusy/kbadge/kntcalm, data-n, aria-label, title) — a same-value write dirtied style and forced the layout read.
topbar-box-gap full 3-device (Fold 755x1000 / iPad 1180x820 / cover 412x1058, 88 cases × font held + landed) ×5 on r4: 5/5 PASS, 0 under (before: r3 1/3 FAIL 11.1 px).
T7-like counters ×6 alternating (tb9out/t7.js: iPad 1180x820, CPU ×4, new life settled + 10 render() + 1 buổi via quickcheck.js BUOI/SETTLE; measuring build patch wraps boxPaint; RO = ALL header.hud ResizeObservers, ours = 0 in r4):
| run | LIVE 9f16ddc4 boxPaint calls / ms / RO cb / gCS(bar) | r4 52a373f7 boxPaint calls / ms / RO cb / gCS(bar) |
|---|---|---|
| t1 | 70 / 242 / 2 / 19059 | 183 / 325 / 2 / 15492 |
| t2 | 65 / 230 / 10 / 13643 | 192 / 345 / 2 / 18144 |
| t3 | 70 / 253 / 2 / 19038 | 193 / 425 / 2 / 16067 |
| t4 | 65 / 266 / 14 / 16671 | 195 / 377 / 2 / 19708 |
| t5 | 67 / 232 / 2 / 15437 | 224 / 464 / 2 / 22317 (buổi left 4 cards) |
| t6 | 74 / 274 / 2 / 19755 | 194 / 358 / 2 / 16186 |
Storm runs: r4 0/6 (RO cb 2 = other code's observer, same as LIVE's floor); boxPaint ms median r4 ~361 vs LIVE ~248 (×1.45; r3 in QC-2b's harness light cluster ~800 vs 388 = ×2.1); calls ×2.8 but each mostly the cheap signature exit; gCS on bar elements (all code) same range as LIVE. My harness ≠ QC-2b's (theirs to end of buổi on a day life); QC-2b re-measure is the gate.
→ KEEPER SIZE + RV-21 + QC-2b (Foreman B order).

## HANDOVER seat 9 → seat 10 (04/12 ~00:50Z; ctx 46 % of 1M ≥ roll line 44 %; worker rule: Foreman B opens the successor)
DONE: unit 80 KIT_KEEP → BAL = review/kit-card-keep-bal ed85809f (RV PASS + CARRY PASS + SIZE OK; waits QC-5) · K-TB-FIT r2 b4887e63 (RV-20 PASS) → r3 1ec7be78 (RV-21 PASS, QC-2b not landable) → r4 52a373f7 (above).
OPEN: (1) K-TB-FIT r4 52a373f7: await KEEPER SIZE / RV-21 / QC-2b; on a perf FAIL the next lever is fewer boxPaint calls (MO callback → boxLate fires on every bar childList; could skip when all records are inside rows outside the box's neighbourhood) — do NOT bring back a ResizeObserver. (2) T6 cover-412 «Kiếp thứ nhất» chip under the seal + «100/100» at the edge = keeper/PK backlog (RV-20 note; LIVE same). (3) If LIVE moves: both branches restack by merge + rebuild (built-only conflicts so far).
TOOLS (this container): /home/user/wt/tb9 = r4 tree; /home/user/wt/pk9 = kit-card-keep-bal; /home/user/wt/tb9out/ = probe.js / probe4.js (LOOK, forced no-room), cnt.js (bar MO / gCS counters), t7.js (T7-like counters; meas/live.html r3.html r4.html), r4proof.log; /home/user/wt/ho9 = handover.

## SEAT 10 — B-KIT-PK-10 = session_01N1tNP3DhkMmM2MwKDfE7kQ; depth 8; START_CTX ~4 % of 1M (roll at 44 %, ceiling 60 %)
### T12 K-TB-FIT r5 (MAIN 225 GO 09:55Z, brief briefs/b-kit-pk-10.md) → review/kit-topbar-fit-r5 ef0b0b7e (one commit on LIVE ee092cd1)
PRIORITY #1 CHECK: QC-2b r4 T7 table + ticket T12 (FOREMAN_B_STATUS 04/12 02:15Z) | main ee092cd1 (r4 52a373f7 LIVE) | review/kit-topbar-fit-r4 52a373f7 | claims PK-10 (CLAIMS 10:55Z).
KIT CHECK: reuses the KIT §42.2 «!» box (kitNotice / boxPaint) only — no new chip / row / frame; `REPORT_ONLY=1 node dev/test/kit-std-scan.js dev/index.html` → KIT-STD-SCAN PASS. Size-neutral (no figure / frame size touched).
Cause (counted by call stack): r4 painted at every render (sync) AND again in the frame-late rAF after EVERY render, plus once per bar-observer frame; most observer frames were same-value attribute writes (kitHdFit classList.add of a class already there; kitTcFit zoom "" → same zoom).
Fix (jnotice.js only):
1. a render no longer paints twice: it asks for the r4 frame-late re-check (one paint in the next frame, after every later fit in that task; several renders / observer batches before that frame paint once). Made / removed / re-attached at once (structural case stays synchronous — the box is never missing).
2. the bar observer counts an attribute only when its value REALLY changed (first old value per element+name vs now; attributeOldValue), filter class / hidden / style; childList as before; + a capture «load» listener on the bar (a late picture re-lays the bar with no DOM change).
3. every paint clears the wish (boxWant) and takes the observer's pending records (covered by this paint / its own writes); the rAF paints only if a change was seen after the last paint.
Kept: no ResizeObserver; keep-tolerance gp-.25; r3 layout signature; fonts loadingdone + resize paths unchanged.
Tried and dropped (measured worse): microtask paint at task end (calls −20 % but ms +60 %: the read lands on a dirty layout); markup key to skip the read (never hit: the portrait's data-kav changes every render); sync paint + observer gating only (ms no better). The first rAF build without «style»/«load» had 1 of 9 cover-412 runs with 4 cases ON «Có cơ» / «còn 3 tuần» (a late style / picture change unseen) → fixed by (2); since then cover 412 ×6 + full ×5 = 0 under.
Proof:
| test | r5 ef0b0b7e |
|---|---|
| topbar-box-gap full 3 devices (Fold 755x1000 / iPad 1180x820 / cover 412x1058; 88 cases × font held + landed) ×5 | 5/5 PASS, 0 under; min Fold 12 · iPad 12.0–13.5 · cover 12.5–13 px |
| T7-like ×6 alternating vs LIVE ee092cd1 (dev/tools/quickcheck.js perf driver, iPad 1180x820, CPU ×4, new life + 8 tab visits + 1 buổi; boxPaint wrapped in a patched copy of both builds) | below |
| run | r5 calls / ms / bar-MO cb / full searches | LIVE ee092cd1 (r4) calls / ms / MO cb / full |
|---|---|---|
| 1 | 145 / 604 / 564 / 38 | 212 / 855 / 518 / 56 |
| 2 | 164 / 523 / 719 / 15 | 207 / 812 / 511 / 55 |
| 3 | 172 / 569 / 717 / 15 | 211 / 995 / 507 / 54 |
| 4 | 150 / 819 / 591 / 38 | 213 / 898 / 525 / 56 |
| 5 | 153 / 602 / 599 / 39 | 229 / 640 / 613 / 15 |
| 6 | 174 / 567 / 740 / 15 | 210 / 872 / 525 / 55 |
| median | 159 / 586 | 212 / 864 → calls −25 %, boxPaint ms −32 % |
(QC-2b's r4 table was vs pre-r4 LIVE 9f16ddc4: r4 235 vs 83 calls, 743 vs 373 ms; r5 closes ~75 % of that ms gap in my harness; QC-2b re-measure is the gate.) Gate medians same run (6/side): render 328/343, tab 652/718, buổi 2777/~2.6k ms; the harness FAIL lines are day-life longTasks200 > 72 ceilings, LIVE over too (twinned).
Other checks: one-core-guard PASS; stage-here DEV=fold 42 faults = LIVE 42 (same kinds: toast-cover 32, rail-cover 11, float-toast 1, chipcount 1 — pre-existing); save-unseen-lists full run fails = LIVE's except fold exask-last (branch FAIL once) → SUL_ONLY=exask-last ×3 alternating: r5 3/3 PASS, LIVE 3/3 PASS = flaky, not this unit.
Known limit (stated in code): a stage redraw run from INSIDE a frame callback (jlag2 __rdefer) gets its re-check one frame later (16 ms) — the same as r4's frame-late path.
→ RV READY + QC-2b (T7 ×9) + keeper SIZE (size-neutral). Re-run: `node dev/test/topbar-box-gap.js file://<tree>/index.html`; T7 harness = /home/user/wt/tb10out/mk.js (builds dev/tools/_t7qc.js from quickcheck.js; untracked).
