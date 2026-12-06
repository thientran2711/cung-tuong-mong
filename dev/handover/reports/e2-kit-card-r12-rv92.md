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
