# trungsinh — N22 research report (E-N22-TRUNGSINH, session_018GAZkC3JC21wJunH4dTiUG)
START_CTX ~3 % · depth 6 · model sonnet · RESEARCH ONLY, no game code, no art (law 18; N22 is an owner-approved parking-lot item given to Foreman E).
PRIORITY #1 CHECK ('trùng sinh|trungsinh'): OD 9 rows (L127, L213/215, L2469–2482) | ledger 2 (#62, #9) | claims 5 | main 2 | review/* 1 (review/trungsinh-story abc229b2) | archive 47 — all read via grep; the 20-life research lives ONLY on review/trungsinh-story (NOT on main, NOT on the handover branch). I read its dev/research/TRUNGSINH_STORY.md + CATALOG_endings_achievements.md in full; the per-life files life-01..20 were read through its table (§5), not line by line.

## 0 · What the owner asked (her words, OD:L2469–2482, law 15)
- 25/11: let the robot play the «trùng sinh» game «để học hỏi cách nó tạo dựng cốt truyện, cái ending» — earlier work (TRUNGSINH_COMPARE, 14/11) compared FEATURES only.
- «kết chuyện … chỉ cần đơn giản như vậy là đã hết một kiếp, đâu cần thiết phải chết đâu» → a life may END by a story closure, not only death.
- ≥20 whole lives, measure how fast lives end (she says they die in minutes, mostly in childbirth) — observation only, no change to our death rates without her ruling.
- Parked by her: #14 sủng phi / abdication ending, #15 Nhân vật kỳ ngộ (build after her vacation, with her pick).
Status: the ≥20-life study was DONE (abc229b2, all 20 lives) but never reached her in a readable form on main. This report is the readable bridge + fit to our systems.

## 1 · What trùng sinh palace games do (from 20 real lives, summary)
1. ONE short life = 7–140 real min (median ~37), restart in ~5 s, a fresh Emperor + cast + origin roll each life → people replay hundreds of times (a player at «Kiếp 467»).
2. Deaths are fast and young: 13/20 died (65 %), median death age 20, 6/13 from ONE health bar drained by a monthly harm card (−4…−18, heal +3), no warning. Childbirth: 2 of 6 births died (33 %, tiny n; one at HP 98, no odds, no choice). Only a 1000-bạc pill protects. Her feeling («chết lẹ, khó sinh 50-50») is confirmed.
3. 7/20 lives (35 %) END ALIVE with a closure: marry out, maid leaves at 25, temple after the Emperor dies, safe detached palace for mother + child after a coup, lãnh cung for life, failed selection → 4-sentence epilogue to 55. One paragraph + one end card; they still pay +1 point.
4. End card = «KIẾP THỨ N · ĐÃ KHÉP LẠI» + name + age·rank + ONE cause sentence + 1–4 TITLES (a cause title + legacy titles: kind, rich, schemer, talent, nameless). Titles are the share-worthy hook («Một kiếp phù sinh»).
5. Collection meta: 32 endings + 33 achievements, each +1 luân hồi point, spent on rerolling origin / face; «Đã ghi nhận N lần».
6. Drama machinery: named rival climbing ranks, envy dial (promotion +9, pregnancy +14 → trial / miscarriage), titled chapter cards («YÊU PHI HOẠ QUỐC»), disfigurement locking the favour road, hidden-father plot, lake assassination, no-heir = tuẫn táng.
Not for us: their % odds (law 7 words), silent single-HP death (felt unfair; violates law 3), anything copied (art/text) — we learn the method only.

