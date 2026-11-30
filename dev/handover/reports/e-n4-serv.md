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
- 05:45Z table posted (handover de911151), line sent to Foreman E; no stop received → coded.
- **review/e-n4-serv 160d091c** (base LIVE origin/main a2e40e74). Files: jdoor5.js (SRVG «Hầu việc» re without Theo hầu chủ; COLDG one row «Ra khỏi lãnh cung», explicit door keys d_cold1/3/4/5), jone.js (ONE.M d_srv0 + d_cold1 tier rows; d_cold2 keep removed), j29.js (hireKinds / hireWhy / hireOpts; hireCard("any") = one candidate card, kind named per row), j15.js + j10.js (one `data-hire="any"` «Thêm người hầu» button), j6.js (dispatcher for "any"), jactj4.js (J4 «Thêm người» fold rule removed: one button, no door), dev/test/e-n4-serv.js. Sources only; dev/index.html is git-ignored, root index.html + sw.js = lander rebuild (python3 dev/build/assemble.py builds clean).

## Results
- **dev/test/e-n4-serv.js: ALL OK** on Fold 755x1000 and iPad 1180x820. It checks:
  - A: «Hầu việc» tier card, ≤3 rows, nhẹ→nặng; a tap on nhẹ or vừa runs a way of that tier and Nhật ký / ONE.last names it; Theo hầu chủ is not inside the door.
  - B: one door «Ra khỏi lãnh cung»; «Xin ân xá» and «Kêu oan» are gone; the card has 2–3 rows; nhẹ runs Cầu xin or Nhờ <con> cầu xin.
  - C: the maid pop-up has ONE «Thêm người hầu» (LIVE: «Thêm cung nữ» + «Thêm thái giám»). Tapping it opens «Nội vụ phủ đưa người» with both kinds named. Taking a thái giám adds exactly one and costs the card's bạc. When every seat is full the button says «đủ số theo phẩm».
  - D: a save loads and renders; 0 page errors.
- **Old saves:** saves written by the LIVE root build were loaded into this build (cung-nữ road, lãnh cung, household), then deal() + render(). All 3 OK and 0 errors on both builds. The doors after loading are: Phận sự «Hầu việc, Học, Nghỉ ngơi, Kiếm thêm, Dò la cho chủ»; lãnh cung «Nghỉ ngơi, Ra khỏi lãnh cung, Kiếm sống, Rời cung».
- **act-merge-j5.js:** LIVE root and this build give the same result, 5 FAIL. They are stale checks from before DOOR-ONETAP: a ONE door tap runs at once, and «Xin chủ» was split by jone. Every other check passes on both. No regression.
- **Looked at (scratch /home/user/wt/en4-shots, not in git; CDN blocked in the harness, so pictures are blank boxes):**
  - Fold, Hầu việc card: «Quét sân, lau điện · nhẹ» Rất vững, Tốn 1 khắc Sức 5, Thành Chủ tin +, công lao ++. «Lĩnh đồ ở Nội vụ phủ · vừa» Rất vững, Tốn 2 khắc Sức 8, Kèm Sức −− khả năng vừa. «Việc chủ sai · nặng» Tốn 1 khắc, Được: trả lời lệnh chủ.
  - iPad, Ra khỏi lãnh cung card: «Cầu xin · nhẹ» Khó lường, Tốn 2 khắc Bạc 20, Thành được tha. «Gửi bài thơ cũ · vừa» Tùy duyên, Tốn 2 khắc, Thành ngài nhớ chuyện cũ. «Nhờ <người> đưa thư kêu oan · nặng» Tùy duyên, Tốn 2 khắc Sức 5, Thành được minh oan.
  - Kit layout is clean on both devices, with no overflow.

