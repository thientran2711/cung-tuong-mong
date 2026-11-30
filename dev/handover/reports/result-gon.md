# RESULT-GON — report (worker session_018GAZkA2bxh1EmbGz1zfChh, child of MAIN 204), 29/11

START_CTX ~3 % of the window; ended ~15 %. No rollover needed.

PRIORITY #1 CHECK: OD 26/11 ~04:40Z «tràn lan đại hải» + OD row 29/11 19:34Z | main: dev/build/jnsieve.js ONE-SIEVE (nsCard, nsHerLine, nsNpcLine, recPush), j63 kaKnowSince/KAK (the path), jnotice kitKnowFlush / kitNoUnkDom | review/*: news-layout 87bf752d, news-empty-line2, result-panel-fit 6eacd8ab (layout only, no overlap), result-gon-handover 1e3a8d25 (pointers, reused) | claims: RESULT-OUTCOME session_018GAZkC2jCuC5gahvxqfeV1 owns the outcome rows (agreed by message: I do not edit j63).

KIT CHECK: reuses kaRows result card rows (.kr / .krl / .krv / .kitem), kitKemRow, the .kalog «Xem đủ trong Sổ ghi» line, kitNotice (kind know), kitNoUnkDom, recPush / recMerge Sổ ghi record. No new CSS, no new frame. New row kind «Tin» = the same kit row markup with its own label.

## Owner fault
29/11 19:34Z (iPad, LIVE c019fcef): a Hành sự result panel listed ~20 lines of palace chatter above MẤT / KÈM. «Tôi đã nói cái danh sách này phải làm gọn lại rồi mà».

## Root cause (reproduced)
The result card (j63 resultShow) pushes EVERY knowledge line learned since the act's snapshot (KAK: kitKnow / noteAdd / intelAdd, j63 kaKnowSince) into «Được». When the card's span runs over a buổi / day / tuần change, that is the whole palace day: rank changes (rk:), harem records (hr: «quát mắng», «tặng hoa»), «xưng danh» (id:), «Nghe nói … kỳ ngộ», Sổ notes — none sieved, none capped. Familiarity rows («X: biết tên») also stack (4–5).

## Fix (dev/build/jnsieve.js only + 1 hook line in jnotice + 3 BAL keys)
- `kaKnowSince` wrapper → `nsNewsSplit`: her act's own learning (same buổi, not a news key, not other people's business) stays in Được; everything else is NEWS.
- `nsNewsW` weight: danger / evidence naming her 6 > touches her or her people 5 > evidence / poison in the palace 3 > rank change of a named consort 3 > birth / death 2 > intel 2 > else 0 (Sổ ghi only). Kept: at most `BAL.news.card.newsMax` = 3 with weight ≥ `newsMin` = 2, first sentence only, duplicates merged («X được tấn phong …» / «X nay được tấn phong …» = one).
- Kept news moves into its own kit row **«Tin»** after Mất (not a gain). The rest: written to the Sổ ghi (`recPush`) when the log does not already hold it, counted in **«Xem đủ trong Sổ ghi (+n)»** (n = folded news + folded familiarity + nsCard folded people).
- Familiarity rows capped at `BAL.news.card.knowMax` = 2 (target / title people first); the rest one Sổ ghi line. actwalk-scan still 0 steps unshown.
- `kitNoUnkDom` on the card: no «???» («Tần ???» was on the LIVE still).
- Family: Tin báo «Ngươi biết thêm N điều» (`jnotice kitKnowFlush` → `nsKnowCap`): same news cap; many «X xưng danh với ngươi.» = one line with every name. `kitKnowMany` lists (sắc phong of SELSCENE) are never cut.
- Night card (jne kitNightEnd): uses kaResultRows only, no KAK day-log → nothing to cut (its people rows already go through nsCard). Looked at Fold still.
- #dawn week panel (j18/j68i/j87 week book): a curated week book with per-group caps, not a raw day-log dump; 4–6 lines in every run → left unchanged. **MAIN: say if she wants it cut to 3 too.**

## Before / after (dev/test/result-gon-scan.js, 8 tuần, bot acts whose card spans the buổi change = the owner's case)
| panel | LIVE c019fcef | review/result-gon |
|---|---|---|
| result card lines, max | 26–29 | 16–19 (rest = her own stat / item rows, see note) |
| palace-news sentences per card, max | 6–8 | ≤ 3 (pass, 3 seeds) |
| «biết tên» rows per card, max | 4–5 | ≤ 2 |
| cards showing «(+n)» | 0 | 14–24 of ~35 |
| «???» on any panel | 0 in scan; 1 on the owner-case still («Tần ???») | 0 |
| Tin báo know notice items, max | 6–7 | 6 (news ≤ 3; xưng danh merged) |
| owner-case still (10 palace lines injected) | 11 lines, «???» | 4 lines: Mất + Tin ×3, «Xem đủ trong Sổ ghi (+7)» |

