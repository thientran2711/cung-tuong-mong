# RV-E2-92 — review/e2-kit-card-r12 3377e6a9 (append-only)

PRIORITY #1 CHECK: OD:2976 (owner 02/12 ~13:10Z «có cái hình nền này rồi mình sẽ không có hiện cái hình nhân vật nữa…») + OD 2977 + OD 03/12 ~03:05Z ruling 2 + KIT SIZE GUARD OD 03/12 ~03:15Z + MAIN 226 20:05Z self-check FAIL of 76171783 | main LIVE e38698cd | review/e2-kit-card-r12 3377e6a9 (descendant of LIVE) | claims: E2-KIT-3 author only.

## VERDICT: RV-E2-92 FAIL review/e2-kit-card-r12 3377e6a9

### Numbered faults
1. **Hook 97 KIT SIZE GUARD FAILS ×3** (file:// form, `QC_WT=QC_KIT=<wt> QC_URL=file://<wt>/index.html bash dev/tools/quickcheck.d/97-kit-size-guard.sh`): «coverage below the LIVE floor: kitStage (.kstage)|755x1000 0 < floor 3 · kitStage|1180x820 0 < floor 3 · anchor 1180x820 cmTt: shown, 0 figures measured · groups 9» (figures 276/281/282, unmeasured 0, static 6). LIVE e38698cd, same command: PASS (308 figures, groups 10). Cause: the fix (right per OD:2976) removes every stage-talk figure, so the guard measures no kitStage figure. The keeper/MAIN must lower the kitStage floor + drop/replace the cmTt anchor in kit-size-baseline.json. Second signature SIZE OK NOT given until then.

### Checks
| item | result |
|---|---|
| (1) diff vs 76171783 | jkstage.js `two=kstgTalkWants(dl)&&!kstgPic(dl)`; KIT.md §95.6 sentence overwritten in place (no 2nd version); kit-scene-nofig `!m.talk` exemption removed; kit-talk-two nofig branch; build line. 3377e6a9 descends from LIVE e38698cd. PASS |
| (2) law 11 scan kit-scene-nofig ×2 | ALL PASS, 0 figures on every host (talk hosts thbirthday, j7c, adStroll, cmTt, cmTd, rcvHelp, place:* all N=0). Run1 Fold 70 / iPad 72; run2 Fold 73 / iPad 72. Counts wobble on the same build: run1-only fgSend; run2-only cmScorn, j70thr, thd1, tsbBul; iPad run1 had cyrep/ge1 that Fold lacked → PEND builders that only open on some random states, NOT hosts lost by the fix (76/70 vs 71/71 = same noise). PASS |
| figures stay on blurred/plain hosts | kit-talk-two cold, DSF 2, Fold+iPad: scene-talk / talk-held / dlgs-scene keep two figures, Fold right person directly under box L and level with box R, iPad both full body; T1–T8 0. PASS |
| (3) figure-less stage keeps meaning | stage Lời nhờ: two boxes, names readable (Quý phi Khổng Tố Tuyết / Quý nhân Khương Mi Trang), box R directly under box L (gap 10), cards below, no hole beyond the open scene picture. PASS |
| (4) one-core-guard | PASS (2327 ≤ 2328) |
| dupfn | duplicate-name set of dev/build/*.js identical to LIVE (191 = 191, diff empty) |
| hook 97 ×3 | FAIL ×3 (fault 1) |
| not run | full quickcheck; the rest of the card/talk kit tests (author lists them; unchanged files) |

Note: scan-harness Fold q72 stage shot was taken before the boxes typed (probe timing); the kit-talk-two stage shot shows them — MAIN's self-check should shoot after typing ends.

### Shots (shots/e2-kit-card-r12/, 1x, Fold 755x1000 + iPad 1180x820 full screen; the 76171783 set is replaced, r1 FAIL shot kept)
{fold,ipad}-stage-loinho, -PEND_thbirthday, -PEND_adStroll, -PEND_cmTt, -PEND_cmTd, -scene-talk, -talk-held, -dlgs-scene. Not shot separately: Phụ tuyển q72 (see note).

Next: after the keeper's new sha, re-review hook 97 ×3 + kit-scene-nofig once.

---
## RE-REVIEW (append) — review/e2-kit-card-r12 c8ee8aeb (= 3377e6a9 + re-baseline only)

PRIORITY #1 CHECK: OD:2976 + KIT SIZE GUARD OD 03/12 ~03:15Z | main LIVE e38698cd | review/e2-kit-card-r12 c8ee8aeb | claims: E2-KIT-3 author, keeper sign-off SIZE OK per FOREMAN E2 c4.

### VERDICT: RV-E2-92 PASS review/e2-kit-card-r12 c8ee8aeb
| check | result |
|---|---|
| (1) diff vs 3377e6a9 | exactly 2 test files: dev/test/kit-size-baseline.json (+ note text), dev/test/lib/ksg-anchor.js. No game/build byte changed. PASS |
| (2) no other floor lowered | json diff = kitStage floor 3→0 on 755x1000 and 1180x820 only (+ the note sentence citing OD:2976); every other floor/fault band/same/sameRel/cases line unchanged. ksg-anchor: only the 3 kitStage anchors (thbirthday/cmTt/cmTd, all scene-picture stages = no figure by owner rule) removed; the other 5 anchors stay. PASS |
| (3) hook 97 ×3 (file://, QC_KIT = the c8ee8aeb checkout, because the hook reads the baseline from QC_KIT) | PASS ×3: 272 / 279 / 279 figures, unmeasured 0, 9 groups, static 6 = LIVE baseline. My second signature: **SIZE OK c8ee8aeb**. PASS |
| (4) kit-scene-nofig ×1 | ALL PASS, 0 figures on every scene-picture host (Fold 71 hosts, iPad 72; talk hosts 7/7). PASS |
Trade-off noted (not a fault): with kitStage floor 0 the guard no longer catches a stage that loses all figure measurement; the no-figure rule itself is guarded by kit-scene-nofig. The baseline must land with r12 in the kit/LIVE copy. Faults of the 3377e6a9 round: fault 1 FIXED. Shots unchanged (game bytes identical to 3377e6a9). LAND READY by this review (MAIN alone pushes; sếp's LOOK OK still required per MAIN 226).

---
## RE-REVIEW 3 (append) — review/e2-kit-card-r12 a1ef88ed (code change: kstgEvPic; fixture stage-nopic)

PRIORITY #1 CHECK: OD:2976 + MAIN 226 ruling ~21:53Z (picture-less stage keeps figures, guard must FAIL at 0) + law 3/10 (names readable, nothing loses meaning) | LIVE e38698cd (a1ef88ed descends) | review/e2-kit-card-r12 | claims: E2-KIT-3.

### VERDICT: RV-E2-92 FAIL review/e2-kit-card-r12 a1ef88ed

**Fault 1 — kit-face-r3 C4 FAILS deterministically on Fold AND iPad: the stage «cmTd» (Mệnh truyện «Bà nhận ra ta») shows NO face and NO name of its speaker (Cầm Nhi) anywhere once the figure is gone.** Frame shows only her own box «Tần · Nguỵ Tình Thủ — Bà nhận ra ta.»; the speaker the card is about is on no box, no tag, no face (shot r3-ipad-cmTd-speaker-missing-FAIL.png). Gate text: «C4 an event stage whose speaker (a real person, not her) has no face + name anywhere on the frame (B-MAID-ACCUSE, K-STAFF-SPK / K-SPK-FACE)». Runs: a1ef88ed ×2 (C4 1/1 both devices, rerun identical), c8ee8aeb ×1 (identical); LIVE e38698cd rerun: C4 0/0 (and C2T 3/7 vs 101 on the branch). So this is NOT the old flake RV-E2-90 saw (that was one iPad run, passing on rerun); it is a regression from removing the talk-stage figures (3377e6a9 round onward; author reported kit-face-r3 PASS only in earlier rounds). Fix (whole group, law 11): every talk stage that now draws no figure must still name its speaker — the kit speech box for the speaker (or the kit's face tag) must carry the speaker's name + face chip, for all 7 talk hosts (thbirthday, j7c, adStroll, cmTt, cmTd, rcvHelp, place:*); then kit-face-r3 C4 = 0 and C2T back near LIVE.

| item | result |
|---|---|
| diff vs c8ee8aeb | jkstage.js (kstgEvPic new fn + `two=talk&&!kstgEvPic(dl)`), KIT.md, kit-scene-nofig, kit-talk-two (T9 + stage-nopic fixture), baseline note text, build. Floor json: only the note changed vs c8ee8aeb (kitStage floor still 0 / 0 from c8ee8aeb). PASS |
| kit-talk-two cold ×2 (Fold+iPad, 5 hosts incl. stage-nopic) | ALL PASS T1–T8 (+T9 both figures drawn on stage-nopic) PASS |
| negative probe NOFIGFORCE=1 | FAIL on Fold and iPad: «T9 picture-less talk stage … must DRAW both figures — left false right false» (also T4/T5). Probe works. PASS |
| kit-scene-nofig ×1 | ALL PASS, Fold/iPad 0 figures on event-picture hosts (iPad 74 hosts, talk 7). PASS |
| hook 97 ×3 (QC_KIT = a1ef88ed checkout, file://) | PASS ×3: 275 / 274 / 271 figures, unmeasured 0, groups 8 / 9 / 9 (run 1 had no «event stage .kesdlg 755x1000» row: floor 0, fine), static 6. SIZE OK a1ef88ed (second signature) — subject to fault 1. PASS |
| floor / baseline | kitStage floor 3→0 stays (from c8ee8aeb); no other floor lowered. NOTE: MAIN's «guard must FAIL if picture-less stages drop to 0» is met by the T9 fixture/probe in kit-talk-two, NOT by hook 97 (floor 0) — keeper/MAIN to accept. |
| other gates (file://, in-process) | PASS: kit-flip-move (iPad 37 hosts M1–M8 0), kit-flip-fit (103 cards F 0), kit-q72-back, kit-card-sublink, kit-hand-hidden, kit-hand-sn, kit-hand, kit-talk-api, kit-talk-ring, kit-pick, badge-hand, kit-stage, kit-pop-cards, kit-plaque-confirm, dialog-fixed. kit-face-r3 FAIL (fault 1). one-core / full quickcheck NOT re-run this round (kit gates only; no number/core text touched). |
| URL-only gates | none; everything above ran file:// or in-process. For MAIN 226 (account A) after the fix: `node dev/test/kit-face-r3.js http://<host>/index.html` vs LIVE e38698cd twin, and hook 97 with QC_URL=http://… (QC_KIT = branch checkout). |

### Shots (shots/e2-kit-card-r12/, new): r3-{fold,ipad}-stage-nopic-cdnmiss (picture missing → place painting WITH both figures; observation: figures stand over a real place painting — by the keeper's/foreman's reading of OD:2976 only the EVENT picture removes figures; sếp's LOOK decides), r3-ipad-cmTd-speaker-missing-FAIL. Earlier r12 shots unchanged for the figure hosts.

---
## RE-REVIEW 4 (append) — review/e2-kit-card-r12 9e7cd956 (speaker caption chip .kstg-spkchip)

PRIORITY #1 CHECK: OD:2976 + law 3 (named speaker) + law 9 (kit only) + law 11 | LIVE e38698cd (descendant) | review/e2-kit-card-r12 | claims: E2-KIT-3.

### VERDICT: RV-E2-92 FAIL review/e2-kit-card-r12 9e7cd956 (my RV-E2-92 fault 1 FIXED; two intermittent gate reds, below)

| item | result |
|---|---|
| diff vs a1ef88ed | jkstage.js (+CSS for .kstg-spkchip, chip branch in kstgFigs), KIT.md §95.6, build. No test/baseline change. The chip = the SAME K-SPK-FACE part (kit `pframe` + `kitNameRank`), only placed on the stage layer instead of inside the hidden .kpmain; hides under `[data-ktalk-l]` / `.ktalk-ask` so the name reads once. Reuse of the kit part (law 9) — the placement + CSS are new kit CSS in jkstage (keeper's file), no private face/name markup. PASS |
| my fault 1 (kit-face-r3 C4 cmTd) | FIXED. kit-face-r3 full ×2: Fold 60 / iPad 61 frames, C4 0/0, C1–C3, C2TF 0. C2T 101/105 = «counted, not a FAIL» (test header line 5: hand-card backs under the flip canon); LIVE 3/7 because LIVE has no flip (the same 101/105 shows on c8ee8aeb/a1ef88ed, and I saw LIVE 3/7 on rerun). Claim verified. PASS |
| chip on the 7 talk hosts, Fold+iPad (shots r4-*-talk-stages-chip-contact.jpg, r4-*-talk-stages-contact.jpg) | cmTd: chip «Cung nữ thân tín tam đẳng · Cẩm Nhi» bottom-left with kit face, once, readable, clear of the story box and the stage picture focus; her own box «Tần · Khương Mi Trang» on top. cmTt, thbirthday, adStroll, rcvHelp, j7c, place:*: the speaker's name already sits on the speech box (box label), no chip, no second name. No overlap with the hand cards (chip hides when the hand deals). PASS |
| kit-scene-nofig ×1 | ALL PASS, 0 figures (event-picture hosts) PASS |
| kit-talk-two | run1 FAIL (Fold stage-nopic, T1 box R over right figure 18×162 px + T6 box R right 479 > fig left 461, box R width 160 = clamp) — SAME signature as RV-E2-90 F2 — while lane 2 of my gates ran in parallel; runs 2,3,4,5 (alone, fresh chromium) ALL PASS (box R 186–202 px). NOFIGFORCE=1 probe FAILS on both devices as required. **Fault 2 (intermittent, 1/5):** on a slow first open the Fold CDN-miss stage re-places box R before the late figure size arrives. Same fix as RV-E2-90 F2: re-place when the figure's size arrives (kitFigLate) and never let the clamp min exceed the free width. |
| kit-stage | **Fault 3 (intermittent):** Fold «after the last line: two boxes + hand dealt», «Xem thêm = whole log (log 2/3)», «card tap lifts» = FAIL 3 on 9e7cd956 in 3 of 8 runs (1 during my parallel lane, 2 alone) — the talk stopped at line 2 of 3, i.e. a stage tap did not advance. a1ef88ed 0/8 and c8ee8aeb 0/1 runs: all PASS. A likely cause is the new chip (z-index 5, bottom-left, absolute) or its late face image taking the tap/layout, but I did not prove it; author please reproduce with a loop (`for i in 1..8; do node dev/test/kit-stage.js index.html; done` — fails ~1 in 3) and make the stage tap independent of the chip (pointer-events:none on .kstg-spkchip is the obvious first thing). |
| hook 97 ×3 (QC_KIT = 9e7cd956 checkout, file://) | PASS ×3: 280 / 278 / 273 figures, unmeasured 0, groups 8 / 9 / 9, static 6. SIZE OK 9e7cd956 (second signature; the figures are unchanged, the chip is not a figure). PASS |
| one-core-guard | PASS (2327 ≤ 2328, 0 fails). dupfn: duplicate-name set = LIVE (diff empty). PASS |
| other gates, file:// | PASS: kit-flip-move (iPad 37 hosts), kit-flip-fit (Fold/iPad 99 cards), kit-q72-back, kit-card-sublink, kit-hand-hidden, kit-hand-sn, kit-hand, kit-talk-api, kit-talk-ring, kit-pick, badge-hand, kit-pop-cards, kit-plaque-confirm, dialog-fixed, kit-scene shot scan (20 hosts F 0). Full quickcheck not run (no core/number text touched). |
| URL-only gates for MAIN 226 | `node dev/test/kit-face-r3.js http://<host>/index.html` and `node dev/test/kit-stage.js …` (run ×8, expect 0 fails) vs LIVE e38698cd twin; hook 97 `QC_URL=http://<host>/index.html QC_KIT=<branch checkout>` |

---
## RE-REVIEW 5 (append) — review/e2-kit-card-r12 effc429c (on 9e7cd956; chip pointer-events:none, kitTalk.two width floor 96, test tap point)

PRIORITY #1 CHECK: OD:2976 + KIT.md §95.6 + law 3/10/12 | LIVE e38698cd | review/e2-kit-card-r12 effc429c | claims: E2-KIT-3.

### VERDICT: RV-E2-92 PASS review/e2-kit-card-r12 effc429c

| item | result |
|---|---|
| (3) diff vs 9e7cd956 | exactly: jkstage.js `.kstg-spkchip{pointer-events:none}`, jktalk.js `kitTalk.two` `rw=max(96,…)` (was 160), tests kit-stage / kit-talk-two (free tap point), build. No floor / baseline file touched. PASS |
| my F2 (kit-stage Fold flake) | kit-stage ×8 ALONE: 8/8 PASS; ×8 under load (3 parallel lanes: kit-talk-two ×5, nofig + hook 97 ×3): 8/8 PASS (9e7cd956 was 3/8 red). PASS |
| my F3 (kit-talk-two cold) | ×5 under load, fresh chromium each, incl. stage-nopic: ALL PASS ×5, T1–T9 0 on Fold + iPad. Fold stage-nopic box R widths 132 / 159 / 161 / 168 / 186 (free room, no clamp overlap); iPad 652–698. NOFIGFORCE probe FAILS (T9 must draw both figures) on both devices. PASS |
| FOREMAN extra (1): is the red a real player fault? | NOT a player fault. Probe (dev/test/_rv92-probe.js, mine, untracked) on the stage talk, Fold + iPad: «Xem thêm» is a separate kit link at the lower box's bottom-right corner (59×16 px); tapping it opens «Những lời đã nói» (the log of every line); the log has a kit ✕ (36×36 at the box top-right); ✕ closes it with the line index UNCHANGED (1→1), and the next free-stage tap resumes the talk (1→2). Nobody is stuck. Observation (not a fault, kit-wide): the link's hit box is small (16 px tall), so a tap meant for the stage near the box's bottom-right corner can open the log by design — the way back is one ✕ tap. |
| FOREMAN extra (2): 96 px box R readable? | Natural runs never went below 132 px on Fold (the narrowest I measured). Forced to 96 px (shots r5-{fold,ipad}-boxR-96px.jpg; Fold box 96×319 for the sample line): text wraps 1–2 words per line, name «Quách Nguyệt Hoa» over 3 lines, nothing clipped (scrollWidth 94 ≤ clientWidth 94), no overlap, still readable but tall and narrow — acceptable as a floor, ugly; only reachable with a wide late figure on the CDN-miss stage. Observation for sếp's LOOK, not a fault. |
| kit-face-r3 ×2 | Fold 60 / iPad 61 (and 60): C1–C4 0, C2TF 0 (C2T 101/105 = counted, not a fail). PASS |
| kit-scene-nofig ×1 | ALL PASS (0 figures on every event-picture host). PASS |
| hook 97 ×3 (QC_KIT = effc429c checkout, file://) | PASS ×3: 273 / 272 / 266 figures, unmeasured 0, groups 9 / 9 / 8, static 6. SIZE OK effc429c (second signature). PASS |
| one-core-guard / dupfn | PASS / duplicate-name set = LIVE (diff empty) |
| server-free gates | PASS: kit-flip-move, kit-flip-fit, kit-q72-back, kit-card-sublink, kit-hand-hidden, kit-hand-sn, kit-hand (and badge-hand: these two fail on LIVE e38698cd, pass here), kit-talk-api, kit-talk-ring, kit-pick, badge-hand, kit-pop-cards, kit-plaque-confirm, dialog-fixed. Full quickcheck not run. |
| URL-only gates (MAIN 226) | `node dev/test/kit-stage.js http://<host>/index.html` ×8 and `node dev/test/kit-face-r3.js http://<host>/index.html` vs LIVE e38698cd twin; hook 97 `QC_URL=http://<host>/index.html QC_KIT=<branch checkout>` |

Shots (shots/e2-kit-card-r12/): r5-{fold,ipad}-stage-loinho, -stage-nopic (CDN-miss, both figures over the place painting — sếp's LOOK), -boxR-96px (forced worst case), -log-open (the log and its ✕); r4-* chip contact sheets and r3-* from the earlier rounds remain.

★ LAND READY from my side: effc429c descends from LIVE e38698cd; MAIN alone pushes; sếp's «LOOK OK» still required. Order with e0932001 (kscn-leak, PASS): whichever lands second needs a built-only restack of jkstage.js/index.html/sw.js + kit-stage / kit-talk-two / kit-scene-nofig re-run; the re-baselined kit-size-baseline.json + ksg-anchor.js must land with r12.

---
## RE-REVIEW 6 (append) — review/e2-kit-card-r12 9d0bf17c (modal scene picture ⇒ no figure; MAIN 226 self-check 06:05Z)

PRIORITY #1 CHECK: OD:2976 + law 9/10/11/12 + KIT SIZE GUARD | main LIVE now **e0932001** (kscn-leak landed) | review/e2-kit-card-r12 9d0bf17c = **NOT a descendant of e0932001** (descends e38698cd) → built-only restack needed | claims: E2-KIT-3.

### VERDICT: RV-E2-92 PASS review/e2-kit-card-r12 9d0bf17c (floor change PASSED as OD:2976-justified, see 4)

| item | result |
|---|---|
| (1) diff vs effc429c | jk4.js (3 CSS rules, kit file), KIT.md, kit-scene-nofig.js (modal hosts), kit-size-baseline.json (size frame floor 4→0 both devices; only that + note), ksg-anchor.js (the 4 .kszf anchors removed), build. dupfn = LIVE (duplicate-name diff empty); one-core PASS (2327 ≤ 2328). Kit-only, no game logic. PASS |
| (2) kit-scene-nofig modal hosts | 9d0bf17c ×3: ALL PASS, F 0 (Fold modalPic 17/18/16, iPad 19/18/18). Same test (the new one) on effc429c: FAIL Fold F 17 / iPad F 16; on LIVE e0932001: FAIL Fold 27 / iPad 28 (= the author's 27/29, 18/17). Host counts wobble 69–74 between runs of the SAME build (random PEND builders open or not; e.g. Fold 74/71/69) — noise, not hosts lost. PASS |
| (3) LOOK Fold + iPad (shots r6-*-modal-hosts-contact.jpg, r6-fold-modal-j7c-vlget-night1-full.jpg): tsmend, tshelp, tsgiftpick, hireCard, giftto, j7c, evpick, night1, vlget, shop, vnight, palCeremony, rg c2a | picture on the right/top, name + rank as text in a narrow left column, NO person figure picture anywhere (figVis 0 on every modal host), text readable, nothing clipped. Observation (law 10 «no dead space», sếp's LOOK): on Fold the name-only left column (~26 %) stays empty below the name for the whole card height (j7c, night1, vlget, vnight) — a visible blank strip; not a clip/overlap. Offline sandbox artefacts: j7c shows its picture band as a cream box with two small face tokens (art not loadable here), giftto Fold `ev-khach-den-2.webp` did not load here (blank box). |
| (4) FLOOR 4→0 for .kszf | Verified on the real game: my scan of 24 modal hosts per device (dev/test/_rv92-kszf.js, mine, untracked): kszf hosts 18/device; every one has a picture element; with a scene picture visible ≥100×60: 14; the other 4 (tsmend, tshelp, tsgiftpick, hireCard) carry a thin wide banner picture (< 60 px tall, shown in the shots) — none with NEITHER picture NOR figure; figures visible on modal hosts: 0. CDN-MISS case (KIT_CDNHAVE emptied, shots r6-*-modal-cdnmiss-contact.jpg): every kszf host shows the kit placeholder picture (ph-w-light-ll.webp etc. = the red-palace banner) instead of the figure — no empty hole. Only a real load FAILURE (file 404, not a CDN-miss; seen offline for giftto Fold) leaves a blank picture box with the figure hidden, because the CSS keys on `:has(img)` (element present), not on load state — low risk, noted for the keeper. Floor 0 for size frame = OD:2976-justified: PASS. Hook 97 measures now only ring / focus / remaining kinds (groups 4). |
| (5) regression | kit-face-r3 ×2 C1–C4 0, C2TF 0 (C2T 101 = counted); kit-talk-two ×2 ALL PASS T1–T8; kit-stage ×3 PASS; hook 97 ×3 PASS (235 / 236 / 237 figures, unmeasured 0, groups 4, static 6) = SIZE OK 9d0bf17c (second signature); file://-gates PASS: kit-flip-move, kit-flip-fit, kit-talk-ring, kit-card-sublink, kit-hand, kit-pick, badge-hand, kit-q72-back, kit-hand-hidden, kit-hand-sn, kit-talk-api, kit-pop-cards, kit-plaque-confirm, dialog-fixed. Full quickcheck not run. |
| URL-only gates for MAIN 226 | `node dev/test/kit-scene-nofig.js http://<host>/index.html` (modal hosts) and `kit-stage.js`, `kit-face-r3.js` over http vs LIVE e0932001 twin (nofig twin FAILs 27/28); hook 97 QC_URL=http://<host>/index.html QC_KIT=<branch checkout> |

**Landing:** PASS is for the unit content. 9d0bf17c is based on e38698cd, LIVE moved to e0932001 (jkstage.js kscn-leak): needs a built-only restack (index.html / sw.js / jkstage.js merge) and a re-run of kit-stage / kit-talk-two / kit-scene-nofig on the restack before MAIN lands; baseline + ksg-anchor must land with r12. sếp's «LOOK OK» still required (see the dead-strip observation).

---
## RE-REVIEW 7 (append) — review/e2-kit-card-r12 2c98277b (CSS-only: name/rank plate = one-line header row)

PRIORITY #1 CHECK: OD:2976 + law 10 (no dead space, scroll cue) + KIT.md §56.4/56.x scroll cue + KIT SIZE GUARD | LIVE e0932001 (2c98277b still NOT a descendant → restack by LE-6) | review/e2-kit-card-r12 2c98277b | claims: E2-KIT-3.

### VERDICT: RV-E2-92 FAIL review/e2-kit-card-r12 2c98277b — 1 fault (scroll cue), everything else PASS

**Fault 1 — evpick + itarget (10-card pick lists) now scroll in `.body` with NO «Kéo xuống» cue, Fold and iPad.** 9d0bf17c: `.body` 531=531 (no scroll), the list scrolled inside `.opts.kpopts` which carried `.kscue.on`. 2c98277b: `.body` scrollHeight 2083 vs clientHeight 531 (Fold; iPad 2083/572), `.kscue` count in the document = 0 at the top, after a manual `kitScrollCues()` call, and at the end; the third card is cut in half and nothing says «more below» (shot r7-evpick-top-NO-SCROLL-CUE-FAIL.jpg). Root cause: `kitScrollCues` (jksize.js:~865) skips any container that holds the figure column — `e.querySelector(":scope > .kszfig, :scope > .kpsubj.kes, :scope > .kpb > .kpsubj.kes, :scope > .k3body > .kszfig …")` (KIT 56.4 «figure column fixed, only the option list scrolls»). The figure is now hidden but its plate is still there as the header row, so `.body` is still treated as «the fixed figure column» and never gets a cue, while the whole `.body` now scrolls. Same family (law 11): shop (.body 2017/531) and plantsv (1956/531) — NO cue either, but they already had none on 9d0bf17c (pre-existing, same scroller, same numbers) → listed, not blamed. Fix: when the figure picture is hidden (the `:has(.kdlgart img,.k3ev img,.kpiart img)` state) the `.kszfig/.kpsubj.kes` no longer holds a figure column → the cue must run for `.body` (e.g. drop that exclusion when the figure `img` is display:none / add a state class the exclusion checks), then evpick/itarget/shop/plantsv show «Kéo xuống» at the top and hide it at the end; add this to kit-scene-nofig (a scrolling `.body` with no `.kscue.on` = FAIL).

| item | result |
|---|---|
| (1) diff vs 9d0bf17c | jk4.js CSS only (+ #modal#modal .dlg.kdper rules), KIT.md, kit-scene-nofig (blank / nm / ov measures), build. dupfn = LIVE; one-core PASS. PASS |
| (2) LOOK Fold + iPad, 33-host list (shots r7-*-modal-hosts-contact.jpg + scan shots of 21–24 modal hosts/device): header line readable, picture + text full width | Name + rank is a one-line header row above the picture; picture and text use the full width; no blank strip; evpick/itarget/giftpick/plantpick/shop/plantsv/night1/vlget/vnight/j7c/hireCard/palCeremony/rg c2a/q72 hosts looked at. Keeper table reproduced: blank (picture left edge − dialog left) median 17 px, max 21 (Fold and iPad; before 164). PASS |
| (3) scroller change | giftpick / plantpick fit (overflow 0, Fold + iPad): no cut-off. evpick + itarget: real wheel scroll to the end puts the LAST card fully in view, a real tap on it picks (evpick closes; itarget advances to rcvAsk), ✕ stays visible at top and bottom, Fold + iPad. «Kéo xuống» pill: ABSENT → **FAIL (fault 1)** |
| (4) guard mutant | hook 97 on a mutant build (my own: `[class*=kring] img,[class*=kfoc] img{display:none}` injected, index-mut.html) FAILS: ring Fold 0 < floor 51, focus 0 < floor 1 on both devices (+ «kit-focus-fig threw» reported as DRIVER ERROR in the same line); branch itself PASS ×3 (237 / 235 / 232 figures, unmeasured 0, groups 4, static 6) = SIZE OK 2c98277b second signature. PASS |
| (5) regression | kit-scene-nofig ×3 (Fold 71/73/71 hosts, iPad 73/71/69 = random PEND wobble): ALL PASS F 0; kit-face-r3 C1–C4 0 (cards 204/208); kit-talk-two ALL PASS; kit-stage PASS; one-core PASS; file://: kit-flip-move, kit-flip-fit, kit-talk-ring, kit-card-sublink, kit-hand, kit-pick, badge-hand, dialog-fixed PASS. Full quickcheck not run. PASS |
| URL-only gates for MAIN 226 | `node dev/test/kit-scene-nofig.js http://<host>/index.html`, `kit-stage.js`, `kit-face-r3.js` vs LIVE e0932001 twin; hook 97 QC_URL=http://<host>/index.html QC_KIT=<branch checkout>; after the cue fix: evpick/itarget/shop/plantsv cue check on the http build |

Landing: not before fault 1 is fixed; then restack on LIVE e0932001 (built-only) + re-run kit-stage / kit-talk-two / kit-scene-nofig; baseline + ksg-anchor land with r12; sếp's LOOK OK required.

---
## RE-REVIEW 8 (append) — review/e2-kit-card-r12 bb5b7906 (round 13: scroll cue when figure hidden; picture load-state; kit placeholder plate)

PRIORITY #1 CHECK: OD:2976 + law 10 (scroll cue, no blank box) + KIT.md §56.4 | LIVE now f1da90ab; bb5b7906 NOT a descendant (LE-6 restacks; LE-6 note: r12 PAUSED) | review/e2-kit-card-r12 bb5b7906 | claims: E2-KIT-3 (RV READY sent to me directly; FOREMAN E2 c8 rolled, no new ROOT id yet at the end of FOREMAN_E_STATUS).

### VERDICT: RV-E2-92 PASS review/e2-kit-card-r12 bb5b7906

| item | result |
|---|---|
| diff vs 2c98277b | jk2b.js (kitSceneArt: cue look on picture join/load/error + kit placeholder plate «Đang thỉnh tranh…» when no own label, not on thumbs), jk4.js (no-figure CSS keyed on `.ksart:is(.kok,.ksart-ld)` = picture LOADING or LOADED, not `<img>` presence), jksize.js (`kscFigUp`: the «container holds the figure column» cue exemption only while the figure is DRAWN; `.dlg > .body` watched), KIT.md, tests (new kit-scroll-last, kit-pic-miss; kit-scene-nofig `nocue` line + `.k3mpor` framed face portrait no longer counted as a figure — a kit face part, not a figure: accepted). No baseline / floor file touched. dupfn = LIVE, one-core PASS. PASS |
| my fault 1 (scroll cue) — kit-scroll-last.js (real mouse WHEEL over the list, cue at top / off at end, REAL click on the LAST card), Fold + iPad: evpick, itarget, shop, plantsv | r13 ×5 runs: PASS in 4 (alone ×3 + one under load) incl. cue0 true on every scrolling list, last card reached and answers a real click, cue gone at the end; ×1 under heavy parallel load: iPad shop «last card did not answer a real tap» (the card label still read «Đang thỉnh tranh…» = its picture was still loading, the list was still shifting) — not reproduced in 4 further runs. The same test on 2c98277b: FAIL both devices, 8/8 scrolling lists «no Kéo xuống cue» (evpick, itarget, plantsv Fold+iPad). PASS (note the 1/5 load flake of the tap step) |
| kit-scene-nofig `nocue` line | r13 ×3: ALL PASS F 0, 0 «scrolls with NO Kéo xuống cue» lines (Fold 70/73/71, iPad 70/74/70 hosts, modalPic 16–19); the same test on 2c98277b: iPad F 5 (5 nocue lines; Fold 0 in that run — hosts open at random). PASS |
| MAIN (b) CDN-miss / failed picture: kit-pic-miss.js (network ABORT of every scene picture, evpick/j7c/night1/giftpick/vlget, Fold + iPad) | r13: ALL PASS — no blank box: j7c/night1 show the placeholder plate (534×108 / 534×54 Fold, 352×97 iPad), evpick/giftpick/vlget drop the art and the figure column is back. BLANKBOX=1 negative probe FAILS (night1 Fold 534×54, iPad 352×97 «BLANK BOX»); 2c98277b twin FAILS (j7c, night1 blank boxes). PASS. Transient state the author names (img of a failed art stays, figure column hidden, placeholder + name header show) accepted: no blank, nothing lost. |
| LOOK Fold + iPad (shots r8-*-modal-hosts-r13-contact.jpg): shop, j7c, night1, vlget, evpick, giftpick, plantsv, tsgiftpick, hireCard, palCeremony | header row + full-width picture + text unchanged from the 2c98277b look; the «Kéo xuống» pill now sits at the bottom of palCeremony / long lists; no leftover «Đang thỉnh tranh…» text on loaded pictures. PASS |
| regression | kit-face-r3 C1–C4 0, C2TF 0 (cards 208/204); kit-talk-two ×2 ALL PASS; kit-stage ×3 PASS; hook 97 ×3 PASS (238 / 235 / 232 figures, unmeasured 0, groups 4, static 6) = SIZE OK bb5b7906 (second signature); file://: kit-flip-move, kit-flip-fit, kit-card-sublink, kit-hand, kit-pick, badge-hand, dialog-fixed, kit-q72-back, kit-hand-hidden, kit-hand-sn, kit-talk-api, kit-pop-cards, kit-plaque-confirm PASS; kit-talk-ring boot timed out once under load (harness boot 60 s), alone ALL PASS. Full quickcheck not run. PASS |
| URL-only gates for MAIN 226 | `node dev/test/kit-scroll-last.js http://<host>/index.html` ×3, `kit-pic-miss.js`, `kit-scene-nofig.js`, `kit-stage.js`, `kit-face-r3.js` (all over http) vs LIVE f1da90ab twin; hook 97 QC_URL=http://<host>/index.html QC_KIT=<branch checkout>. kit-scroll-last / kit-pic-miss use the in-process route — runnable file-form too. |

Landing: unit PASS; bb5b7906 is NOT a descendant of LIVE f1da90ab → built-only restack (index.html / sw.js; jk2b / jk4 / jksize) by the lander + re-run of kit-stage / kit-talk-two / kit-scene-nofig / kit-scroll-last on the restack; baseline + ksg-anchor + all new tests land with r12; sếp's «LOOK OK» still required.
