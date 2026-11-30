# E-N4-SERV — servants / maids / Phận sự / Lãnh cung (Foreman E c4 seat, 30/11)

Worker session_018GAZkCdfuUKqrR5hVG8skb · depth 6 · START_CTX ≈ 5 % (get_session 50k / 1M) → roll at 45 %, ceiling 60 %.
PRIORITY #1 CHECK ('phận sự|lãnh cung|hầu việc|SRVG|COLDG'): OD 56 | ledger 2 | claims 8 | main 15 | review/* 0 (brief line) → reuse: LIVE origin/main a2e40e74 jdoor5.js:13-28 SRVG/COLDG door tables + jone.js ONE.M modes (the tier engine: tier rows, favour pick = best odds word, result names the way) + jactj4.js J4RULES.hire. review/serv-road b2543fc3 = LANDED on main (Nâng đỡ / Xử trí untouched). review/d-row8-phancung = LANDED (Phân cung panel, not this area). review/lanhcung-early = test-only, not landed, no overlap. review/talk-merge a6372bc8 = not landed, talk family only (no overlap: my rows are deck doors + the hire door).
KIT CHECK: reuses DOOR.card (kit option rows, ✕ = Thôi), jone tierRows / deckPaint (deck door face), kit odds words, hireCard ring (KIT §101.9). No new kit part. Plaque face Được/Mất = B-KIT-ROWS (not mine).

## Before → after (table first, MAIN 213 order) — no code yet at the time of writing

Engine facts (LIVE code, not the audit): a deck door row NOT listed in jone ONE.M = mode ONE (one tap, the game picks the way with the best odds word). «keep» = the old choice card of all ways. «tier» = one card with ≤3 rows Nhẹ·Vừa·Nặng, each row auto-picks the best way of THAT tier (favour pick, never heavier than the tier) and the result line names the way («Hầu việc · vừa: Dâng trà, hầu điểm tâm»).

### 1. Phận sự «Hầu việc» (d_srv0, jdoor5.js:14) — today mode ONE over 9 ways (she cannot choose how hard to work; the pick is any sure way)

| way (j42.js:225-244, SRVA) | Tốn | Được | Mất / risk | tier after |
|---|---|---|---|---|
| Quét sân, lau điện / Đốc thúc cung nữ quét dọn (rank ≥ đại) | 1 khắc, Sức −5 (−2 from rank 2) | Chủ tin +1, công lao +2, sure | — | **Nhẹ** |
| Lui sau bình phong (night only, pair of Hầu trà) | 1 khắc | Chủ tin +2, sure | — | **Nhẹ** |
| Dâng trà, hầu điểm tâm (master home) | 1 khắc, Sức −2 | Chủ tin +2, công lao +1, rolled | Chủ tin −2 | **Vừa** |
| Lĩnh đồ ở Nội vụ phủ (once per buổi) | 2 khắc, Sức −8 | Chủ tin +2, công lao +2, may meet people | NVP bully Sức − (25) | **Vừa** |
| Quản sổ sách trong cung (rank ≥ chưởng sự) | 2 khắc, Sức −4 | Bạc +4, Chủ tin +2, Danh +1, công lao +2, rolled | Chủ tin −2 | **Vừa** |
| Việc chủ sai (offered by chance) | 1 khắc + walk | the errand (công lao +3 on finish) | — | **Nặng** |
| Hầu trà khi ngự giá (night only) | 1 khắc | Hoàng thượng để ý +, rolled | Chủ tin −, master jealous | **Nặng** |
| Theo hầu chủ (master away) | 1 khắc, walk | go to where the master is | — | **SPLIT** → own card (another result: a walk, not work; folded inside «Hầu việc» it can be auto-picked and walk her away) |

After: «Hầu việc» = ONE card, Nhẹ · Vừa · Nặng (3 rows, each auto-picks its best way, result names it). Theo hầu chủ stands alone when the master is away. 9 nested → 3 rows + 1 card.