Note for RESULT-OUTCOME / MAIN: the remaining long cards are her OWN rows of the time that passed inside the span — buổi stipend «Bạc +98», tuần allotment «Lụa Hàng Châu / Trà / Băng đá … vào Tư trang» ×5, «Ân tình −4 · sang tuần mới», Thái hậu / Hoàng hậu feeling rows. Those are outcome rows (RESULT-OUTCOME's), not news; told them.

## Tests
- result-gon-scan.js: PASS (seeds 1, 2, 3); LIVE FAILs 3 of 5 checks.
- one-sieve.test.js 8 tuần: PASS 7/7. news-sieve.test.js: PASS 10/10 (LIVE 10/10). kit-kem-row.js: PASS. actwalk-scan.js: walks 50, familiarity not on a card 0, page errors 0.
- ka-know.js: 4/6 on branch AND on LIVE (learnTrait cases, pre-existing since nết-open) — unchanged.
- 0 page errors.

## Stills (looked at; CDN img/_review/result-gon/): after-fold, after-ipad, before-fold, before-ipad (.webp). Also looked: night card Fold.

## Branch
review/result-gon on LIVE c019fcef, built (index.html + sw.js). Deletions vs LIVE: 10 lines, all edited lines (jbal2 card row, jnotice flush line, jnsieve export, index.html / sw.js rebuild). CHANGE.txt left to the coordinator; suggested line: «Khung kết quả gọn lại: chỉ việc của ta và tối đa 3 tin liên quan đến ta (dòng Tin), còn lại xem trong Sổ ghi.»

## r8 (MAIN 207 nit on r7 c7d11b24, KIT §7 item 5)
Fault: «một vị Phi sai người sang mời cùng chơi với ta» sat in «Được» (same-buổi KAK line, not tagged as news).
Fix (jnsieve only): NW_TOWARD — another person's deed toward her (sai người sang / sang mời / mời ta|ngươi / ghé chơi / ghé thăm / đến thăm / gửi thiệp|thư|lời / tặng|ban … cho ta|ngươi) is NEWS, weight 5 (touches her) → «Tin»; her own learning forms («Ta / Ngươi biết|nghe|gặp …», «Biết được», «Dò la», «Sổ ghi thêm») stay gains. Key `news:` (j28 newsAdd rumours «Nghe nói …») added to the news keys; her own `n:` (Sổ note) / `i:` (tin) learned by her act are exempt from the other-people rule — this also restores ka-know 4/6 (r7 had dropped to 2/6).
Family scan: result-gon-scan.js gains check «no invitation / visit / message line in Được»: r7 FAIL («Lư Ngọc Khê sai người sang ghé chơi cung ngươi.» in Được) → r8 PASS (seeds 1, 2, 3). Unit: the exact line → r7 «Được», r8 «Tin».
Tests r8: result-gon-scan PASS ×3 seeds, one-sieve 7/7, news-sieve 10/10, kit-kem-row PASS, ka-know 4/6 (= LIVE; learnTrait cases pre-existing), 0 page errors. Stills looked at: Fold 755x1000 + iPad 1180x820 (Được: «Ta biết được…», Tin: the invitation).

## HANDOVER (worker rolled at ~41 % ctx, START_CTX ~3 %; 29/11 ~22:10Z) — r9 NOT started
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217; repeated by the owner 16/11 09:20Z — she is tired of reminding)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 25 % of the window, and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 25 % of the window, ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).

r9 order (MAIN 208, 29/11 22:09Z): LC46 POST quickcheck TEXT-HYGIENE — result rows over 70 chars, e.g. «Thường tại Mã Lạc Tuyết: tính Thật thà, Vì gia tộc → thiện cảm với ta +4» (72, a «Vì sao» row: j63 kaWhy* / kr-vi rows) and «Hậu cung truyền nhau: Liêu Thục Hoa ở tận Chung Tú cung, dù ở xa vẫn được ngự giá; ai cũng biết ân sủng ấy không nhỏ.» (117, a KAK news line → jnsieve nsNewsShort keeps the first sentence only when its first part ≥12 chars; here the sentence has no early stop → cap it). Fix the WHOLE family (every result-row source ≤ 70, VANPHONG), on top of review/result-gon-r8 5f82b8a2 → review/result-gon-r9 → RV-211 session_018GAZkAD1HCPgv9Fve4FCf7, cc MAIN 208 session_018GAZk9q5AvMoeadXqGHBxW.
Pointers: news lines = jnsieve nsNewsShort (card form; full text stays in Sổ ghi) — add a ≤70 cut at a clause boundary («;», «,», «—»); «Vì sao» rows = j63 kaWhy* (owned by RESULT-OUTCOME session_018GAZkC2jCuC5gahvxqfeV1 — coordinate, e.g. drop the «tính …» list when the row is >70); scan = dev/test/result-gon-scan.js (add a «.kitem text ≤ 70» check over every row kind); the LC46 quickcheck that flagged it is MAIN's tool ([resrow] TEXT-HYGIENE).
