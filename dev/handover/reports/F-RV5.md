# F-RV5 — review of review/f-item-use part (a) (51430372, merged on LIVE 265b8b62 as review/f-item-use-a-rv 097387c3)

PRIORITY #1 CHECK: OD L2963-2964 | main 265b8b62 (jration/jallot/jstip/jface/jtoil) | review/f-item-use | claims ITEM-USE = F-ITEM.
KIT CHECK: reuses kaRows Tốn/Kèm (kaParse «tốn:»), kitRows result rows; no private part found.

VERDICT: FAIL (1 item). Everything else PASS.

PASS: law 3 (card Tốn names each part's lần + left, cap in Kèm; result names Hao N lần, box left, emptied box named and gone from chest, cap + «lẽ ra»); law 6c (test: only emptied son box left chest, [2,1]); law 4 (all numbers from BAL.ration/BAL.allot.oil); law 9 (kit rows only; kit-std-scan 16 findings = identical on main 265b8b62, X06/X08 court tab, none touch Tốn/Kèm/result); tests: item-spend.js ALL PASS (Fold 755x1000 + iPad 1180x820, no page errors, old record), monthly-allotment ALL PASS; monthly-ration FAILs (goods, mirror rows, mirror note+rush) all reproduce on main 265b8b62 without the branch = pre-existing (borrowGot flaky on main only). Fold card looked at: fits, no cut text, no h-scroll; iPad card + results looked.

FAIL 1 (law 11, owner list names «hương»): Hương liệu is a consumable and item-spend-scan.py omits it. jscent.js scPick (her act, itemAct "scent") burns a box (S.inv.splice) and its result text names no spend/left («Ngươi chọn X làm hương riêng, sai cung nữ xông…» — no «Hao 1 hộp, rương còn N»); scMonth burns one box every month with a log only when it runs out or is tainted. Fix: Tốn «1 Hộp X» before (item panel button) + named «Hao 1 hộp X, rương còn N hộp» after (and the monthly burn named in the log), add the site to item-spend-scan.py. Also tighten the scan: it checks regex presence anywhere in file+jration, not per act.
Nit (no fail): card «còn 12 lần» = all boxes of the part, result «hộp son còn 5 lần» = that one box; both true, wording could say «tổng»/«hộp này».
Not done: quickcheck.sh HEAD hung in coregates.sh >40 min (no gate output); killed. Not run on main for comparison.
Scratch shots deleted; nothing pushed to main.
