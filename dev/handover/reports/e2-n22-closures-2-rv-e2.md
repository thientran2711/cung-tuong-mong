# e2-n22-closures-2 — REVIEW RV-E2-79 (opus, BIG) · session_01DgYSWoBrBLVdQhAMPbxD9t · depth 7 · START_CTX ~3 %
Branch under review: review/e2-n22-closures-2 7818ab66 (author E2-N22-CLOSURES-2 session_01DgYSWofrusY6SSGwycGt14, report reports/e2-n22-closures-2.md; fixes of RV-E2-68 FAIL reports/e2-n22-closures-rv-e2.md items 1–4).
Review branch: review/e2-n22-closures-2-rv-e2 **83b97e63** = 7818ab66 merged on LIVE 1dfa1331 (1a4fd49d: assemble.py = union LIVE jsummon + jendcard/jrebirth; index.html / sw.js rebuilt) + RV small fixes 02710289 + LIVE 0f13127a merged (F bundle 1, built-only conflicts, rebuilt). Descends from origin/main 0f13127a.

PRIORITY #1 CHECK: OD N22 closures rulings (brief e2-n22.md; FOREMAN_E_STATUS RV-E2-68 FAIL 02:15Z/02:18Z; endDirOf lãnh cung / biệt cung → giu) | main none (N22 closures not on LIVE 1dfa1331 / 0f13127a) | review/* review/e2-n22-closures-2 7818ab66 (this), review/e2-n22-closures-rv-e2 0b1c3126 (RV-E2-68 FAIL), review/e2-n22-endcard-3-rv-e2 859d16f7 (PASS, merged in), review/e2-n22-theo-ht-2 c1e7b34a (sibling, RV-E2-80, not reviewed) | claims E2-N22-CLOSURES-2 session_01DgYSWofrusY6SSGwycGt14 (archived), this seat RV-E2-79.
KIT CHECK: reuses the dialog option cards (kit hand cards, odds chip from the x line's first word as jttw ttwLine, Tốn / Được|Thành / Bại|Mất via jk2b markTxt), j90 kitPodiumShow sub line, j14 act-card list, the ONE end screen (j32 over → jend / jendcard). No new UI part, no CSS (git diff: logic + test only). 96-kit-std-scan PASS (quickcheck, Fold + iPad).

## 1 · Verdict
**PASS review/e2-n22-closures-2-rv-e2 83b97e63** — RV-E2-68 items 1–4 fixed and verified with my own tests; 3 RV small fixes (§3) kept on the rv branch. E lands via LE-3 bundles (no MAIN «LAND READY» line).

## 2 · RV-E2-68 items, verified with my own scripts (scratch /home/user/wt/rv79-out, not in git)
| # | Item | My check | Result |
|---|---|---|---|
| 1 | law 1 ban hoa NPC mirror (BAL.selx.stayCn.npc) | mirror.js: 12 REAL selections (bot lives through the yard, iPad page) → 132 not-kept girls, 60–63 stayed (2 runs); every stayer found again by servant id with her own name + tuNu; owner check: 0 in a household / all in the Nội vụ phủ pool at selection time (no low consort had a free maid seat on day 1 — a real road: j29 pool → cx3:hire / poolWait); none of the home-goers is a maid; save → FRESH page → deser: all 4 sampled stayers found. Code: selxNpcOut runs before selxPodShow (podium sub «ban hoa · ở lại làm cung nữ» is real); co-op override (jselxday 394) keeps everyone home, matching her side (selxBanAskOn off in co-op) — two-way holds. | ✔ (+ RV fix 3) |
| 2 | law 3/7 tuẫn táng odds word + only her fates (empFateX, both reign cards) | odds-mc.js: the card word vs the REAL emperorDies outcome rate (over() recorded, 400–3000 runs per case, all wrappers in play). Path B only: card Vững · measured 74–77 → Vững ✔. Path A only (another mother's adult son): card Hiểm · analytic 30 (cut 31) · measured 29 → Hiểm ✔. A + B: Hiểm / 22–24 ✔. **✘ found: when the heir is young and his mother rules as regent (j99succ succNpcClaims → od(b − 12)), the card ignored the cut: rel 0 «Khó lường» vs real 25 Hiểm; rel 20 «Tùy duyên» vs 36 Khó lường; rel 40 «Có cơ» vs 48 Tùy duyên (one band too hopeful). ✘ found: an S.vgAlly Vương gia (j24, inner to the chain) shelters her before any roll — the card still printed a death line.** Both fixed (§3); after: regent rel 0/20/40 = Hiểm/Khó lường/Tùy duyên = measured; vgAlly → sure line «tiếp: … che chở» = measured 400/400 «Vương gia che chở». Fates listed = the mortFate order (only ni cô / về quê / Thái phi / theo con) — matched by the measured fates. | ✔ after RV fix 1–2 |
| 3 | law 6 p3Settle own state | mirror.js: NPC Phi → punCold nặng → p3Settle: title «Phi» before/after, coldLife 0, lcSettle 1; 300 p3Cold ticks → she never leaves (free cards weigh 0) and no Xuất gia; author test: Ân xá frees her and clears lcSettle; punCold entry clears lcSettle. | ✔ |
| 4 | test round trip on a fresh page | n22-closures.js ALL OK on 4 runs (rv merge 72 checks; + RV regent check 74 ×3 incl. final head) — no hang, no flake. | ✔ |

## 3 · RV small fixes (02710289, on the rv branch)
1. LAW 3/7 + 4: `BAL.succN.npcOd:12` (jbal2) — j99succ used a typed 12 (law 4); empFateX path A now subtracts the same key when `succNpcClaims(heir mother, heir)` (co-op seat skipped as j99succ does). n22-closures: new check «another mother's young son, she rules as regent: card word = the day's roll».
2. LAW 3: empFateX first returns the sure line when the j24 Vương gia shelter applies (same condition as j24) — no death line where none can strike.
3. LAW 6b: a ban hoa stayer's servant record keeps her own story: `s.org = "tú nữ bị ban hoa, xin ở lại cung"` (the Nội vụ phủ hire list j29 hireOpts printed a random servMeta origin such as «mồ côi, được Nội vụ phủ nuôi» for a girl who came through the selection).
Not fixed (pre-existing, not this unit): jpq poison-death path (pqEmpEnd) can end her before the fate roll — a secret of her own doing, no card text change asked. The servant face of a stayer comes from the maid art set (mkServ), not her consort-scale face — art sets differ by role (owner art rules), name + age kept.

## 4 · Laws touched
| Law | Result |
|---|---|
| 1 two-way | ✔ ban hoa both ways (her + NPC; co-op: both home); lãnh cung settle both ways (p3Cold / p3Settle); reign cards moot for NPCs (world ends for her). |
| 2 one flat set ≤3 | ✔ ban hoa 2 (stay first), Quốc tang 2, reign-end 2, lãnh cung card beside the door, grand soft pair 2; no nested tier, no chain. |
| 3 Tốn/Được/Mất + odds word | ✔ after RV fixes (§2 row 2); sure roads print no word; results name the mistress / pool / fate. |
| 4 one core | ✔ BAL.selx.stayCn.npc, BAL.mort.fate, BAL.succN.npcOd (RV); no typed number in new text. |
| 6 real people / objects | ✔ stayers are servant records found by sid after reload; settled NPC keeps title; RV fix 3. |
| 7 wording | ✔ no %, no digits in odds; word() bands = BAL.odds.cut; Thành/Bại = the act's own outcome ladder (j1 two-scales rule). |
| 9 kit | ✔ no new part (KIT CHECK above). |
| 11 whole family | ✔ author scan of 5 closures × 4 fault kinds re-read; the odds family extended to every emperorDies wrapper (j24, j51, j99succ, jmort, jpq, jreignend) — 2 more misses fixed. |
| 12 devices | ✔ n22-closures real taps Fold 755x1000 + iPad 1180x820; shots looked at: Quốc tang risk card Fold + iPad («Hiểm» chip, Thành / Bại rows), Ban hoa card Fold (stay first). Fold: the long Mất line of «Xin dời ra biệt cung» reaches the bottom edge of the hand card (kit hand card height; the card lifts on tap) — kit family, not this branch. |

## 5 · Tests
- n22-closures: ALL OK ×4 (see §2 row 4). n22-endcard-scan: PASS (closure heads → giu / roi as ENDCARD mapped; page errors 0). selx-rules ALL PASS · selx-banhoa ALL PASS · ge-engine 107/107.
- cold-faction FAIL 1/20 (#12 words print BAL keys) and ag-par3 1 FAIL (NPC maid thị tẩm) — **identical on LIVE 1dfa1331** (run in /home/user/wt/rv79-live): pre-existing.
- QUICKCHECK per gate A/B (same scripts; rv 02710289 vs LIVE 1dfa1331, CTM_LIVE_REF=1dfa1331):
| Gate | rv 02710289 | LIVE 1dfa1331 | Read |
|---|---|---|---|
| build · G1 core gates · time-spill | PASS | PASS | = |
| G4 30/31 webkit · 40 odds-cap · 50 co-op one world · 60 mk-layer · 70 manifest / npc-purpose · 80 dialog-fixed · 85 dead-card · 90 button-crawl · 92 look-dedupe · 94 q-softlock · 96 kit-std-scan · anchor-table | PASS | PASS | = |
| 92b-look-family | FAIL 1 | FAIL 1 (iPad «Tuyển chọn» row under #kveil) | known flake, same |
| 93-press-keep | PASS | FAIL | known flake (LIVE only) |
| 95-next-dead FIX-6 | PASS | FAIL 2 | known flake (LIVE only) |
| 96-noise-hygiene | TEXT-HYGIENE PASS · NOISE-DAY 0 days | same | identical |
| open · old save (LIVE build) · perf | 2284 ms · ok, 0 errors · run 1 tab 468/286 FAIL (box noise) → re-run ×5 twice: PASS render 234/219 · 222/205, tab 338/269 · 340/368, buổi 1314/1926 · 1529/1960, tasks>200 23/23 · 28/26 | 1988 ms · ok · longTaskMax 3305/1906 FAIL (noise) | no regression |
| selection rerolls (ban hoa → new life) | 1 | 2 | bots keep the one-step close |
- FINAL head 83b97e63 (after LIVE 0f13127a merge; F bundle 1 touches no closure / odds-word / emperorDies code — j1 chanceLvl side scale + BAL.odds.side only): n22-closures **ALL OK 74** · n22-endcard-scan PASS · selx-rules ALL PASS · browser quickcheck vs LIVE 0f13127a build: **PASS** · open 2073 ms · old save ok · perf median of 5 render 229/221, tab 337/356, buổi 1522/3175, tasks>200 26/29.
- UI tour: E has no Cloudflare key → MAIN / C-LOOK-1 shoots from 83b97e63.
- Worktrees: /home/user/wt/rv79 (rv), /home/user/wt/rv79-live (LIVE A/B), scratch /home/user/wt/rv79-out (logs, shots, own scripts) — not in git.
