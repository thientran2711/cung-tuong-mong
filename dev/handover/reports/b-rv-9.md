# B-RV-9 — the B reviewer (session_01N1tNP5ZmHyApzA9Y3vaRYq; parent Foreman B c5 session_01N1tNP6fxPWb61EJebcVq4x)
depth 6 · START_CTX ~3 % · roll at 43 % (ceiling 60 %).
PRIORITY #1 CHECK: read HANDOVER at END of reports/b-rv-8.md (a8a9a969) + FOREMAN_B_STATUS END; LIVE = origin/main 705128c6 (lb1-20 kit-ton-rel-u landed). Reuse B-RV-8 merges; never redo a PASS.
QUEUE at start (01/12 ~15:45Z): (1) kit-flip-move r4 — wait KIT READY from keeper 14 (review/kit-flip-move-r4 c2b6dcfa = WIP); (2) kit-label-net — B-QC-2 qc on review/qc-kit-label-net-m 586ed88fc4 (LIVE 2d997dfd) running; (3) coop relive 930e74e6 — qc at B-QC-3; (4) kit-d-focus 35d453c4 — re-qc at B-QC-3; (5) kit-hint-road-nghi 0fdf0f78 — branch not on origin yet; keeper OK + qc pending.

## REVIEW 1 — kit-label-net fa96c91b (K-LABEL-NET jstatfx; unit PASS B-RV-7 R14; qc PASS B-QC-2 on merge 586ed88f / LIVE 2d997dfd)
KIT CHECK: inside the kit stat-label part (jstatfx kitStatFx / KSF queue); no new part, no new UI.
Restack on LIVE 705128c6 = review/kit-label-net-rv9 40cd4d2b3a (built-only: index.html + sw.js conflict → theirs + build_site.sh; assets.json kept = LIVE; source delta vs LIVE = jstatfx.js +6/-1 + dev/test/kit-label-net.js only).
| check (on 40cd4d2b) | result |
|---|---|
| kit-label-net.js | PASS 51 · MUTATE=1 (LIVE form) FAIL 21/51 (test bites) |
| one-core-guard | PASS (fails 0) |
| qc B-QC-2 (same source on 2d997dfd, x5) | perf PASS (tasks>200 58/64, buổi 2495/2814) · core gates PASS (G4 crawl flake: branch + LIVE alone 106/0) · old save ok · stat-fx.js not discriminating on that box (branch = LIVE outcome) |
Laws: 3 (numbers honest: a −12 change no longer reads −24) · 11 (every top-bar stat key, both signs, + coin path kept).
### VERDICT: ★ PASS — LAND READY review/kit-label-net-rv9 40cd4d2b3a (FF of LIVE 705128c6).

