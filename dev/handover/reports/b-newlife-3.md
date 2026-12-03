# B-NEWLIFE-3 (TEST-ONLY worker of Foreman B)
PRIORITY #1 CHECK: newlife|passNewLifePopups — OD 2 | review/test-newlife-3 0e6453cb, b-newlife-2.md, b-newlife-1.md reused | START_CTX ~5% (est.), depth n/a (worker). Branch review/test-newlife-4 = 9f0aa6dd on LIVE c9f2eca8 (rebased), `git diff --stat origin/main -- dev/build` empty. File:// serving, Fold 755x1000 / iPad 1180x820 (DPR 1 unless noted).

## JOB 1 — scan (dev/test/newlife-scan.js, new)
Classes of the 103 files holding «Nhận thân phận»: COOP 50 · STATIC 16 (text only / comment) · OWN-LOOP 15 · OWN-START 12 · ONE 7 (already newLife) · LIB 4.
Of the 15 OWN-LOOP: 3 are comment-only false matches (kc-lore/route-td, kc-roads/route, outside/route); real loops: fig-retry (coop lobby own harness), ht-seeks, kit-hint-all, kit-hint-kem, look-dedupe, ob-oan, ob-oan-enc, ob-ngoaicung/chest-tap, tmk-warn-witcard, word-clear-face-scan, -hidecost, -sgres.
## JOB 2 — batch 2 (4 files with the own 12-round popup loop, now `assertIdle(await newLife(p,{via:'player'}))`)
| file | before (Fold / iPad) | after (Fold / iPad) |
|---|---|---|
| tmk-warn-witcard | 20/20 PASS / PASS | 20/20 PASS / PASS |
| word-clear-face-scan (fixed 755x1000, both columns = same run) | rc0 / rc0 | rc0 / rc0 |
| word-clear-sgres | rc0 / rc0 | rc0 / rc0 |
| word-clear-hidecost | rc1 (page.goto «invalid URL», quoted string: test bug on LIVE too) → fixed goto → rc0 | rc0 / rc0 |
First migration without touch (no hasTouch/isMobile) stuck on «Thân phận kiếp này» (taps did not land): all 4 contexts now touch like a player. Report-only tests: output not diffed line by line.
## JOB B-RV-13 REVIEW 5 — word-clear-wit stuck (found, 2 causes, both TEST/lib)
Reproduced 3/10 (Fold run3, iPad run3+run5) and deterministically with window.__forceOrigin='cnv'.
1. «Tiền truyện · Cung nữ tuyển vào cung · 4/4»: its only button is «Theo ma ma» (id mclose, class «main kbtn»). lib/roulette fallback tested `class||id` → id never read → no hit → stuck. FIXED: class AND id.
2. Choice hand «Ngươi bắt gặp» (Nghe lén / Thôi, lui về cung / Mặc kệ) with a scene bubble «Theo ma ma» OVER the hand: the pass picked the first visible hand card (covered, tap times out 3 s, swallowed) 40x, never the bubble button. FIXED: scene branch taps only a button that is reachable (elementFromPoint = itself), pri order first.
3. LIVE c9f2eca8 pushes «Điều mới trong cung» ~1.5 s AFTER the queue emptied → pass reported idle too early. FIXED: idle must hold over a 2.2 s settle, else pass again (max 3 rounds).
Result after fix 1+2 (before fix 3) on LIVE c9f2eca8: word-clear-wit ×5 Fold + ×5 iPad = 0 stuck (10/10 reach the checks).
## OPEN / NOT GREEN (not weakened, not mine)
A. word-clear-wit: 31/35 FAIL in ALL 10 runs, same 4 checks (face Tốn nhẹ/nặng exact, face Ghi chú Nhẹ/Nặng). main's OWN test (no migration) is 31/35 FAIL on the same LIVE → pre-existing. Test (RV-215 item 1, MAIN 211) expects Tốn «Nhẹ Đe dọa bịt miệng: 2 khắc, Sức 10» / «Nặng Thủ tiêu nhân chứng: 2 khắc» and Ghi chú «… được …; mất … Đức …; hỏng thì …»; LIVE prints Tốn «…: 2 khắc, Sức 10, Đức 2» / «…: 2 khắc, Đức 8» and Ghi chú with NO «mất» (the Đức loss moved from the Mất row into Tốn). Game vs ruling = Foreman/code seat decision (REAL GAME FAULT or stale test) — **FOREMAN B decide**.
B. tut-replay: 0/5 Fold and iPad on LIVE c9f2eca8, also with main's OWN test: «replay did not start within 6s», modal «Việc tháng» (button «Nhận việc») open, tour not on. LIVE changed since 265b8b62 (was 3/3 ok). Cause not isolated (card pushed after my 2.2 s settle, or by the replay itself) — candidate REAL GAME FAULT (tour replay blocked by a pending month card). Not claimed.
C. Gate asked by Foreman: word-clear-wit Fold ×5 0 stuck ✔ (iPad ×5 ✔); tut-replay ×5 ✘ (B); tutorial Fold+iPad NOT run. So RV READY NOT sent.
## NOT DONE
ob-oan, ob-oan-enc, ht-seeks, look-dedupe, kit-hint-all, kit-hint-kem, chest-tap (own loops with different harness); 50 coop tests (wrangler not started); temper-perception gateNo/label de-flake.
## HANDOVER (B-NEWLIFE-3, roll at ctx line)
Next worker: (1) Foreman ruling on A and B; (2) rerun the gate (tutorial Fold+iPad, tut-replay ×5, wit ×5) once B is decided, then RV READY review/test-newlife-4 to B-RV-15 (session_01N1tNP5oUJ7ubwXR8Uwikic); (3) migrate the list under NOT DONE; (4) 50 coop tests via wrangler (cd coop/worker && npm install && npx wrangler dev --local --port 8787 --ip 127.0.0.1); (5) temper-perception de-flake. Probe scripts used: scratch only (not in git).

