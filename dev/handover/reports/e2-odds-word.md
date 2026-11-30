# E2-ODDS-WORD — F1 chanceW classification (OWN vs SIDE) + F2 Nghe ngóng look-alike

Branch review/e2-odds-word **ac2b082c** (LIVE 1570d181 + e2-simplify-b-rv-e2 d457c91e merged, because F2 touches jagknow). Seat session_01DgYSWpJT4u3pEn6Lircten.
PRIORITY #1 CHECK ('chanceW|khả năng cao'): OD L221 + L228 (ledger row 12: SIDE chances on Rất thấp…Rất cao; OWN odds on the act ladder) | claims 8 | main 15 | review/* 0 | archive 0.
r1 (f76578da: chanceW aliased to word() everywhere) was REJECTED by E2 (law 16). r2 = chanceW restored byte-for-byte to its 5-scale (j1, CHW, jpoison/jpq/j55/jweather/jaudit/jtut, tests, VANPHONG back to LIVE text); the alias is gone.

## F1 — table (site · side/own · before → after). 111 chanceW sites scanned
OWN (the act's / event's own success or failure odds) → word():
| site | text | before → after |
|---|---|---|
| j4.js:18 | hint «Tháng 4 … tin biên ải (thắng: …)» = the year's border battle win roll (roll(55)) | chanceW(55) «khả năng cao» → word(55) «Tùy duyên» |
| j2.js:59 | fake-pregnancy card «lộ hay tráo hỏng thì bị ban chết» = failure odds of the swap itself | chanceW(100-…) → word(100-…) |
SIDE (a thing that comes along; stays on chanceW, 105 sites, listed by kind): pregnancy / night / lật thẻ / reward (j2:219·253, j22:43, j42:598, j75, j79:1044, jroute, jvisit, j20:35, j71, jgift) · caught / seen / leak / confess / rumour (j6, j63:575, j78, j83, j15, jhouse, jsrvroad, jmem, jmline, jmoment, jtsb, jrcv, jaudit:35, j25, j34, j92, jmcwarn, j42 betray/spy/flirt/jealous) · death / punish / abort / poison (j22:69·75, j42:531·647·650, j79:870·1604·1605, jaudit:281, jillcure ×11 cure/worse/die) · weather, pet, promotion kiêu, rise to phi (jweather, jty, jpetcare, jpromsv, j8:399, j42:454·455·507, jsrvroad:81) · other side rolls (j13:43·63, j2:184, j4:18 vu cha, j54, j55, jdis, jecon, jemoact, jkc2, jthaiy, jcycle, jworld2, jpq/jpoison Kèm rows). Each prints a roll that is NOT the act's success/failure (the act carries its own lead word). No site was changed beyond the two above. HUD cells (chanceLvl) untouched.
Scan: dev/test/chance-word-scan.js — the two OWN sites must read word(), must not read chanceW; prints the chanceW sites left (105).

## F2 — «Nghe ngóng cho chủ» vs «Canh chừng» (accepted by E2)
Built servant deck: ONE door «Dò la cho chủ» (jdoor5 + jone d_srv1: nhẹ = Nghe ngóng + Canh chừng variants, vừa = Tự đi dò la). Nghe ngóng only appears as a variant inside the door's Thành row, not as its own button. Nothing to merge, no code change.

## Tests (this box, ac2b082c)
text-hygiene PASS · chance-word-scan OK · e2-simplify-b ALL OK (Fold 755x1000 + iPad 1180x820, old-save case, 0 page errors) · tmk-warn PASS (old 5-scale words back). Since r2 only edits two strings vs d457c91e, the other r1 runs (e-n4-serv, illness-cure, preg-card …) are not repeated. Shots: harness title cover blocks real shots (same as RV-E2-14); DOM text checked. quickcheck.sh exceeds the box's 2-min shell limit; not completed.
~100% F1/F2 / ~100% chơi được
