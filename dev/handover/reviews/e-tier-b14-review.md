# E-TIER-B14-RV — BIG review of review/e-tier-b14 @ 2487e9fa (part 1) — VERDICT: **FAIL**
Reviewer session_01DgYSWmZMw21UJhXnWG9JaT (opus), opened by FOREMAN E C13 · START_CTX ≈ 5 % (1M; get_session read 0, own estimate).
PRIORITY #1 CHECK ('e-tier-b14|altK.sucMax|twinSuc|cseeds_textrise'): OD 27/11 ~00:46Z law 2 canon overwrite (Nhẹ·Vừa·Nặng) | main LIVE 42b55b80 (no tier / twin code since 5fc4bc79) | review/* e-tier-b14 2487e9fa (part 1, RV READY) | claims E-TIER-B14c session_01DgYSWkd96xfXaNY2VJS4fA (no other reviewer).
KIT CHECK: reuses kit event frame + kit option cards (c6 cards) and the j7 kit plaques; no UI part added or changed (data / rules only) — dev/kit/KIT_CHECKLIST.md: no checklist line touched.

## (0) Merge
review/e-tier-b14-rv-m **47a21187** = 2487e9fa + LIVE 42b55b80. Conflicts: index.html / sw.js only (built). No source overlap (LIVE since 5fc4bc79 touched j19 / j2 / jdoor / KIT.md; branch touched none). Rebuilt with dev/site/build_site.sh; assets.json = LIVE.
NOT for landing: verdict FAIL.

## (1) Gates (re-run by me)
| check | 2487e9fa | merge 47a21187 |
|---|---|---|
| seeds → built data (j7/j68/j71/j72/jw *sd_build.py, git diff) | identical | — |
| validators j7 / j68 a–d / fseeds a,b / wseeds a,b / j72 a,b | 0 errors each (fseeds 31 warnings) | same files |
| tier audit (own script dev/handover/reviews/e-tier-b14-audit.py, classify mono rule via cseeds_rise.audit_ok) | 968 sets: CAP 0 · FLAT 0 · OK 968 · steps 1/2/3 all OK · no cost-only way; MERGE-kind 2 (j68c-visit-029, j68c-sea-030 = same kind at rising size = ladder, OK) · all-bạc pick 4 j72 (pre-existing on LIVE, alt72 covers) | — |
| tier-b14-oldsave vs LIVE 42b55b80 | ALL PASS | ALL PASS |
| mutants wcOm=id / wcOm=first / j7c4 | 91 / 224 / 12 FAIL ✔ | same ✔ |
| bac-twin-scan / MUT=twinoff | ALL PASS (j7 111, j68 301, j71 58, wc 42 twinned; j67 2932 hồi) / FAIL (1304 ways + NPC) ✔ | same |
| j7c-play · j7c-reach (never 6) · j68c · j71c · wc · j72c play | ALL PASS | ALL PASS |
| time-spill-guard | PASS | PASS |
| G1 guard · text · khắc · bind · text-rule · c6-cancel | — | PASS (c6-cancel 0) |
| G2 rules-one-source (old save from LIVE) | — | PASS (old ok, rules 0, core 0, 0 page errors) |
| G3 kit-conform Fold | — | floats none, MISSING 342 (B14c measured LIVE 341 same-run; not re-measured on LIVE by me) |
| G4 30/31/40/50/60/70/70/80/85/92 | — | PASS |
| G4 90 button-crawl | — | hit the 600 s hook cap (empty output) → NOT DONE; rerun alone with a longer limit |
| G4 93–96 (q-softlock, next-dead, kit-std-scan, noise) · quickcheck.js old save + perf · q-softlock A/B vs LIVE | — | NOT DONE by me at verdict time (verdict already FAIL on (2)/(3)); the fix round's reviewer runs them |

