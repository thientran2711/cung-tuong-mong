# PROGRESS event-budget (worker EVENT-BUDGET, MAIN CHÍNH 210; reviewer RV-213)
HANDOVER LINE: START_CTX ~4.5 % (get_session reads 0; own estimate) → roll at ~30 %, ceiling 60 %. Branch review/event-budget (base LIVE main 98d3566b).
Brief: dev/handover/briefs/event-budget.md (handover branch). Owner row OD 30/11 ~01:28Z (verbatim in the brief).

PRIORITY #1 CHECK ('contestWeek'): OD 1 | main 2 | review/* 0 · ('daily cap'): OD 1 | claims 1 | main 3 | review/* 0 → D2 «daily event pacing» = BAL.evc (dev/build/jbalsp.js) + gate dev/build/jevc.js (LIVE since 26/11, review/stat-pace d04561e8). Extend THAT cap; no second budget helper. Also existing: j68 evGate (E68S.day=2 optional cards / day), jspread (buổi spread).

## STEP 1 — MEASURE (BEFORE, LIVE 98d3566b)
Tool: dev/measure/evbudget-measure.js (robot inpage6+inbal, same bots as spread_hist.js; 72 game days = 2 in-game years per life; 1 game day = 1 tuần = the D2 unit)
+ dev/measure/evbudget-table.js. Popup = card that CAME to her (made while the world moved on); her own act results are not counted. Lives that died in selection (0 days) are skipped.

| | Fold 755x1000 | iPad 1180x820 |
|---|---|---|
| lives × days | 6 lives, 361 days | 6 lives, 366 days |
| popups / day mean · p95 · max | 5.01 · 9 · 14 | 4.67 · 9 · 14 |
| days with ≥5 popups | 197/361 (55 %) | 184/366 (50 %) |
| contests / day mean · p95 · max | 0.38 · 2 · 3 | 0.34 · 2 · 4 |
| days with ≥2 contest cards | 21 | 19 |
| contest cards per 7 days mean · p95 · max | 2.70 · 7 · 7 | 2.48 · 6 · 7 |
| pageErr | 0 | 0 |

By source (cards per day, Fold / iPad) — only «D2» rows are under the D2 cap; everything else BYPASSES it:
| source | Fold | iPad | under D2? |
|---|---|---|---|
| D2 counted (opt 0.46, visit 0.21, ky 0.05, harm 0.03) | 0.75 | 0.68 | yes |
| news cards «Tin trong cung buổi này / tổng kết tháng / Tin sắc phong…» | 1.07 | 0.97 | NO |
| must cards (pregnancy, edicts, story beats, tagged must) | 0.44 | 0.40 | NO |
| notices (Thỉnh bình an mạch, Thái y bắt mạch…) | 0.32 | 0.24 | NO |
| contest invitations j71i / j71x («Lời mời», must:1) | 0.28 | 0.25 | NO (must) |
| contest / festival day cards j71 fDay7 (kind fest = never refused, q.fest 2) | 0.10 | 0.10 | NO (fest) |
| other choice cards: Bổng lộc tháng (monthly stipend), Lễ tấn phong, festival «Chuyện bên lề», Việc của kẻ hầu, Khảo hạch tấn phong, Tỉnh thân, accw, ilconf, Tiếng thơm/xấu, Danh hiệu, Sứ đoàn, disasters… | 1.42 | 1.33 | NO |
| info cards with no choice (Áo trái mùa, Lời nhận xét, Đồ thất lạc, Xét phẩm cuối tháng, Thu săn, Yến đầy tháng, Cung Chính ti xét xử…) | 0.57 | 0.67 | NO |
| agent «Ngươi bắt gặp» (exempt on purpose, her own move) | 0.05 | 0.04 | exempt |

Why 2–3 contests in one day / in a row: (1) Hội Phượng runs 3 tuần in a row (FEST.phoenix t:[0,1,2]) — a contest card each tuần; (2) on the same day fPlan7 pushes the NEXT festival's invitation and fxInvite7 the feast sign-up (both must:1, never gated); (3) a festival day card is kind fest (never refused, q.fest 2). Worst days: d12/d13 and d48/d49 of a life (month 5–6: Đoan ngọ + Hội Phượng). j34 Tranh ghế (1 round/tuần + «giữa các vòng» card, c.len 1 for seats below Hoàng hậu) can add a 3rd run of consecutive contest days (did not fire in these 12 robot lives).

Bypass list (every source not under the D2 cap): news cards; must-tagged cards; notices; j71i/j71x invitations; j71 festival/contest day (fest); j34 Tranh ghế cards (no evcKind); monthly stipend; Lễ tấn phong; festival side stories; servant cards (Việc của kẻ hầu, Kẻ hầu xin…); ranking/title cards; world disaster cards; info cards.

## PLAN (step 2–3, after MAIN 210 OK on the table)
- Extend BAL.evc (one cap): add kind «ct» (contest: j71i/j71x invitation, j71 contest day card, j34 Tranh ghế round/between) with BAL.evc.q.ct = 1 per day and BAL.evc.ctGap = min tuần between two contest days; a colliding contest card WAITS (never dropped, it is a must card) for the next free day; Hội Phượng's 3 tuần and Tranh ghế rounds spaced by ctGap.
- Bring the bypassing choice / notice / news kinds under the same daily total (BAL.evc.cap) as kind «day» (new BAL keys only).
- Step 3: cards with no clear Được/Mất (info-only) → one Sổ ghi summary line instead of a frame.
