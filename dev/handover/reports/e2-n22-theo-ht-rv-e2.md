# e2-n22-theo-ht — REVIEW RV-E2-70 (opus, BIG) for FOREMAN E2 · session_01DgYSWoYshzUW5yvGRzDJ3X · depth 5 · START_CTX ~3 %
Branch under review: review/e2-n22-theo-ht 78ad3fc0 (author E2-N22-CLOSURES, report reports/e2-n22-theo-ht.md) merged on LIVE origin/main 918e1419 → **review/e2-n22-theo-ht-rv-e2 eaf63cb1**.

PRIORITY #1 CHECK: OD N22 (5) «theo Hoàng thượng» rows 01/12 21:05Z/21:15Z/21:20Z (brief e2-n22.md verbatim) + MAIN 220 21:05Z «law 1 two-way: he can leave her too» (FOREMAN_E_STATUS L1380) + reports/trungsinh.md §3 C (trigger: Hoàng hậu/Quý phi, Sủng high band ≥3 y, son Thái tử of age, Emperor old/ill; law 1 «the Emperor can leave her too») | main: jreignend.js end k «abd» (rePh «nhường ngôi, lui về làm Thái thượng hoàng»), jnotefix.js reEndAsk/PEND.reAsk, jgenpc.js NPC «left» pattern, j8 dieMk «left» | review/*: review/e2-n22-theo-ht 78ad3fc0 (this), review/e2-n22-closures 91ba2a4a (RV-E2-68, carried inside this branch), review/e2-n22-endcard-2 (fixer, END_ART direction) | claims: E2-N22-CLOSURES DONE/ARCHIVED; this seat RV-E2-70.
KIT CHECK: reuses the dialog option cards (kit plaque Tốn/Được/Mất), «Tin trong cung» news (Q kind news), the one end screen (over()); no new UI part. kit-std-scan: REPORT_ONLY kit-std-scan X01–X23 0 · KIT-STD-SCAN PASS (Fold + iPad, 0 page errors).

## VERDICT: **FAIL review/e2-n22-theo-ht-rv-e2 eaf63cb1** — law 1 MUST CHECK missing (item 1) + items 2–3. Rest is sound (44/44 roads, BAL, kit, wording, tests). (LIVE moved to ba9c62c8 during the review; the re-RV must re-merge on the then-current LIVE.)

## 1 · Merge
- Merged 78ad3fc0 on LIVE 918e1419. Conflicts: dev/build/assemble.py (took the LIVE module list + `jght.js` after `jnotefix.js`, as the branch had it), index.html + sw.js (generated → rebuilt with dev/site/build_site.sh). Merge commit eaf63cb1 (built).
- NOTE: this branch CONTAINS the whole closures unit (113a24c0…91ba2a4a, not on main). It can only land together with / after review/e2-n22-closures PASS (RV-E2-68).

## 2 · Law 1 MUST CHECK (MAIN 21:05Z «he can leave her too», incl. alone) — probe on the merged build, Fold 755x1000, real taps
| Case | What happens | Law 1 / 3 |
|---|---|---|
| A · she is the new Emperor's mother and fits (Sủng 70) | card «Hoàng thượng nhường ngôi»: «Theo lục cung chờ chiếu» (Được: con ta lên ngôi, ta thành Hoàng thái hậu) · «Cùng người du ngoạn thiên hạ» (Được/Mất clear). Stay → j99succ «Để … lên ngôi, làm Hoàng thái hậu» → Thái hậu chapters. Go → alive close «Cùng Thái thượng hoàng du ngoạn: <road title>» | she can refuse him ✓ |
| B · an NPC is the mother and fits | «Tin trong cung»: «Thái thượng hoàng không ở lại kinh thành. Ngài nắm tay <NPC>, mẹ của tân đế, rời cung đi du ngoạn thiên hạ…»; NPC alive=false, dieK «left», htLeft (same pattern as jgenpc leave); her own card has no du ngoạn | result line ✓ (but she was never a candidate) |
| C · she is the mother and fits, another consort (rank 6, Sủng 95) holds far more favour | he still always offers to HER; the rival is never considered | ✗ he cannot choose another consort over her |
| D · she is the mother, Sủng 20 (does not fit) | no card; the old abdication flow (he stays as Thái thượng hoàng) | ✗ he never leaves alone; no line |
Code: jght.js htNpc `if(htOk(S)&&(S.sung||0)>=(v.sung||0))return;` is dead code — htOk(S) needs htMom()===S, but v=htMom()!==S here, so the «who holds more Sủng» contest the comment describes never runs. Companion = only the new Emperor's mother, so whenever SHE is the mother and fits, she is always taken.
→ **Law 1 is one-way**: she can refuse him; he can never refuse her, never leave alone, never take another consort when she is a candidate. MUST-CHECK item missing → FAIL item 1.

