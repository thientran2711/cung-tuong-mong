# SCROLL-KEEP — report (worker for MAIN 202)
START_CTX ~4 %. Branch review/scroll-keep, base LIVE be5d963e (merge-base holds, 0 LIVE files deleted). No PR, main untouched.

PRIORITY #1 CHECK: OD grep giựt / cuộn / scroll → no ruling on this bug | main: j6.js panelScrollKeep (oi-render keeper, reused + extended), jk3.js:529 k3CatTabs setTimeout, j39 porOf PORK + kitRenderSoon, j59 5 s watch (FIG-NEVER-GREY c915d2dd) | review/*: none on scroll keep | claims: VEIL-FREEZE (flicker under veil, kemo seal loop): not touched here.

Owner 29/11 18:12Z, iPad 1180x820: «Bên tab hành sự tôi đang kéo xuống xem mấy nút ở dưới thì cứ bị giựt ngược lên hàng đầu lại».

## A. ROOT (measured: dev/test/scroll-keep-probe.js, scroll-keep.js)
1. Every full render() could move #panel's scroll, on LIVE 64444069 and be5d963e (it is older than FIG-NEVER-GREY). renderPanel → jk3.js:529 ran k3CatTabs in setTimeout 0. That is the Hành sự chip row plus the category filter. So at render end the list stood UNFILTERED and without its row. panelScrollKeep set the kept scrollTop ONCE at that moment. In the next task the filter hid the cards and the row was put in. The panel was short for a moment, the scroll was clamped, and it stayed there. Measured on LIVE, seeded life, filter «Nghỉ ngơi»: bottom 205 → 0 on iPad and 57 → 0 on Fold, on every render (= «lên hàng đầu»). Long lists lost about 47–600 px. The chip rows (Hành sự, Tư trang, Sổ ghi) lost their sideways scroll on every render.
2. What made renders while she scrolled: picture landings. j39 porOf: a portrait that loads → kitRenderSoon(250) = full render(). After FIG-NEVER-GREY, a failed portrait is asked again every 60 s, so on a slow line the portraits land one by one = one render (and one jump) each. A render's innerHTML also kills iOS momentum.
3. j59 5 s watch: not the jumper. It never calls render(), only j59sched → stage j59lay. It does not run for people with no art (j59want ""). It did re-lay every 5 s while the same set of figures stayed missing.

