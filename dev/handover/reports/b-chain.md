# B-CHAIN — chain-audit recs CA-B1..CA-B4 (MAIN 217 order 15:30Z; worker of Foreman B)

PRIORITY #1 CHECK: OD «theo hầu» / «Kỳ ngộ» / «Ban cung» / «Sáng nay» read via START_CORE laws 2/3 + chain-audit.md (7d822e7c) | main: LIVE 5b9b9830 → rebased on LIVE e4aca93f | review/*: no b-chain / sáng-nay branch; E2 lanes e2-night-flow / e2-simplify-b untouched (night + servants = E2) | claims: CA-B1..4 CLAIM Foreman B child 3 16:05Z.
KIT CHECK: reuses kitPanel (news, view) · kitRows · kitItem sm · kitDayTitle §94b · kitNotice §42.2 chipGo · kitStageRail label item · kit result card (chooseM/logChoice) · kbtn alt. New kit part K-SANG-NAY = KIT §107 (KEEPER OK with 1 FIX by B-KIT-ROWS-5 17:40Z; FIX applied in 7ec65d2a).
START_CTX ≈ 3 % (get_session reads 0; own estimate). Depth 4. Rollover not reached.

## Branches
- `review/b-chain-ca4` 7ebf70ea — CA-B4 alone (on LIVE 5b9b9830), for an early review.
- `review/b-chain-r2` **7ec65d2a** — the whole unit CA-B4 + B1 + B2 + B3, rebased on LIVE e4aca93f, built. (`review/b-chain` ff858660 = the same work before the rebase; a force-push was refused, so r2 is the one to review.)

## CA-B4 «Ban cung» came back after it was answered (bug, whole group)
- Root cause search: solo bot life 60 days (every card answered with its first open option), with save + reload every 3 days, with a promotion: «Ban cung» shows ONCE; no answered choice card (same pid / generator / title / arguments) comes back on the same day (family scan in b-chain-ca4 A). The audit's two repeats match its harness: «Restored before each flow» = a Tần with no palace yet, so each flow's first morning made the decree again.
- Real latent paths that DID give a second decree card (LIVE): (B) any transient loss of her palace index while she stays chủ vị, (C) a co-op guest seat clash (the host's person keeps the palace, the guest's person is re-housed), (E) an old save re-housing. Fix: ONE ceremony per tenure (jbancung `S.bcTen`); a re-housing in the same tenure = a move + one log line. Demotion → re-promotion = a new tenure → a new decree (legit).
- Whole group «every answered morning ask»: the family scan finds 0 same-day returns. «Lời cảnh báo» coming back (audit 3a) is D's plot warning chain (tier inside tier), D's lane — not touched.

| check (dev/test/b-chain-ca4.js) | LIVE | build |
|---|---|---|
| A solo 20–60 days: «Ban cung» shown | 1 | 1 |
| A family: answered cards back same day | 0 | 0 |
| B transient loss → second card | **1** | 0 |
| C co-op guest clash → second card | **1** | 0 |
| D demoted + raised → new decree | 1 | 1 |
| E old save re-housing → second card | **1** | 0 |

## CA-B1 «Chọn người theo hầu» on every walk → default, 0 taps
The first walk of the day takes the default at once: her thân cận when free, else the most trusted free one of her people, else alone; §42.2 chip «<tên> theo hầu · Đổi người» (chipGo) opens the SAME picker in change mode («Giữ những người này», no walk). Feature kept (any number, greyed reasons, Đi một mình, gain/loss lines).

| walk (dev/test/b-chain-ca1.js) | LIVE | build |
|---|---|---|
| extra taps on the first walk of a day | 2 (picker card) | **0** |
| picker on a 2nd walk / next day | 1 / 1 card | 0 / 0 (default again) |
| change on demand | — | chip → picker, change mode PASS |

## CA-B2 Kỳ ngộ: one result card; «Xong việc» → HUD chip
- jky: after the pick the kit result card already holds the real Được / Mất + jky's outcome line (logChoice folds it); the second «Kỳ ngộ» modal that repeated the numbers is gone. A no-choice kỳ ngộ stays one read card.
- jtq14 doneCard («Xong việc: Đi một nơi trong cung …») = §42.2 notice chip «Xong việc: <việc>, Bạc +N» (tap = Tin báo panel), no modal.

