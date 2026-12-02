# e2-n22-theo-ht-2 — RV-E2-70 fixes on N22 (5) «theo Hoàng thượng» (fixer E2-N22-CLOSURES-2, session_01DgYSWofrusY6SSGwycGt14)
START_CTX ~3 % · depth 6 · model opus · parent FOREMAN E2 root-c5 session_01DgYSWpLqCewLfbYwtQmKZs · branch review/e2-n22-theo-ht-2 = review/e2-n22-closures-2 + the theo-ht code commit db2063b8 (cherry-picked; its old closures copy and old site build dropped) + fixes

PRIORITY #1 CHECK: OD N22 (5) rows 01/12 21:05Z/21:15Z/21:20Z (brief e2-n22.md) + MAIN 220 21:05Z «law 1 two-way: he can leave her too» + trungsinh.md §3 C | main none (jght not on LIVE ba9c62c8) | review/* review/e2-n22-theo-ht 78ad3fc0, rv eaf63cb1 (RV-E2-70 FAIL), base review/e2-n22-closures-2 (this seat) | claims this seat (FOREMAN E2 02/12 second unit). Reused: jreignend abdication end (S.re.end k «abd»), jnotefix reEndAsk / PEND.reAsk card, jgenpc NPC «left» pattern (dieMk «left», htLeft), «Tin trong cung» news (Q kind news), GE_HT (ge_guard cat.py → gen_js.py).
KIT CHECK: reuses the dialog option cards (kit plaque Tốn/Được/Mất), «Tin trong cung» news, the ONE end screen (over()); no new UI part, no CSS.

## 1 · Before → after (RV-E2-70 §6)
| # | Fault | BEFORE (eaf63cb1) | AFTER (this branch) |
|---|---|---|---|
| 1 | LAW 1 one-way: companion = only the new Emperor's mother; she is always taken when she fits; he never leaves alone, never takes another consort; dead `htOk(S)&&…` contest | A ✓ · B NPC mother leaves · C rival never considered · D he always stays | ONE rule for her and every consort (htPick, BAL.ge.ht): he is old (≥ BAL.re.abd.age) or ill; candidates = living consorts in the palace with rank ≥ rank 5, Sủng ≥ sung 60, ≥ yrs 3 years; score = Sủng + momW 20 when she is the new Emperor's mother; the best goes with him. Nobody fits → he leaves ALONE by one roll (aloneP 50) or stays (old flow). She is picked → her card offers «Cùng người du ngoạn thiên hạ» (sure, no odds word); she refuses («Theo lục cung chờ chiếu») → he picks again among the others / alone by the same roll (htRefuse), named in her log. She fits but he takes another / leaves alone → «Tin trong cung» + log name it («Ngài chọn <name>, không chọn ngươi.» / «… một mình rời cung … ngài không ngoảnh lại»), her card has no du ngoạn. The pick is saved on S.re.end (htP, htNo, htFit) → a reload shows the same card. Dead contest line removed. |
| 2 | LAW 6: NPC news used the PLAYER's road title for the NPC's journey; report claimed a Bảng Thiên mệnh row (geBoardAdd) not in code | «Thiên hạ gọi chuyện ấy là «<her road title>»» | the news names HER own journey: «Ngài nắm tay <rank> <name>[, mẹ của tân đế,] rời cung, cùng nàng du ngoạn thiên hạ.» — no player road title. The geBoardAdd claim is STRUCK: there is no board row for an NPC (NPCs have no grand road); she is traced as a real person by dieMk «left» + v.htLeft (jgenpc pattern). |
| 3 | nit htRoad fallback `Object.keys(GE_HT)[0]` | an unrelated road's title for origins cam/hoa/ky/thi/vu with no road | no fallback road: htTitle → the neutral «Cùng người du ngoạn» (store key «_») |
| merge | reEndAsk / PEND.reAsk carried the OLD closures text | — | kept the closures-2 lines (empFateX(1) fate line, RV «cựu hoàng / Thái thượng hoàng»); the reign-end card opens when bietOk() or htMe(); art img/act-duong-xa.webp only when he picked her |

## 2 · For E2-N22-ENDCARD-3 (jendcard NOT touched)
| over() h | fate | Direction |
|---|---|---|
| «Theo Hoàng thượng · <title>» | «Cùng Thái thượng hoàng du ngoạn: <title>» | theo Hoàng thượng (the new direction ENDCARD-3 adds; until then theo người) |

## 3 · Tests (branch head c1e7b34a = closures-2 7818ab66 (LIVE fd1d6205 + endcard-3 859d16f7) + theo-ht code + fixes; assemble = closures-2 list + jght.js after jnotefix; built)
- On the FINAL head c1e7b34a: n22-closures **ALL OK** (Fold + iPad, incl. every closures check) · n22-endcard-scan **PASS** (with jendcard present: Theo HT → its direction per FOREMAN E2's endcard-3 check).
- dev/test/ge_guard/check.py: branches 44 · theo-HT 44 · ERRORS 0; gen_js.py regenerates jgecat.js byte-identical.
- dev/test/n22-closures.js real taps, Fold 755x1000 + iPad 1180x820: **ALL OK — 91 checks** (the 72 closures checks + theo-HT): A she fits and wins (Sủng 70, rivals below) → «Theo lục cung chờ chiếu» + «Cùng người du ngoạn thiên hạ» → alive close «Cùng Thái thượng hoàng du ngoạn: <the title the card promised>»; A2 she refuses → he takes the next woman who fits (a rank-6 rival, Sủng 68), named in her log; B the NPC mother fits → she leaves (alive false, htLeft, dieMk «left»), news names HER journey, no «…» road title, player card has no du ngoạn; C a rival with Sủng 95 beats her 70 + momW 20 → he takes the rival, news «Ngài chọn <name>, không chọn ngươi», no du ngoạn for her; D nobody fits + aloneP 100 → «ngài một mình rời cung» news, no card; D2 aloneP 0 → he stays, old flow; nit 3 origin «cam» without a road → «Cùng người du ngoạn». 0 page errors.
- Test robustness (law 11, same helper in both branches): the tap helper now brings the queued dialog that holds the named option to the front and dumps Q / modal state on failure (an iPad full run once had another card on top; isolated the case passed).
- Shots looked at (scratch /home/user/wt/n22h2-out/shots): iPad reign-end card (two kit plaques on act-duong-xa, Tốn/Được/Mất), alive end, Fold «Tin trong cung» rival news (unmet consort masked by the kit's name rule: «một vị Hoàng quý phi», «Ngài chọn Hoàng quý phi ???, không chọn ta»).
- Regression A/B: the theo-ht delta is jght.js + jbalge (BAL.ge.ht) + jnotefix PEND.reAsk only; the selx / leave-palace / cold / ag regression table is in reports/e2-n22-closures-2.md §3. Quickcheck for theo-ht-2 itself: §3b.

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
- review/e2-n22-theo-ht-2 **c1e7b34a** (base LIVE fd1d6205; contains closures-2 7818ab66 and endcard-3 859d16f7 — merges cleanly with both) = RV READY. Land order: closures-2 first (or together).
