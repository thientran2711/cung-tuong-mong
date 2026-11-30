# B-RV-6 — Foreman B reviewer (opus): kit-wear-plaque, then b-chain
depth 4 · START_CTX ~3 % (get_session used_tokens 0; own estimate) · roll at ~43 %, ceiling 60 %.
PRIORITY #1 CHECK: OD wear row 1 hit, chain-audit OD ~08:05Z law 2 «NO MULTI-STEP CHAINS» | main LIVE d127a760 | review/*: kit-wear-plaque 58ef949662 on kit unit review/kit-tier-rows-rvb3b d6e1c180 (PASS, LAND READY); b-chain-r2 7ec65d2a + b-chain-ca4 7ebf70ea | claims: B-RV-6 by Foreman B child 3.

## REVIEW 1 — review/kit-wear-plaque 58ef949662 (B-KIT-WEAR, MAIN 217 ticket 15:45Z)
KIT CHECK: reuses kitPick (§98.1 post, §98.1h set rows, §98.20b face), jkpcard kitPcard host .kpc-host, KIT_PFO.side, kitWearSlots .kwear, KIT_PLAQUE.cord.gap — no new part, no private CSS (dev/kit/KIT_CHECKLIST.md lines touched: kit part only, KIT.md §98.1i written in the same branch).
Base: one commit 58ef9496 on d6e1c180; origin/main d127a760 is an ancestor (fast-forwardable after rvb3b lands).

### VERDICT: ★ PASS — LAND READY review/kit-wear-plaque 58ef949662 (lands right after review/kit-tier-rows-rvb3b d6e1c180)
| gate | result |
|---|---|
| law 11 family scan kit-wear-plaque.js (my run, both builds, Fold 755x1000 + iPad 1180x820) | LIVE d127a760 FAIL 67 (3 on the wear row: Fold maid B1 2 / B6 1 + lift 1) → branch ALL PASS 91 cases, 0 outside floor, 0 on wear, 0 overlap |
| kit-set-rows / kit-plaque-face Fold+iPad / kit-tier-rows Fold+iPad / kit-plaque-confirm / kit-pick | ALL PASS (1 run each, no flake seen) |
| kit-std-scan REPORT_ONLY | FAIL 16 (2 rules X06/X08, court tab) = LIVE 16, nothing from this diff |
| quickcheck 58ef9496 --runs 5 | old save ok · perf median new/live render 297/303, tab 624/630, buổi 2361/2530 ms, tasks>200 56/64 (one run 79 > ceiling 72; LIVE runs reach 77 too = box noise) · G4 q-softlock FAIL 2 + next-dead FAIL 4 in the run → A/B on a quiet box (http server, same scripts): branch PASS ×2, LIVE PASS → load flake (a build ran on the box during the run), not this diff |
| law 4 | no number outside KIT_PLAQUE (cord.gap) |
| law 9 / kit consistency (OD L1095) | ONE kit rule in jkpick (growHost = every .kpc-host / [data-kpkgrow]); all person-card hosts (pop + panel) take it the same way; stage / focus hosts unchanged; KIT.md §98.1i written; no private CSS |
| law 10 / 12 pictures (Fold + iPad, looked 3×) | before (LIVE): Fold maid board rows 4–5 hang over «Trâm/Hoa tai/Đeo tay…» wear row. After: wear row in the left column, board inside the card floor; B1 10 plaques all inside |
Code read: postBox H=Infinity for a grow host → never compact, over 0; build sets host height = board bottom + cord.gap; upFit + ResizeObserver disconnected in drop/destroy; external postBox callers (jkring plaqueNeed, jnhv pkRects) pass stage / nhv hosts, not .kpc-host → unchanged.
Author's look-points checked: (1) Fold maid card: facts (Tin cậy / Thích / Ghét) reached by scrolling the card, all visible after scroll, nothing cut (also iPad). (2) «Xử trí» merged face very tall (Fold lift: host grows to 1140, card scrolls) = kit-tier-rows matter, known. (3) iPad «Áo lụa mộc hồng nhạt» label cut at the left column bottom = LIVE too. (4) look-family not hit in my run.
NEW TICKET (pre-existing, LIVE same, not a FAIL): iPad pop person card SCROLLED (maid, scrollTop ~270–300) → the plaque board rides up over the sticky header rows (Tính nết / Sở trường), the group tabs «Giao thiệp / Mưu kế / Hầu hạ / Đi lại» and the card ✕ (measured overlap on LIVE d127a760 and on 58ef9496). Kit keeper: the board should stay under the header (clip the board to the card body below .pctabs, or keep the header out of the scroll). Family = every scrolling .kpc-host card.