| walk with a kỳ ngộ, Fold real taps (b-chain-taps.js, FLOW=walk) | LIVE | build |
|---|---|---|
| screens | 9 (4 scene lines · pick · result · «Kỳ ngộ» modal · «Xong việc» modal) | **6** (4 scene lines · pick · ONE result) |
| result screens | 3 (incl. goal modal) | **1** + chip |
| b-chain-ca2.js | 4 FAIL | PASS |
Honest limit: the 4 scene lines before the pick are the side-line dialogue scene (owner OD 24/11 «STORY = DIALOGUE SCENES», jdlgs) = D's EV-SPEECH lane (≤2 lines). With EV-SPEECH: 2 + pick 2 + result 1 = 5 taps; the audit's «3 taps» needs the scene folded into the card — that is an owner rule, not B's to change (flag for MAIN).

## CA-B3 «Sáng nay» — ONE morning card (KIT §107 kitSangNay, B owns, E2 feeds)
After the solo day turn: ONE kitPanel news «Sáng nay» first = day title · fed rows (night «Đêm không được triệu · why», dawn) · every news card AND read-only notice («Thỉnh bình an mạch») folded (.ksn-fold, tap = whole card) · no-effect 1-option fillers («Kính sự phòng ghi sổ · Tiếp tục») as rows · every reward box of the turn as ONE kitItem strip + bạc (a box titled like the hosted card shows only its items: one number per thing) · Tuần lục «Mở sổ» (book never opens by itself; stage rail «Tuần lục» all day) · the day's FIRST plain choice card hosted under it (a pick plays that card in full). Button «Nhận tất cả» / «Đã rõ» when nothing is hosted. Off: bots, co-op, servant / home life, BAL.sangNay.on=false.
E2 FEED API (KIT.md §107, line sent to FOREMAN_E_STATUS): `kitSangNayAdd({k, kind:"birth"|"night"|"day"|"line"|"news", line, text, top})` during the turn (`kitSangNayOn()`), true = taken.

| new month morning, lonely night (b-chain-taps.js FLOW=morning, real taps, clean runs) | LIVE | build |
|---|---|---|
| Fold 755x1000 | 13 taps / 11 screens (×3) | **3 taps / 4 screens** |
| iPad 1180x820 | 10 taps / 9 screens | **3 taps / 4 screens** |
| morning with no real choice | ≥6 (pictures, book, news ✕) | **1** («Đã rõ») |
| b-chain-ca3.js | 8 FAIL | PASS (×4) |
Not folded (own lanes): the night itself (E2 NIGHT-FLOW), the birth bloom (E2 feeds a «Hỷ sự» row when ready), the day's events after the morning (D EV-SPEECH / jspread), a later reward from an event.
Harness note: some runs of the tap bot got stuck in a night mini-game / book page loop (≈115 taps, both LIVE and build); those runs are excluded, not counted.

## Pictures (looked at; Fold 755x1000 + iPad 1180x820, scratch, not in git)
- Sáng nay Fold: night + dawn rows, 2 news folds, gifts, «Mở sổ», hosted «Chu toàn / Bớt lễ nghĩa» (scrolls below the fold on Fold, «Kéo xuống» hint); iPad: the whole card fits, no scroll.
- Kỳ ngộ Fold: scene → pick → ONE «KẾT QUẢ» card.
- (B1 chip picture: see the status line.)

## Gates
- quickcheck 7ebf70ea (CA-B4 alone): core gates PASS on run 1 (one-core-guard, rules, kit-conform, webkit, coop-one-world, button-crawl, q-softlock, kit-std 6 < baseline 28); run 2 under heavy box load: perf long tasks + look-dedupe iPad flake FAIL → re-run on a quiet box pending.
- quickcheck 7ec65d2a (whole unit): running.
- coop-ban-cung 26/26; ban-cung.js 1–2 FAIL = the same on LIVE (stat-pace flake, pre-existing).

## Handover
Not needed yet.
