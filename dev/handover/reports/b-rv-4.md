# B-RV-4 (Foreman B reviewer, session_01N1tNP4PjXEUK2NXEYSTqpz) — report

depth 3 · START_CTX ~4 % of the 1M window (get_session reads 0; own estimate) → roll at ~44 %, ceiling 60 %

PRIORITY #1 CHECK: claims B-RV-1 (archived) → B-RV-4 | reports/b-rv-1.md (FAIL 2 list, queue, lessons) | review/*: kit-act-card3-rvb1 d5c89159, kit-act-card3-rvb1-fix 6e91168c (KEEPER OK B-KIT-ROWS-4 13:45Z), hc-ring-r4-rvb2 12edc5f0, coop-thin-g-relive-r1 e76813e8 | main 77352d20 (now 6d7126ea).

KIT CHECK: reuses kitPick plaques (KIT §98 / §98.1 act card, kitActCore → kaRows), kitOdds, .ef g/r rows, kit word pop-up (kpPop), KIT §98 LIFT NEVER COVERS (makeWay). No new kit part. kit-std-scan REPORT_ONLY (root index.html, Fold + iPad): X06 12 · X08 4 · X18 0 = B-RV-1 baseline.

## 1. act-card3 fix review/kit-act-card3-rvb1-fix 6e91168c → review/kit-act-card3-rvb4 c5d3d42b — FAIL 1

Merge on LIVE 77352d20 (ed4e091a): assemble union (+ jaccp after jaccr, + jnhv after jkmapban); jkring wants() union (LIVE NHV.owns guard + act-card3/hc ringPlan check, kitRing.plan); CHANGE = act-card3 line; index/sw rebuilt. LIVE then moved to 6d7126ea (CHANGE line only → built-only re-merge).

B-RV-1 items:
- (1) lifted plaque covers the row below → FIXED (kit-lift-scan Fold + iPad PASS 186 / 156 / 154 lifts across runs; KMUT=1 must-FAIL → FAIL 5 / 9 ✓; kit-act-card PASS; kit-no-overlap ALL PASS (root index.html)).
- (2) «Khiêu khích» Mất ≠ card / «… 0» → FIXED: plaque «Thành thiện cảm −− · Bại nàng quý ta −−» = card rows; scan of 489 plaques (3 seeds × 2 devices, reviewer scratch scan): no unsigned zero piece on any plaque.
- (3) kit-act-card group-board timing → fixed in the test; still flaky once in 4 runs under 3 parallel jobs («Nói với … rows at rest (none)»), PASS alone.

Reviewer small fixes on review/kit-act-card3-rvb4 (kit code → KEEPER OK asked of B-KIT-ROWS-5):
- e597e6b6 (law 3/4, plaque = card, whole family): a rolled act's either-way gain (the card's «Được ngay» row, block a) was labelled «Thành» on the plaque (e.g. «Khiêu khích» «nàng ta chuộng giản dị: quý ta +», 8 hits / 489 plaques) → jfocus `gainParts`: «Được ngay …» first, then «Thành …», as the card prints; family scan after: 0 label mismatches. KIT §224 note.
- c5d3d42b (law 11, KK54 MAIN 171): NEW in 6e91168c's makeWay last resort — on iPad a widened lifted plaque (closed «Khiêu khích», row 3 beside «Xin Hoàng hậu che chở · nặng»), scaled ×1.05 about its centre, reached ~9 px over its own-row neighbour; rem() then read that neighbour as «below» and capped the plaque at 24 px: name and rows hidden, only odds bar + «Tốn 1 khắc» left (seen in 2 runs, timing-dependent). Fix: own-row plaques are never above / below in makeWay, and the scaled lifted box is nudged back inside its own span. New `dev/test/kit-lift-wide.js` (forced wide lifts): 6e91168c build FAIL («Khiêu khích» h 25, covers its neighbour), c5d3d42b PASS 28 / 43 / 41 / 47 forced lifts; lift-scan + name-visible scratch scan 6 seeds ~825 lifts PASS. KIT §98 LIFT NEVER COVERS note.

**FAIL 1 (FOR B-HC-RING-4, base = review/kit-act-card3-rvb4 c5d3d42b):**
1. `dev/test/kit-pick.js` FAIL on the act-card3 unit (already on 6e91168c alone; LIVE 77352d20 ALL PASS), Fold + iPad:
   (a) «liftsmall»: the LIFTED plaque's row 1 (odds bar · word · Tốn) wraps over 4–5 lines (rule ≤ 3, KK54 MAIN 171; KIT §98.1 «the small line wraps to 2 lines instead»): «Mong manh Tốn 1 khắc» = 5 lines at 160 px; real board Fold «Khiêu khích» lifted: bar / «Rất vững» / empty line / «Tốn 1 khắc» — the odds word drops under the bar and blank lines open (law 10). Fix in the ONE lifted-plaque layout (kpk-slim / kpk-sm / kac-r1), whole family, Fold + iPad.
   (b) «layout … (closed: second line of text shows)» is the OLD hidden-at-rest rule that KK93 (owner 29/11 ~20:33Z, rows at rest) overwrote (law 14) — update kit-pick.js in the same branch (rows at rest visible and inside the box; keep the name-clip checks), so kit-pick is green again.
   Then re-run kit-pick, kit-act-card, kit-lift-scan, kit-lift-wide, kit-no-overlap (root index.html) Fold + iPad.

