# ACCUSE-READY — report (worker ACCUSE-FIND, for MAIN 202 + RV-197c)

PRIORITY #1 CHECK: OD split-merge B1/B3 (26/11 ~21:00Z, 27/11 ~00:46Z/~01:00Z: ONE «Tố giác», pieces pick the charge, listener chTo) + OD 27/11 ~00:32Z/~00:42Z (Hậu cung card info-only, acts in Hành sự / Dư đồ) | main: j8.js:180 ACT accuse, jcharge.js:147 accOK=chOK, j78.js:192-209 evidenceActs, j79.js:971 kitEvidencePanel, jpcf.js:53 evidence chip, jkpp.js (§6.4b, .kppact hidden), jdoor.js:216 P11 «Tố cáo» door | review/*: review/kk-habit-tab 91b60507 (KK84, edits jkpp.js — this branch does NOT touch jkpp.js), no accuse-ready branch | claims: none.
KIT CHECK: reuses .chip.kchipb (§9 «Đã biết ›» link chip) + tones .ok/.hot, Hành sự deck card (j19), kitNotice (§42.2), kitEvidencePanel (j79), act card Cần row (§6.2), j78 evidenceActs/evidenceDo, jcharge chReady/chNeed/chChase. No new CSS look; one CSS line wires the existing §6.2 exception.

Owner question (29/11 ~18:15Z, iPad 1180x820): «Ủa, rồi mấy nút tố cáo tố giác khi có đủ bằng chứng nằm đâu rồi».

## 1. Finding (LIVE be5d963e, real taps)
- Only roads to «Tố giác»: (a) Hậu cung › Phi tần › her card › «Thông tin» › small info chip «Chứng cứ N ›» → evidence panel › «Dùng chứng cứ» › «Tố giác»; (b) Dư đồ pop-up door «Tố cáo» (P11) only when in the same place. None in Hành sự, stage, «Giao tình».
- Why hidden: KIT §6.4b (OD 27/11) made the card info-only (Tìm gặp · Ghé cung; acts in hidden .kppact); the chip reads as a fact, no ready look, no notice.
- Extra faults found on the road: (1) iPad: the panel's act cards were a §101 «hand» drawn ON TOP of «Chứng cứ đang giữ» rows; (2) disabled «Tố giác» showed no reason (§6.2 exception not wired, Cần row hidden by fold CSS); (3) its Thành read «Không được gì thêm» (the accused's punishment parsed as her loss) — law 3.

## 2. Fix (branch review/accuse-ready, base LIVE be5d963e, merge-base holds)
| Place | Before (LIVE) | After |
|---|---|---|
| Person card chip | «Chứng cứ 4 ›» plain hot chip | ready: green kit chip «Đủ chứng cứ tố giác ›»; else «Chứng cứ M/N ›» (pieces of the closest charge / its need) |
| Hành sự | nothing | «Tố giác» deck card ON TOP per consort with a full charge (Tốn khắc, Thành punishment, Bại = road's own «hỏng»); tap → evidence panel |
| Panel open | top of panel | ready charge → opens scrolled onto «Dùng chứng cứ» (MAIN 202 rec 1) |
| Notice | none | ONE kitNotice «Đủ chứng cứ tố giác <tên>» (action «Xem chứng cứ»), first time a charge is full |
| Evidence panel layout | hand over the rows (iPad overlap) | kit list (KIT_HAND.notKinds += evidence); overlap 0 |
| Disabled road | greyed, no reason | Cần ✗ «cần 4 chứng cứ, đang có 1; cần 1 nhân chứng, đang có 0» visible |
| Thành of Tố giác / Trình HH / Xử tội | «Không được gì thêm» | «<tên> bị giáng một bậc và đày vào lãnh cung» / «chịu phạt theo tội» (green) |
LAW 11 family: every evidence-spent road in the panel — Tố giác (accuse), Trình Hoàng hậu (trinhhh, also named «Tố giác»), Xử tội (judge), Uy hiếp, Bán (j78 nf «cần 1 chứng cứ, đang có M», unchanged, now visible when disabled via the §6.2 exception, which covers EVERY disabled option card game-wide).
LAW 1: NPCs accuse her through the same gate (jcharge accOK = chOK(a,t)); test: NPC with 0 pieces cannot, after 3 pieces can, accOK===chOK. Her mirror warning = jaccw «aw:» (unchanged).
KIT §6.4b kept: still 0 act buttons on the card (kit-person-panel PASS). With 0 pieces no chip is added (an extra line made one iPad «Thông tin» tab scroll 46 px → removed).

## 3. Tests
- `node dev/test/accuse-ready.js <url> W H out tag`: branch Fold 755x1000 PASS, iPad 1180x820 PASS; LIVE FAIL (partial chip, ready chip, disabled road, hand overlap, notice 0, deck card, accuse tap) = the before.
- `kit-person-panel.js` Fold exit 0, iPad exit 0 (after the 0-piece fix).
- `charge-taps.js` iPad: branch and LIVE behave the same (searches did not fill in that random run on both; page errors 0).
- kit-std-scan REPORT_ONLY (dev/index.html, Fold + iPad): «KIT-STD-SCAN FAIL 16 (2 rules)» = X06 bare odds word in the §6.4b «Tìm gặp» button (.kbtn.kppb) and X08 «Dạo này» ellipsis (.kone-t) — jkpp / jpcf parts this branch does not touch; 0 hits on chứng cứ / Tố giác parts; page errors 0.
- Stills looked at (scratch, not in git): /home/user/wt/accuse/shots br-{755,1180}-{1panel-partial,2notice,3card-ready,4hanhsu,5panel-ready}.png.

## 4. Notes for the reviewer
- index.html / sw.js not committed (lander rebuilds). New save field S.accrN (old saves: absent = {}).
- Pre-existing, not changed: the act-art category of «Tố giác» reads «Hại người» (j79 KIT_ACT_CATS regex /tố /) while jdoor P11 says Mưu kế.
- Coordination: KK84 (review/kk-habit-tab) edits jkpp.js only — no overlap; assemble.py one-line append at the end may need a trivial merge.
