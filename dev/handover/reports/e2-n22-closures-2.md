# e2-n22-closures-2 — RV-E2-68 fixes on N22 (2) closures (fixer E2-N22-CLOSURES-2, session_01DgYSWofrusY6SSGwycGt14)
START_CTX ~3 % · depth 6 · model opus · parent FOREMAN E2 root-c5 session_01DgYSWpLqCewLfbYwtQmKZs · branch review/e2-n22-closures-2 (from review/e2-n22-closures-rv-e2 0b1c3126, restacked on LIVE ba9c62c8)

PRIORITY #1 CHECK: OD law 1/3/6/7 (START_CORE ★18 laws) + N22 closures design reports/e2-n22-closures.md | main none (closures not on LIVE ba9c62c8) | review/* review/e2-n22-closures-rv-e2 0b1c3126 (RV-E2-68 merge + rv fixes, base of this branch), author head review/e2-n22-closures 91ba2a4a, sibling review/e2-n22-theo-ht 78ad3fc0 / rv eaf63cb1 (RV-E2-70 FAIL → my second unit theo-ht-2), review/e2-n22-endcard-2-rv-e2 9c715554 (end card, NOT touched) | claims RV-E2-68 FAIL (archived), this seat E2-N22-CLOSURES-2. Reused: j10 mkServ / capOf / hhHas + j29 npool (the one servant record + Nội vụ phủ pool) for the NPC maid; jttw / j3 / jmort roll formulas (j3SpareB, ttwPz, BAL.mort.fate, BAL.mort.ttw.cap) for the odds word; jpun coldFree for the pardon road. No side system.
KIT CHECK: reuses the dialog option cards (kit hand cards; odds chip from the kit when the x line starts with the word — same as jttw ttwLine; Tốn / Được|Thành / Bại|Mất rows via the one formatter jk2b markTxt), the selection podium (j90 kitPodiumShow sub line), the j14 act-card list, the ONE end screen (j32 over → jend). No new UI part, no CSS.

