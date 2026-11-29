# KYN-TIER — report (worker; successor of ODDS-SHOW; MAIN 204 session_018GAZkCukYKFPf6k6S8xZjt; reviewer RV-204 session_018GAZk9XSmgsLyxC4S1n4Bb)

PRIORITY #1 CHECK: OD law 2 (27/11 ~00:46Z tiers) + law 3 + law 4 | main jcycle.js PEND.cyrep (rep block) | review/odds-show-rv204 2549dcff (base, lieGap tiers) | claims: BAC-TON session_018GAZkBYjTXicDeZoMEaHYQ owns the TỐN row display (not touched here)
KIT CHECK: reuses c6 option rows (j68: c / p / w / l / wt / lt / k) + kit odds badge; no new part, no CSS.
START_CTX ≈ 10 %.

## RV-204 note
«Giấu» had the same gain as «Báo sớm» (card stays on the tray), more harm, LOWER cost (no Đức) and the same fail-loss → law 2 broken.

## Fix (BAL only, law 4; existing effects only)
| road (tier) | Tốn | odds | Thành (gain) | Hỏng (fail-loss) |
|---|---|---|---|---|
| Báo đúng ngày (sure, free) | — | no roll | sổ ghi đúng | — (card off this cycle) |
| Báo lùi (nhẹ) | Đức −luiDuc 2 | cyLuiO() | dates fit a night, foes guess a month late | Danh −backDanh 3, Tổng quản biết |
| Báo sớm (vừa) | Đức −somDuc 3 | − lieGap.som (1 band) | card stays on the tray | Sủng −6, Danh −4, card off, Tổng quản biết |
| Giấu (nặng) | Đức −giauDuc **5** (new key; was free) | − lieGap.giau (2 bands) | card stays + **Sủng +giauSung 4** (rumour of tin vui reaches the Emperor; c6 `w`, existing stat effect; paced by stat-pace like every Sủng rise) | **Sủng −10, Danh −7** (per-tier lieSung/lieDanh), card off, Tổng quản biết |
Kèm unchanged (giấu: phi tần ghen +giauGhen, mừng hụt rumSung/rumDanh, forgery evidence; sớm: evidence).
- BAL rep: lieSung / lieDanh are now {som, giau} (canon overwrite); cyLieL(st,k) reads them (a plain number still works). The night check of an old save (no c.lieR) uses the tier's loss too.
- Doc comment l.40–48 canon-overwritten (LAW 2 TIERS paragraph).
- Giấu hint: «… tổn Đức; Hoàng thượng nghe tin vui, thêm sủng; … mất sủng nặng nhất …».
- dev/test/coop-cyc.js: giấu case now expects Đức −giauDuc.

## Tests
- Logic probe (PEND.cyrep, Math.random 0 / .999, Sủng 60 Danh 40 Đức 50):
  lùi pass Đức −2 / fail Đức −2 Danh −3 ks; sớm pass Đức −3 on tray rv som / fail Sủng −6 Danh −4 ks rv dung off tray;
  giấu pass Đức −5 Sủng +1 (4 paced by stat-pace at this Sủng) rv giau / fail Sủng −10 Danh −7 ks rv dung off tray. 0 page errors.
- cycle.js 755x1000 (BIGPAGE_MIN=1e9): same 3 pre-existing LOGIC FAILs + UI FAIL as main/base; odds order check passes.
- odds-show-scan.js: CATCH-NO-WORD 0 (930 options, WORD 90).
- choice-value-scan.js: 0 flags on PEND:cyrep (Kỳ nguyệt sự). Whole-run flags = 5, none in this card: DOMINATED pend:trungcuu «Theo ngài lên núi» + 4 COST-ONLY demo fixtures (dialog-fixed, hardlock-choice ×2, thoi-cards) — outside this order.
- Stills (scratch, not in git) Fold 755x1000 + iPad 1180x820, looked at: hand reads none · Tùy duyên/Có cơ · Khó lường/Tùy duyên · Hiểm/Khó lường (one band per tier); enlarged «Giấu» card: Thành / Mất rows whole, no overflow.

## Open (not mine)
- TỐN row reads «không» on all four cards though lùi/sớm/giấu cost Đức — BAC-TON's game-wide «Tốn: không» fix covers it (the fx is on the option: c:{duc:-…}).
