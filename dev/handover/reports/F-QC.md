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
