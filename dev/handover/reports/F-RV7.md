# F-RV7 — review ITEM-USE (b)+(c) review/f-item-use-b2 5b89f27a (delta 135c4d20..5b89f27a)

PRIORITY #1 CHECK: OD L2963–2964 + L2965 (30/11 ~21:15Z (3) both YES) | main 265b8b62 jrest restTonic/restDs/restLat, j8 useItem, jallot BAL.allot.oil, jagacts cx:rest, jagacts3 cx3:restLat | review/f-item-use-a-rv 135c4d20 (part a, PASSED F-RV5), review/f-item-use-b2 5b89f27a (this) | claims ITEM-USE = F-ITEM session_01UV1SzmJ5fB5FYMoMSajqPA; tea in receiving = E2 HOME-GUEST.
KIT CHECK: reuses the kit act card / tier rows (j63 kaParse «tốn:» / «thành:» / «kèm:» → Tốn / Thành / Kèm). kit-std-scan not run (FAIL already on law 3 below).
Reviewer opus, START_CTX ~3 %. Worktree /home/user/wt/frv7 (branch review/f-item-use-b-rv = 5b89f27a, no commits; ancestor of origin/main 265b8b62 OK).

## VERDICT: FAIL

## What I ran
- dev build reassembled = branch build (iuSpend present in index.html + dev/index.html).
- `node dev/test/item-spend.js dev <out>`: ALL PASS (Fold + iPad).
- `python3 dev/test/item-spend-scan.py --fail`: 0 UNSHOWN, 0 unlisted.
- robot `node dev/measure/item-use-bot.js dev never|normal 12`: reproduces the worker's table exactly (no page errors).
- my own shots (scratch, deleted): the «Nghỉ ngơi» group card → tier popup (nhẹ «Nghỉ ngơi một lát» · vừa «Nghỉ ngơi dưỡng sức»), month 11 (Đông), with items (2 trà Long Tĩnh, 1 than bạc sương, 1 yến sào) and with none; same on part a 135c4d20 for before/after. Fold 755x1000 + iPad 1180x820: no page errors, no horizontal overflow.

## Tier rows on screen (what she reads before the tap)
| tier | part a 135c4d20 (before) | b2, items in chest | b2, no items |
|---|---|---|---|
| nhẹ Một lát | Tốn 1 khắc · Thành Sức ++, tâm trạng +++ | Tốn 1 khắc · 1 gói trà Long Tĩnh (rương còn 2 gói) · Thành Sức ++, tâm trạng +++ | Tốn 1 khắc · Thành **tâm trạng +++ only** · Kèm hết trà… |
| vừa Dưỡng sức | Tốn 4 khắc (yến: not shown) / Bạc 3 · Thành **Sức +++**, tâm trạng +++ | Tốn 4 khắc · 1 giỏ than (rương còn 1 giỏ) — **no yến** · Thành **Sức ++** | Tốn 4 khắc · Bạc 3 · Thành **tâm trạng +++ only** · **no Kèm** |

