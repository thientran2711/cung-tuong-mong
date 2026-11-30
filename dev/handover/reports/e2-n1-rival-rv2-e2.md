# RV-E2-19 — re-review of review/e2-n1-rival 22f6a938 (E2-N1-RIVAL-3 r3, area (a) HH + rival flat sets; RE-REVIEW of RV-E2-13 FAIL)

PRIORITY #1 CHECK: brief line present ('e2-n1-rival|flat plaque|kitPick': OD SIMPLIFY 30/11 ~06:25Z + law 2 07:00Z | claims E2-N1-RIVAL / -3, RV-E2-13 FAIL | main 0 | review/* e2-n1-rival, e2-n1-rival-rv-e2 0caca6d9, kit-tier-rows-r2 78f44451). Reviewer grep: origin/main 016a8c7c already holds TALK-MERGE (jtalkset.js in the assemble list); kit-tier-rows (r2 78f44451 / rvb2 f8309df7) NOT on main yet — this branch carries it (stacked). review/kit-tier-rows-r3 e6b7942b holds the kit part for both E2-N1-RIVAL-3 KIT REQUESTs (KK56 r2 kitPickOrder «one set together, locked dimmed in place» + plaque «Ra một trong» ways row) but is FAIL 1..4 at B-RV-3 (unrelated items), r5 pending with keeper B-KIT-ROWS-5.
KIT CHECK: reuses kitPick plaques (kpk-b, jkpick), plaque face §98.20b (kitFaceOf / faceHTML, .kb rows), tier range reader §28.6r kitLineRange, talk-merge «<việc> · <tier>» title. No private part in the r3 diff (diff read: jone.js only builds `kline` from kitLineRange; no CSS / frame). kit-std-scan not re-run (RV-E2-13: = LIVE; r3 adds no UI part).
Reviewer: session_01DgYSWn1xq1WhPAJp3gYGdy (opus, BIG). START_CTX ≈ 3 %. Not the author.
Reading: START_CORE ★18 laws, START_WORKER, START_REVIEWER, REVIEWER.txt, E2-RV-COMMON, RV-E2-13 report, author report e2-n1-rival.md (r1–r3), END of FOREMAN_B_STATUS (KIT REQUESTs + kit r3/r4 KIT READY line + B-RV-3 FAIL), MAIN_STATUS MAIN 213 perf rule.

## Verdict: **FAIL** (1 author item + 1 kit dependency)
Rv branch: **review/e2-n1-rival-rv2-e2 d84d1cf7** = 22f6a938 + merge LIVE 016a8c7c (conflicts: assemble.py → LIVE list (already has jtalkset + jnhv), CHANGE.txt both lines, index.html/sw.js rebuilt). origin/main ancestor ✓. Take d84d1cf7 as the base of r4.

### FAIL items
1. **Law 3 (+ law 11 family) — a flat plaque whose tier runs ONE way shows «Được: không / Không được gì thêm» and puts the TARGET's loss under «Mất».** RV-E2-13 item 1 is fixed for multi-way tiers (kitLineRange over labelled lines reads right), but when the pool holds one way (or the tier is locked) the face is that way's raw act line `<way>: <x>` with NO thành/hỏng labels, so the kit sorts by colour: every red piece → Mất. Rendered (iPad 1180×820, plaque face rows): «Làm nhục · vừa» [cao/hh rival, pool Phạt quỳ] = «Rất vững · Tốn 2 khắc · Đức 1 · **Được Không được gì thêm · Mất nàng ta quỳ phạt: Sức −−, đi lại chậm một tuần** · thiện cảm −−−, nàng oán ta ++»; «Hãm hại · nhẹ» [hh, pool Ngáng chân] = «Có cơ · Tốn 2 khắc · Đức 4 · **Được Không được gì thêm · Mất nàng ta vấp ngã: Danh nàng ta −−** …». She reads a harm plot as cost-only (law 3 «no option is cost-only with no gain»; RV-E2-13 fix asked «Tốn / Được / Mất / hỏng of the variant it will run»). Count (full sweep dau/cao/hh/con × places × rival/hh/chest × tabs, iPad): **40 open + 101 locked flat plaques** with an empty Được. Probe source: talkOpts x for the one-way case = «Ngáng chân: nàng bẽ mặt: Danh nàng -3, thiện cảm -6, oán ta +3 · bị thấy: …» (unlabelled), vs multi-way kline «thành: … · hỏng: … · kèm: …».
   FIX (author, data side, no kit part): every flat tier face — one way AND locked — goes through the same labelled reader as the multi-way face (kitLineRange / the act's AOUT-labelled line: the target's loss = Thành/Được, her own risk = hỏng/kèm/Mất); scan the whole family (every member act of P6 P7 P8 P9 P10 P13 whose line has no «thành:» label: Phạt quỳ, Ngáng chân, Tát, Hạ độc …) and add a G0 check to dev/test/e2-n1-rival-face.js (open + locked plaque: Được not empty / «Không được gì thêm» for a harm / punish tier). F4 today only checks the rows exist.
