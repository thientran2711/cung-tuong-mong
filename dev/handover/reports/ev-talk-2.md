# EV-TALK-2 report (worker, FOREMAN D session_01964izEvxzmAV45g9pjeUpY; seat session_01964izGQPGyTEGP5VqnJRhW) — review/ev-talk-2 74d38f3e
PRIORITY #1 CHECK: OD L2939–2940 (~12:55Z + CANON OVERWRITE ~14:45Z two speech boxes + «Xem thêm»), L2943–2944 (~13:05Z flip / ~13:10Z back no picture / ~13:40Z squares bar), L2766 (~13:15Z ✓ bottom edge), L2849 (name tag never over a picture), read verbatim | main e4aca93f jdlgs §95 path | review/ev-talk 0d843caa (EV-TALK stage 1), review/kit-talk-api 87566f31 (KEEPER OK 17:30Z, incl. kit-talk-log a29b716f) + review/kit-hand-flip 7af8768c (KIT READY 17:22Z) — the shas Foreman D named 17:28Z, review/ev-choice3 10bab3c2 (not SSK → not stacked) | claims: EV-TALK F9Lt5e19 archived; this seat.
KIT CHECK: reuses kitScene (two figures), §95.6/§95.7 kitTalk.play + hold (two boxes, kit name entry label, «Xem thêm» kitDlgBox + kit ✕), §101 kitHand FLIP (evTalk:1 → kitKind hand), kit ✓ .khconf. Nothing drawn by the caller (law 9); one new number BAL.dlgs.ask (law 4).

## Base (shas)
review/ev-talk-2 = review/kit-talk-api **87566f31** + review/kit-hand-flip **7af8768c** + review/ev-talk 0d843caa (merge: built files ours, CHANGE.txt union) + my commits. It carries LIVE up to 6d7126ea (via ev-talk) + 77352d20 (via the kit); **NOT LIVE e4aca93f**: that merge conflicts in KIT code only (jkhand.js flip big-card fit vs N9 K-PLATE-GROW; jkpick.js kitPickOrder vs §98.1h sets; jdf.js kitFaceOf ways) — kit-keeper / lander union (law 9), I did not resolve kit lines. 0 file deletions vs main. Built offline (CDN blocked here: assets.py skipped, CDN manifest list from LIVE sw.js) → the lander rebuilds.

## What changed (jdlgs.js caller only + BAL + tests)
- `dlgsTalk(d)` on the REAL §95.7 API: people[i].person = the person object (kit prints the KIT 48.6 rank + name entry with the §61 veil on top of the box, never over a figure — K-TALK-TAG); a person key that names nobody (Hoàng thượng / Thái hậu painting key) → plain name label.
- Hold: `DLGS.held = kitTalk.hold(Sc,{card})` (the handle); after the scene the card is DRAWN AGAIN (showModal) so it deals as the Bàn bài FLIP hand over the held scene (it was drawn before it became evTalk:1, because its own gates run first). Result in the same scene = kit hold (released when the card + its result leave).
- **CA-D5** (whole family, law 11 — all 2681 units pass dlgsPlay): `at = lines − BAL.dlgs.ask` (ask = 2, jbal2): only the last 2 lines type (one tap each) before the cards; the earlier lines stand read in their boxes and are whole in «Xem thêm». No wording change, nothing cut.
- ≥4-option cards left to EV-CHOICE3 (not touched).

## ★ KIT REQUESTS (B; written in FOREMAN_B_STATUS + KIT_REQUESTS.md; send_message to B-KIT-TALK-2 / Foreman B failed «not found»)
- **K-TALK-AT**: `kitTalk.play` drops `o.at` (calls kitTalk.open(L,{lines,box,light,onLine})). One pass-through `at:o.at|0` (kitTalk.open already supports it). Until then CA-D5 is NOT live: all lines type. Tests below marked «shim» use a TEST-ONLY wrapper (dlgs-play.js KT_AT_SHIM=1) standing in for that one line.
- **K-TALK-RING**: a card whose frame opens its own kit people ring (`.kscn.kring`) after a held dialogue: the ring scene replaces the held scene (hold lets go) and its `.kring-band` lies OVER the dealt Bàn bài hand and takes the tap (real tap hits kring-band, card never flips). Seen on j68c-sea-034, j7-025, wc-dich-004, rd:bd_ngua#4, kpoison:chao, j72c-craft-005 … (~12 of 1800 units; intermittent — the same units PASS in another test life, so it hangs on whether the card opens its ring). Kit decides: the ring yields to an evTalk hand (no band over cards) or holds inside the dialogue scene.