## REVIEW 2 (unit pre-review) — review/kit-hint-road-nghi 0d7d9719 (B-CHAIN-3, K-HINT-ROAD-NGHI; = 0fdf0f78 merged on LIVE 705128c6, FF ✓)
KIT CHECK: inside the kit hint / row parts (jk2b KIT_HINT_ROAD, j63 kaRows Kèm rule); no new part, no new words (road text = j70's own).
Source delta vs LIVE: jk2b.js (KIT_HINT_ROAD widened: «Bày mưu» | «ra tay ngay chỉ» | «<name> sinh nghi thì khó thành hơn» | «sa xuống <odds> thì đành bỏ mưu») + j63.js (a Kèm-line road piece stays in the Kèm row) + new test.
| check (file:// build of 0d7d9719, each alone) | result |
|---|---|
| kit-hint-road-nghi Fold + iPad | PASS: 130 routes · 7280 lines · 21840 road pieces · bad 0 / 0 |
| KMUT=1 (old /^Bày mưu\s/) | FAIL 65520 (e.g. «ra tay ngay chỉ Mong manh – … sinh nghi …» in kr-bai of «Giao cho người làm») — test bites |
| kit-hint-road · kit-hint-kem (333/333) · kit-hint-all (1541 options, HIDDEN 0) · kit-tier-rows | PASS · ALL OK · ALL PASS · ALL PASS |
| one-core-guard | PASS |
Laws: 3 (before = after: the road reads as the road, never a green Được) · 11 (every route × odds × senior × shape × card × device).
Not run here: D's d-focus-gm-b gate (D's branch) — FOREMAN D re-runs it on its stack.
### UNIT VERDICT: PASS — becomes ★ LAND READY when keeper 14 OK + B-QC-3 qc PASS arrive (no re-review needed unless the sha changes code).

## REVIEW 3 — UNION kit-d-focus dc228e90 (B-KIT-D: K-EVID-EXACT, K-TIER-RANGE-DUP, K-PLAQUE-NOTE, K-PLAQUE-TONCUT, K-LIFT-TOP) + kit-hint-road-nghi 0d7d9719 (B-CHAIN-3) on LIVE 705128c6
KIT CHECK: inside kit parts kitFaceOf/faceHTML (§98.20b rows), kitHintPhrase/kitMk/markTxt, kitLineRange, jkpick liftFrame, jk2b KIT_HINT_ROAD, j63 kaRows; kit page §53d; no new part.
Branches: review/kit-d-focus-rv9 d6b2e36605 (dc228e90 on LIVE, clean merge, rebuilt) → review/kit-d-road-union-rv9 97a95b3386 (+ road-nghi 0d7d9719 + 2 reviewer fixes).
FOUND + FIXED (cross-unit, law 4 one reader / law 3 / law 11): kit-d-focus jfocus KIT_FACE_ROAD=/^(Bày mưu\s|ra tay ngay chỉ\s)/ was a SECOND road regex; the split road pieces «<name> sinh nghi thì khó thành hơn» / «sa xuống <odds> thì đành bỏ mưu» went to the PLAQUE Mất row (probe on d6b2e366 and on the plain union). Fix: KIT_FACE_ROAD = jk2b KIT_HINT_ROAD (B-KIT-D agreed). Probe after: Mất = «thiện cảm −−» only, 4/4 road pieces → Ghi chú.
FOUND + FIXED (test, whole family): kit-tier-rows «holder phrase» row still wanted the old «nắm chứng cứ về ta +»; K-EVID-EXACT (Foreman D ruling) now writes «nàng nắm 1 chứng cứ về ta» → FAIL 6 → check follows the exact count → ALL PASS.
| check (97a95b33 / ec454906 build, each alone) | result |
|---|---|
| kit-hint-road-nghi Fold+iPad | PASS 21840 pieces bad 0 |
| kit-evid-exact · kit-tier-range-dup · kit-plaque-toncut 6 | ALL PASS 89/89 · 556/556 · 12/12 |
| kit-plaque-face · kit-plaque-confirm · kit-pick · kit-wear-plaque | ALL PASS · PASS · ALL PASS · ALL PASS |
| kit-hint-road · kit-hint-kem 760/760 · kit-hint-all (1118 options, HIDDEN 0) · kit-tier-rows | PASS · ALL OK · ALL PASS · ALL PASS (after test fix) |
| one-core-guard · one-core-khac · kit-std-scan REPORT_ONLY | PASS · PASS 0 typed khắc · PASS |
LOOK: Fold 755 plaques (kit-plaque-confirm, kit-pick lift) inside their frame, rows whole; road Ghi chú row checked by DOM probe (no harm-card shot in these runs).
Laws: 3 (road never a loss/gain; proof counts exact) · 4 (one road reader) · 6c (proof = real object count) · 10 (plaque inside its frame) · 11 (family scans both devices).
### UNIT VERDICT: PASS on review/kit-d-road-union-rv9 97a95b3386 — ★ LAND READY when B-QC-3 qc PASS on this sha (supersedes separate qc of dc228e90 / 0d7d9719) + keeper 14 OK (K-LIFT-TOP + K-HINT-ROAD-NGHI). Land as ONE unit (apart, the plaque regex stays half-blind).
### REVIEW 3 — gates met: B-QC-3 qc PASS on 97a95b33 (core 18 hooks PASS, medians level) + KEEPER OK B-KIT-ROWS-14 (01/12 18:00Z). Restack on LIVE 66db13f1 = review/kit-d-road-union-rv9 38635d10f2 (built-only: index/sw conflict → rebuilt; jkitpage + KIT.md auto-merged with LIVE hud-slot2-fold; road probe re-run: Mất = «thiện cảm −−» only).
### VERDICT: ★ PASS — LAND READY review/kit-d-road-union-rv9 38635d10f2 (FF of LIVE 66db13f1) = kit-d-focus dc228e90 + kit-hint-road-nghi 0d7d9719 + 2 reviewer fixes, ONE unit. LANDING NOTE: real jkpick conf() conflict with kit-flip-move r4 a198ded0 — keeper 14 does the union restack of whichever lands second (rule in keeper's 18:00Z line: closed-act path makeWay + liftFrame; main path liftFrame right after the rise, BEFORE makeWay measures).