## 2 · What we already have (so we only add the gap) — from the review/trungsinh-story code audit (file:line cited there; NOT re-verified here — main was not fetched, flagged for the builder)
- Endings: 176 đại kết cục, 83 rare, 14 lối riêng, 13 Kế vị, 63 death texts; Thiên mệnh n/352 + rare x/y books; Sổ luân hồi 40 lives; Phúc duyên buys Đổi thân phận.
- Alive closures exist: Xuất gia, Được ban hôn, Xuất cung về quê, Phế làm thứ dân, Một đời an nhiên, Cao chạy xa bay (jroute), Thái phi theo con ra phủ (jmort), Tân đế đăng cơ (jpq), Nữ đế thoái vị (j99succ), maid Ma ma / Xuất giá (j42).
- Gaps vs trùng sinh: NO two-title end card, NO epilogue time-skip, NO share image, NO «Cùng người du ngoạn» (abdication with her = PARKING #14), failed tuyển tú is a wall not a closure, «Lãnh cung» only as slow death, rebirth costs 2 taps + intro + tutorial, quitting early = −30 (law 16, unchanged).
- Birth death 14.4 %/birth vs target 8–12 % (robot rec BAL.mort.birth.hardDie 45 → 31) — a tuning item for the owner, not mine to change.
- Kỳ ngộ (jky/jkyc, BAL.kyngo) exists; the special NPC with her face (#15) is parked.

## 3 · Options (3–5, each = own design, laws checked, cost S ≤1 worker-day · M 2–4 · L 5+; ranked by value/cost)
| # | Option | What the player sees | Fit with our systems | Laws | Cost | Art |
|---|---|---|---|---|---|---|
| A | **Two-title end card + epilogue** | End card shows cause title + legacy title (kind / rich / schemer / talent / nameless) from stats we already track, and every ALIVE closure gets a 3–4 sentence time-skip («lived to N, N children») | j32 over(), jend frame, existing endings; titles = BAL rules (law 4) | 3 (named result), 4, 7, 9 (kit card part first) | S–M | none (text; frame from kit) |
| B | **Closures as real roads** — (1) failed tuyển tú → «về quê» with epilogue or «làm cung nữ» (j42); (2) lãnh cung for life as an alive closure (death stays for hunger/cold branch); (3) «Dưỡng thai nơi biệt cung» at a reign change (extend jmort Thái phi ra phủ) | A bad draw or a coup is no longer a wall: a gentle ending is offered, equal in value to fighting on | jroute, jmort, j42, jpq | 2 (flat tiers, a bạc road has an equal road), 3, 6a, 14 | M | none |
| C | **«Cùng người du ngoạn thiên hạ»** = PARKING #14 (her own idea, 25/11) | Emperor abdicates to the Thái tử and leaves with her; short epilogue + «Một kiếp khép lại» | jpq Tân đế đăng cơ + j99succ; trigger: Hoàng hậu/Quý phi, Sủng high band ≥3 y, son Thái tử of age, Emperor old/ill, no active scheme | 1 (two-way: the Emperor can leave her too), 2, 6b, 18 (needs her pick) | M | one banner may be needed → «ART REQUEST» to Foreman C |
| D | **Fast rebirth + collection page** — one tap from the end card to the identity card (skip intro/tutorial once seen), «Đã gặp N lần» + milestones (5/10 lives, 8 endings) paying Phúc duyên | Replay feels like theirs: seconds, not minutes | Sổ luân hồi, Thiên mệnh, Phúc duyên | 9, 16 (−30 stays unless she says), 12 | S (rebirth) + M (page) | none |
| E | **Childbirth omen + tuning** — one visible omen line in late pregnancy (health/age/poison), birth hardDie 45 → 31 | Childbirth death is never silent (theirs killed a HP-98 girl with no word) | jmort omenSt, BAL.mort.birth | 3, 4, 6a, 7; law 16: needs HER ruling on rates | S | none |
Not recommended now: copying their single-HP-bar death or % odds (laws 3, 7); share-image card (M, after A) and the kỳ ngộ face NPC (#15, parked until her vacation ends).
RECOMMENDED ORDER if she picks: A (cheap, makes every ending feel like a story) → B → D → C (her own idea; ask her) → E (after her ruling). A+B together are the answer to «đâu cần thiết phải chết đâu».

## 4 · Open questions for the owner (nothing built)
1. Pick from A–E (or a subset). 2. Is the −30 for an early quit still wanted (D)? 3. Childbirth rate: keep 14.4 % or lower to 8–12 % (E)? 4. #14 abdication wording / trigger OK (C)?

## 5 · Honest gaps
- Per-life files not re-read line by line; no life of theirs reached son → Thái tử → abdication, so C is our design, not observed.
- Code hooks cited from the prior audit; not re-checked against current main (not fetched here). Builder must re-grep before any work.
- No shots, no art, no code touched.
