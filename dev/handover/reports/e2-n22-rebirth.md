# e2-n22-rebirth — N22 unit (3) D: fast rebirth + «Đã gặp» page (E2-N22-REBIRTH session_01DgYSWq8Cxn4qnXnkRfyoub)
START_CTX ~4 % (get_session reads 0; own estimate) · depth 3 · branch review/e2-n22-rebirth (from LIVE 3edaeb16)
PRIORITY #1 CHECK: OD L2469–2482 + brief e2-n22.md (owner 21:00Z «D fast rebirth (one tap end card → identity card, skip seen intro) + «Đã gặp N lần» page with Phúc duyên milestones; KEEP the −30 early-quit») | main: end card j32.js:60 `btn:"Chuyển kiếp",onClose:start`; identity card j52.js nlCard/nlAccept; Luân hồi roulette jk2b.js:854–913 (kitRoulette wraps nlCard); Tiền truyện panels joi.js:126–135 (4 panels direct road, 3 home road) on jentry.js:114; klife picture gate jload.js:301; −30 rule jkiep.js:9 KIEP.pen; Phúc duyên j52 PD_V/PD_END/pdAdd; Sổ luân hồi j32 pastHTML (+ j52 balance line, jge geBookHTML Thiên mệnh, j97 rare book, jcol Bộ sưu tập); life count jge geLifeNo = lifeLog().length (lifeLog capped at 40) | review/*: review/trungsinh-story abc229b2 (research only, no code for D) | claims: none on rebirth.
KIT CHECK: reuses rows67/kitRows (Sổ luân hồi sections, same as geBookHTML / jcol), h3 section head of pastHTML, the j52 `.pdend` end-card line; no new part.

## What LIVE does today (measured, real taps, Fold 755x1000, LIVE 3edaeb16)
death → ink scene «… · Mở Sổ luân hồi» (1 tap, before the end card) → END CARD «Chuyển kiếp» (1) → [klife picture gate «Sửa soạn nhập cung», only while pictures load: «Vào cung ngay»] → LUÂN HỒI roulette «Tiếp» → shuffle → pick a card → «Xem thân phận» (3 taps, or «Bỏ qua» 1) → IDENTITY CARD «Nhận thân phận» (1) → Tiền truyện 1/4 «Tiếp theo» → 2/4 → 3/4 → 4/4 «Vào cung» (4) → selection day.
= end card → identity card: 2–4 taps + the roulette; identity card → selection: 5 taps, the same narration every life of that origin.

