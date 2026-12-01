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

## JOB 1 — B-RV-9 REVIEW 5 FAIL 1 fix (K-HINT-ZERO-ROW)
Cause: K-HINT-WINLOSS (b) drops a 0 piece; when the ONLY «hỏng:» piece moved 0 («Hoàng hậu thiện cảm 0», P11 «Tố giác», her liking at its floor) the rolled card lost its whole Bại row (law 3).
Fix: jk2b kitHint `fail0` → «hỏng thì không mất gì» on a rolled card with no other failure / bại-gain piece; jopic kitOptFinal draws that lone clause as the kit nothing-word span (`ef n kdup`, neutral like Tốn «không»). Family: Thành/Được fall back to «không được mất gì» / «chẳng được gì» (unchanged); Được ngay exists only with a gain; Kèm is an optional row (0-only kèm = no side effect = no Kèm row, tested); jdoor doorGain empty → base hint.
Branch **review/kit-hint-winloss-u3 fb990245** (= -u2 b93a382a + fix + merge LIVE e3831aa9, built-only conflict → LIVE's).

| scan | b93a382a | fb990245 |
|---|---|---|
| kit-hint-winloss F7 (every rolled «hỏng:» said, lv 0/1/2 + 2 fixed 0-only samples) | FAIL 6 | 0 (F7 249 Fold / 342 iPad) |
| kit-tier-rows (+9 rows: hint lv 0/1/2, face Bại «không mất gì» neutral, 0-only kèm) | — | ALL PASS |
| door-row-hint · hint-road · road-nghi · kem-row · win-pay · evid-exact 83/83 · range-dup 487/487 · plaque-face · hint-kem 679/679 · std-scan · one-core · one-core-khac | PASS | PASS |
KEEPER OK B-KIT-ROWS-14 20:41Z → B-QC-3 queued (after kit-plaque-kem-u2) → RV READY B-RV-9. Sha sent to B-KIT-PK-2.

## JOB 9 — status
review/kit-face-tests-fix-2 f6ebaf10: KEEPER OK 20:12Z; B-QC-2 qc running on review/qc-kit-face-tests-fix-2-m ad569de6 (LIVE e3831aa9 merged) → then RV READY B-RV-9.

## JOB 10 — K-SPK-FACE-2 (kit-face-r3 C4 «speaker Cầm Nhi no face+name»)
Cause: in a DIALOGUE the speaker figure is dropped when it is the grey stand-in (KK36 kstgFig removes KIT_GREYSRC: a household maid with no own art) or hidden on a failed picture (.kstg-nofig); §102.7b's speaker faces row was skipped «not in a dialogue» AND the bubble CSS hid `.kpmain.ksay>.faces` → no face, no name. Flaky = which maid / picture the life gives.
Fix (jkstage): §102.7b block → ONE helper `kstgSpkFace(mb,m,two)` (skips only when two AND the speaker figure really stands), re-run from kstgLate's fail callback; one CSS line in kit-stage-talk (`.kpmain.ksay>.faces.kstg-spk` flex, float left). KIT.md K-SPK-FACE-2. Scan mode `SILSPK=1` in kit-face-r3 (every speaker but her = grey stand-in).
Branch **review/kit-spk-face 1d80206e** on LIVE 4af48caa.

| scan (Fold + iPad) | LIVE 4af48caa | fix |
|---|---|---|
| kit-face-r3 SILSPK=1 C4 | 3 + 3 (cmTt, cmTd, rcvHelp) | 0 + 0 |
| kit-face-r3 plain C4 | 1/4 runs | 0 |
| kit-stage | PASS / FAIL 2 «plaque tap = lift + ONE Chọn» (flake) | FAIL 2 same (flake, pre-existing) |
| kstg-pick-recover | FAIL 0 | FAIL 0 |
(C2 phoenix on both = job 9 family, fixed on kit-face-tests-fix-2.) Shot looked: ipad rcvHelp — face + «Hoàng hậu / Viên Cẩm Tâm» left in the bubble. KEEPER OK asked 20:55Z.

## HANDOVER (B-KIT-D-2, depth 6, START_CTX ~3 %, now ≈ 37 % — roll line 43 %)
State 01/12 ~20:56Z — three branches in gates, no code open:
1. review/kit-hint-winloss-u3 fb990245 (jobs 6–8 + ZERO-ROW): keeper OK ✔ → B-QC-3 queued → then RV READY B-RV-9 (session_01N1tNP5ZmHyApzA9Y3vaRYq) naming -u3; KIT READY FOR D line already posted for -u2 (update it to -u3 when QC passes).
2. review/kit-face-tests-fix-2 f6ebaf10 (job 9): keeper OK ✔ → B-QC-2 (session_01N1tNP3Akt2AHg7RWJR2h8J) running → RV READY B-RV-9.
3. review/kit-spk-face 3f40775a (job 10, merged LIVE 3edaeb16): keeper OK ✔ (confirm asked for the follow-up commit) → B-QC-3 queued → RV READY B-RV-9. Job 9: B-QC-2 PASS, RV READY sent 21:07Z.
Merge notes: job 9 + keeper's review/kit-flip-move-r5 conflict only in KIT.md (keep both); jobs 9 and 10 touch different files (jkhand / jkstage) — the lander unions them; job 10 on LIVE does not carry job 9, so kit-face-r3 plain shows job 9's C2 until both land.
Pre-existing, flagged, not mine: kit-hand-mount name cut (3 cards), kit-stage plaque-tap flake, kit-hint-all FAIL 27 on LIVE (B-RV-9).
Worktrees (this container): /home/user/wt/kith (-u3), /home/user/wt/kft (job 9), /home/user/wt/kft0 (job 10), /home/user/wt/kho (handover). Tests run with file:// URLs (an http server is refused here); force-push refused here → each restack went to a new branch name.
Successor reads: this report + B-KIT-D HANDOVER; only gate follow-ups remain (relay keeper/QC/RV answers, fix any FAIL).

## FINAL HANDOVER (B-KIT-D-2, ~21:55Z, context ≈ 42 % = roll line; nothing open in code)
- JOB 1 ★ B-RV-10 PASS: review/kit-hint-winloss-u3 fb990245 → merged on LIVE 98fc3b0d = review/kit-hint-winloss-rv10 35e4b839, LAND READY to LB-1. KIT READY FOR FOREMAN D line updated to -u3 / rv10.
- JOB 9 r2: review/kit-face-tests-fix-2 **05a46f3b** (fix for B-RV-10 REVIEW 1 FAIL 1: spill() measures in the card's layout box via offsetTop chain — no class toggle, no transition; .khmeas CSS removed; KIT.md rewritten in place; new test dev/test/kit-hand-settle.js: f6ebaf10 FAIL 4 → 05a46f3b PASS = LIVE PASS). Re-run: kit-face-r3 ALL PASS ×2, kit-faces-opts 0/36, kit-hand, badge-hand, kit-pick PASS. Family: jksize .dlg.khmeas only toggles position:sticky (no transition), LIVE's own. NEXT: keeper 14 OK (asked 21:54Z) → B-QC-2/3 qc → RV READY B-RV-10 (session_01N1tNP6x9TtBYkp3XidvtBq).
- JOB 10: review/kit-spk-face 3f40775a (on LIVE 3edaeb16): keeper OK ✔ → B-QC-3 queued → RV READY B-RV-10 when QC passes. Landing note (keeper): jkstage kitFigLate line conflicts textually with review/kit-flip-move-r5 — keep r5's success callback + my failure callback (already calls kstgReplate guarded).
- Successor: only gate relays; read this file from «JOB 1 — B-RV-9 REVIEW 5» down.
