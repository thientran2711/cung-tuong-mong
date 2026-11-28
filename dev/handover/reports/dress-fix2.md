# DRESS-FIX2 — report (finisher worker of MAIN 190, session_018GAZkAWH6WdKiA9qe1r4vH)

START_CTX ~15 % (estimate). Branch `review/dress-fix2` from LIVE 06f1c98a. Test-only (no game code changed).

PRIORITY #1 CHECK: MAIN_STATUS (row 38 lines 116/298/303/680/722/808/826, FLIGHT PLAN 18:10Z + owner 18:25Z) | WORKLIST rows 34 + 38 | FOREMAN_B_STATUS 288–303 (B: the sbr empty-Q «báo đề» modal = TEST HARNESS, forced Q.shift without showModal) | FOREMAN_E_STATUS 500/501/544/567/568 + robot review ES8-bd_tuyet-random4-h-review.md (§2: «scrolled to the end has no close/next (first visit; later visits unstuck by taps)») | main: j3.js:127 empty-modal guard (MAIN 167, row 38) already LIVE; jts.js tsDressAnnCard; jmkt tsMkScoutOpts; jkhand (KIT hand: tap lifts, ✓ «Chọn» chooses) | review/*: dress-fix, -df, -df-rv173, -kit, -look, -n1, -r163b, -rv163f, -rv166.

## Row 34 (DRESS-FIX: Trang điểm chọn áo/hoa, ô gộp, xa xỉ, thay đồ ngang giá, NPC-driven lột đồ)
ALREADY LIVE: review/dress-fix-df 8c6cbbe8, dress-fix-look cf0599d6 and dress-fix-rv163f c8a71bb6 are ancestors of LIVE 06f1c98a (landed in LC36 unit 8a1a71de = ui12 «ui8 + dress-fix-df», RV-185 LAND). Report: reports/dress-fix.md on main. Nothing open found for row 34 → MAIN may close row 34.

## Row 38 («Hội phối đồ: báo đề» stuck)
NOT REPRODUCED on LIVE 06f1c98a, Fold 755×1000 · cover 904×1000 · iPad 1180×820:
- plain card (as dealt) and MAX card (2 «Mượn» + «Hỏi ma ma» + «Hỏi người từng dự» + «Sai tai mắt» + «Đã hiểu, sẽ chuẩn bị» = 6 cards): every enabled card fully on screen and not covered (elementFromPoint at its centre).
- «!» number box (#kpinfo) closes by its ✕ (.kit-x data-kitx="kpinfo"), by a tap outside and by Esc; the option cards stay.
- after a save round trip (ser → deser, the card rebuilt from its rcpReg generator) the card returns and works.
- a REAL tap on «Đã hiểu, sẽ chuẩn bị» lifts the card and shows the KIT hand plate with ✓ «Chọn»; ✓ clears the card.
What the robot saw: the card is a forced choice (no pure-close option, so no ✕ by KIT 32.10) and tapping the LIFTED card again does nothing by KIT design (jkhand.js:196 «the lifted card body: nothing (✓ chooses)») — a bot that taps the card body and «scrolls to the end» finds «no close/next»; a player taps ✓. The 26/11 «empty list» case was B's harness (Q.shift without showModal, corrected FOREMAN_B 27/11 00:52Z) and the real empty/all-locked case is covered on LIVE by the j3.js:127 guard («Đã rõ»).
KIT note (not this lane, for KK78): if MAIN wants «tap the lifted card again = choose» for the whole no-exit family (Phòng bị, Ra ngoài khi mặc trung y?, Có người bán tin, Cung nữ bị ức hiếp, báo đề), that is one change in jkhand.js — file as K-HAND-RETAP; not done here (LUẬT KIT TRƯỚC).

## Test (new) — dev/test/dress-call-exit.js
Fold + cover + iPad × plain / max / reload: shown · ≥1 enabled option fully on screen and uncovered · max draws all cards · «!» opens and its ✕ closes · lifted card shows ✓ «Chọn» · real taps clear the card · no page errors.
LIVE 06f1c98a: PASS 57 ×3 (one earlier run: iPad reload covered by a late #klife new-life intro of the harness boot → the test now hides #klife before measuring; noted as harness).

## Stills (looked at)
scratchpad of this session: fold-max-top.png (6 cards on Fold), fold-bang.png (numbox + ✕), ipad-max-end.png, fold-tap.png (lifted card + ✓ plate). Not on CDN (no CDN access in this seat).
