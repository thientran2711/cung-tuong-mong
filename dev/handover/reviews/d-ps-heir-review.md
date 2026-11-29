# BIG REVIEW — review/d-ps-heir-r1 4c2f221e (D-PS-heir, play-stopper: null card in the notice queue)
Reviewer: session_01964izFgqxATNyWuiMUAHtF (opus) for FOREMAN D c3 session_01964izCYECmUJqsqkXUhRu3 → c4 session_01964izEuYfYmx2Si6C8yiB1 · brief briefs/d-ps-heir-rv.md · 29/11 00:00–03:40Z. START_CTX ≈ 8 % (own estimate; 1M window).

PRIORITY #1 CHECK: OD flight plan 28/11 18:05Z/18:25Z (play-stopper = game stuck / no way forward) | main LIVE b6d0d649 at start → 6e12f22e during review (LR-RULES-4 unit H = playstop-dayq-rv198 b3330d33 + LC39 veil) | review/*: review/d-ps-heir a7f5bf23 (superseded), review/playstop-dayq-rv198 b3330d33 + review/dayq-ring 4f18ae40 (overlap, checked below), no other null-queue work (`git grep kitQClean` = this branch only) | claims D-PS-heir RV = this session.
KIT CHECK: no UI part added or changed (engine net + call-site guards; the cards it saves are the existing kit cards: the «Y phục dự <tết>» gate on the kit option board / Fold card deck, the kit «KẾT QUẢ» result card). kit-std-scan (coregates G4 96) not changed by this branch — see gates.

## Verdict
**PASS c681bed3 (FF from LIVE 53b5a1d0)** — review/d-ps-heir-rv = review/d-ps-heir-r1 4c2f221e + rv fix da43d695 (jdc: a lapsed festival is not entered, no Danh cut; new gate dev/test/dc-borrow-fail.js) + merges of LIVE b6d0d649 → 6e12f22e → dfb37c08 → 53b5a1d0 (built-only conflicts, index.html rebuilt from the sources; sw.js = LIVE). Diff vs LIVE: 11 files, +331/−14, the −14 are the guarded lines. **Lander: rebuild index.html + sw.js** (CDN 403 here). LAND alone, play-stopper lane (LR-RULES-6).**

## What the branch does (read in full: dev/build/jnolock.js, j68.js, jdc.js, j95b.js, jeitem.js)
- jdc «Y phục dự <tết>» borrow road, piece already lent: `Q.unshift(dcGateK(k))` → guarded (`if(g2)Q.unshift(g2)`); dcTurn `Q.push(dcGateK(k))` → guarded.
- j95b j95bHear `Q.push(j95bRumCard(u))` → guarded; jeitem stipShow pilfer card → guarded.
- jnolock `kitQClean()`: drops every non-object entry from Q, logs once to `window.__nullCards` + console.warn; called by a showModal wrapper (jnolock) and at the top of j68 `evGate`.

