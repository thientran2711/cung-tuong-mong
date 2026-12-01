# B-RV-7 — Foreman B reviewer (session_01N1tNP3TYwCDW1cW7TSL7o6)
depth 5 · START_CTX ~3 % · seated 01/12 ~00:05Z by FOREMAN B ROOT 4 child 4 (session_01N1tNP59eyLmTgm94oBmZFs).
PRIORITY #1 CHECK: FOREMAN_B_STATUS (tail) + reports/b-rv-6.md HANDOVER (40f9f3f6) read; LIVE main = 2f27bb49 (lb1-8). Review branches at seat: kit-nw-pron 026c1a8a · kit-court-odds de742fc2 · kit-flip-back-words 3e0afdcc (unit tests PASS by B-RV-6, waiting B-QC qc lines) · kit-hud-slot2 77e9d327 (HOLD, new sha) · lc51-b fefe36c9 (FAIL 1, waiting fix) · coop-thin-g-relive-r1 ede1a484 (not RV READY).

## REVIEW 1 — review/kit-ton-zero 72d7beac (keeper B-KIT-ROWS-8, K-TON-ZERO + KTR-BOOT; on LIVE b8f2bd02) → my merge on LIVE 2f27bb49 = **review/kit-ton-zero-rv7 1db3997c06** (only index.html / sw.js conflicted → rebuilt by build_site.sh)
KIT CHECK: reuses kaRows (j63, the ONE row writer) · kitTonRow «Tốn: không» (KK56) · kitParse → pbtn; no new part. KIT.md §13.16 line added.
| check (Fold 755x1000 + iPad 1180x820) | LIVE 2f27bb49 | branch 1db3997c |
|---|---|---|
| kit-ton-zero (A 37 kaRows cases ×2, C Tốn sweep) | FAIL 36 | PASS 0 |
| kit-ton-row (16 checks incl. new z0, KTR-BOOT harness) | FAIL 2/16 (only the new z0 check; old checks pass on LIVE with the new boot) | PASS 16 |
| pbtn path (j15 «Về tẩm cung» `tốn: 0 khắc đi đường`) my probe | «Tốn 0 khắc đi đường», «0 khắc·Bạc 5», «Sức 0» | «Tốn không», «Bạc 5», «Tốn không»; real «3 khắc đi đường» kept |
| kit-tier-rows | — | ALL PASS (T1..T8 0, 151/153 rows) |
| kit-std-scan REPORT_ONLY | FAIL 16 (2 rules) | FAIL 16 (2 rules), identical lines |
| quickcheck | — | asked B-QC (queued after nw-pron / court-odds / flip-back-words) |
Laws: 3 (a zero price is no price; empty Tốn reads «không»; real prices + «0 đến 1 khắc» range kept) · 4 (filter only, no number typed) · 9 (inside the kit writer) · 11 (one writer = every option card / act card / plaque / pbtn; sweep C + pbtn probe).
### VERDICT: PASS (unit) — LAND READY review/kit-ton-zero-rv7 1db3997c06 when B-QC's quickcheck is green.
