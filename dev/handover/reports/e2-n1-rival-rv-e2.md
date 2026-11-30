# RV-E2-13 — review of review/e2-n1-rival 7048800f (E2-N1-RIVAL, area (a) rival / Hoàng hậu / chest flat sets)

PRIORITY #1 CHECK: brief E2-N1-RIVAL has its line (OD 5 | ledger 1 | claims 8 | main 15 | review/* 0); reviewer grep: review/d-evid-door a5c107c0 (Vu oan P16 + hides a:frame/plant/giahoa from P8, adds a:dbtrom to P10 nặng — no jone.js change, no textual conflict), review/talk-merge a6372bc8 (base of this branch), CLAIMS RV-E2-13 = this seat.
KIT CHECK: reuses kitPick plaques (kpk-b, jkpick), the talk-merge «<việc> · <tier>» title (TS.title), the ONE face line (optLine + tonx), WORD-CLEAR-2 door face (jone tail). `REPORT_ONLY=1 node dev/test/kit-std-scan.js`: branch FAIL 16 (2 rules) = LIVE fc86f259 FAIL 16 (2 rules) — 0 new (its «pick» scene is skipped by the harness on both builds, so it does not cover the plaques below).
Reviewer: session_01DgYSWoLHB8rTLDv49oL4Te (opus, BIG). START_CTX ≈ 3 %.
Reading: START_CORE ★18 laws, START_WORKER, START_REVIEWER, REVIEWER.txt, E2-RV-COMMON, brief E2-N1-RIVAL, author report e2-n1-rival.md r2, OD L2838 + L2897.
NOTE: the handover files deleted by dbfe9889 (LC50 stale tree) were read at 950fa51b5; already restored by 076004f8 / b17154b8 (checked: law 2 full text incl. «ONE BUTTON, MANY REAL RESULTS» + «NO MULTI-STEP CHAINS» used for this review).

## Verdict: **FAIL** (2 items for the author) — lands after talk-merge
Rv branch: review/e2-n1-rival-rv-e2 0caca6d9 = 7048800f + merge LIVE fc86f259 (built-only conflicts, rebuilt) + reviewer fix (item 3). Take 0caca6d9 as the base of r3.

### FAIL items
1. **Law 3 — the flat plaque's face on screen is the WHOLE door's table, not the variant the tap runs.** The WORD-CLEAR-2 door face (jone.js tail, `face(d)`: any button with `d.door` whose `ONE.mode` is `tier`) re-paints every flat button with the door's per-tier list. Rendered (Fold, hh scenario, Hại người tab, real plaque text): «Hãm hại · nhẹ» = «Tốn Nhẹ Hãm hại: 2 khắc, Đức 4 · Nặng Hạ độc: 2 khắc, Đức 10, Bạc 22» and «Hãm hại · nặng» = the SAME text; «Làm nhục · nhẹ» lists «Vừa Phạt quỳ … Nặng Hạ nhục …»; the nhẹ variant is named by the door name («Nhẹ Hãm hại», «Vừa Hạ uy thế») instead of the variant (Quạt mực / Hắt nước / Cài đồ vào rương …). So she reads the nặng cost on the nhẹ button and never sees which way will run. The talkOpts field `a.x` IS right (e2-n1-rival.js test B checks it), but the screen does not show it. Reviewer probe: skipping that face for `d.ftier` leaves the plaque with odds + Tốn only («Rất vững · Tốn 1 khắc · 2 khắc · Ngáng chân: Đức 4») — no Được / Mất / hỏng, so that alone is not enough (not kept).
   FIX: each flat plaque face = ITS tier only: odds word + Tốn / Được / Mất / hỏng of the variant it will run (named), + «ra một trong: …» the tier's other variants (L2897: «the face before the tap shows the tier's Tốn/Được/Mất range»), from kit rows (WORD-CLEAR-2 face filtered to `d.ftier` and built from the tier's members, or the B-KIT-ROWS face when KIT READY — KIT REQUEST if a part is missing). Add a RENDERED check to e2-n1-rival.js (plaque text per flat button: no other tier's word, names the ran variant, has Được and Mất/hỏng).
2. **Law 2 — a flat set is split on screen.** kitPick (jkpick.js:37, KK56 «enabled plaques first, dimmed after») moves a locked tier to the end of the tab, after other matters: Fold «Giao thiệp»: Làm nhục · nhẹ, Làm nhục · vừa, Mượn son phấn · nhẹ, Nhờ giúp đỡ · vừa, **Làm nhục · nặng**; «Trừng phạt»: · nhẹ, · vừa, Ban thưởng, **· nặng**; «Mưu kế»: Hạ uy thế · nhẹ, · vừa, Dò la, Tố cáo, **Hạ uy thế · nặng**. One matter no longer reads as one set (law 2). The array order from talkOpts is right (test A checks it); the kit re-sorts. This branch makes it common (most nặng plots are locked early). Same family hits talk-merge's own sets whenever a middle/high tier is locked (law 11).
   FIX: KIT REQUEST to Foreman B (kit keeper, law 9): kitPick keeps the plaques of one set (same `door`+`ftier` set / TS set) together in nhẹ→vừa→nặng order, the locked one dimmed in place (enabled-first applies between sets, not inside one). Author re-checks after KIT READY; add a rendered-order check.