## REVIEW 2 — review/kit-talk-log-z 394dd92e (keeper B-KIT-ROWS-7, K-TALK-LOG-Z, KIT §95.7; FOREMAN D RV-D-4 request)
KIT CHECK: reuses kitTalk (jktalk) T.full log box = kitDlgBox `.ktalk-full`, kit scene box `.kscn .dlg.kscn-box` — no new part; one CSS selector in jktalk (the ONE place that builds the log), so every kitTalk caller gets it (consistency: all talk scenes, OD L1095).
Base: one commit on review/kit-talk-at ad8ae6d4 (LAND READY by B-RV-5) → lands right after it (not on LIVE alone).
### VERDICT: ★ PASS — LAND READY review/kit-talk-log-z 394dd92e
| gate | result |
|---|---|
| kit-talk-api.js (my run, Fold 755x1000 + iPad 1180x820) | base ad8ae6d4 FAIL 2 («box ktalk-sb … over log», log z 4) → 394dd92e KIT-TALK-API PASS (log z 12, every entry hit = log) |
| pictures (log open, Fold + iPad, looked 3×) | before: Quý phi speech box text printed over «Những lời đã nói» (Fold); after: the log lies on top, its entries clean; the speech box shows only below the log's bottom edge |
| quickcheck 394dd92e --runs 5 | CORE GATES PASS (hooks 18) · old save ok · perf medians new/live render 362/366, tab 694/673, buổi 2472/2786, tasks>200 78/90 (new better) · day-life ceiling 72 crossed in 3 runs = the box (LIVE median 90 > 72 too) |
| laws | 4: no number · 9/11: kit part, one rule for every talk scene · 10: no text over text · KIT.md §95.7 line written |
Nit (not a FAIL): on Fold the lower half of the dimmed speech box still shows under the log's bottom edge — not text over text, reads as a layer behind.

## REVIEW 3 — review/kit-hand-mount-lg 7c17fbed (keeper B-KIT-ROWS-6/7; TEST-ONLY on review/lb1-7 b55f1027)
KIT CHECK: no kit part touched (dev/test/kit-hand-mount.js + new shared dev/test/lib/life-settled.js); index.html / sw.js / dev/build identical to lb1-7 (git diff empty) → no quickcheck needed (nothing the player runs changed; lb1-7's own qc stands).
### VERDICT: ★ PASS — LAND READY review/kit-hand-mount-lg 7c17fbed (with / right after lb1-7)
- The wait is a real-player wait, not a mask: it waits only while the life gate cover is up (LIFE.on / #klife, a loading cover a person cannot tap through), quiet 1.5 s, cap 60 s; on timeout the taps still run and FAIL if the cover stays → a stuck gate is still caught.
- My runs on 7c17fbed (Fold + iPad): new test KIT-HAND-MOUNT PASS; the OLD test on the same build also PASS on my box (the lb1-7 FAIL 2 = cover timing on a loaded box, not reproduced) → the helper removes a flake only.
- Law 11: the helper is shared (lib/) for every test that taps right after start(); look-family-scan in kit-look-x2 waits the same way inline — suggest it requires lib/life-settled.js next time (one harness wait), nit.