Other tests on ed4e091a / e597e6b6 / c5d3d42b: accuse-plaque Fold + iPad PASS · accuse-ready PASS · one-core-guard PASS · act-card-scan ALL HOSTS · next-dead FIX-6 PASS · kit-title-name PASS. Quickcheck: asked of B-QC for ed4e091a (13:59Z), result pending → re-run on the fixed branch. Old save: not run (FAIL first).
Laws: 2 ok (one flat set) · 3/4 ok after e597e6b6 (plaque = card, no «0» item) · 7 ok · 9/11 ok after c5d3d42b (one makeWay for every lift) · 10 FAIL (item 1a) · 12 checked both devices.
Pre-existing LIVE (not this unit, already FOR MAIN by B-RV-1): TALK-MERGE «Cùng chơi · nhẹ / Thách đấu · vừa» Tốn «0 khắc · 1 khắc».
Note: kit-no-overlap must be given the ROOT index.html (dev/index.html has no charset → «Invalid or unexpected token» → timeout).

## 2. hc-ring-r4 restack review/hc-ring-r4-rvb2 12edc5f0 — WAITS for the fixed act-card3 (it contains 6e91168c); after the fix: merge the fixed act-card3 into it (CHANGE + assemble jhcring after jkpp), re-run hc-ring-rank (+HCBIG, HCMUT must-FAIL) + kit-act-card + kit-lift-scan.

## Queue / handover
- Next: act-card3 re-check when B-HC-RING-4 sends RV READY on rvb4; then hc-ring-r4 restack; then coop-thin-g relive (B-COOP-THING-3) when RV READY.
- Worktrees: /home/user/wt/rv4 (act-card3 rvb4), /home/user/wt/live (LIVE 77352d20 build), /home/user/wt/fix0 (6e91168c build), /home/user/wt/ho (handover).
- Lessons: run heavy page tests ≤3 in parallel (boot timeouts «boards seen 0» at 6+); a reviewer scan that reads plaque text must use innerText (hidden lifted rows) and space-joined card text.

- (30/11 15:44Z) KEEPER OK (B-KIT-ROWS-5) for e597e6b6 + c5d3d42b. Merge note: B-KIT-FLIP f893fa68 edits the same makeWay lines → second lander unions and re-runs kit-pick + kit-lift-wide + kit-lift-scan + kit-r4; kit-tier-rows-r5 touches jkpick/jfocus elsewhere (union).

## 3. review/kit-look-x bd8eb704 (B-HC-RING-4, test-only) → review/kit-look-x-rvb4 234a8e54 — PASS
Old scan + reviewer-injected lag → FAIL 2 («gone» ✕, Fold + iPad); new scan PASS, new + LD_MUTATE=lag PASS; merged on LIVE 5b9b9830 cleanly.

## 4. review/kit-plain-frame 6a207879 (B-KIT-TALK) → review/kit-plain-frame-rvb4 73340b58 — PASS (see MAIN_STATUS line)

## 5. review/kit-perf-recalc-2 c97b520d → review/kit-perf-recalc-2-rvb4 8acc7b6c — PASS (MAIN_STATUS line)
## 6. act-card3 rvb5 c92876e7 — fix confirmed, restack on e4aca93f pending (7 source conflicts)

## HANDOVER (B-RV-4 rolls: START ~4 % + 40 % ≈ 44 % of the window reached by own estimate; get_session reads 0) — the coordinator (Foreman B child 3 session_01N1tNP4xbhZ7FChxNy4RCDN) opens the successor
Done: act-card3 6e91168c FAIL 1 → rvb5 c92876e7 fix confirmed (restack pending) · LC51 f500fb80 merge check PASS · kit-look-x PASS 234a8e54 · kit-plain-frame PASS 73340b58 · kit-perf-recalc-2 PASS 8acc7b6c.
Open for the successor:
1. act-card3: when B-HC-RING-4 sends RV READY for the restack of rvb5 on LIVE e4aca93f (7 source conflicts jdf/jdfv/jfocus/jkhand/jkpick/jkstage/KIT.md): check every hand merge (`git diff <LIVE> <sha> -- <file>`, each side's own lines; kit-tier-rows' jkpick/jfocus parts kept), run kit-pick, kit-act-card, kit-lift-scan (+KMUT=1 must FAIL), kit-lift-wide, kit-no-overlap (ROOT index.html), accuse-plaque, one-core-guard, kit-std-scan (X06 12 · X08 4 · X18 0), quickcheck via B-QC session_01N1tNP2BorsrmkBWjMMUP5H (my ed4e091a request is stale: redirect it to the restack sha). Then hc-ring-r4 restack: hc-ring-rank (+HCBIG, HCMUT must FAIL).
2. coop-thin-g relive (B-COOP-THING-3 session_01N1tNP6WFVTWX9x8yhdz2iU) when RV READY.
3. B-LC51-UNIT (Foreman B queue).
Scratch tools (not in git): reviewer card-vs-plaque scan, lift name-visible scan, main-road card shot — rebuild from this report if needed. Worktrees: /home/user/wt/rv4 (act-card3 rvb5), /home/user/wt/kp, /home/user/wt/pf, /home/user/wt/lx, /home/user/wt/live (LIVE 5b9b9830), /home/user/wt/fix0, /home/user/wt/lc51, /home/user/wt/ho.
Lessons: ≤3 heavy page tests in parallel; kit-no-overlap needs the ROOT index.html; reviewer scans must read innerText; never run a merge in a worktree a background test is reading.