## Honest limits / for review
- **Law 2 cost order:** the Nặng row of «Hầu việc» can cost LESS khắc on its face than Vừa. Việc chủ sai shows 1 khắc, because the walk and the errand come after the tap. Hầu trà khi ngự giá shows 1 khắc, but its risk is the master's jealousy. The weight is the stake, not the price. The reviewer may prefer Việc chủ sai in Vừa (then Nặng exists only on a ngự giá night).
- **② Mất on the tier-row face** is still missing. The row shows Thành but not the hỏng line, e.g. the kêu oan letter's «thư bị chặn, hắn bị nghi» / his death roll. That is the plaque / row face KIT job (B-KIT-ROWS, review/kit-tier-rows-r1), already requested by Foreman E. No private part was built.
- **Find-ability re-run (btn-count v2/path.js): NOT run.** Its harness serves the lander's ROOT build (openHost waits for #krotf), and dev/index.html cannot stand in for it. My changes do not touch any core path (nights / pregnancy / plots). Tap counts for my matters:
  - Phận sự / Lãnh cung: Hành sự (1) › door (2) › tier row (3). Before: Hầu việc was 2 taps (ONE, no control); Xin ân xá / Kêu oan were 3.
  - Thêm người hầu: maid pop-up › button › person. Before there was one more step, the kind card.
- **act-audit.js** has no cung-nữ or lãnh-cung scenario. Its «hau» scenario (which has the hire button) was run on LIVE and on this build; result below.
- **Pre-existing law 4 issue, not mine:** the hire price is two constants, BAL.house.hireBac (face) and BAL.eff.j29.bacFx (charged), both 20 today. Left as is and flagged.
- NPCs (law 1) run the same SRVA / coldActsOf cards. The tiers change only her picker, so NPC parity is unchanged.

## HANDOVER (STOP ORDER Foreman E / MAIN 213, 30/11 ~05:45Z; stopped ~06:00Z)
- DONE + pushed: review/e-n4-serv **160d091c** (base LIVE a2e40e74) — all 3 jobs coded; dev/test/e-n4-serv.js ALL OK Fold + iPad; old saves OK; act-merge-j5 no regression.
- LEFT: (1) act-audit «hau» run was stopped before the end (no result) — re-run `node dev/test/act-audit.js file://<wt>/dev/index.html out.jsonl 755x1000@1 hau` and compare the hire row with LIVE; (2) find-ability path.js needs the lander's root build; (3) reviewer decisions in «Honest limits» (Việc chủ sai tier, Mất on row face = B-KIT-ROWS); (4) RV READY line not yet written — next seat writes it after (1).
- Scratch (not git): /home/user/wt/en4-shots (shots, shots.js, oldsave.js). Worktrees /home/user/wt/en4, /home/user/wt/en4docs.

## E2 successor (E2-N4-SERV-2 session_01DgYSWpFaCG4wKGvwPMDHdk · depth 1 · START_CTX ≈ 3 % → roll at 43 %, ceiling 60 %)
PRIORITY #1 CHECK ('Phận sự|Lãnh cung|e-n4-serv'): OD 56 | ledger 2 | claims 8 | main 15 | review/* 1 (review/e-n4-serv 160d091c) | archive 0 → continued on that branch, nothing redone (law 13). SERV-ROAD owns «Nâng đỡ» / «Xử trí»: not touched.
KIT CHECK: reuses DOOR.card kit option rows, jone tierRows / deckPaint, kit odds words, hireCard ring (KIT §101.9), ✕ = Thôi. No new kit part.

