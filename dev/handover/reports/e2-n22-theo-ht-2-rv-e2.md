# e2-n22-theo-ht-2 — REVIEW RV-E2-80 (opus, BIG) for FOREMAN E2 root-c6 session_01DgYSWnXEUCBkPeVHjZYeAH · session_01DgYSWpcJrxSqQuXykSwGYv · depth 7 · START_CTX ~3 %
Branch under review: review/e2-n22-theo-ht-2 c1e7b34a — ONLY the commits above review/e2-n22-closures-2 7818ab66 (closures = RV-E2-79). Author E2-N22-CLOSURES-2 (session_01DgYSWofrusY6SSGwycGt14), report reports/e2-n22-theo-ht-2.md; previous FAIL reports/e2-n22-theo-ht-rv-e2.md (RV-E2-70).

PRIORITY #1 CHECK: OD N22 (5) theo Hoàng thượng rulings (FOREMAN_E_STATUS RV-E2-70 FAIL 02:15Z/02:20Z) + MAIN 220 21:05Z «law 1 two-way: he can leave her too» | main none (jght not on LIVE 0f13127a) | review/* review/e2-n22-theo-ht-2 c1e7b34a (this), review/e2-n22-theo-ht-rv-e2 eaf63cb1 (old FAIL), review/e2-n22-closures-2-rv-e2 83b97e63 (RV-E2-79 PASS, base of my final merge) | claims E2-N22-CLOSURES-2 (author, archived); this seat RV-E2-80.
KIT CHECK: reuses the dialog option cards (kit plaque Tốn/Được/Mất), «Tin trong cung» news (Q kind news), the ONE end screen over(); no new UI part, no CSS. kit-std-scan (REPORT_ONLY, Fold + iPad) on the final head: **KIT-STD-SCAN PASS** (one earlier run: X08 span.krv «Trong cung: Chương 1…» ellipsis on tab:court, Fold; the SAME X08 also fails on LIVE in a repeat run → known flake, not this branch).

## VERDICT: **PASS review/e2-n22-theo-ht-2-rv-e2 eab63354** (descends from origin/main 0f13127a AND from review/e2-n22-closures-2-rv-e2 83b97e63 → the stack lands as one). Reviewer small fixes 5718250f (§3) — law-1 / law-3 / one-source gaps found by my own probes; FOREMAN E2 may bounce them to an author if preferred.

## 1 · Merge
- c1e7b34a on LIVE 1dfa1331 → eee12830 (assemble.py = union of module lists: LIVE + jsummon.js, branch + jendcard/jght/jrebirth, order kept; index.html/sw.js rebuilt).
- reviewer fixes 5718250f (§3).
- LIVE moved to 0f13127a (F bundle-1, incl. n22-omen + odds-ladder) → f883213f (built-only conflicts, rebuilt).
- FOREMAN E2 09:05Z: base on RV-E2-79 PASS 83b97e63 → **eab63354** (assemble.py: ours = theirs + jght.js, same order; jnotefix / jbal2 / j99succ auto-merged — empFateX npcOd cut (RV-E2-79) and my htRefuse / window.empHeir both kept; built-only conflicts rebuilt).

## 2 · RV-E2-70 items — verified with my own tests (final head, Fold 755x1000 + iPad 1180x820, real taps)
| # | RV-E2-70 | Result |
|---|---|---|
| 1 | law 1: ONE companion rule for her AND NPCs | ✓ htPick: same htOk (old/ill gate, rank ≥5, Sủng ≥60, ≥3 y) + score Sủng + momW for every woman; nobody fits → alone by one roll (aloneP) or he stays; she refuses → he picks again. Cases A (she goes) · A2 (she refuses → rival leaves, named in her log) · B (NPC mother leaves, alive false, dieMk «left», htLeft) · C (rival Sủng 95 beats her 70+20 → «Ngài chọn …, không chọn ngươi», no du ngoạn) · D (alone, her line) · D2 (stays, old flow) — all ok. Dead `htOk(S)&&…` contest gone. **Gap found + fixed** (§3 a, b). |
| 2 | NPC news = her own journey, no claimed-but-missing code | ✓ «Ngài nắm tay <rank> <name>[, mẹ của tân đế,] rời cung, cùng nàng du ngoạn thiên hạ.» — no player road title; geBoardAdd claim struck from the report, no such call in code. |
| 3 | htRoad neutral fallback | ✓ no `Object.keys(GE_HT)[0]`; origin «cam» without a road → «Cùng người du ngoạn». |

## 3 · Found by my probes → fixed on the rv branch (5718250f; probes E/F FAIL before, ok after, Fold + iPad)
| | Fault | Before | After |
|---|---|---|---|
| a | LAW 1: she fits, is NOT the heir's mother (bietOk true → card has stay · biệt cung · du ngoạn). She takes «Xin dời ra biệt cung» → htRefuse never ran: htP stayed «me», the rival who fits never went, no line | probe E: htP "me", left null | biệt cung `done` calls htRefuse first → he picks again (rival leaves), her log «… Ngài nắm tay <rival> rời cung …» |
| b | ONE SOURCE (RV-E2-68 «the ONE heir pick, never a second copy»): htMom read S.heir only; empHeir (S.heir, then kvOrder đích first) is the pick the throne uses. S.heir empty → the real new Emperor's mother lost momW and «mẹ của tân đế» | probe F: mom Sủng 62+20 vs rival 75 → rival taken | htMom = empHeir() (exposed window.empHeir) → mother taken |
| c | LAW 3 Mất wrong: du ngoạn x always said «bỏ ngôi Hoàng thái hậu» even when her son is not the heir (she becomes Thái phi — the stay row says so) | «Mất bỏ ngôi Hoàng thái hậu …» on a Thái phi card | bietHeirMine() ? «bỏ ngôi Hoàng thái hậu và mọi việc triều chính» : «bỏ tước Thái phi và mọi chỗ đứng trong hậu cung mới» (same words as the biệt cung row) |

