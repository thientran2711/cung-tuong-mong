# e2-n22-closures — REVIEW RV-E2-68 (opus, BIG) · session_01DgYSWphYtVpdq7Sf6PZ3v9 · depth 5 · START_CTX ~3 %
Branch under review: review/e2-n22-closures 91ba2a4a (supersedes 26cfa45f per FOREMAN E2 00:15Z; adds §3b biệt cung at the jreignend reign ends) (author E2-N22-CLOSURES session_01DgYSWntV9rLmZ2e883LosP, report reports/e2-n22-closures.md §1–5, brief briefs/e2-n22.md unit (2) B + WIDEN gap scan).
Review branch: review/e2-n22-closures-rv-e2 0b1c3126 = merge of 91ba2a4a onto LIVE origin/main 7b45d484 (LIVE moved from 918e1419 during the review; now ba9c62c8 — FAIL, so not restacked) (conflicts only in built index.html / sw.js → rebuilt) + RV small fixes.

PRIORITY #1 CHECK: OD N22 rulings (brief e2-n22.md verbatim: owner 01/12 ~21:00Z / ~21:05Z / ~21:20Z; MAIN 220 21:00Z / 21:15Z / 21:20Z) | main 918e1419: jselx selxBanHoa (ban hoa = over), j14 coldActsOf (Xuất gia / Rời cung door), jnotefix empSeq + empHeir, j3 emperorDies + jmort mortFate, jge geExit, jend kesLife / KIT_END, j32 over / deathChain | review/*: review/e2-n22-endcard d7ae07d6 (+ rv-e2 a5a72089) owns j32 endArt / jendcard (overlap noted §6), no other branch on closures | claims E2-N22-CLOSURES (CLAIMS 21:10Z), RV-E2-68 per FOREMAN_E_STATUS 23:57Z.
KIT CHECK: reuses the dialog option cards (kit hand cards, Tốn/Được/Mất x line via the one choice formatter jk2b markTxt), the j14 act-card list (kit act card Cần/Tốn/Được/Kèm), KẾT QUẢ result card, the ONE end screen (j32 over → jend). No new UI part. (kit-std-scan: §5.)

## 1 · Verdict
**FAIL review/e2-n22-closures-rv-e2 0b1c3126 — 4 fixes (§7): law 1 ban hoa NPC mirror · law 3/7 odds word on the tuẫn táng risk · law 6 p3Settle reuses the life-sentence flag («Phế phi») · test. The core work is sound (gap scan reproduced, all new closures alive, real taps ALL OK on both devices, old save loads, gates = LIVE flakes); RV small fixes kept on the rv branch.**

## 2 · Gap scan rebuilt from the code (own script /home/user/wt/rv68-out/gap.js, not the author's)
Reads jgecat + jgedata* + jbalge in a VM. Gentle alive closure = a won ending that closes the life (BAL.ge.exitFork Ngã rẽ 1 rời cung / theo người, or exitSum, or — after — exitEnd), Ngã rẽ 1 ≠ nắm quyền, Ngã rẽ 2 ≠ uy, no one-per-world seat; firm = at least one such ending with no fail-only chapter (fo).
| | firm | lockable (fo only) | none |
|---|---|---|---|
| BEFORE (LIVE 918e1419) | 39 | 4 (bd_soi, bd_hen, pt_tang, ch_benh) | 1 (pt_su) |
| AFTER (this branch) | 42 | 2 (bd_soi, bd_hen) | 0 |
Same numbers as the author. Road by road: pt_su none → firm (pt_su_1 «Sứ giả hai trời»); pt_tang lock → firm (+ pt_tang_1); ch_benh lock → firm (+ ch_benh_1); bd_soi (bd_soi_2, fo e/11/lose) and bd_hen (bd_hen_1, fo e/10/lose) stay lockable — flagged by the author; their lose road keeps an alive uy closure, so «every road ≥1 death-free ending» holds (all 176 endings are alive: none of the 3 exitEnd texts or any ending text kills her). The 3 exitEnd endings are giữ phận · ân, fo [] — checked.

