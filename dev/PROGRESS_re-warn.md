# PROGRESS re-warn (worker RE-WARN, child of MAIN 200) — branch review/re-warn, base LIVE origin/main fa41179e

PRIORITY #1 CHECK: OD L2664/L2666 (reign-end events state-driven; her life ends with the reign) + flight rule «a life ending with no warning» = play-stopper | main dev/build/jreignend.js (pheMonth/coupMonth/abdMonth) + precedent dev/build/jttw.js «Lời đồn hậu sự» (must:1) | review/reign-end*, review/reign-road* already on main; no open fix branch | claims: none (MAIN 200 check).

## Step 1 — proof from the two records
| record | end | warning in trace | what it said |
|---|---|---|---|
| flight2-s21o (ff8bfbb9) | Xuất gia, age 25, y8, buổi 1045 | `.dlg «Triều cục · Mưu biến»` trace #273 (buổi-clock 20135), robot picked «Giữ mình» | the coup card, but NOTHING about what the end does to her, no odds word for the case |
| flight2-s25e (e76d74a3) | Xuất cung về quê, age 26, y8, buổi 1108 (phế by nhà Đại tướng quân) | `.dlg «Triều cục · Sớ phế lập»` trace #250, robot picked «Giữ mình» | the phế card, same gap |
So a card WAS shown in both lives; the fault = no warning named the risk to her. Code gaps (same family, law 11): coup gate (eyes / rumP 50 / her house) failing → a «Tin đồn trong cung» news with no risk; every !canAct path (lãnh cung, servant) → news with no risk; abd card/news never said what happens to her; cards could in theory be dropped by the j68 gate (no must:1); a case mid-flight in an old save could strike with no warning.

## Step 2 — fix (dev/build/jreignend.js only, no new BAL numbers)
- herRisk(k,c): «Nếu việc này thành, ngôi báu đổi chủ … » + her fate by the SAME paths j3 emperorDies / jmort mortFate take (her son → Hoàng thái hậu; Hoàng hậu → đích mẫu; the new Thái hậu's mercy od(j3SpareB + ttwPz) as an odds word, «không tha thì một dải lụa trắng»; sons → Thái phi ra phủ; daughters / phiRank → Thái phi; low rank young → xuất cung / ni cô; else ni cô) + «Cơ việc thành lúc này: <odds word>» (pheO / coupO = the strike's own formula, now shared; abd = pressure S.re.a).
- warn(k,c,full,…): ONE path for abd / phe / coup: full detail (card with 3 roads) when she can act and (coup) the eyes gate passes; else a «Tin trong cung» note that carries the same risk line. Both must:1. Recorded in S.re.wn[k|c|reign] + S.re.wl.
- ready(k,c): a case with no warning on record does not strike; she is warned now, it strikes next month at the earliest (old saves).

## Step 3 — tests
- NEW dev/test/reignend-warn.js: abd/phe/coup × card / lowEyes (coup) / out (!canAct) / old save × 3 lives (ranks 1/3/5) through the real monthTick loop → 30/30 warn BEFORE the end, odds word, fate, must:1. PASS 755x1000 + 1180x820.
- dev/test/reignend.js (existing) PASS.
