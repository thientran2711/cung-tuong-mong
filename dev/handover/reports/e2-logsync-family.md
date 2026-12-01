# E2-LOGSYNC-FAMILY — jlogsync reads / rewrites ONLY her stat tokens (owner marker), whole family

Worker E2-LOGSYNC-FAMILY (opus) session_01DgYSWotsFG74yAX77Pz5sS, depth 2, opened by FOREMAN E2 root-c1 session_01DgYSWnTfenCcHiR8z79tmA. START_CTX ~3 % (own estimate; get_session reads 0).
Branch **review/e2-logsync-family a8b3c815** (base LIVE 66db13f1; 8cbf3fc6 code + tests · 897e6ebe rtNgBack test case + CHANGE line + site rebuilt · a8b3c815 lwOther without regex lookbehind (quickcheck 30-webkit-syntax caught it), site rebuilt).

PRIORITY #1 CHECK: OD law 3 (result names exactly what changed, real numbers) | main dev/build/jlogsync.js lsToks word rule (LIVE 66db13f1; origin review/log-sync da08b9af, log-sync-r2 deabc2aa = its history) | review/* review/e2-backlash-parity-rv-e2 d0fe9ee8 (RV-E2-59 70b9e5cf = one spot of this family: «nàng Sủng … và Danh …») | claims none on jlogsync.
KIT CHECK: reuses the existing Sổ ghi log line, the result card rows and chips (no kit part added or changed; the marker is an invisible character, no CSS, KIT_CHECKLIST: no line touched).

## 1. Before → after table (line source · sample · shown vs real BEFORE on LIVE · AFTER)
Sources found by the scan (§3) and the bot audit (§4); numbers from dev/test/logsync-owner.test.js (real functions, Fold 755x1000, «her own wrong line on the same stat in the same window» = the RV-E2-59 setting) and from bot runs.