## Table: LIVE → after (unit D)
| # | What | LIVE | After |
|---|---|---|---|
| D1 | End card → identity card | «Chuyển kiếp» → roulette (≥1 tap) → identity card | «Chuyển kiếp» = ONE tap → identity card (the roulette is skipped on a rebirth from the end card once she has seen it; it stays on «Bắt đầu kiếp mới» from the title, and «Bỏ qua» stays there). The klife picture gate is a loading guard, not an intro: unchanged. Co-op rebirth unchanged. |
| D2 | Tiền truyện after «Nhận thân phận» | 4 narrated panels (home road 3) every life | Narration seen once for that origin (any earlier life on this device) → only the LAST panel stays (it holds the real info tiles: Xuất thân · Cao nhất kỳ này · Sắp qua · Xét theo, and the «Vào cung» gate) = 1 tap instead of 4. First life of an origin: unchanged. |
| D3 | «Đã gặp» page | none (Sổ luân hồi shows ≤40 lives, Thiên mệnh n/352, rare x/y) | New section «Đã gặp» at the top of Sổ luân hồi (title page + Nhật ký tab, same pastHTML): Kiếp đã khép lại N · Kiếp trọn N · Kết cục đã gặp x loại · one row per ending «<name> — Đã gặp N lần» (most met first, 12 rows + «còn N kết cục khác») · Mốc luân hồi rows (reached / next + Phúc duyên). kitRows only. A persistent tally «ctm-rbtally» (no 40 cap). |
| D4 | Milestones pay Phúc duyên | none | BAL.rb (law 4): lives trọn 5 / 10 / 25 / 50 → +10 / +20 / +35 / +50; distinct endings (reached in trọn lives) 8 / 16 / 32 → +10 / +20 / +35. Paid ONCE ever, at the ending that reaches it, one `.pdend` line on the end card «Mốc luân hồi «…»: +N Phúc duyên · Tổng …» + log line. Old books: the tally is seeded from Sổ luân hồi, milestones already passed are marked reached with no back pay (j52 «no back pay» precedent). |
| D5 | −30 early quit (jkiep KIEP.pen) | kiếp dở dang: lose this life's Phúc duyên, −30, no reroll | UNCHANGED (file not touched). A dở dang life counts in «Kiếp đã khép lại» and «Đã gặp» but NEVER toward a milestone (no «die fast for points», same spirit as jkiep). |
Files: new dev/build/jrebirth.js (last module in assemble.py list), BAL.rb in jbal2.js, j1.js STORE_LIFE + «ctm-rbtally» (save-fail warning). Not touched: j32 end card render (ENDCARD seat), jgecat/jge (CLOSURES seat), jkiep, j52 rates.
Tests: old save (LIVE save → new build: loads, tally seeded, no back pay), quickcheck, real taps Fold 755x1000 + iPad 1180x820 (end card → identity card = 1 tap; second life of a seen origin = 1 Tiền truyện panel; «Đã gặp» page shots), save-death-rebirth.js + coop-rebirth-end.js + newlife-leak.js.

## RESULT unit D — review/e2-n22-rebirth (on LIVE 3edaeb16)
Commits: 90cd591d (feature + family fix) · 6fbf44eb (milestone line placed under the Phúc duyên line) · 735e7a53 (test). Built (index.html + sw.js in the branch).
Files: dev/build/jrebirth.js (new, last in assemble.py), jbal2.js BAL.rb, j1.js STORE_LIFE + ctm-rbtally, family fix in j52 / jkiep / j69 / jdiff / jrank (one condition each), dev/test/rebirth-n22.js.

### Real taps (Fold 755x1000 + iPad 1180x820; shots looked at, kept in scratch, not committed)
| Step | LIVE | Branch |
|---|---|---|
| End card «Chuyển kiếp» → identity card | «Chuyển kiếp» + roulette (Tiếp, pick a card, Xem thân phận = 4 taps, or Bỏ qua) | **1 tap** (Fold life 3: «Chuyển kiếp» → identity card). When the new life's pictures are still downloading, the existing klife gate «Vào cung ngay» shows in between (loading guard, LIVE too, unchanged) |
| Tiền truyện, origin already met | 4 panels (4 taps) | **1 panel** («Tiền truyện · <origin>», tiles + «Vào cung») |
| Tiền truyện, new origin | 4 panels | 4 panels (unchanged) |
| «Đã gặp» page | — | Sổ luân hồi → section «Đã gặp»: Kiếp đã khép lại · Kiếp trọn · Kết cục đã gặp N loại · «<ending>» Đã gặp N lần · Mốc đã đạt · Mốc tới (x/y · +N Phúc duyên) · Ghi chú as the kit «!». Kit rows only, no overflow on both devices |
| Milestone on the end card | — | «Mốc luân hồi «Năm kiếp trọn»: +10 Phúc duyên · Tổng: N.» right under «Kiếp này được +N Phúc duyên…» |

