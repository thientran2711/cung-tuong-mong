# LR-RULES-5 — rules lander (R-BUNDLE · E-TIER-B14 · F-GIFTPICK) — FINAL HANDOVER 29/11 ~04:05Z
Session session_018GAZkDBngdKDhDBFSxrBEj (opened by MAIN 193). START_CTX ~5 % → rolled at ~30 %.
PRIORITY #1 CHECK: OD n/a (lander, no new work) | main 31eb85de | review/* shas below (each = ls-remote at merge time) | claims LR-RULES-4 (G/H), LR-RULES-6 (oan).

## STATE
- LIVE **31eb85de** (LR-RULES-4 unit G3 = G + flight-offline + **R-BUNDLE** (sideline-dlg-6 528af5ca + d-family-gift-fix-rv 9ca8e2b8, via review/lr5-rbundle2 a7bae559) + LIVE 53b5a1d0). R-BUNDLE: CLOSED (LIVE).
- **E-TIER-B14** (review/e-tier-b14-rv2-m2 fac80f42) = my **review/lr5-unitE2 966b4db5** (FF on 31eb85de) → folded by LR-RULES-6 into **review/lr6-e2oan 45ed3530** (E2 + D-PS-oan) — LR-RULES-6 lands it. Fallback = 966b4db5.
- **F-GIFTPICK** (review/f-giftpick-rv2 b9ca3d13) = **review/lr5-unitF 57677150** (on 45ed3530) — **NOT READY**: giftpick-rt.js flaky on the branch itself («one» case: tap chose the plate, picker not opened). Sent back to MAIN 198 → Foreman F / F-GIFTPICK-RV.

## Evidence
- R on H 6e12f22e (a7bae559): 0 deletions; MODGATE 0 (501); syntax 0; img-allowlist OK; one-core PASS; family-gift PASS; dlgs_validate 2076/0; coop-one-world PASS; quickcheck ×3 vs H PASS (render 282/279, tab 539/557, buổi 1665/2078). j70c «old j70 count 52/52» FAIL = same on LIVE (stale expectation 51). Real conflict: dev/test/dresscode-ts-loan.js modify/delete → kept deleted (owner dress-contest-off). dlgs-play full NOT finished (≥2 h on this box; stopped so it would not skew perf) — R relied on B's own dlgs-play 4032 PASS.
- d-ps-oan-sweep break on G2 = harness: sweep used bare playwright, no lib/dlgs-off guard; with pw('tap'|'off') only C1 (fixed by d-ps-oan itself) remains. LR-RULES-6 fixed the test.
- E2: real conflicts with sideline-dlg-6 resolved per line: j71c.js / jworldc.js (E twin6 + wcOm, sideline `dlg:` field), j72seeds_a/b per-seed key union by script (16 seeds: sideline `ask` + E `steps`, 0 keys both, JSON round-trip checked), j72sd.js rebuilt (j72sd_build.py), j70c-play.js (E comment/expectation + sideline dlgs-off line). Gates: j72seeds 256/0, tier-text ALL PASS, bac-twin ALL PASS, j72c-play 256, tier-b14-oldsave, j70-tier 130, kyngo-unit/oldsave/eq, j71c/wc/j70c play ALL PASS, one-core PASS. quickcheck ×3 vs G3: QUICKCHECK PASS (render 225/273, tab 397/490, buổi 1475/1532) + core gates except G4 93 press-keep #kveil «Cúi đầu chờ xét»; A/B alone ×5: E2 1/5, LIVE 0/5 (RV2b saw it on LIVE) → flake.
- F: built-only conflicts; merge adds exactly giftpick's 11-file diff; giftpick-gate-scan PASS (50 rows); giftpick-rt: F 1 PASS / 2 FAIL, branch b9ca3d13 1 FAIL / 1 PASS.

## HOW (lessons)
- Merges: `git merge --no-ff`, built files `--theirs` + rebuild; assemble.py union script (HEAD order, insert the other side's extra after its predecessor); MODGATE vs LIVE + each source; lost-lines check of each side's added lines.
- Long tests (dlgs-play > 1 h) must run detached (`setsid nohup`), not in a tool call (1 h cap kills the browser → fake «page closed» error). Pause with SIGSTOP during a quickcheck, never run both.
- Killing a quickcheck leaves a `--deepen=300` fetch holding /home/user/wt/fetch.lock — let it finish.
- Worktrees on this box: /home/user/wt/lr5 (old), lr5h (a7bae559), lr5k (da7c7133), lr5e (E2), lr5f (F), lr5gp (giftpick alone), lr5base (LIVE 31eb85de), ho5 (this file). Logs /home/user/wt/logs/lr5.
