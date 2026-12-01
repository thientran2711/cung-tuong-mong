# D-PLAY-A — C-PLAY-1 rows B5 · B36 · B32 · B66 (01/12/2026)

PRIORITY #1 CHECK: OD L221/L228 (side-chance ladder Rất thấp…Rất cao), L2221–L2228 (7-word act ladder) | ledger row 12 «Side-chance ladder Rất thấp…Rất cao … LIVE (sub-odds)» | VANPHONG l.66–68 (act odds = 7 words; side chances = Rất thấp…Rất cao, «khả năng …») | E2 STATUS 30/11 10:05Z «E2-ODDS-WORD scope narrowed (law 16): OD L221/L228 keep side chances on chanceW» (landed LE-1 9c449a57, dev/test/chance-word-scan.js) | j13 treatMissW note «RV-212 r1: chanceW stays for the side chance (treatStep)» | main: jkiep.js:38, j52.js:55, j42.js:509–510, jts.js tsSrvRows, j19 kitLineRange, jk2b kitOptModel | review/*: none on B32/B66; e2-odds-word(-rv-e2) = landed | claims: D-PLAY-A only (this seat).
KIT CHECK: reuses the kit option frame kaNorm1 (j63) + its CẦN row via `data-why` → guessWhy (j19), kit table rows kitRows (§51) + kitNeed; no new part, no CSS. dev/kit/KIT_CHECKLIST.md read.

Seat: D-PLAY-A session_01964izFwifGj2qiXc9vRQvG (opus), Foreman D c5 session_01964izFk2hpoJ95H8HxaTRg. Branch **review/d-play-a 62df2fe7** off LIVE 269f21d2 (origin/main). Sources + tests only; no built index.html / sw.js (CDN 403 here: stubbed to 404 in every test).

