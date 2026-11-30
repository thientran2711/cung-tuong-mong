# B-RV-1 (Foreman B reviewer, session_01N1tNP5YhJqHAUx9f2v4sK5) — report

depth 2 · START_CTX ~3 % (roll at ~43 %, ceiling 60 %)

PRIORITY #1 CHECK: OD 30/11 ~02:15Z (L2894 hc ring by phẩm bậc), OD 29/11 ~19:34Z («???» → role word), OD 29/11 ~20:31Z (accuse plaque) | main: jaccr.js (accuse-ready), jcharge chUseTxt, jkring/jkpick (KK90), jdf TALK-MERGE | review/*: kit-act-card3 4f34d50d, hc-ring-r4 89ca11b5, hc-ring-r3 a1540bbe, kit-act-card-rv208 38e65e24 | claims: RV-210 held both since 02:19Z with no verdict (MAIN_STATUS checked) → taken by B-RV-1 on Foreman B order.

KIT CHECK: reuses kitPick plaques (KIT §98 / §98.1 act card, kitActCore → kaRows), kitOdds, .ef g/r rows, kitNameTag / kitName, kitRing groups mode (§104 vòng nhóm) + ring tabs, KIT §104.6 WHEEL CAP. No new kit part. kit-std-scan REPORT_ONLY (root index.html, Fold + iPad): X06 12 · X08 4 · X18 0 = LIVE identical (both branches).

## 1. review/kit-act-card3 (B-KIT-JOBS act-card3) → review/kit-act-card3-rvb1

LIVE moved 5× during the review (a2e40e74 → 93b74df9 → e4d1082a → fc86f259 → 7914b64d → 1a63f5e8); re-merged each time:
- a2e40e74: assemble (+jaccp after jaccr), CHANGE.
- 93b74df9: j8 pushFront keeps act-card3 `rpic` + LIVE PREG-SEQ night().
- e4d1082a (bundle-w): j78 = act-card3 `chFailTxt` Bại + LIVE «Định tội theo chứng cứ» wording; jkpick = KK93 `pass()` wrapper with LIVE KK90 order (picture drops LAST); jkring = LIVE `ringNightBg` name; KIT.md §104.6 act-card3 version (group-slot-fit sentence).
- fc86f259 / 7914b64d: built + CHANGE + assemble list only.
- 1a63f5e8 (TALK-MERGE): jdf dfChoiceActs = LIVE TALK-MERGE line (tsw title, tonx costs, set order) + act-card3 KK93 `src:b.outerHTML` (`info:""`).

Tests (Fold 755x1000 + iPad 1180x820): accuse-plaque PASS · no-unk-scan PASS · accuse-ready PASS (1 FAIL under quickcheck load, 4 reruns PASS; LIVE PASS) · kit-act-card PASS (rare FAIL «Nói với … rows at rest (none)» = test taps a group board before its person board opens; navigation plaques have no rows by design; also seen on the hc stack, not on LIVE-specific code) · act-card-scan ALL HOSTS · kit-no-overlap ALL PASS · kit-title-name PASS · look-family PASS (one G4 FAIL in a quickcheck run, 2 reruns PASS, LIVE PASS) · next-dead (one G4 FAIL in a quickcheck run, 2 reruns PASS, LIVE PASS) · kk89b-wheel7 flaky (crowd-seed race, known harness race fixed by hc-ring r3 kit-ring-boot o.hold).
Quickcheck --runs 5 (interleaved A/B): on a2e40e74 PASS render 270/289 tab 647/643 buổi 2064/1903 tasks>200 45/31 (8-run pooled 42/34 = +24 %, report only) · on fc86f259 perf PASS render 257/296 tab 569/510 buổi 2460/2157 tasks 46/38.
Stills looked at: accuse plaque none / one / full, closed + lifted, Fold + iPad; Hành sự «Tố giác» card; P2 group ring.
Laws: 2 ok (one flat set, no tier inside tier) · 3 ok on the plaques (Tốn / Thành / Bại real) · 4 ok (chFailFx one effect, one-core-guard PASS) · 6b ok (role word for strangers) · 7 ok (odds words) · 9/11 ok (one render, family scan «???» 11 → 0).

FOLLOW-UP FOR D-EVID-DOOR (pre-existing on LIVE, jaccr.js not touched by act-card3): Hành sự «Tố giác» card (jaccr accrCard) shows Tốn «2 khắc» only, while the door plaque and the person card show Tốn «2 khắc · Chứng cứ N» (jcharge chUseTxt, the pieces really spent) → same act, two Tốn (law 3/4, OD:L1095).

## 2. review/hc-ring-r4 89ca11b5 (B-HC-RING-4) → review/hc-ring-r4-rvb1

