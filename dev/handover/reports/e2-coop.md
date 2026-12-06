# E2-COOP — co-op lane taken from Foreman B (W8, N14 part H, T14–T17)
Seat E2-COOP-1 = session_01DgYSWozjise1Wj2EX6GoUJ (opus), child of FOREMAN E2 ROOT session_01DgYSWptm5EG6wn6Kc15aZK; depth 1; START_CTX ~6 % of 1M (roll at 46 %, ceiling 60 %).
PRIORITY #1 CHECK: OD 05/12 03:10Z split (MAIN 225 03:15Z/03:55Z) | main c3f55244 (keepGap: jbal.js:198 BAL.coop.keepGap .25 = N14 code on LIVE) | review/*: coop-thin-g-relive-r3 f691e2e2, -rv13b 3dfba227, lb1-43-union-a-r8-a98 d9ab4a09, coop-n14-keepgap-r5 6daf32a0, coop-week-wait-seatlag-rv16 2aa088cf, b-coop-t13 7c25a451, coop-emo-seat-r2 | claims: B-COOP-THING-8 / B-COOP-N14-1..5 / B-UNION-4 = B seats, void (MAIN 03:55Z). Sources: FOREMAN_B_STATUS L2328–2643, MAIN_STATUS L2564–3219, TASKS_OPEN W8/N14, reports b-coop-n14.md, b-coop-t13.md, b-union-1.md. Ancestry by GitHub compare main...sha (05/12 ~05:20Z, LIVE c3f55244).

## INVENTORY (05/12 ~05:20Z)
| unit | branch | tip sha | base | ancestor of LIVE? | last RV/QC verdict | open faults | next step |
|---|---|---|---|---|---|---|---|
| W8 coop thin-g re-land (parts A–G default-off behind C.thin, Worker THINMAX 13) | review/coop-thin-g-relive-rv13b (newest pure W8); r3 f691e2e2 older; union (A) review/lb1-43-union-a-r8-a98 = W8 + already-LIVE union-B units + test traps | 3dfba227 (pure) · d9ab4a09 (A) | 3dfba227 on bd4e5a98 (540 behind) · d9ab4a09 on a98f9b96 (177 behind, 199 ahead) | **NO** | B-RV-13 REVIEW 4b PASS + B-QC-2 QC PASS on 3dfba227 (02/12); union (A) NOT RV READY (perf +6±4 tasks attributed, no path; parked behind KIT 56.17 — that hold was for union units 81/82, not W8) | G3 world-clock memo 1/16 unproven; G6 pick-not-tapped (harness, W8-own); T9 inv off-by-one (1/20 on (A), 0/10 pure W8); T11 (now LIVE); needs Worker deploy (THINMAX 13 + presence + ranges) + CDN ACTS.json +5 at land | restack pure W8 on LIVE c3f55244 → review/e2-coop-w8; co-op e2e + thin-g ×10 + week-wait, one-core/one-world, Fold+iPad, perf twin; RV READY |
| N14 part H (1) keepGap | review/coop-n14-keepgap-r5 | 6daf32a0 | 3046dde8 | **YES — CLOSED (on LIVE)** | B-RV-15 PASS → landed | — | none |
| N14 part H (2) delete old guest guards (11 rows, b-coop-n14.md §2) | none yet | — | needs W8 on LIVE AND want() default 13 | n/a | — | blocked: the guards may only go once level 13 is the default (want() default + Worker deploy) = a MAIN/owner go-live step | after W8 lands: branch off W8 → review/e2-coop-n14h, want() default 13 + delete the 11 guard rows; RV |
| T9 inv off-by-one | none | — | — | n/a | open FOR MAIN | 1/20 on (A), 0/10 pure W8, trap INVTRAP=1 in (A) test | does not block W8 (not seen on pure W8); keep trap in W8 runs |
| T14 servant-seat week stall (host «Việc chủ sai» left open / «Chương 2 khép lại» under kfoc «Hầu hạ 2/2») | none | — | — | n/a | ticket (RV-22/T13 report family 3) | LIVE-equal; game-vs-harness not decided (can a real player close the modal under the panel?) | after W8: decide game vs harness by repro on LIVE; fix whole family (every modal that can sit under a standing kfoc panel) → review/e2-coop-t14 |
| T15 act lost if reconnect within ~1 s (snapSoon) | none | — | — | n/a | ticket | LIVE game fault (small window) | seat copy flush on act (not only 1 s after render) — whole family: every write path between render and snapSoon → review/e2-coop-t15 |
| T16 coop-emo-seat start-compare race | none (test only) | — | — | n/a | ticket | test waits for host hl sent / guest applied | test-only → review/e2-coop-t16 |
| T17 cover 412x1058 topbar box stale after late k3 bar re-lay | none | — | — | n/a | ticket FOR MAIN (RV-22, 04/12 16:55Z) | LIVE family, rare; kit topbar (K-TB-FIT box observer) | KIT FIRST: kit part (jnotice box) → file in dev/kit/KIT_REQUESTS.md; this seat stops on it |
| T11 / T13 / T5 / cqp / cpn | — | — | — | YES — CLOSED (LIVE per brief) | — | — | none |

## W8 — restack on LIVE c3f55244 (review/e2-coop-w8 ac8b892a)
Method: diff bd4e5a98..3dfba227 (pure W8, RV-13 + QC PASS) minus index.html/sw.js, `git apply --3way` on c3f55244: 146 files clean, 9 conflicted, resolved by hand:
| file | LIVE side | W8 side | resolution |
|---|---|---|---|
| coop/worker/src/merge.js | NOADDM key carry (N14-4 pace) | path arg for isBody clamp | both: `m3(...,NOADDM.has(key)?key:k, pth?pth+"."+k:k)` |
| coop/worker/test/merge.test.mjs | N14-4 court-gen / pace / RV-19 cases | robot-coop-fix-2 clamp case | union (all cases) — Worker tests ALL OK |
| dev/build/assemble.py | +10 modules (jendcard … jendrevw) | +jbalpr.js | union, LIVE order, jbalpr after its W8 predecessor (550 modules) |
| dev/build/j77.js | ACC_ETQ → BAL.tbl.ACC_ETQ | accRkName → rkWordP | both |
| dev/build/jbal2.js | coopTm +qPaintMs +hlBeatMs | +BAL.coopUi | both |
| dev/build/jsgame.js | Nghe lén / Mua chuộc text (evidence clause, covDeedT, bribeTellX) | run → host intents sgOver / sgServ | LIVE text + W8 intents (intent bodies = LIVE bodies, checked) |
| dev/build/jts.js | duoc lines via spPiece | go → play(i) + tsDenEnd | LIVE duoc text + W8 play(i) (tsDenEnd bodies = LIVE bodies) |
| dev/build/jveil.js | BAL.tbl.VL; craft log/card name the material; kgPayNow when the game cannot open; vlk on vlnvp opts | vlCraftGame / vlCraftEnd (mgEnd 12) | W8 split + every LIVE change moved into it (kgPayNow via pay arg) |
| dev/build/jcoopworld.js | tryEnd qPaint (cqp, N14-5) | tryEnd passive Q / soonEnd / stepQ | W8 tryEnd + LIVE qPaint line and function |
Gates so far: assemble + build_site rc 0 (CDN reachable) · Worker npm test ALL OK · one-core-guard PASS (2328 = baseline, 1082 keys) · coop-keepgap 7/7 · coop-one-world PASS · **coop-thin-g swap0 31/31** (local Worker :8788 = branch Worker, THINMAX 13).
Running: thin-g swap1, week-wait, then coop-e2e twin vs LIVE, Fold + iPad smoke, kit-std-scan.

## T15 — act lost on a re-begin within ~1 s (review/e2-coop-t15 63bdde3b, off LIVE c3f55244)
Root cause: begin() (COOP "start", fired again on a page that is still playing after a socket drop + rejoin) runs fromCanon(C) then snapLoad(); the rolling copy is written only ~1 s after a render (snapSoon) → an act inside that window is gone. Fix: snapFlush() at the top of begin() (same guards as CW.snap: live week of this room, not dead / inLife / ctx) = clearTimeout(svT) + snapSave(true) (local copy + seat push now).
Family (law 11) — every reader of the rolling copy and every deferred writer:
| path | before | after |
|---|---|---|
| begin() → snapLoad (re-begin, page kept) | reads copy ≤1 s stale → act lost | flushed first ✔ |
| reload / new build (pagehide) | snapSave(true) | unchanged ✔ |
| tab hidden (visibilitychange) | snapSave(true) | unchanged ✔ |
| COOP "room" wake from another device (newer copy written by another device) | takes the other device's copy (by design: that device played on) | unchanged |
| endMark (life ended) | clears svT on purpose | unchanged |
| server seat push throttle seatT (3 s) | a device switch inside 3 s could miss the act | flush pushes now (snapSave(true)) ✔ |
Test dev/test/coop-t15-flush.js (real room, local Worker; each seat: Danh +7 and one khắc + render, re-begin after DT): LIVE c3f55244 **FAIL 2** (R1 150 ms guest + host lost; R2 1600 ms control kept) → fix **ALL PASS 11**. one-core-guard PASS · coop-one-world PASS. No UI / size hunk.