## 3 · Other laws
| Law | Result |
|---|---|
| 2 flat set | card = ONE flat set of 2 (stay · du ngoạn) (+ biệt cung only when bietOk and not her son) ✓; no nested tier ✓ |
| 3 Tốn/Được/Mất + named result | before: Tốn không · Được «rời cung cùng Thái thượng hoàng… (<title>)» · Mất «bỏ ngôi Hoàng thái hậu và mọi việc triều chính, kết thúc kiếp này» ✓; after: end screen «Theo Hoàng thượng · <title>», fate «Cùng Thái thượng hoàng du ngoạn: <title>» ✓. Case B news line ✓. Cases C/D: no line (item 1) |
| 4 BAL | BAL.ge.ht {on, rank 5, sung 60, yrs 3} + BAL.re.abd.age; no typed number in text ✓ |
| 6 real people | NPC who leaves: alive=false + dieMk «left» + htLeft (same as jgenpc «left») ✓ traceable. ✗ the news names the NPC's journey with the PLAYER's road title (htTitle → htRoad of S) — item 2. Author report §1 row 4 says the NPC's title goes on the Bảng Thiên mệnh board (geBoardAdd) — NOT in the code (item 2) |
| 7 wording | no %, no odds (a sure road once offered) ✓; cổ trang ✓ |
| 9 kit | only kit option cards / news / over() ✓ |
| 11 whole family — 44 roads rebuilt by me | `python3 dev/test/ge_guard/check.py` → branches 44 · theo-HT 44 · ERRORS 0; `gen_js.py` regenerates jgecat.js byte-identical (GE_HT generated, not hand-made); own scan of jgecat.js: GE_HT 44 = GE_CAT 44 roads, missing none, extra none, 44 unique titles, ≤ 4 words, sentence ≥ 85 chars ✓ |
| htRoad fallback | origins without a road prefix (cam, hoa, ky, thi, vu) and no S.ge.b → `Object.keys(GE_HT)[0]` (an unrelated road's title) — nit 3 |

## 4 · Tests (merged build)
- dev/test/n22-closures.js: **ALL OK** (Fold + iPad real taps, both units; HT part 2×6 checks) — shots looked at: Fold card (two kit plaques on img/act-duong-xa.webp, Mất red, readable), iPad end screen «Theo Hoàng thượng · Buông cờ theo vua» (two-column epilogue, Một kiếp nhìn lại).
- ge_guard check.py ERRORS 0 (above).
- QUICKCHECK per gate A/B (HEAD vs LIVE 918e1419): HEAD eaf63cb1: open 2333 ms · old save ok · perf new/live render 250/233, tab 357/349, buổi 1548/1499, tasks>200 ms 18/20 (PASS) · gates: G4 90-button-crawl FAIL (known watchdog flake). LIVE (7b45d484 then-main, same script): open 1938 · old save ok · perf render 237/219, tab 303/325, buổi 1317/1206, tasks 17/16 · gates: G4 92b-look-family FAIL (known flake). Same pattern both sides; no gate the branch breaks.
- Old save: LIVE-build save loads and plays a buổi on the merged build (quickcheck «old save ok»); HT state lives only in S.reAsk / S.re.end.ht, nothing new at load.

## 5 · Overlap (listed, not fixed)
- review/e2-n22-closures (RV-E2-68): this branch carries the whole unit (jnotefix reEndAsk / bietOpt / PEND.reAsk), and edits PEND.reAsk again (stay text «con ngươi lên ngôi…», biệt cung only when bietOk). Land order: closures first.
- review/e2-n22-endcard-2 (fixer, END_ART direction): the HT end screen today shows the j32 regex pick (palace-gate picture), not a «theo Hoàng thượng» direction picture; ENDCARD must add the direction key for fate «Cùng Thái thượng hoàng du ngoạn: …» / title «Theo Hoàng thượng · …» (author report §1 row 6). The reign-end CARD uses img/act-duong-xa.webp (jnotefix) ✓.

## 6 · FAIL list (numbered, for the worker)
1. LAW 1 (MAIN 21:05Z «he can leave her too», incl. alone): make his side real with ONE rule for every consort (her and NPCs): at an abdication end he picks his companion among the consorts who fit BAL.ge.ht (rank / Sủng / years; decide in BAL whether the new Emperor's mother is required or only weighted), e.g. the one with the highest Sủng; when nobody fits (or by a BAL rule) he leaves ALONE. When she fits but he takes another consort or leaves alone, she sees a named result line (news + log: who he took / that he left alone) and her card has no «du ngoạn»; when SHE is taken, the NPC candidates left behind get the mirror (no change needed beyond the rule being one). Remove the dead `htOk(S)&&…` line. If her option becomes uncertain, show the odds word (law 7, BAL.odds.cut). Tests on Fold + iPad: cases A–D of §2 (C: rival with more Sủng → he leaves with the rival, her line; D: he leaves alone, her line).
2. LAW 6 / report: the NPC news uses the player's road title (htTitle) for the NPC's journey — use a neutral or the NPC's own title; and either add the Bảng Thiên mệnh row the report claims (geBoardAdd) or strike that claim from the report.
3. (nit) htRoad fallback `Object.keys(GE_HT)[0]` gives an unrelated road's title to an origin without a road — fall back to the neutral «Cùng người du ngoạn» (the htTitle default) instead.