## TESTS (sha 74d38f3e unless said)
| gate | result |
|---|---|
| ev-talk-adapter.js (2681 units: two-box shape + person + CA-D5 at; seam 4 modes) | ALL PASS 2687 |
| dlgs-play.js two-box mode, STUB_CDN=1, KT_AT_SHIM=1, DLGS_STEP=40, Fold + iPad (boxes top/bottom, speaker lit / other dimmed, line text, label = speaker, no tag over a figure, «Xem thêm» = every line + ✕, held scene + hand, boxes above cards, real-tap flip per family, never twice, hold release) | 3553 pass / 47 fail on 1d514343-pre-fix; after the label fixes the failures left = K-TALK-RING units (held false / tap on kring-band) + 2 offline casting misses (j68c-kid-027 = LIVE miss as in EV-TALK; ky:kyc-sv-007 kid picture absent without CDN). Re-run of the fixed units: PASS except K-TALK-RING |
| same, one unit per family (9 families) × Fold + iPad, TALK_SHOTS | ALL PASS 510 (before label fix; label fix only widens) |
| robot REAL tap (touchscreen) ≥1 card per family, both devices → big portrait card, back = info, ✓ centred on bottom edge | PASS all 9 families (one-per-family run); fails only on K-TALK-RING cards |
| kit-hand-perf.js flip frame times (OD 24/11 (f)) | NEW: 1× PASS Fold + iPad; 4× FAIL (lift long frame 317/583 ms). BASE kit-talk-api same box: 4× Fold FAIL, 1× iPad FAIL — same kit lift, not this branch (the test never plays a dialogue) → B |
| oldsave-r1 (LIVE e4aca93f save in new build, 3 sizes) | 16 / 16 |
| kit-std-scan REPORT_ONLY SUBS=0 | NEW 6 (2 rules) ≤ LIVE e4aca93f 8 (3 rules) |
| one-core-guard | PASS (fails 0) |
| 0 file deletions vs main | 0 |
| final dlgs-play (KT_AT_SHIM) one unit per family + emp / court-label / ring units, Fold + iPad, TALK_SHOTS (74d38f3e) | ALL PASS 726 |
| quickcheck ×5 (browser part: node dev/tools/quickcheck.js . <LIVE e4aca93f index> --runs 5; quickcheck.sh build step needs the CDN) | QUICKCHECK PASS · open 3435 ms · old save ok · median new/live: render 288/304 ms, tab 621/682, buổi 2628/2283, tasks>200ms 45/49 |

