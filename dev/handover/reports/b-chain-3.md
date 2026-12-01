# B-CHAIN-3 report (worker of FOREMAN B c5 session_01N1tNP6fxPWb61EJebcVq4x; session_01N1tNP67xoEUaqZcHY2C5Db; depth 6; START_CTX ~5 %)

PRIORITY #1 CHECK: FOREMAN_B_STATUS 10:44Z/10:48Z, FOREMAN_D_STATUS 10:23Z, CLAIMS L1157/L1159, reports/b-chain-2.md HANDOVER, KIT_REQUESTS (review/story-spine-b c6695fbf) §K-HUD-SLOT2-FOLD, MAIN_STATUS 07:55Z (b) — not started by anyone; built ON review/kit-hud-slot2 140e5300 (kitHudSlotAdd/kitHudSlotFit), no new part.
KIT CHECK: reuses kitHudSlot / kitStatCell kst-chip / oddsChip / #hud-slots line (§32.1s, §32.1s2); no new chip/frame.

## JOB 1 K-HUD-SLOT2-FOLD — review/kit-hud-slot2-fold 061a24ba (merge LIVE 59bfd421 = b1e831ce, built files rebuilt)
Cause: kitHudSlotFit had two layouts only (full slot in the mood row, else the full slot on its own line). D's full slot = 619–632 px; Fold room left of «Sắc phong» ≈183 px; the own line is 618 px → slot past the line/frame.
Fix (jk4.js §32.1s2, whole group = every non-sp HUD slot): three forms, one width per device each (`--khslot-w-<id>`, `-t1`, `-t2`, `KIT_HUD_SLOT.w`): t0 value + odds chip · t1 SHORT value + odds chip · t2 SHORT value. SHORT = data `vs` (hook / samples 4th field) else the last «·» part cut at its first «,» (`kitHudSlotShort`). Slots step down (left-most first) until the mood bar ≥ barMin 64; the lower line only when even t2 fails, each slot in the widest form that fits that line. Full wording (+ odds) stays in the title and the tap detail (hook tap → kitGoalDetail for D). Sắc phong never changes.
Why the odds leave the Fold chip: kit oddsChip (7-seg meter + word) = 113–121 px; label + odds alone = 200 px > 183 px. If MAIN wants odds on the Fold chip, that needs a compact oddsChip (separate kit request).
FOR FOREMAN D: on Fold the enemy month reads «Việc tháng còn 3 tuần» (no «kẻ thù ra tay»); to show it, give the hook `vs` (e.g. a short enemy wording) + samples 4th field — the kit measures it; if it does not fit, the kit drops to t2/line itself.

Before / after (kit-hud-slot2.js with D's real ssSamples + a «Mong manh» variant; Fold 755x1000, iPad 1180x820):
| device | before b1e831ce | after 061a24ba |
|---|---|---|
| Fold | 6/6 FAIL: own line #hud-slots, 619 px, frame=false, header +1 line | 6/6 PASS: mood row left of «Sắc phong», t2 143 px, bar 92 ≥ 64, inside frame, full title |
| iPad | 6/6 PASS row t0 619 px | 6/6 PASS unchanged (t0 619 px, bar 144) |
| Fold kit samples | (line) | 4/4 PASS row t2 118 px |
| Fold forced long last part | — | PASS: own line in t1 494 px ≤ line, in frame |
Other: kit-hud-slot ALL PASS Fold+iPad; one-core-guard PASS; kit-std-scan 16 (= LIVE 16); kit-page 755 ok, 1180 h-overflow 40 = same at b1e831ce (pre-existing); story-spine-chipstate PASS on a scratch merge story-spine-b c6695fbf + this branch (Fold open/enemy/done/missed all in hud-mood).
Shots (looked at): https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-hud-slot2-fold/before-fold.png · after-fold.png · after-ipad.png · after-fold-ddata.png · after-fold-line.png
Merging into story-spine-b: assemble.py conflicts only on the module list → LIVE list + 'jnotefix.js' after 'jktop.js', then jev3 + jss files.
Status: KEEPER OK keeper 13 (10:42Z, 11:08Z on the shot) · QC PASS B-QC-3 14:08Z (tab median +24 %/+14 % advisory inside 30 %; fit returns early on the same row key) · ★ KIT READY FOR FOREMAN D + RV READY B-RV-8 14:15Z. b-chain-rest: B-RV-8 PASS 15b4e82d (REVIEW 21 r2); test-only tip e7edda90 (keep hardening + R6 notes).

## JOB 0 — B-RV-8 REVIEW 21: b-chain-rest a66fa667 FAIL 1 + 1 check → review/b-chain-rest 15b4e82d (on B-RV-8 union 8fea0487 = LIVE cda4109c)
1. FIXED (law 4/6): jptime ptRunner fallback was «staff by thiện cảm» with no Chủ tin gate → now ptSentList = bestSent's own filter (tin ≥ BAL.tinLv.send) + score, then her ma ma, else null. ptNoSentWhy gains «người đủ tin đang nghỉ hay đi việc, người rảnh chưa đủ tin để sai đi». Family: j21 scoutBtn/inviteBtn busy line, ptHarmX, PEND.plantsv lock show ptNoSentWhy instead of ptNoRunner.
   b-chain-rest R6 (trusted ones + ma ma resting, one untrusted free): before 4/4 FAIL (untrusted sent, reason «đang đi việc») → after 4/4 PASS (nobody sent, trust reason).
2. CHECK b-chain-ca4 A «Ban cung 2×»: 6/6 runs PASS (once at wk 1, rank 3, each run) — not reproduced; ca4 now logs every show (day, rank, tenure, palace) and prints it when A ≠ 1×.
Tests on 15b4e82d: b-chain-rest, b-chain-keep, ca1, ca2, ca3, ca4 PASS; one-core-guard PASS. RV READY sent to B-RV-8. b-chain-keep 1087ccdf: unit PASS at B-RV-8 (its qc running there).
