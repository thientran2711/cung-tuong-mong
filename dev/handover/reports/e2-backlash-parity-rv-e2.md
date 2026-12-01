# RV-E2-59 — review of review/e2-backlash-parity 47c6e046 (E2-BACKLASH-PARITY)

Reviewer RV-E2-59 (opus) session_01DgYSWki1ZVPXKT9LnhdYBe, depth 2, opened by FOREMAN E2 root-c1 session_01DgYSWnTfenCcHiR8z79tmA. START_CTX ~3 % (own estimate; get_session reads 0). Size BIG (rules / numbers).

PRIORITY #1 CHECK: OD L1401 (nghiệm máu nhận thân, two-way; accuser takes the backlash), L1409 (innocent → blood mixes, accuser takes the backlash; two-way) | main jroute.js rtNgWin / rtNgNpcRes / PEND.rtNgNpc (LIVE 269f21d2) | review/* review/e2-backlash-parity 47c6e046 (this unit) on review/e2-blood-parity-rv-e2 89685454 (RV-E2-58 PASS); review/e2-n16-cards-u2-rv3-e2 e699bf6b (#13 «Đổi bát» wraps rtNgNpcRes); le2-bundle-2 / le2-bundle-3 hold only the base copies of the removed keys | claims E2-BACKLASH-PARITY session_01DgYSWooMrKUBEQuJkw8ibv (author, done) — no other reviewer.
KIT CHECK: reuses the existing rtOpt option card (face text only) and the Sổ ghi log line; no kit part added or changed (dev/kit/KIT_CHECKLIST.md: no line touched).

rv branch **review/e2-backlash-parity-rv-e2 d0fe9ee8** = 47c6e046 + merge LIVE 269f21d2 (1ad9edc0; built-only conflicts, rebuilt) + **1 reviewer fix** (70b9e5cf, §3) + merge LIVE 66db13f1 (d0fe9ee8; built-only; LIVE delta = jk4 / jkitpage / jstatfx kit HUD + label, no shared code with this unit; backlash-parity + blood-parity re-run PASS on d0fe9ee8).

## 1. Laws
| law | result |
|---|---|
| 1 two-way | ✓ one `rtNgBack(acc, mom, oiled)` for every road (A foe, B lệch sổ, C her demand, D witness) × any accuser; my own probe (§2.2, real punish / death, no stubs) gives the same asked loss on every side; the #13 oiled swap gives the same death sentence to an NPC accuser and to her (§4). |
| 3 clear result | ✓ after the fix (§3). Before the tap: her «Nghiệm ngay thẳng» Mất row prints BAL.ngh.back (Sủng −−−, Danh −−−, oán both ways, «tội nặng, có thể bị giáng»), odds word «Khó lường». After: one line names who lost what with the real numbers, then the punish / death line. **Found and fixed**: an NPC accuser's line was rewritten by jlogsync (§3). |
| 4 one core | ✓ BAL.ngh.back = {sung −10, danh −8, oan 40, oanAcc 30, pun 2}; removed keys demandFail / accOan / accPun / oan.ngWin → 0 code readers in dev/build, dev/test, dev/measure (only comments). The face text prints the constants. |
| 2 / 7 / 9 | no button added; no %; no UI part. |
| 6 real people | the line names the real accuser and mother (rtVn). |
| 11 whole group | author's 0.1 table covers the family (rtNgWin, rtNgNpcRes ← rtNgNpcAuto + khNgNpc, PEND.rtNgNpc, #13); my grep finds no other «vu cáo phi tần» backlash site. |