## 1 · Before → after (RV-E2-68 §7 + law 11 family scan)
| # | Fault (RV-E2-68) | BEFORE (0b1c3126) | AFTER (this branch) | Where |
|---|---|---|---|---|
| 1 | LAW 1 ban hoa: «Xin ở lại làm cung nữ» for her only; every not-kept NPC tú nữ goes home (selxNpcOut) | 0 / 11 NPC girls could stay | each not-kept NPC girl weighs the same two roads by HER OWN needs — chance = BAL.selx.stayCn.npc base 15 + low house (r0 0) 20 + near miss (≤ nearPh 5 phần under the cut) 15 + her trait (Tham vọng +25 · Xảo quyệt +15 · Khiêm nhường / Ân cần +5 · Kín đáo 0 · Kiêu ngạo −15), clamped 5–70, one real roll. Who stays = a REAL maid (law 6b): a servant record (j10 mkServ) with HER name + age, tuNu, from «selx», in the household of a living low consort (rank ≤ maxRk 3) with a free maid seat (capOf / hhHas), else the Nội vụ phủ pool (j29 npool — any household may take her); no maid seat in the palace (roomFor) = she goes home. Z.out row gets {cn, sid, mid / pool}; podium sub «ban hoa · ở lại làm cung nữ»; log line names her mistress or the pool; selxOutWhere(o) names where she is now. Measured: real selections 4 / 11 (Fold), 3 / 11 (iPad) stayed, each found again by her servant id. | jselx selxNpcStay / selxNpcStayP / selxOutWhere, jbal2 BAL.selx.stayCn.npc |
| 2 | LAW 3 + 7 «Theo lục cung để tang»: «hỏng: có thể bị ép tuẫn táng» with NO odds word; «tiếp:» listed fates she cannot get | death line without odds; 4 fates always listed | ONE helper empFateX: only HER possible fates (jmort mortFate order: her son → Thái phi theo con ra phủ · a daughter / rank ≥ phiRank → Thái phi · low rank + young → về quê or ni cô · else ni cô · mort off → Thái phi). When a tuẫn táng can really strike (warned, jttw ttwWarned): x = «<odds word> · thành: được tha, <fates> · hỏng: bị ép tuẫn táng theo tiên đế»; the chance = the very rolls of the day: path A j3 od(j3SpareB(mother)+ttwPz) when another woman's son takes the throne × path B jmort BAL.mort.fate.tuanP (childless favourite, not saved by Đức / Thái hậu, × (1 − min(BAL.mort.ttw.cap, pz))). The kit shows the word as the card's odds chip (shot: «Hiểm», Thành / Bại rows). No risk → «tiếp: <fates>», no odds word. Her own son / Hoàng hậu / maid → unchanged sure line. | jnotefix empFateX + PEND.empSeq |
| 2b | law 11 (same kind): «Theo lục cung chờ chiếu» at the jreignend ends printed the same generic 4-fate line | generic line | empFateX(1): same helper, path B off (jreignend sets tuanP 0 there), death word «tự vẫn» (jreignend reTx wording), «Thái phi» without «của tiên đế» (he may be alive) | jnotefix PEND.reAsk |
| 3 | LAW 6 p3Settle set v.coldLife (life sentence) → «Phế phi» title, pardon closed | coldLife 1 | her OWN state only: v.lcSettle = 1 (title kept: coldTitleTxt, e.g. «Quý phi» in test); her own petitions stop (monthly release roll — already — and NOW the p3Cold free cards score 0); a pardon / minh oan from others still frees her (p3Free → jpun coldFree, which clears lcSettle); entering lãnh cung again clears it too (jpun cold entry) | j14 p3Settle, jagacts3 p3Cold, jpun coldFree + entry |
| 4 | TEST ban hoa round trip deserialised over the open «Về quê» end screen (FAIL + 600 s hang) | deser on the same page | boot() helper: the round trip runs on a FRESH page (reload → deser → card back → real tap «Xin ở lại làm cung nữ»); tap helper retries a detached option (bounded ×5) | dev/test/n22-closures.js |
| nit | ban hoa order «Về quê» first vs «stay first» in every other N22 set | Về quê · Xin ở lại | Xin ở lại làm cung nữ · Về quê (selx-rules + selx-wire follow by name) | jselx PEND.selxBan |