## FAIL list (for the worker)
1. LAW 3 regression — the act's own Sức vanished from Thành. Once a.x is non-empty (the new «tốn:/thành:/kèm:» parts) the tier's Thành shows only a.x's thành: no items → nhẹ and vừa show «tâm trạng +++» with NO Sức (real gain Sức +BAL.restLatSuc 6 / +BAL.restDsSuc 24); with items → vừa shows «Sức ++» = only the coal's +6, hiding the +24 (was «Sức +++» on part a). Thành must carry the act's gain (a.w) PLUS the piece's gain.
2. LAW 3 / 6c — the tonic is spent silently. restDs a.x has «tốn: 1 Yến sào (rương còn 1 hộp)» but the tier Tốn shows only the coal part (kaParse drops the tonic part — likely the missing unit word, cf. «1 giỏ Than…» which shows). The tonic leaves the chest in a.go with nothing said before the tap. (Part a did not show it either — the legacy cardH injection never reached the tier popup; b claims to fix it, it does not.) Also delete the now-dead legacy cardH injection (jrest.js:71, reads a.restTon which is always "") — no private row code left (law 9).
3. LAW 3 — no-coal / no-ice Kèm missing on the vừa tier: a.x carries «kèm: không có than: phòng lạnh, không sưởi» but the tier shows no Kèm row (the nhẹ tier does show «hết trà…»).
4. Card text contradicts the spend: restLat a.t still says «Nằm nghỉ trong tẩm cung, uống chén trà sen.» — with no tea the same card says «hết trà: chỉ nằm nghỉ, không có chén trà», and with tea she brews Trà Long Tĩnh, not trà sen. The sentence must follow the piece (or name none).
5. LAW 1 — NPC and her get different results from the same act. jagacts cx:rest calls iuSpend(v,"rest",true) → iuUse applies the tonic's own gain (yến: Sức +15, Sắc +1; sâm: Sức +25) ON TOP of the rest gain, while her restDs spends the tonic as a PRICE with no gain. Same rule both ways (either both get the tonic gain or neither; her version is the ruled one). Note (pre-existing, report only): an NPC with no tonic pays no bạc, she pays BAL.restDsBac.
6. Test gap (law 3 proof): item-spend.js (b) only checks the a.x STRINGS; it must read the rendered tier rows (Fold + iPad): Tốn holds tonic + season piece with «rương còn», Thành keeps the act's Sức, Kèm shows the missing piece. That is why 1–3 passed the suite.
7. nit law 4: BAL.allot.oil.npcUse:4 is typed while its comment says «= BAL.ration.npc.use × every»; derive it (or say why typed).

## Checked OK
- Owner map (OD L2965 (3)): trà → Một lát; than (Đông) / băng (Hạ) + yến-sâm → Dưỡng sức; dầu BAL.allot.oil.every=1 each sitting (+ use for Kiểu cầu kỳ). No new button, no picker (law 2) — both acts live in the existing «Nghỉ ngơi» nhẹ/vừa set.
- Law 6c: pieces really leave the chest (test + robot); emptied counts named after («rương còn N gói»); musty tea never brewed; stacks counted via invCount; NPC acts spend their own chest (two-way present, but see 5).
- Law 4: gains read IT[k].use / heat getter (jstip.js:55, season) / BAL.eit.cool / BAL.eff.jstip.sucUse(_2) — none typed; better tea (trahop +4) > tragoi (+3).
- No item → core never blocked (plain act; dưỡng sức falls back to bạc as before).
- Old record (lxResRows on an old toilette) PASS; no new save fields.

## Economy (robot, 12 months, her / NPC)
| rank | quy bạc never (share of bổng) | quy bạc normal | lost per year |
|---|---|---|---|
| 0 | 39 (8.1 %) / 18 | 8 (1.7 %) / 8 | −31 her |
| 3 | 111 (9.7 %) / 58 | 18 (1.6 %) / 18 | −93 her |
| 7 | 474 (14.1 %) / 278 | 74 (2.2 %) / 74 | −400 her |
- quy bạc is extra income on top of bổng; losing it cannot push any rank negative or stuck (bổng unchanged) — she trades ~6–12 % of bổng for Sức from the pieces. No starvation; OK.
- npcUse 2→4 justified by BAL.ration.npc.use = 4 sittings/month × every 1. Observation: her robot sittings default to want «diem» (every + use = 2 a sitting × 3 = 6 = the bottle) → her oil 0, NPC 4/6 → NPC oil sits at keep 1. Small, report only.
- Tea: 1 issued / month vs 4 short rests → most rests are «hết trà» (worker flagged; balance, not changed, law 16).

Not run (FAIL decided): quickcheck, 6-size shot set, kit-std-scan. Shots were scratch only (none on CDN, none in git), deleted.

---
# RE-CHECK review/f-item-use-b3 ea50f171 → PASS df2e862d ★ LAND READY review/f-item-use-b-rv df2e862d

