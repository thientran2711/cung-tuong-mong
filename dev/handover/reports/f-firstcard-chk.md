# F-FIRSTCARD-CHK — first-card options labelled «Rất vững» that end the life (law 7 + law 3) — NOT REPRODUCED on LIVE

depth 5 (get_session lineage.depth 5 / limit 8) · worker session_01UV1SzhXVC2gQ5mTwmHwder · foreman F ROOT 8 child 4 session_01UV1Szh3Qk61LYrTJ8gM9Ux · 11/28/2026
PRIORITY #1 CHECK: brief dev/handover/briefs/F-FIRSTCARD-CHK.md read; evidence = robot-review-digest-E.md (E-S3…, 26/11 builds). FIRSTCARD / FIRSTCARD-2 / FIRSTCARD-3
already on main (jk2b kitRiskOpt, jkc2 kc2SelRisk / n_thich / n_c1, jselx selxOddsP; reached main 26–27/11, after the robot lives). review/* firstcard branches all landed; nothing open.
Checked on LIVE **06f1c98a** (brief) and again on LIVE **b9ec6aa2** (main moved during the check; the diff touches kc2SelArts → one best «Dâng <art>» and «Cúi đầu» first, not the odds wiring).
Method: built dev/index.html (assemble.py) in a sparse worktree; Playwright on the real page (dev/test/firstcard/lib.js opener); no balance number changed; no code changed.

## Verdict per card

| Card (digest) | Digest claim (26/11 builds) | LIVE now: shown | LIVE now: real | Result |
|---|---|---|---|---|
| «Lễ ra mắt» / Hoàng thượng selection, «Cúi đầu chờ xét» (tú nữ: thd, tt, dtq, muoi, td, ch) | «Rất vững», ends the life at tài nghệ bậc 0 | 3-day path (every new tú nữ life): the card is a KIT §93.7 BARE card (owner OD 23/11 RV-SELX13 6: no odds, no rows) + ONE warning line «!Cẩn thận khi lựa chọn» above the options (FIRSTCARD-3, OD 26/11 ~18:25Z). No «Rất vững» on the face. The option model carries `oddsP` = selxOddsP (true chance to be kept) and `end` | Monte Carlo of the real contest (selxContest + selxRoomCap, the same 11 girls, her mark = entSkipRaw), 600 runs per life: matches `oddsP` within noise on 38/38 lives (one at a band edge: 26 Hiểm vs 31 Khó lường) | NOT REPRODUCED |
| same card, one-card path (no selection days: old saves / non-days roads) | — | kc2SelRisk → kitRiskOpt(p = selxOddsP or entOdds, loss «…bị ban hoa, kiếp này dừng», end) — the same number as above | same function as the roll | right by construction |
| «Thích khách» (KCE.n_thich, hòa thân home road) | both options «Rất vững» | «Kêu cứu» = Vững (70; a loss = a wound, never death, end=false) · «Tự mình chống trả» = kc2FightP(Sức−10): nc Sức 80 → 53 Tùy duyên, pf Sức 100 → 60 Có cơ, bd Sức 100 → 75 Vững; Kèm row «thua thì có thể chết dưới dao, kiếp này dừng» + warning line. Max possible = 30+100/3+15 = 75 → «Rất vững» (≥83) cannot show | roll() patched to record its argument on a REAL click: «Tự mình chống trả» rolled 53.33 (shown 53), 75 (shown 75); «Kêu cứu» rolled 70 (shown 70); death roll after a loss = 35 (BAL.kc2.n_thich_odds2) | NOT REPRODUCED |
| «Hòa ước · hồi 2» (KC2CH.n_c1) «Xin để muội muội đi thay» → «Công chúa ở lại cố quốc» | «Rất vững», ends the life | meter = chance the life goes on = 100 − kc2SwapP: nc 49 Tùy duyên, bd 73 Vững; Kèm row «được ở lại cố quốc thì kiếp này dừng ngoài Đại Hy» + warning line | real click rolled kc2SwapP = 50.75 (nc, 100−50.75 → shown 49) and 27.25 / 26.75 (bd → shown 73) — the same number; forcing roll()=true ended the life «Công chúa ở lại cố quốc» as the Kèm row says | NOT REPRODUCED |

## Selection card — sample (LIVE 06f1c98a, 30 lives; b9ec6aa2, 8 lives), «Cúi đầu chờ xét»
| origin | art lv | shown | MC real (kept) | | origin | art lv | shown | MC real |
|---|---|---|---|---|---|---|---|---|
| thd | 0 | 95 Rất vững | 100 Rất vững | | tt | 1 | 5 Mong manh | 0 Mong manh |
| thd | 0 | 26 Hiểm | 29 Hiểm | | tt | 2 | 20 Hiểm | 19 Hiểm |
| thd | 0 | 11 Mong manh | 13 Mong manh | | dtq | 2 | 94 Rất vững | 91 Rất vững |
| thd | 1 | 53 Tùy duyên | 52 Tùy duyên | | muoi | 0 | 86 Rất vững | 88 Rất vững |
| thd (b9ec) | 0 | 32 Khó lường | 33 Khó lường | | td | 2 | 26 Hiểm | 31 Khó lường (edge) |
| thd (b9ec) | 0 | 79 Vững | 78 Vững | | ch | 0 | 5 Mong manh | 2 Mong manh |
| muoi (b9ec) | 0 | 5 Mong manh | 1 Mong manh | | muoi (b9ec) | 2 | 54 Tùy duyên | 51 Tùy duyên |
At tài nghệ bậc 0 the word now ranges Mong manh → Rất vững with the field of girls (the TRUE chance), and the face shows the warning line; the 26/11 «Rất vững everywhere» is gone.
hòa thân (nc/bd/pf) have no tú nữ contest (selxHoaThan): a weak audience = one step under the treaty, never ban hoa (end=false).

## Family scan (law 11)
Every first-year option that can end the life and carries an odds word goes through ONE function, kitRiskOpt(o, p, loss, end) (jk2b), where p is the roll's own
formula (kc2SelRisk/selxOddsP/entOdds, kc2FightP, 100−kc2SwapP, rp()); `end` sets the exit (warning line kitChoiceWarn + Kèm/Mất row). Checked rows above = before/after
(before = digest 26/11 builds, after = LIVE). Nothing to fix → no review branch pushed.

## Notes (no action under the freeze; for the foreman)
- «Dâng <art>» on the selection card carries the SKIP mark's odds (selxOddsP(entSkipRaw(), art)) — a played round's real chance depends on her play; on the 3-day path the card is bare so nothing shows. Design choice of FIRSTCARD (MAIN 153), not a law-7 break of a shown word.
- The «Xin để muội muội đi thay» meter reads «chance the life goes on» while its Thành row says «không được thì mất lòng»; the word is true for that reading (FIRSTCARD, MAIN 153 comment). If the owner finds it confusing, that is a wording item for after boarding.
- Robot harness note: the E digest lives that ended at «Lễ ra mắt» were on 26/11 builds; rerun on current LIVE needed before they count again (MAIN 180 rule).

Scripts (scratch, not committed): selmc.js (selection MC), ht.js (hòa thân cards: face + roll() recorder on a real click), dom.js — same opener as dev/test/firstcard/lib.js.