### FAMILY FIX (law 11) — found while testing D: end-card hooks miss the end card on LIVE
Cause: j32 over() calls showModal(); jend's showModal hook (kesMark) renames the card's cls «end» → «end kes kes-<tone> kes-t-<type>» INSIDE over(). Every over() hook that looks for the card AFTER over() with `cls==="end"` finds nothing. Scan: `grep -n 'cls==="end"' dev/build/*.js` = 8 sites; 6 run after over() (broken), 2 (jkc.js:530, jkc2.js:449) filter Q BEFORE over() (fine, untouched).
| Site | LIVE (measured) | Branch |
|---|---|---|
| j52.js:82 ending Phúc duyên bonus (PD_END / PD_GOOD / +5) + «Kiếp này được +N Phúc duyên» line | NOT paid, no line (trọn life on LIVE: Phúc duyên 0 → 0) | paid + line (same life: 0 → 25 = +5 ending + 20 hard origin, j69) |
| jkiep.js:28 «Kiếp dở dang: … trừ thêm 30 …» line | missing (the −30 itself WAS applied, silently — law 3) | shown; −30 rule unchanged (KIEP.pen 30) |
| j69.js:43 hard-origin bonus line (+10 / +20) | missing (it reads the j52 line) | shown, paid |
| jdiff.js:68 difficulty multiplier on the end Phúc duyên | missing | applied |
| jrank.js:83, :89 «Bảng vàng» section on the end card | missing | shown (Công danh kiếp này · Thứ hạng) |
All 6 now find the card by the j32 mark `kend` (`x.kend||x.cls==="end"`). ENDCARD seat told (it owns the j32 render).

### Tests
- dev/test/rebirth-n22.js (Fold + iPad): C old book seeded / no back pay · A milestone paid once + end-card line · B dở dang counted, no milestone, −30 unchanged, «Kiếp dở dang» line now shown · D «Chuyển kiếp» → identity card with no roulette; title «Bắt đầu kiếp mới» keeps the roulette · E seen origin → 1 panel · F «Đã gặp» section kit rows, no overflow · no pageerror.
- dev/test/save-death-rebirth.js Fold + iPad: 6/6 PASS.
- dev/test/newlife-leak.js: FAIL 10, the SAME 10 lines on the LIVE build (KFP_MAP / KAK / J7I / kDlgFront …): pre-existing, not from this branch.
- Old save: quickcheck old-save step (LIVE save → branch) — see below.
- Found, not fixed (other owners): geLifeNo (jge «Kiếp thứ …» chip) = lifeLog().length, and lifeLog is capped at 40 → after 40 lives the chip stays «Kiếp thứ 41». The new tally ctm-rbtally has the true count (T.n) if jge wants it.

