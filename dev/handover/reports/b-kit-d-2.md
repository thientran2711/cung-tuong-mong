# B-KIT-D-2 — kit worker of FOREMAN B c5 (successor of B-KIT-D)

depth 6 · START_CTX ~3 % · session_01N1tNP5UoQ4JL9cEhCDFHcE

PRIORITY #1 CHECK: B-KIT-D HANDOVER (end of reports/b-kit-d.md on review/kit-hint-winloss f8f08b83) · union review/kit-d-road-union-rv9 97a95b33 (B-RV-9 REVIEW 3) · FOREMAN_B_STATUS / FOREMAN_D_STATUS tails · CLAIMS: none other on kit-hint-winloss / face tests · git grep main + review/*: EVCLD lift already used by dev/test/ton-exact-scan.js + ev-choice3-tap2.js (reused, no new hook); sgLandClr (jsgmark) reused; kitHandLay spill (jkhand) fixed in place.

## JOB 1 — restack review/kit-hint-winloss onto the union
- review/kit-hint-winloss 112ac6ad (+ report commits f8f08b83) rebased onto union 97a95b33 → **review/kit-hint-winloss-u 5270078a** (force-push to the old name was refused in this container; the old branch is untouched, the new name is the one to land).
- One conflict: dev/test/kit-tier-rows.js holder-phrase assertion → ONE version kept = the union's exact count «nắm 1 chứng cứ về ta» (ours was the looser `nắm (\d+ )?chứng cứ về ta`). No other change vs 112ac6ad.
- Re-run on the rebased build (dev/index.html, Fold 755x1000 + iPad 1180x820):

| gate | result |
|---|---|
| kit-hint-winloss (scan) | ALL PASS 835/835 (F1 117, F2 704, F3–F6 all 0 FAIL) |
| door-row-hint | bad 0 / 6201 rows |
| kit-hint-road | PASS (393 pieces, 0 bad) |
| kit-hint-road-nghi | PASS (21840 road pieces, 0 bad) |
| kit-kem-row | PASS |
| kit-win-pay | PASS both devices |
| kit-tier-rows | PASS |
| kit-evid-exact | PASS |
| kit-tier-range-dup | ALL PASS 593/593 |
| kit-std-scan | PASS |
| one-core-guard / one-core-khac | PASS / PASS |
| kit-faces-opts / kit-opt-kem / kit-face-r3 | FAIL = LIVE (pre-existing → job 9) |

## JOB 2 (job 9) — kit-faces-opts / kit-opt-kem / kit-face-r3 FAIL on LIVE
Branch review/kit-face-tests-fix on LIVE origin/main 269f21d2.
- Union moved (Foreman B 18:02Z): rebased again onto **38635d10** (union on LIVE 66db13f1) → **review/kit-hint-winloss-u2 b93a382a** (clean; patch byte-identical to 5270078a, only base blob ids differ). Re-run on it: kit-hint-winloss ALL PASS (143 lines this life, CPU shared), kit-tier-rows PASS, kit-evid-exact 0 FAIL, kit-hint-road-nghi PASS, one-core-guard PASS.
- KEEPER OK: B-KIT-ROWS-14 18:01Z (5270078a). QC: B-QC-3 running on 5270078a merged on LIVE 66db13f1 (same code as -u2).

Causes found (each a whole family):

| test | cause | kind | fix |
|---|---|---|---|
| kit-faces-opts 34/36 «no panel» | 18 synthetic cards in one game day: the jevc day cap (evcPaint, BAL.evc) moved card 2+ to EVCW (held for a later day), modal hidden | STALE TEST | per case `EVCLD=1` + `__e68off=1` (the lift ton-exact-scan / ev-choice3-tap2 already use), reset per case |
| kit-opt-kem «Sủng shown != applied» (6 negative combos) | SUNG-MARK (jsgmark, owner 30/11) keeps the change that just LANDED for the rest of the task (SG_LAND); the loop runs every trait combo in ONE task, so the previous combo's landed value was read as this preview | STALE TEST | `sgLandClr()` before each preview (what the next card does); the real shown == applied check stays |
| kit-face-r3 C2 (iPad PEND:phoenix «Để lời đồn lan xa» Mất, PEND:giu Bại) | jkhand kitHandLay spill() measured TRANSFORMED boxes: a lay during the deal (kitHandDealGo WAAPI scale .7 + rotate 14°) read the bigger turned box, missed a 2 px row overflow → face 200 px, not 212 (probe: a fresh lay at check time → 212, row −7 px inside) | REAL KIT BUG (every hand) | K-FACE-SETTLE: spill() reads with `.opts.khand.khmeas` (transform:none!important, transition:none!important, sync read, removed in finally); KIT.md entry under K-FACE-HAND |

Branch **review/kit-face-tests-fix d54762c5** on LIVE 66db13f1 (jkhand.js, KIT.md, 2 tests).

| scan (Fold 755x1000 + iPad 1180x820) | LIVE | fix |
|---|---|---|
| kit-faces-opts | FAIL 34/36 | 0/36 |
| kit-opt-kem | FAIL (6 combos) | PASS |
| kit-face-r3 | FAIL C2 1–2 (5/5 full runs) | ALL PASS 4/5 runs; 1 run C4 2 «cmTt/cmTd speaker Cầm Nhi no face+name» (61 frames, random life, not jkhand; ONLY=cmT ×2 clean) — other family, flagged |
| kit-hand · kit-hand-rows · badge-hand · kit-pick · kit-plaque-face · kit-std-scan | PASS | PASS |
| hand-max-scan over 7 | 4 | 4 |
| kit-hand-mount | FAIL 2 (name cut 7:c3 Fold, 10:c3 12:c3 iPad) + tap flake 1/2 | same FAIL 2 + tap flake 1/4 (pre-existing, other family) |
Gates pending: keeper OK (asked 18:40Z) → B-QC-3 → RV.

## OPEN for Foreman B (not mine, flagged)
- kit-hand-mount «no card name cut» 3 cards FAIL on LIVE 66db13f1 (pre-existing).
- kit-face-r3 C4 Cầm Nhi speaker face flake (1/5).
- (18:55Z) JOB 9 restacked on LIVE 4af48caa (no overlap) → **review/kit-face-tests-fix-2 f6ebaf10** (same 2 commits). Re-run: kit-faces-opts 0/36, kit-opt-kem PASS, kit-face-r3 C2 0 (C4 Cầm Nhi flake once).
- C4 proof of pre-existence: LIVE 4af48caa kit-face-r3 ×4 = C2 phoenix FAIL 2/4, C4 «cmTt/cmTd speaker Cầm Nhi» FAIL 1/4, ALL PASS 1/4. Fix branch: C2 0 in 6/6 runs; C4 2/6 (same flake rate family, a speaker-figure caption check — not touched by jkhand). C4 stays OPEN for Foreman B (K-SPK-FACE family).
