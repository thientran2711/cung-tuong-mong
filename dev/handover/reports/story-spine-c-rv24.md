# RV-D-24 — review of review/story-spine-c 4b762dcf (STORY-SPINE-F) for FOREMAN D

PRIORITY #1 CHECK: OD laws 3/7/9/10/11/12 | main LIVE 705128c6 | review/story-spine-b c6695fbf (RV-D-15 PASS) + review/kit-hud-slot2-fold 061a24ba (B-CHAIN-3, ★ KIT READY, B-RV-8) | reports story-spine-b §E/§F, c-look-1 Gate 2 [S1], b-chain-3 JOB 1 | claims: this review only.
KIT CHECK: reuses kitHudSlotAdd §32.1s2 (`vs` field of the hook + samples 4th field), kitHudSlotFit t0/t1/t2 (B), oddsChip, kitStatEsc, kitGoalDetail §72 rows via chapModel.risks → kitRows; checklist dev/kit/KIT_CHECKLIST.md.

## VERDICT: **FAIL 1** — the delta itself PASSES (on LIVE 705128c6, 3bd86af6), but LIVE moved to **269f21d2** (LE-2 bundle 2) during the review and the unit does not land on it: story-spine-fix NIGHT FAIL (item 1). review/story-spine-c-rv24 **e85a762a** = 3bd86af6 + merge LIVE 269f21d2 (conflicts resolved, FF of LIVE) is ready for the fix.