## UNIT (4) E — review/e2-n22-omen 2f8fb67a (from LIVE 3edaeb16): late-pregnancy omen line only, rates UNCHANGED
PRIORITY #1 CHECK: main: jgthai.js:143 pregnancy card «Hiểm sinh nở: <chanceLvl>» (only inside the card, tap 2, and chanceLvl words are not the law-7 ladder); jmort omen = lifespan omens only (not birth); j32 birthRisk + S.birthWhy (causes, used by the death card); jkh preterm roll at months 7→8 / 8→9; no late-pregnancy line in the month report | review/*: none | claims: none.
| # | LIVE | After |
|---|---|---|
| E1 | Childbirth death arrives with no word unless she opens the pregnancy card | Once per real, known pregnancy, from month termM − BAL.pgOmen.at (= 7th month, BEFORE jkh's preterm months 8–9) the month news card «Tin trong cung buổi này» carries: «Thai đã bảy tháng, ngày lâm bồn không còn xa. <sign> Thái y bẩm: mẹ tròn con vuông <ladder word>; điều đáng lo: <visible causes>. Còn kịp: <what helps>.» Sign tone follows the ladder band (3 lowest words ominous, top 2 auspicious). Fake pregnancy: no line. Found late (pregUnk): the line when it is known. A rival's bribed midwife is NOT told (hidden plot, law 6a). |
| E2 | card line «Hiểm sinh nở: Thấp/Vừa…» (chanceLvl, not law 7) | «Mẹ tròn con vuông: <ladder word>» — same helper as E1 (law 7 + 11) |
| E3 | rates | UNCHANGED: no roll / R / Math.random in jpgomen; the word = honest P(no stillbirth (stillP + stillAge) × no hard birth (birthRisk × hardX)) from the same BAL keys |
Files: dev/build/jpgomen.js (new, last in assemble.py), BAL.pgOmen={at:2} (jbal2), jgthai.js one line, dev/test/pgomen-same.js.
PROOF (dev/test/pgomen-same.js, 300 whole pregnancies of the same seeded life, real monthly code pregMonthP → birthP → jmort, die() recorded not run):
| | sinh trai | sinh gái | sảy | chết lưu | khó sinh chết | khác | sequence hash |
|---|---|---|---|---|---|---|---|
| LIVE 3edaeb16 | 70 | 85 | 117 | 7 | 11 | 10 | 1051596034 |
| branch 2f8fb67a | 70 | 85 | 117 | 7 | 11 | 10 | 1051596034 |
BAL.mort.birth identical in both builds (printed). Lines: 209 for 183 pregnancies that reached the birth (every pregnancy that reached month 7 got exactly one; some of those later miscarried); 0 on 20 fake pregnancies; every line has a ladder word, no «%».
Unit E later commit: 66de0084 — same family (law 7/11): the HUD pregnancy chip (j19, month ≥ 6) «Hiểm sinh nở <chanceLvl>» → «Mẹ tròn con vuông <ladder word>» (same helper; «hot» below Vững). pgomen-same re-run after it: 5/5 PASS, same hash.
Real-look shots (Fold 755x1000 + iPad 1180x820, looked at; scratch only): the month news card «Tin trong cung buổi này» with the line — weak case (Sức 30, 37 tuổi, no physician): «…Gió lạnh lùa qua tẩm điện… mẹ tròn con vuông Tùy duyên / Có cơ; điều đáng lo: … Còn kịp: …»; strong case: «Hoa sen trong ao nở sớm… mẹ tròn con vuông Vững.»; HUD chip «Mẹ tròn con vuông Tùy duyên». NOTE: the shot shows the REAL pregMonth() text in the same news card j3 monthTick builds (a fresh test life stays in the selection days, whose ban hoa restarts the life before month 7 can be reached by taps); the monthly path itself is proven by pgomen-same.

## QUICKCHECK + GATES (both units)
- quickcheck.js (open · old save from LIVE loads + plays a buổi · perf vs LIVE): unit D PASS (render 232/248 ms, buổi 1360/1359) · unit E PASS (render 228/212, buổi 1338/1201). Old save OK both.
- coregates G4 on unit D: 3 hooks FAIL — 90-button-crawl (1 dead button «Cất đồ, ra Tiền sảnh» under #modal.klifewait = the picture-load cover), 92b-look-family (mood panel ✕ under a 6 s cover), 95-next-dead (FIX-6 FAIL 4). SAME hooks on LIVE 3edaeb16 on this box: 90 killed at its 600 s limit, 92b LOOK-FAMILY FAIL 1 (same mood-panel ✕ row), 95 FIX-6 FAIL 4 → pre-existing / box-load, not from these units (nothing here touches those screens). 96-noise-hygiene not reached (known LIVE G4 FAIL per MAIN 20:35Z).
- save-death-rebirth 6/6 PASS · rebirth-n22 18/18 PASS (Fold + iPad) · newlife-leak FAIL 10 = same 10 on LIVE.
## SCRATCH MERGES
- D + E together: only assemble.py (both append one file: union = 'jev3.js', 'jrebirth.js', 'jpgomen.js') + built files (rebuild). jbal2.js auto-merges.
- D + review/e2-n22-endcard d7ae07d6: source auto-merges (j19/j32/jrank/jbal2 …); conflicts only assemble.py + built files. On that merged build rebirth-n22 Fold 9/9 PASS (milestone line still on its end card, one-tap rebirth, «Đã gặp»).
- D + review/e2-n22-closures 431d7af0: only built files conflict.