## 2. Tests (run by me)
### 2.1 backlash-parity.js
- rv (70b9e5cf): cases 9 · differences clean 0 · oiled 0 · errors 0 · page errors 0 · **BACKLASH PARITY PASS**.
- LIVE 269f21d2: clean 2 · oiled 2 → **FAIL** as expected (NPC→her 0 Sủng / 0 Danh / oán 30 / lv 2; NPC→NPC and her→NPC −10 / −8 / 40 / lv 1; road A NPC→NPC does not exist on LIVE yet).
- blood-parity.js on rv: split 0 · **BLOOD PARITY PASS** (the gate unit untouched).
### 2.2 Own probe (scratch probe59.js; 10 fresh games per row; real code, real punish / deathSentence; accuser Sủng = Danh = 50 before)
| road · accuser → mother | build | Sủng | Danh | mother→accuser oán | accuser→mother oán | giáng / cấm túc / spared death |
|---|---|---|---|---|---|---|
| A·B·D NPC → her, clean | LIVE | 0 | 0 | 0 | +10 | giáng 2 · cấm 8 |
| same | rv | −10 | −8 | +10 | +10 | giáng 5 · cấm 5 |
| A·B·D NPC → her, oiled | LIVE | −10 | −10 | 0 | +10 | first-year mercy (death spared) 10 |
| same | rv | −20 | −18 | +10 | +10 | mercy 10 (backlash −10/−8 + mercy −10/−10) |
| A NPC → NPC clean / oiled(alum) | LIVE | — road A not on LIVE — | | | | |
| A NPC → NPC clean | rv | −10 | −8 | +10 | +10 | giáng 6 · cấm 4 |
| A NPC → NPC oiled(alum) | rv | −20 | −18 | +10 | +10 | mercy 10 |
| B NPC → NPC clean | LIVE | −10 | −8 | +10 | 0 | cấm 10 (lv 1) |
| B NPC → NPC clean | rv | −10 | −8 | +10 | +9.7 | giáng 4 · cấm 6 |
| B NPC → NPC oiled(alum) | LIVE | −10 | −8 | +10 | 0 | cấm 10 (lv 1, oil unpunished) |
| B NPC → NPC oiled(alum) | rv | −20 | −18 | +10 | +10 | mercy 10 |
| C her → NPC clean | LIVE | −10.9 | −8 | +9 | 0 | cấm 10 |
| C her → NPC clean | rv | −10.3 | −8 | +10 | +10 | giáng 3 · cấm 7 |
Read: on rv every side pays the same (oán rises are paced to +10 a cause by joanpace; her Sủng by her sg pace); 0 page errors. Death = deathSentence → first-year mercy (giáng + cấm túc 3 tháng) the same for her and NPCs.