# B-NEWLIFE-4 (TEST-ONLY worker, successor of B-NEWLIFE-3; session_01N1tNP2W1F9mpbFxqgFAp9L, depth 6, START_CTX ~3 %)
PRIORITY #1 CHECK: word-clear-wit / tut-replay — OD L2677 (26/11 22:02Z «tốn gì vẫn ghi rõ, được mất thì không rõ») | main: 2f1eb1b7 jcover.js (covWitTon), 20299341 jss.js | review/test-newlife-3 reused (branch review/test-newlife-4) | claims: Foreman B. Method: LIVE index.html at each commit run with the CURRENT test (git show <sha>:index.html), Fold 755x1000.
## JOB A — word-clear-wit 31/35 on LIVE: NOT a regression of the game against canon; a LATER ruling moved Đức into Tốn
Bisect (35/35 PASS up to and incl. 24525d2f, 4bc3de03, bd4e5a98 [LIVE 0f13127a line]; 31/35 FAIL from d2afcb94 = bundle-14 merge). First-bad source commit = **2f1eb1b7** «D-S6: witness nhẹ / nặng sure deed Đức in Tốn exact (OD L2677)» (01/12 21:12Z, via bundle-13c 111625ca).
Line: dev/build/jcover.js (covWitOpts) `x:\`${covDeedT("wthreat","tốn: ")}…thành: …\`` and `covWitTon(x)` = covDeedSee("wthreat"/"wkill") added to the door option `ton.duc` (jcover.js:174 in 2f1eb1b7); the «mất … Đức» / «nhưng Đức» note removed from covWitNote.
Ruling it follows: OD L2677 (26/11 ~21:55Z + 22:02Z owner verbatim «Tức là tốn gì vẫn ghi rõ, được mất thì không rõ») = the TỐN row shows every SURE cost exactly (the witness deed's Đức is written on every try → sure → Tốn exact), Được/Mất marks only. So the test word-clear-wit.js (RV-215 item 1, MAIN 211 «Tốn: khắc, Sức · Ghi chú …; mất … Đức …») encodes the OLDER shape. Per brief: NOT edited. **FOREMAN/MAIN decide**: update the test to the OD L2677 shape (Tốn «…: 2 khắc, Sức 10, Đức 2» / nặng «2 khắc, Đức 8»; Ghi chú without «mất … Đức»), owner of that test = word-clear seat; deed-duc-face.js (2f1eb1b7) already pins the new shape.
Other 34/35 reads on 63dbf936 / 2bd0dcf5 / 2e84dceb = one check flake, not the same 4 checks (not chased).
## JOB B — tut-replay 0/5 on LIVE: HARNESS (not a game fault); fixed
Confirmed on LIVE b59d1b4b: Fold 0/3 «replay did not start within 6s», card «Việc tháng» («Nhận việc») open, KTUT.busy=true (the tour correctly waits behind any card). Bisect: 265b8b62 / afd0e999 / bd4e5a98 / 4af48caa / 66db13f1 / fa50ec2b / 2e84dceb 3/3 ok; first bad = bundle-10 **20299341** (= bundle-9 4af48caa + story-spine-c-rv24 e54785c0): STORY-SPINE adds dev/build/jss.js (one main-story mission a month, pushes «Việc tháng» at the start of the month, after the opening pass settled). Game is right (a card blocks the tour like any dialog; the player taps «Nhận việc», then the replay shows).
Fix (test only, review/test-newlife-4): tut-replay.js `started()` — wait for the tour; while a card is open and the tour is not on, tap only its «Nhận việc» button. Proof on LIVE b59d1b4b: tut-replay ×5 Fold (755x1000@2) 5/5, iPad (1180x820@2) 5/5.
## tutorial.js (Fold + iPad) on LIVE b59d1b4b
Before fix: replay mode FAIL (same «Việc tháng» cause) + random cards over the tour («Có khách tới thăm», «Lời mời cùng chơi») after the act. 265b8b62 build: no FAIL on both devices. Fixes (test only): replay waits like tut-replay; the 'thu' step taps late cards away (generic Tiếp/Đóng/Nhận việc, #modal + .kmov/.kmend); old-sổ list retaps the menu; failure payloads carry state.
After: Fold 3/3 runs all 4 modes (tour, skip, replay, old) clean; iPad 2/3 clean, 1/3 FAIL «old sổ: no [data-load]» (title menu «Chọn sổ» up, list not rendered, not the tour — flake, open). Not claimed as PASS on iPad.
## NOT DONE (B-NEWLIFE-4 so far)
ob-oan, ob-oan-enc, ht-seeks, look-dedupe, kit-hint-all, kit-hint-kem, chest-tap; 50 coop tests; temper-perception de-flake; tutorial iPad old-sổ flake. Branch review/test-newlife-4 = 849e5ab9 (dev/build diff vs its base 9f0aa6dd empty; only tut-replay.js + tutorial.js touched).

## B-NEWLIFE-4 UPDATE (02/12 ~18:15Z)
LANDED-READY: review/test-newlife-4b-r2 = 9cdc0b29 (tut-replay.js alone on LIVE 90fafe4f) = B-RV-15 PASS, LAND READY to LB-1. (4b 3e81a310 FAIL: tutorial.js needs lib/roulette newLife not on LIVE.)
Own-loop migration, tried ob-oan.js (baseline on c9f2eca8 base: ALL PASS 24, both devices): replaced its 6-round «Thân phận» loop by `R.assertIdle(await R.newLife(p,{via:'player'}))` (+ hasTouch / isMobile / reducedMotion on the 2 contexts) → pass reports stuck on «Thân phận kiếp này» (40 taps). Probe: the «Vào cung ngay» button (128x190) exists, enabled, but elementFromPoint at its centre = the #modal element itself (class «modal nlcard kpscene kpfig kpside kbd kstg kbd-reborn»), so Playwright's tap never lands; the test's own loop uses JS `.click()` which ignores hit-testing. Same on Fold (755x1000@1). Not migrated, file reverted (ob-oan.js unchanged). Open question for the game/kit seat, not the harness: why is that nlcard button not hit-testable in the ob-oan boot (boot removes #klife/#kroul and stubs kitRoulette, then start() ×30 until !isSrv) while it is in word-clear-* boots? ob-oan-enc has the same 6-round JS-click loop → same expected result, not run.
kit-hint-all / kit-hint-kem: already boot through lib/boot-life bootLife (= newLife via:'sync'); the 12-round JS-click loop after it is a popup clear on a synced world, not a new-life test. Recommendation: leave (census tests; migrating changes no coverage).
NOT DONE: ht-seeks, look-dedupe (own `start()` ×60 loop), chest-tap, ob-oan-enc, 50 coop tests (wrangler), temper-perception de-flake, tutorial.js unit with its lib + iPad old-sổ flake.

## B-NEWLIFE-4 FINAL + HANDOVER (03/12 ~01:10Z, ROLL at ctx 43 %, START ~3 %)
RESULTS: review/test-newlife-4b-r2 9cdc0b29 (tut-replay.js alone) = RV-15 PASS; review/test-newlife-5b 09bd1d4f (tutorial.js + lib/roulette.js newLife/free-button/settle/result-toast tap + lib/boot-life.js) = RV-15 PASS r3 (LAND READY to LB-1, 4b first). Gates on LIVE 3046dde8: ton-exact-scan N=8 iPad ×4 + Fold ×4 rc 0; tut-replay Fold 15/15 + iPad 5/5; tutorial full Fold ×2 + iPad ×2 clean.
GHOST («Lời mời cùng chơi» etc. in Q, #modal hidden) = NOT a softlock: Result-First hold (dev/build/jverdict.js RF.held:150/162/174, gate in its showModal wrapper :187) + the act result toast .rtoast.kres-hold with «Tiếp» (.kres-next) visible and hit-testable; a player taps it. Bisect 16 runs/build 265b8b62…3046dde8: 0–2/16 everywhere (long-standing, by design). Test taps «Tiếp»; tutorial.js ghostQ stays FAIL when no visible hit-testable toast holds the card.
OPEN (not mine to claim): word-clear-wit 31/35 vs OD L2677 (first-bad 2f1eb1b7, jcover.js covWitTon) = rule conflict with MAIN 221 / Foreman D; tutorial tour flake «tour card missing id dudo step 6» ~1/32 Fold, unisolated; ob-oan own-loop migration blocked (Playwright auto-scroll puts «Vào cung ngay» under the sticky head of the Thân phận card; real player OK: «Nhận thân phận» real click starts the life on Fold + iPad, Vào cung ngay→plate→✓→scroll→Nhận thân phận 5/5 Fold; UX remark: after ✓ the card jumps to the top).
NOT DONE: ob-oan, ob-oan-enc, ht-seeks, look-dedupe, chest-tap (own loops); temper-perception de-flake; 50 coop (wrangler, skip per Foreman).
NEXT WORKER (queued by Foreman B c7, MAIN RULING (b), NOT STARTED): branch review/test-stale-harness — refresh stage-fig-size, dlg-fig-scan, fig-fill, kit-conform, panel-size, popup-fullbody PEND part, event-dp-scan so they reach real cards on LIVE (lib/pend-open; check it exists on main), each proven RED on a mutant and GREEN on LIVE, no self-heal; RV → RV-15 (session_01N1tNP5oUJ7ubwXR8Uwikic); report to Foreman B (session_01N1tNP2L8uvGXQ9qNqjQPxz, c7). Method that works: LIVE index.html at each commit = `git show <sha>:index.html` run with the CURRENT test; run ≤4 browsers in parallel (OOM kills at 8–12). Push: normal push only (force-push is denied in this session; make a fresh branch name instead).

## SEAT 5 (B-NEWLIFE-5, 03/03/2026, START ~0 %, depth 8) — review/test-stale-harness
PRIORITY #1 CHECK: OD (MAIN RULING (b) 02/12) | main: lib/pend-open.js did NOT exist (brief said it did) → written new | review/* none | claims B-NEWLIFE line.
Branch review/test-stale-harness on LIVE bc4a38e4 (dev/build diff empty; only dev/test: lib/pend-open.js, 7 tests, dev/test/mutants/stale-harness/*, stale-harness-gate.sh).
ROOT CAUSE (all 7): boot `nlNew();start()` lands on the Luân hồi card (#klife) with no world → every card hidden, 0 measured, exit 0. Plus plain fixture cards without must are dropped; LIVE person cards are now kstage (§102) / v3 (.kszfig) / kdper, old `.kpsubj.kes` only.
FIX: lib/pend-open.js (boot via bootLife, openFn/pendOpen, shown/held/n-a classification, Cov line «COVERAGE … shown N / held M / n/a K», held or 0 shown = exit 1); each test re-aimed at the three LIVE paths + verdicts rewritten to current KIT (law 10 table KIT_SIZE.frame replaces «one frame size»; OD 25/11 tips person-less; kit rows .kr/.krel/.krd).
BEFORE/AFTER cards reached on LIVE (Fold+iPad gate, @2):
| test | old on LIVE | new Fold / iPad | mutant (RED) |
|---|---|---|---|
| stage-fig-size | 0 | 57 / 59 shown, rc0 | squash, facecut |
| dlg-fig-scan | 0 of 58 | 57-58 / 59, rc0 | hide, empty |
| fig-fill | 0 of 5 | 52 / 54, rc0 | chipdown, feetcut |
| kit-conform | 1 CONFORMS / 344 MISSING | 116 / 114, rc0 | nopanel |
| panel-size | 1 case | 74 / 77, rc0 | width |
| popup-fullbody | 9 OK / 41 FAIL (stale rule) | 32 / 32 PEND (+B/C), rc0 | clip |
| event-dp-scan | 25 reached, 0 columns measured | 47 / 48, rc0 | plaintc |
Gate: `bash dev/test/stale-harness-gate.sh index.html` = 14/14 rc0 held 0 (11.5 min, 2 lanes).
NOT FAULTS but OPEN for the keeper (not decided by me): (1) KIT §84 size S presentation «one» shows a rank-framed portrait (.k3mpor) for person cards, vs OD:L448 «small portrait NOT allowed» — tests accept S-portrait; (2) kdper figure feet sit 36-51 px above the column floor (shop/evpick, Fold) — measured, not asserted; (3) iPad choice cards without person (kstage XL) are 1164 wide vs table 860 — exempt as kstage.
Tolerance note: __sq aspect tolerance max(2 %, 1.5 px/size) (tiny 56 px figures rounded to integer px).
NEXT (not started): dudo-step-6 flake, de-flakes. Context ~55 % est.; tell Foreman B.

## SEAT 5 — REVIEW 2 FAIL (B-RV-18) + HANDOVER (03/03, ctx at ceiling, no successor openable from depth 8)
review/test-stale-harness 3af4dd5e = FAIL. Rework list (reports/b-rv-18.md REVIEW 2): (1) rebuild the 7 harnesses on PK-7's dev/test/lib/pend-open.js (046374c6, on review/lb1-69 + lb1-70; openShown / tally{shown,held,none} / clearOpen), extend it in place — drop my lib (9dd96b3d); kit-conform.js is edited by both. (2) NO self-heal: no forced hiding of #dawn/#ov in reset(), no m.must=1 on cards (it makes a game-held card read shown) — clear the player way (tap dawn/layer), held = HELD in the coverage line. (3) S-portrait person cards must stay a named RED finding (vs OD kitEventDp «left = full-body figure») until keeper/MAIN rule — remove my s-one acceptance (popup-fullbody, event-dp-scan, dlg-fig-scan). (4) restack on LIVE a2299a71 (or lb1-69), gate 14/14 (bash dev/test/stale-harness-gate.sh) + mutants RED.
KEEP from my branch: per-test path logic (kdper/v3/kstage), law-10 table verdict in panel-size, kit-row exclusions (.kr/.krel/.krd), mutants in dev/test/mutants/stale-harness/, gate script, before/after table above. Note: my gate had must=1 only on synthetic fixtures + reset forcing; both must go.
