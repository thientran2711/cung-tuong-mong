# MAIN CHÍNH 209 — seat briefs (30/11 ~00:15Z). MAIN 209 = session_018GAZkC9nMzmANj2ZdMXkxk (ROOT, depth 0).
PRIORITY #1 CHECK: OD ILL 3 (L2867) / PREG 32 (L2869) / look-dedupe 11 | main illCure j13 + jemoact eaExtMe, preg chip j19 «th.N», dev/test/look-dedupe.js | review/* illness-cure(-rv183/193/195, already LIVE), preg-rate-r1(-golive), lc47-report, lr7-report | claims: none on ILL-ROOT / PREG-DUE / look-dedupe / UI lander / rules lander (B-KIT-JOBS 5wDtH2mC holds act-card3 → hc-ring r3 → result-gon r9 — do NOT touch those).

## EVERY SEAT — read first, in full (owner rules reach you VERBATIM there, OD:L1231)
1. ★ THE 18 LAWS + START_CORE.md (dev/rules/, handover branch claude/cung-tuong-mong-handover-hj0h8w); then START_WORKER.md (+ START_REVIEWER.md for reviewers); then ONLY the dev/rules/topic files your task touches. CLAUDE.md + dev/kit/KIT.md + dev/kit/VANPHONG.md.
2. Repo work in ENGLISH. Push only review/<topic> branches. Never main. No PRs. Sparse worktrees, fetch --depth=30 under flock /home/user/wt/fetch.lock.
3. Status lines go to dev/handover/MAIN_STATUS.md on the handover branch, prefixed «(dd/mm hh:mmZ) <SEAT> → FOR MAIN 209:». Also send_message to MAIN 209 for READY / FAIL / ROLL.
4. ROLLOVER (copied verbatim from TAKEOVER):
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 25 % of the window, and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 25 % of the window, ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
5. NO QUEUEING (OD 28/11 ~05:40Z, verbatim: "Cần thì cứ mở thêm người ghép và người duyệt, mắc mớ gì để việc xếp hàng"). WIDER RECS (OD 26/11 ~06:50Z): fix the whole family (law 11: scan script + before/after table), not only the literal report. Devices first: Fold 755x1000 + iPad 1180x820, LOOK at every still yourself.

## LC49 — UI LANDER (lane UI/kit/tests)
Read dev/reports/lc47.md «LC47 HANDOVER» on review/lc47-report 10af2038 and do exactly: (1) UI5k = UI5j a18e5a2d + LIVE 9b51ff5e (built-only) + the 5 unfinished unit runs + quickcheck ALONE (timeout ≥2400000) → «★ READY TO PUSH <sha>» to MAIN 209. (2) then UI6b = UI6 7e3fac53 (RV-210 PASS) + new LIVE + scroll-keep2 78bd2d42 (RV-211 PASS, source of 10492e17). GATE: merge-base --is-ancestor <LIVE> <sha>, 0 LIVE deletions, SWGATE empty, dupfn = LIVE. look-dedupe G4 FAIL 3 is pre-existing on LIVE (own worker LOOK-DEDUPE) — not yours. One READY in flight; if LIVE moves, re-merge built-only → quickcheck only.

## LR-RULES-8 — RULES LANDER (lane rules/numbers)
Read dev/reports/lr7.md «HANDOVER» on review/lr7-report and do exactly: lr11 418617fb → merge LIVE 9b51ff5e, gates, ask RV-210 session_018GAZkC7eNSuuUYUVkCNtjS to confirm the jkring.js resolution (ringTon dropped; Phe phái act cards must show Tốn), quickcheck ALONE + role-parity → «★ READY TO PUSH <sha>». Next in your lane: lr10 B3 (only after RV-209 says night-tray B3 = variance), NOTICE-ORDER f9381b46 + EV-DECLINE 7c802535 after RV-209 PASS, then ILL-ROOT when RV-212 passes it. Same GATE as LC49.

## ILL-ROOT — worker (owner bug, FIRST priority job)
Owner verbatim + MAIN's rules: dev/OWNER_DECISIONS.md row 29/11 ~23:05Z (line ~2867) — read the WHOLE row, apply every MAIN rule in it. Short map (row wins): j13 «Truyền thái y» −40 bạc (BAL.illCure.tyBac) at «nhẹ» can miss with NOTHING (law 3: no cost-only road); jemoact eaExtMe re-gives Chứng mất ngủ from her lo âu/căng thẳng mood ≥3 tuần and no card says the root. Whole family: every illness × every paid cure road × every mood-born illness; the cure card names the root in VANPHONG words, odds in the 7 words (law 7), numbers from BAL (law 4). Base LIVE 9b51ff5e. Branch review/ill-root. Test + scan + before/after table in dev/reports/ill-root.md. Reviewer: RV-212.

## PREG-DUE — worker
Owner verbatim: OD row 29/11 ~23:56Z/~23:58Z (line ~2869, CANON OVERWRITE) — read it whole. Chip/line reads ONLY «Mang thai N/T tuần» (T from BAL, one core); hidden: «Giấu thai N/T tuần» only to her; same short form EVERYWHERE (status chip, Hậu cung rows, person panel, Sổ ghi, every other pregnancy line — scan all). KIT FIRST (existing chip part; missing part → KIT_REQUESTS.md, stop). Base LIVE 9b51ff5e. Branch review/preg-due. Report dev/reports/preg-due.md. Reviewer: RV-212.

## LOOK-DEDUPE — worker (LIVE bug, Fold)
MAIN_STATUS 29/11 ~23:25Z line + dev/test/look-dedupe.js G4: (1) tap on the mood seal opens a panel titled «undefined»; (2) ONE tap on its ✕ does not close it (Q stays ["Tâm trạng · Ngươi"]); (3) saved kit notices come back body:false. Root-fix in the kit part; whole family = every seal/panel title source + every ✕ close path (scan). Base LIVE 9b51ff5e. Branch review/look-dedupe-fix. Report dev/reports/look-dedupe-fix.md. Reviewer: RV-212.

## RV-212 — reviewer (ILL-ROOT, PREG-DUE, LOOK-DEDUPE)
Independent review per START_REVIEWER: fetch each branch, run its tests yourself on Fold 755x1000 + iPad 1180x820, LOOK at stills, kit consistency scan, laws 3/4/7/9/11. Write «## REVIEW rN» in each report; PASS → «★ LAND <sha>» FOR MAIN 209 + the lane lander (ILL-ROOT → LR-RULES-8; PREG-DUE + LOOK-DEDUPE → LC49).