## 3. Reviewer fix 70b9e5cf (law 3: the line must name the REAL change)
Real tap (iPad, NPC accuses her, accuser Danh 50 → 42): rtNgBack logged «… Sủng -10 · Danh -8 …» (traced at log time), but the Sổ ghi showed **«Danh -4»**. Cause: jlogsync `lsToks` reads a stat token after «: » / «· » as HER token and `lsFix` rewrote it to fit her own Danh chain (her ngWin «Danh +5» really gave +1 → the accuser's −8 was "corrected" to −4; her own line kept the wrong +5). Fix (one line in rtNgBack): an NPC accuser's numbers read «nàng Sủng −a và Danh −b» (a word before each token = someone else's, the jlogsync rule); her own accuser line unchanged. After: Sổ ghi «Phi X mang tội vu cáo phi tần: nàng ta Sủng -10 và Danh -8 · Ta oán Phi X +10 · Phi X oán ta +10.» and her line «Sủng +1 · Danh +1» = real. (The author's Fold shot «Danh -4» was this bug, not pace.)

## 4. Real taps (Fold 755x1000 + iPad 1180x820, scratch shots, looked at each)
| device | road | accuser before → after | line in Sổ ghi |
|---|---|---|---|
| Fold | NPC → her («Bằng lòng nghiệm máu») | Phi Triệu Hàm Hương Sủng 50→40 · Danh 50→42 · cấm túc 2 | «Phi Triệu Hàm Hương mang tội vu cáo phi tần: nàng ta Sủng -10 và Danh -8 · Ta oán Phi Triệu Hàm Hương +10 · Phi Triệu Hàm Hương oán ta +10.» + «… bị cấm túc 2 tháng vì vu cáo phi tần.» |
| iPad | NPC → her | Phi Khâu Như Ý rank 4→3 · Sủng 50→40 · Danh 50→42 | same form + «… bị giáng xuống Tần vì vu cáo phi tần.» |
| Fold | her → NPC («Nghiệm ngay thẳng») | her Sủng 50→40 · Danh 50→42 · cấm túc 2 | «Máu hòa. Quý phi Tống Ngọc Thù quỳ khóc kêu oan.» «Ta mang tội vu cáo phi tần: Sủng -10 · Danh -8 · Quý phi Tống Ngọc Thù oán ta +10 · Ta oán Quý phi Tống Ngọc Thù +10.» «Ta bị cấm túc 2 tháng vì vu cáo phi tần.» |
| iPad | her → NPC | her Sủng 50→40 · Danh 50→42 · cấm túc 1 (header matches) | same form, «Ta bị cấm túc 1 tháng …» (an earlier iPad run: «Sủng -13» = her real paced change, «bị giáng xuống Thường tại») |
Face before the tap (both devices): «Nghiệm ngay thẳng» Khó lường · Tốn không · Thành Danh ++, máu không hòa, <mẹ> rước họa vào thân · Mất «máu hòa — ta mang tội vu cáo (Sủng −−−, Danh −−−, <mẹ>: oán +++, ta oán <mẹ> +++, tội nặng, có thể bị giáng)». VANPHONG words, no %, no horizontal overflow, 0 page errors on all runs.

## 5. N16 #13 «Đổi bát» merge note — proved
Scratch merge rv 1ad9edc0 + review/e2-n16-cards-u2-rv3-e2 e699bf6b (scratch/rv59-n16 040f8851, not pushed). Conflicts: index.html / sw.js (rebuild), KIT_REQUESTS.md (theirs), assemble.py (LIVE list + N16's 6 card modules after jev3), **j19.js renderHud2** (LIVE «care» chip vs N16 `cdChip(c)` — union: LIVE line + N16's cdChip; a LIVE-vs-N16 conflict, not this unit's), **jroute.js PEND.rtNgNpc options** (rv «Nghiệm ngay thẳng» Mất text from BAL.ngh.back + N16's cv2NgMom door; N16's «Sai người nhỏ dầu» option). The two lander lines applied:
1. `dev/build/jcardv2.js` rtNgNpcRes wrapper: `o.call(this,v,k,acc,X.swap?false:X.oil)` → `o.call(this,v,k,acc,X.swap?false:X.oil,X.oil)`.
2. `dev/build/jroute.js` PEND.rtNgNpc swap branch: `fin(sh)` → `fin(sh,true)`.
Results on the merge: backlash-parity **PASS** (0/0); blood-parity **PASS**; card-deck.test.js **ALL OK**; card-acts-u2r5-ng.js all PASS (Fold + iPad, «the accuser's oil is void … gian lận khi trích huyết nghiệm thân»); card-acts-u2r6-alum.js all PASS; card-npc-play.js index.html 36: her 13 · NPC 46 · NPC CÔNG on her 5 · NPC↔NPC 7 · «#13 forced NPC-child test: plays true · innocent child lives true», 0 page errors. Own swap check (scratch sw59.js, mother's swap forced): NPC F oils + M swaps → rtNgNpcRes shown, cv {swap 1, oil true} → F «gian lận khi trích huyết nghiệm thân» (death sentence, first-year mercy) ×3; she oils + M swaps → «Máu hòa … Ngươi mang tội vu cáo phi tần … Ngươi: gian lận khi trích huyết nghiệm thân …» ×5 — mirror. The fix 70b9e5cf touches only rtNgBack's line (no N16 line) → no new conflict.

## 6. Other
- QUICKCHECK 70b9e5cf vs LIVE 269f21d2 (`quickcheck.sh --runs 3`, interleaved): **perf PASS** · render 216/210 ms · tab 338/450 · buổi 1730/1595 · tasks>200 26/28 · open 2112 ms · **old save ok** (LIVE save loads + plays a buổi, 0 errors). Core gates PASS incl. 90-button-crawl (541 s) except **92b-look-family FAIL 2** and **95-next-dead FIX-6 FAIL 4** = the same counts RV-E2-58 proved pre-existing on LIVE (and the author saw); this unit touches no look panel / next-button code.
- Not this unit (noted): her ceremony face «kẻ tố rước họa vào thân» does not name the accuser's numbers before the tap (it is the accuser's loss, not hers); rtNgWin's own line prints `Danh +${BAL.route.ngWin.danh}` (jlogsync corrects it to her real paced value) — LIVE wording; `statTxt` prints a zero part as «Sủng 0» when the accuser sits at 0 (rare).
- Disk: rt-serve-build.sh line 22–23 use --depth=60 (no --deepen) — nothing patched. Scratch worktrees removed after the verdict.

## 7. Verdict
**PASS d0fe9ee8** (review/e2-backlash-parity-rv-e2; descendant of LIVE 66db13f1) — ★ LAND READY. Laws 1 / 3 / 4 hold on every road × side; one reviewer fix (70b9e5cf, law 3 line read by jlogsync). FOR the N16 lander: the two lines of §5 (jcardv2 5th arg `X.oil`; PEND.rtNgNpc swap branch `fin(sh,true)`) + the j19 renderHud2 union (LIVE «care» chip + N16 `cdChip(c)`), proved on scratch merge.