2. **Law 2 — one set still split on screen = PENDING KIT PART only (not an author fault).** With this branch (kit r2 jkpick) the locked tier moves to the end of the tab: Fold 755×1000 O1 131–139, iPad O1 115–130 (e.g. «Làm nhục · nhẹ | · vừa | Mượn son phấn · nhẹ | Nhờ giúp đỡ · vừa | Làm nhục · nặng»; chest «Hạ uy thế · nhẹ | · vừa | Dò la | · nặng»; iPad shot hh «Trừng phạt · nhẹ | · vừa | Ban thưởng | · nặng»). **Evidence the kit part cures it:** local probe = rv branch + merge review/kit-tier-rows-r3 e6b7942b (jdf.js conflict: kit side, adds A.ways), `ORDER=1 node dev/test/e2-n1-rival-face.js … 1180x820` → **O1 0, F1–F5 0, ALL PASS**, 503 plaques, 0 page errors. So item 2 needs no author code: this branch must land TOGETHER WITH or AFTER the kit fix (kit-tier-rows r5 with KK56 r2), then re-run with ORDER=1. Plaque ways row (P1): still 148–180 with r3 merged — the test's P1 regex is lowercase «ra một trong» while the kit r3 row may read «Ra một trong»; author: make P1 case-insensitive when re-checking.
   → Not LAND READY alone even after item 1: law 2 is broken on screen until the kit part lands.

## What passes (re-review of RV-E2-13 items)
| check | result |
|---|---|
| RV-E2-13 item 1 (whole door table on every plaque) | FIXED: F1 0 (no other tier's label / way) Fold + iPad; lifted «Làm nhục · nhẹ» Fold = «Rất vững · Tốn 1 đến 2 khắc · Được … dấu tay trên má … · Mất thiện cảm −−− …» (own tier only). New item 1 above = the one-way / locked sub-family |
| RV-E2-13 item 2 (set split) | KIT REQUEST filed (FOREMAN_B_STATUS ~10:51Z + E2 14:07Z relay); kit part exists in r3 and cures it (probe O1 0) — dependency, see item 2 |
| RV-E2-13 item 3 (P5 Dò la LIVE pick) | kept: `pick` new rule + logSeq seed only for ONE.FLAT; door-onetap PASS |
| law 1 two-way | NPC path unchanged since r2 (haOpts0 top-2 by u, seeded); RV-E2-13 role-parity 0 new; author r3 role-parity 25 = base. Not re-run (≈45 min, no NPC code change in r3) |
| law 4 BAL | diff read: no typed number, no % (grep) |
| law 7 | odds words from kit (kitLineRange floor word / «khả năng từ X đến Y»); no % |
| law 9 kit | r3 adds no part; face via kitLineRange + §98.20b |
| law 12 devices | Fold 755×1000 + iPad 1180×820 shots looked at (scratch, not kept): plaques readable, lifted face inside the stage, no horizontal overflow, 0 page errors |

## Tests (rv branch d84d1cf7 unless named; 0 page errors in every run)
- dev/test/e2-n1-rival-face.js: Fold run 1 F5 1 (one open plaque no odds word; not reproduced), Fold run 2 **ALL PASS** (485 plaques); iPad F2 1–2 = harness name match after the LIVE merge («Xin bế con nàng về nuôi» vs face «bế con nàng ta về nuôi» — LIVE now writes «nàng ta»; the face does name the way) → nit: match «nàng»/«nàng ta». O1 / P1 report-only as above.
- kit probe (rv + kit-tier-rows-r3): ORDER=1 iPad **ALL PASS, O1 0**.
- dev/test/e2-n1-rival.js: **ALL PASS** — 268 flat · 169 real taps · 169 named · 30 faces changed · NPC grouped 185.
- dev/test/door-onetap.js: **PASS** — 13 602 doors, 211 164 picks, 16 real taps (P5–P11, P13, P13r …); members 96 / picked 95, never-picked 2 dominated.
- quickcheck A/B vs LIVE 016a8c7c (dev/tools/quickcheck.js, interleaved, iPad CPU ×4), two ×5 rounds: render 306/268 · 270/300 ms, tab 735/669 · 637/570, buổi 2690/2421 · 2187/2261, tasks>200 median 77/59 · 57/55 (pooled 10 runs ≈ 59 / 58; LIVE alone 31–78) → no regression per MAIN 213; script FAIL only on the absolute day-life ceiling 72 (report-only). **Old save (LIVE → new) ok** both rounds; open ok.
- Shots: Fold + iPad hh / cao rival pop-up tabs + lifted plaque (scratch, deleted with the verdict).

## Nits
- e2-n1-rival-face.js: P1 regex case; F2 «nàng»/«nàng ta» match; F4 should check row CONTENT (item 1).
- Locked flat plaques read «Tốn 1 khắc · 2 khắc» (in-person + act khắc) — talk-merge / kit family, as RV-E2-13.