## LOOK GATE (Fold 755x1000 + iPad 1180x820) — CDN BLOCKED in this box
Pictures/videos could NOT be uploaded (cdn_sync / workers.dev → proxy 403) and the art is the 1×1 STUB (grey figures/backdrop/card pictures = CDN-only parts). Files in THIS container (not in git): /home/user/wt/ev-talk-2-shots/
- per family × device (FINAL sha 74d38f3e): fam2/ (older 1d514343-base run: fam/) — talk-<fam>-{1-mid,2-xemthem,3-hand,4-flip}-{fold,ipadAir}.png (j68 j7 j70 j71 j72 ky wc nr rd); contact sheets sheet-{1-mid,3-hand,4-flip}-{fold,ipadAir}.jpg
- KEEPER LOOK NOTE (17:30Z): while the turned card is up it stands over the middle of BOTH speech boxes (speaker name + line, her line), see fam2/talk-*-4-flip-*.png (e.g. talk-rd-4-flip-ipadAir.png) — for MAIN / sếp to decide.
- video one full scene (recorded on the 1d514343-base sha; same caller flow) (lines read → 2 typed → hand dealt over the held scene → card flips): talk-scene-fold.webm, talk-scene-ipadAir.webm
- REAL-ART reshoot on a CDN box (MAIN / Foreman D): `git checkout review/ev-talk-2 && bash dev/site/build_site.sh && KT_AT_SHIM=1 TALK_SHOTS=1 DLGS_ONLY=j68:j68c-day-001,ky:kyc-ma-001,j70:j70c-poison-001,j71:fc-newyear-c01,j72:j72c-craft-001,j7:doll,wc:wc-tang-001,nr:tt_co_5#0,rd:bd_hoa#4 node dev/test/dlgs-play.js <out> fold,ipadAir 0` (+ `TALK_VIDEO=1 TALK_SLOW=1 DLGS_ONLY=j68:j68c-day-001` for the video). (j71 / wc / ky cards in that run are the test's stand-in «A / B» cards; their real cards come from the game.)
Nothing lands before MAIN shows sếp.

## NOT SSK yet — why
K-TALK-AT (CA-D5 live) + K-TALK-RING are kit parts; LOOK GATE needs real art. Branch is READY FOR LOOK / review of the caller side.

## NEXT / HANDOVER
On B's K-TALK-AT sha: merge it, rebuild, drop KT_AT_SHIM from the commands, rerun dlgs-play STEP=40 both devices (expect the CA-D5 check PASS without shim). On K-TALK-RING: rerun the listed units. Then LIVE merge after the kit lands on main (kit conflicts gone), quickcheck ×5 with the real build, «SSK review/ev-talk-2 <sha>».

## ROUND 2 (30/11 ~20:15–21:05Z) — on B ★ KIT READY review/kit-talk-at ad8ae6d4 (K-TALK-AT + K-TALK-RING) + LIVE 265b8b62 → **SSK review/ev-talk-2 37519e27**
PRIORITY #1 CHECK: FOREMAN D child 1 GO 20:10Z (kit-talk-at ad8ae6d4 = kit-talk-api-r2 264310e6 + 1; LIVE 265b8b62) | jktalk.js on ad8ae6d4: `kitTalk.open(L,{…,at:o.at|0})` ✓ | dev/test/kit-talk-ring.js new (B).
- Branch REBUILT (not stacked on the round-1 commits: kit-talk-at's B history differs from 87566f31): review/kit-talk-at ad8ae6d4 → merge LIVE 265b8b62 (assemble.py module list union: kit +jktalk.js, LIVE +jsrvsp.js; built files rebuilt; CHANGE union) → the caller diff re-applied (jdlgs.js, jbal2.js BAL.dlgs.ask, dev/test/ev-talk-adapter.js, dev/test/dlgs-play.js) → KT_AT_SHIM REMOVED (K-TALK-AT is in the kit). LIVE 265b8b62 + kit ad8ae6d4 both ancestors ✓; 0 file deletions vs main. Built offline (CDN blocked) → lander rebuilds.
- Test fix (test only): the robot real tap + look shots wait out a fresh test life's day-title curtain #kdaytc (z 12000, the player taps it away) — round-2's 17 «tap hit DIV» fails were the tap landing on that curtain, not a game bug.

| gate (game code = 96c2a15e; 37519e27 adds test-only lines) | result |
|---|---|
| ev-talk-adapter.js (2681 units + seam) | ALL PASS 2687 |
| dlgs-play two-box, NO shim, STEP=40, Fold + iPad | 3579 pass / 21 fail → 17 = #kdaytc tap timing (test fixed; those 12 units × 2 devices re-run ALL PASS 678) + 4 = offline / LIVE casting misses (j68c-kid-027 LIVE miss as round 1; ky:kyc-sv-007 kid picture absent without CDN) |
| CA-D5 live through the kit (no shim): only the last 2 lines type, earlier lines read + whole in «Xem thêm» | PASS every unit run |
| one unit per family × Fold + iPad, shots (37519e27) | ALL PASS 510 |
| robot REAL tap flip ≥1 card per family, both devices | PASS 9/9 |
| kit-talk-ring.js (B, K-TALK-RING) | ALL PASS |
| oldsave-r1 (LIVE 265b8b62 save) | 16 / 16 |
| kit-std-scan REPORT_ONLY SUBS=0 | 6 (2 rules) ≤ LIVE 265b8b62 8 (3 rules) |
| one-core-guard | PASS |
| quickcheck ×5 (browser part vs LIVE 265b8b62) | QUICKCHECK PASS · open 2575 ms · old save ok · median new/live render 296/286, tab 601/629, buổi 2433/2441, tasks>200ms 45/43 |
| flip frame times | kit-only (unchanged from round 1: 1× PASS, 4× lift long frame = B kit base) |

LOOK GATE files (this container, stub art — CDN blocked; real-art reshoot command above, now WITHOUT KT_AT_SHIM): /home/user/wt/ev-talk-2-shots/fam3/talk-<fam>-{1-mid,2-xemthem,3-hand,4-flip}-{fold,ipadAir}.png + fam3/sheet-*.jpg; video talk-scene-final-{fold,ipadAir}.webm. Keeper note still visible (turned card over both speech boxes, fam3/talk-*-4-flip-*).
