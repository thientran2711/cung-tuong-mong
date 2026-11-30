# RV-E2-18 — review/d-evid-door a0eed564 (E2-EVID-DOOR-2 fix round of RV-E2-11; worker session_01DgYSWkTNjtTbhjEr5Kydyv) — reviewer session_01DgYSWn9DPthWEL8epBdtiz (coordinator FOREMAN E2 c1 session_01DgYSWmFjnLp5RtuCoPTaY3)

PRIORITY #1 CHECK ('d-evid-door|evid-door|Minh oan'): OD 6 (L1110 her defence must be able to fail, L2933, L2934 3-POOL, L2935 ONE Vu oan / ONE Minh oan, L2936 SIMPLIFY) | ledger 0 | claims 38 (D-EVID-DOOR rows, RV-E2-11 FAIL, E2-EVID-DOOR-2) | main 0 | review/* 2 (d-evid-door, d-evid-door-rv-e2) | archive n/a — read: author brief + report (§ E2-EVID-DOOR-2), RV-E2-11 report, START_CORE ★18 laws, START_WORKER, START_REVIEWER, REVIEWER.txt, topic story-roads (3-POOL).
KIT CHECK: reuses the ONE door engine (DOOR P11 / P16, jone TIER), j79 kitEvidencePanel (kaRows, button.opt, kitParse), PEND dialog option rows, E.back panel row; dev/kit/KIT_CHECKLIST.md lines touched X06 / X08 / X18 — kit-std-scan gate (96-kit-std-scan.sh, Fold + iPad, SUBS=0): total 6 (X06 4 · X08 2) vs baseline 28 → PASS. No private chip / row / frame in the diff.
Size: BIG (rules + BAL + save). Model opus.

## VERDICT: FAIL (4 items). Merge on LIVE kept for the fix round: **review/d-evid-door-rv2-e2 26fe937b** (= LIVE 28b98051 + a0eed564; LIVE has since moved to 016a8c7c — re-merge it in the fix round).

