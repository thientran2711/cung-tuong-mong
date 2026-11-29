# F-DEMOTE-RV — rank drops with no visible reason (BIG reviewer, Foreman F ROOT 9) — 29/11
PRIORITY #1 CHECK: OD 0 ('giáng phẩm', 'silent demotion') | main fa41179e: jpun punNote / j30 demote / j93 kmDiff gloom / jaccw gate / jspread D13 | review/* 0 | claims none.
KIT CHECK: reuses kitPanel notice (punNote «Bị giáng phẩm», KIT §8/§9), j93 kitGloom, jspread D13 queue. No new UI part, no CSS, no wording change.

## VERDICT: REAL — PLAY-STOPPER family (hidden notice). Fix on review/f-demote-rv (base LIVE fa41179e). LAND READY.

## Root cause (proved by real taps, Fold 755x1000 + iPad 1180x820)
The rank itself always drops through a told path (table below). The notice is what goes missing: **jspread D13 (sp13Movable / sp13Plan)
treats the «Bị giáng phẩm» kit card as an ordinary movable world card**. Title matches no SP13SLOT row and the drop happens at the turn of
the month (j30 demoteReview at endTurn, «Bình minh …» dawn), so FLIGHT-DAYQ dawnSlot moves it to a LATER buổi, behind the cap
(BAL.spread.cap = 2) and 12 other waiting cards. Meanwhile the HUD already shows the new rank; the j93 gloom waits (kmRankWait), and its
«Vì …» line disappears once the tuần turns (S.punLast.wk); a reload in the wait loses the card (D13 header: unseen card not brought back).
Trap trace on LIVE: `Array.splice < sp13Plan < sp13Tick < nextBuoi` removes «Bị giáng phẩm» from Q right after the dawn.
This matches all three robot lives: s24c (3→2 while a «Việc khó xử» card was up = the month roll's cards; 2→1 at «Bình minh mùa đông»),
s2p (2→1 at y10, no card in the save log), s27d (HUD «Thường tại» → «Đáp ứng», no card).
Note: S.rk.t is the LEADERBOARD trail (jrank rkTrack): it records only NEW highest ranks, never drops, by design — not a fault.

## Every path that lowers her rank (dev/test/demote-path-scan.py, LIVE fa41179e)
| site | write | how she is told |
|---|---|---|
| j14.js:7 | S.rank=0 | cold(): kit «Lãnh cung» card (cls end, rk:1) + gloom «Vào lãnh cung» |
| j30.js:13 | punDown(S) | demote(S) (incl. monthly demoteReview, warned a month ahead by awPre): punNote «Bị giáng phẩm» + gloom «Vì …» |
| j4.js:22 | punDown(S) | father executed: punNote «Bị giáng phẩm» |
| j8.js:103 / :122 | seatPut(p,punDown(p)) | punish sev 2 roll / deathSentence mercy: punNote |
| jpun.js:123 | punDown(S) | punGiang(S): punNote |
| jge.js:119 | S.rank+n (n<0) | GE loss: «Kết cục» card row «Phẩm vị: A → B» + gloom (designed, not a punishment) |
| jcoopworld.js:1062 | S.rank=nr | co-op same-seat tie: own kit dialog naming why (designed) |
| j42 / jkc / jkc2 S.rank=0 | — | life / road start, not a drop |
| jpun.js:124 | seatPut NPC | NPC branch, not hers |
All held punishments (jaccw «Sắp bị trị tội») fire later through the same cores → punNote. Every one of her drops calls punNote; the
fault is ONE shared step after it (D13), so the fix is there (law 11: one place, the whole family).

## Fix (review/f-demote-rv)
- jspread.js: `sp13Pin(m)` = kit rank marker (j93 kmRankCard: «Bị giáng phẩm», «Tấn phong», rank cards rk:1) or kit.pun (every punishment
  notice of hers); such a card is never movable, and `sp13RankFirst()` puts it right after the buổi's own news cards (RANK SCREEN FIRST, MAIN 179).
- jpun.js: punNote marks its kit notice `pun:1` (and the no-kit fallback `must:1`).
- No number, no text, no UI changed (law 4/7/9 untouched).

## Tests (real taps, dev/test/demote-notice-rt.js, built on rank-screen-first.js; fixture y05)
| case | LIVE fa41179e | fix |
|---|---|---|
| lowS: monthly Sủng review at a real month roll into winter (night → «Bình minh mùa đông» book → cards) Fold | FAIL: «Bị giáng phẩm» never shown (moved to a later buổi) | ok: news → «Bị giáng phẩm» → gloom «Vì lâu không được sủng (Sủng 7 dưới mức 18 của Tần hai tháng)» |
| lowS iPad | FAIL (same) | ok (same) |
| dil: heavy punishment from an option tap, Fold / iPad | ok | ok |
| demote direct, Fold / iPad | ok | ok |
MUTATE: jspread.js + jpun.js reverted → demote-notice-rt lowS 0/2 (card never shown); fix → 6/6.
demote-path-scan.py: 13 sites, 0 unclassified, pin present (exit 0); on LIVE the pin check fails (exit 1).
Regression: rank-screen-first.js 34/36 on the fix = 34/36 on LIVE (same 2 «monthroll» setup misses, pre-existing: fixture month roll no longer sends rank 1 to lãnh cung); punish-reason.js step 1 FAILS
identically on LIVE (pre-existing: its NPC-accused demote is now held by the jaccw gate, the test predates jaccw) — not caused by this fix.
Laws: 3/6 notice (reason in the same notice) restored; 11 whole family (every rank / punishment card); 4/7/9 untouched.
