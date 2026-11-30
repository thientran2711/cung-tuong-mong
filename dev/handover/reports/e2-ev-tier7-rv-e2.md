# RV-E2-29 — review of review/e2-ev-tier7 e5d8e332 (E2-EV-TIER7) — VERDICT: FAIL

reviewer RV-E2-29 session_01DgYSWm15Da7Ls1AWdjQJJF · opus · depth 5 · START_CTX ~4 % · for FOREMAN E2 c4 session_01DgYSWmsfFnnUoWuegL6jVz · not the author (author session_01DgYSWma84mkNRwuwydMu3H)
PRIORITY #1 CHECK: OD law 2 one flat set ≤3 (27/11 ~00:46Z, 30/11 ~01:34Z/01:41Z), L2897 (merged buttons keep outcome variants, best for her) | main d127a760: jstory.js opts67 wrap / twin6, jroad.js rdHpTag + hpNo (raw index by identity), j67.js res67/PEND.j67, j96.js tm96c c6 ✦ rare way | review/*: review/e2-ev-tier7 e5d8e332 (author brief + report dev/handover/reports/e2-ev-tier7.md) | claims: KIT REQUEST «pay-with switch on kitPick plaque» (FOREMAN_B_STATUS ec9d8a95).
KIT CHECK: reuses kitPick option plaques + oddsChip (no kit part added or changed; data/engine only). Kit cards in shots: 3 plaques, inside the box, nothing cut.
Size: BIG (rules/engine: jstory.js, j70.js). Merge: review/e2-ev-tier7 onto LIVE d127a760 → review/e2-ev-tier7-rv-e2 020ac049 (sources merged clean; index.html/sw.js rebuilt).