| # | line source | sample (NPC = someone else) | BEFORE (LIVE 66db13f1): shown vs real | AFTER (a8b3c815) |
|---|---|---|---|---|
| 1 | jroute rtNgBack (review/e2-backlash-parity; scratch merge, §6) | «Hoàng hậu X mang tội vu cáo phi tần: Sủng -10 · Danh -8» | with the jlogsync fix but WITHOUT a marker: NPC real −10/−8, shown «nàng Sủng chạm đáy 0 và Danh -8» (her chain rewrote the NPC's token); RV-E2-59 saw «Danh −4» | lwOf(acc,…): shown «Sủng -10 · Danh -8» = real; her own line corrected instead |
| 2 | same form, test line (LIVE has no rtNgBack) | «X mang tội vu cáo phi tần: Sủng -10 · Danh -8» | NPC tokens read as hers: extra part «— Danh 0 → 5 (được khen)», her chain replay Sủng −2 ≠ header 8 | PASS: marked, = real, her chain = header |
| 3 | j9 trip | «X vấp ngã giữa chốn đông người. Danh -3.» | NPC real −3, shown «Danh chạm đáy 0» | «Danh -3» (marked) = real |
| 4 | jbalcore stealFail / jnf failTxt | «X định giành đêm … Sủng -3 · Đức -1» | printed with HER printer fmt (her Sủng pace): NPC Sủng −3 vanished («Đức -1» only); her chain replay Đức 25 ≠ 26 | fmtOf(a,…): «Sủng -3 · Đức -1» = real |
| 5 | j92 wdSell (via j8 sellItem) | «X lén bán … Bạc +10 … Danh -3» | NPC real +10/−3, shown «Bạc +2», «Danh chạm đáy 0» | «Bạc +9 … Danh -3» = real |
| 6 | jveil vlBuyNvp | «X đặt ở Nội vụ phủ …: Bạc -6» | read as hers: extra «— Bạc 589 → 597 (được bạc)» | marked, no extra part |
| 7 | j1 sgOf(p≠her) | «X được ngài để ý (Sủng +4)» | NPC real +4, shown «Sủng -5 → 0 (chạm đáy)» | «Sủng +4» = real |
| 8 | jpoison pgEffect (docngam / phanhuy) | «X … (Sức -25, ốm ba tháng)», «X nổi mẩn khắp mặt (Sắc -8)» | read as hers: extra «Sức 45 → 72 (hồi sức)», «Sắc 71 → 81» | marked = real (−25 / −8) |
| 9 | j92 wdRemark (bot, LIVE seed a) | «Hoàng hậu Y cười khẽ: “Trinh phi X à …” Danh -3.» | NPC Danh −3 shown «Danh -1» / «Danh -2» | lwOf(p): as written = real |
| 10 | jffav fin (festival winner) | «X: Sủng +2; Y bị chê vượt phận: Danh -3» | unmarked → read as hers whenever her Sủng / Danh moved in the window (bot: foreign tokens every festival) | nTxt → lwOf(p) (realN numbers): «X: Sủng +1» = real (real taps §5) |
| 11 | j71 cFin7 / fDay7 / fxFin7 / gift7 (NPC prize) | «X đoạt giải … (Sủng +2, Danh +2)», «X dâng thơ đứng đầu (Sủng +1, Danh +3)» | unmarked, asked BAL number (NPC real Danh +1 under her pace) | lwOf(w, pz7 / win7) → the NPC's real paced number, marked |
| 12 | jemoact eaN / «mất mặt» | «X viết thư nhà cho nguôi lòng, X Bạc −5» | read as hers (LIVE chain audit: Bạc miss «Ngọc Chiêu Bạc −5») | lwOf(p) |
| 13 | jrash / j70 / jtsb / jface face marks | «… nổi mẩn trên mặt: Sắc -10 khi chưa khỏi», «hủy dung: Sắc -x tới khi lành», «tát: Sắc -x vài tuần» | no stat moves (KIT_FACEFX lowers the SEEN Sắc): her own line read as a change, her Sắc chain off by 10 | marked «not a change» for everyone |
| 14 | jpq pqClan | «các phi tần nhà C Danh -x» | the house's consorts' loss read as hers | marked; when she is of that house: «; ngươi cũng chung nhà: Danh -x» (her own token) |
| 15 | scan-only builders (no bot hit) | j8 (search / sảy thai / mercy / item use), j30, j34, j54, j55, j67, j70, j72 (7 fns), j83, j92 (8 lines), jaccw, jdress, jecon, jface, jgift, jky, jlooks, jlost, jmort, jpetcare, jpma, jrcp, jshelf, jts, jtsb, jveil, jweather, jworld2 | same rule: «<name> …: Stat ±n» read as hers | lwOf(owner, …) / lwOther(…) at the builder |

## 2. The rule (code)
- **j1** `LW = U+2063` (INVISIBLE SEPARATOR, line-break class AL: never a break, never seen). `lwOther(s)` puts LW before every stat word followed by a number; `lwOf(p,s)` = lwOther when p is not her, and prints **p's real change**: jlogsync wraps `ap(p,…)` for p≠her and records per stat what it really applied (`LWR`, the stat pace of that person); a token whose asked number was paced prints the applied one (0 → «Danh không đổi»). `sgOf(p≠her)` marks. `fmtOf(p,o)`: someone else's changes (was HER printer `fmt`, her pace).
- **jlogsync** `lsToks`: a token with LW before it is skipped — **no word guess any more** (the «a word before the token = someone else's» rule is gone); `repl` never rewrites a marked occurrence (same text about someone else in the same line stays). Header comment updated. `dev/test/log-sync-inpage.js` (the chain audit) follows the same marker rule.
- 39 dev/build files, +138 / −109 lines; no BAL key added (law 4: every number printed is the applied one or the BAL constant as before).

## 3. Scan (law 11) — `python3 dev/test/logsync-owner-scan.py [dev/build] [--all]`
Template literals holding another person's name (`${x.name}`, NM, wdNm, Nm, npwNm …) + a stat token / printer:
| build | literals | MARKED | FACE (pre-tap face, never a Sổ ghi line) | HERS (names «ngươi») | OPEN |
|---|---|---|---|---|---|
| LIVE 66db13f1 | 361 | 2 | 100 | 92 | 167 |
| 897e6ebe | 360 | 92 | 95 | 75 | 98 |
OPEN after = read one by one: her own act results (Mua / Bán / Trả / Nhận / Mời … Bạc ±n), info rows with no signed number («Sắc ${s.sac}»), the label-before-name form («Danh ${NM(t)} -n», owner explicit by the name), children's Tài («Tài ${k.name} +n»: no regex token), inner literals already inside an lwOf (scanner sees the inner one), BAL hint faces. Second finder (ap(x≠her,{k:E}) + a token printing E on the same line): 86 hits on LIVE → all marked or hers-only branches.

## 4. Tests
### 4.1 dev/test/logsync-owner.test.js (her vs NPC per builder; real functions; RV-E2-59 setting)
- **a8b3c815: LOGSYNC OWNER PASS · marker on · cases 20 (rtNgBack SKIP: not on LIVE) · fail 0 · page errors 0** (9 builders × NPC / her: RV line, trip, stealFail, rashGive, sellItem, vlBuyNvp, sgOf, pgEffect docngam, pgEffect phanhuy; + rtNgBack when the build holds it).
- **LIVE 66db13f1: FAIL 9 / 18** (rows 2–8 of §1: (a) NPC tokens unmarked, (b) rewritten, (c) her chain ≠ header).
- scratch merge with backlash-parity (§6): **PASS 20 / 20** incl. the real rtNgBack line.
### 4.2 Bot audit dev/test/logsync-owner.js (dev/test/logsync-owner-inpage.js; 6 steps × 100 actions; seeds sens 12345 · rand 4242 · sens 777)
| build | lines | marked | foreign (unmarked token = an NPC's real change, or a claim with no change of hers) | NPC tokens rewritten (real) | marked tokens = someone's real change |
|---|---|---|---|---|---|
| LIVE | 1114 / 838 / 1263 | 0 | 84 / 54 / 64 | wdRemark −3→−1/−2, fDay7, festival Sủng (2 / 3 / 7 flagged) | — |
| 897e6ebe | 1261 / 953 / 1255 | 16 / 32 / 26 | 45 / 18 / 43 — **none an NPC's**: her own claims with net-zero change (see §7) | **0** (remaining flags = the same line folded twice by logChoice, token present and marked) | 16/16 · 27/32 · 14/26 (the rest: a child's Tài, changed outside ap; face marks = no stat change) |
### 4.3 Chain audit dev/test/log-sync.js (her Sổ ghi replays to her header), same seeds
LIVE (its own audit, word rule): misses 4 / 0 / 0, drift 20 / 22 / 14, stale 0 / 4 / 2. 897e6ebe (marker rule): misses 9 / 4 / 13, drift 9 / 6 / 4, stale 8 / 3 / 1, page errors 0. Lives differ by seed (start draws differ between builds), so counts are not 1:1. Every after-miss read: her own lines only — «Thiếu lễ …: Đức -1» with Đức +1/−1 net 0, «Xin ân điển: … ban Sủng +2» with no Sủng applied in the window, «Ngươi để lời … quá hạn» Danh, monthly Sức — no NPC token. These her-claims were hidden on LIVE because a word stood before the token («ban Sủng», «thêm Sủng») and the word rule skipped them; §7.
### 4.4 Real taps (Fold 755x1000 + iPad 1180x820; scratch shots /home/user/wt/logsync-shots, looked at each)
Festival «Tiết Vạn thọ» card (ffavDay), she has met the consorts; tap «Dâng lễ chúc thọ» (Nhẹ) with the mouse; then save → read the saved slot → reload → deser.
| device | build | line in Sổ ghi | NPC real (before → after) | her header = saved slot = reloaded |
|---|---|---|---|---|
| Fold | 897e6ebe | «Cao Mộng Dao: Sủng +1; Tô Uyển Dung bị chê vượt phận: Danh -3; Ngươi được khen lễ độ» | Sủng +1, Danh −3 | ✓ Sủng 8 · Danh 33 · Đức 45 · Bạc 210 · Sức 70 |
| iPad | 897e6ebe | «Đường Bạch Lộ: Sủng +1; Ngươi được khen lễ độ» | Sủng +1 | ✓ same |
| Fold / iPad | LIVE | «Đường Linh Lung: Sủng +1; … Nhâm Tư Dao mất mặt: Danh -1» / «Điền Mi Trang: Sủng +1; …; Lâm Tịnh Sơ bị chê vượt phận: Danh -3» (unmarked) | +1, −1 / +1, −3 | ✓ (her stats did not move, so LIVE did not rewrite here) |
Result card (Fold shot): chips «Hoàng hậu Cao Mộng Dao: Sủng +1», «Quý phi Tô Uyển Dung bị chê vượt phận: Danh -3», «Ta được khen lễ độ» — the marker is invisible, no extra glyph, no overflow; the long chip wraps at its space exactly as a LIVE chip of that length. 0 page errors. Odds words on the faces (Mong manh / Khó lường / Tùy duyên), no %.
### 4.5 Other
- review/e2-backlash-parity scratch merge: backlash-parity **PASS** (cases 60 · BEFORE split 15 · AFTER split 0), blood-parity **PASS**.
- Family tests on the build (after / LIVE): ffav-audit **PASS** 90 cases / PASS; emotion-acts-lines broken 0 / 0, page errors 0 / 0; dress-offence-bot crashes the same on both (harness, not this unit).

## 5. VANPHONG
New player words: «<Stat> không đổi» (someone else's asked change that the pace made 0); «; ngươi cũng chung nhà: Danh -x» (jpq); CHANGE line «Sổ ghi nay chỉ chỉnh số của ngươi cho khớp với bảng; số của phi tần khác, cung nhân, con cái ghi đúng phần họ thật được hay mất, không còn bị chỉnh nhầm theo số của ngươi.» No %.

## 6. Merge with review/e2-backlash-parity-rv-e2 d0fe9ee8 (70b9e5cf)
Git merges clean (no conflict) — **but 70b9e5cf's wording MUST NOT stay**: «nàng Sủng −a và Danh −b» relied on the word rule this unit removes; kept as is, the accuser's tokens are read as hers again (proved: scratch merge without the change → «nàng Sủng chạm đáy 0 và Danh -8», test FAIL). Lander line (jroute rtNgBack, replaces the `const on=…` line):
`const ln=\`${pre||""}${Nm(acc)} mang tội vu cáo phi tần: ${lwOf(acc,\`${statTxt("sung",ds)} · ${statTxt("danh",dd)}\`)}${dO?…}${dG?…}.\`;`
(her own accuser line is unchanged: lwOf(S,…) returns it as is). Proved on scratch merge 8cbf3fc6 + d0fe9ee8 (not pushed): logsync-owner.test PASS 20/20 incl. «Hoàng hậu X mang tội vu cáo phi tần: Sủng -10 · Danh -8 · Ngươi oán … +10 · … oán ngươi +10» = real; backlash-parity PASS; blood-parity PASS.

## 7. Found, not this family (her own claims; surfaced because the word rule is gone)
Her builders that print a change that did not land in the same window: jamove «Xin ân điển: … ban ${fmt(favorW(S))}» (Sủng +2 printed, nothing applied in the window), j85 deed «Đức ±1 vì thỉnh an …» with net 0, jaudit thiếu lễ «Đức -1» with +1/−1. jlogsync now treats them as hers (true) and appends the real change; the builders themselves should print the real result (law 3) — a follow-up unit, not done here.

## 8. Quickcheck a8b3c815 vs LIVE 66db13f1 (`CTM_LIVE_REF=66db13f1 quickcheck.sh --runs 3`)
**perf PASS** · open 2368 ms · **old save ok** (LIVE save loads + plays a buổi, 0 errors) · median new/live: render 239/216 ms, tab 307/352, buổi 1391/1389, tasks>200 19/21.
Core gates PASS except: 92b-look-family FAIL 2 and 95-next-dead FIX-6 FAIL 4 = the counts RV-E2-58/59 proved pre-existing on LIVE (no look panel / next code touched); 90-button-crawl was KILLED at its 600 s cap (rc 143, the box ran the family tests at the same time) — re-run alone: see §9.

## 9. Button crawl re-run alone (a8b3c815, root index.html, Fold)
`node dev/test/button-crawl.js --fast` → **BUTTON CRAWL PASS · taps 105 · PASS 105 · FAIL 0 (dead 0) · WARN 1 · SKIP 1** · GATE PASS (725 s: over the hook's 600 s cap on this box, so the hook's rc 143 was the cap, not a fault).

## 10. Verdict asked
RV READY review/e2-logsync-family a8b3c815. Reviewer notes: run `node dev/test/logsync-owner.test.js <url>` (LIVE FAIL 9/18 → PASS), `python3 dev/test/logsync-owner-scan.py`, `CH=100 node dev/test/logsync-owner.js <url> 6 sens 12345`; landing with backlash-parity needs the §6 rtNgBack line (70b9e5cf wording reverts). Scratch shots: /home/user/wt/logsync-shots (not committed).
