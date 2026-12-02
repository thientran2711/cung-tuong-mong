# F-ODDS-LADDER — side-chance cuts into BAL + law-11 scan of every chance word (FOREMAN F c4, re-scoped 01/12 22:45Z)
depth 4 · worker session_01UV1SziJaLWwhq6HXe4e8Kf · branch review/f-odds-ladder, rebased on origin/main 918e1419 (first built on 4cece446; test + scans re-run after the rebase: PASS, 48 → 33)
PRIORITY #1 CHECK: OD:L221 + L228 (owner: act ladder ONLY for the act's own odds; side chances on Rất thấp/Thấp/Vừa/Cao/Rất cao) | VANPHONG l.66–68 (same, LIVE) | main: chanceLvl j1.js:105 typed cuts 8/18/35/60; scans typed-ladder-scan.py, odds-scales-scan.js, chance-word-scan.js, odds-offladder-scan.js already exist (reused) | review/* odds-ladder-words, e2-odds-word, sub-odds, hud-chance2 … all merged history, none open on the cuts | claims: F-ODDS-LADDER (this seat).
KIT CHECK: no UI part made or changed; kit sample page samples now read KIT_ODDS (the one ladder) instead of typed old words.
The original order (move side chances onto the 7-band ladder) was WITHDRAWN by FOREMAN F c4: it would break OD:L221 / VANPHONG (law 16/17). No ladder word changed anywhere.

## (a) Law 4 — side-chance cuts into BAL (behaviour-identical)
| | before | after |
|---|---|---|
| cuts | typed in j1.js `n<8?…n<18?…n<35?…n<60` | `BAL.odds.side:[8,18,35,60]` (jbal.js, next to the act ladder BAL.odds.cut, comment names the scale + OD:L221) |
| chanceLvl | own ternary | `CHANCE_W[i]`, i = count of cuts with `!(n<c)` (keeps NaN/undefined → Rất cao as before) |
| chanceLo / chanceW / seasonConcW | read chanceLvl | unchanged (read the new chanceLvl) |
| proof | — | 22 007 inputs (−20…200 step .01, NaN, null, undefined, "", ±Infinity): chanceLvl AND chanceW identical to the old formula, 0 diffs (node + in-page) |
| other typed copies of the cuts | — | none (grep "Rất thấp"/"Rất cao" outside j1: 0) |

## (b) Law 11 — every player-visible chance word vs VANPHONG l.66–68
| check | before (LIVE 4cece446) | after |
|---|---|---|
| typed ladder words in hint segments (dev/tools/typed-ladder-scan.py) | 48 | 33 = 27 j0.js ladder + old-word alias table (the definitions) + 6 not odds: jcard «Dễ/Khó thành hơn N bậc», jdiff difficulty «Khó», jmgt mini-game tier «Dễ/Vừa/Khó» ×2, jpq comment, jtd tower label «Vững/Đổ» |
| old / typed ladder words in the KIT SAMPLE page + sample popups (shown to sếp and copied by workers) | 15: jcui §28.6h «Khá chắc/Chắc/Liều», jkitpage event «Chắc/Tùy duyên/Khá chắc», long «Khá chắc», personopt «Khá chắc/Khó», timed «Khá chắc/Tùy duyên/Chắc», jopic «Tùy duyên», jkpick word:"Vững", jksize «Độ tin: Khá chắc» | 0 — each reads KIT_ODDS[i] (old word → its j0 KIT_ODDS_OLD successor: Khá chắc→Có cơ, Chắc→Vững, Liều→Mong manh, Khó→Khó lường) |
| a side chance printed with the act ladder (dev/test/odds-scales-scan.js riders + grep word()/kitOdds near conc/preg/nightCh/seen/catch/die/risk/leak/find/caught/ban) | 0 | 0 (the word() hits are the act's own success: inspect, Giấu giúp 100−risk, Vu tội 100−hitCatch, Bán lén 100−leak …) |
| an act's own odds printed with the side scale (dev/test/chance-word-scan.js + read of all 123 chanceLvl/chanceLo/chanceW/seasonConcW sites) | 0 | 0 (j13 «bệnh đỡ một bậc» = the treatStep side roll, already marked; the 111 chanceW sites are side chances: thai, lật thẻ, thưởng, lộ, phạt, chết, sảy thai …) |
| typed «khả năng thấp» fallbacks | 3 (jaudit, jweather, jtut help prose) | kept: only when chanceW is missing (never at runtime) / help prose |
### Finding for routing (law 4, NOT a ladder mix, not fixed here — out of this re-scope)
17 shown odds pass a TYPED number to the word function: word(50) j3:186 · j31:21 · j7:122 · j71:124; word(60) j31:22; word(55) j34:37 · j4:18; word(100) jfamg:55; chanceW(20) j20:17 · jecon:97; chanceW(30) j20:28; chanceW(15) j4:18 · j24:91 (comment); chanceW(25) j55:185 · j55:218 · j79:1344; chanceW(60) j79:1345. Most pair with a typed roll(50)/roll(55)/roll(60) in the same option (law 4: one BAL key for shown + rolled); the chanceW(20/30/25/60) ones need their real roll found (law 3: the shown word must be the rolled odds). Also j19.js:140 «Hiểm sinh nở» hot-colour threshold `birthRisk(S)>5` typed. Suggest one law-4 seat.

## (c) Tests
- node dev/test/f-odds-ladder.js <index.html> <outdir>: Fold 755x1000 + iPad 1180x820 PASS — identity on 22 007 inputs in the page; BAL.odds.side; no typed cuts in the build; HUD words (Có thai (năm), Lật thẻ, Hiểm sinh nở) read; kit page §28.6h + jopic card show KIT_ODDS words, no old word; kitPick demo / jksize fixture read KIT_ODDS; popups event · long · personopt · timed open, no old word, no overflow, 0 page errors. Shots looked at (kit page §28.6h, opic card, pick demo, event + timed popups), kept outside git.
- dev/tools/typed-ladder-scan.py 48 → 33 (table above) · dev/test/odds-scales-scan.js OK · dev/test/chance-word-scan.js 0 hits.
- quickcheck 349da0c3: QUICKCHECK PASS part (open 2764 ms, old save ok, perf new/live render 264/266 ms, buổi 1519/1790 ms); CORE G4 95-next-dead FAIL «FIX-6 FAIL 4» inside the full ~35-min run; dev/test/next-dead.js re-run alone on the same served build: branch rc 0, LIVE rc 0 → load flake, not this change (no UI flow touched: j1 word function + kit sample text only).