hc-ring-r4 alone conflicts with LIVE in jkpick/jkring (it carries KK93/kk-wheel7 like act-card3) → stacked ON TOP of review/kit-act-card3-rvb1 (assemble jhcring after jkpp; KIT.md §104.6 act-card3 version; KIT_REQUESTS both; CHANGE + hc line). Land order: act-card3 first, then this (it contains act-card3).
Code: jhcring (6) rank level on Phi tần only (HC_RANKED ["rv"]), ranks from the game's own rkOf, empty ranks hidden, lãnh cung / đã khuất own slots, >cap neighbours merged «A – B», «Tất cả bậc» caller tab, BAL.hcring.rankShow (law 4). Owner order OD 30/11 ~02:15Z met; rank level = navigation, not a choice tier (law 2 ok).
Tests: hc-ring-rank Fold + iPad PASS (+HCBIG PASS; HCMUT=1 must-FAIL → FAIL 10 ✓) · kit-ring-info PASS · kit-ring-band PASS · kit-ring-oldleft old left 0 · kit-act-card PASS · accuse-plaque PASS · kit-no-overlap PASS · look-family PASS · act-move-reach «hh person miss» for one consort = pre-existing (worker's r3 control; LIVE run crashed in setup) · shots 755x1000@2, 1000x755, 1180x820@2, 1366x1024@2, 844x390, 390x844: ring opens, 6–7 rank slots, page errors 0, no horizontal overflow; looked at: front rank shows its plate «Thường tại» + «5 người»; a 1-person rank shows the person plate; focus shows «Xem từng người».
Quickcheck --runs 5: 89ca11b5 vs LIVE 93b74df9 PASS (render 291/282 tab 559/645 buổi 2279/1898 tasks 37/46) · stack on 7914b64d PASS (255/283, 560/595, 2068/2328, tasks 38/47).

## Verdicts (30/11 ~12:40Z)
- **act-card3 → FAIL 2** on LIVE 1a63f5e8 (review/kit-act-card3-rvb1 d5c89159 = LIVE 1a63f5e8 + act-card3; the same branch on LIVE 7914b64d, 89cd208e, was a full PASS incl. quickcheck — TALK-MERGE + word-clear landing broke two act-card checks). Fix list FOR FOREMAN D / D-EVID-DOOR (per Foreman B 07:14Z; act-card3 author archived), base = review/kit-act-card3-rvb1 d5c89159:
  1. iPad 1180x820, Dư đồ person board with a TALK-MERGE set (Trò chuyện · nhẹ / Thách đấu · vừa / …): the LIFTED plaque «Mượn son phấn · nhẹ» (disabled, «son phấn còn đủ») covers the plaque «Cùng cung» under it (kit-act-card slot 2 «no plaque overlaps» FAIL). KIT §98 Chọn v2: the lifted plaque never covers the row below — the rows at rest (KK93) + the «· nhẹ» titles make the plaques taller; fix in the ONE kitPick layout (law 9/11), re-run kit-act-card + kit-no-overlap Fold + iPad.
  2. «Khiêu khích» plaque Mất ≠ its card: plaque «Bại nàng → ta: thiện cảm 0, oán ta ++, ghen ++» vs card «nàng quý ngươi 0, oán ngươi ++, ghen ++» (kit-act-card «Mất = card» FAIL, iPad): one row source (law 4, kitActCore → kaRows must read the card's own words after LIVE word-clear), and a «… 0» item must not show (law 3; act-card3's own rule «never … 0»).
  3. (test) kit-act-card group slot: the check runs on the group board («Đứng nghe» / «Nói với …», navigation plaques with no rows by design) when the person board opens late → wait for the person board before «rows at rest».
  Also open (pre-existing LIVE, not act-card3): Hành sự «Tố giác» card (jaccr accrCard) Tốn «2 khắc» only vs plaque / person card «2 khắc · Chứng cứ N» (chUseTxt) — law 3/4; and TALK-MERGE «Cùng chơi · nhẹ / Thách đấu · vừa» Tốn «0 khắc · 1 khắc» (a «0 khắc» item; LIVE jdf tonx) → FOR MAIN / TALK-MERGE owner.
- **hc-ring-r4 89ca11b5 → PASS (code) · LAND BLOCKED on act-card3** — its own unit passes everything (hc-ring-rank +HCBIG, HCMUT must-FAIL, ring tests, 6 sizes, quickcheck x2); it carries the same KK93 / kk-wheel7 base as act-card3, so it can only land on top of act-card3: stack review/hc-ring-r4-rvb1 a240fd46 (= d5c89159 + hc-ring-r4; earlier 3a0e630c on 7914b64d full PASS, quickcheck PASS 255/283 · 560/595 · 2068/2328 · tasks 38/47; a240fd46 quickcheck PASS 278/252 · 572/486 · 1830/2247 · tasks 38/35). After act-card3 is fixed: merge the fixed act-card3 into review/hc-ring-r4-rvb1 (CHANGE + assemble jhcring after jkpp only), re-run hc-ring-rank + kit-act-card, then LAND READY.

## Queue / handover
- NEXT: review/kit-topbar-r1 d1d95551 (B-KIT-TOPBAR, KIT §107; author archived). Perf leg done by B-QC: QUICKCHECK line FAIL only on the absolute day-life ceiling (tasks 82 vs LIVE 106 → PASS per MAIN 213 RULE); render 363/421 tab 790/783 buổi 3360/3356. Still to do: merge on LIVE, `node dev/test/kit-topbar-scan.js <url> [shotdir]` (expect 47/0; KMUT=1 must FAIL), check landing with kit-ipad-fit-r1 dffd9389 (#kg82, no double offset either order), shots at the 6 sizes, kit consistency of the top bar.
- Then (Foreman B order): B-MAID-ACCUSE RV READY, B-COOP-THING-2 / coop relive RV READY.
- Worktrees: /home/user/wt/rvb1 (act-card3 rvb1, server :8811), /home/user/wt/rvb1h (hc stack, :8812), /home/user/wt/rvb1ho (handover branch).

## 3. review/kit-topbar-r1 d1d95551 (B-KIT-TOPBAR, KIT §107 TOP BAR ALWAYS VISIBLE, OD 30/11 ~06:10Z L2915) → review/kit-topbar-r1-rvb1 ce5c646f — **PASS**
KIT CHECK: reuses kscnGeo (scene edge), kitOvX ✕, #modal / .dlg frame caps, jtut coach place; ONE kit change (jktop.js, last module) for every overlay root (law 9/11).
Merged on LIVE 1a63f5e8: assemble = LIVE list + jktop LAST. Reviewer small fixes: (a) CHANGE line added (a player-visible change had none): «Thanh thông tin trên cùng nay luôn hiện: mọi khung, thẻ, bảng mở ra đều nằm dưới thanh, không còn che.»; (b) dev/test/kit-std-scan.js X19: a full-area layer that now starts under the bar (--ktb, e.g. the buổi transition .btr) is still a full layer, not a toast → scan = LIVE baseline (X06 12 · X08 4).
Tests: kit-topbar-scan 755x1000 + 1180x820 + 1366x1024 + 390x844 → 92 pass / 0 fail / 8 by design (title screen, tour step lighting a bar part); KMUT=1 must-FAIL → FAIL 34 ✓ · look-family PASS · next-dead PASS · kit-board-ipad PASS with kit-ipad-fit-r1 dffd9389 merged on top (order topbar → ipad-fit; no double offset, mini-game rules frame under the bar) · quickcheck --runs 5 PASS (render 266/300 · tab 555/487 · buổi 2311/1971 · tasks>200 36/36; day lives [43,35,37,35,33]) + B-QC on the author sha (PASS per the 05:28Z rule).
Stills looked at (Fold + iPad): XL «Sử ký» long no-options frame (sếp's case) now under the bar, identity card, mini-game rules — the bar stays whole on every one.
Laws: 9/11 ok (one kit rule, whole group of 30 frame kinds) · 10 ok (frames fit, no new scroll) · 12 ok (both devices).
LIVE moved to 77352d20 after the PASS: re-merge = assemble list + CHANGE + built only (dry-run checked) — keep jktop LAST.

## HANDOVER (B-RV-1 rolls at ctx ~41 %: START 3 % + 40 % → successor opened by Foreman B)
Done: act-card3 FAIL 2 (fixes FOR D-EVID-DOOR, base review/kit-act-card3-rvb1 d5c89159) · hc-ring-r4 PASS code, land blocked on act-card3 (stack review/hc-ring-r4-rvb1 a240fd46) · kit-topbar PASS ce5c646f.
Queue for the successor (Foreman B order): B-MAID-ACCUSE RV READY, B-COOP-THING-2 / coop relive RV READY; re-check act-card3 once D-EVID-DOOR pushes its fixes, then re-stack hc-ring-r4 on it (CHANGE + assemble jhcring after jkpp) and re-run hc-ring-rank + kit-act-card.
Lessons: LIVE moves every ~30–60 min → merge on LIVE, run the branch tests, then ONE quickcheck --runs 5 at the end; dry-run merge on the newest LIVE right before the verdict and say whether the re-merge is built-only. Flaky tests seen (rerun before failing anything): kk89b crowd-seed race, accuse-ready under load, kit-act-card group-board timing, look-family / next-dead gates inside quickcheck.