## T14 — co-op servant-seat week stall (review/e2-coop-t14 e482330f, off LIVE c3f55244)
Repro on LIVE (coop-emo-seat twin run, LIVE c3f55244 1 of 3 and 3 of 3 sets): servant guest (cnv), STUCK week 2: guest pend:true sent:1, Q [«Chương 2 khép lại», «Chương 3 …»], `#modal` «Chương 2 khép lại» (✕ only) open, and over it the person ring `.kfoc kfoc-still` (tabs «Hầu hạ 2/2 · Ban thưởng 0/1 · Giao thiệp 0/1», plaques, ✓). KIT layers: #modal z 42 < .kfoc z 46.
Root cause = GAME (co-op only): jdayq keeps cards off the ring in SOLO only — rule (2) steps the ring back for a visitor card, rule (1) holds a card while she talks and ONE tap on «Sang ngày mới / Chờ tin» brings it (dqBring); all behind dqUi() = solo. In a co-op room gate (c) (dqUiC, DAYQ-3) still HOLDS the card while the focused ring is open, but nothing brings it (no dqBring, #next says «Chờ hảo hữu…»); when the ring is not focused the card is painted UNDER it. Either way she sees only the ring and her week end never goes out (both seats wait). The bot's loop on full-quota plaques is the same picture.
Fix (jdayq showModal wrapper, before gate (c)): in a co-op room a card that is not the ring's own (dqRingOwn), not one her tap made (DQ.user / DQ.mine), not a jdfv encounter (dfSeen) steps any on-screen person ring back first (dqRingUp + dqRingBack) = solo rule (2) applied to every centre card. Paint / navigation only (no S key, no draw, no message → one world kept); bots off (dqUiC); solo untouched (COOPW.on guard).
Family (law 11) — every layer that can stand above a centre card in a co-op room:
| layer over #modal | before (co-op) | after |
|---|---|---|
| person ring, focused (.kfoc via kitRing, sel ≥ 0) | card held by gate (c), nothing brings it → stall | ring steps back, card shown ✔ |
| person ring, not focused (kfoc-still) | card painted under it → invisible | ring steps back ✔ |
| ring's own card (visitor about the held person, dqRingOwn) | plays in the ring | unchanged ✔ |
| jdfv person view she opened (DF.F, not the ring) | held by gate (c) until she closes it (its ✕ on screen) = DAYQ-3 rule | unchanged (her own view, visible way out) |
| kit scene .kscn (z 57) | qPaint / gate waits for the scene end | unchanged |
| result card #rtoast | above #modal by design (KIT 7.4) | unchanged |
| a card left unpainted in Q | qPaint (cqp, LIVE) | unchanged |
Test dev/test/coop-t14-ring.js (real room, local Worker, each seat: ring open + focused, then a queued card): LIVE **FAIL 2** (card not shown, ring still up) → fix **ALL PASS 11** (control: ring with no card stays open). Regressions: dayq-hold-coop 14/14 ×2 (one earlier red A3 «kit scene not open at 400 ms» under a 3-suite CPU load; LIVE 14/14), dayq-ring (solo, Fold + iPad) PASS 22, one-core PASS, build rc 0. coop-emo-seat ×3 on T14 + coop-e2e twin running. No UI / size hunk (no kit part touched; the ring closes through its own kitRing.close).

## T16 — coop-emo-seat start-compare race (review/e2-coop-t16 14cb9c72, test-only)
same() with no merged-week snapshot now calls the host's HL.check and, when it sent something, waits (≤15 s) until the guest's HL.stat applied/miss moves, then compares. Runs: T16 ×3 = 25/25 ×3 (the sync branch logged «0 to send» each time = the race did not fire in these runs) vs LIVE ×3 = 25/25, 23/25, 23/25 (LIVE reds = week-3 servant stall = T14, plus the after-rejoin diff that follows it). Honest note: the race itself (B saw 2–3 in 20) was not reproduced in 6 runs; the fix is the mechanism B named.

## T17 — KIT REQUEST filed (K-TB-FIT-RELAY, dev/kit/KIT_REQUESTS.md 24807d31); co-op seat stopped on it (kit part, law 9).

## T15 fix round — RV-E2-87 FAIL (review/e2-coop-t15 22b1c727, off review/e2-coop-t15-rv87 7c747942)
F1 cause: begin() ran snapFlush → snapSave(true) → seatPush with the page's CW.ssv BEFORE begin set CW.ssv from the room (msv). After a lost seatok the
push carried ssv-1 → the Worker answered «seatold» after begin had cleared CW.seatOld → seatOld stuck true → the server seat copy froze for the week.
Fix: snapFlush writes the LOCAL copy only (snapSave(now,localOnly)); snapLoad picks it (same device) and sets CW.ssv = max(local, msv); the first
snapSoon after begin (render wrapper) pushes with the right version. snapLoad also clears seatBusy/seatPend/seatBase (a seatok lost with the old
socket never comes: before, the next push waited up to 10 s; seen in rv87 «a later act reaches the server seat copy» red).
Corrected family table (F2: the seatT/device-switch row claimed a cover begin() does not give):
| path | before T15 | T15 63bdde3b | fix round 22b1c727 |
|---|---|---|---|
| begin() → snapLoad (re-begin, same page) | copy ≤1 s stale → act lost | local flush + server push ✔ act kept | local flush ✔ act kept |
| seat version on re-begin after a lost seatok | ssv from room msv ✔ | push with stale ssv → «seatold» → seatOld stuck ✘ | no push in flush; ssv = max(local, msv) before the first push ✔ |
| seat push state after a socket drop (seatBusy/seatPend) | stale busy → next push waits ≤10 s | same | cleared in snapLoad ✔ |
| device switch / cleared storage inside the 1 s window | act only on the old device | NOT covered (the push before begin was refused anyway after a lost seatok) | NOT covered — by design: a seat copy reaches the server only via seatPush after begin; the act is on the old device's local copy (law 6 open edge, same as LIVE) |
| reload / pagehide, tab hidden | snapSave(true) | unchanged | unchanged ✔ |
| COOP "room" wake from another device | takes newer copy | unchanged | unchanged |
| endMark (life ended) | clears svT | unchanged | unchanged (a life turn around the act ends that life's act: rv87 try voided) |
Tests (local Worker :8789): rv87-seatold (reviewer's, kept; 2 hardening edits: read her person before clear(); a try with a life turn «endmark»
around the act is voided and retried) final ×6 ALL PASS 13 (earlier 16 runs: 2 act-kept reds — one traced to a life turn, one untraced, same shape);
coop-t15-flush ALL PASS 11; one-core PASS; one-world PASS; e2e twin: see RV READY line.

## N14 part H split (FOREMAN E2 c2 ruling 05/12 ~11:57Z)
- **N14h** = review/e2-coop-n14h off W8 78efd87f, step 1 only: BAL.coop.thinMax 13 (jbal2.js) = jcoopthin TH.CAP + want() default (no ?thin= / ctm-thin → 13; the flags stay as test overrides) + Worker THINMAX generated from the same key (gen_coop_ranges.js → ranges.gen.js `export const THINMAX`, index.js imports it; range.test --check covers it). Law 4: one number. Needs a Worker deploy (MAIN go-live). Rides the co-op bundle (T15 + T16 + W8 + N14h) → RV-E2-88.
- **N14i** (later unit, start only after the bundle is LIVE): retire the old guest paths of b-coop-n14.md §2 (stateOn/oldRan switch, HOST_ONLY copy, emoHost, guestNet, netWrap, jcoopask temp ids, needWhere/where/ctm-nr + pos relay (L5), part E bend/buoi/pendBuoi, part F runAct old frame + sendRes/res + `do inv`, part G her local week end / `end` / merge3 for her / her seat copies / re-end / restore (L13)) — several hundred lines + the tests that set ctm-thin < 13. One family per commit with scan + before/after. Open rule for its brief: the build-match hold (COOPW.hold → TH.on() false) today lets the old guards run in that window; N14i must keep the room frozen while held.

## INVENTORY add (05/12 ~14:45Z)
| unit | branch | tip | base | on LIVE? | last verdict | open | next |
|---|---|---|---|---|---|---|---|
| T15 | review/e2-coop-t15 | 22b1c727 | LIVE c28acc3f | no | RV-E2-87 PASS | — | bundle LE-6 |
| T14 | review/e2-coop-t14 | 9dd5a13e | LIVE c28acc3f | no | in RV-E2-87 | — | bundle |
| T16 | review/e2-coop-t16 | aa43cd24 → r3 local | LIVE c28acc3f | no | RV-E2-87 FAIL (F1 weak post-beat check, F2 T14 ring red, F3 n<=1) | r3 edits in /home/user/wt/t16 (uncommitted): host marker relay proof + T16_NOAPPLY probe + n===1; runs on the T14 base queued (q5) | commit + RV READY |
| W8 | review/e2-coop-w8 | db588b74 (local, not pushed) | LIVE d0edf060 | no | RV-E2-88 FAIL F1–F4 → fixed F1 (jdis/jts source conflicts), F3 (vlCraftGame), nit pth; F2 = lands with N14h; F4 j93 kmStage reduced-motion hunk sent to E2-KIT-2 | keeper OK + KIT.md §81 line + close KIT_REQUESTS.md:248 | tests q4 → RV READY with N14h |
| N14h | review/e2-coop-n14h | 378253d7 (local) | W8 db588b74 | no | — | coop-e2e press() counts a recorded ready at level ≥5; coop-week-wait is a level-0 test (hangs at 13: its presses expect level-0 steps) | tests q4 → RV READY with W8 |
| N14i | — | — | after bundle LIVE | — | — | retire old guest paths | later |
| T18 | review/e2-coop-t18 (worktree only) | LIVE d0edf060 | — | no | — | guest life churn (endmark 2→5→6, «date life turn 1>0», new placeFriend per turn) seen 3× in ~15 coop-emo-seat runs on c28acc3f base; NOT reproduced in 10 runs with an over()/die() death hook (4 mine + RV's 6) nor a 4-min probe | close as not reproducible on LIVE (foreman rule) unless it recurs |
T18 code lead (for whoever reopens it): jcoopworld.js:156 toCanon marks the FRIEND dead («Mất trong cung») when this seat's stand-in of her is !alive; fromCanon jcoopworld.js:917 then calls die() on her phone. A stand-in killed by this seat's own world roll (level 0: each phone rolls its NPCs) would kill the real friend every merge.

## N14h fix round — RV-E2-88 F5 (review/e2-coop-n14h 39818c91, off 942200e3)
F5 (reviewer): level-13 week stall, host pend, Q3 unpainted, #modal hidden, trace «endHold Q3» once then no qPaint for 90 s.
Family scan (law 11) — every place a step waits on an EMPTY Q, and who paints a card left there:
| wait / press | file | before (942200e3) | after (39818c91) |
|---|---|---|---|
| host week end held (CW.pend) | jcoopworld tryEnd → qPaint (last line) | painted only if tryEnd reached its last line; the 2.5 s beat only called soonEnd | beat paints directly every 2.5 s ✔ |
| held buổi step (CW.pendBuoi) | same | same | same ✔ |
| wanted step (CW.wantB) | same | same | same ✔ |
| night go / ready (CW.ngoW / CW.nrdy) | nCheck | no paint | beat paints ✔ |
| level ≥5 host READY press | jcoopthine hReady | returned on Q.length: press lost, nothing shown | paints the card ✔ (942200e3 FAIL → PASS) |
| level ≥5 guest READY press | jcoopthine gReady | same | same ✔ |
| level 0 buổi tick | jptime ptTick (N14-4) | paints | unchanged |
| gate that holds qPaint (scene / dialog / mini game) | qPaint | silent | trace «qPaint gate kscn|dlg|mg Q<n>» once per change |
Test dev/test/coop-n14h-qpaint.js (level 13, local Worker): 942200e3 FAIL 3 (host + guest READY press; one guest-busy setup red) → 39818c91 ALL PASS 12.
NOTE (honest): the reviewer's exact stall (host pend + gate) did not reproduce synthetically — on 942200e3 a gate lifted after 4 s was already repainted by tryEnd; the ready-press gap is the reproduced member; the beat paint + gate trace close the rest and name the gate if it ever recurs.
coop-week-wait.js now asks for level 0 itself (legacy path test until N14i). Verification queue (e2e ×5 at L13, week-wait, thin-g ×2, qpaint, Fold/iPad) running.

### HANDOVER (E2-COOP-1, context ~38 % of 1M at 21:30Z; roll point 46 %)
- Waiting: RV-E2-87 on T16 efd5e19c; RV-E2-88 on the W8 01f42970 (PASS) + N14h pair → N14h now 39818c91 (F5 fix), RV READY after q10 (/home/user/wt/logs/q10.out).
- Local setup (container restarts kill them): wrangler at /home/user/wt/wr/node_modules/.bin/wrangler; `cd /home/user/wt/n14h/coop/worker && wrangler dev --port 8788 --ip 127.0.0.1 --inspector-port 9331`; LIVE worker from /home/user/wt/live/coop/worker on 8789 (--inspector-port 9330).
- T18 closed (not reproducible); N14i after the bundle is LIVE (rule: room frozen while held).

## N14h F5 verification (39818c91 → 5c51b007) + HANDOVER (E2-COOP-1, ~42 % at 22:10Z)
- On 39818c91 (local N14h Worker, level 13): coop-e2e 143/0 ×4 + 141/2 ×1; week-wait (forced level 0) 34/34; thin-g swap0 31/31, swap1 31/31; Fold/iPad 0 pageerror; coop-n14h-qpaint one red = a busy guest setup (now skipped as info, 5c51b007).
- The 1-in-5 e2e red is NOT the unpainted-card gap: GUEST trace «qPaint gate dlg Q3» — kitDialogOpen() (jk4.js:1186: any visible [role=dialog]) stays true while her 2 chapter cards wait unpainted; the HOST's level-13 G hold (CW.gHold: her cards must be answered) waits on her → both seats wait. Same run: «KSCN-LEAK week 3 fold» (a kmStage layer «modal kstg» left). 5c51b007 makes the gate trace NAME the open [role=dialog] layer (dlg:<id/class>). Suspect: a leaked kit scene / panel with role=dialog (j93 kmStage :158, jkitpage :9, jcooptimer #kctmp, jcoopchat #kchatp) → likely a KIT fault (law 9) — needs one more e2e red with the named layer, then a kit-keeper ticket or a co-op rule (her held cards must not be gated by a non-modal panel).
- T16 F4 (RV-E2-87): STUCK dumps now classify tap-out (every visible button: elementFromPoint at its centre → tap:true/false) + a screenshot per seat (efd5e19c + local edit in /home/user/wt/t16, not committed yet). 6 runs queued (/home/user/wt/logs/q11.out). Classification rule (foreman c3): tap-out possible → harness fix in T16 (clear() learns the tap, scan every card/ring kind); not possible → separate ticket T14b with repro + LIVE twin.
- Successor note: logs live only in this container (/home/user/wt/logs); re-run there if this container is gone.

## ★ HANDOVER — E2-COOP-1 → successor (05/12 ~22:50Z, context ~44 % of 1M, roll point 46 %)
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).

Coordinator: FOREMAN E2 c4 = session_01DgYSWkUWwvR6AFVqNqvBSS. Brief: dev/handover/briefs/e2-coop-1.md. Freeze: fix rounds only.
| unit | branch @ tip | state | next step |
|---|---|---|---|
| T15 | review/e2-coop-t15 22b1c727 | RV-E2-87 PASS | in bundle |
| T14 | on LIVE e38698cd | done | — |
| W8 | review/e2-coop-w8 01f42970 | RV-E2-88 PASS (lands ONLY with N14h) | — |
| N14h | review/e2-coop-n14h 5c51b007 | F5 fix in (beat paints, ready press paints, gate trace names the layer); e2e L13 4/5 green; 1 red = GUEST «qPaint gate dlg Q3» (a visible [role=dialog] holds her 2 chapter cards; host L13 gHold waits her cards → both wait) + «KSCN-LEAK kstg» same run | catch the NAMED layer: run `node dev/test/coop-e2e.js <out> http://127.0.0.1:8788` (N14h Worker) until a red shows «qPaint gate dlg:<layer>» (q12 was doing 4 runs at handover); foreman ruling: leaked kit layer → KIT_REQUESTS ticket to E2-KIT-3 (law 9) + N14h gate must not count a stale / hidden-behind layer; co-op card → fix in N14h. Then e2e ≥5 green → RV READY → RV-E2-88 |
| T16 | review/e2-coop-t16 eb4fb17c | RV-E2-87: F1–F3 fixed; F4 = classify br-2 (guest «Kỳ ngộ» under «Giao thiệp» person ring) / br-4 (host «Việc khó xử» kfoc-face options untaken). STUCK dump now classifies tap-out (elementFromPoint per button + screenshot). 6 runs: 5 × 28/28, 0 STUCK; run 6 = act LOST at week-1 merge with NO life turn (guest q held id before end; after: q0 n0 done0 both) | run more (≥5) to catch STUCK + classify (tap-out → harness fix in T16; not → T14b ticket with repro + LIVE twin); trace the lost act (law 6: guest sendEnd toCanon carries S.coopEmo? host emoReplay done=0) → probably its own ticket |
| T18 | — | closed (not reproducible) | reopen only if endmark churn recurs |
| N14i | — | after the bundle is LIVE | retire old guest paths; room frozen while held |
Local setup (container restarts kill processes; logs only in that container): wrangler at /home/user/wt/wr/node_modules/.bin/wrangler (npm i wrangler@4 there); worktrees /home/user/wt/{n14h,t16,w8,t15,live,ho}; `cd <wt>/coop/worker && wrangler dev --port 8788|8789 --ip 127.0.0.1 --inspector-port 9331|9330`; build `python3 dev/build/assemble.py` + `bash dev/site/build_site.sh`; guards `node dev/test/one-core-guard.js`, `node dev/test/coop-one-world.js`; Fold/iPad smoke = 0 pageerror at 755x1000 + 1180x820. Fetch --depth=30 under flock /home/user/wt/fetch.lock.

## E2-COOP-2 = session_01DgYSWmzP5FbmRaDs8TbMjL (child of FOREMAN E2 c4; now reports to c5 session_01DgYSWnQkHMG7bTfFM4XgT2), depth 5, START_CTX ~4 % of 1M (rollover at ~44 %, ceiling 60 %)
PRIORITY #1 CHECK: handover 5ef62a75e (this file) | review/e2-coop-n14h 5c51b007, review/e2-coop-t16 eb4fb17c | KIT_REQUESTS grep kscn-on: none open | claims E2-COOP-1 → E2-COOP-2. Fresh container: setup rebuilt (wrangler N14h :8788, T16 :8789).

## N14h — the named layer (review/e2-coop-n14h 5c51b007 → 9bd20114)
Gate trace on 3 of 20 L13 e2e reds on 5c51b007: «qPaint gate dlg:kfoc.kfoc-kv1/kv2». Dumps (enriched in coop-e2e): her card («Việc chủ sai» host; «Kẻ hầu» / «Hoàng thượng» reborn guest) open in #modal and ON TOP; under it the jdfv PERSON VIEW (kitFocus «Gặp riêng», tabs «Hầu hạ 2/2 · …», ✕) marked #game>.kcov-u (KIT §106 kitUnderCover: the card is the veil); body without kring-on (not the ring). The shared bot lib/coop-clear clicked the COVERED view's plaques + ✓ 444× (programmatic, a player cannot) and never answered the card → both seats waited. NOT a leaked kit layer, NOT a co-op paint fault (the qPaint gate held only while #modal was hidden = her own open view, DAYQ-3).
Proof the player path exits (FOREMAN E2 c4 ruling): coop-n14h-qpaint «red state: her own person view open + a card → REAL taps (page.mouse at the on-top element: the view's ✕, then the card's ✕) answer the card» + «then the week advances on BOTH seats», host and guest: PASS.
Second gate member found by the proof runs (stale-layer ruling): body.kscn-on has two owners (kitScene, #modal stage .kstg) and outlives a stage card hidden by a hold (e2e «KSCN-LEAK modal kstg|h») → qPaint's kscn gate held the very card it had to repaint.
| member | before | after |
|---|---|---|
| bot: focus-scene steps (3 kfoc-next, 4b encounter m<k>, 4c plaques/✓/skip) | tapped a scene under the veil | skip it (unC = kitUnderCover) 31f8767c |
| bot: her own person view + a card waiting | never left the view | taps the view's ✕ when it is on top (DAYQ-3), guard 60 taps |
| qPaint gate dlg (kitDialogOpen) | counts her own open view (legit: card waits until she leaves) | unchanged |
| qPaint gate kscn | counted a LEAKED body.kscn-on → card never repainted | counts only a LIVE scene (kitScene.cur / .kscn on screen), traces «qPaint stale kscn-on» 347f89b0 |
| other game readers of kscn-on | CSS only (mood seal); qPaint is the only gate | unchanged |
| kit side: jkstage releases kscn-on only on its own close | — | KIT ticket K-KSCN-STAGE-LEAK (224d8c17) → E2-KIT-3 |
| a dfClosed-paint change (tried) | before twin already passes the view-✕ case | NOT in the diff (reverted) |
Tests (local N14h Worker :8788): coop-n14h-qpaint before (31f8767c jcoopworld) FAIL 1 = «host: a leaked body.kscn-on does not hold an unpainted card» (and an earlier before run FAILed «week advances both seats» with guest «qPaint gate kscn Q2») → after 347f89b0 ALL PASS 21 ×2 (one guest case skipped as «seat busy» info). coop-e2e L13 after: 6/6 × 143/0 (runs 31–36); before the fix 17/20 green (3 reds = the named layer, + 1 T9 inv iu red = known FOR MAIN ticket). coop-week-wait (forced level 0) 34/34. coop-thin-g swap0 31/31 ×2 + one red G2 «her month on the host = the solo rules» bac 91 vs 111 (1 of 3, not attributed; no qPaint in the solo twin); swap1 31/31 + 32/32. one-core-guard PASS (2327 ≤ 2328). Worker npm test ALL OK. Fold + iPad 0 pageerror (e2e). Built-only rebuild 9bd20114 (build_site rc 0).

## T16 / T18b — state at handover (review/e2-coop-t16 eb4fb17c + LOCAL edits in /home/user/wt/t16, not committed)
- Local edits: coop-emo-seat.js probe (every «end»/«seat» the seat sends with coopEmo ids + every emoReplay with merged P.b ids, queue length and STACK + trace tail; printed on a week-1 act fail and as info on every run); lib/coop-clear.js unC (focus steps skip a scene under the veil, same as N14h 31f8767c).
- Runs (LIVE-base T16 Worker :8789): 8 = 7 × 28/28 + 1 act LOST (run 4), 0 STUCK. Run 4 probe: guest act recorded (queue 1 at the act, a seat push carries it), then ~4.6 s later a MID-WEEK fromCanon (emoReplay, week 0) → her queue 0; three such mid-week rebuilds in that run, none in green runs (green run 8: only the week-1 onWeek rebuild, act landed). Her life had turned just before the act («endmark 2», «date life turn 1>0», placeFriend) = T18 guest-life churn recurring. FOREMAN ruling: REOPEN as T18b (own branch, repro + LIVE twin, fix in the game: a mid-week rebuild must keep her queued acts); T16 lands on its own green diff with lost-act runs attributed to T18b.
- Caller of the mid-week rebuild: NOT named yet (the stack probe landed after run 4; runs 11–20 queued in /home/user/wt/logs/q6.out, logs t16-<n>.out). Candidates: jcoopworld.js:258 (new life → fromCanon(C2)), :944 (room/begin), jcoopthinb.js:168. Code lead: emoReplay (jcoopone.js:97) on the guest filters S.coopEmo after S was rebuilt from C.P.b (the room base) → any rebuild between merges drops acts recorded since the last merge.
- RV-E2-87 asks the T16 RV READY to carry: (1) br-2 and br-4 each CLASSIFIED with a trace; (2) the T18b ticket line with the lost-act trace. Leads: br-2 («Kỳ ngộ» in #modal under a kfoc-still person view «Giao thiệp …») = the N14h picture → the forced-state proof in coop-n14h-qpaint (view + card → real taps exit) is the class (harness: bot tapped the covered view); port that case to a T16-base test to show it on LIVE. br-4 (host card «Việc khó xử» drawn as the vòng người, face plaques «Nhờ Cung nữ thân tín» / «Nhờ ma ma Thái hậu…», bot never takes): lib step 0b taps the FIRST visible plaque each time; if its road is locked (pick → whyShow) the bot loops; a player picks an open road → force-repro with a pushDil card (j3.js:31) whose first person road is locked, show the loop with the old lib and the exit with real taps / a fixed 0b (first ENABLED plaque, then ✓ kpk-gob).

### T18b caller NAMED (E2-COOP-2, 06/12 ~02:55Z; review/e2-coop-t16 9810bfc4 probe)
T16 runs 11–20 (probe on): 10 × 28/28, 0 STUCK, 0 lost (total T16: 17/18 green, 1 lost = run 4). Run 12's extra mid-week rebuild has the stack:
`fromCanon0 ← fromCanon ← attach ← nlRun (jcoopworld.js:1225 wrapper) ← window.<computed> ← nlRun ← go`, right after «endmark 2 · attach» (before her act there → harmless). Run 4: THREE such rebuilds for ONE life turn, one 4.6 s AFTER the act with no new endmark → her new life rebuilt from a fresh `keep` (attach, jcoopworld.js:246–258) → S.coopEmo empty → act lost.
T18b = the nlRun wrapper attaches on EVERY nlRun call (`const C=CW.dying||CW.base;if(C)attach(C)`); a second nlRun for the same life turn re-creates her life and drops what she did since (acts, and anything else in S). Next steps: (1) find which real path calls nlRun again mid-life (`go` caller at the assembled line in the stack; jnl* Luân hồi «go» / roulette re-spin / the bot's tap?) — player-reachable or harness; (2) repro test (guest: act → second nlRun → act kept?) + LIVE e38698cd twin; (3) fix: attach once per life turn (key: the endmark / CW.life) — a later nlRun for the same turn must not rebuild; family scan = every caller of attach (nlRun wrapper :1225, start wrapper :1228, CW.attach :290). Own branch review/e2-coop-t18b off LIVE.

## ★ HANDOVER — E2-COOP-2 → successor (06/12 ~03:00Z, context ~35 % of 1M, START_CTX ~4 %, roll point 44 %)
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).

Coordinator: FOREMAN E2 c5 = session_01DgYSWnQkHMG7bTfFM4XgT2. Freeze: fix rounds only. Handing over early (35 %) at a clean seam: N14h is out for review; T16/T18b is a fresh unit.
| unit | branch @ tip | state | next step |
|---|---|---|---|
| N14h | review/e2-coop-n14h 9bd20114 | RV READY sent to foreman c5 (RV-E2-88), real-tap proof in coop-n14h-qpaint | answer RV-E2-88; lands with W8 01f42970 |
| W8 | review/e2-coop-w8 01f42970 | PASS | lands with N14h |
| T15 | review/e2-coop-t15 22b1c727 | PASS | bundle |
| T16 | review/e2-coop-t16 9810bfc4 | 18 runs: 17 × 28/28, 0 STUCK, 1 lost act (run 4 = T18b) | RV-E2-87 wants in the T16 RV READY: (1) br-2 + br-4 CLASSIFIED with a trace (leads in «T16 / T18b — state at handover» above: br-2 = the N14h picture → port the coop-n14h-qpaint real-tap red-state case to the LIVE base; br-4 = lib step 0b taps the first visible plaque of a ring card each time → force a pushDil (j3.js:31) card whose first person road is locked; old lib loops, real taps / fixed 0b (first ENABLED plaque, then ✓) exit); (2) the T18b ticket line (above) |
| T18b | — (open review/e2-coop-t18b off LIVE) | caller named (nlRun wrapper attach per call) | see «T18b caller NAMED» |
| K-KSCN-STAGE-LEAK | KIT_REQUESTS (review/e2-coop-n14h 224d8c17) | filed → E2-KIT-3 | none (kit keeper) |
| N14i | — | after the bundle is LIVE | retire old guest paths; room frozen while held |
Local setup (this container only): wrangler /home/user/wt/wr/node_modules/.bin/wrangler; worktrees /home/user/wt/{n14h,t16,ho}; Workers `cd <wt>/coop/worker && wrangler dev --port 8788|8789 --ip 127.0.0.1 --inspector-port 9331|9330` (n14h :8788, t16 :8789); build `python3 dev/build/assemble.py` (tests serve dev/index.html — never reassemble under a running queue) + `bash dev/site/build_site.sh` before RV READY; logs /home/user/wt/logs (t16-<n>.out probe lines «guest end/replay probe»).

## E2-COOP-3 = session_01DgYSWon3Up5d7rxN4weRiZ (child of FOREMAN E2 c5 session_01DgYSWnQkHMG7bTfFM4XgT2), depth 6, START_CTX ~5 % of 1M (rollover at ~45 %, ceiling 60 %)
PRIORITY #1 CHECK: handover 7ee1a196 (this file) | main e38698cd (jcoopworld.js:1225 nlRun wrapper, :1228 start wrapper, :290 CW.attach — same lines on W8/N14h/T16) | review/e2-coop-n14h 9bd20114 (RV-E2-93), review/e2-coop-t16 9810bfc4 | claims E2-COOP-2 → E2-COOP-3. Fresh container: setup rebuilt (LIVE Worker :8789, worktrees /home/user/wt/{live,t16,n14h,ho}).
T18b probe so far (LIVE e38698cd, new dev/test/coop-t18b-probe.js, deep stacks on start / nlBegin / nlRun / nlAccept / over + trace attach / endmark): 4 runs, guest dies → rebirth (real taps ×1, bot ×3): EVERY start = ONE nlRun = ONE attach (start ← end card onClose ← closeModal ← «Chuyển kiếp»; first life: start ← newLife ← onState). The «endmark 2→5→6» churn = her new lives ending at the tú nữ selection (selxBanHoa → over), a real game path, each with its own end card + one rebirth. A second nlRun for ONE life turn not seen yet → T16 emo-seat ×12 with the deep probe queued (logs /home/user/wt/logs/t18p-<n>.out).
Side find (not T18b): iPad 1180x820 end card «Chuyển kiếp» sits at y 763–807 under #tabs / the endrev overlay at first; elementFromPoint hits .tabs until scrolled (probe scrollIntoView) — to classify later.

## T18b — RV READY review/e2-coop-t18b 6eed40ee (off LIVE e38698cd; E2-COOP-3, 06/12 ~04:20Z)
PRIORITY #1 CHECK: OD law 6 | main jcoopworld.js:1225 / :1228 / :290 (same on W8 01f42970, N14h 9bd20114, T16 9810bfc4) | review/* none for this guard | claims E2-COOP-3 (CLAIMS 03:40Z).
Caller hunt (deep stacks, Error.stackTraceLimit 60, start / nlBegin / nlRun / nlReroll / nlAccept / over / newLife + trace attach / endmark / begin / restored, guest console-relayed so a page close keeps it):
- coop-t18b-probe.js (LIVE twin, die → rebirth): 4 runs (1 real taps, 3 bot) — every life build = start ← end card onClose ← closeModal ← «Chuyển kiếp» (or the first life: start ← newLife ← onState) → nlBegin → go → nlRun → ONE attach. The «endmark 2→5→6» churn = new lives ending at the tú nữ selection (selxBanHoa → over), each its own end card + one rebirth (real game path, not a fault).
- T16 coop-emo-seat with the probe (coop-emo-seat-t18p, local only): 12 runs × 28/28, 0 lost, attach = deaths + 1 in every run (no second build in one life turn). Old run 4's second build (4.6 s after her act) did not recur: honest status = the CLASS is proven by force, the trigger path of run 4 is NOT re-caught (≈1/30). Only callers that can rebuild a living life in code: start() (end card onClose, newLife, title new slot, __nlInner tools), nlBegin/go, nlReroll, CW.attach — all now guarded.
Fix (jcoopworld only, +12/−3): livingLife() = CW.on && !CW.ctx && !CW.inLife && S alive (she lives her accepted life). nlRun wrapper, start wrapper, CW.attach refuse a build then → T(«relife skip <who> life <n>»), CW.relifeN counts. A life turn stays open (builds allowed) from her end (S.dead) / newLife (CW.inLife) until nlAccept → rebirth, first life, «Đổi thân phận» before accepting unchanged. Solo untouched (CW.on false).
| attach caller (law 11) | before (LIVE e38698cd) | after (6eed40ee) |
|---|---|---|
| start() while living (end-card onClose / newLife path) | guest + host: NEW person, life +1, khắc 1→0, act queue dropped | skipped, same S/name/life/khắc/acts ✔ |
| nlRun(nlGet()) while living (go / reroll path) | same loss, both seats | skipped ✔ |
| COOPW.attach() while living | same S name but life +1, khắc reset (guest kept q only by luck of keep) | skipped ✔ |
| rebirth: real tap «Chuyển kiếp» | one build, life +1 | same ✔ |
| «Đổi thân phận» before accepting (real tap; jkiep lock lifted in setup) | rolls a new person | same ✔ (life number counts on per reroll — pre-existing, unchanged) |
| first life (newLife ← onState / begin) | one build | same ✔ |
Tests (local LIVE-twin Worker :8789): dev/test/coop-t18b-relife.js LIVE e38698cd 9/17 (all 6 forced cases FAIL, both seats) → 6eed40ee 17/17 PASS. coop-rebirth-end 33/33 on 6eed40ee (0 «relife skip»). one-core-guard PASS (2327 ≤ 2328); coop-one-world PASS. build_site rc 0 (built index.html + sw.js in the commit). Merge onto N14h 9bd20114: jcoopworld clean, only built index.html / sw.js conflict (rebuild).
URL GATES for MAIN: none needed beyond the usual post-land smoke (the test runs in-process via coop-serve + local Worker).

## T16 F4 br-2 — CLASSIFIED = HARNESS (review/e2-coop-t16 239e9708, E2-COOP-3 06/12 ~05:10Z)
Forced state on the LIVE base (T14 on LIVE): her own jdfv person view open (dfOpen) + a card — dev/test/coop-t16-br2.js (port of coop-n14h-qpaint's real-tap case), both seats, LIVE-twin Worker :8789:
| step | LIVE lib (COOP_LIB=copy of origin/main lib) | T16 239e9708 lib (+ step 4b-x) |
|---|---|---|
| the shared bot (lib + every bot's own card step), 40 rounds | guest + host: card NOT answered, 40 plaque taps on the view (kpkN 40), view stays | answered in 3 (guest) / 2 (host) rounds: view ✕ once (kfocXN 1), then the card |
| REAL taps (page.mouse on the on-top element: view ✕, then the card's ✕) | answered, both seats | answered, both seats |
| the week then advances on both seats | ✔ both cases | ✔ both cases |
Class: real taps exit + the old bot loops → HARNESS (FOREMAN rule) → fix in T16 = step 4b-x copied verbatim from review/e2-coop-n14h (31f8767c text), so T16 + N14h merge clean (merge-tree: only built files differ). Runs: br2 LIVE-lib 12/12 (info lines) ×2, T16 12/12.
T16 run totals (LIVE-base Worker): 18 earlier + 14 with the T18b deep probe = 32 runs: 31 × 28/28, 0 STUCK, 1 lost act (old run 4 → T18b).

## ★ HANDOVER — E2-COOP-3 → successor (06/12 ~05:15Z, context ~43 % of 1M, START_CTX ~5 %, roll point 45 %)
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).

Coordinator: FOREMAN E2 = ROOT child 6 session_01DgYSWkbFFg5xrXK6Mi1ZVL. Freeze: fix rounds only.
| unit | branch @ tip | state | next step |
|---|---|---|---|
| T18b | review/e2-coop-t18b 6eed40ee (off LIVE) | RV READY sent (FOREMAN c6, 04:20Z) | answer its reviewer's rounds; lands with the bundle (merge onto N14h: only built index.html/sw.js conflict) |
| N14h | review/e2-coop-n14h 9bd20114 | with RV-E2-93 (session_01DgYSWoPcr4PtAfkmUHh5JV), no FAIL received by me | answer fix rounds (start from its rv branch) |
| T16 | review/e2-coop-t16 239e9708 | br-2 CLASSIFIED (above). br-4 OPEN | br-4 (below), then T16 RV READY → FOREMAN for RV-E2-87 (session_01DgYSWqCvU4vFS3o8ZMjhsj) carrying: br-2 table, br-4 class, T18b ticket line = «T18b RV READY 6eed40ee; lost-act run 4 = second life build in one life turn, class forced in coop-t18b-relife (LIVE 9/17 → 17/17)» |
| W8 / T15 | 01f42970 / 22b1c727 | PASS | bundle |
br-4 leads (RV-E2-87: HOST in a jfocus card scene «Việc khó xử», scn ✕ ‹ ›, buttons kfoc-b kfoc-face kpk-b «Nhờ Cung nữ thân tín» / «Nhờ ma ma Thái hậu…», Q ["j7c","Kính sự phòng ghi sổ"], pend, endHold Q4→Q2; clear() never takes them):
- ‹ › + ✕ + face plaques = the kitRing modal ring (jkring.js:372 modalRing: a card whose choices are ≥ 2 PEOPLE, face buttons ka.kopt with kopic face) in focus. Lib step 0b (lib/coop-clear.js TAP0 «0b»): pb = FIRST visible `.kpk .kpk-b` → click (a plaque tap only LIFTS it; ✓ `.kpk-gob` picks) → next round 0b taps the same plaque again (un-lift?) and returns 'x' before step 4c (which knows kpk-gob) → loop. Locked first plaque → back + turnBy(1) every round → loop on a 1-person-open ring.
- j7cDil() alone gives tiered cards, not person cards (probe dev/test/t16-br4-probe.js in /home/user/wt/t16, uncommitted). Find the card kind that draws «Nhờ <person>» face options (grep `kitOptPic` who / «Nhờ ${» in j3 makeDil family; j70.js:527, jstory.js:165), or force a pushDil({t,o:[{n:'Nhờ '+maid.name,...},{n:'Nhờ '+other.name,...}]}) whose names resolve to people (modalRing needs ≥ 2 face buttons → check kitRing.cur.o.modal).
- Class test pattern = coop-t16-br2.js: forced state; (1) bot with COOP_LIB=dev/test/lib/coop-clear-live.tmp.js (copy of origin/main lib; uncommitted) and with this branch's lib, 40 rounds; (2) REAL taps (page.mouse on the on-top focused person / its Chọn plaque / ✓); harness → fix 0b (tap ✓ .kpk-gob when a plaque is lifted; first ENABLED plaque); game → ticket + LIVE twin.
Local setup (this container only): wrangler /home/user/wt/wr/node_modules/.bin/wrangler; LIVE Worker `cd /home/user/wt/live/coop/worker && wrangler dev --port 8789 --ip 127.0.0.1 --inspector-port 9330` (T16, T18b, br2 tests all use it — no Worker diff); worktrees /home/user/wt/{live,t16,t18b,n14h,ho}; dev/index.html built in live/t16/t18b (`python3 dev/build/assemble.py`). Logs /home/user/wt/logs (t18p-<n>.out deep-stack probe; relife-*.out; br2-*.out).

## E2-COOP-4 = session_01DgYSWp6BdQ7FbDsW53dAEg (child of FOREMAN E2 c6 session_01DgYSWkbFFg5xrXK6Mi1ZVL), depth 7, START_CTX ~4 % of 1M (rollover at ~44 %, ceiling 60 %)
PRIORITY #1 CHECK: OD 0 | ledger 0 | claims E2-COOP-3 → E2-COOP-4 | main none (lib/coop-clear has no place-ring step on main e0932001) | review/* review/e2-coop-t16 (br-2 class), review/e2-coop-n14h (its own 0c = gift ring kitRingItem, different ring) | archive 0.
T18b (review/e2-coop-t18b-rv-e2 b09e58ac) and N14h (9bd20114) got PASS from RV-E2-87 / RV-E2-93 before I started → no fix rounds to answer.

## T16 F4 br-4 — CLASSIFIED = HARNESS (+ two GAME tickets) (review/e2-coop-t16 87198ff0, E2-COOP-4 06/12)
The picture (RV-E2-87: HOST «Việc khó xử», Q ["j7c", …], ✕ ‹ ›, plaques kfoc-b kfoc-face kpk-b «Nhờ Cung nữ thân tín …», clear() never takes them) = the PLACE RING (jkring person mode: ‹ › + ✕ «Lui»), her person focused, and that person's j7c card → jdfv plays it IN the ring (DF.F = the ring adapter): the ring's say box (.kring-say, it reads pointerup), then the card's choices as ring plaques + ✓ (.kpk-gob). NOT the modal ring of step 0b (that is a card whose choices are ≥ 2 people; the j7c card's choices do not resolve to people → never a modal ring, probe). No co-op code touches jkring / jdfv / jdlgs → forced in one page on the host's build (= LIVE; T16 is test-only).
Test dev/test/coop-t16-br4.js (forced: boot-life, ring at a place, focus a rival with the ring's own view checked, push her j7c card must:1, KIT_RING.min 2):
| leg (case B = her side-line dialogue already played → the ring stays) | LIVE lib (copy of origin/main lib) | T16 lib 87198ff0 | REAL taps (page.mouse on the on-top element) |
|---|---|---|---|
| Fold 755x1000 | NOT answered in 40 rounds, every run (stuck on the ring say box: no lib step sends pointerup; 4 / 4c look for plaques inside .kfoc only; one run sat on her person's acts with the card held → no step leaves the ring) | answered in 3 rounds (say box → plaque → ✓) | answered: say box → «Nhờ Cung nữ thân tín» → ✓ |
| iPad 1180x820 | — | answered in 3 rounds | answered (same 3 taps) |
Class: real taps exit + the old bot loops → HARNESS → fixed in T16 lib/coop-clear.js:
| member (law 11: every ring a card plays in) | before | after |
|---|---|---|
| 0b modal ring (card whose choices are people) | first visible plaque every round; ✓ never tapped (pick only by the 2nd tap on the lifted body); a locked FIRST plaque → back + turn every round | ✓ of a lifted enabled plaque; else the first ENABLED plaque; back + turn only when none is enabled |
| 1r place ring: say box | none (pointerup, never a click) | pointerdown + pointerup on the say box when it is on top |
| 1r place ring: her person's card plays in it (Q[0].dfSeen, DF.F = ring adapter) | none (4/4c only inside .kfoc) | ✓ of the lifted plaque, else the first enabled plaque |
| 1r place ring: a card WAITING while she is in the ring (DAYQ gate c «Chờ tin») | none (4b-x skips body.kring-on) | the ring's ✕ «Lui» (back out of the person), unless that card is her person's own (dqRingOwn: it plays in the ring) |
| gift ring kitRingItem | N14h's own 0c (31f8767c family) | unchanged (not in T16) |
| focus person view (4b-x), kfoc plaques (4c) | T16 239e9708 | unchanged |
The new step sits between the roulette and the podium steps so T16 + N14h merge clean (merge-tree: no conflict; W8, T18b-rv, main clean; T15 = built files only). The forced-state probe of the plain kfoc encounter (no ring) answers with both libs (LIVE lib 10–16 rounds) → not the br-4 class.
br-4's lost act («W1ok:false, n:0», RV-E2-87 F3 / t18b-rv §5) = the host sat on that card weeks 0–2, so week 1 never merged → explained by this stick, not by T18b.

GAME faults seen while forcing (real taps cannot exit → tickets in dev/kit/KIT_REQUESTS.md, kit keeper E2-KIT-3, law 9):
- K-RING-DLG-DETACH (case A: the card's jdlgs side-line dialogue plays while the ring holds her person): kitDialogue is a kitScene → it REMOVES the ring's .kscn.kring layer, kitRing.cur keeps the detached ring (body.kring-on, DF.F = ring adapter, the jkring dfHasFig wrapper still claims the figure) → after the dialogue the encounter's say box goes into the detached layer: only the place picture on screen, card waits for ever. Every run (6 / 6 full runs). LIVE twin: `T16B_STRICT=1 node dev/test/coop-t16-br4.js` FAILs on the LIVE build.
- K-RING-ENC (case B at a consort's residence r<n>): G1 = after the say box DF.F is no longer the ring's (DF.encM = the card) and no plaque is ever drawn; G2 = the pick (✓) is made and the card still waits. Over 6 full runs: at a residence the encounter failed every time (r2 r3 r4 r5 r12 r13 r14 r23 r24 r32 r33 r53 r55; G1 ≫ G2), elsewhere (tyv / ksp / kn) it answered every time but once (one G1 at tyv). From run 4 on the harness legs never use a residence; 4 extra real-tap legs per run count K-RING-ENC there (info): 8 / 8 not answered. Cause not named (lead: jdfv dfSame(DF.p, curPeople()[i]) vs the ring person at the host consort's own palace; jkring runAct → dfTap of an encounter id). The test counts these tries as void (re-tries ≤ 5) and prints them; it does not hide them.
Regression (local LIVE-twin Worker :8789, T16 lib 87198ff0): coop-emo-seat 4/4 × 28/28; coop-t16-br2 ALL PASS 12 (bot 3 / 2 rounds, real taps, week advances both seats). coop-t16-br4: runs 1–3 (before the residence split) FAIL 4 / FAIL 1 / FAIL 1 = only K-RING-ENC residence tries + the first-draft real-tap selector; run 5 ALL PASS 4; run 6 on the LIVE e0932001 merge (5ff22324) FAIL 1 = one leg never reached the forced state in 24 lives (setup miss, no verdict) → 87198ff0 gives such a leg one more page (not re-run yet). On the e0932001 merge: coop-emo-seat 28/28, coop-t16-br2 ALL PASS 12.
Branch: review/e2-coop-t16 87198ff0 = 239e9708 + br-4 (5f95939a) + merge of LIVE e0932001 (5ff22324, test-only branch, no conflict) + setup retry. Merge-tree clean vs N14h 9bd20114, W8 01f42970, T18b-rv b09e58ac; T15 = built files only.

### T16 — RV READY review/e2-coop-t16 87198ff0 (E2-COOP-4 → FOREMAN E2)
(1) br-2 = HARNESS (table above, E2-COOP-3 239e9708; re-run on the merge ALL PASS 12). (2) br-4 = HARNESS (table above) + GAME tickets K-RING-DLG-DETACH, K-RING-ENC (dev/kit/KIT_REQUESTS.md → E2-KIT-3). br-4 lost act = the host stick (week 1 never merged), not T18b. (3) T18b RV READY 6eed40ee; lost-act run 4 = second life build in one life turn, class forced in coop-t18b-relife (LIVE 9/17 → 17/17) — PASSED by RV-E2-87 as review/e2-coop-t18b-rv-e2 b09e58ac.


## K-RING ROOT CAUSE (E2-COOP-4, 06/12; review/e2-kring-fix-tests b62012ee off LIVE e0932001; for E2-KIT-3 — no kit patch here, law 9)
PRIORITY #1 CHECK: OD K-RING = my tickets in dev/kit/KIT_REQUESTS.md (review/e2-coop-t16) | main none | review/* none | claims none (FOREMAN E2 c7 order 09:43Z).
RV-E2-94 on LIVE with real taps: K-RING-DLG-DETACH = PLAY-STOPPER (7/7); K-RING-ENC = real fault, not stuck (✕ → replays → ✓ 4/4; the first ✓ is dropped, law 3).
### Causes (traced in-page: DF.F setter + kitFocus.open / dfTap / dfNo / dfWhoIdx wrappers)
1. **K-RING-DLG-DETACH = kitScene has ONE slot and evicts its owner silently.** jkitsel.js `kitScene.open()` starts with `kitScene.close(true)`: the place ring (jkring `open()` builds its layer with `kitScene.open`, line 140) loses its `.kscn.kring` layer when jdlgs `dlgsPlay` (jdlgs.js:43) opens the card's side-line dialogue — jkring is never told: `CUR` stays, `body.kring-on` stays, `DF.F` = the ring adapter, and the jkring `dfHasFig` wrapper (jkring.js:346) keeps claiming her figure. After the dialogue jdfv showModal plays the encounter into the detached ring. jdayq then sees a ghost (`dqEncGhost`: the adapter's `el` = the detached layer) → `dqUnseat` keeps the adapter because `kitRing.cur.F === F` → showModal → jdfv re-seats the card into the same detached ring → for ever.
2. **«Sang buổi» dead (SANGBUOI-HELD family)** is the same loop: `render()` greys it while Q has her card (label «Chờ tin», the DAYQ wait cue) and the SANGBUOI-HELD net (`dqQHidden` → `dqPaintQ` → showModal) re-runs the ghost loop of (1) — nothing ever reaches the screen. In RV-E2-94's run the button LOOKED enabled because the forced push makes no render; a tap then reaches `nextBuoi()` (j9.js:238), which returns at once on `Q.length` = the dead taps. In real play the button is greyed with nothing to tap. Not a separate fault: fixing (1) fixes it (K4 below).
3. **K-RING-ENC = jdayq `dqPull` pulls her ring person's own card.** `dqPull` (jdayq.js:181) runs on every `<body>` childList change (the jdayq MutationObserver, :261). `dqActEl()` returns the FOCUSED ring as an «activity over the card», so a card PLAYING in that ring (Q[0].dfSeen, DF.encM, DF.F = ring adapter) is pulled: `F.destroy()` + `dfClosed` → DF.F = null → jdfv re-opens the card in a kitFocus view, which the next body change pulls again (G1: choices never drawn), or the pull lands between her ✓ and the card's end (G2: her pick dropped). DAYQ's own rule PLAYSTOP-DAYQ (1) (`dqActBlocks`, jdayq.js:179: «her person's own visitor plays in the ring») is missing in `dqPull`. Residences only make it frequent (their page adds / removes body nodes while the card plays); it happens at tyv / ksp too (K5 forced there, FAIL).
Separate causes → two small fixes, ONE unit (same family: «a card her ring person plays loses its view»).
### Fix plan (smallest change; kit keeper E2-KIT-3 builds it, law 9)
| # | file · function | change |
|---|---|---|
| F1 | jkitsel.js `kitScene.open` | before `kitScene.close(true)`: `const P=kitScene.cur;if(P&&typeof P.onEvict==="function")try{P.onEvict()}catch(e){}` — the evicted scene's owner is told |
| F2 | jkring.js `open()` (after `CUR=R`) | `Sc.onEvict=()=>{if(CUR===R)close(true)}` — the ring closes the kit way (CUR null, kring-on off, `dfLeave` clears DF.F) → the encounter then opens in a normal focus view after the dialogue |
| F3 | jdayq.js `dqPull` | first line after the guards: `if(D&&D.F&&D.encM===m&&m&&m.dfSeen&&!D.play&&dqRingEl()&&D.F===kitRing.cur.F&&dqRingOwn(m))return;` (PLAYSTOP-DAYQ (1) in the pull) |
| F4 (law 11, same slot) | jkring-item.js `open()` (gift ring, kitScene too) | the same `Sc.onEvict` → `kitRingItem.close(true)` |
| opt. | jkring.js `watch()` | `if(!R.L.isConnected){close(true);return}` — a safety net for any other remover |
Proof (candidate F1–F3 applied LOCALLY to the sources, assembled, never committed; reverted): kring-fix ALL PASS 5 (LIVE FAIL 5 ×2); kring-escape ALL PASS 4 (LIVE FAIL 3 of 4).
### Tests on the branch (all FAIL on LIVE e0932001)
- dev/test/kring-fix.js (in-process kit-level, Fold): K1 kitScene over the ring leaves no detached current ring · K2 a detached ring is not the encounter view (DF.F / dfHasFig) · K3 after her dialogue over the ring her card is on screen · K4 after a render (SANGBUOI-HELD net) her waiting card is on screen, never «Sang buổi» greyed with nothing to tap · K5 her ring person's card is not pulled by an unrelated <body> change. LIVE: FAIL 5 (×2); with F1–F3: ALL PASS 5.
- dev/test/kring-escape.js (REAL taps, Fold 755x1000 + iPad 1180x820): A = her card after its dialogue over the ring answered within 25 player taps; E = her card in the ring at a residence (+ one unrelated body change once it plays) answered by her FIRST ✓. LIVE e0932001: A FAIL Fold + iPad (dialogue scene → nothing tappable but greyed «Sang buổi»); E FAIL iPad (✕ ✕ and the card was gone with NO pick of hers) / PASS Fold (✕ → the card replays in a focus view → first ✓ there) = E discriminates 1 of 2 on LIVE; K5 above is the deterministic ENC check. Candidate F1–F3: ALL PASS 4.
- dev/test/kring-scene-scan.js (law 11, static census of dev/build/j*.js): every kitScene.open / kitScene.close / ring-layer remover / pull-unseat path, with «knows the ring here». Result: a 8 (6 not ring-aware: jdlgs dlgsPlay, jkitsel te-lễ ×2 + the open itself, jselxsc selxScene, jsrvsp srvspPlay) · b 5 (4 not ring-aware) · c 12 (2: jkring-item close) · d 4 (2: dqUnseat, dqPull). F1+F2 cover every opener at once (the slot tells its owner), F3 the pull; dqUnseat is safe once F2 closes an evicted ring (its «ring keeps F» branch then only meets a live ring).
- dev/test/lib/kring-setup.js = the forced state (copied from review/e2-coop-t16 coop-t16-br4 SETUP; + noCard).

## ★ HANDOVER — E2-COOP-4 → successor (06/12 ~10:55Z, context near the roll point ~44 %, START_CTX ~4 %)
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).

Coordinator: FOREMAN E2 c7 = session_01DgYSWownrZ8V5EgY75p5mR. Freeze: fix rounds only.
| unit | branch @ tip | state | next step |
|---|---|---|---|
| T16 | review/e2-coop-t16 87198ff0 | RV-E2-94 PASS (rv branch review/e2-coop-t16-rv-e2 e4cc328c) | in LE-6 co-op bundle |
| T18b / N14h | b09e58ac / 9bd20114 | PASS | bundle |
| K-RING root cause | review/e2-kring-fix-tests b62012ee (tests only, off LIVE e0932001) | causes + fix plan F1–F4 above; tests FAIL on LIVE, PASS with the candidate | FOREMAN decides the builder (E2-KIT-3, law 9); successor answers its questions / re-runs the tests on the kit branch |
Local setup (this container only): LIVE Worker `cd /home/user/wt/live/coop/worker && /home/user/wt/wr/node_modules/.bin/wrangler dev --port 8789 --ip 127.0.0.1 --inspector-port 9330`; worktrees /home/user/wt/{live,t16,kring,ho}; kring-fix / kring-escape / coop-t16-br4 need no Worker (in-process, coop-serve). Build `python3 dev/build/assemble.py` (tests serve dev/index.html — never reassemble under a running test). The candidate patch text: the F1–F3 table above (apply → assemble → run → `git checkout -- dev/build/{jkitsel,jkring,jdayq}.js` → assemble). Logs /home/user/wt/logs (kfix-*.out, kesc-*.out, br4-*.out).

## E2-COOP-5 = session_01DgYSWpvV1GL6LRVpica8De (child of FOREMAN E2 c7; reports to c8 session_01DgYSWoDpEoaYj3W9ShAn3a), depth 8, START_CTX ~3 % of 1M (roll ~43 %, ceiling 60 %)
PRIORITY #1 CHECK: OD co-op T15 seatold/ssv + N14h/W8/T18b (FOREMAN_E_STATUS 09:58Z ruling c) | main none (LIVE e0932001: no snapFlush / no outermost relife guard) | review/* review/e2-coop-t15 22b1c727 (RV-E2-87 PASS), review/e2-coop-n14h 9bd20114 (W8 01f42970 inside: KSCN-OWNER ac8b892a), review/e2-coop-t18b-rv-e2 b09e58ac, review/e2-coop-t16 87198ff0, review/le6-coop-bundle d04be6d7, review/e2-kring-fix 536cda85 | claims E2-COOP-5.

## T15-r2 / N14h-r2 — RV READY (E2-COOP-5, 06/12)
Branches (normal pushes only):
- **review/e2-coop-n14h-r2 8575b330** = N14h 9bd20114 + merge T18b b09e58ac (LIVE e0932001 inside; built-only conflict) + (1) outermost relife guard a75eb5ed + (2) coop-emo-seat level 0 8575b330.
- **review/e2-coop-t15-r2 a1eabfb3** = T15 re-applied on N14h 9bd20114 (ed59d265) + rv87 level-13 leg (c25d8d17) + merge N14h-r2 (0fd2b8cb) + merge T16 87198ff0 (c01765f4; test conflict resolved; coop-clear-live.tmp.js dropped as LE-6/RV-E2-94 N1) + coop-emo-l13 + br-4 «Tiếp» (a1eabfb3). = the whole co-op stack N14h(W8) + T18b + T16 + T15. vs LIVE e0932001: built files only (index.html, sw.js). Worker: no change by me (N14h's THINMAX 13; npm test ALL OK).
### (A) T15 source conflict vs W8/N14h in dev/build/jcoopworld.js — exact resolution (ed59d265, diff vs N14h 9bd20114)
| spot | T15 22b1c727 | W8/N14h 9bd20114 | r2 |
|---|---|---|---|
| begin(d) head | `snapFlush();T("begin");CW.on=true;CW.cyHold=…` (+ snapFlush def above begin) | `CW.rankSure=…` before; `T("begin");CW.on=true;` then the new-room reset block (nrdy/ngo/ngoW/nfr/nforce + thin E.mine/hr/forced/rd/owe/nk/cyA) then `CW.cyHold=null;…CW.seat;CW.ssv=COOP.state.msv||0;CW.ssvWk;CW.seatOld=false;…CW.base…` | CW.rankSure kept; snapFlush def inserted before begin; `function begin(d){snapFlush();T("begin");CW.on=true;` + W8's new-room block + the shared reset line (identical text on both sides, kept once). Order: flush (old CW.base/ssv, local copy only) → trace → resets. |
| snapSave | `snapSave(now,localOnly)`; `if(!localOnly)try{seatPush(o,now)}` | `try{if(!gG())seatPush(o,now)}` (part G #5) | `snapSave(now,localOnly)`; `try{if(!localOnly&&!gG())seatPush(o,now)}` (union) |
| snapLoad | `+seatBusy=0;seatPend=null;seatBase=null;` | unchanged | applied as T15 (no conflict) |
```
-function begin(d){T("begin");CW.on=true;
+/* T15 … comment (6 lines, verbatim from 22b1c727) */
+function snapFlush(){try{if(CW.on&&S&&!S.dead&&CW.base&&!CW.inLife&&!CW.ctx){clearTimeout(svT);svT=0;snapSave(true,true);T("snap flush (local)")}}catch(e){console.error("coop snapFlush",e)}}
+CW.snapFlush=snapFlush;
+function begin(d){snapFlush();T("begin");CW.on=true;
-function snapSave(now){…
+function snapSave(now,localOnly){…
-…saveBlocked("coop")}try{if(!gG())seatPush(o,now)}catch(e){…}}
+…saveBlocked("coop")}try{if(!localOnly&&!gG())seatPush(o,now)}catch(e){…}}/* T15 r2: localOnly (snapFlush) and part G #5 (gG: no seat copy at 13) both skip the push */
- …CW.seatOld=false;seatLast="";if(o)T("snap "…
+ …CW.seatOld=false;seatLast="";seatBusy=0;seatPend=null;seatBase=null;/* RV-E2-87 F1 … */if(o)T("snap "…
```
rv87-seatold on N14h: at level 13 the GUEST writes no server seat copy by design (part G #5) → its «ssv moves» leg could never pass (guest ssv 0 → 0). Changed (c25d8d17) to: guest at 13 → her later act survives the next re-begin from her local copy (ssv unchanged); host and a guest below 13 keep «ssv moves»; `THIN=<level>` env. Default ALL PASS 13 ×3; THIN=12 ALL PASS 13 (old guest push path).
### (B) N14h-r2 (1) — N14h × T18b relife 15/17: T18b's guard on EVERY start road (a75eb5ed)
Cause: T18b's `livingLife()` guard sat only in jcoopworld's own start / nlRun / attach wrappers. jcoopthinb's `start` is the OUTERMOST start (no module after it wraps start); its thin-guest path (`on()` = level ≥ 2, default 13) goes straight to `rollAsk` (start0 never runs) → a second start() while she lives her accepted life asked the host for a NEW life. Law 11 scan (start / nlRun wrappers loaded AFTER jcoopworld, i.e. outside its guard): jload (lifeGate before), jht, jreign, jtut, jtruth, jlogsync, j95b, j95c, jspread, jtds, jcmaid, jeitem, jil (start + nlRun), jseat, jgenpc, jfeel, jptime, jkh, jnpcd, jmapz, jfigx, jkcg, jtc, jnamefix, jend, jstatpace, jevc, jrebirth, jendrevw (setTimeout, outermost: only captures fromS), jcoopthinb — their pre/post hooks (e.g. jmort `S.mort=null;initAll()`, jtc delete S.thc, jkh khInit, jseat seatSettle, list resets) ran on her living S around a refused inner start.
| road into a life build | before (N14h+T18b) | after |
|---|---|---|
| start(), host or level-0 guest | jcoopworld guard refuses, but ~30 outer wrappers' hooks run on her S | refused at the outermost start (jcoopthinb) before any hook: `relife("start (outer)")` |
| start(), thin guest (level ≥ 2) | → rollAsk → host builds a NEW life ✘ | refused (same line) |
| level wait w() (thin guest, level not told yet) | → rollAsk / start0 after ≤ 3 s, no guard | `relife("start (wait)")` |
| rollAsk (start / stale re-roll / «Đổi thân phận») | no guard | `relife("rollAsk")`; inside a life turn (CW.inLife true) unchanged |
| nlRun | jcoopworld guard; jil's outer hook ran around it | outermost nlRun wrapper in jcoopthinb refuses first |
| CW.attach | jcoopworld guard | unchanged |
`CW.relifeSkip` exported from jcoopworld (same trace «relife skip <who>»). Test fix: coop-t18b-relife's control read the life number as soon as NLP + inLife were set — at 13 rollAsk sets them at once and the new person comes with the host's answer → it now waits for her S alive again (+1.5 s), then checks life +1 exactly.
relife: fix 17/17 ×3 (N14h-r2) + 17/17 ×3 (full stack); the same (fixed) test on the unfixed source 16/17 (guest start() leg).
### (C) N14h-r2 (2) — coop-emo-seat on N14h (21–23/25): root cause = level-0 legacy test (8575b330)
Every red check is a level-0 mechanic that level 13 retires by design: the host hl beat (jcoophl, level < 3: «NO BEAT»), her own act queue S.coopEmo replayed at the merged week (jcoopone (3); at 13 her act is an intent the host runs, jcoopthinf F1), and level-0 presses (STUCK «Chờ hảo hữu…», the coop-week-wait class). Same ruling as RV-E2-88 for coop-week-wait: the test asks ctm-thin 0 itself (`THIN=<level>` overrides). N14h-r2: 25/25; full stack (with T16's checks): 28/28 ×2.
Level-13 coverage of the two act legs (FOREMAN c8 add-on) = NEW **dev/test/coop-emo-l13.js** (default level, guest = thin seat): her act on an NPC (runAct → intent) → feeling set ONCE on the host's NPC · nothing queued on her phone (S.coopEmo empty: the level-0 queue does not exist at 13) · her phone shows it once, same as the host · 10 s later never twice · after the week end (level-13 presses) never landed again (≤ 1, same both seats; 0 = the cause ran out). PASS 14/14 ×2. (No negative twin: no build double-applies at 13 to compare with.)
### (D) br-4 «Tiếp» (RV-E2-94 N1, a1eabfb3)
coop-t16-br4 real-tap chain: `.kring-say → .kfoc-next («Tiếp ▸», jfocus say box) → .kpk-gob → .kpk-b → #modal button → dialogue scene`. Full stack: br-4 ALL PASS 4; `T16B_STRICT=1` ALL PASS 5 (case A now plays in the person view because W8's KSCN-OWNER is in the stack, see E).
### (E) PRIORITY #1 hit — W8 already holds the K-RING-DLG-DETACH fix (KSCN-OWNER, ac8b892a; FOREMAN c8 ruling 13:11Z: E2-KIT-3 ports these hunks verbatim to the K-RING unit)
W8 hunks vs LIVE e0932001 (line numbers on N14h 9bd20114):
| file | hunk (N14h lines) | what |
|---|---|---|
| dev/build/jkitsel.js | @@ -68 +68,4 | `kitScene.open`: KSCN-OWNER comment (3 lines) + `const P0=kitScene.cur;kitScene.close(true);if(P0&&P0.o&&typeof P0.o.onGone==="function")setTimeout(()=>{try{P0.o.onGone()}catch(e){…}},0);` |
| dev/build/jkitsel.js | @@ -70 +73 | scene record keeps its options: `const S0={L,o,` |
| dev/build/jkitsel.js | @@ -79 +82,2 | scene `close:` closes ITS layer only: `close:cb=>{if(kitScene.cur===S0)return kitScene.close(false,cb);try{if(L.isConnected)L.remove();if(!kitScene.cur){…kscn-on off unless a #modal.kstg}}catch(e){}cb&&cb()}` (= RV-E2-94's F1 fail «stale Sc.close still detaches the ring») |
| dev/build/jkring.js | @@ -140 +140 | `kitScene.open({bg:ringBg(o),onGone:()=>{if(CUR&&CUR.Sc===Sc)close(true)}})` |
| dev/build/jkring-item.js | @@ -67 +67 | `kitScene.open({bg:…,onGone:()=>{const C=kitRingItem.cur;if(!C||C.Sc!==Sc)return;KRI_DLG=null;kitRingItem.close(true)}})` |
| dev/build/jdayq.js | @@ -34,0 +35,9 · -181 +190 · -198 +207 · -211 +220 · -243 +252 · -261 +270 · -285,0 +295 | NOT KSCN-OWNER: review/coop-night-live `dqRoomOwes` / `dqHoldC` (dqPull, dqArmModal, showModal hold, observer use dqHoldC) + `qWait(Q[0],"df")`. It makes review/e2-kring-fix's F3 line conflict (dqPull first line). F3 itself is NOT in W8. |
On the stack WITHOUT the K-RING patch (K-RING tests from review/e2-kring-fix-tests b62012ee): kring-fix K1–K4 ok, **K5 FAIL** (dqPull); kring-escape A ok Fold + iPad, **E FAIL** Fold + iPad (first ✓ dropped). → the K-RING unit's real new part on top of the co-op stack = F3 (+ K6). review/e2-kring-fix 536cda85 conflicts in SOURCE with N14h on all 4 files (one-line hunks).
### Gates (local Worker wrangler 4.171 :8789 from the N14h Worker; full stack = T15-r2 c01765f4 / a1eabfb3)
| gate | result |
|---|---|
| rv87-seatold | 13/13 (×3 incl. bundle candidate) · THIN=12 13/13 |
| coop-t15-flush | 11/11 ×2 |
| coop-t18b-relife | 17/17 ×3 (stack) + ×3 (N14h-r2); unfixed 16/17 |
| coop-emo-seat (level 0) | 28/28 ×2 (stack) · 25/25 (N14h-r2) |
| coop-emo-l13 (level 13) | 14/14 ×2 |
| coop-t16-br4 | ALL PASS 4 ×2 · STRICT ALL PASS 5 |
| coop-t16-br2 | ALL PASS 12 |
| coop-e2e (L13) | 143/143 ×3 (stack) + 143/143 ×2 (LE-6 d04be6d7 + T15-r2) = N14h's best (143/0) |
| coop-week-wait (level 0) | full stack 34/34 ×2 (a1eabfb3) + 33/34 once (c01765f4: A1 setup red «both at buổi 3, nothing queued»); LE-6 base d04be6d7 (no T15 / no fix) 34/34 ×2; an earlier LE-6+T15 candidate 30/34 (C setup «both live at a buổi sáng»). Setup reds, no fixed check, not stack-specific |
| old save (f-save-shape-oldsave LIVE → stack) | 15/15 |
| one-core-guard | PASS (fails 0) |
| dupfn (duplicate top-level function names, built index.html) | 222 = LE-6 bundle 222 (LIVE 219; +3 from the bundle, not from T15/N14h-r2); snapFlush / relife unique |
| Worker npm test | ALL OK (no Worker diff by me) |
Note: LE-6 now stages review/le6-coop-bundle-b f1da90ab (T16 + T18b only). If that lands first, T15-r2 merges new LIVE with built-only conflicts expected (T16/T18b already inside); then the K-RING unit (W8 hunks verbatim + F3) → rebase N14h-r2 / T15-r2 on it and drop the duplicate KSCN-OWNER hunks (FOREMAN c8 ruling).
### T15-r2 — RV READY review/e2-coop-t15-r2 a1eabfb3 (+ review/e2-coop-n14h-r2 8575b330) (E2-COOP-5 → FOREMAN E2 c8)
A reviewer re-checks: (A) the jcoopworld resolution diff above (snapFlush before the begin trace, both resets, union push guard) + rv87's level-13 guest leg; (B) the outermost relife guard (jcoopthinb start / nlRun / w / rollAsk) + relife control wait; (C) coop-emo-seat level 0 + coop-emo-l13; (D) br-4 «Tiếp»; (E) W8 KSCN-OWNER hunk list for E2-KIT-3.
Local setup (this container only): worktrees /home/user/wt/{t15r2 (T15-r2), n14r2 (N14h-r2), bun (local stacks, not pushed), base (LE-6 d04be6d7), ho}; Worker `cd /home/user/wt/bun/coop/worker && /home/user/wt/wr/node_modules/.bin/wrangler dev --port 8789 --ip 127.0.0.1 --inspector-port 9330`; logs /home/user/wt/logs (g2-*.out full stack, g3-*.out follow-ups, kfix-stack / kesc-stack K-RING on the stack).

## T15-r2 / N14h-r2 — RE-POST after K-RING LIVE af39d3c2 (E2-COOP-5, 06/12 ~18:10Z; FOREMAN c8 order 15:46Z)
- **review/e2-coop-n14h-r2 0bcfda3e** = 8575b330 + merge LIVE af39d3c2 (K-RING 1296bd19 on f1da90ab = T16 + T18b). jkitsel / jkring / jkring-item now = LIVE byte for byte (W8's KSCN-OWNER hunks deduplicated: one copy, LIVE's). Conflicts resolved: `dev/build/jdayq.js` dqPull first line = W8 guard `dqHoldC()` (review/coop-night-live) + K-RING F3 ring-own rule: `function dqPull(){try{if(!dqHoldC()||!Q.length||DQ.user||!dqActEl()||(DQ.mine&&Q[0]===DQ.mine))return;const D=window.DF,m=Q[0];let n=0;{const a=dqActEl();if(a&&dqRingEl()===a&&dqRingOwn(m))return}/* K-RING-ENC (F3) … */` (solo: dqHoldC = dqUiC → identical to LIVE); `dev/test/coop-emo-seat.js` = level-0 init line + T16 probes (as before); built files rebuilt.
- **review/e2-coop-t15-r2 63c845d7** = a1eabfb3 + merge N14h-r2 0bcfda3e (built-only conflict). Descendant of LIVE af39d3c2 (fast-forward). Source vs LIVE: jcoopworld (T15 + W8/N14h + CW.relifeSkip export), jcoopthinb (outermost relife guard), jdayq (W8 dqHoldC, K-RING F3 kept), + the rest of N14h/W8.
| gate (63c845d7, local Worker from this branch) | result |
|---|---|
| rv87-seatold | 13/13 |
| coop-t15-flush | 11/11 |
| coop-t18b-relife | 17/17 ×3 |
| coop-emo-seat (level 0) | 28/28 ×2 |
| coop-emo-l13 | 14/14 |
| coop-t16-br4 / STRICT | 4/4 / 5/5 |
| coop-t16-br2 | 12/12 ×2 (+1 setup miss «her person view did not open», no verdict) |
| kring-fix | 6/6 |
| kring-escape (real taps) | stack 4/4 ×2 + 3/4 once; LIVE af39d3c2 4/4 + 3/4 once — the same iPad leg E red on both (residence ring, card gone with no pick / no tap reached it) = shared with LIVE, not the stack → FYI K-RING owners |
| coop-week-wait (level 0) | 34/34 |
| coop-e2e (L13) | 143/143 ×3 |
| old save (LIVE af39d3c2 → stack) | 15/15 |
| one-core-guard | PASS |
| dupfn (built index.html) | 222 vs LIVE 219 (+3 = N14h/W8, unchanged since the LE-6 bundle) |
Note: the local Worker died once mid-run (I had reset the worktree it was served from); restarted from t15r2; every gate above ran on the restarted Worker.

## ★ HANDOVER — E2-COOP-5 → successor (06/12 ~18:40Z, ctx 36 %, START_CTX ~3 %; depth 8 = limit: the COORDINATOR opens the successor)
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
LINEAGE (owner 17/11, every foreman and main): your first STATUS/HANDOVER line states "depth <get_session lineage.depth>"; open workers as your children; ALWAYS roll over by opening your own child (create_session) at EVERY depth the system allows, up to the limit (8) — never stop early; ONLY when create_session is refused (limit reached or any error) write the handover — write the handover + a FOR MAIN line so the owner opens a ROOT from claude.ai. Every takeover prompt copies this line.
| unit | branch @ tip | state | next step |
|---|---|---|---|
| T15-r2 (whole co-op stack: N14h/W8 + T15 + relife guard + emo-seat L0 + emo-l13 + br-4 Tiếp) | review/e2-coop-t15-r2 63c845d7 (FF of LIVE af39d3c2) | RV READY re-post 18:10Z (FOREMAN_E_STATUS END) | answer the reviewer's fix rounds; lands with a Worker deploy (N14h THINMAX 13) |
| N14h-r2 | review/e2-coop-n14h-r2 0bcfda3e | inside T15-r2 | — |
| open FYI | kring-escape iPad leg E red 1/3 on the stack, 1/2 on LIVE af39d3c2 (residence ring: card gone, no pick) | not ours | K-RING owners (E2-KIT-3) |
Local setup (this container only): Worker `cd /home/user/wt/t15r2/coop/worker && /home/user/wt/wr/node_modules/.bin/wrangler dev --port 8789 --ip 127.0.0.1 --inspector-port 9330` (do NOT reset that worktree while it serves); worktrees /home/user/wt/{t15r2, n14r2, bun (local trials), base (LIVE af39d3c2), ho}; gate scripts /home/user/wt/gates4.sh, gates5.sh; conflict resolvers /home/user/wt/resolve_dqpull.py, resolve_emo.py (for the next LIVE merge); logs /home/user/wt/logs (g4-*, g5-*).