## 4 · Laws touched
| Law | Result |
|---|---|
| 1 two-way | ✓ one rule for every woman (§2 + §3 a/b) |
| 2 flat set | ✓ reign-end card = one flat set ≤3 (stay · [biệt cung] · [du ngoạn]); no nested tier |
| 3 Tốn/Được/Mất + odds word | ✓ before: Tốn không · Được · Mất on every row (Mất fixed §3 c); du ngoạn is a sure road (no odds word); stay row odds via empFateX → word()/KIT_ODDS. After: end screen «Theo Hoàng thượng · <title>», fate «Cùng Thái thượng hoàng du ngoạn: <title>»; NPC / alone / refusal named in news + log |
| 4 BAL | ✓ BAL.ge.ht {on, rank 5, sung 60, yrs 3, momW 20, aloneP 50} + BAL.re.abd.age; roll() capped by BAL.odds.hi; no typed number in text |
| 6 real people | ✓ NPC who leaves: alive false + dieMk «left» + htLeft (jgenpc pattern), traceable; unmet consort masked by the kit name rule in news |
| 7 wording | ✓ no %, cổ trang; odds-ladder (F bundle-1) on the merge: dev/test/f-odds-ladder.js **PASS** Fold + iPad (22007 inputs, no old word); jght prints no odds word |
| 9 kit | ✓ kit option cards / news / over() only; kit-std-scan PASS |
| 11 whole family | ✓ ge_guard check.py: branches 44 · theo-HT 44 · ERRORS 0; gen_js.py regenerates jgecat.js byte-identical |
| 12 devices | ✓ shots looked at: Fold reign-end card (two kit plaques on act-duong-xa, Mất red, readable), iPad alive end «Theo Hoàng thượng · Thơ đề núi sông» (two-column epilogue + Một kiếp nhìn lại), Fold «Tin trong cung» rival news («một vị Hoàng quý phi … Ngài chọn Hoàng quý phi ???, không chọn ta»). Note: the iPad end-card picture slot showed only a small thumbnail in the offline test route (CDN art not served there) — ENDCARD/C-LOOK should eyeball it on the live CDN. |

## 5 · Tests
- dev/test/n22-closures.js on eab63354: **ALL OK 91/91** (A/A2/B/C/D/D2 + nit + every closures check), Fold + iPad, 0 page errors; + my probes E (biệt cung refusal + Mất Thái phi) and F (empHeir mother) → **97 ok, ALL OK** (probe script kept in scratch, not committed).
- dev/test/n22-endcard-scan.js: **PASS**, directions include closure:ht 2 (end-card direction ht ✓).
- Old save: quickcheck «old save» — LIVE-build save loads + plays a buổi, 0 errors (HEAD f883213f and LIVE). HT state lives only on S.re.end (htP/htNo/htFit/ht) + S.reAsk; nothing new at load.
- QUICKCHECK per gate A/B (dev/tools/quickcheck.sh, CTM_LIVE_REF=origin/main 0f13127a; run on f883213f = eab63354 minus the closures-2-rv merge that RV-E2-79 PASSed on the same LIVE):
| Gate | HEAD f883213f | LIVE 0f13127a | Read |
|---|---|---|---|
| G1 / G2 rules-one-source / G3 kit-conform / time-spill | PASS | PASS | — |
| G4 30/31 webkit · 40-odds-cap · 50-coop · 60-mk · 70-manifest · 70-npc-purpose · 80-dialog-fixed · 85-dead-card · 90-button-crawl · 92-look-dedupe · 94-q-softlock · 95-next-dead · 96-kit-std · 96-noise · anchor-table | PASS | PASS | — |
| 92b-look-family | FAIL 1 (iPad «Tuyển chọn» row covered by #kveil) | PASS | re-run interleaved ×2: HEAD PASS / FAIL 2, LIVE FAIL 2 / FAIL 2 → known flake (LIVE worse) |
| 93-press-keep | FAIL rc 1 (same #kveil frame) | PASS | re-run interleaved ×2 on eab63354 vs LIVE: PASS/PASS both sides → flake |
| browser open · old save · perf median new/live | 2226 ms · ok · render 220/255, tab 375/352, buổi 1536/1768, tasks>200 25/26 | 2060 ms · ok · render 251/239, tab 329/356, buổi 1634/1657, tasks 24/23 | no regression |
No gate fails on the branch that does not also fail (or flake) the same way on LIVE.

## 6 · Notes (not blocking)
- nit: jgecat.js comment says «jghtt.js offers it» (should be jght.js) — generated by gen_js.py, fix the template some day.
- nit: htPick ties: S sits first and Array.sort is stable → an exact score tie goes to her; NPCs get no tie-break of their own.
- nit: the yrs gate reads S.year (court years of the reign) for every woman, not each NPC's own entry year.
- After she refuses by «Theo lục cung chờ chiếu», the re-pick is told in her log only (quiet, the reign-end flow goes straight on) — named result exists; a news card could be added later.
- E has NO Cloudflare key → no CDN review folder used; MAIN / C-LOOK-1 shoots the UI tour. Scratch shots deleted with this verdict.