## B. FIX (no player-visible text)
- jk3.js: k3CatTabs also runs in the same task as the render (renderAfter "k3cat", before the scroll is set again). The setTimeout 0 is kept as an idempotent safety net. The list never stands unfiltered or short any more.
- j6.js (LAW 11, one keeper for every scroller):
  - skHold sets a kept place again for 1.5 s (rAF ×2, 150/400/800/1500 ms) while the content grows back. A row drawn only later is found again by its path. It stops at once on her touch / wheel / pointer / key, and on any explicit write by other code to a different place. Writes are stamped: scrollTop/scrollLeft setters, scrollTo/scrollBy, and scrollIntoView only on the scrollers it really moved. Other keepers writing the SAME place do not stop it.
  - skSnap/skKeep in render(): keeps EVERY scroller she scrolled (any element that fired scroll: panel, .pcr/.pcl, card lists, hands, person lists, logs, chip rows, dialog #mb, stage strips). Each is found by tag.firstClass/index path under the nearest id. Panel ones are kept only on the same tab + page, dialog ones only for the same Q[0].
  - panelScrollKeep now uses skHold. skBusy = she touched in the last 1.5 s or scrolled in the last 0.7 s.
- j39.js (a): a landing portrait swaps into the <img>s showing its own stand-in face, IN PLACE (porLand): 0 renders. If the stand-in is shared by 2+ portraits (a generated data: face), we cannot know whose <img> it is, so that landing keeps the old render. kitRenderSoon (every picture-landing caller: j39, j73, jimg, jfigx, j61) waits until she is still (skBusy).
- j59.js (b): the watch re-lays only when the set of people missing their figure CHANGED, or once a minute. Never for people with no art.
- j38.js: the map's own stored position (__mapPos2) is held by skHold while the map is still narrow.

## C. TESTS (Fold 755x1000 + iPad 1180x820)
| test | fix 805d1135+ | LIVE be5d963e |
|---|---|---|
| scroll-keep.js A: every Hành sự filter list at the bottom × 3 render() | PASS both | FAIL (205→0 iPad, 57→0 Fold) |
| B: 10–24 portraits fail, re-ask due, land → renders | PASS: 0 renders with own stand-in; 1 only for a shared data: stand-in; scroll unchanged | 1 render per landing batch |
| C: 180 s flaky fig/por (50 % abort) at the bottom | PASS: 0 jumps, lay ≤ 2 | 0 jumps (no landing then) |
| D: her wheel up right after a render is not fought | PASS | PASS |
| scroll-keep-scan.js every tab × sub-tab, every scroller, 2 render() | iPad 21/21 kept; Fold 81/83 kept | iPad 10/20 MOVED (chip rows → 0); Fold 6–7 MOVED |
| fig-never-grey.js (BUOI=20) / fig-never-grey-sw.js | PASS / PASS 9/9 | — |
Scan table, iPad, fix (excerpt): act panel 6490→6490 kept; act chip row 296→296 kept (LIVE →0); inv chip row 300→300 (LIVE →0); log chip rows 1395→1395 and 108→108 (LIVE →0); all panels kept.

## D. NOT DONE / OPEN
- Fold, map tab (go) div.mapsc scrollLeft 263 → 16, the same on LIVE. The map has its own keeper (j38 __mapPos2 + its fit centring). The scan sets the scroll with a synthetic event, not a real pan, so this may be a scan artefact. Not proved.
- Fold, act chip row once 0 → 126 (moved RIGHT, the selected chip brought into view by design?): seen in 1 of 3 scans.
- A shared data: stand-in face still makes ONE idle render on landing. It waits for a still moment and the scroll is kept, so no jump.
- No real iPad / iOS momentum test (headless Chromium only).
- Rollover: not needed (context well under START + 25 %).

## E. ROUND 2 — review/scroll-keep2 (RV-202 PASS on 805d1135 with follow-up: div.pctabs sideways reset iPad + Fold; Fold Dư đồ div.mapsc; scan must exit 0)
Branch review/scroll-keep2 = 805d1135 + c0f906dd (jk3 k3CatTabs in the render task, skHold re-find + same-place writes, report) + 1b16a4bd:
- j38 mapFit: the «pre» fit inside a render laid out at the wrong zoom (Fold 1.80 vs 1.28). It re-centred and STORED that key, so the real fit right after found a key mismatch and centred again (263 → 16, traced with a scrollLeft setter stack). Now, with the same place + spot, the pre fit restores her pan and stores neither key nor position.
- jpane kitPane: a chip row moved into the pane bar keeps its scrollLeft (a DOM move resets it to 0).
- j6 skHold: one more re-apply at 2.5 s (a slow or loaded device builds the chip row late).
Results (sequential runs; with 4 browsers in parallel 1 of 4 iPad scans once showed the act chip row 296→66 under CPU load):
| test | result |
|---|---|
| scroll-keep-scan.js iPad 1180x820 ×3 | 25/25, 25/25, 25/25 kept (exit 0) |
| scroll-keep-scan.js Fold 755x1000 | 87/87 kept (exit 0); map 263→263 |
| scroll-keep.js A/B/C(60 s)/D Fold + iPad | PASS |
| fig-never-grey.js (BUOI=20) / -sw.js | PASS / PASS |

## F. LC46 long-task note (day life longTasks200 > 72 in 1 of 3 runs after scroll-keep went LIVE)
- jk3: dropped the redundant setTimeout(k3CatTabs,0). It was a second full pass per redraw. k3CatTabs already runs in the render task, and the panel MutationObserver still re-runs it.
- quickcheck new (scroll-keep2 + this) vs LIVE b27055c1 (iPad, CPU ×perfgate, 3 runs, all 3 day lives): tasks > 200 ms median 67 vs LIVE 81 (runs 67/67/82 vs LIVE 73/80/…). render 409/366 ms, tab 720/827 ms, buổi 2655/2249 ms. Verdict FAIL only on the absolute day ceiling 72. The LIVE runs break it too (73, 80), so it is not new to this branch. The day-life count is noisy: LC46 also saw f7dca011 at 65/35/68.
- Not measured: whether 805d1135 itself raised the count vs f7dca011. It would need a quickcheck against f7dca011 (~15 min).
- After the change: scroll-keep.js A PASS both devices; scroll-keep-scan iPad 25/25, Fold 83/83 (exit 0).
