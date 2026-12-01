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
