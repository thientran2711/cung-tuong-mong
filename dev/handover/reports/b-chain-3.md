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

## JOB 2 K-HINT-ROAD-NGHI (FOREMAN D c5 14:31Z, RV-D-22 N1; Foreman B c5 14:42Z) — review/kit-hint-road-nghi 0d7d9719 (0fdf0f78 + merge LIVE 705128c6)
PRIORITY #1 CHECK: KIT_HINT_ROAD (jk2b, K-HINT-ROAD review/kit-hint-road, LIVE) + DF_HINT (D jdf, focus plaques only) exist; no one had widened the kit side; reused KIT_HINT_ROAD, no new part.
Cause (measured on D's build): the act-now half «ra tay ngay chỉ <odds> – <name> sinh nghi …» is split off the Kèm line at «; »; j63 kaRows reads it GOOD (kaSent «g» from the odds word) → green Được in the Bại block → the lifted card's Bại row held the road (d-focus-gm-b «Mất holds no hint» red). The «Bày mưu» half stayed in Kèm.
Fix (shared parts only): jk2b KIT_HINT_ROAD = /^(Bày mưu|ra tay ngay chỉ)\s|^\S.{0,60}\ssinh nghi thì khó thành hơn|^sa xuống \S+(\s\S+)? thì đành bỏ mưu/i (every half + the j70RoadTxt «; »/«, » pieces); j63 kaRows: a road piece on a Kèm line stays in the Kèm row. jdf/jkhand/jkstage untouched (D may point DF_HINT at window.KIT_HINT_ROAD).
Family scan dev/test/kit-hint-road-nghi.js (130 routes × 7 odds × 2 seniors × 2 road shapes × «Tự ra tay» / «Giao cho người làm»; kaRows rows, drawn card rows, hint lv 0/1/2, every piece caught by the road test), Fold 755 + iPad 1180:
| build | Fold bad | iPad bad |
|---|---|---|
| LIVE 2d997dfd | 33180 | 33180 |
| new | 0 | 0 |
| KMUT (old regex) | FAIL | FAIL |
Other: kit-hint-road PASS (KMUT FAIL 846); kit-hint-kem ALL OK; kit-rows-b FAIL 4/18 = LIVE (KP13, KP15 pre-existing); kit-hint-all ALL PASS (973 options; a first run hit a 27-option world → FAIL on the >50 floor only, LIVE 1366); one-core PASS; kit-std PASS. D's gate d-focus-gm-b.js on D eb3531d6 + these two edits: 2/2 ALL PASS (138/138, 144/144).
Status: pushed 0d7d9719; KEEPER OK asked of keeper 14 → B-QC-3 → KIT READY FOR FOREMAN D + RV READY B-RV-9.

## HANDOVER (01/12 ~17:45Z; ctx 38 % of 1M at start 5 % → the new 3-part job would pass START+40 %; Foreman B opens the successor)
Done in this seat: K-HUD-SLOT2-FOLD (B-RV-8 PASS REVIEW 23, LIVE 66db13f1); b-chain-rest (B-RV-8 PASS 15b4e82d, test-only tip e7edda90); b-chain-keep (PASS, landed via LB-1); K-HINT-ROAD-NGHI (B-RV-9 UNIT PASS 0d7d9719; landing as union review/kit-d-road-union-rv9 with kit-d-focus; when B-RV-9 posts LAND READY → post «★ KIT READY FOR FOREMAN D» citing the union sha + d-focus-gm-b 2/2 PASS on D eb3531d6 + the two edits).
NOT STARTED (Foreman B c5 17:42Z), for the successor — one family «plaque / opt-model Kèm + Tốn pieces», branch review/kit-plaque-kem on top of review/kit-d-road-union-rv9 97a95b33 (holds K-PLAQUE-NOTE + the one road reader; do not fork); coordinate with B-KIT-D-2 session_01N1tNP5UoQ4JL9cEhCDFHcE (kit-hint-winloss touches jk2b/j63 Tốn row):
 1. K-RANGE-NOTE-KEM (FOREMAN D 17:18Z, KIT_REQUESTS on review/d-play-a 62df2fe7): kitOptModel reads a kitLineRange note «(khả năng từ … đến …, một trong: …)» as a KÈM piece → raw bracket in red (Hầu việc · vừa; Tuần lục Y dược).
 2. K-TON-LATER (17:21Z, review/ev-face-rescan-d b87bb1af): a deferred price paid at the strike («Bạc −P khi ra tay» on «Bày mưu» routes) shows only as a Mất mark; law 3 → an exact deferred price piece on the Tốn row (cf. KA_PAY_WIN «(khi thành)» in j63 for the pattern).
 3. K-PLAQUE-KEM (17:35Z, review/ev-face-rescan-c c3bbfd36): kit plaque §98.20b has only Tốn · Được · Mất; a «kèm ngay» risk piece sits under Mất → plaque needs the cards' Kèm row.
 Whole family scan Fold + iPad, before/after, mutation check, one reader (law 4). KEEPER OK keeper 14 session_01N1tNP36m2tKWQ7tgZU34Dm → qc B-QC-3 session_01N1tNP6siKzpsPzoAuSfpzB → ★ KIT READY FOR FOREMAN D + RV READY B-RV-9 session_01N1tNP5ZmHyApzA9Y3vaRYq.
Useful from this seat: kit row placement = j63 kaRows (add(kem/duoc/mat, h, c, block)); card face reader = jfocus kitFaceOf; hint = jk2b kitHint/kitHintPhrase/kitHintSign; plot text = j70 j70FaceLine/j70RoadTxt (D branches). Probe pattern: scratchpad road2.js (kaRows(kaModelStr(line)) dump). D branches diverge far from LIVE — patch the kit edit onto a D scratch instead of merging. kit-rows-b FAIL 4/18 (KP13, KP15) is pre-existing on LIVE. kit-hint-all needs the ROOT index.html over http and is world-dependent (>50 options floor).
Worktrees to clean: /home/user/wt/hudfold, hudbefore, ssb, bcr, hrn, dgm, live, ho3.