PRIORITY #1 CHECK: OD L2963–2965 | LIVE 541d6edc (f-tut + ITEM-USE a) | review/f-item-use-b3 ea50f171 | claims F-ITEM; FOREMAN F = ROOT 10 child 2 session_01UV1Szi6QMDeHTZentnhFtN.
KIT CHECK: reuses the existing kit option field `tonIt` (KIT_REQUESTS EV-DECLINE-2 KIT READY, jopic/jk2b K-TIER-ROWS §53) — jone tierRows / deckM / deckTap only pass it through; tier rows Tốn / Thành / Bại / Gợi ý from the kit. kit-std-scan Fold + iPad: 16 findings (X06 12, X08 4), all on tab court «Trong cung» — IDENTICAL on LIVE 541d6edc (16, same rules) → none added.
Branch: review/f-item-use-b-rv = 541d6edc + cherry-picks 472f71bb (b) · 88c73af3 (c robot) · 7e45e24a (F-RV7 fixes) + df2e862d built (build_site.sh). FF of origin/main 541d6edc. Code files = ea50f171 exactly; jone diff vs LIVE = only the tonIt pass-through lines.

## F-RV7 items
1. FIXED — Thành = act gain + piece gains: tier nhẹ «Sức ++, tâm trạng +++» with and without tea; vừa «Sức +++, tâm trạng +++» without, «Sức +++, Sắc +, tâm trạng +++» with yến + than.
2. FIXED — Tốn on the tier popup: nhẹ «1 khắc · Trà Long Tĩnh 1»; vừa «4 khắc · Yến sào 1 · Than bạc sương 1» (none: «4 khắc · Bạc 3»). Dead cardH injection removed.
3. ACCEPTED AS INTERIM (KIT REQUEST K-HIDEOUT-MISSING, Foreman B): the tier popup (hidden-outcome card) drops Kèm, so «hết trà / không có băng» is not on screen in the door flow (not in the row, not behind «!»). OD L2963 (1) allows «works plainly OR says what is missing», and the plain act shows its true gain (no false promise) → not a law 3 break; the line carries the kèm for when the kit part lands.
4. FIXED — «Nằm nghỉ trong tẩm cung, pha một chén Trà Long Tĩnh.» / no tea: «Nằm nghỉ trong tẩm cung.»
5. FIXED (Foreman ruling: she gets the tonic gain like NPCs) — real tap, iPad/1000/1366/844/390: Sức 30 → 75 = restDsSuc 24 + yến 15 + than 6, Sắc +1; result card «Được Sức +45, Sắc +1 · Mất Than bạc sương, Yến sào» + «dùng than bạc sương. Sức +6 · rương còn 0 giỏ»; chest pieces 2 → 0.
6. FIXED — item-spend.js reads the rendered tier rows (with pieces / none / NPC / oil): 39 PASS, 0 FAIL (Fold + iPad).
7. FIXED — BAL.allot.oil.npcUse is a getter = BAL.ration.npc.use × every.

## Runs
- item-spend-scan.py --fail: 0 UNSHOWN, 0 unlisted.
- quickcheck df2e862d vs live: QUICKCHECK PASS · core gates PASS (hooks 18) · open 2453 ms · old save ok (loads + plays a buổi, 0 errors) · perf median new/live: render 221/272 ms, tab 518/629, buổi 1529/2134, tasks>200ms 31/51.
- shots (scratch only, deleted; none on CDN/git), tier popup + face + result: 755x1000, 1180x820, 1000x755, 1366x1024, 844x390 (modal scrolls, header/✕ visible), 390x844: 0 page errors, no horizontal overflow, no cut text. Fold: one tap landed on a world interrupt (Hoàng thượng ngự giá → BẠI «không được gì, cũng không mất gì»): Sức and chest unchanged — the pieces are not spent on a Bại, consistent with the Bại row (law 6c OK).
- Economy unchanged from the first pass (robot: quy bạc her 39/111/474 → 8/18/74 at rank 0/3/7; extra income only; no rank negative/stuck). The tonic now also gives her its gain (yến Sức +15 Sắc +1, sâm Sức +25) — same as NPCs, law 1.

Note for balance (report only, law 16): tea 1/month vs ~4 short rests → most «Một lát» run without tea; NPC oil sits at keep 1 (4 of 6 lần/month).
