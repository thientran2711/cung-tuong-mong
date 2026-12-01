RV-E2-44 = session_01DgYSWnFLVzW95Qb7vU7YaU, depth 6, START_CTX ~3 % (get_session reads 0; own estimate)
# RE-REVIEW RV-E2-44 (round 3) — review/e2-ht-seeks 05e33b4f (author E2-HT-SEEKS-3, r3 fix of RV-E2-38 FAIL), Foreman E2 c5

PRIORITY #1 CHECK: OD 30/11 ~18:10Z (HT seeks her) + TASKS_OPEN OWNER SPLIT E/E2 | RV-E2-30 + RV-E2-38 reports (read in full) + author report all rounds | main LIVE 46c4d082 | review/e2-ht-seeks 05e33b4f (base rv2 056b3087), review/e2-home-guest 69d7fc70 (the ONE tea helper) | claims: E2-HT-SEEKS-3 (done), RV-E2-38 FAIL.
KIT CHECK: reuses the Q event card → dealt kit hand (§101) with kitParse Tốn / Thành / Mất / Kèm rows + odds chip, and the kit's named-person face grammar (jk2b kitHintNamed / kitNamedSign, K-FACE-RCV); no CSS / frame / chip / markup added. kit-std-scan (quickcheck hook 96) total 6 {"X06":4,"X08":2} = LIVE. Checklist dev/kit/KIT_CHECKLIST.md: no line touched.
Review size: BIG (rules / numbers / NPC). Merge: review/e2-ht-seeks 05e33b4f + LIVE 46c4d082 → **review/e2-ht-seeks-rv3-e2 07e068d9** (conflicts: assemble list = LIVE list + jempday/jhtseek after jsrvroad + jhguest after jmaidacc = HOME-GUEST's own place; CHANGE.txt both kept; index.html / sw.js rebuilt). Reviewer fixes on top: cb637fa8 → 2c1b6f32 → **8cbca7db** (= PASS sha, descendant of LIVE 46c4d082).

## VERDICT: PASS 8cbca7db (with reviewer fixes) — ★ LAND READY (with/after N17 60ebad77; HOME-GUEST lands second)

## AUTHOR'S OPEN POINT — judged: NOT a kit gap → fixed here (law 1)
Author: «a rival who cuts in on HER seek gains no Sủng (she gets cut.me.sung when she cuts in); waits for kit label K-HINT-RIVAL-SUNG».
- Runtime on 07e068d9: a cutter's Sủng moved **0** in every case (probe, 3 traits × cutter Sủng × Vừa/Nặng); the NPC-on-NPC cutter (htsNpc) also 0. She, cutting in on a rival, gets +BAL.htSeek.cut.me.sung. Law 1 broken.
- The kit ALREADY names another person's stat apart from hers: K-FACE-RCV (jk2b kitHintNamed / kitNamedSign, LIVE): a piece that STARTS with a real person's name keeps the name, turns the number into that person's marks, and signs a rival's rise as HER loss, a rival's drop as HER gain; sgTxt keeps «<Tên> Sủng ±N» raw (never scaled as hers). Probe: «<Tên> Sủng +2» → own item, sign −1 (correct); «Sủng của <tên> +2» → sign +1 (wrong); «<Tên> được Sủng +2» → sgTxt rescales it as hers (wrong). So the right existing grammar is «<Tên> … Sủng ±N».
- FIX (cb637fa8 + 2c1b6f32, jhtseek.js): (a) her card: a cutter gains BAL.htSeek.cut.me.sung (same key, same number she gets — law 4), shown before as ONE named Kèm piece «<tên> có thể chen ngang thì nàng Sủng +N (ngươi chỉ còn Sủng +k / mất trắng phần Sủng)» (N = sgReal on the cutter, 0 → not printed), applied in fin() and named after with the measured change «Sủng của <tên> +N»; (b) htsNpc: an NPC cutter gains the same; (c) a cut that leaves her 0 printed «(thì chỉ còn Sủng 0)» on 56/432 states (RV-E2-30 item 3 family) → now «ngươi mất trắng phần Sủng». One piece, not two: the face names 2 pieces per row on a hand-written line (kitHintCut), a separate third piece was cut off on the Fold shot.
- Same family, law 11 (8cbca7db): the rumour's rival cut «Sủng nàng −L (<tên> chỉ còn +k)» merged into HER «Sủng +» on the face (author's shot and mine: Thành «Sủng +, <tên> mất hứng»). Now «<tên> Sủng -L (chỉ còn +k)» → face «Thành: Sủng +, <tên> Sủng −» (green, own piece) — Fold shot looked at.
- KIT REQUESTS: K-HINT-RIVAL-SUNG is **not needed** (existing K-FACE-RCV covers both a rival's rise and drop) → withdraw. K-HINT-BAI (kitOptModel label regex lacks «bại» → LIVE j7 ×2, jagacts3, jsgame fold their Bại into Thành) is real but was only written in FOREMAN_B_STATUS 01/12 ~03:10Z, not in dev/kit/KIT_REQUESTS.md (the registry) → row added there by this review. HT-SEEKS writes «hỏng:» (an existing label), no private stand-in (law 9 OK).

## RUNTIME CHECKS (own probe /home/user/wt/rv44-tools/probe.js, real go(), Math.random forced, SG_LAND cleared per state)
| check | result |
|---|---|
| rumour «Ghé qua chen ngang · vừa» shown = applied, every stat (law 3) | PASS — 360 states (3 traits × her Sủng 0/2/40/85 × rival Sủng 5/30/60/95/99 × her Đức 50/100 × Mặc kệ / thành / hỏng): 216 cards, 0 mismatches in her Sủng / rival Sủng / thiện cảm / Đức, no «… 0» printed |
| her thành cuts the rival's REAL gain × BAL.htSeek.cut.k, before + named after (laws 1/3/4) | PASS — rival dV = −htsHearCut(g) every thành, card «<tên> Sủng -L», log «Sủng của <tên> -L» measured |
| set only when there is a gain to cut | PASS — 144 states without a card, every one htsHearCut(g) = 0; no card with cut 0 |
| law-11 items: Mặc kệ Đức (ceiling), Ân tình clamp (S.an 99), Sủng floor (S.sung 0–3) | PASS — inside the 432-state her-card scan (3 traits × Sủng 3/40/85/99 × Ân tình 50/99 × bậc 1/4 × 3 tiers × thành/hỏng × cut/no cut): 0 printed ≠ applied after the fix (before: 56 states printed «Sủng 0» in the cut preview) |
| «hỏng:» Mất row on all 3 HT cards | PASS — kitOptModel: her Vừa, her Nặng, rumour Vừa each carry hỏng items (ngài mất hứng / nhận ra ngươi cố ý / phật ý + Sủng −) |
| cutter gain (new) | PASS — 3 traits × cutter Sủng 10/60/95/100 × Vừa/Nặng: printed = applied = named after; NPC cutter +2 |
| tea helper | PASS — dev/build/jhguest.js lines 5–13 byte-identical to review/e2-home-guest **69d7fc70** jhguest.js lines **123–131** (HOME-GUEST r4 moved them from 93–101; r4 also adds hgTeaHost / hgTeaUseK, not in this branch → TAKE THEIRS at land); jstip.js hunk identical (md5 of +/− lines equal) |

## LAWS
| law | result |
|---|---|
| 1 two-way | PASS after fix (cutter gains both ways; her cut cuts the rival's real gain) |
| 2 one flat set | PASS — Nhẹ/Vừa/Nặng; rumour Mặc kệ · nhẹ / Ghé qua chen ngang · vừa |
| 3 before / after | PASS — scans above; Fold + iPad lifted cards show the cutter piece and the rival cut by name |
| 4 BAL only | PASS — cutter gain = BAL.htSeek.cut.me.sung (jbal2 comment updated, no number changed) |
| 7 odds words | PASS — Tùy duyên / Có cơ / Khó lường |
| 9 kit | PASS — existing named-person grammar, no new part; kit-std 6 = LIVE |
| 11 whole group | PASS — every printed delta of htsCard / htsNpc / htsHearCard scanned (tables above) |
| 12 devices | PASS — shots looked at (below) |

## TESTS (merged build + fixes)
| test | result |
|---|---|
| dev/test/ht-seeks.js (+ (12) cutter gain: printed = applied = named, face sign = her loss, NPC cutter, no «Sủng 0») | **58/58 PASS** Fold 755x1000 + iPad 1180x820 on 8cbca7db; same test on the merged build 07e068d9 (author's r3 code): **56/58 — (12) FAIL** both devices (cutter 0, «Sủng 0») |
| sg-card-scan.js (each build scanned from its own worktree, run alone) | branch 8cbca7db **FAIL 33** = LIVE 46c4d082 **FAIL 33**; all rows identical except the «sgTxt unit cases» count, which flips 12 ↔ 20/21 on BOTH builds by the random life (LIVE 33/42/33, branch 41/33); static «Sủng ±» CHECK sites 13 = 13 (an earlier «<tên> Sủng +N» log wording was a CHECK site → written «Sủng của <tên> +N», the rumour's after-wording) |
| quickcheck --runs 5 (8cbca7db vs LIVE 46c4d082) | build check PASS, open 2250 ms 0 errors, old save from LIVE loads + plays a buổi (0 errors); core gates PASS (webkit, odds-cap, coop-one-world, mk-layer, manifest, npc-purpose 419, dialog-fixed, dead-card, button-crawl 0 faults, look-dedupe, press-keep, q-softlock, kit-std 6, noise-hygiene, anchor) except **G4 92b LOOK-FAMILY FAIL 2** and **G4 95 FIX-6 FAIL 2** — both pre-existing flakes: side by side over http alternating LIVE/branch: LOOK-FAMILY LIVE FAIL 1 · FAIL 1, branch FAIL 1 · PASS (row «Tâm trạng · Ngươi» ✕ tap, same row on LIVE); FIX-6 LIVE FAIL 2 · PASS, branch PASS · PASS. PERF: see line below |
| quickcheck.js part 2 re-run alone (the full quickcheck.sh hit the 30-min tool limit during perf after the gates) | **QUICKCHECK PASS** · open 2072 ms · old save ok · perf median of 5 (interleaved new/live): render 229/207 ms, tab 362/366 ms, buổi 1370/1414 ms, tasks>200 ms 21/21 |

Shots (scratch only, never git): /home/user/wt/rv44-shots/ — hts-{fold,ipad}-{hear,hear-lift,tea,notea,home,fetch,scene}.png + cut2-{fold,ipad}-{lo,hi}.png — looked at: cut2-ipad-hi lifted Vừa «Kèm: Phi tần ghen ++, Hoàng hậu <tên> có thể chen ngang thì nàng ta Sủng ++ (ta mất trắng phần Sủng)» red; cut2-fold-lo the dealt hand shows the same piece on the Vừa and Nặng faces, 3 cards fit; hts-fold-hear-lift «Thành: Sủng +, <tên> Sủng −» · «Mất: ngài phật ý»; hts-ipad-tea Nhẹ «Tốn Sức 1 · 1 hộp trà Quân Sơn ngân châm», 3 cards fit; no cut text. No CDN folder made.

## LAND NOTE
review/e2-ht-seeks-rv3-e2 8cbca7db lands with/after N17 60ebad77 (jempday). HOME-GUEST (review/e2-home-guest 69d7fc70+) lands second: jhguest.js add/add → TAKE THEIRS (lines 123–131 identical to this file); jstip.js hunk identical; assemble: jhguest.js already at HOME-GUEST's place (after jmaidacc, before jktop) — keep one entry.
