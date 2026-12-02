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