### 2. Lãnh cung «Ra khỏi lãnh cung» — today 2 doors in mode KEEP (d_cold1 «Xin ân xá» 3 ways, d_cold2 «Kêu oan» 2 ways), both result «được tha» (restore(false))

| way (j14.js:26-31, j24.js:56, BAL.ag.par3.cold) | Tốn | Được | Mất / risk | tier after |
|---|---|---|---|---|
| Cầu xin | 2 khắc, Bạc −20 | được tha (odds 10 + Ân/2 + Sủng/4) | — | **Nhẹ** |
| Nhờ <con> cầu xin (son ≥ 8) | 1 khắc | được tha (15 + fond/2) | — | **Nhẹ** |
| Gửi bài thơ cũ (Ân ≥ 30) | 2 khắc | được tha (10 + Ân/2 + thi·8) | — | **Vừa** |
| Nhờ người bên ngoài (friend / faction / cha) | 2 khắc, Bạc −10 | được tha (15 + …) | — | **Vừa** |
| Nhờ <người tình> đưa thư kêu oan | Sức −5 | được tha | hỏng: thư bị chặn, he may be executed (30) | **Nặng** |

After: ONE door «Ra khỏi lãnh cung», Nhẹ Cầu xin · Vừa Gửi thư / thơ, nhờ người · Nặng Kêu oan (his life at stake). 2 doors / 5 nested → 1 door / 3 rows. Each row auto-picks its best-odds way (owner 02:40Z).
NOT merged, honest notes: (a) the «letter door» (Gửi thư … (nhờ thái giám đưa cơm / nhờ <cung nữ>)) is FACTION mail (xin rời phe · tố phe · xin vào phe, j14 coldFacActs), not a way out — the audit's "letter 2" was a mis-read; it stays mode ONE (carrier auto-picked). (b) «Tìm chứng cứ minh oan» = a different result (evidence count → full restore of the old rank) → stays its own card. (c) Nghỉ ngơi 2 · Kiếm sống 2 · Rời cung 3 (keep, she picks her fate) · Chép kinh 1: ≤3, unchanged.

### 3. Maid / Cung nhân «Thêm cung nữ» · «Thêm thái giám» — today door «Thêm người» (jactj4 J4RULES.hire) → kind card (2 rows) → candidate card; the house panel (j10.js:130) still shows 2 separate buttons

After: ONE button «Thêm người hầu» (Tốn Bạc −hireBac, Được +1 người hầu) in both places → straight to ONE Nội vụ phủ candidate card listing the free kinds' people («… · cung nữ» / «… · thái giám»); a kind whose seat is full / pool empty is simply absent; the kind is picked by picking the person. One nested level removed.
Dò la for the chủ: already ONE face (deck door d_srv1, tier Nhẹ nghe ngóng / canh chừng · Vừa tự đi dò la); the «Dò la ×4 faces» of the audit are the RIVAL faces (seat a). No change.

### Count (btn-count §v2 method: buttons + nested ways she can tap)

| deck | before (LIVE) | after |
|---|---|---|
| Phận sự | 5 doors + 19 nested (Hầu việc 9) | 5 doors + 1 card (Theo hầu chủ, only when the master is away) + 13 nested (Hầu việc 3) |
| Lãnh cung | 5 doors + 13 nested (Xin ân xá 3 + Kêu oan 2) | 4 doors + 11 nested (Ra khỏi lãnh cung 3) |
| Cung nhân / house panel | 1 door → 2 kinds → candidates (house panel: 2 buttons) | 1 button → candidates (both places) |

No feature cut. NPCs: the same cards (coldActsOf p, SRVA) are what NPC servants / NPCs inside run (law 1); tiers only change her picker.

## Status
- 05:5xZ table posted, line sent to Foreman E; coding on review/e-n4-serv (LIVE a2e40e74).
