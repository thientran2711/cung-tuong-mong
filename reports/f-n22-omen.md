# F-N22-OMEN — late-pregnancy birth omen (N22 unit 4 / trungsinh row E)
depth 4 · START_CTX ~3 % · worker for FOREMAN F c3
PRIORITY #1 CHECK: OD 0 (prio1 'birth omen điềm lâm bồn') + OD 01/12 ~21:00Z GO on trungsinh §3 | main: jmort.js omen() l.78 (illness omen only), jgthai.js l.143 «Hiểm sinh nở» line inside HER pregnancy card (opened by tap, from month 6; no push line, no NPC) | review/*: none (review/mortality* merged long ago) | claims: E2-N22-REBIRTH did (3) only.
KIT CHECK: reuses the month news line (ev text, `<span class="r">` like the illness omen / sudSign) — no new UI part.

## TABLE BEFORE CODE
### A. Birth-risk factors in code today (all feed birthRisk(p), j32 l.3 + jbal l.268 + jbal2 l.103)
| factor | where | effect on birthRisk | visible to her today? |
|---|---|---|---|
| base | j32 | 9 | — |
| Sức < 40 | j32 | +4 | Sức yes; link to birth only in card |
| age 31–35 / >35 | j32 | +0.5/yr / +3/yr | age yes |
| no thái y tâm phúc | j32 | +5 (doctor −5) | card |
| Y thuật ≥ yCareT | j32 | −3 | card |
| an thai | j32 | −2 | card |
| loyal maid (her) | j32 | −2 | — |
| bribed midwife (rival, month ≥ 8, secret) | j32 pregMonth wrap | +10 | NO (only on death card) |
| overdue (jkh khOd) | jkh l.89 | ×odHard 1.5 at the birth | overdue line only |
| has kids / birthAdd | jbal l.268 | −later(6) / +2, clamp 1.5–60 | — |
| floor | jbal2 l.103 | ≥ BAL.birthMin 8 | — |
| poison | — | NOT a birth-risk factor today (poison/khPgRisk only feeds miscarriage) → nothing to show; listed, not invented |
Death per birth = r%×hardX(2) × [choiceP 35 %×(1−keepMom) + 65 %×hardDie 45 %] (jmort l.181–199). Since r ≥ 8 for every birth, EVERY birth can kill → «never silent» needs a line before every birth, graded by risk.

### B. «Late» and timing
| case | birth month | omen shown |
|---|---|---|
| full term | month count passes termM (9) | when the month count reaches termM − BAL.mort.bOmen.from (2) = month 7 → ≥ 2 months before |
| natural preterm (jkh m8/m9) | earliest at month 8 | month 7 line already shown (≥ 1 month before) |
| overdue (khOd) | termM+1 later | month 7 line shown |
| thuốc thúc sinh (p.khInd, any month < termM, birth next month) | next month | if no line yet: shown at the start of the birth month's text, before the birth line (same-month; counted separately in the scan) |
| risk band rises after the line (bribed midwife at month 8, Sức falls) | — | ONE upgrade line at the higher band (like the illness omen turning nguy kịch), never more |

### C. What shows where (one line in the month news = same place as the illness omen / sudSign)
| band (BAL.mort.bOmen.st on birthRisk) | HER line | NPC consort line (only if pregnancy not hidden, not a co-op friend entry) |
|---|---|---|
| r < st[0] (12) | Bà đỡ xem thai, dặn: vượt cạn là cửa sinh tử, tháng cuối chớ coi thường. | ${name} sắp đến ngày lâm bồn, Thái y viện đã cắt người canh. |
| st[0] ≤ r < st[1] (20) | red: Thái y bắt mạch, nhíu mày: lần vượt cạn này e không dễ. Bởi: <real causes: Sức N, đã N tuổi, không có thái y tâm phúc, Y thuật dưới bậc N> | Nghe nói ${name} thai nặng, thái y lo lần vượt cạn này không dễ. |
| r ≥ st[1] | red: Đêm qua ngươi mộng thấy ngọn đèn trước điện tắt phụt; thái y bắt mạch xong lặng thinh hồi lâu: lần sinh này hung hiểm. Bởi: <causes> | ${name} thai hung hiểm; Thái y viện ngày đêm canh ngoài điện. |
Bribed midwife is never named (secret, law 6a): her causes line adds «bà đỡ mới đến cứ lảng tránh ánh mắt ngươi» instead. No % and no odds word (law 7: none shown).
Numbers: BAL.mort.bOmen = {from:2, st:[12,20]} in jbal2 next to omenSt (law 4). Rates untouched (no BAL.mort.birth / birthRisk change).