Law 11 scan of the whole N22 closure family × the 4 fault kinds (closure → kind 1 NPC mirror · kind 2 death/risk line without odds word · kind 3 a closure reusing a state that means something else · kind 4 a test that leaves a screen open under the next step):
| Closure | 1 mirror | 2 odds on risk | 3 own state | 4 test |
|---|---|---|---|---|
| Ban hoa (Về quê · Xin ở lại) | FIXED (row 1) | sure roads, no word ✓ | stay = the jkc2 maid entry (kc2Place → srvInit; S.kpTron 1 as kc2Enter does for every palace entry) ✓ | FIXED (row 4) |
| Lãnh cung «Sống nốt đời…» | NPC p3Cold / p3Settle ✓ | sure, no word ✓ | FIXED (row 3) | ok (no open screen) |
| Quốc tang «Theo lục cung để tang» / biệt cung | moot (the reign change ends her world; empDieSeq off in co-op) | FIXED (row 2) | biệt cung uses S.empSeq / S.re.end.done = the end it closes ✓ | ok |
| Reign ends «Theo lục cung chờ chiếu» / biệt cung | moot (same) | FIXED (row 2b) | S.reAsk own ✓ | ok (coup card cleared before next step) |
| Grand exitEnd «Sống tiếp · Khép kiếp này» | moot (an NPC's won stay ending keeps her in the palace) | sure ✓ | ge res own ✓ | ok (waits the flip) |

## 2 · For E2-N22-ENDCARD-3 (I did NOT touch jendcard endDirOf, OD:L1229) — closure heads → direction
| over() h | fate | Direction |
|---|---|---|
| «Ban hoa» | «Bị ban hoa, xuất cung» | rời cung |
| «Một đời nơi lãnh cung» | «Sống trọn đời nơi lãnh cung» | giữ phận — map BEFORE the `/lãnh cung/ → tu` regex (alive closure, never the tu death card) |
| «Xin dời ra biệt cung» | «Dời ra biệt cung sau quốc tang» | giữ phận |
| «Xin dời ra biệt cung» (reign ends) | «Dời ra biệt cung khi đổi triều» (reTx may rewrite) | giữ phận |
| «Dưỡng thai nơi biệt cung» | «Dưỡng thai nơi biệt cung» | giữ phận |
| «Đại kết cục · Sứ giả hai trời / Người dựng giới đàn / Thần y hậu cung» (exitEnd soft close) | the grand title | giữ phận (GE_CAT Ngã rẽ 1 = 0) |
This unit adds NO new end head (the NPC mirror is not an end; «Xin ở lại làm cung nữ» continues the life).

## 3 · Tests (branch head 7818ab66 = fixes 93f11890 + test helper 7cd5c762, restacked on LIVE fd1d6205 + review/e2-n22-endcard-3-rv-e2 859d16f7 merged in)
- Restack: rv 0b1c3126 → LIVE ba9c62c8 → b11f392e → 48a27e70 → fd1d6205 (FOREMAN E2 moves); conflicts only in built index.html / sw.js → rebuilt. FOREMAN E2 04:51Z: the stack absorbs endcard-3 PASS 859d16f7 once — merged; assemble.py = union (LIVE jkactcol.js + endcard jendcard.js / jrebirth.js); jnotefix auto-merged. No LIVE change touches the closure files (48a27e70 jselxday = HUD clock only). Base for the reviewer: **fd1d6205** (LIVE moved on to 5dd8f836 / 1dfa1331 — the reviewer restacks, per FOREMAN E2).
- On the FINAL head 7818ab66: n22-closures **ALL OK (72)** · n22-endcard-scan **PASS** · selx-rules ALL PASS · selx-banhoa ALL PASS.
- dev/test/n22-closures.js real taps, Fold 755x1000 + iPad 1180x820: **ALL OK — 72 checks** on every restacked head. New checks: law 1 mirror (stay chance from her own needs: low house + near miss + Tham vọng 70 vs high house + far + Kiêu ngạo 5; a stayer is a maid with her own name in a living low consort's household or the Nội vụ phủ pool; no maid seat → home; the real selection: 4 / 11 (Fold) and 3 / 11 (iPad) girls stayed, each found by servant id); FIX 2 (no warning → «tiếp: cạo tóc vào chùa làm ni cô», no death line; warned childless favourite → «Hiểm» chip + «Thành: được tha, …» + «Bại: bị ép tuẫn táng theo tiên đế»; warned, not a favourite, no other mother's son → no death line); FIX 3 (settled NPC: coldLife false, title kept, Ân xá frees her and clears lcSettle); FIX 4 (ban hoa save → fresh page → card back → real tap «Xin ở lại làm cung nữ» → maid of a real living consort). 0 page errors.
- Shots looked at (scratch /home/user/wt/n22c2-out/shots, not in git): Ban hoa card (stay first, Tốn/Được/Mất), cung nữ entry + act tab, lãnh cung act list + alive end, Quốc tang card / risk card («Hiểm» chip, Thành / Bại rows) / both biệt cung ends, reign-end abd / phe cards + biệt cung end, grand soft pair + end. Fold: the long Bại line of the risk card sits at the bottom edge of the hand card (kit card height, same as other long cards; not this branch).
- Regression A/B (same scripts, own worktree each; branch = 93f11890 build, LIVE = ba9c62c8 build; LIVE b11f392e touches none of these files):
| Test | branch | LIVE | Read |
|---|---|---|---|
| ge-engine | 107/107 | 107/107 | = |
| selx-rules | ALL PASS (16) — after the test taps «Về quê» by name (first run FAIL 1: it tapped option 0, now the stay) | ALL PASS | = |
| selx-banhoa | ALL PASS (10) | ALL PASS | = |
| selx-wire | 12 ok / 32 FAIL «girls in 0» | 12 ok / 32 FAIL «girls in 0» | identical pre-existing |
| leave-palace | 135/135 | 135/135 | = |
| notice-fix-w | PASS 64, 0 errors | PASS 64 | = |
| cold-faction | FAIL 1/20 (#12 words) | FAIL 1/20 (#12) | identical pre-existing |
| ag-par3 | 35 ok / 1 FAIL (NPC maid thị tẩm) | 35 / 1 (same) | identical pre-existing |
- QUICKCHECK per gate A/B: see §3b.
- KIT CHECK: no new UI part; the odds word reaches the card through the kit (the x line starting with the word, as jttw ttwLine) — no private chip.

### 3b · Quickcheck per gate A/B (dev/tools/quickcheck.sh, CTM_LIVE_REF=fd1d6205; the LIVE column = quickcheck of fd1d6205 itself, same scripts)
| Gate | closures-2 7818ab66 | theo-ht-2 c1e7b34a | LIVE fd1d6205 | Read |
|---|---|---|---|---|
| G1 one-core guard / text / textrule / bind / khắc · rules-one-source · G3 kit-conform · time-spill | PASS | PASS | PASS | — |
| G4 30-webkit · 40-odds-cap · 50-coop-one-world · 60-mk-layer · 70-manifest · 70-npc-purpose · 80-dialog-fixed · 85-dead-card · 92-look-dedupe · 93-press-keep · 94-q-softlock · 96-kit-std-scan · anchor-table | PASS | PASS | PASS | — |
| 90-button-crawl | FAIL rc 143 (600 s watchdog) | FAIL rc 143 | FAIL rc 143 | known flake, identical |
| 92b-look-family | FAIL 1 | FAIL 1 | FAIL 2 | known flake (LIVE worse) |
| 95-next-dead FIX-6 | PASS | FAIL 2 | FAIL 2 | known flake |
| 96-noise-hygiene | TEXT-HYGIENE 1 · NOISE-DAY 0 days measured | TEXT-HYGIENE 1 · NOISE-DAY chip 7>6 (1 day) | TEXT-HYGIENE 1 · NOISE-DAY chip 10>6, dlg 20>10 … | same family; LIVE worse (FOREMAN E2: text-hygiene fixed on LIVE 5dd8f836, after my base) |
| browser: open · old save (LIVE build) loads + plays a buổi · perf median new/live | PASS · 2327 ms · ok («Phùng Như Yên», 0 errors) · render 172/231, tab 320/341, buổi 905/1625, tasks>200 23/25 | PASS · 1814 ms · ok («La Thần Hi», 0 errors) · render 235/252, tab 351/308, buổi 1339/1599, tasks>200 25/23 | old save ok | no regression |
| «selection rerolls (ban hoa → new life)» | 3 | 2 | — | the bots keep the one-step close (selxBanAskOn) |
No gate fails on my branches that does not fail the same way on LIVE.

## 4 · State
- review/e2-n22-closures-2 **7818ab66** (base LIVE fd1d6205 + endcard-3 859d16f7) = RV READY. Second unit on top: review/e2-n22-theo-ht-2 c1e7b34a (reports/e2-n22-theo-ht-2.md).
- UI-tour: E has no Cloudflare key → MAIN / C-LOOK-1 shoots the pages from the sha.
- Worktrees: /home/user/wt/n22c2 (closures-2), /home/user/wt/n22h2 (theo-ht-2), /home/user/wt/n22c2-live (LIVE ba9c62c8 regression A/B), scratch /home/user/wt/n22c2-out (logs + shots, not in git).