### Reviewer fix on the rv branch (author: keep it)
3. **«Dò la» P5 (the «Chứng cứ» side, D-EVID-DOOR) was touched** — report §4 says «Dò la (P5) stays as on LIVE/talk-merge», but `pick()` changed EVERY `harm` door (P5 included) from equal chance to «best word or the one below» and `seedOf` added S.logSeq for P5 too. Probe (60 seeds, cao): talk-merge/LIVE rule = Thử lòng / Dò la / Nghe lén each picked; branch = only Dò la (Thử lòng lv3 vs Dò la lv6 never picked). Fixed in 0caca6d9: the new pick + logSeq seed apply only to `ONE.FLAT` doors; P5 keeps `ok[h%ok.length]` and its old seed (probe after: 20/20/20). door-onetap.js harm check scoped the same way. No other evidence door / pool touched (P11, P12 keep; plain «Lục rương tìm chứng cứ» / «Cài đồ vào rương nàng» stay plain; Vu oan stays a P8 vừa variant, which D-EVID-DOOR hides from P8 when it lands — no conflict).

## Law check (what passes)
| law | result |
|---|---|
| 2 flat set ≤3, no tier inside tier | talkOpts: each matter ≤3, distinct tiers, nhẹ→vừa→nặng (e2-n1-rival.js A, 255 flat buttons); tier cards gone for P6–P10, P13 in rival / hh / chest; taps inside pop-up 2 → 1 ✓. ON SCREEN: item 2 ✗. Keep cards Tố cáo / Mặc cả / Dò la tier card = D's side, untouched ✓ |
| 2 one button many real results / no multi-step chain | tap runs one variant at once (goOne with the tier), «faces changed after a tap» 54, no chain ✓ |
| L2897 variants kept + auto-pick best for her | every merged member is a variant (P14 Tát / Phạt quỳ → Làm nhục nhẹ / vừa; «Lấy trộm son phấn» → Lấy của · nhẹ, chest); door-onetap: members seen 98, picked 97, never-picked 2 = dominated non-area (talk «Khen tài nghệ nàng», hs-thaiy «Tĩnh dưỡng») ✓ |
| 1 NPC parity | haOpts0 grouped harm = NPC's top-2 by u, seeded (179 grouped); DOOR.ofId(a:tat/phatquy) → P6 for NPCs too; role-parity 0 new gap ✓ |
| 3 Tốn/Được/Mất + named result | after: log «<set> · <tier>: <variant>» 155/155 real taps ✓. before (face): item 1 ✗ |
| 4 BAL only | no number typed (diff read) ✓ |
| 6b real chosen person | every flat plot runs on the pop-up's own person (rival / HH / chest owner); no random target ✓ |
| L2838 reach / ≤2 taps | GẦN = Hậu cung › Tìm gặp / Ghé cung › nàng › nút (unchanged, ruled by L2838; ring XA/QUA NGƯỜI = HC-RING) ✓ no code expected here |
| no feature cut | removed buttons: «Ra uy» (P14) → Làm nhục nhẹ Tát / vừa Phạt quỳ; tier cards P6–P10/P13 → flat tier buttons; chest «Lấy trộm son phấn» → Lấy của · nhẹ — all variants reachable ✓ |
| 9 kit | no private part (diff read); kit-std-scan = LIVE ✓; item 2 needs a kit change |

## Tests (rv branch, LIVE fc86f259 merged; 0 page errors in every run)
- dev/test/e2-n1-rival.js: **ALL PASS** — 255 flat · 155 real taps · 155 named · 54 faces changed · NPC grouped 179 (checks talkOpts, not the rendered plaque).
- dev/test/door-onetap.js (with item-3 scope): **PASS** — 15 573 doors, 234 516 picks, 18 real taps incl. P5–P10, P13, P13r.
- dev/test/act-merge-j2.js: base 3668fee2 (talk-merge + LIVE) FAIL 99 → branch FAIL 100; new lines only harness name-match for flat buttons («Làm nhục · nhẹ» fired «t:Khoe quà ngự ban» = right variant, other name; «Định tội theo chứng cứ · nặng» fired «» = locked, no evidence). Nit: update T3 for flat buttons.
- dev/test/role-parity.test.js (run alone): 25 gap cells = author's base 3668fee2 count 25, same families (maid cx:gift / harm:accuse, up staffUp, «Răn dạy» ×9 / «Trả về Nội vụ phủ» ×4 labels, hh:reward ×8, hh:judge N-ONLY) — **0 new**; riseCore ok.
- dev/measure/uismoke.js (old save from LIVE fc86f259 root index → this build): Fold 755×1000@2 + iPad 1180×820@2 loaded, same name, overflowX false, 0 page errors ✓.
- quickcheck (dev/tools/quickcheck.js, interleaved new/LIVE, 3 runs each, MAIN 213 rule): render 283/331, tab 667/643, buổi 2584/2374 ms, tasks>200 median 64/67 (LIVE runs 57–84; one new run 87 > ceiling 72 = report-only per MAIN 213, new median not >30 % over LIVE) → no regression. Old save ok. Redo ×5 on r3.
- Shots (scratch only, looked at): Fold + iPad hh rival (Giao thiệp / Hại người / Trừng phạt / Mưu kế tabs, lifted «Hãm hại · nhẹ»), cao rival, cao chest; LIVE same views for compare.

## Nits (not blocking)
- «Làm nhục» (a shaming plot) sits in the «Giao thiệp» tab (P6 cat giao-thiep, as LIVE «Khiêu khích»). 
- Flat plaques show «Tốn 1 khắc · 2 khắc» (in-person khắc + act khắc), same as talk-merge «Cùng chơi» «0 khắc · 1 khắc» — family of talk-merge / kit, not new here.
- NPC «top-2 by u» is looser than hers («best word or the one below»): the 2nd may be far worse for her; consider the same band rule.
