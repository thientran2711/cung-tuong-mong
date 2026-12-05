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
