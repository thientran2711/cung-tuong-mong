# picker-dom — BIG REVIEW (opus) — verdict: FAIL (2 items)

Reviewer session_01D3E3NX3JZAycKJ8cs4P7qd, depth 1, START_CTX ~3 % (get_session read 0; own estimate), for Foreman D session_01D3E3Na4WaA2w77G38gsY8w.
Worker session_01D3E3Na4LuR5WU2hdNmAMrS. Ordered on 303611f2; final verdict is on **8f1fd91c** (= 303611f2 + merge of LIVE 4cfcda61; FF of LIVE: yes).
Its tree equals my own local trial merge of 303611f2 onto 4cfcda61 (fc410a6f) except the build line in index.html, so every run below holds for 8f1fd91c.

PRIORITY #1 CHECK: OD 3 ('Biếu quà làm lành' / inv-stack) | main 4cfcda61 jgpick.js KIT 28.13i, j79.js:1443-1453 kitPicker §23 pager (.kpkwrap/.kpkpg/.kpkpn «trang N/M»), jts.js PEND.tsgiftpick | review/* save-fix-stack-rv15 273c64c3 (B inv-stack, twin-tile rule) | KIT_REQUESTS K-LIST-PAGE (KK47 session_01Rc5AsHmtzuWMnb27oL1LC5; sign-off still pending) | claims PICKER-DOM worker session_01D3E3Na4LuR5WU2hdNmAMrS.

