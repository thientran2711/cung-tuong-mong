# e2-n22-theo-ht-3-rv-e2 (RV-E2-82, reviewer, not the author)

PRIORITY #1 CHECK: OD N22 theo-ht rulings (FOREMAN_E_STATUS RV-E2-70/80, LE-4 dupfn FAIL 11:25Z) | main: jht.js htAct(a,b) LIVE, no htGoAct on main | review/*: e2-n22-theo-ht-3 d07b8b09 (unit), e2-n22-theo-ht-2-rv-e2 eab63354 (base) | claims: E2-THEO-HT-3 (author, done).

**VERDICT: PASS review/e2-n22-theo-ht-3-rv-e2 d3a841bd7303497f0a07cda01f9cb4ba4226a03a** (= d07b8b09 + LIVE 6c72039e + LIVE c9f2eca8, index.html/sw.js rebuilt, descendant of origin/main c9f2eca8). No source fix needed by me.

## 1 DUPFN gate (whole family)
Acorn over every inline script of the built root index.html, every FunctionDeclaration at any depth, names declared >1x:
| build | names >1x |
|---|---|
| LIVE 6c72039e / c9f2eca8 | 207 |
| rv d3a841bd7303497f0a07cda01f9cb4ba4226a03a | 207 (same list, diff both ways empty) |
| eab63354 | 208 (extra = htAct) |
Static: eab has `function htAct(a,b)` + `function htAct(quiet)` + 2x `window.htAct=htAct`; rv has `htAct(a,b)` (jht, LIVE) + `htGoAct(quiet)` (jght). Family: every window.X= / bare X=function in jght, jendcard, jrebirth, jnotefix is either a new name or a wrapper that keeps the previous function (empDieSeq e0, r97Take r0, kitRoulette r0, over o0, start s0, nlAccept a0, pastHTML p0; jnotefix = LIVE file). No other override. 0 new clash.

## 2 Hoàng tự tab taps
node dev/test/e2-n22-theo-ht-3.js on the rv build: ALL OK on Fold 755x1000 + iPad 1180x820 (go 2 / ban 2 / ask 9 each; go switches to the Con của ta tab, ban opens htban, ask spends Bạc + makes the stranger known; no page error). window.htAct = LIVE jerr wrapper of htAct(a,b); htGoAct = jght. Note: the test dispatches the real click on the button (LIVE hides .kppact, so no physical pointer reach in that panel; same document capture listener as a tap). «ask» no-op on one person (Bạc 473 unchanged on iPad pg 6) = pre-existing, same on LIVE bd4e5a98 per author; not made worse (ask works on 8 of 9). Negative check on eab63354: static proof above (htAct overridden, no htGoAct). My dynamic rerun of the test on eab63354 timed out in page boot (240 s) and is NOT counted as proof; the author's FAIL-on-eab run stands.

## 3 Closures / old save
n22-closures: run 1 had one FAIL (fold D «nobody fits → leaves ALONE»; news line lacked «một mình rời cung»), reruns 2/2 ALL OK (flaky, seed-order; not the unit's code: D passes on rerun). n22-endcard-oldsave vs LIVE-built dev/index.html: OLDSAVE PASS.

## 4 Quickcheck
(a) full qc.sh vs LIVE 6c72039e: CORE GATES FAIL only G4 92b-look-family (known LIVE flake; 93/95 hooks also noisy, accepted per ruling); perf in that run (3 runs, interleaved): new median longTaskMax 2929 vs live 3440, render 225/253, tab 351/378, buổi 1440/1715 (new better).
(b) qc perf+open+old-save vs LIVE c9f2eca8, 5 runs interleaved: QUICKCHECK PASS: render 248/235, tab 347/335, buổi 1512/1512, tasks>200ms 29/24, longTaskMax 2856/3590 (limit ok), open 2088 ms, old save ok. The author's 3373 vs 1696 = noise (live itself ranges 1840–3864 here).

## 5 Laws / text
Diff is a rename of a global function + a test + report; no player text, no number, no UI, no new button → laws 1–7, 9–12 untouched (law 11: whole family scan above). UI-TOUR: not needed (no visible change); branch sha posted for MAIN/C-LOOK-1 if wanted.
