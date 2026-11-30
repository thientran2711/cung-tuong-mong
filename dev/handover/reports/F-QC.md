# F-QC report (browser leg runner, Foreman F ROOT 10)

## Job 1 - review/f-khost2-rb7b = rb8, sha 78d30875f1 (11/30/2026 ~06:20Z), vs LIVE a2e40e74

Scope per F ROOT 10 / F-KHOST-RV: non-perf leg only (perf is F-KHOST-RV's own A/B).

| Check | Result |
|---|---|
| FF of LIVE a2e40e74 | yes (merge-base = a2e40e74) |
| jbal2.js vs origin/main | only +2 lines: the rb7 block `BAL.kitReach={animMs:4000}` + its comment; LIVE's SERV-ROAD block and everything else intact |
| jbal2.js vs rb7 4ece1b8c | differs only by LIVE's own additions (ILL-ROOT miss/root, ITEM-CULL backMin, NOTICE-ORDER e68miss, SERV-ROAD); kitReach present in both |
| Rebuild reproduces committed index.html (except CTM_BI), sw.js V only | PASS (no NOT BUILT line) |
| Core gates (one-core, rules-one-source, kit-conform, 18 hooks) | PASS (1785 s) |
| 1 open Fold 755x1000 | PASS, 2479 ms, 0 errors |
| 2 old save (LIVE build -> sổ 3 -> new build loads + plays a buổi) | PASS, 0 errors |
| 3 perf (--runs 1 only, NOT the gate): new/live render 345/270, tab 592/569, buổi 2216/2259, tasks>200 65/42 | quickcheck prints FAIL on tasks>200 (1 run, noise-level, selection reroll 1); perf judgement = F-KHOST-RV |
| khost-reach.js real taps, host 452x1158 + 412x1058 | PASS (all (1)(2)(3)(3b)(3c)(3d)(3e), A + B orders) |
| Shots (?khost=1, CDN blocked so pictures are placeholders): Fold 755x1000, iPad 1180x820, Fold cover 452x1158 | all render; 0 page errors each; nothing covered/clipped in the frame; cover shows the 90-rotated 1180x820 frame, two columns of options reachable |

Caveat (honest): my script's tab/person click did not open the «Hoàng thượng» person panel (clicks landed on the Hành sự options list), so that exact panel is NOT covered by my shots; the host-cover reach is covered by khost-reach.js real taps (PASS) and the shots above.

## Job 2 - review/f-khost2-rb7c adbb6fa3 vs LIVE 93b74df9 (11/30/2026 ~07:10Z)
- FOR MAIN 213 (F-QC 11/30 ~07:10Z): review/f-khost2-rb7c adbb6fa3 QUICKCHECK short leg (no core gates, no perf gate) PASS. FF of LIVE 93b74df9 ✓ (93b74df9 ancestor, rb7c descends from current main); source delta vs rb7b = IDENTICAL (added/removed lines md5 equal over the 8 source files; only jbal2.js/KIT.md blobs differ because LIVE moved; rb7c touches only those 8 + index.html + sw.js); rebuild reproduces index.html (except CTM_BI) + sw.js unchanged ✓; open Fold 2615 ms 0 err ✓; old save (LIVE 93b74df9 index → rb7c) loads + plays a buổi 0 err ✓; khost-reach.js real taps 452x1158 + 412x1058 PASS (48 ok, 0 fail); cover/Fold/iPad shots render, 0 page errors. NOT DONE: «Hoàng thượng» person panel on cover 452x1158 — got the Chí tôn list open (Hoàng thượng / Thái hậu / Hoàng hậu rows shown, nothing clipped) but a rotated-host tap on the Hoàng thượng row did not open the person panel in 4 tries (after closing the rotate tip); cannot tell script vs game → needs the F-KHOST-RV real-touch harness or the owner phone. 1-run perf smoke (CPU shared with my shots, NOT a gate): render 288/84, buổi 4345/2004, tasks>200 64/40 → FAIL printed; F-KHOST-RV owns perf. dev/handover/reports/F-QC.md