## Claim checks
| check | result |
|---|---|
| root cause reproduced on LIVE | YES — new gate `dev/test/dc-borrow-fail.js` (real hit-tested taps on the gate's «Mượn …» road, Fold card deck incl. its ✓, iPad option board): case B (festival lapsed before her tap) on LIVE 6e12f22e/b6d0d649 → Q=[null], no dialog, «Chờ tin» greyed (Fold + iPad) = the reported softlock. Shot looked at: KẾT QUẢ «đã có người mượn trước», button «Chờ tin» dead |
| fix on the merge | case A (festival still on) → the gate opens again with the lent road gone and the other roads still there; case B → no null, «Sang buổi» live (Fold: the next real card «Có người bán tin» comes) — 4/4 Fold + iPad; also 4/4 on the heir + DAYQ combo build |
| law 6 nothing silently lost | the failed loan is written in the Sổ ghi + shown on the kit KẾT QUẢ card; j95b: the rumour is already in notes/noteAdd before the card (a null card = rumour cleared / target dead); jeitem: a null card only when the pilfering servant is dead in the same instant (unreachable in practice; the piece is marked g.pil/lost on the month frame, same as the unseen-pilfer road) — no new loss |
| **rv fix (law 3 / law 6)** | the branch sent case B to `dcEnter(f)` → «Danh −1 · tết Nguyên đán» for a festival already gone (she never got in; «Cáo lỗi» costs nothing). dcGateK voids a lapsed gate, so the honest outcome is «không được gì, cũng không mất gì» (as the LIVE result card says). Fixed on review/d-ps-heir-rv da43d695: `else if(fn&&fn.k===f.k)dcEnter(f)`; dc-borrow-fail case B now also asserts Danh unchanged |
| law 11 family | qnull-scan.py: rcpReg builders 42, null-capable 30, unguarded queue calls 4 → 0. rv widened scan: every `Q.push/unshift(<call>(…))` in dev/build (38 sites, 16 builders): the non-rcpReg ones (def70m, start70, nlCardM, stipEvent(+jpu wrap), pcPanel, nhFin, knSellCard(+wrap), eitReDialog, D.standIn) always return an object → no further null producer. Consumers that still assume objects between push and draw (e.g. j52 `Q.filter(m=>!m.nl)`) are safe because no producer is left; the net catches the rest at the draw |
| law 9 one shared net | kitQClean is ONE function in jnolock (window.kitQClean), used by the showModal wrapper and evGate; no private copy anywhere (`git grep`), no other Q-filter for non-objects in DAYQ |
| law 4 one core | one-core-guard PASS (no number added) |
| law 7 wording | no new player text; the result card wording seen is the existing kit text |
| law 1/2 | untouched (no choice set changed; the gate's tiers stay as they are) |
| co-op host/guest | kitQClean / the guards act on the local Q only (no sync field, no message); same code on host and guest. coop-e2e cannot run here (ctm-coop worker host 403); coregates coop-one-world (seeds 3 + 7) PASS on the merge |
| old save | qnull-net case 5 (null in Q → ser/deser → draw) PASS; quickcheck part 2 (old save from LIVE loads + plays a buổi): QUICKCHECK PASS (dev/tools/quickcheck.js on 12ae0c51 vs LIVE dfb37c08: open 1930 ms · old save from LIVE loads + plays a buổi · perf median new/live render 302/251 ms, tab 452/492, buổi 1632/1893, tasks>200 ms 26/26) |
| honest tests | qnull-net: merge 10/10, LIVE 8 FAIL (cls / __seen), kitQClean body removed (mutation) 8 FAIL. dc-borrow-fail: LIVE FAILs case B ×2 (Q=[null]) |

## How it combines with PLAYSTOP-DAYQ (unit H b3330d33 / dayq-ring 4f18ae40)
- Disjoint files: heir = jnolock/j68/jdc/j95b/jeitem; DAYQ = jdayq/jkring/jselxday (+ jbal2/jkitsel/jscrv in unit H). Neither touches the other's files → no merge of code needed; only index.html/sw.js (built) conflict.
- Different families: DAYQ = a REAL card hidden under another layer (ring / encounter view); heir = a NON-object entry in Q. DAYQ's dqPaintQ ends in showModal(), which now runs kitQClean first → a null can no longer make DAYQ's own re-paints throw («dayq mine / wake» errors in the hunter's log). No double handling: kitQClean never removes an object, DAYQ never removes a non-object.
- Tested together: (1) tmp combo heir + playstop-dayq-rv198 on b6d0d649: qnull-net 0 FAIL, playstop-dayq R1–R4 Fold + iPad ALL PASS (CDN pictures answered 1×1 as d-ps-heir.js does; without that the DAYQ test cannot open the ring on this box — DAYQ-alone build fails setup the same), dc-borrow-fail 4/4; (2) the final merge on LIVE 6e12f22e (unit H inside): qnull-net 0 FAIL + dc-borrow-fail 4/4 on c681bed3 (LIVE 53b5a1d0 inside, unit H + LC39 K/T); dc-borrow-fail case B FAILs on LIVE 53b5a1d0 (Q=[null], Fold + iPad).
- **empnight «Thắp đèn hầu rượu» (asked by Foreman D 00:48Z for MAIN 194/PLAYSTOP-DAYQ)**: the null net does NOT cure it and is not meant to: the stuck queue holds REAL cards («Việc khó xử», «Có người đến»), not null. d-ps-oan-sweep ids=empnight iPad, 24 runs: merge (668d8a83) 2 «Sang buổi disabled, nothing on screen» + 1 «tap did not land»; LIVE 6e12f22e 1 «Sang buổi disabled» (Q 3 «Việc khó xử») + 1 «tap did not land» — same family on both, only under CPU load; Fold always ok. MAIN 196 / PLAYSTOP-DAYQ-2 since found it is a harness gap (the check does not count the dawn book / flip / G2 scene / .kscn «Chạm để tiếp ▸» as on screen; playstop-q2 5/5 PASS on da43d695) → not a blocker for this branch

## Gates (Fold 755x1000 + iPad 1180x820 where browser)
| gate | merge | LIVE |
|---|---|---|
| qnull-scan | unguarded 0 | 4 |
| qnull-net | 10/10 PASS | 8 FAIL |
| dc-borrow-fail (rv, new) | 4/4 PASS | case B FAIL ×2 (Q=[null], «Chờ tin» dead) |
| dead-card | PASS | — |
| night-softlock | 7/8 (case 6 FAIL) | 7/8 (same case 6 FAIL) — pre-existing |
| dayq-hold | PASS 40 | PASS 40 |
| undef-scan | FAIL 1 = `BLG` | same LIVE ticket (BLG, known) |
| one-core-guard | PASS | — |
| coregates | same-base run on 668d8a83 (base LIVE 6e12f22e): FAIL list = G4 70 manifest-guard (CDN 403), 80 dialog-fixed, 90 button-crawl, 92 look-dedupe, 93 press-keep, 94 q-softlock (8), 95 next-dead (4) — IDENTICAL to LIVE; G1 one-core / G2 rules / G3 kit-conform / G4 dead-card / odds-cap / mk-layer / npc-purpose / webkit / coop-one-world (seeds 3+7) / noise-hygiene static+vp+sampler+text PASS. noise-day (advisory) 0 days in the coregates runs (robot lives random, CPU shared) → re-run alone: merge PASS 4 days, LIVE 0 days = run-to-run noise | LIVE 6e12f22e worktree: the same 7 G4 FAILs + coop-one-world (artefact: the LIVE worktree had no dev/index.html built) |
| d-ps-heir sweep (hunter's harness, real taps) | full 12 × 2 run under heavy CPU: harness crash + timing claims → re-run of the 5 flagged scenarios (kids-grow, cycle-months, flip-her-night, preg-term-normal, preg-miscarriage) on 12ae0c51: Fold 5/5 no stopper; iPad 2 «covered» claims (Hội Phượng · Dâng lễ option, «Xem đủ trong Sổ ghi» under #kdaytc) | same 5 on LIVE dfb37c08: 5 claims (Fold cycle-months loop; iPad 3 «covered» + preg no-birth after a covered festival card) → the «covered» family is pre-existing on LIVE, not a null card, not this branch (for the robot / kit owners) |
| quickcheck part 2 + old save | QUICKCHECK PASS (dev/tools/quickcheck.js on 12ae0c51 vs LIVE dfb37c08: open 1930 ms · old save from LIVE loads + plays a buổi · perf median new/live render 302/251 ms, tab 452/492, buổi 1632/1893, tasks>200 ms 26/26) | |
| coop-e2e | not runnable (worker host 403) | |

Environment: CDN host ctm-img… is 403 here (pictures and assets.py) → index.html rebuilt from the sources, sw.js kept = LIVE; **lander rebuilds index.html + sw.js**. Shots in scratch only (none in git, none uploaded: CDN 403).

## Shots looked at (3×, Fold + iPad)
- dcbf-fold-A / ipad-A (merge): «Y phục dự Tết Nguyên đán» gate again, lent road gone, «Sai người mua …» + «Cáo lỗi, về cung nghỉ» left.
- dcbf-fold-B / ipad-B (merge): page free, KẾT QUẢ card «Trâm … đã có người mượn trước», «Sang buổi» live (Fold: next real card «Có người bán tin»).
- live/dcbf-fold-B (LIVE): KẾT QUẢ card, then nothing, «Chờ tin» greyed for ever = the stopper.
- Purple squares in every shot = the 1×1 stand-in pictures (CDN blocked here), not a game fault.

## Commits on review/d-ps-heir-rv
- 0c8ee29d merge review/d-ps-heir-r1 onto LIVE b6d0d649 (index.html rebuilt)
- da43d695 rv fix jdc lapsed festival (no Danh cut) + dev/test/dc-borrow-fail.js
- 668d8a83 merge LIVE 6e12f22e (index.html rebuilt)
- 12ae0c51 merge LIVE dfb37c08 (index.html rebuilt)
- c681bed3 merge LIVE 53b5a1d0 (index.html rebuilt) = the PASS sha
