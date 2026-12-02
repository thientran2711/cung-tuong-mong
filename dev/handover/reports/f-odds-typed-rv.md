# F-RV15 — review of F-ODDS-TYPED (review/f-odds-typed 0d8e1690, FF of LIVE 918e1419)
reviewer F-RV15 · child of FOREMAN F c4 (session_01UV1SzjKxCfHKkJABXmWZPW) · 12/02/2026
PRIORITY #1 CHECK: OD:L221/L228 + dev/kit/VANPHONG.md l.66–68 (act ladder vs side scale) + OD 26/11 (no odds word on a no-roll act) | main 918e1419 (LIVE, unmoved at verdict) | review/f-odds-typed 0d8e1690; review/f-odds-ladder-rv af465c24 overlaps only on built index.html/sw.js | claims F-RV15 = this seat.
KIT CHECK: reuses kit option cards / kitOdds chip / kit dialog (awCard in the kit modal); no UI part made or changed (text-only branch), so kit-std-scan not needed.

## VERDICT: PASS 0d8e1690 content (review/f-odds-typed-rv = 0d8e1690 + this report; FF of LIVE 918e1419). One item for MAIN: j4:18 «kẻ vu cha» odds word with no roll (below).

## Law checks
- LAW 4 (one core): every site in the worker table now reads ONE BAL key for both the shown word and the roll — checked line by line (diff of dev/build): j3:186 letterUp · j31:21/22 betShot/congee · j34:28+39 backer (her + NPC, law 1) · j34 sabO() = ONE function for sabotage roll and shown word (BAL.odb.j34.sab) · j7:122 betBoat · j71:124/125 dice · j4:18/20 border · j20:14/17 + jecon:97 payCut · j55:68/185/218 probeSeen · j19:140 BAL.birthHot. New keys hold the old values (same numbers on LIVE).
- LAW 7 (wording): ladder word only on her own rolled act; side scale (chanceW) on world / side events. j4 border hint moved to the side scale (a world event, VANPHONG l.67) — correct. jfamg Gửi quà Nhẹ: fgGo never rolls on Nhẹ → ladder word removed (OD 26/11) — correct; iPad shot: the Nhẹ card has no odds chip, Vừa/Nặng keep theirs (word(fgO(S,t)) = their roll).
- LAW 3 (clear result, «rolled wins»):
  - j20 Ban thưởng hiệu line = the jdh2 rule: bestow(son/promo/contest) grants at once when dhHieuOK (j8:397, no roll); monthly road = npcWhy("dhHieu") gate then roll(BAL.dh.hieu.p) (jdh2:185). Text now says exactly that, word from BAL.dh.hieu.p (25 → «khả năng vừa»). Correct. (Advisory: the eligibility list omits «giữ phẩm đủ gapM tháng / không ở lãnh cung, cấm túc» — summary, not wrong.)
  - j79 AOUT trip / pushp: shown = chanceW(BAL.gthai.trip|pond[gtOn(v)]) = the exact j9:174/176 roll key per guard tier. Correct. (Pre-existing, not this branch: the shown line tests v.preg&&!v.hidden while the roll also needs !t.fake.)
  - j4:18 «từ năm thứ 3, mỗi tháng có kẻ vu cha: chanceW(15)» — CONFIRMED roll-less: j4:21 fires on npcWhy("meHarm",{h:"frame"}) with NO done-callback → a motive pick, never a dice; the 15 matches nothing. It is a shown odds word with no real roll ⇒ **FLAG FOR MAIN** (law 3 + law 7 / OD 26/11): needs a ruling (drop the word and say «khi có kẻ có cớ hại ngươi» / or a motive-strength band). Left unchanged by the worker, correctly not invented.

## Spy roll() myself (Fold 755x1000, /tmp script, not in git)
| site | shown | word(key) | rolled | key |
|---|---|---|---|---|
| j31 betShot (AS_LIGHT.phoenix) | Tùy duyên | Tùy duyên | 50 | 50 |
| j31 congee (AS_LIGHT.lapbat) | Có cơ | Có cơ | 60 | 60 |
| j7 betBoat (EVI.doanngo) | Tùy duyên | Tùy duyên | 50 | 50 |
| j20 payCuts (queen hates all) | card «khả năng vừa» | — | 20 ×10 | 20 |
| j34 sabotage / j55 tdProbe (worker test, re-run) | sabO 46/44 | — | 46/44 | — |
| j55 probeSeen | — | — | 25 | 25 |
MUTATION (betShot=12, congee=88, betBoat=7, payCut=70): shown Mong manh / Rất vững / Mong manh / «khả năng rất cao»; rolled 12 / 88 / 7 / 70 ×10 → shown and rolled move together on every site.

## Family scan
grep word|chanceW|chanceLvl|chanceLo|kitOdds|oddsChip(<digits>…) in dev/build/j*.js player code: only j4:18 chanceW(15) (flagged above) and j24:91 (a comment). Remaining hits are complements of variables (word(100-risk), word(od0)…), not typed odds. Worker's hidden-roll list (219 typed roll(n) not shown) is out of this order — agree it goes to F-ODB-SWEEP-2.

## Tests
- dev/site/build_site.sh on 0d8e1690: index.html differs only in the build line → committed build is fresh.
- node dev/test/f-odds-typed.js: Fold + iPad PASS, STATIC typed odds left 0, 0 page errors.
- Shots looked at (scratch, not in git): Ban thưởng card Fold + iPad (kit dialog, hiệu line wraps clean, no overflow); Gửi quà dialog iPad (Nhẹ card no chip; 5 cards — 2 Vừa + 2 Nặng are item/bạc roads, pre-existing, law-2 «bạc road» exception). Fold Gửi quà: options text checked in DOM (no overflow); the random new girl had no family home on the shot run. UI rule MAIN 22:05Z items (3:4 card, act-card columns) not touched by this text-only branch; the narrow act-card columns in event popups are the LIVE issue F already sent to Foreman B 00:19Z.
- Note: worker report sits at reports/f-odds-typed.md (repo root) not dev/handover/reports/ — cosmetic.

## quickcheck (bash dev/tools/quickcheck.sh, alone, 0d8e1690 vs LIVE 918e1419)
CORE GATES: only G4 96-noise-hygiene FAIL = TEXT-HYGIENE static «leak why j52.js:55 data-why (cần §, có §)» — the known LIVE fault (j52 untouched; F-G4-HYG) + noise-day ADVISORY. All other core hooks done. Open 2440 ms 0 errors; old save loads (buổi ok, 0 errors). The perf/selection tail was cut by the 30-min background limit (selection rerolls) — the worker's run of the same tree measured perf new/live 274/275 ms; a text-only diff, so no perf risk.

## LIVE moved (02/12): 918e1419 → 7b45d484 (f-pnum-rv3)
Merged LIVE onto review/f-odds-typed-rv: built-only conflict (index.html, sw.js → --theirs, build_site.sh rebuilt; no source overlap — f-pnum touches j18/j19/j2/j24/j25/j63/j65/j8/j87/jaudit…, j19 merges clean and keeps BAL.birthHot). On the merge: f-odds-typed.js Fold + iPad PASS (static typed odds 0, 0 page errors); my spy + mutation script 6/6 OK. quickcheck not re-run on the merge (one run = ~30 min, cut at the limit; the content quickcheck above is on 0d8e1690) — foreman may run it before FF if wanted.