### FAIL 1 (law 2 / law 3; FOR FOREMAN D, jss night hook — pre-existing story-spine-b code, broken by LIVE's night rewrite, not by F's delta)
LIVE 269f21d2 brought RV-E2-22/36 «e2-night-flow»: j8 PEND.night2 is now ONE flat set Nhẹ «Tựa vai lắng nghe» · Vừa «Xin ân» · Nặng «Thì thầm…»; «Xin ân cho gia đình» was merged into «Xin ân · vừa» (owner OD 30/11 ~13:50Z (B), law 2). jss.js:251 still looks for `x.n==="Xin ân cho gia đình"` → `ix<0` → returns the night unchanged, so with a «xin cho gia tộc» Việc tháng open the night no longer carries the mission (the STORY-SPINE-B «night = the mission's member» road silently disappears).
Repro: e85a762a, offline build, `node dev/test/story-spine-fix.js` → `NIGHT FAIL … "why":"night has no mission line"` (2/2 roads tt, td); same test PASSES on 3bd86af6 (LIVE 705128c6).
Fix (D, design call for the worker): re-seat the hook on the new set — the mission member must take the slot of its OWN tier in the flat set (law 2: never a Nặng on the «· vừa» button), e.g. «Xin ân · vừa» ⇄ the mission's Vừa member (match by `tier`, not by the old name); update the jss header/comments (lines 16, 189, 247) and story-spine-fix NIGHT to the new names. Then rerun story-spine-fix + chipstate.

### Re-gates on e85a762a (= unit on LIVE 269f21d2; offline build)
- story-spine-chipstate ×3 **PASS 3/3** (Fold + iPad, all 5 states, PLACE + TAP) · emtap vừa **PASS** · nặng FULL=1 **PASS** · story-spine-ways **PASS 13** · story-spine-oldsave vs 269f21d2 **PASS** · one-core-guard **PASS** · kit-std-scan this build **0** = LIVE 269f21d2 **0** · 0 file deletions.
- **story-spine-fix FAIL (NIGHT)** — item 1; SELECTION / ENEMY / ONECORE parts PASS.

### Conflicts for the lander (merge onto 269f21d2, done in e85a762a)
- dev/build/assemble.py: module list → LIVE 269f21d2 list (+ jempday, jhtseek, jpregroads, jgthai, jkharm, jhguest) then 'jssdat.js', 'jssdat-a.js', 'jssdat-b.js', 'jss.js' last.
- dev/build/jbaleff.js `j8:{…}` (one long line): disjoint keys → LIVE's line (pondDrown 75, kpHit lo 75, CONC-UP4) + ours `framedDG:1.3` after `framedDanh:12`.
- dev/site/CHANGE.txt: auto-merged (both sides' lines). index.html / sw.js = LIVE 269f21d2's → lander rebuilds.

## First pass (as briefed, LIVE 705128c6): PASS 3bd86af6 — details below

## Delta reviewed (over 582871bf = c6695fbf + LIVE 2d997dfd + kit 061a24ba): jss.js +5/-2, CHANGE.txt +1, story-spine-chipstate.js +25
- ssSlot: enemy month → `vs:"kẻ thù ra tay"`; ssSamples enemy row gets the 4th field so the kit measures it. Data only, no CSS, no markup.
- W("chapModel"): one «Việc tháng» row first in `risks` = escaped full matter (+ «kẻ thù ra tay») · còn N tuần + kit `oddsChip(c.odds)`, class "r" in an enemy month; drawn by kitRows (jgoal «Cần lưu ý», jchap rows67). Same data for the tap detail, inline rows and tabs.
- Odds word = ssChip `word()` = KIT_ODDS[oddsLv] over BAL.odds.cut (law 4/7). No %, no typed number.
- CHANGE line is cổ trang («ghi rõ «kẻ thù ra tay» cả khi hàng chật; chạm ô thấy đủ tên việc, số tuần còn lại và cơ may»).

## Laws touched
| law | result |
|---|---|
| 3 clear result | PASS — Fold enemy month now reads «Việc tháng kẻ thù ra tay» before the tap (C-LOOK-1 [S1] fixed); tap shows full matter + weeks + odds word |
| 4 / 7 one core, odds words | PASS — word() over BAL.odds.cut; every odds seen ∈ 7 bands (Mong manh, Khó lường, Tùy duyên); one-core-guard PASS |
| 9 kit first | PASS — only kit parts (hook data, oddsChip, kitRows); kit-std-scan 0 (LIVE 1) |
| 10 / 12 layout, devices | PASS — Fold: slot t2 155 px in #hud-mood LEFT of «Sắc phong», gap 9, inside header, 3/3 runs; iPad: t0 611–667 px same row, in frame |
| 11 whole group | PASS — every chip state (open/enemy/done/missed/none) checked STATE+LOOK+PLACE+TAP both devices |

## Gates (build = 3bd86af6 offline: CDN 403 → assets.py skipped, CDN manifest list empty; CDN stubbed; build NOT committed)
- story-spine-chipstate Fold 755x1000 + iPad 1180x820 ×3 = **PASS 3/3** (state ok, look ok 11–43 ms, PLACE ok, TAP ok: real hit on the chip, detail open, full matter, «kẻ thù ra tay» in enemy, odds in tap ∈ 7 bands, title full); 0 page errors, no h-overflow.
- story-spine-emtap: vừa **PASS** (Fold+iPad) · nhẹ **PASS** («minh oan: hỏng» both) · nặng FULL=1 **PASS** («minh oan: thành») · nặng (no FULL) **FAIL** — see below.
- story-spine-fix **PASS 4/4** · story-spine-ways **PASS 13**, page errors 0 · story-spine-oldsave vs LIVE 705128c6 **PASS** · one-core-guard **PASS** (fails 0, inline 2621 ≤ 3592).
- kit-std-scan REPORT_ONLY SUBS=0 Fold+iPad: **this build 0** vs LIVE 705128c6 offline **1** (X08 fold tab:court span.krv ellipsis «Trong cung: Chương 1: Sơ nhập cung môn.», a LIVE finding the unit does not have) — not worse.
- 0 file deletions vs LIVE.

## The Nặng emtap FAIL = pre-existing TEST issue, not the delta
Built the same merge with jss.js of 582871bf (= c6695fbf + LIVE + kit, WITHOUT F's delta): PICK=nặng (no FULL) **FAIL the same way** — the «Bị vu oan» hand holds only «… · nhẹ» and «… · vừa» (no Thái y → no Nặng member), click on a Nặng card times out, res «(none)». With FULL=1 (gives her a Thái y) it PASSES. **The test must be fixed** (test owner = FOREMAN D): PICK=nặng must imply FULL=1 (or report «no Nặng dealt» as SKIP, not FAIL). Not a FAIL of this unit.

## Notes (not FAIL of this unit)
- N1 (test, D): chipstate cs3 Fold «open» state shot still has the «Nhập cung» note («Ta … Tạ ơn») on top — the note-clear loop runs after STATE but the state shot still caught it in one run; PLACE/TAP ran on the clear screen and passed. Cosmetic for MAIN LOOK shots only.
- N2 (kit, B, known C-LOOK-1 [S3]): the «!» notice button overlaps the TRẦN NỮ seal on Fold (cs3) and sits near top-bar text — B kit item, unchanged here.
- N3 (open for MAIN, F already flagged): the «Việc tháng» detail row sits in «Cần lưu ý», below the first screen on Fold («Kéo xuống»).

## For the lander (first pass, LIVE 705128c6 — superseded by the 269f21d2 list above)
- Merge onto LIVE 705128c6: only dev/site/CHANGE.txt conflicted (union, both lines kept); assemble.py clean (no module-list conflict: LIVE 2d997dfd→705128c6 does not touch it). index.html / sw.js in git = LIVE's → **lander rebuilds** (real CDN).
- Trial merge onto review/ld1-bundle-8 23ca7ea5 (LD-1 ready to push: j72.js, KIT_REQUESTS, CHANGE, ev-face-num-scan): **no conflicts**.
- Looked at own shots 3× (scratch only, none in git): fold/ipadAir-{open,enemy,done,missed,none}.png, *-tap.png, *-tap-row.png across runs 1–3. Pictures blank/grey = CDN stub.
Handover: none needed. ~94% xong / ~83% chơi được

## RE-REVIEW (STORY-SPINE-G 5f3a1989) — VERDICT: **PASS e54785c0** (review/story-spine-c-rv24 = 5f3a1989 + merge LIVE 66db13f1 (clean) + RV test fix; FF of LIVE 66db13f1; 0 deletions; index.html/sw.js = LIVE's → lander rebuilds)
PRIORITY #1 CHECK: OD 30/11 ~13:50Z (B) (Xin ân merge), law 2 | main LIVE 66db13f1 (lb1-25 kit-label-net: jk4/jstatfx/jkitpage) | review/story-spine-c-rv24 5f3a1989 | report §STORY-SPINE-G (story-spine-b.md).
KIT CHECK: no kit part touched; the night set stays E2's kit hand (3 cards), the mission rides the data of «Xin ân · vừa».
Delta: jss night2 hook seats the open «gia» mission's VỪA member on the option with tier «vừa» + «Xin ân · …» (no old-name lookup); no Vừa member or Bạc she cannot pay → E2's set unchanged; emtap PICK=nặng ⇒ FULL=1; new story-spine-nighttap.js; CHANGE line cổ trang.
| law | result |
|---|---|
| 2 one flat set | PASS — night = 3 cards Nhẹ «Tựa vai lắng nghe» · Vừa «Xin ân» · Nặng «Thì thầm bên gối», one per tier; mission inside the Vừa slot, no 4th button (D ruling: in a «gia» month the Vừa slot = the mission — KEEP; law 2 kept) |
| 3 clear result | PASS — the «Xin ân · vừa» face = the member's real Tốn (Sức 1) / Thành / Bại; tap resolves the hồi in tier vừa |
| 4 / 7 | PASS — one-core-guard PASS; odds word via word() |
| 9 / 11 | PASS — no new UI; kit-std-scan 0 = LIVE 66db13f1 0 |
Gates on e54785c0 (offline build, CDN stubbed):
- story-spine-fix **PASS 4/4** (NIGHT: Vừa member, flat ≤3 one per tier, slot «Xin ân · vừa», one mission line, tốn shown, cost paid through chooseM, hồi done «vừa»).
- **Mutations:** (a) hook back to the old-name lookup → story-spine-fix NIGHT **FAIL** + nighttap **FAIL** (res none); (b) Nặng member seated on the «· vừa» slot → story-spine-fix NIGHT **FAIL**. The tests catch both.
- story-spine-nighttap (real touch) Fold + iPad **PASS** after the RV test fix below: iPad ×3 PASS, Fold+iPad PASS, «done: vừa».
- E2 night-flow / night-twoway / night-multi **PASS / PASS / PASS** on this build and on LIVE 66db13f1.
- story-spine-chipstate ×3 **PASS 3/3** (Fold + iPad, 5 states, PLACE + TAP) on LIVE 66db13f1's new kit-hud code.
- story-spine-emtap: vừa **PASS**; nặng (now FULL by itself) iPad PASS, Fold run 1 «no Nặng in 8 deals» (the known random draw: Nặng only when its odds beat Vừa; F saw the same), Fold reruns ×2 **PASS** («minh oan: thành», deals 3 / 1).
- story-spine-ways **PASS 13** · oldsave vs 66db13f1 **PASS** · one-core-guard **PASS** · kit-std-scan 0 = LIVE 0 · 0 file deletions.
**RV fix (test only, e54785c0):** story-spine-nighttap looked for the card 0.8 s after pushing the night; on iPad the night scene is still fading in («Chờ tin», dim screen) → no target, 3 of 4 iPad runs FAIL (also 1 of 3 on G's own base 5f3a1989, so not caused by LIVE 66db13f1). Now it waits ≤9 s until the «Xin ân · vừa» card can really be hit. After: iPad 3/3 PASS; the old-name mutation still FAILs.
Note for MAIN LOOK (not FAIL): the night «Xin ân · vừa» card face shows the mission's Tốn / Thành / Bại, but its visible rows do not name «Việc tháng «…»» (the words sit in the option line / Gợi ý data). If MAIN wants the month's name on the night card face, that is a kit card-face question for B.
Shots: scratch only, looked at (iPad night fade, iPad night hand 3 cards); deleted with this verdict. Handover: none needed.