## FAIL list (numbered, for the author)
1. **Law 2 «keep every FEATURE — merging removes same-tier duplicates only» / «look-alike buttons with the same result kind merge».** `mg67` forces EVERY hồi with >3 ways down to 3 by a similarity score with no floor, so it joins different acts with different results. In-page scan of every ARC67 hồi (scratch mgscan.js; runtime filters need/if applied, both srv / not srv → 19 hồi per life-type merged, matches the author's 19), plus the static set (flags open, 98 hồi):
   | hồi | joined (one button) | endings | why it is NOT a duplicate |
   |---|---|---|---|
   | ch_co_8 x1 | «Làm theo lệnh» ⊕ «Chôn gói vải ở nơi không ai đào» (sim 2) | mid/lose vs win/mid | obey vs defy. **Runtime confirmed (Fold + iPad shots):** the card shows Chôn / Đến báo / Trả gói vải — she can no longer obey the order. |
   | ch_co_6 x1 | «Nhận là mình xem sổ, vì của công» ⊕ «Quỳ im, nhận phạt chung» (sim 3) | win/lose vs mid | confess vs keep silent; the safe «mid» road is hidden whenever the win way is payable |
   | ch_co_10 x1 | «Lặng lẽ để cô mẫu tự đánh» ⊕ «Đứng về phía Càn Ninh cung» (sim 3) | | stand aside vs take a side |
   | ch_benh_7 x1 | «Đặt bẫy bắt người đưa thuốc» ⊕ «Lặng lẽ thay người sắc thuốc» (sim 3) | win/mid vs mid | |
   | thd_hoc_10 x1 | «Tâu tên {n1}» ⊕ «Tâu: mỗi đứa một tài…» (sim 3) | win/lose vs win/mid | |
   | **tm96c c6** | «Gặp chàng một đêm cuối rồi dứt» ⊕ **«✦ Giả chết, theo chàng rời cung» (rare:1, ending c_tron)** (sim 3) | c_bimat/c_lo vs c_tron/c_lo | the pick (payable → «win» → best odds → lighter Tốn) nearly always shows «Gặp chàng» (odds up to 90) over ✦ (20+…) → a RARE ENDING (RARE_ENDINGS) is lost when rare96() && thuốc && h≥55 |
   | td_tha_6 t1 (when {foe} exists) | «Bỏ bạc chuộc đất mộ» ⊕ «Gác lại» (sim 5) | | pay to redeem (TDMO) vs do nothing; the pick takes the lighter Tốn → «Gác lại» (gives nothing) — not «best for her» (L2897) |
   | dtq_bien_9 t1 | «Dâng thư can lên ngự án» ⊕ «Nhờ Hoàng hậu chuyển lời» | | different person / road |
   | dtq_binh_10 t1 | «Nhờ {eun} đưa cha một dòng chữ» ⊕ «Nín thở chờ» | | ask a helper vs wait |
   Most other joins (sim 5–8, e.g. cnv_mat_8 «Xin ngài nhớ đến {mis}» twice, «Đi ngay, không kịp sửa soạn» twice) are true duplicates and are fine.
   FIX: auto-merge ONLY true same-tier look-alikes (same ending AND same result kind; never a `rare:1` / ✦ way; never an act with a non-act such as «Gác lại» / «Nín thở chờ»); every hồi still >3 after that is merged BY HAND in the road data (your plan step 2) or, where no honest merge exists, sent to Foreman E2 for a content ruling. The «best for her» pick must rank by what the variant gives (ending, Được) before «lighter Tốn».
2. **Law 2 keep FEATURE + law 6b real people: the help-ask (RDHP) is lost on merged hồi.** `mg67` returns COPIES (`Object.assign({},L[i],{mg67:…})`) for every way of a merged hồi; jroad.js `rdHpTag` and the `hpNo` refusal filter find a way by identity (`b.o.indexOf(o)`) → −1 → no helper word on the card and no ask/refuse flow. Runtime (filters applied): dtq_binh_10 t1 (tag on way 0). Static (flags open): tt_mat_11 t1, dtq_bien_9 t1, dtq_binh_10 t1, td_tha_6 t1, cnv_mat_5 s1, cnv_mat_6 s2, cnv_mat_7 s2 + t1, cnv_mat_11 s2 — tag found BEFORE, 0 AFTER on all 9. FIX: return the original way objects (the `mg67` field is read nowhere), and add a gate: every RDHP-tagged way of a merged hồi still yields rdHpTag ≠ null.
3. **j70 «Hạ độc ngay» (author's finding) — RULING: IN SCOPE, fix here.** This branch makes «<act> ngay» the NHẸ button of the Bày mưu card; for Hạ độc its Tốn (Đức 10 + Bạc 20) is above the VỪA route («không») → law 2 «cost rises together by tier» broken on the card this branch re-tiers, and it is a bạc road with no road of matching tier (no twin). FIX: (a) every «ngay» whose act costs Bạc gets its twin «…, không dùng bạc» by the same twin path as the routes (twinN / twinSuc, «waits kit» form like the other twins); (b) the tier of «ngay» follows its Tốn (BAL), not NHẸ by fiat — when its Tốn is above a ladder route, the order/tier must still rise (keep ≤3 own buttons by merging the same-tier pair, as the branch already does for the two lighter routes). Gate it in j70-tier.js (every act, Bạc 0 and rich).

## Checked and OK (no change needed)
- Law 4: `BAL.mg67={max:3}` lives in jstory.js next to `BAL.twin` (same precedent); mg67 reads it. OK.
- Law 7: odds words on the plaques (Hiếm / Tùy duyên …), no %. OK.
- Law 3: each shown plaque carries Tốn + odds word (shots); the result line is res67's (unchanged). OK for the shown variant.
- j70 card: two lighter ladder routes → ONE VỪA button (the payable one, else the lighter); j70-tier.js ALL PASS (130 routes, 11 acts). Apart from item 3, OK.
- Kit: no new part; option plaques are kitPick (law 9). OK.
- Old saves: PEND.j67 / jroadc rdcOm recompute the saved odds when the option count changes (old 4–6 → 3) → no misaligned odds. Note (minor, fix with item 1): a pledge saved on LIVE (`S.pl67.i`) on a 4–6-way hồi keeps the OLD index and can point at another way after load; map it through A.mg or drop the pledge on a mismatch.
- Stable: A.mg[beat] keeps the picked variant on the thread; re-render of the same hồi gives the same buttons.

## Tests (branch merged on LIVE d127a760, this box)
| test | result |
|---|---|
| j70-tier.js | J70 TIER: ALL PASS (130 routes, 11 acts) |
| bac-twin-scan.js | BAC-TWIN: ALL PASS |
| mgscan (reviewer scratch, in-page every ARC67 hồi) | 19 merged hồi per life-type at runtime; 6 joins of different endings / acts (item 1); RDHP tags lost 1 runtime / 9 static (item 2) |
| shots Fold 755x1000 + iPad 1180x820 (ch_co_8 x1, forced beat) | 3 kit plaques, inside the frame, nothing cut, 0 page errors; «Làm theo lệnh» missing on both (item 1). Looked at both myself. Shots in scratch only. |
| quickcheck perf INTERLEAVED vs LIVE d127a760 (--runs 5) | QUICKCHECK PASS (743 s, old save ok, 0 open errors). Medians new/live: render 278/257 · tab 541/474 · buổi 2000/1843 · tasks>200 ms 42/35 · longTaskMax 3280/2909 (gate ×1.25 = 3636 → clears). Per run longTaskMax new 3280, 2297, 1593, … / live 3306, 3912, 1868, … — noisy both sides, no regression from mg67 (it runs only on the ≤19 hồi with >3 ways, cached per beat). |
| look-family-scan | ×2 interleaved: branch PASS, PASS · LIVE FAIL 1, PASS ⇒ the author's fail is a pre-existing LIVE flake, not this change. |

## Rerun scope (round 2)
Fix items 1–3 on review/e2-ev-tier7-rv-e2 020ac049 (= the branch already merged on LIVE d127a760; pushed). Add to the report: the full table of every merged group (hồi · ways joined · endings · why same kind), the RDHP gate (item 2), j70-tier ngay tier + twin gate (item 3), shots Fold + iPad of ch_co_8 x1, tm96c c6 (rare on) and one j70 Hạ độc card at Bạc 0. Re-run bac-twin-scan, j70-tier, rdc-play, road-end, quickcheck interleaved.
Shots: reviewer scratch only (fold-ch_co_8.png, ipadAir-ch_co_8.png), not in git; no CDN folder used.