### D. Law 11 — every birth-death path
| path | file | covered |
|---|---|---|
| hard birth → giữ con (mother dies) | jmort l.193–196 | yes (her + NPC) |
| hard birth → băng huyết | jmort l.197 | yes |
| legacy j8 birthP roll | j8 l.586 | neutralised by jmort (birthRisk=0 inside); covered by the same line if BAL.mort.on were 0 |
| jpet rescue | jpet l.120 | pet saves her; line still shown before |
| overdue ×odHard / preterm / drug | jkh | yes (B) |
| co-op friend entry (v.coop) | j8 l.704 | no line on my side: her own client shows it to her |
| servant pregnancy (S.srv.preg) | j42 | not a childbirth death (caught at month 3) — out of scope |
| jleave «khó sinh» | jleave l.86 | narrative text of an off-screen later life, no sim — out of scope |
Code: one outermost pregMonthP wrapper in jgthai.js (the pregnancy family file, assembled after jkh/jpregroads), flag p.bOm (band shown), cleared when the pregnancy ends. Old saves: no flag → line at next month.

## RESULT (rebased on LIVE origin/main 4cece446; first run was on 98fc3b0d, same outcome)
Code: jgthai.js tail (outermost pregMonthP wrapper + window.bOmenLine), jbal2.js BAL.mort.bOmen {from:2, st:[12,20]}. No rate key touched.
### Scan — node dev/test/f-n22-omen.js <index.html> 2000 (seeded Math.random + frozen clocks; same seed every build → exact same lives)
| build | who | lives | births | birth deaths | death % of births | omen ≥1 month ahead | omen same month (above the death line) | SILENT |
|---|---|---|---|---|---|---|---|---|
| LIVE 4cece446 | her | 2000 | 1059 | 116 | 10.95 | 0 | 0 | **116** |
| LIVE 4cece446 | NPC | 2000 | 1047 | 122 | 11.65 | 0 | 0 | **122** |
| branch | her | 2000 | 1059 | 116 | 10.95 | 107 | 9 | **0** |
| branch | NPC | 2000 | 1047 | 122 | 11.65 | 116 | 6 | **0** |
(on 98fc3b0d: LIVE = branch-with-line-off (OMEN_OFF=1) = branch: her 1064 births / 147 deaths, NPC 1024 / 135; silent 282 → 0.)
Rates (births, deaths, miscarriages 941/953) are IDENTICAL LIVE vs branch (law 3 numbers). Same-month cases = thuốc thúc sinh births (the harness gives 5 % of lives the drug at month 4; NPCs also take it via jkh npcDrug) — the birth comes before month 7, so the line opens that month's news above the birth.
Checks in the same script: three bands give the three texts (risk 8 / 18 / 36), no '%'; bribed midwife never named, sign shown; upgrade rule (band up → one more line, same band → none); OLD SAVE at month 7, 8 and 9 without p.bOm loads (deser) and the next month's text shows the line above any birth line (m7 line · m8 line · m9 line). f = [] , page errors 0.
### UI — node dev/test/f-n22-omen-ui.js <index.html> <outdir>: 6/6 PASS (Fold 755x1000 + iPad 1180x820 × 3 bands)
Real flow: in the palace, her pregnancy at month 6, last tuần → endTurn() (j3 monthTick → log(ev) + month news). Bands forced by factors the week cannot change (age 20, Sức 90; b1 thái y → risk 8; b2 thái y + bribed midwife → 16; b3 no thái y + bribed midwife → 21); test-only misX=0 so the month is not lost to a miscarriage roll.
Each band: the line is in Sổ ghi (S.logs) and in the kit news card «Tin trong cung buổi này» inside the screen, no overflow, no '%', no page error. b3 also: news closed → Sổ ghi tab (data-tab="log", same path as j63 .kalog) shows the line on screen — the existing log row, no new part. Shots (looked at, kept out of git): b1 «Bà đỡ xem thai … cửa sinh tử»; b2 sign «Bà đỡ mới đến cứ lảng tránh ánh mắt ta» + «Thái y … e không dễ. Bởi: Y thuật dưới bậc 1»; b3 dream-lamp «hung hiểm. Bởi: không có thái y tâm phúc, Y thuật dưới bậc 1» + sign. The voice layer turns «ngươi» into «ta» and splits sentences into rows, as for every news line.
### quickcheck (on 2548536a, pre-rebase): open 0 errors · old save from LIVE loads + plays a buổi · CORE GATES FAIL only G4 96-noise-hygiene = text-hygiene static «j52.js:55 data-why … (cần §, có §)», which FAILs the same on origin/main (j52 untouched here) + noise-day ADVISORY. Not from this branch.
### Side note (not changed, pre-existing, outside this brief)
The header chip / pregnancy card «Hiểm sinh nở <word>» (jgthai l.143, header) uses chanceLvl (Rất thấp/Thấp/Vừa/Cao/Rất cao), not the 7-band ladder of law 7 — for the foreman to route if wanted.
