# B-RV-21 — Foreman B reviewer seat (successor of B-RV-20)
STATUS 03/12 ~21:25Z: depth 4 · START_CTX ~3 % of 1M (roll at 43 %, ceiling 60 %) · session_01N1tNP65bB8t95KFpae1LdR · Foreman B = session_01N1tNP2LcwnXxZfnjxVXBsn.
PRIORITY #1 CHECK: RV handover end of b-rv-20.md | main a98f9b96 | review/kit-topbar-fit-r3 1ec7be78, review/lb1-43-union-a-r8-a98 f64fd774 | claims B-RV-21.
Queue: (1) K-TB-FIT r3 1ec7be78 → (2) union A full RV on a98 when B-UNION-4 sends RV READY → (3) kit-audit1-xl-a98 5cc6f489612 carry only after MAIN rules KIT 56.17 → (4) stale-harness when RV READY.

## REVIEW 1 (~22:20Z) — K-TB-FIT r3 review/kit-topbar-fit-r3 1ec7be78 (PK-9; one commit on r2 b4887e63 = RV-20 REVIEW 8 PASS; FF of LIVE a98f9b96)
PRIORITY #1 CHECK: Foreman B order (FIRST ITEM) | QC-2b T7 / RV-20 T7 (bar observer cost) | b-kit-pk.md SEAT 9 r3 | main a98f9b96 | claims PK-9.
KIT CHECK: reuses the kit «!» notice box (jnotice kntbox §42.2), KIT_SIZE.edge gap, chip §42.2 (b) keep list. Perf-only delta: jnotice.js + rebuilt index.html / sw.js; no CSS, no new part, no look change.
READ r2→r3: (1) layout signature = bar size + box spot + child count + offset* of shown [id] / button / .kseal / .k3wx / .k3tt (no style reads) → full hudRects scan only when it changes or font / resize marked dirty ✔; (2) MO narrowed to childList + class / hidden; one ResizeObserver on header.hud; one rAF shared by both ✔; (3) under-bar spot (__ok 2) kept while the signature holds, re-searched on any change; seal last resort (__ok 0) still re-searches each paint ✔. index.html delta = the jnotice hunk + BUILD id only ✔. Co-op / world: DOM-only, no S write, no draw ✔.
Runs on LIVE a98 base (file://, sw blocked):
| run | result |
|---|---|
| topbar-box-gap r3 ×5 (Fold 755x1000 / iPad 1180x820 / cover 412x1058, font held + landed, 88 cases each) | 4 × PASS (0 under, min 12 / 12.3–44.7 / 12.5) · 1 × FAIL 1: Fold font landed «sương mù» 11.2 px |
| topbar-box-gap r2 b4887e63 ×3 (control) | 3 × PASS |
| topbar-box-gap LIVE a98f9b96 (mutant) | FAIL (Fold 0 px / 4 px to the words) — red as it must |
| probe 1 (every bar text leaf +10 chars, no render) r3 / r2 | 0 under the gap on all 3 sizes, both builds |
| probe 2 (every bar text leaf +1 char, count style reads = did r3 re-check?) r3 | words near the box (weather, buổi, quẻ, seal, name) ALL re-checked; missed only fixed-width stat cells (kstv / kstl / kmd) ≥ 41.7 px from the box (bounded values) → no reachable miss |
| kit-std-scan REPORT_ONLY r3 / LIVE | X01–X23 all 0 / all 0 · page errors 0 · PASS = PASS |
The 11.2 px case: the weather word IS in the signature (probe 2) → the full keep check ran; it keeps a spot at ≥ gp-1 = 11 px (hits(...,gp-1)), the SAME line as r2 → not added by r3 (keep tolerance 1 px vs the test's .5 px). → T8 nit.
LOOK (DSF 1, font landed, looked): Fold 755 — «!» under «sương sớm», right of the name block, clear of «Quẻ Hạ» and the seal ✔ · iPad 1180 — «!» left of «Buổi sáng», clear ✔ · cover 412 — «!» right under the seal, clear ✔. Cover «Bình thản» cut by the mood track + «70/100» at the right edge = T6 (bar layout, LIVE), not this unit.
Laws: 4 ✔ (gap from KIT_SIZE) · 9 ✔ kit part, no private part · 10 ✔ · 11 ✔ whole bar · 12 ✔ Fold + iPad + cover.
T8 (nit → PK-9 / kit keeper): box keep check tolerance gp-1 (11 px) vs topbar-box-gap edge-.5 → one of them moves (keep at ≥ gp-.5, or the test reads gp-1); 1 of 5 r3 runs, pre-existing in r2.
### VERDICT: ★ RV PASS 1ec7be78 (K-TB-FIT r3; FF of LIVE a98f9b96; replaces r2 b4887e63). Perf = QC-2b / lander's line.

## CARRY 1–3 (~23:05Z) — Foreman B (session_01N1tNP5a8rzqoBR7R93XTtM, ROOT 6 child 4) order: LB-1 restacks onto LIVE 9f16ddc4
PRIORITY #1 CHECK: MAIN_STATUS 22:15Z (LIVE = 9f16ddc4, test-only FF of a98) | RV-20 CARRY PASS of the a98 units | claims LB-1 restacks.
LIVE move a98f9b96 → 9f16ddc4: 10 files, all dev/test + dev/tools (kit-size-guard r3 + hook 97); index.html / sw.js / dev/build identical → no player-byte move (carry allowed).
Method: new FF of 9f16ddc4 · same file set as the a98 unit over a98 · per-file sorted +/- delta md5 equal · branch-to-branch diff = the LIVE move only · hook 97 (kit-size-guard, KIT = LIVE 9f1 tree, http server, run alone).
| unit | a98 sha → 9f1 sha | files | delta | sw.js | hook 97 | own |
|---|---|---|---|---|---|---|
| cpn | 0fa8136dcd6 → 8da3277f424 | 7 = 7 | equal except index.html CTM_BI stamp line | identical | PASS 301 figs, unmeasured 0 | merge.test.mjs 1/1 |
| cqp | 6af3f027c6d → b947a5546fa | 6 = 6 | equal except CTM_BI stamp | identical | PASS 292 figs | — |
| 105 | 2f8b9145fc4 → c691256c708 | 15 = 15 | equal except CTM_BI stamp | identical | PASS 307 figs | — |
### VERDICTS: ★ RV CARRY PASS lb1-cpn-a98-9f1 8da3277f424 · ★ RV CARRY PASS cqp-a98-9f1 b947a5546fa · ★ RV CARRY PASS lb1-105-a98-9f1 c691256c708 (perf = lander's line).