### FAIL list (author)
1. **LAW 1 (two-way) + regression vs LIVE — NPCs with a strong grudge can no longer Vu oan through their mind.** Runtime probe on the merge, j40 `mindMenu(v,t)` for 8 consorts × 8 targets with `bandVT` pinned: band 1 (nhỏ) → `vonhe` 64/64 · band 2 (nặng) → **no Vu oan 64/64** · band 3 (sát hại) → **no Vu oan 64/64**. LIVE 28b98051 same probe: band 2 / 3 → frame + giahoa 64/64. Cause: jevdoor.js:147 strips frame / plant / giahoa from `BANDS` before the base menu's `allow` filter runs (j40.js:18 `add()` needs `allow.includes(k)`, j92.js:365 `allow.includes("giahoa")`); the base menu never adds vo* itself, so the old→vo* mapping wrapper (jevdoor.js:148) has nothing to map; only jtruth.js:155 adds «frame» and only at band 1. Result: the main NPC scheme engine (and the j70 plot pick that reads `mindMenu`) offers Vu oan only at Nhẹ; her Vu oan Vừa / Nặng has no mirror there (only the rare jtruth `npcFrame` roll reaches Vừa / Nặng). The author's check «#1 NPC mind menu has no old key []» passes on an EMPTY menu (vacuous). Fix: the menu offers the vo* act of `voTierFor(v,t)` at every band ≥ 1 with the old weights (e.g. let the inner layers see the old keys while `m0` runs and map them, or add vo* directly); test: band 1 / 2 / 3 menus hold vonhe / vovua / vonang, and an NPC run lands Vừa / Nặng hits.
2. **LAW 2 «no multi-step chains» + OD L2935 — her old framing chain is still reachable.** j70 threat card «Lời cảnh báo» (PEND.j70thr, about a consort dangerous to her) row «Bày mưu hại nàng trước» → `start70(v,"frame")` → card «Bày mưu» with 7 rows: «Vu oan ngay, không đợi thời cơ» · «Bày mưu: dựng bài vị ghi tên nàng» · «Bày mưu: may búp bê chôn trong vườn nàng» · «Bày mưu: mua thầy cúng nói lời sấm» · «… không dùng bạc» ×2 · «Thôi» → a multi-week plot (probe on the merge, band 2). That is exactly the old frame road the fix list closed for doAct / chest / j42 (FAIL 1 of RV-E2-11). Whole family (law 11): every her-side entry into `start70` / `OWN70` with frame / plant (j70.js:104 `OWN70.frame`, j70.js:471) → the one-tap «Vu oan» (P16 Nhẹ · Vừa · Nặng, or its tier by band); scan + before / after table.
3. **VANPHONG / law 3 clear result — wrong person word when the target is HER**: voHit text «Phú Sát Thi Hàm sai người viết thư mạo bút tích ngươi, **nhét vào rương nàng**» (seen in evid-door #NPC-frames-her and in the probe). Print «rương ngươi» for t === S; check every vo* / Minh oan string for the her-target case (cài … vào rương, mua … khai …).
4. **TESTS — evid-trade.test.js is still not deterministic**: 1 of 9 runs FAIL «npcAct: an NPC turn can be an evidence deal (offer to her) []» (8 PASS). The seed is set after the world is drawn (`start()` with the real Math.random → v's nết: Khiêm nhường hesitate 35 %, Kín đáo 22 % …, j40 npcAct); pin v's traits / seed before `start()`, or call the deal branch directly.

### Items 1–5 of RV-E2-11 — re-check
- (1) old roads for NPCs + her defence: PARTLY. BANDS / RVGRP clean, runAct / wdFrame / doAct / j2 chest / j42 plant redirected (probe: runAct frame / plant / giahoa → vonhe ×3, wdFrame → voL), motive gate H95 covers vo* ✓; PEND.vuoan / PEND.wdframe = ONE «Minh oan» (game picks the best real road, OD L2897; can fail — probe: lose roll → «Ngươi xin minh oan nhưng chưa tìm ra …», voL kept) ✓; her Minh oan row sits in the holder's panel ✓ (shot minh-panel 755x1000: «Bị nắm: 6» after an NPC framed her). Open: FAIL 1 (NPC menu) and FAIL 2 (j70 chain).
- (2) one core: PASS — one-core-guard / -text / -khac / -bind / -text-rule all PASS on the merge; BAL.vuoan + BAL.evtrade in jbal2.js beside BAL.charge.
- (3) Vu oan Thành names the pieces: PASS (evid-door #3: «thành: 2 chứng cứ tội nhẹ về nàng», Vừa / Nặng «… · 1 nhân chứng mua được», marked as gain; Minh oan row too).
- (4) «thư mạo bút tích» real item: PASS — IT.thumao in the target's chest (gh / by = framer, pl), found + burnt by Minh oan («thư mạo bút tích bị đốt trước mặt Cung Chính ti»), the cài item returns to the framer with its old `by` (law 6c traceable).
- (5) tests: accuse-tier real tap PASS Fold + iPad (1 page error «r.updateLocalTransform is not a function», Pixi, seen on the old merge 40823574 too, not this diff); charge-smoke ALL PASS; evid-trade see FAIL 4.

### Laws touched (two-way, real evidence, no chains, one flat set)
- Law 1: she → NPC Nhẹ / Vừa / Nặng ✓, NPC → her via npcFrame / j70 land / j42 / runAct ✓, NPC → NPC ✓; NPC mind menu only Nhẹ ✗ (FAIL 1).
- Law 6a: framing pieces are real (deed + pieces + bought real servants as witnesses), Minh oan fails on TRUE evidence ✓, her defence can fail ✓ (OD L1110).
- Law 2: P16 one level Nhẹ · Vừa · Nặng, one tap ✓; Minh oan one button ✓; j70 chain ✗ (FAIL 2).
- Law 3: rows Tốn / Thành / Hỏng + odds word ✓; person word ✗ (FAIL 3).
- Law 4: ✓. Law 7: no % in new text ✓. Law 9: kit only ✓ (KR-EVD-1..9 stay logged).

## Checks done (merge review/d-evid-door-rv2-e2 26fe937b = LIVE 28b98051 + a0eed564)
- MERGE: 6 conflicts resolved — assemble.py (branch list + LIVE jnhv.js after jkmapban.js, jtalkset.js after jaccr.js; common order identical), jbal2.js (BAL.evtrade / BAL.vuoan + LIVE BAL.area both kept), jdf.js (LIVE TALK-MERGE title / tonx / set order + branch KK93 `src:b.outerHTML`, `info:""` — branch jfocus reads `a.src`), jkring.js (LIVE `NHV.owns()` guard + branch `!!ringPlan()` wheel cap + `kitRing.plan`), CHANGE.txt (LIVE line + branch lines), built files rebuilt (build_site.sh). 0 file deletions vs LIVE except dev/test/kit-wear-row.js (allowed, as RV-E2-11).
- evid-door.js: Fold 755x1000 ALL PASS, iPad 1180x820 ALL PASS (33 checks + real tap), 0 page errors.
- accuse-tier.js (with shotDir): all checks PASS both sizes, 1 Pixi page error (pre-existing, above).
- charge-smoke.js ALL PASS · dback.js ALL PASS · evid-trade.test.js 8/9 (FAIL 4).
- kit-std-scan gate: PASS (6 vs baseline 28).
- role-parity.test.js: 1 FAIL = 25 «new gap» rows, all pre-existing families named by the author (label Răn dạy ×9 · hh:reward ×8 · label Trả về Nội vụ phủ ×4 · staffUp · maid cx:gift · maid harm:accuse · hh:judge); 0 rows on frame / plant / giahoa / vo* / minhoan / evidence acts → nothing new from this branch.
- QUICKCHECK (quickcheck.js, new = merge, old = LIVE 28b98051 index.html, interleaved 5+5, ×2 runs, quiet box): open 2357 / 2326 ms 0 errors · **OLD SAVE OK** both runs · run 1 buổi 4159 / 1777 ms (FAIL by gate), run 2 buổi 1950 / 2703 ms (new faster), longTaskMax 4694 / 2359 → the two runs disagree = box noise. Pooled 10 + 10: render 276–303 / 276–297 ms, tab 550–601 / 547–557 ms, buổi median ~2600 / ~2115 (+23 %, under the gate limit base + 1500 ms), tasks>200 median ~53 / ~43 (+24 %, report-only, < +30 %) → perf PASS by MAIN 213 05:28Z rule, but re-measure in the fix round (buổi is the one to watch: new runs 6049 / 5144 ms were the two highest).
- Shots (scratch only, never git; looked at): evid-door-panel 755x1000, evid-door-l2 1180x820, minh-panel 755x1000 — kit rows, no overflow, no cut text. Deleted with this verdict.

## FOR MAIN asks (author list) — passed on / dropped
PASS ON (real):
- Door-tier words «Giao dịch · nhẹ / Uy hiếp · vừa / Tố giác · nặng» sit under «Mức Nhẹ / Mức Vừa» pool rows: a Tố giác on a Nhẹ pool reads «nặng». MAIN decides (door tier vs the case tier it runs); not an owner question unless MAIN cannot settle it from OD L2934 + 07:35Z.
- Tử tội: khi quân tuDeed / tuTgt still give tử tội besides «Nặng that really took a life» — conflicts with OD L2934 (canon overwrite); MAIN rules it to the 3-pool text.
- «Trả chứng cứ lấy lòng» (tieuhuy) not folded into the evidence door (law 2 merge).
- Witness rank plus only where a tier needs witnesses (Tần Nhẹ «x/4», no «nhân chứng 0/1») — MAIN reads OD «on both counts».
- Find-ability: Tố giác 5 taps on Fold, doors «Chứng cứ» / «Vu oan» only on the face-to-face pop-up — Foreman F area (c) OD L2936.
- «Bán» (j78 banphe) no odds word, marks without numbers — law 3 / 7, KR-EVD family.
- Pixi «r.updateLocalTransform is not a function» page error after heavy state mutation (pre-existing).
DROPPED: «her defence card lost Nhận tội / Nhận lỗi — ask her for a safe second tier» — she ruled «Defence = ONE button Minh oan» (OD L2935); law 17 (never re-ask what she ruled).