## 3 · Law by law
| Law | Result |
|---|---|
| 1 two-way | lãnh cung ✔ (NPC p3Cold weighs the same card, p3Settle) · exitEnd ✔ moot (an NPC's won giữ phận ending keeps her in the palace — no «close» for an NPC) · biệt cung ✔ moot (the reign change ends the world for her; empDieSeq is off in co-op) · **ban hoa ✘: «Xin ở lại làm cung nữ» exists for her only — every not-kept NPC tú nữ always goes home (jselx selxNpcOut). The author states it ("not mirrored in this unit"). FIX 1.** |
| 2 one flat set | ✔ ban hoa 2 buttons · Quốc tang 2 buttons · grand soft pair 2 buttons · lãnh cung card = its own matter beside the «Rời cung» door (no 4th button inside the door). Nit: ban hoa lists the exit «Về quê» first, the other sets put the stay first (report §3 «stay first, exit last in every set») — not a law break. |
| 3 Tốn/Được/Mất + result | ✔ every new button shows Tốn/Được/Mất(Kèm); after: end card names the closure / KẾT QUẢ names the mistress. **✘ «Theo lục cung để tang» now prints «hỏng: có thể bị ép tuẫn táng theo tiên đế» (a death risk) with NO odds word (law 3 «+ odds word», law 7). FIX 2.** Note: «Sủng −8 · Danh −25 · Bạc −135» shows as «Sủng − · Danh − · Bạc −» on the card = the kit's one choice formatter (jk2b markTxt, owner OD 26/11 ~21:55Z), not this branch. |
| 4 one core | ✔ BAL.selx.stayCn {on, bacCap 25}, BAL.ag.par3.cold.lifeWk 36 / lifeK 1, BAL.ge.exitEnd; no typed number in new text. RV fix: biệt cung used a SECOND heir picker (bietHeirMine re-implemented emperorDies' pick, skipping kvOrder đích-first) → now the one empHeir (jnotefix) — the card can no longer offer biệt cung to the mother of the real heir. |
| 6 real people/objects | ✔ her mistress after ban hoa = a living consort (srvInit); her gifts/body kept; the settled NPC stays a person in lãnh cung. **✘ small: p3Settle sets v.coldLife = the life-sentence flag → the NPC who chose to stay now shows as «Phế phi» (jpun outTitleN) and is treated as sentenced for life (Ân xá / pardon closed). FIX 3.** |
| 7 wording | ✔ no %, no digits in odds; sure roads print no odds word. FIX 2 above. |
| alive closure never a death word | ✔ over(..., true) → «Kết cục», never «Mệnh tận», on all 5 new closures. **RV fixed (j14 + j32):** «Một đời nơi lãnh cung» was typed «exile» by jend kesLife (regex «lãnh cung») = the MOURN end screen (white death-drape + death flower over the card, seen on Fold) and j32 deathChain added «Phòng được: … giữ Sức trước mùa đông» (death-prevention advice). Now kitEndNext("leave") + deathChain skips «Phòng được» for «Sống trọn đời». Test check added. |
| 9 kit | ✔ only kit parts (see KIT CHECK). |
| 11 whole family | ✔ gap scan rebuilt (§2); alive-closure family: all 5 new closures pass alive=true; the death-chain fix is per fate (only the new alive lãnh cung closure hit the lãnh cung branch). |
| law 11 reign ends (91ba2a4a) | ✔ the biệt cung road also at nhường ngôi / bị phế / lật đổ (PEND reAsk, one card before the unchanged flow, only when bietOk); title via reTx → reTitle («Hoàng thượng nhường ngôi» / «… bị phế»); place Bắc uyển (Tây uyển = where a deposed Emperor is held, jreignend rePh). RV fix: a deposed / overthrown Emperor is alive → the biệt cung text no longer says «thắp hương cho tiên đế» («cầu an cho cựu hoàng»). |
| 12 devices | ✔ Fold 755x1000 + iPad 1180x820 real taps (§4), shots looked at. |

## 4 · Tests (rv branch 0b1c3126)
- dev/test/n22-closures.js (author, + RV wait + RV end-screen check): run 1 (merge, before fixes) 41/42 — iPad «Khép kiếp này» FAIL = timing (the hand card applies after its flip; the shot shows the alive end card) → RV added a wait; run 2 FAIL «Ban hoa card comes back from the save» + a 600 s hang: the test deserialises over the still-open «Về quê» end screen (veil / rebirth modal on top) — a test artefact; run 3 **ALL OK 44** (Fold + iPad). On the final head 0b1c3126 (91ba2a4a + RV fixes): **ALL OK** (57 checks incl. reign ends abd/phe/coup + «her son on the throne → no card»); RV gated the theo-Hoàng-thượng static check (GE_HT 0/44 FAIL: unit (5) is not on this branch) to where jght.js exists, like its runtime part.
- RV own check /home/user/wt/rv68-out/banload.js: reach ban hoa → ser() → a FRESH page → deser → the card with «Về quê» + «Xin ở lại làm cung nữ» is back — **ok Fold, ok iPad, 0 page errors**. FIX 4 (test robustness).
- Shots looked at (scratch /home/user/wt/rv68-out/n22c, not in git): Ban hoa card (kit hand cards over the cung nữ scene), Về quê end, cung nữ entry + act tab, lãnh cung act list (new card under the «Rời cung» door, kit act card), lãnh cung end (after fix: no drape, «Kết cục · Sống trọn đời nơi lãnh cung»), Quốc tang 2 cards + both biệt cung ends, grand soft pair + alive end.
- QUICKCHECK per-gate A/B: (dev/tools/quickcheck.sh, rv built in its own worktree; LIVE = 918e1419 run in a throw-away worktree with the same check scripts)
| Gate | rv 3eee0652 (26cfa45f merge) | rv FINAL 0b1c3126 | LIVE 918e1419 | Read |
|---|---|---|---|---|
| G1 one-core guard / text / textrule / bind / khắc | PASS | PASS | PASS | — |
| G3 kit-conform · G4 30–94 (webkit, odds-cap, co-op one world, mk-layer, manifest, npc-purpose, dialog-fixed, dead-card, look-dedupe, press-keep, q-softlock), 96-kit-std-scan, anchor-table | PASS | PASS | PASS | — |
| 90-button-crawl | PASS | PASS | FAIL (rc 143 watchdog) | known flake (LIVE only) |
| 92b-look-family | FAIL 2 (mood panel ✕) | PASS | FAIL 2 (same panel) | known flake |
| 95-next-dead | FIX-6 FAIL 2 | FIX-6 FAIL 4 | FIX-6 FAIL 2 | known flake (author saw FAIL 4 on LIVE too) |
| 96-noise-hygiene | TEXT-HYGIENE 1 · NOISE-DAY 0 days | TEXT-HYGIENE 1 · NOISE-DAY 1 day | TEXT-HYGIENE 1 · NOISE-DAY 0 days | known flake (identical on LIVE) |
| browser: open · old save (LIVE build) loads + plays a buổi · perf median new/live | PASS · 1842 ms · ok · render 227/220, tab 327/315, buổi 1343/1430, tasks>200 18/18 | PASS · 1987 ms · ok («Viên Hương Ngưng», 0 errors) · render 226/224, tab 320/322, buổi 1387/1212, tasks>200 18/17 | PASS | no regression beyond box noise |
No gate fails on the rv branch that does not fail the same way on LIVE. «selection rerolls (ban hoa → new life)»: rv 0 / 1, LIVE 2 (the bots keep the one-step close, selxBanAskOn).
- Regression: on 3eee0652 before the loop was stopped by the new author head: ge-engine 107/107. The rest (leave-palace, selx-rules/-banhoa/-wire, notice-fix-w, cold-faction, ag-par3) NOT re-run on 0b1c3126 (stopped to re-merge; the author's report lists them PASS / pre-existing on its build) — the fixer re-runs them.
- UI-tour pages: /home/user/wt/rv68-out/ui-tour-e2-n22-closures-rv-e2.pdf (13 pages, Fold left / iPad right, composed with dev/test/ui-tour-states compose.py + compose.js from review/ui-tour-states-0112). **NOT uploaded: account E has no CLOUDFLARE_API_TOKEN (dev/site/cdn_sync.py needs it) — not worked around.**

## 5 · KIT / scans
96-kit-std-scan gate (inside quickcheck, Fold + iPad): PASS on the rv build, as on LIVE. No new UI part; no private CSS in the diff (git diff: only j14/jagacts3/jbal2/jbalge/jge/jnotefix/jselx/j32 logic + test).

## 6 · Overlap with N22 end card (review/e2-n22-endcard d7ae07d6 / rv-e2 a5a72089) — NOT fixed here, for the ENDCARD seat
- jendcard endDirOf: `if(/lãnh cung/i.test(h·fate)) return "tu"` → «Một đời nơi lãnh cung» / «Sống trọn đời nơi lãnh cung» (ALIVE) would get direction tu = picture ev-tang-le + cause-title why «Mệnh tận · …» + the tu «Về sau» lines (cơm nguội, không ai đoái hoài) = a death word on an alive closure. ENDCARD must map h «Một đời nơi lãnh cung» → giu in HEAD_DIR before the regex (author §5 table: giữ phận).
- «Xin dời ra biệt cung» / «Dưỡng thai nơi biệt cung» fall to kesLife → leave → roi (rời cung); author §5 recommends giu. ENDCARD decides.
- Textual overlap: this branch touches j32 deathChain (RV fix, one line, line 12) — ENDCARD's j32 hunks start at line 34 → no textual conflict; jbalge.js: closures adds exitEnd inside BAL.ge, ENDCARD appends BAL.endc after it → merges clean (scratch check below).
Scratch: `git merge-tree` of the rv branch with review/e2-n22-endcard-rv-e2 → only index.html / sw.js (built) conflict; j32.js + jbalge.js auto-merge.

## 7 · FIX LIST for the author (FAIL)
1. LAW 1 — ban hoa mirror: a not-kept NPC tú nữ gets the same choice (Về quê / Xin ở lại làm cung nữ), picked by her own nature/needs like p3Cold (no flat roll); one who stays becomes a REAL palace maid (a living, findable person — law 6b — in the palace staff / a low consort's household, the same road srvInit gives her), Z.out marks her (cn), and the Ban hoa podium / Sổ shows where she went. Test both ways (her + NPC).
2. LAW 3 + 7 — «Theo lục cung để tang»: the death risk line prints its odds word (word() of the real chance: j3 j3SpareB(heir's mother)+ttwPz; jmort tuanP when childless + Sủng ≥ tuanSung, after the saves), and the «tiếp:» line names only fates that can happen for her (no heir → Thái phi sure; her own son → not shown already).
3. LAW 6 — p3Settle: do not reuse v.coldLife (the life-sentence flag: «Phế phi» title, pardon closed); keep v.lcSettle and make the release roads (monthly roll — done — + p3Cold free cards) respect it, title unchanged.
4. TEST — n22-closures.js: do the ban hoa save round trip on a fresh page (reload, then deser) instead of over the open «Về quê» end screen (run 2 FAIL + 600 s hang).
Nit (no FAIL): ban hoa order «Về quê» first vs «stay first» elsewhere.
Keep the RV fixes of 0b1c3126 (j14 kitEndNext leave, j32 deathChain, jnotefix empHeir + «cựu hoàng», test wait + end-screen check + GE_HT gate) — rebase your fix on review/e2-n22-closures-rv-e2.