## (2) Law scan (read: 70 Q1 sets in textrise.tsv vs the writer's LIVE seeds + 43 random sets: j7 9 · j68 12 · j71 8 · wc 8 · j72 6)
- Law 2 numbers: every set has ≤3 ways, steps 1/2/3, cost and result rise on the audit scale; om maps the merged way. OK.
- Law 3: no cost-only way (gain ≥1 and loss ≥1 everywhere). OK. Law 4: all numbers = steps × BAL.<fam>.fx, G1 PASS. Law 6: object traces / om kept, NPCs cast from the live roster. Law 7: only new words = twin label «…, không dùng bạc». Law 1: jworldc NPCs on the same stances + twinNpc (scan PASS).
- **Text = effect (laws 4/7, brief item 2) — FAILS on 18 of 210 ways.** B14c's claim «every way keeps the WRITER's own gain/loss kinds» is not true: in these ways the writer's whole loss kind is replaced by Sức (not «part»). Clear text breaks (the text names a social cost that is now gone):
  j68c-day-042 «Nói thật là hơi nồng» (writer Đức / thiện cảm → now Đức 2 / Sức 2 — telling her the truth no longer costs her liking: the brief's own example) · j68c-serv-013 «Quở nhẹ và bắt giặt lại áo» · j68c-serv-024 «Phạt nhẹ vì dám nhái chủ» · j68c-serv-009 «Nhắc đừng nhìn ra cổng mà lỡ việc» · j68c-visit-040 «Nhắc con còn phải chăm hơn» · j68c-serv-005 «Trả lại, bảo nàng giữ làm kỷ niệm» · j68c-court-040 «Chọn người kế nghiệp xứng đáng cho ông» · j72c-court-027 «Câu quen mà ấm» / j72c-court-042 «Đề nghị hai người cùng gảy lại khúc ấy» (rel → Sức).
  Weaker (cost kind not tied to text, Sức acceptable): j68c-kid-041, serv-030, serv-040 «Khen trước mặt cả cung», j72c-court-029/033/035/036/040/061 (Tai mắt → Sức). Full list: rerun dev/handover/reviews/e-tier-b14-*.py or see the table below.
- Observation (RULING, not counted in FAIL): 61 sets put the «back off / rest» way on NẶNG with a Sức-only gain (e.g. wc-ngoai-003 «Chúc nàng ngủ ngon rồi về», wc-away-002 «Nói bận việc, tránh đi» +Sức 3 / −thiện cảm 3, j7-010 «Để mèo nghỉ ở chỗ cũ…» +Sức 3 / −oán 3, j72c-court-022 «Nghe thôi, không khuyên gì»). Numbers rise, but a passive exit as the heaviest tier reads inverted to law 2's «pay more, get more». Foreman E: keep (converter orders by cost kind) or rule.

## (3) TWIN Sức CAP (Foreman E C13 rule: law 2 wins over the old cap) — **FAIL**
twinSuc = max(BAL.alt67Suc 6, min(BAL.altK.sucMax 20, round(bạc×16/BAL.bacTuan[rank]×BAL.altK.suc))). Seeds: bạc step = 20 / 40 / 60 (size s / m / l), so a tier-3 way can cost Bạc 180, its twin Sức 20.
- Sets with ≥2 bạc ways whose twins do NOT rise by tier **because of the cap** (they would rise uncapped): rank 0 **55** · rank 1 **45** · rank 2 **45** · ranks 3–7 0. Rank 0 by family: j7 27 · j68c 24 (day 4, myst 6, sea 4, court 3, visit 3, rumor 2, kid 1, serv 1) · j71c 3 (fc-doanngo-c04, fc-lapbat-c01, fc-thanhminh-c02) · wc 1 (wc-tho). Ids per rank: dev/handover/reviews/e-tier-b14-twincap.tsv. E.g. j7-001 [m] bạc 40 / 80 → Sức 20 / 20; j7-003 [s] 20 / 60 → 20 / 20.
- (+32 sets at every rank where two tiers hold the same Bạc and differ only in other costs — writer data, twins equal there by construction; not cap-caused.)
- Single bạc way, cap biting (twin cheaper than the Bạc it replaces is worth): ways per rank 0..7 = 555 · 479 · 479 · 215 · 215 · 215 · 118 · 118 (counted per way per rank).
- Seen on screen (Fold + iPad, rank 0): j68c-day-001 NẶNG «Coi như tặng hẳn» Bạc 80 → twin Sức 20; fc-newyear-c02 VỪA Bạc 40 → twin Sức 20 while NHẸ costs Sức 5.
- j67 altOf67 shares altCost → same cap (not enumerated per hồi by me).

## (4) Law 12 shots (merge 47a21187; Fold 755×1000@2 + iPad 1180×820@2; looked 3×; scratch only, not uploaded)
j7-030 (4 plaques: 3 ways + «…, giữ lời khai, không dùng bạc»), j68c-day-001 (3 ways + twin «Coi như tặng hẳn, không dùng bạc · Tốn Sức 20»), fc-newyear-c02 (Sức 5 · Bạc 40 · Danh 6 + twin Sức 20). No horizontal overflow (scrollWidth = clientWidth both devices), no cut text, kit cards / plaques unchanged. Note (not branch-born): the j7 plaque shows no Tốn line, so a player cannot see the twin pays Sức before tapping.

## FIX LIST (numbered, for the worker)
1. **Twin Sức by tier (law 2 «a bạc road always has another road of matching tier»):** a per-tier cap in BAL (e.g. BAL.altK.sucMax = [NHẸ, VỪA, NẶNG], read by the way's tier in twinSuc / twinNpc / altOf67) so that within a set the twins rise strictly NHẸ < VỪA < NẶNG at EVERY rank 0–7 and a twin is never cheaper than the next-lower tier's twin. Applies to j7c / j68c / j71c / jworldc and j67 altOf67 (same altCost). Gate: extend bac-twin-scan with «twins rise by tier at ranks 0..7» + a mutant (flat cap 20) that must FAIL; the 55 / 45 / 45 sets above must pass.
2. **Text = effect on the 70 re-solved sets:** where the writer's loss kind is the text's own consequence (scold / punish / refuse / honest critique / liking), keep that kind (Sức may only ADD to it, as the stated rule says). At least the 9 «clear» ways listed in (2); then re-run the audit (FLAT 0) and validators. Fix the report line «every way keeps the writer's own gain / loss kinds» or make it true.
3. Then the gates not finished here, on the new tip merged with LIVE: button-crawl alone (limit ≥ 600 s), hooks 93–96, kit-std-scan Fold + iPad = baseline 6, quickcheck.js old save from LIVE + perf, q-softlock A/B vs LIVE ≥2 runs each, G3 MISSING vs LIVE same run.
4. (Ruling for Foreman E, not blocking) the 61 «passive exit = NẶNG» sets — see (2).

## Handover (reviewer)
Verdict written at ≈ 28 % context. No successor needed for this verdict; the fix round gets its own delta review. Scratch (this container only): /home/user/wt/{b14,b14m,live} worktrees, /home/user/wt/rv scripts (audit.py, twin.py, cmp.py, keep.py, shots.js), /home/user/wt/out gate logs. Scripts copied to dev/handover/reviews/e-tier-b14-{audit,twin}.py.
