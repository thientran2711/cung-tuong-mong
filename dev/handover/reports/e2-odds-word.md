# E2-ODDS-WORD — F1 chanceW → word() (law 7/4/11) + F2 Nghe ngóng look-alike

Branch sha f76578da.
PRIORITY #1 CHECK ('chanceW|khả năng cao'): OD 0 (L221/L228 = the old 5-scale ruling, see FOR OWNER) | ledger 1 (row 12) | claims 8 | main 15 | review/* 0 | archive 0. Branch review/e2-odds-word = LIVE 1570d181 + merge of review/e2-simplify-b-rv-e2 d457c91e (F2 touches its file jagknow) + this change. Seat: E2-ODDS-WORD session_01DgYSWpJT4u3pEn6Lircten. Read: START_CORE ★18 laws, E2-SUCC-3011, E-common.md (E-COMMON-3011.md does not exist on the handover branch).

## FOR OWNER (law 16/17 conflict, told to E2 in a message; done as ordered, reverts in ONE line)
OD L221 + L228 (ledger row 12, 14/11) ruled: side chances (có thai, bị lộ, chết…) read on the 5-word scale Rất thấp…Rất cao, NOT the act ladder («Liều» on «có thai» annoyed her). E-ODDS2 / E-F4FAC parked it as an owner question. The order (+ law 7 «7 equal bands») moves them onto the 7-band ladder. Done as a thin alias: `chanceW(n)=n<=0?"không thể":word(n)` (j1.js). To revert: restore the old body (old text kept in git history). HUD status cells (Có thai năm / Lật thẻ / Hiểm sinh nở: chanceLvl, L228 explicit) are NOT touched. Reading note: a risk word now reads «bị đánh chết: Vững» (= likely), same ladder as acts.

## F1 — what changed
- j1.js: chanceW = alias of word() (BAL.odds.cut via oddsLv); CHW (old «khả năng …» regexp) retired (never matches). 111 call sites in 49 files keep calling chanceW → all now print the 7 words (no call site retyped, so no site can keep a private scale). jpoison / jpq (2 raw `khả năng ${chanceLo()}` Kèm rows) → chanceW; j55 ccWord → chanceW; jweather / jaudit fallbacks «khả năng thấp» removed; jtut help line example «có thai: Hiểm».
- j17.js oddsLead: the act's own lead word is looked for only in the FIRST segment, so a side-chance word later in the line (now a ladder word) cannot suppress the card's own odds word (else cards with p + side chance would lose their meter).
- VANPHONG.md l.67 rewritten in place (law 14): one ladder; l.68 HUD cell row kept.
- Scan: dev/test/chance-word-scan.js (source scan fails on any «khả năng thấp/vừa/cao…», «không có khả năng», chanceLo outside the HUD files, and on chanceW not being a thin alias; `--table` = call sites per file: 111 sites / 49 files, j42 16 · jillcure 11 · j79 9 · j2 4 · jaudit 4 …).
- Same numbers → same word as the rest of the game (BAL.odds.cut 18/31/44/57/70/83):
| n | before (chanceW) | after |
|---|---|---|
| 0 | không có khả năng | không thể |
| 3 | khả năng rất thấp | Mong manh |
| 10 | khả năng thấp | Mong manh |
| 20 / 30 | khả năng vừa | Hiểm |
| 40 | khả năng cao | Khó lường |
| 50 / 55 | khả năng cao | Tùy duyên |
| 65 | khả năng rất cao | Có cơ |
| 75 | khả năng rất cao | Vững |
| 90 | khả năng rất cao | Rất vững |
No % anywhere (text-hygiene PASS).
- Tests updated to the new words (old text asserted «khả năng»): illness-cure.test, preg-card, receiver-choice.test (l.58), tmk-warn.test, delayed-risk.

## F2 — «Nghe ngóng cho chủ» vs «Canh chừng»
Checked on the built deck (servant seed 11, Fold): the DECK already shows ONE door «Dò la cho chủ» (jdoor5 re + jone d_srv1 tier: nhẹ = Nghe ngóng + Canh chừng variants, vừa = Tự đi dò la); «Nghe ngóng cho chủ» is not a separate button — it only appears as a variant inside the door's Thành row (the raw cards exist in `deck` but the door swallows them). So the look-alike RV-E2-14 N4 saw is already one button with both outcomes kept as real variants (L2897); nothing to merge, no code change. Their results differ in kind (Nghe ngóng = evidence about a consort at once; Canh chừng = see deeds at the master's palace over the buổi), so keeping both as variants of the one nhẹ is right.

## Tests (this box)
text-hygiene PASS · chance-word-scan OK · e2-simplify-b ALL OK (Fold+iPad, 0 page errors) · e-n4-serv ALL OK · illness-cure ALL OK · ill-root ALL PASS · preg-card PASS (Fold+iPad real taps) · tmk-warn all PASS («Mong manh», «không thể» seen on the take card) · odds-scales-scan OK · odds-offladder-scan 0 «khả năng:» templates, 0 page errors · odds-word-scan 2 FAIL = comments/story lines (j2.js:127 regex comment, jctn.js:2 owner quote), not game text (not compared on LIVE). receiver-choice.test: 3 FAIL (unclassified acts tyrob/tyrobl/kidAsk/kidWatch, stf2BribeW) — not wording; its law-7 line (bị nhìn thấu) passes. Old save: e2-simplify-b E (old save loads) ok. Fold/iPad: harness tests above run on both; my own shots were blocked by the boot/title cover (same harness limit as RV-E2-14) so the check is DOM text, not pictures.
~100% F1/F2 done / playable build.
