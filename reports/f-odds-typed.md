# F-ODDS-TYPED — every shown odds reads the BAL value its roll uses (law 4 + law 3; FOREMAN F c4 01/12 ~23:29Z)
depth 4 · worker session_01UV1SziJaLWwhq6HXe4e8Kf · branch review/f-odds-typed from origin/main 918e1419
PRIORITY #1 CHECK: finding of F-ODDS-LADDER (reports/f-odds-ladder.md on review/f-odds-ladder) | main: BAL.odb.<file> convention (jbal2 l.1711, «moved from inline literals, values unchanged»), BAL.gthai.trip/pond, BAL.dh.hieu, jdh2 (hiệu roll removed) | review/* none on these sites | claims: F-ODDS-TYPED (this seat).
KIT CHECK: no UI part made or changed (text only, inside existing kit cards / option rows).

## Before / after (17 sites + the family)
| # | site | shown before | rolled before | after (shown = rolled) | numbers change? |
|---|---|---|---|---|---|
| 1 | j3:186 «Trình lên Hoàng thượng» (love letter) | word(50) | roll(50) | BAL.odb.j3.letterUp 50 | no |
| 2 | j31:21 «Đặt cược tay thiện xạ» | word(50) | roll(50) | BAL.odb.j31.betShot 50 | no |
| 3 | j31:22 «Dâng cháo lên Hoàng thượng» | word(60) | roll(60) | BAL.odb.j31.congee 60 | no |
| 4 | j34:37 «Vận động người đỡ đầu» (her) + j34:28 NPC same act | word(55) | roll(55) ×2 | BAL.odb.j34.backer 55 (her + NPC, law 1) | no |
| 4b | j34:37 «Ngầm phá buổi diễn» (family find) | word(oddsCl(min(40+Tâm cơ/4,90))) | sabotage(): same − loyal-maid 10 when the target is her | sabO(a,t) from BAL.odb.j34.sab {base 40, tc 4, cap 90, maid 10}; shown = sabO(S,top) | no |
| 5 | j7:122 «Đặt cược thuyền rồng» | word(50) | roll(50) | BAL.odb.j7.betBoat 50 | no |
| 6 | j71:124 «Chơi ván» with a consort | word(50) | roll(50) | BAL.odb.j71.dice 50 | no |
| 7 | j4:18 dtq hint «tin biên ải (thắng: …)» | word(55) = act ladder | j4:20 roll(55) | chanceW(BAL.odb.j4.border 55) — a WORLD event, not her act → side scale (OD:L221, VANPHONG l.67): «thắng: khả năng cao» | word scale only (law 7); number same |
| 8 | j4:18 «từ năm thứ 3, mỗi tháng có kẻ vu cha: chanceW(15)» | chanceW(15) | NO roll: j4:21 npcWhy("meHarm",frame) = a consort with a motive, «never a dice» | **LAW-3 LIST, not changed** (no real number to wire; not invented) | — |
| 9 | j20:17 Bổng lộc card + jecon:97 (same card, jecon version) «khất bổng: chanceW(20)» | chanceW(20) ×2 | j20:14 payCuts roll(20) | BAL.odb.j20.payCut 20 (card ×2 + roll) | no |
| 10 | j20:28 Ban thưởng card «được ban hiệu … nếu chưa có hiệu: chanceW(30)» | khả năng vừa (30) | NONE: jdh2 «grants at once when eligible (the old 30 % roll is gone)»; monthly road BAL.dh.hieu.p 25 | «được ban hiệu ngay (Danh +5) nếu chưa có hiệu mà đã đủ điều kiện (từ <RANKS[minRank]>, đủ Sủng, đủ Danh); đủ điều kiện mà chưa có dịp, mỗi tháng: chanceW(BAL.dh.hieu.p)» | text follows the real rule (rolled wins) |
| 11 | j55:185 + j55:218 «Dò la nhà ngoại … nàng biết chuyện (chanceW(25))» | chanceW(25) ×2 | j55:68 roll(25) | BAL.odb.j55.probeSeen 25 | no |
| 12 | j79:1344 AOUT trip «nàng động thai: chanceW(25)» | 25 | j9:176 roll(BAL.gthai.trip[guard tier]) = 25/20/15/8 | chanceW(BAL.gthai.trip[gtOn(v)]) | only when the target guards her pregnancy (rolled wins); NOTE: jface l.192 later shows the trip as «có thể động thai» without a word, so this text is mostly overridden |
| 13 | j79:1345 AOUT pushp «nàng sảy thai: chanceW(60)» | 60 | j9:174 roll(BAL.gthai.pond[tier]) = 60/50/35/20 | chanceW(BAL.gthai.pond[gtOn(v)]) | only when guarded (rolled wins) |
| 14 | jfamg:55 Gửi quà Nhẹ | word(100) «Rất vững» | NONE (fgGo: ok = t==="nhe" …) | no ladder word (law 7 / OD 26/11: the word only on options that roll) | word removed |
| 15 | j19:140 «Hiểm sinh nở» chip red | birthRisk(S)>5 typed | — | BAL.birthHot 5 | no |
| — | j24:91 chanceW(15) | a comment only | — | — | — |
### Family scan
- word(<n>) / chanceW(<n>) / chanceLvl(<n>) / chanceLo(<n>) / kitOdds(<n>) in player code: LIVE 17 → 1 (j4:18 «kẻ vu cha», the law-3 list item; kit sample pages: 0 after F-ODDS-LADDER, excluded here).
- typed odds inside a shown expression (word(od(<n>…)), word(oddsCl(<n>…))): 1 (j34 sabotage) → 0.
- a line that shows an odds word AND rolls roll(<n>): 5 lines (j3:186, j31:21, j31:22, j34:37, j7:122) → 0 (+ j71 over two lines).
- HIDDEN typed rolls (roll(<n>) with no odds shown) in dev/build/j*.js: 229 → 219 (the 10 above moved). Not shown to the player, so out of this order; biggest: j8 25 · j29 15 · j13 14 · j70 13 · j10 13 · jagacts 12 · jpet 11 · jagharm 8 · j54 7 · j14 7. Suggest a law-4 sweep in BAL.odb the same way.
- dev/test/odds-scales-scan.js OK · dev/test/chance-word-scan.js 0 hits · dev/tools/shown-odds-scan.py «7 paths read the odds AFTER the spend» = the SAME 7 on LIVE (pre-existing, unrelated).

## Tests
node dev/test/f-odds-typed.js <index.html> <outdir> — Fold 755x1000 + iPad 1180x820 PASS:
values of every new key = the old typed number; roll() spied: sabotage shown = rolled (Tâm cơ as is and 60), tdProbe rolls BAL.odb.j55.probeSeen; AOUT pushp word = chanceW(BAL.gthai.pond[tier]); Bổng lộc / Ban thưởng / Gửi quà texts: no '%', no code comment; dtq hint on the side scale (build check: the hint is shown through the chapter system now); hiệu line = the jdh2 rule; Gửi quà Nhẹ has no ladder word; Ban thưởng card in the kit dialog on screen, no overflow, 0 page errors; static: 0 typed odds left (bar the law-3 item). Shots looked at (Ban thưởng card both devices), kept outside git.

## quickcheck 514a0f67
QUICKCHECK PASS part: open 2427 ms, old save ok, perf new/live render 274/275 ms, buổi 1628/1911 ms. CORE G4 96-noise-hygiene FAIL = text-hygiene static «j52.js:55 data-why … (cần §, có §)», the same FAIL on origin/main (j52 untouched; owned by F-G4-HYG) + noise-day advisory.