### What this seat did
- Merged LIVE origin/main 93b74df9 into review/e-n4-serv (clean, no conflicts) → 0e04ba3e.
- **Law 4 double hire price, fixed (inside my file j29.js, law 11):** hireOpts charged `BAL.eff.j29.bacFx` (−20) while the face, hireWhy, the click guard, NPC hire (jagacts3 hireTake / p3HireRole) and fillStaff all use `BAL.house.hireBac` (20). Now the charge, the refund (seat full after the pick) and the log line all use `BAL.house.hireBac`; the dead key `bacFx` is removed from `BAL.eff.j29` (jbaleff.js). Scan: `grep -rn "j29.bacFx" dev/build/j*.js dev/test dev/measure` → 0 hits (before: 3 in j29.js + 1 in the test). → **80661e5f**.
- **Law 2 re-check (as written 30/11 ~07:00Z):** each matter opens ONE level of ≤3 buttons, one per tier; no button inside a tier splits again; inside a tier the game picks among that tier's real ways (jone favour pick: ways with the best odds word, then equal chance among them, seeded) and the result line names the way (ONE.last / Nhật ký, test A/B). «Hầu việc» = nhẹ · vừa · nặng (3 rows). «Ra khỏi lãnh cung» = nhẹ · vừa · nặng (2–3 rows). PASS. «Thêm người hầu» = ONE button → the Nội vụ phủ candidate card lists the PEOPLE (4–6 rows + Thôi): that is the KEEP-CHOICE «she picks WHOM herself» (MAIN 168 / owner ~01:12Z), not tiers; the per-kind step (cung nữ / thái giám card) is gone.
- **Honest limit ② (Mất on the tier-row face) is now met by LIVE:** after the merge the rows print Bại, e.g. «Nhờ … đưa thư kêu oan · nặng | Có cơ · Tốn 2 khắc · Sức 5 · Thành được minh oan · Bại thư bị chặn · hắn bị nghi».

### Results (this seat)
- dev/test/e-n4-serv.js: **ALL OK** (36 checks) Fold 755x1000 + iPad 1180x820, after the merge and again after the law-4 fix (hire paid 20 = the face's Bạc 20).
- **act-audit.js «hau» 755x1000** on LIVE (93b74df9, dev/index.html assembled in scratch) vs this build: 436 vs 432 runs; page errors 0 / 0. The hire row on this build: «Thêm người hầu» Tốn Bạc 20 · Được «thêm 1 người hầu: chọn một cung nữ hay thái giám Nội vụ phủ đưa sang», disabled with its reason «✗ đủ số theo phẩm» (the scenario fills the staff) — (d) OK. Differences: 3 runs of «Trò chuyện» («Chia sẻ bí mật» variant) at Đông cung / Diên thọ đường give `no option` on this build only — another NPC in that seat (the scenario world differs between the two builds: different names), talk family (TALK-MERGE seat), no file of mine touches it (`git diff origin/main -- dev/build | grep "Chia sẻ\|talk("` = 0). «Đọc sách» `no option` on both. No regression in my doors.
- **Find-ability (btn-count-3011 v2/path.js, cao, 13 core paths: nights / pregnancy / plots)** served from the built ROOT (LIVE /home/user/cung-tuong-mong vs this worktree, build_site.sh): iPad 1180x820 — LIVE and this build give the SAME 13 lines (N1 N2 P1 P2 C3 found in 1 tap; the same MISS lines as the v2 baseline paths-live.txt). Fold 755x1000 — this build = the v2 baseline line for line; the LIVE run stuck on a «Xem đủ trong Sổ ghi» modal after N3 (harness flake, every later path 0 taps). My changes touch no core path. My matters: Hành sự › door › tier row = 3 taps (Phận sự / Lãnh cung); maid pop-up › «Thêm người hầu» › person (one step fewer than LIVE).
- **kit-std-scan (REPORT_ONLY) Fold + iPad**: LIVE FAIL 20 (X06 12, X08 4, X18 4) · this build FAIL 16 (X06 12, X08 4). X06/X08 identical (pre-existing, not mine). X18 on LIVE only = a random NPC named «Thôi Yên La» read as a «Thôi» close button (false positive of the world, not code).
- Root index.html / sw.js were rebuilt only to test; not committed (sources only, as the first seat).

### For the reviewer (open points, unchanged)
- «Việc chủ sai» in Nặng shows 1 khắc on its face (the walk / errand comes after); the reviewer may move it to Vừa (then Nặng exists only on a ngự giá night).
- The deck door face prints «Tốn không» next to «1–2 khắc» (deckPaint, engine-wide, not mine).

RV READY review/e-n4-serv 80661e5f
