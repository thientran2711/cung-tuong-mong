# F-N22-OMEN review (F-RV11, BIG tier BAL/mortality) — PASS + pick between the two unit (4) builds

Reviewer F-RV11 session_01UV1SzjeRTKRJagEmPo8Mbc (opus) for FOREMAN F c4 session_01UV1SzjKxCfHKkJABXmWZPW. depth 4. Context at start of this job ≈ 26 % (START_CTX 4 %, roll at 44 %).
PRIORITY #1 CHECK: OD 01/12 ~21:00Z GO trungsinh §3 row E | main jmort omen() = illness only, jgthai «Hiểm sinh nở» card line (tap) | review/* review/f-n22-omen 3d4da07e, review/e2-n22-omen 66de0084 (double work) | claims F-N22-OMEN session_01UV1SziJaLWwhq6HXe4e8Kf, E2-N22-REBIRTH.
KIT CHECK: reuses the month news card «Tin trong cung buổi này» (j3) + the Sổ ghi row; `<span class="r">` as the illness omen. No new part, no CSS.

## Verdict review/f-n22-omen 3d4da07e: PASS → restacked review/f-n22-omen-rv **b0680c30** = FF of LIVE 918e1419 (built files only)
| check | result |
|---|---|
| rates identical (seeded rerun, 2000 lives) | LIVE 4cece446 her 1059 births / 116 deaths / 941 mis, NPC 1047 / 122 / 953 = branch, byte-identical numbers |
| silent birth deaths | LIVE her 116 + NPC 122 → branch 0 + 0 (her 107 ahead + 9 same-month = thuốc thúc sinh, NPC 116 + 6); on b0680c30 (500 lives) silent 0/0 |
| law 4 | BAL.mort.bOmen {from:2, st:[12,20]} in jbal2 next to omenSt; code reads BAL + pregTermM(); no hard-coded month/threshold; rate keys untouched |
| law 1 parity | her + every consort whose pregnancy shows (not hidden / not co-op friend) |
| REAL screen (my own probe, endTurn month flow, Fold) | the NPC line is NOT cut by the news sieve (jnsieve): all three NPC bands reach the shown news card — b1 «Quý phi ??? sắp đến ngày lâm bồn…», b2 «Nghe nói Quý phi ??? thai nặng…» (risk 13.5), b3 «Quý phi ??? thai hung hiểm…»; her line in the same card |
| law 6a | bribed midwife never named, sign only |
| law 7 / VANPHONG | no %, no odds word at all; cổ trang words |
| law 9 | existing news card + log row only |
| old save months 7/8/9 (no p.bOm) | loads, line comes next month (scan) |
| thuốc thúc sinh double line? | no: jkh:77 makes the birth in the same tick as the pre-line |
| UI test f-n22-omen-ui.js Fold + iPad | 3 runs: PASS 1 of 3 runs fully; each other run had ONE iPad band FAIL with the month not turning (preg stays 6) = harness flake (unseeded, endTurn loop); and the test BUILDS the news card itself (inNews false every run) — my real-flow probe above covers the gap. Non-blocking: worker should seed it / read Q from the real flow. |
| UI-tour rule (MAIN 22:05Z) | no frame, layout or button touched (one sentence in the existing news card) → nothing to tour |
| quickcheck 3d4da07e | «QUICKCHECK PASS · open 2646 ms · old save ok · perf render 306/282, tab 481/558, buổi 2503/2072 ms, tasks>200ms 49/37» (box loaded by my parallel runs). Core gates: G4 96-noise-hygiene = j52.js:55 known LIVE; G4 92b look-family / 93 press-keep / 95 next-dead FAILed inside the loaded run — alone on branch: LOOK-FAMILY PASS, PRESS-KEEP PASS, next-dead PASS 4/5 (LIVE 4/4) → load flakes, the branch touches no dialog / mini-game code |
Notes (not blocking): report file lives at repo root reports/f-n22-omen.md on the game branch (lands in main with it). The pregnancy card / HUD «Hiểm sinh nở <chanceLvl>» side note → foreman.

## PICK: review/f-n22-omen (F) — not review/e2-n22-omen 66de0084 (E2)
| brief point | F 3d4da07e | E2 66de0084 |
|---|---|---|
| silent birth deaths → 0 for her AND NPC (law 1) | yes: her 0, NPC 0 | **her only** (`if(p===S…)`): every NPC childbirth death stays silent → fails the brief |
| rates unchanged | yes (scan) | yes (pgomen-same) |
| law 4 BAL | bOmen {from, st} | pgOmen {at}; the word from birthRisk/hardX/stillP keys — ok |
| law 7 + VANPHONG side-chance ladder | no odds word shown | **changes the working side-chance word** «Hiểm sinh nở Rất thấp…Rất cao» (chanceLvl, owner-ruled side-chance ladder OD L221/L228) on the HUD chip + card into the 7-band act ladder «Mẹ tròn con vuông <Mong manh…Rất vững>» → law 16 (changes a working rule without asking) |
| band rises later (bribed midwife m8, Sức falls) | one upgrade line | none (once per pregnancy) |
| kit reuse | span.r as the illness omen | new class «pgomen» (no kit entry) |
| extra the owner's design may want | — | «Còn kịp: lấy lòng một thái y…, học thêm Y thuật, nghỉ ngơi cho Sức lên» = what still lowers the risk (law 3 «clear result» spirit) |
Recommendation: land F. Optional port from E2 into F's HER line (owner-visible, no rate change): the «Còn kịp: …» hint list built from the same S.birthWhy causes (PGO_FIX table). Do NOT port E2's HUD/card ladder change (law 16 / VANPHONG). Then retire review/e2-n22-omen.