## Verdict per row
| Row | Verdict | What |
|---|---|---|
| B32 | **FIXED** (law 3, family) | «Đổi thân phận» on the «Thân phận kiếp này» card: the refusal «Kiếp trước dở dang…» sat under green ĐƯỢC (jkiep wrote it into the button's small; the kit reads a small as Tốn/Được). Now the reason is the kit's CẦN row (`data-why`, ✗ red chip) and the small keeps the real Tốn «Phúc duyên 100» / Được «thân phận mới». Same card, poor state (j52): «Cần 100 Phúc duyên, đang có 0» sat in Ghi chú under a vague CẦN «chưa đủ điều kiện» → CẦN «✗ thiếu Phúc duyên (cần 100, có 0)». |
| B66 | **FIXED** (law 3, family) | Mệnh truyện «Công lao 8/8 · đủ thì lên Cung nữ nhị đẳng» → the line names what still blocks, read from the ONE gate rows of the «Xét phẩm» box (jts `tsSrvRows`): «8/8 · đủ công lao; lên Cung nữ nhị đẳng còn cần: Chủ tin 25/35; đỗ khảo hạch Nội vụ phủ (mở khi đủ các điều trên)»; công lao short: «2/8 · lên … còn cần: công lao đủ 8; Chủ tin 25/35; …»; all met: «đủ cả: cuối tháng lên …». Family (every rank-up / reward line in the same rows): «Ban gả … đủ thì có người xin cưới» was a promise; the real rule (j42:315) is a monthly chance from the master weighted by her trust → «đủ: mỗi tháng <chủ> có thể ban gả (càng tin ngươi càng dễ)». Consort side already lists every condition (j6 «Điều kiện sắc phong» kitReqRows) — no change. |
| B5 | **NOT A BUG by the canon — no change (law 16 / 17)** | Home side panel «Có thai (năm) Rất thấp» / «Lật thẻ Thấp» = the owner's side-chance ladder (OD:L221 «side chances (pregnancy, reward, card turned…) use the ladder Rất thấp/Thấp/Vừa/Cao/Rất cao like the status cells»; OD:L228 «Có thai/Lật thẻ on the Rất thấp…Rất cao ladder»; ledger row 12 LIVE; VANPHONG l.67–68 re-stated by conc-up2 MAIN 202 29/11). Law 7's seven words are the ACT's own odds. Changing it would undo a working owner rule → needs the owner (FOR MAIN below). |
| B36 | **words: same as B5 (no change)** · **brackets: KIT REQUEST** | «khả năng vừa» (bị bắt nạt), «khả năng rất cao» (quen một người mới), «bệnh đỡ một bậc: khả năng cao» are side chances (j79:898, j13:48 — RV-212 r1 ruled treatStep a side chance). The raw brackets are real: kitLineRange's range/ways note «(khả năng từ X đến Y; một trong: …)» is read by kitOptModel as a KÈM continuation → shown red under KÈM in the «Hầu việc · vừa» row. Kit reader code (j19 / jk2b) = kit keeper only (law 9) → **KIT REQUEST K-RANGE-NOTE-KEM** at the end of dev/kit/KIT_REQUESTS.md (branch), no kit code touched. |

## Family scan (law 11) — dev/test/refusal-gain-scan.js (new)
Reads every kit button's gain rows (.kr-duoc / .kr-thanh) on every act surface (AA.surfaces: Hành sự, people, staff, kids, inv, art, story, rel, fac, home, every place) × 6 states (dau / cao / hau / thai / toi / poor = no bạc, no khắc) + every deck tier door + the identity card (poor + lock) + the cung nữ deck; a gain item that reads as a refusal / condition = a hit.
| Build | Device | kit buttons read | refusal under a gain row |
|---|---|---|---|
| LIVE 269f21d2 code (branch before the fix) | Fold 755x1000 | 18 312 | **1** (Thân phận · lock «Đổi thân phận») |
| LIVE 269f21d2 | iPad 1180x820 | 18 011 | **1** (same) |
| branch 62df2fe7 | Fold 755x1000 | 16 552 | **0** |
| branch 62df2fe7 | iPad 1180x820 | 17 425 | **0** |
WIDE=1 eyeball pass (every gain on a DISABLED button, 64 unique texts): all real gains («Danh ++», «Sủng +4», «3 tháng dễ có thai hơn» …) — no other refusal.

## Forced gate — dev/test/d-play-a.js (Fold 755x1000 + iPad 1180x820, hasTouch, the locked button tapped by touch; picture-wait scenes hidden)
- LIVE 269f21d2: **22 FAIL** (B32 lock ×2 + poor ×3 per device; B66 Công lao ×5 + Ban gả ×1 per device).
- branch: **ALL OK** (B32 CẦN/ĐƯỢC/Ghi chú + touch changes nothing; B66 setup, Chủ tin named, khảo hạch named, every blocking gate row on the line, never «đủ» while blocked, công lao short; Ban gả chance; old srv save loads; 0 page errors).
- MUTATION (each reverted alone, rebuilt, gate re-run): jkiep refusal back in the small → 5 FAIL · srvUpTxt back to «đủ thì lên» → 11 FAIL · Ban gả promise back → 3 FAIL · j52 poor without data-why → 3 FAIL. All caught.
- Real-touch walk (title «Chơi một mình» → «Bắt đầu kiếp mới» → «Tiếp» → «Bỏ qua», Phúc duyên 999 + kiếp dở dang lock): branch «Đổi thân phận (−100 Phúc duyên) CẦN ✗ kiếp trước dở dang… TỐN Phúc duyên 100 ĐƯỢC thân phận mới» (Fold + iPad); LIVE «CẦN chưa đủ điều kiện ĐƯỢC Kiếp trước dở dang…». Shots looked at (scratch, not in git): /home/user/wt/dplaya-shots/g (br-fold, br-ipad, live-fold, fold/ipad-b66).

## Gates
- one-core-guard: PASS (inlineNow 2607 ≤ baseline 3592, 0 fails).
- oldsave-r1 (LIVE build saves → branch build, 755 / 1180 / 1366): all ok, 0 page errors, no overflow.
- kit-std-scan (REPORT_ONLY, Fold + iPad): LIVE 0 · branch 0 (X01–X23 all 0) → ≤ LIVE.
- 0 deletions: no file / feature removed; the 4 «−» lines are the 4 edited lines (jkiep 1, j52 1, j42 2).
- Words per VANPHONG (cổ trang; no %; odds untouched).

## FOR FOREMAN D → MAIN (owner question, law 16 — not asked by this seat)
C-PLAY-1 (and this order) read law 7 as «every odds = the 7 words»; the canon keeps TWO scales: act odds = 7 words, side / standing chances = Rất thấp…Rất cao (OD L221/L228, ledger 12, VANPHONG l.67–68, E2 30/11 10:05Z). If the owner wants ONE scale, it is her call (law 16); the switch point is `chanceLvl` / `chanceW` (j1:105–107, ~107 call sites, scan dev/test/chance-word-scan.js).
## FOR FOREMAN F (B66 root, not D's display)
The block itself is Chủ tin 47 → 25 from unanswered invites (B43, E2) — D only made the line say so. Gate rows stay F's `tsSrvRows` / j42 srvMonth (read only here).
## FOR FOREMAN B keeper
KIT REQUEST K-RANGE-NOTE-KEM (dev/kit/KIT_REQUESTS.md on review/d-play-a, end of file).