## What passes
| check | result |
|---|---|
| FF of LIVE | 303611f2 was NOT (LIVE moved 03a8c17c → 4cfcda61); 8f1fd91c IS. Trial merge: only index.html / sw.js conflicted, so I rebuilt them with build_site.sh |
| law 4 (one core) | page size = `BAL.kip.page` (jbal2); no number typed in jgpick. **But** the jbal2 comment «4 rows of 6 on Fold and iPad» is wrong: I measured 2 columns on Fold and 5 on iPad (see FAIL 2) |
| law 6c (real objects) | picker-dom.js deep: every page turn reaches every entry exactly once (1437/1437 and 1432/1432, 60 pages); confirm gives exactly 1 piece (stack-aware invTotals); nothing is created or lost. `kipOnly` is non-enumerable, so it is never saved |
| law 9: family scan | the only `ik:` option builders are j8 giftpick/plantpick, jgift giftto and jts tsgiftpick. All of them go through jgpick (kipOn). picker-dom-scan PASS 5/5 (LIVE FAIL 4). No picker-local variant. KIT.md 28.13i PAGES bullet is written in place, and the kit sample shows the pager |
| pager look | reuses the §23 classes and the format «trang N/M» exactly as written in j79 kitPicker; no count; cổ trang OK (law 7: no %, no number of items) |
| DOM (F's s7 save, Fold + iPad) | Tặng quà 225/228 · Dâng quà 313/314 · Cài đồ 234/237 · Biếu quà đồ 366 · tác phẩm 143 · cả hai 366 · Tư trang 411/403. picker-dom.js PASS 32/32 on the merge with LIVE |
| merge with save-fix-stack-rv15 273c64c3 | textual conflict in jgpick.js (+ built files). Resolved by taking picker-dom's file: rv15's twin-tile rule is inside kipList word for word; rv15's `dup.remove()` is no longer needed because twin cards are never drawn. picker-dom.js PASS 32/32 on that merge (117 entries). Note: rv15 vs the new LIVE 4cfcda61 also conflicts in assemble.py and jts.js. That is B's restack, not this branch |
| coop-e2e (local wrangler :8799, on the merge with 4cfcda61) | 143/143 |
| quickcheck --runs 5 + old save | old save from LIVE loads and plays a buổi, 0 errors; perf medians new/live: render 169/174, tab 356/448, buổi 894/859, tasks>200 17/18. CORE GATES FAIL G4 80-dialog-fixed («kit-dialog-2 a» empty Tốn/Được cell) and button crawl «Ô lưu · Lui». **Both fail the same way on LIVE 4cfcda61** (I ran a separate quickcheck there): they were already there before this branch, not caused by it |
| videos | fold 754x1000 44.8 s, ipad 1180x820 40.8 s, HTTP 200; looked at a contact sheet of each: pager, page turns, on-demand card, confirm, gift moment, Dâng quà |

## FAIL list (for the worker)
1. **On-demand card ≠ drawn card (order check 4; law 9).** `kipCard` builds the card with `optBtnHTML` + `kitFix` only. Decorators that run AFTER `showModal` (wrappers over `.opts>.opt`) never reach a card built on demand. Proof on s7, Dâng quà, last tile: the drawn real `.opt` text is «Thường Nến mỡ dê …»; the same option built on demand is «Nến mỡ dê …». The cause is jgift.js:179 (the giftto hook): it adds the item chip AND `o.lock → disabled + .kgiftno`. `kipDetail` clones `src` classes, so a locked Dâng quà tile chosen on demand shows its card at full opacity, while the drawn one has `.kgiftno` (opacity .62). The other post-showModal decorators of the same kind are jk2b.js:347 hideOut and jemoact.js:677 eaLockWhy; they are not hit by these 4 pickers today, but they would be skipped the same way. picker-dom.js did not catch this, because it compares only the copy's innerHTML with data-* removed, not the card's classes or `disabled`. Fix the whole group: one way to decorate a dialog option that runs for both drawn and on-demand cards (e.g. move the jgift giftto per-option decoration into the kitFix path, as jtsb tsbNeedMark already does, or have kipCard call the same post-draw step). Then extend picker-dom.js to compare the real `.opt` outerHTML (class list + disabled) for a LOCKED tile and an unlocked one, in every picker of the family.
2. **The pager does not follow §23 (law 9/10).** KIT §23 says: «whole rows only in pages (‹ ›, "trang 2/4") … no inner scroll, no half row». 28.13i pages 24 tiles but keeps the inner scroller. Measured on 8f1fd91c, s7 save: Fold 755x1000 = 2 columns, 12 rows per page, box 375 px / content 2144 px, 4 whole tiles visible, «Kéo xuống» cue, a half row cut at the bottom (my own Fold shot of Biếu quà page 2/60 shows it); iPad 1180x820 = 5 columns, box 375 / content 893, 10 whole tiles visible. So one «page» is 3–6 screens of scrolling, and pages hold 2 or 5 columns, not the «4 rows of 6» the BAL comment says. Fix: a page = whole rows that fit the box, like kitPicker's per-page fit (BAL holds the row count, e.g. `BAL.kip.rows`; columns come from the measured grid), no inner scroll. Or KK47 rules in KIT.md that 28.13i may keep its scroller; in that case the KIT.md 28.13i text and the jbal2 comment must say what really happens. Either way it needs KK47's «KIT OK K-LIST-PAGE <sha>», which is still missing.

## Not this branch (noted)
- s7: every Tặng quà / Cài đồ tile is locked by jptime («không còn ai rảnh để sai»). This is a real rule and was routed to MAIN 160.
- Fold: the confirm button sits below the box behind «Kéo xuống», the same as on LIVE. FAIL 2's fix (no inner scroll) should bring it closer.
- G4 80-dialog-fixed and the button crawl «Ô lưu · Lui» fail on LIVE 4cfcda61 as well.

CDN folder img/_review/picker-dom/ left as is (the worker re-shoots after the fix). Shots: reviewer scratch only, none in git.

---
# ROUND 2 — re-review of 08d1aad3 (code b63705f6; FF of LIVE 17f23656: yes) — verdict: FAIL (2 items)
Reviewer session_01D3E3NX3JZAycKJ8cs4P7qd, for Foreman D session_01D3E3NYwRePZXPzMMwNfkEq.

## Round-1 items
- FAIL 1 (on-demand card ≠ drawn card): **FIXED.** Hand-built cards are gone. A page turn, or a card not drawn yet, re-runs the one real `showModal` (kipRedraw), so jgift:179, jk2b:347 and jemoact:677 decorate every card. My own probe, separate from the worker's test: s7, giftto / tsgiftpick / giftpick / plantpick, Fold + iPad. A tile on page 4, reached by paging, gives a real `.opt` whose outerHTML is identical to the same option drawn fresh with it preselected, for locked and open tiles. The only difference I saw was the image cold-load state (`data-kwr` retry / `ksart-ld`) on the first run; the second run was identical.
- FAIL 2 (§23 whole rows / no inner scroll): **FIXED, but the column pin causes a new problem (see FAIL B).** picker-dom.js: every page is whole rows with no inner scroll (halfRows [] / scroll [] on all four pickers, Fold + iPad). My shots agree: grid scrollHeight == clientHeight.

## Gates on 08d1aad3
scan PASS 5/5 · picker-dom.js 56/56 (Fold + iPad) · coop-e2e 143/143 (local wrangler) · quickcheck --runs 5: old save from LIVE loads and plays a buổi with 0 errors; perf new/live render 152/185, tab 503/460, buổi 1061/1192, tasks>200 21/17. CORE GATES FAIL only on G4 button-crawl «Ô lưu · Lui» (same fault on LIVE in round 1; FIX-6 FAIL 1 is that same row). Videos (fold 37.8 s, ipad 37.8 s, HTTP 200): I looked at the iPad contact sheet. The Dâng quà frame shrinks to a small box with only part of row 2 showing above «Kéo xuống». With a 12-item chest, LIVE 17f23656 and this branch give the same frame (470x455 in both), so this is existing kit fit behaviour, not this branch. Noted for KK/MAIN (law 10: big scene picture while content needs a scroll).

## FAIL list
A. **KIT.md 28.13i: the selection / detail / confirm bullet was deleted (law 9 registry, law 14 overwrite only the rule that changed).** The diff removes the 5 lines «Tap a tile → selected (31.13 glow …, first doable tile preselected) · `.kipd` = the option's own kit card (display copy) + ONE confirm `.kipgo` (verb per dialog, greyed when locked) · Confirm clicks the real option button, so chooseM and every wrapper run unchanged · §70 item detail strip above the card · Close = kit ✕ (32.10), no Thôi row». The new PAGES bullet does not cover them, and they are nowhere else in KIT.md. Put them back in place; change only what paging really changed.
B. **The FLIP-LAYOUT PIN takes the SMALLEST column count it saw, so on the iPad (a priority device) three pickers drop to 2 stretched columns = 4 tiles per page.** Measured on s7 (picker-dom.js output + my shots):

| picker | Fold 755x1000 | iPad 1180x820 |
|---|---|---|
| Tặng quà | 3 cols, 6/page | **2 cols, 4/page (360 pages)** |
| Cài đồ | 3 cols, 6/page | **2 cols, 4/page (360 pages)** |
| Biếu quà làm lành · đồ | 3 cols, 6/page (239 pages) | **2 cols, 4/page (359 pages)** |
| Dâng quà | 5 cols, 10/page (144 pages) | 4 cols, 8/page (180 pages) |

The wider screen gets FEWER columns than the Fold, and the same iPad frame holds 4 columns in Dâng quà. My iPad Biếu quà shot shows 2 tiles per row, each spread over half the grid. The minimum is taken from a layout that flips with tile count (a short trial draw), not from what a full page needs. Fix: measure or compute the columns for a FULL page (e.g. the grid width ÷ the kit tile size, or a measurement made while `cols × BAL.kip.rows` tiles are drawn), so the count does not depend on the trial draw. Expect iPad ≥ Fold. Then update the KIT.md PAGES text and the jbal2 comment («iPad 1180 = 4–5») to what really happens. Note: with B's inv-stack (rv15, not LIVE yet) the s7 chest drops to 117 entries, but 4 per page is still too few on the iPad.

Everything else passed: laws 4 / 6c / 7, scan, card equality, whole rows, coop, quickcheck, old save. KK47's «KIT OK K-LIST-PAGE» is still needed to land. CDN img/_review/picker-dom/ was left in place for the re-shoot. Shots are in reviewer scratch only.

---
# ROUND 3 — re-review of 705d50e0 (code ece06266) — verdict: FAIL (1 item + re-merge)
Reviewer session_01D3E3NX3JZAycKJ8cs4P7qd, for Foreman D session_01D3E3NXaPqTqoCnowMTPdTq. Worker session_01D3E3Nb9VErJBWw6bmHB87X.
FF: 705d50e0 was FF of 17f23656, but LIVE is now **066d9af0** (3 LAND commits: dayq-qsoftlock, mg-trim, parity-facfix). My trial merge: only index.html / sw.js conflict, so I rebuilt them. All runs below are on that merge (local 2edaf32f).

## Round-2 items
- A (KIT.md 28.13i bullet): **FIXED.** The tap / .kipd / .kipgo / §70 / ✕ lines are byte-identical to LIVE.
- B (iPad 2-column pin): **FIXED.** The min-pin is gone. jksize kitFrameLive3 now counts all options of a paged picker, so the layout no longer flips between pages. picker-dom.js 64/64: Fold 4/5/4/4 cols, iPad 3/5/3/3 cols (Tặng/Dâng/Cài/Biếu), whole rows, no inner scroll. Nothing is stretched. iPad < Fold on 3 pickers because the kit tile is 96 px vs 84 px, the same cause as on LIVE. Accepted.

## Gates (on the LIVE 066d9af0 merge)
scan PASS 5/5 · picker-dom.js 64/64 · coop-e2e 143/143 · quickcheck: old save ok, 0 errors; perf new/live render 166/192, tab 475/468, buổi 920/1057, tasks>200 20/18; the only failing gate is the same G4 crawl row «Ô lưu · Lui» as on LIVE · iPad video looked at (whole rows of 3, pager row, card + «Chọn»).

## FAIL list
1. **jksize kitFrameLive3 counts the «Thôi» option, but LIVE does not, so a small chest gets a different frame (law 9, consistency with LIVE).** LIVE counts the drawn buttons, and j3 skips `kitCancelIx(m)`. The new count `m.opts.filter(Boolean).length` includes it. Measured on s7 with S.inv cut to N items, both devices, same results on Fold and iPad:

| chest | picker | LIVE 066d9af0 frame | branch frame |
|---|---|---|---|
| 5 | giftto / tsgiftpick | kszlive (event frame) | kszlive ✓ |
| **6** | giftto | **kszlive** | **kdscroll kdtx (pick-list)** |
| **6** | tsgiftpick | **kszlive** | **kdscroll kesdlg kdper kdpbanner kdpall** |
| 7 | giftto | kdscroll kdtx | kdscroll kesdlg kdpbanner kdpall kdtx |
| 7 | tsgiftpick | kdscroll kesdlg kdper kdpbanner kdpall | same ✓ |

Fix: count the options LIVE draws, i.e. `m.opts.filter((c,i)=>c&&i!==kitCancelIx(m)).length`. Also check the 7-item giftto row: the extra `kesdlg kdpbanner kdpall` comes from a later fit pass that still reads the DRAWN count. Use the same «all options» rule wherever a fit pass counts `.opts>button` (scan jksize / j63 / jplace for that query and list each one). Add this 5/6/7-item case to picker-dom.js (frame classes = LIVE's).
2. **Merge LIVE 066d9af0** (built files only) and send me the new sha.

Everything else PASS. Still needed to land: KK47 «KIT OK K-LIST-PAGE <sha>» (28.13i + the jksize line).

---
# HANDOVER (BIG rv session_01D3E3NX3JZAycKJ8cs4P7qd, depth 1, START_CTX ~3 %, rolled at ~49 % on 27/11 ~12:15Z)
State: r1 FAIL 8f1fd91c · r2 FAIL 08d1aad3 · r3 FAIL 705d50e0 (open: jksize count incl. «Thôi» → 6-item chest frame ≠ LIVE; re-merge LIVE). Worker r3 reported the count fixed on 6f2cf8c7 (kszOptN3, 96/96), then LIVE 611fca61 added jkring-item «Vòng bảo vật» (ring lists DRAWN cards only → paging would hide items, law 6c); r4 adds a ring adapter (kipList) + jkhand line. Current worker: session_01D3E3NaqBfa98FTGD533zH3 (review/picker-dom 4fa2c4fa WIP, LIVE f28d28b9 merged). Foreman D: session_01D3E3Naqk9dUynqqijZsK3B.
r4 CHECKLIST for successor: (1) FF of current LIVE; (2) r3 item: frame classes = LIVE for 5/6/7/30-item chests (own probe: S.inv sliced, compare .dlg classes LIVE vs branch, Fold+iPad); (3) ring «Vòng bảo vật»: every chest piece reachable from the ring with paging (count ring entries == kipList length), ring info/act card = real card, law 6c; diff jkring-item/jkhand vs LIVE, kit part touched → KIT.md in place; (4) re-run picker-dom.js, picker-dom-scan.js, coop-e2e (local wrangler :8799 in coop/worker), quickcheck --runs 5 (+ old save) — known pre-existing: G4 crawl «Ô lưu · Lui»; (5) look at videos + own Fold/iPad shots (click «Vào cung ngay» to drop the boot cover); (6) KK47 «KIT OK K-LIST-PAGE <sha>» still needed to land. Save: handover ref dev/handover/robot/flight2-s7-stuck/ls-b2928-inv1437.json.gz. Write «ROUND 4» here; verdict → Foreman D, FAIL list → worker.

---
# ROUND 4 — review of f8a17908 (code eccb77fa) — verdict: FAIL (2 items + re-merge)
Reviewer session_01D3E3NaqifUpWejyKJ6r5pd (successor of NX3J; depth 2, START_CTX ~4 %), for Foreman D session_01D3E3NYmw9Zcix4ZdKH48EG. Worker session_01D3E3NaqBfa98FTGD533zH3.
PRIORITY #1 CHECK: OD 3 ('Biếu quà làm lành' / inv-stack) | main bd47c753 jgpick.js (inv-stack in kipBuild), jkring-item kriGiftOpen, jksize kitFrameLive3 | review/picker-dom f8a17908 | KIT_REQUESTS K-LIST-PAGE + K-RING-ALL (KK47) | claims PICKER-DOM worker NaqBfa98.
KIT CHECK: reuses kitRingItem §104.4, §23 pager classes (.kpkpg/.kpkpn), kitItem qty badge, kitLockWhy, the real j3 showModal draw. kit-std-scan (Fold + iPad): FAIL 38 (X02 20 / X06 12 / X08 6) on the branch = LIVE, the same 38 lines (hand / court tab, not the picker).
FF: f8a17908 is NOT FF of LIVE. I made two trial merges: (A) onto 772bee4f: only index.html / sw.js conflict → rebuilt; (B) onto **bd47c753** (B inv-stack rv26, now LIVE): **NOT clean** — dev/build/jgpick.js conflicts too (LIVE's stack block in kipBuild vs the branch's kipList). I took the branch's file: LIVE's stack rule is inside kipList word for word, LIVE's `dup.remove()` is not needed because twin cards are never drawn under kipOnly. assets.json = LIVE in both.

## Checks
| check | merge A (772bee4f) | merge B (bd47c753, stack ON) |
|---|---|---|
| picker-dom-scan | PASS 5/5 | PASS |
| frames vs LIVE, chests 5/6/7/10/11/12/30, p1 + p2, Fold + iPad | **80/80 same** (r3 item FIXED) | **105 same / 7 DIFF** (FAIL 1) |
| picker-dom-ring | 69/69 (DOM #modal 181–483 vs LIVE 34,755–63,472) | 68/68 (the iPad tsgiftpick act row is skipped: no open undrawn entry once stacked); act on an undrawn stacked item gives one piece |
| ring cap | 24/1,437 = LIVE 24/1,437 | 24/78 tiles = LIVE 24 | 
| picker-dom.js | Fold 48/48 · iPad 48/48 (cols Fold 4/5/4/4, iPad 3/5/3/3) | Fold 48/48 (117 entries, 185–445 nodes) |
| quickcheck --runs 5 vs bd47c753 | — | open / old save / perf PASS (render 235/217, tab 413/466, buổi 1347/1501, tasks 24/27). CORE GATES FAIL G4 94-q-softlock (5 rows) inside the run; **alone: branch 2/2 PASS, LIVE 1/1 PASS** → load flake, not this branch (re-run on the next round) |
| coop-e2e | not run this round (worker: stops at «05-world» on LIVE d9ca7892 too; coop-clear is on LIVE now) — run on r5 |
| videos | looked at (fold 18 s, ipad 18 s, 200): ring spin → undrawn item → pane (Tốn / Được) → Dâng → THÀNH Sủng +1 / Mất Nến mỡ dê. OK |
| law 6c ring | the ring of a paged picker lists kipList (all options) = no worse than LIVE; the 24 cap is the kit part (K-RING-ALL, correctly filed, kit keeper). Not a branch FAIL, but items 25+ stay unreachable from the ring until KK builds it |

## FAIL list (for the worker)
1. **On LIVE bd47c753 (inv-stack) a stacked small chest gets a different frame from LIVE, and it changes between pages (law 9/10; KIT.md 28.13i «ONE frame on every page, the frame LIVE gives it»).** Probe: dev/test/picker-dom-frames.js `5,6` on LIVE bd47c753 and on the merge, run twice, same result both times. S.inv sliced to 5 → 81 item options (stack pieces). Diff rows: Fold giftpick p2, giftto p1 + p2; iPad giftpick p2, giftto p1 + p2 → the branch adds `kdpbanner`; LIVE has `kdper kdscroll kesdlg` / `kdscroll kdtx kesdlg` without it. My Fold shots of giftto (LIVE | branch p1 | branch p2): LIVE shows the question «Dâng món gì lên Hoàng thượng?» + the line «Mỗi món ghi đúng điều được…» + the grid; the branch shows a big event banner on top, **the question text is gone**, a large empty band, ONE row of tiles and «Kéo xuống». iPad giftpick: page 1 = LIVE, page 2 gets the banner (the frame flips on a page turn). Cause (read, not traced line by line): `kszOptN3` / `kitHandWants` count ALL options except «Thôi» = 81 here, while LIVE draws them and then `kipBuild` removes the stack-twin cards (`dup.remove()`), so LIVE's later fit passes see the folded count. Fix: count what LIVE keeps after its own fold (e.g. kipList(m).length + the non-item options except «Thôi»), on every count path (kitFrameLive3 maxOpts, step-down, grow, kitHandWants). Add stacked cases to picker-dom-frames.js / picker-dom.js frame rows (chests whose pieces stack: 5 and 6 slots of s7 on bd47c753; p1 and p2 must equal LIVE).
2. **Whole rows / pager visible in a short frame (KIT §23; r1 FAIL 2 rule).** iPad 1180x820, giftpick on the same 5-slot stacked chest: the page holds 2 rows of 3 but the box shows ~1.5 rows, the second row is cut and the §23 pager row is hidden below «Kéo xuống» (all three shots: LIVE, p1, p2). Fold giftto p1/p2: one row visible + «Kéo xuống». picker-dom.js checks whole rows only on the full s7 chest. A page must fit the box it is given (rows = the whole rows that fit, ≥ 1, BAL.kip.rows as the cap), so the pager stays on screen; or KK47 rules otherwise in KIT.md. Add the short-frame case to picker-dom.js. (Re-check after item 1: the right frame may fix part of it.)
3. **Merge LIVE bd47c753 yourself** (jgpick.js conflicts; resolve as above, keep LIVE's stack rule inside kipList, rebuild, assets.json = LIVE), then send me the new sha with gates: picker-dom.js Fold + iPad, ring, frames incl. stacked 5/6, scan, quickcheck vs LIVE, coop-e2e.

Everything else PASS (r3 item fixed; ring adapter; laws 4 / 6c (no worse than LIVE) / 7; scan; DOM; videos). Landing still needs KK47 «KIT OK K-LIST-PAGE <sha>» (jgpick paging + kgbest port, jksize kszOptN3, jkhand line, jkring-item adapter, j3 kipOnly line) and K-RING-ALL for the ring cap.
Shots and probes: reviewer scratch only (/home/user/wt/rv4-out), none in git. CDN img/_review/picker-dom/ left in place (re-shoot after the fix).

---
# HANDOVER (BIG rv session_01D3E3NaqifUpWejyKJ6r5pd, depth 2, START_CTX ~4 %, rolled at ~26 % on 27/11 ~20:45Z)
State: r1 FAIL 8f1fd91c · r2 FAIL 08d1aad3 · r3 FAIL 705d50e0 · **r4 FAIL f8a17908** (open: stacked-chest frame ≠ LIVE on bd47c753+, short-frame half row / hidden pager, worker re-merges LIVE — now 8330e8b8). Worker: session_01D3E3NaqBfa98FTGD533zH3. Foreman D: session_01D3E3NYmw9Zcix4ZdKH48EG (moves often; read FOREMAN_D_STATUS.md tail).
r5 CHECKLIST: (1) FF of current LIVE (stack is live: jgpick conflict must be resolved by the worker); (2) r4 item 1: dev/test/picker-dom-frames.js `5,6,7,10,11,12,30` on LIVE and branch, compare cls per (N, picker) incl. p2 rows — must be 0 DIFF (stacked chests: S.inv slice 5 → 81 options); (3) r4 item 2: own Fold + iPad shots of giftto + giftpick on the 5-slot stacked chest, page 1 and 2: question text present like LIVE, whole rows, pager on screen. Shot recipe: frames-script setup + `p.addStyleTag({content:'#klife{display:none!important}'})` (the #klife load layer covers the dialog in headless runs) + __kriOff=1; (4) re-run picker-dom.js Fold + iPad (~45 min each, alone), picker-dom-ring.js, scan, kit-std-scan (LIVE baseline FAIL 38), quickcheck --runs 5 (if G4 q-softlock fails, re-run dev/test/q-softlock.js alone on branch and LIVE before blaming), coop-e2e (`cd coop/worker && npm install && npx wrangler dev --local --port 8799`; `node dev/test/coop-e2e.js <out> http://127.0.0.1:8799`) — not run in r4; (5) videos only if the look changed; (6) landing needs KK47/KK61 «KIT OK K-LIST-PAGE <sha>»; K-RING-ALL (ring cap 24) belongs to the kit keeper; KK61 d143f40d (K-PICK-GO-REACH) merges with index/sw only.
Write «ROUND 5» here; verdict + STATUS line → Foreman D, FAIL list → worker.

---
# ROUND 5 — review of b4eae887 (code cdf83b2f; FF of LIVE 8330e8b8: yes) — verdict: FAIL (1 item: r4 FAIL 2; item 1 withdrawn, see below)
Reviewer session_01D3E3NYyRD1VLRz6WpXYyyZ (successor of NaqifUpW; depth 3, START_CTX ~3 % (get_session reads 0; own estimate)), for Foreman D session_01D3E3NWw6WAa9Cp9Qzux6pF. Worker session_01D3E3NaqBfa98FTGD533zH3.
PRIORITY #1 CHECK: OD 3 ('Biếu quà làm lành' / inv-stack) | main 8330e8b8 jgpick.js (inv-stack in kipBuild), jksize kitFrameLive3, jkring-item kriGiftOpen | review/picker-dom b4eae887 | KIT_REQUESTS K-LIST-PAGE + K-RING-ALL; KK62 «KIT OK picker-dom b4eae887» (conditional on review/kk62) | claims PICKER-DOM worker NaqBfa98.
KIT CHECK: reuses kitRingItem §104.4, §23 pager classes (.kpkpg/.kpkpn), kitItem qty badge, kitLockWhy, the real j3 showModal draw. kit-std-scan not run this round (the FAIL below is decisive; run on r6).
Note: reviewed early on the head the kit keeper signed (b4eae887), before the worker's «SẴN SÀNG KIỂM» message, so the worker does not spend its 45-min gates on a build that fails the r4 items. review/kk62 does not exist on origin yet → the KK62 trial merge («pager not under Chọn») is for r6.

## What I ran (LIVE = /home/user/wt/live 8330e8b8, branch = b4eae887, both assembled; s7 save ls-b2928-inv1437, S.inv sliced, __kriOff=1, #klife hidden)
| check | result |
|---|---|
| picker-dom-frames.js 5,6,7,10,11,12,30 (LIVE vs branch) | 28/28 rows same per device, incl. giftto p2. **But the probe is blind here**: on 8330e8b8 (live-bugs: only givable pieces are tiles) giftpick / plantpick have 0 entries on s7 and tsgiftpick 0–2 (no grid, no pager), so only giftto is really tested; and the probe reads classes once per N in ONE page, so the LIVE row for N=5 caught `kdtx`, which LIVE never shows when the dialog is opened fresh (timeline below) |
| frame timeline, giftto, chest 5, class sampled every 1 s for 16 s, then one page turn + 10 s; 2 runs per device (own script) | LIVE: `----------------` (no `kdtx`) on Fold and iPad, both runs. Branch: Fold run0 `----------------│TTTTTTTTTT`, Fold run1 `TTTTTTTTTTTTTTTT│TTTTTTTTTT`, iPad both runs `----------------│TTTTTTTTTT` (T = `.dlg.kdtx`) |
| own shots giftto, chest 5 and 30, p1 + p2 (7–8 s settle) | see FAIL 1 / 2 |

## FAIL list (for the worker)
1. **WITHDRAWN (reviewer error, 27/11 ~23:15Z; worker NbCQ7oVj's note checked).** My LIVE timeline opened «Dâng quà» ~4 s after boot, before the event-art manifest answered, so LIVE had no picture and no `kdtx`. Re-run with 40 s after boot (/home/user/wt/rv5-tools/tl40.js), chest 5: LIVE 8330e8b8 Fold `TTTTTTTTTTTTTTTT`, iPad `TTTTTTTTTTTTTTTT`; branch b4eae887 Fold and iPad `TTTTTTTTTTTTTTTT│TTTTTTTTTT`. LIVE takes `kdtx` too, and the branch keeps it on page 1 and page 2, so the frame = LIVE and does not flip. r4 FAIL 1 = **FIXED**. Still asked for: picker-dom-frames.js with a fresh page per (N, picker) + a settled art manifest + givable chests for giftpick / plantpick / tsgiftpick (the worker reports a timeline `--cmp` gate in r6).
2. **r4 FAIL 2 still open — half row under the sticky pager (KIT §23 «no inner scroll, no half row»).** In the `kdtx` frame (branch chest 5 after a turn, and chest 30 on both devices, where LIVE also has `kdtx`): the page scroller is `.opts` 178 px high, the page holds 1 row of 5, and the sticky `.kippg` sits ON that row: measured `pagerOverTiles 5`, `full 0` (not one whole tile in view; captions cut after the first line, the description line hidden), then «Kéo xuống». LIVE chest 30 in the same `kdtx` frame shows its grid scroller 375 px with 10 whole tiles. The new KIT.md text writes the fault into the rule («a box shorter than one row + pager: it sits over the row's last line») — that IS a half row; §23 does not allow it and law 14 does not let a branch rewrite §23 by itself. Fix: rows per page = whole rows that fit WITH the pager (the pager never covers a tile); if not even one row + pager fits, the frame must give the page room (KK / MAIN ruling in KIT.md via the kit keeper, not this branch). After item 1, re-measure: in LIVE's frame (no `kdtx`) chest 5 shows 5 whole tiles + pager in view (Fold 7 s shot, iPad p1) — that part is right.
3. Then the full r5 gate set on the new sha (one at a time): picker-dom.js Fold + iPad, picker-dom-ring.js, picker-dom-frames.js (fixed as in 1), scan, kit-std-scan (LIVE baseline 38), quickcheck --runs 5 vs LIVE, coop-e2e (expect 143/143 now that coop-clear is LIVE), and the trial merge with review/kk62 (pager not under «Chọn», Fold + iPad) once it exists.

Passed / noted: FF of LIVE 8330e8b8 (merge 9e15357c resolved jgpick with LIVE's stack rule inside kipList); kszOptN3 = what LIVE keeps (stack twins = one tile + non-item options except «Thôi»); first-draw frame classes = LIVE on every (N, picker) the probe reaches; pager look (§23 classes, «trang N/M», no count; law 7 OK); BAL.kip.rows / settle in jbal2 (law 4). Not this branch: LIVE itself shows the banner + lost question on Fold for chest 30 (`kdtx`): MAIN / KK (law 10 big picture while content scrolls).
Landing still needs: r6 PASS + KK62 «KIT OK» re-sign on the new sha (+ review/kk62 landing with it) and K-RING-ALL (kit keeper).
Shots / probes: reviewer scratch /home/user/wt/rv5-out (sh, sh2, sh3; timeline script /home/user/wt/rv5-tools/tl.js), none in git. CDN img/_review/picker-dom/ left as is.

---
# HANDOVER (BIG rv session_01D3E3NYyRD1VLRz6WpXYyyZ, depth 3, START_CTX ~3 %, rolled at ~23 % on 28/11 ~03:05Z before the r6 review: not enough room left under the 28 % trigger)
State: r1–r4 FAIL · **r5 FAIL b4eae887** (item 1 WITHDRAWN = reviewer timing error, r4 FAIL 1 FIXED; item 2 pager over the only row). Worker **session_01D3E3NbCQ7oVjuAApvioMxj** sent «SẴN SÀNG KIỂM **0af1c365**» (head 18716f4c = + report «r5b»; FF of LIVE **18003079**) + kk62 trial merge **review/picker-dom-kk62 24b9b2fb**. Foreman D = session_01D3E3NWw6WAa9Cp9Qzux6pF (depth 8 limit; check FOREMAN_D_STATUS.md tail).
Worker claims: item 2 → `.kipw.kipshort` puts the pager UNDER the row (never over a tile), KIT.md line in place, K-PICK-SHORT filed (KK/MAIN: box shorter than 1 row + pager). Gates: picker-dom-frames.js timeline `--cmp live.json branch.json` 56/56 = LIVE; picker-dom.js 35/35 Fold + 35/35 iPad; ring 26/26 (LIVE has no ring cap now, KK59); scan PASS; kit-std 38 = LIVE; quickcheck PASS (G4 q-softlock alone: branch PASS, LIVE 5fb13d60 FAIL 1); coop-e2e branch 139 + 141/143 vs LIVE 140/143. kk62 trial: real jkring-item conflict resolved; ring 26/26; kit-pick-go 8/10 (grid_plant «pager under confirm 8 px» = the K-PICK-SHORT box). Videos CDN img/_review/picker-dom/r5b-{fold,ipad}-{grid,ring}.mp4.
r6 CHECKLIST: (1) FF of current LIVE; (2) item 2: own Fold + iPad shots of «Dâng quà» chest 5 and 30, p1 + p2, opened ≥ 40 s after boot (the event-art manifest must have answered, else LIVE shows no picture/`kdtx` — my r5 mistake): pager never covers a tile, whole rows; my scripts are container-local (lost): rebuild from picker-dom-frames.js setup + `#klife{display:none}` + __kriOff=1; measure tiles fully inside the scroller vs `.kippg` rect; (3) read the kipshort diff + KIT.md 28.13i text (no «sits over the row» wording left; a short box is K-PICK-SHORT for KK/MAIN, not a branch rule); (4) re-run the worker's timeline frames gate on LIVE + branch yourself (fresh page per N? givable chests for giftpick / plantpick / tsgiftpick?), picker-dom.js one device (~45 min, alone), ring, scan; quickcheck + coop on judgement (coop: compare FAIL rows LIVE vs branch); (5) kk62 trial merge 24b9b2fb: read the jkring-item conflict resolution, pager not under «Chọn» on Fold + iPad (8 px case = K-PICK-SHORT: judge, it needs KK/MAIN ruling, not a branch FAIL unless the branch causes it); (6) look at the r5b videos; (7) landing needs KK62 «KIT OK» re-signed on the final sha + review/kk62 landing with it. Write «ROUND 6» here; verdict + STATUS line → Foreman D, FAIL list → worker.

---
# ROUND 6 — review of 262b96c9 (head c6f5fe99 = + report; merged LIVE 5ad52416) — verdict: FAIL (re-merge on LIVE 22afefb4 + 1 item + 1 gate)
Reviewer session_01D3E3NaYpAhzstiZfX5vPJ8 (successor of NYyRD1VL; depth 4, START_CTX ~4 % own estimate), for Foreman D (ROOT session_01964izEUYzmixcs6Yg5ZXsE). Worker session_01D3E3NbX23GuX6C2mFqFqxL.
PRIORITY #1 CHECK: OD 3 ('Biếu quà làm lành' / inv-stack) | main 22afefb4 jk4 kitDlgText (+ KK61 K-PICK-FOLD-BAND `--kdroom`), jksize K-XL-GROW-SAME, jkhand R14, jkring-item KK62/KIT-KRI-XL/K-RING-QTY, jgpick K-PICK-PAGER-GO, §56.34 K-CUE-FOOT | review/picker-dom 262b96c9 · review/picker-dom-kk63 ada0d065 · review/kk63 8df18700 (now IN LIVE) | KIT_REQUESTS K-LIST-PAGE + K-RING-ALL + K-PICK-SHORT (ruled (a) by KK63 27/11 23:45Z) | claims PICKER-DOM worker NbX23GuX.
KIT CHECK: reuses jk4 kitDlgText (text cap .kdtx), jksize kitFrameLive3 / kszPicStep3, §23 pager classes (.kpkpg/.kpkpn), kitItem grade chip, kitLockWhy, kitRingItem §104.4. kit-std-scan not re-run by me (worker: 38 = LIVE); re-run on the merged sha.

## What I ran (branch = 262b96c9 assembled; LIVE = 22afefb4 assembled; s7 save, __kriOff=1, #klife hidden, dialogs opened after the event-art manifest answered + 5 s)
| check | result |
|---|---|
| FF of LIVE | **NO** — LIVE moved 5ad52416 → 22afefb4 (55 build files). Trial merge: real conflicts in jk4 (kitDlgText vs KK61 `--kdroom`), jksize (K-XL-GROW-SAME kv2 kgrow), jkhand (R14 kitHandWants), jkring-item (kriGiftOpen: live `optB` lookup, K-RING-QTY qty, receiver name), jgpick (K-PICK-PAGER-GO `--kipgoh` + pager rule), KIT_REQUESTS, index/sw. ada0d065 (kk63 trial) still conflicts in jkhand / jkring-item / jksize |
| K-PICK-SHORT (a) code | built as ruled, in the shared fit: jk4 `kitOptNeed` (row + pager + sticky confirm) + `kitDlgText` step 1 no big picture (.kdnopic) / step 2 text cap; jksize live frame `kitPickStep3` after every lay + §56.6 step; stepped state kept per dialog + viewport (no flip); `.kipshort` (d) only after that. KIT.md 28.13i PAGES text matches (no «sits over the row» wording left) |
| pick-short-scan.js on 262b96c9 (own run) | **PASS 38/38** (= worker) |
| own shots + geometry, «Dâng quà» chest 5 + 30, p1 + p2, Fold + iPad | branch: `.kdnopic`, box 399, 5/5 whole tiles, pager in view, 0 tiles under pager or confirm, question + line kept, same frame p1 → p2. LIVE 22afefb4: iPad box 178, 0 whole tiles, confirm over 5 tiles (the fault this fixes); Fold now a banner + 1 row (K-PICK-FOLD-BAND) |
| «Biếu quà» (tsgiftpick it) chest 5 + 30 | iPad stepped (box 391, 1/1 whole); Fold not stepped (box 451 holds it) = rule |
| kit-pick-go (worker, kk63 trial) | 0 FAIL but **Fold grid_dangtha SKIP** (picker did not open) = 9/10 tested |
| laws | 4 (BAL.kip) · 7 («trang N/M», no count / %) · 9 (one shared rule, KK63 ruling) · 10 (picture only when the content fits — this IS law 10) · 11 (family scan 8 pickers × 3 saves × 2 devices) · 6c (ring lists kipList) — OK |

## FAIL list (for the worker)
1. **Merge LIVE 22afefb4** (not FF; conflicts above). Reuse your kk62/kk63 resolution (ada0d065) and add LIVE's newer parts: jksize K-XL-GROW-SAME (kv2 keeps kgrow), jkhand R14 (door / tabdoor pickers never a hand), jkring-item `optB` live lookup + K-RING-QTY qty + KK62 receiver name, together with your kipList / undrawn-act path. **ONE cue rule:** LIVE now has §56.34 K-CUE-FOOT (`kscFoot`, «Kéo xuống» rides above the sticky footer stack); your `kipCueLift` does the same job → keep one (LIVE's if it covers the pick box; else KK rules), law 9/14. **Re-measure on LIVE's K-PICK-FOLD-BAND** (Fold `kdtx` = stacked band, `--kdroom`): the step-down must still give row + pager, and must keep LIVE's frame where LIVE's box already holds it.
2. **Grade chip over the confirm (law 11 «nothing covers the confirm»).** On the first view of «Dâng quà» (Fold chest 5 p1; iPad chest 30 p2) the detail card's kitItem grade chip `.kgchip` (position absolute, z-index 3) paints over the sticky «Dâng» `.kipgo` (z-index 2): measured Fold chip 764–778 px inside the button 735–776 px; visible «Thường» tag on the button in both shots. LIVE's first view does not show it (its detail is far below). Fix for the family: the sticky confirm (and the sticky pager) stand above every item chip / badge inside a pick box (all kipOn dialogs; also tile chips scrolled under them), with KK sign-off (kit part), scan line added to pick-short-scan or picker-dom.js (no tile / detail element painted over `.kipgo` / `.kippg`).
3. **kit-pick-go: Fold grid_dangtha SKIP** → make it open (10/10 tested, 0 pager FAIL).
4. Then on the merged sha, one at a time: pick-short-scan (before = LIVE 22afefb4), picker-dom-frames (documented stepped rule), picker-dom.js Fold + iPad, picker-dom-ring.js, picker-dom-scan.js, REPORT_ONLY kit-std-scan (LIVE baseline), quickcheck --runs 5, coop-e2e (vs LIVE), kit-pick-go. LIVE page is now 20.68 MB (> 20.65 MB route.fulfill cliff): use the HARNESS-BIGPAGE serve (dev/test/lib/bigpage.js) where a test fulfills.

Landing needs: r7 PASS + KIT OK from the CURRENT kit keeper on the final sha (KK63 send_message «not found»; ask MAIN 188 who holds the kit now). review/kk63 is already in LIVE, so no separate kk63 landing condition remains.
Shots / probes: reviewer scratch /home/user/wt/rv6-out (sh/, pss-br.json), tools /home/user/wt/rv6-tools (shot.js, badge2.js); none in git. CDN img/_review/picker-dom/ left as is.

## r7 PRE-READ (rv NaYpAhzs, 28/11 ~11:10Z; not a verdict — worker r7 NZzwWSLs rolled, r7b not opened yet, no SSK)
review/picker-dom 1cc1ef22 (code 8365bddd): merged LIVE 22afefb4. LIVE is now **aecbc267** → trial merge 1cc1ef22 + aecbc267 conflicts ONLY in index.html / sw.js (rebuild). Code read: R6 item 1 cue rule = LIVE §56.34 kscFoot (kipCueLift gone) ✓; R6 item 2 = `isolation:isolate` on every non-sticky part of the pick box (.kipw children except .kipgo/.kippg, other .opts.kiphas children except .kscue) so chips/badges cannot paint over the sticky confirm/pager — family-wide, right approach ✓ (verify with my badge probe /home/user/wt/rv6-tools/badge2.js on the merged sha); new K-PICK-TOP kipLift (person column scrolls up by the shortfall, re-read 120/400/1000/2000 ms) — check no visible jump / scroll fight on Fold + iPad «Cài đồ»; KIT.md + KIT_REQUESTS rows need KK sign-off. Open per worker: kit-pick-go 1 SKIP per run (R6 item 3), coop, videos, SSK.
r7b CHECKLIST: FF of current LIVE; pick-short-scan (own run) 38/38; own shots Dâng quà chest 5/30 p1+p2 (/home/user/wt/rv6-tools/shot.js <root> <tag>) + badge2.js = no chip over «Dâng»; «Cài đồ» person column Fold+iPad (kipLift); kit-pick-go 10/10 no SKIP; read the worker's picker-dom.js / ring / kit-std / quickcheck / coop numbers vs LIVE; KIT OK from the current kit keeper on the final sha.

# ROUND r7b — review of 4751fff6 (code b6bf9b91) → 9a998175 (-l2, + LIVE 6e12f22e) → LAND sha **2cece69e** — verdict: PASS
Reviewer session_01964izCV9AozA9BcDFaCR5t (BIG rv, opus; START_CTX ~3 % own estimate), for Foreman D (c3 01964izCYECm → c4 01964izEuYfY → c5 01964izBykqU). Worker PICKER-DOM r7b session_01964izDkvUdYYDS6SEywY8e.
PRIORITY #1 CHECK: OD picker-dom rounds R1–R6 + r7 pre-read (this file) | main LIVE b6d0d649 → 6e12f22e → **dfb37c08** (kk81-kriring in LIVE: jkring-item KRI_MH / kriLive) | review/picker-dom 4751fff6 · review/picker-dom-l2 9a998175 · review/f-giftpick-rv2 b9ca3d13 (same kip* family, F) | claims PICKER-DOM (Foreman D) · KIT OK KK83 MAIN_STATUS 28/11 23:50Z (with a condition, below).
KIT CHECK: reuses kitRingItem §104.4 (kriGiftOpen, kk81 kriMH / kriLive), kipList / kipSelect (KIT 28.13i), §23 pager (.kpkpg/.kpkpn), jk4 kitDlgText / kitOptNeed, jksize kitPickStep3, §56.34 kscFoot, kitItem grade chip; no new display part. dev/kit/KIT_CHECKLIST.md. kit-std-scan REPORT_ONLY Fold + iPad: **FAIL 16 (2 rules) = LIVE 16**.

## Code read
- jkring-item.js merge with kk81-kriring (the real conflict): ONE shared ring. LIVE's `kriMH` hold + `kriLive` stale-layer check are kept verbatim; the branch adds only its picker-dom parts: ring items = `kipList` (whole chest, ×N from kipList, law 6c), undrawn card → `kipSelect` then live `optB`, `why()` for undrawn cards via kitLockWhy, and the r7b onClose guard (`if(KRI_DLG&&KRI_DLG!==m)return`). No private ring copy (grep: every kri*/KRI_* symbol in the diff is in jkring-item.js) — law 9 OK.
- r7b real bug (stale gift ring shut the next picker): own sequence probe (/home/user/wt/rv7b-tools/ringseq.js, s7 chest 30, Fold + iPad): «Tặng quà» ring open → its dialog leaves the queue → «Dâng quà» shown → showModal ×2 → give through the ring → «Biếu quà» ring. **LIVE b6d0d649: the new dialog shows UNDER the ring (kri-hide off), the first re-show SHUTS «Dâng quà» (Q → «Điều mới trong cung»), the give returns "close" with nothing given.** Branch: ring giftto live, dialog hidden through both re-shows, the give moves the piece (chest 105 → 104; kipList 68 → qsum 1350 → 1349), next picker opens its own ring with the dialog hidden. Looked at the shots (Fold + iPad).
- j3 kipOnly draw + cancel index once per draw; jkhand kszOptN3 count; jbal2 BAL.kip {rows, settle} (law 4); K-PICK-TOP `isolation:isolate`; kipLift. Player words: «trang N/M», «Trang trước», «Chưa được», «Thiếu bạc», odds words only, no % (law 7).

## KK83 KIT OK condition — fixed by me (small fault)
KK83 (23:50Z) signed KIT OK for K-PICK-SHORT (a) + K-PICK-TOP **on condition** that kipLift's re-reads (120/400/1000/2000 ms) stop once she scrolls / touches the column herself, + a KIT.md 28.13i line; «RV checks it». 4751fff6 / 9a998175 had no such guard. Fixed on **review/picker-dom-rv 0a2a067a**: `KIP_LIFT_OFF` (WeakSet per dialog) set only by a trusted wheel / touch / pointer / key on #modal; every re-read checks it; KIT.md 28.13i line written in place. Gate **dev/test/kip-lift-guard.js**: no input 5 re-reads (lift kept), after her wheel 1 — PASS 4/4 Fold + iPad; 9a998175 = 5/5 on the wheel case (positive control FAIL).
Then **2cece69e** = 0a2a067a + merge LIVE dfb37c08 (LC39 unit K kk82-kem-either, j25/j63/j87/jk2b; no picker file): built files only; index.html = LIVE's with the merged body spliced in, sw.js = LIVE's (CDN 403 here). **The lander rebuilds index.html / sw.js on LIVE.**

## Gates (this box: CDN host + api.cloudflare.com 403 → no pictures, the §97 veil stays up, «no pic» on both builds)
| gate | sha | result |
|---|---|---|
| undef-scan | b6bf9b91 / 2cece69e | FAIL 1 (`BLG`) = LIVE FAIL 1 (same identifier) |
| one-core-guard | b6bf9b91 / 2cece69e | PASS |
| picker-dom-scan | b6bf9b91 / 2cece69e | PASS (LIVE FAIL 4) |
| picker-dom.js Fold + iPad | b6bf9b91 · 0a2a067a · 2cece69e | PASS 70/70 · 70/70 · 70/70 |
| picker-dom-ring.js | b6bf9b91 · 0a2a067a · 2cece69e | 26/26 · 26/26 · 26/26 |
| pick-short-scan (LIVE b6d0d649 json vs branch) | b6bf9b91 · 0a2a067a · 2cece69e | **LIVE FAIL 11 → PASS 38/38** · 38/38 · 38/38 (LIVE FAILs = paint over the sticky confirm: kgchip / kitem / kinlpic / kitb / kshg, «Dâng quà» + «Biếu quà · đồ») |
| kit-pick-go full (y05, Fold + iPad) | b6bf9b91 · 0a2a067a | 42 cases 0 FAIL 0 SKIP · 42 / 0 / 0 |
| picker-dom-frames 5–12, 30 × 4 pickers × Fold + iPad vs LIVE b6d0d649 | b6bf9b91 | **PASS 56/56** (every sample p1 + p2 = LIVE settled frame or the K-PICK-SHORT (a) stepped frame; pagerOverTiles 0 on every row) |
| kk78-kri-ring (kk81 gate) | b6bf9b91 vs LIVE | as shipped: FAIL 14 on BOTH (every FAIL = the §97 veil `kscrv` on top: CDN 403; identical rows). With the veil hidden by CSS (local copy, not committed): **ALL OK on both** |
| kri-one-row | b6bf9b91 / LIVE | PASS 4 receivers both |
| kip-lift-guard (new) | 0a2a067a · 2cece69e | PASS 4/4 · 4/4 (9a998175 FAIL) |
| kk82-kem-either (LIVE dfb37c08 gate) | 2cece69e | KK82-KEM-EITHER ALL OK (Fold + iPad) |
| kit-std-scan REPORT_ONLY | b6bf9b91 | FAIL 16 = LIVE 16 |
| quickcheck part 2 (node dev/tools/quickcheck.js, --runs 5, old = LIVE b6d0d649 index.html) | b6bf9b91 | **QUICKCHECK PASS**: open 2451 ms, old save ok, perf new/live render 323/327, tab 671/655, buổi 2161/1969, tasks>200 49/48 (part 1 rebuild not possible: CDN) |
| coop-e2e COOP_WEEKS=2, local wrangler :8799 | b6bf9b91 vs LIVE b6d0d649 (shared CPU) | branch **113/118**, LIVE **111/118**: same families on both (4× «same Thái hậu picture» = empty faces, CDN; host-lag «same world»; LIVE + R10RV maid names). Worker alone on a quiet box: 114/118 = LIVE 114/118 |

## Own shots (Fold 755x1000 + iPad 1180x820; s7, chest 5 and 30; p1 + p2; looked 3×)
«Dâng quà» (giftto): box 399, 5/5 whole tiles, pager «trang 1/9 → 2/9» (chest 30: 1/14 → 2/14) in view, 0 tiles under the pager / confirm, nothing painted over «Dâng». «Tặng quà» (giftpick): box 478, 6/6 whole (2 rows of 3), pager in view, 0 under, 0 paint. «Biếu quà» (tsgiftpick it): 1 givable piece (×3), no pager (one row), 0 under. 0 page errors, no % on any. (Dialog titles in my shots are my harness' pid labels, not game text. The «Kéo xuống» chip above the pager is LIVE §56.34 for the detail card below the grid.)

## Overlap with F (Foreman D ask): trial merge picker-dom 4751fff6 + review/f-giftpick-rv2 b9ca3d13
Built-only conflicts (index.html / sw.js); sources merge clean (jgpick adds kipUsable / kipCanPick next to the paging code; jgift / jts openers call kipUsable — it reads PEND options = every option, so paging does not change its count). On the merge: giftpick-gate-scan **PASS 50/50 iPad + 50/50 Fold**; picker-dom **70/70**; ring **26/26**; giftpick-rt 1/4 FAIL, then 2/4 FAIL, then **4/4 PASS** — and F's own b9ca3d13 alone gave 2/4 FAIL here → real-tap load/seed flake on this box, not a clash. twotap-root-scan needs a checkpoint json (F's own gate; not run). Verdict: **no clash; both behaviours kept**; whichever lands second takes a built-only re-merge.

## Laws touched
4 (BAL.kip; no typed number; one-core PASS) · 6c (ring = kipList whole chest with ×N; give moves the piece, nothing lost — probe chest 105 → 104, qsum −1) · 7 (wording) · 9 (one shared ring + one kit pager rule; KK83 KIT OK) · 10 (K-PICK-SHORT (a) picture step-down, KK63 ruling) · 11 (family: pss 8 pickers × 3 saves × 2 devices; kit-pick-go 42; kip-lift-guard) · 12 (Fold + iPad first) · 14 (KIT.md lines in place). Earlier rounds' FAIL items stay fixed: R1 on-demand card = real draw (picker-dom-scan), R2/R4/R5 whole rows / pager never over a tile (frames + shots: 0 under), R6 grade chip over the confirm (pss paint 0), R6 kit-pick-go SKIP (0 SKIP).

## Verdict
**PASS 2cece69e (FF from LIVE dfb37c08)** — review/picker-dom-rv. Lander: rebuild index.html / sw.js (offline splice here, CDN 403). KIT OK: KK83 23:50Z (MAIN_STATUS) + its condition met by 0a2a067a. Left for a CDN box (not blocking): the K-PICK-SHORT (a) picture step-down with real pictures; re-record the 4 picker-dom videos.
Tools / shots container-local (/home/user/wt/rv7b-tools, /home/user/wt/rv7b-out); none in git; no CDN review folder used (upload 403).
