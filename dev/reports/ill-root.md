# ILL-ROOT — worker report (MAIN 209 seat, reviewer RV-212)

PRIORITY #1 CHECK ('ill-root illRoot treatMiss'): OD 0 | ledger 0 | claims 0 | main 0 | review/* 0 | archive 0 — the seat brief's check: OD ILL 3 (L2867) | main illCure j13 + jemoact eaExtMe | review/illness-cure(-rv183/193/195) already LIVE (built on, not rebuilt) | claims none.
KIT CHECK: reuses the illness tier card (DOOR.card / ONE.tierRows via jillcure illOpen), optLine rows, chanceW / kitOdds words; no new UI part, no CSS. `REPORT_ONLY=1 ONLY=hand,result node dev/test/kit-std-scan.js index.html` → KIT-STD-SCAN PASS (X01..X23 all 0) Fold + iPad.
START_CTX ≈ 5 % of the window.

Base LIVE 9b51ff5e. Branch review/ill-root. Owner row: dev/OWNER_DECISIONS.md 29/11 ~23:05Z (OWNER BUG «Rồi tới gặp Thái Y, bỏ tiền để mà chữa bệnh mà sao vẫn thấy bị cái chứng mất ngủ nhẹ mà không thấy hết là làm sao? …»).

## Roots found
1. j13 `treat()`: a miss at «nhẹ» returned «Bệnh chưa thuyên giảm.» with NO effect (treatStep only works from nặng). Truyền thái y = −40 bạc for nothing (law 3). At nặng / nguy kịch, a miss of both the cure roll and the treatStep roll also gave nothing.
2. The card line said «chưa khỏi thì bệnh đỡ một bậc: …» at «nhẹ» too — false there.
3. jmort omen («mort», tuổi trời) treat wrapper: a miss also returned «Bệnh chưa thuyên giảm.» with no effect.
4. jemoact eaExtMe / eaExtNpc: lo âu at the extreme ≥ BAL.ea.ext.wk tuần → Chứng mất ngủ; buồn / ghen → Tâm bệnh — again after every cure while the mood stays. No card said the root. Same hidden roots: j13 Tâm bệnh from Sủng < 10 (typed number) / lãnh cung, jmort Tâm bệnh from grief (tang con).

## Fix (whole family)
- **MAIN rule (1), law 3** — j13 `treat()` (every road: Truyền thái y · Tự bốc thuốc · Tĩnh dưỡng · Sang Thái y viện · Cầu xin ngự y; NPC consorts, staff, `Xin chữa bệnh` of jagacts3 — all call `treat`, law 1): a miss now eases one stage (st>1, BAL.rk.treatStep) **or** the next try is easier (`i.tb += BAL.illCure.miss.up`, kept on the illness, at most `miss.max`); at the cap a miss eases one stage for sure (nhẹ → khỏi), and a «nhẹ» illness at the cap reads the top odds. Log: «Bệnh chưa khỏi, nhưng đã lui dần: lần chữa sau dễ khỏi hơn.» Repeated misses of Truyền thái y at nhẹ end in a cure within 3 tries.
- Card line per road = `treatMissW(p)` (same rule as `treat`): nhẹ «chưa khỏi thì lần chữa sau dễ khỏi hơn»; nặng+ «chưa khỏi thì bệnh đỡ một bậc: <word>, không đỡ thì lần chữa sau dễ khỏi hơn»; mort «chưa qua cơn thì thang thuốc cũng giúp bớt đau (Sức +BAL.mort.life.cureSuc)». Tự bốc thuốc gained the line too.
- jmort mort treat: a miss gives Sức +`BAL.mort.life.cureSuc` («Chưa qua cơn nguy, nhưng thang thuốc giúp bớt đau»).
- **MAIN rule (2), law 6 no hidden roots** — the illness keeps `i.root`: `so · buon · ghen` (jemoact `eaRoot`, her + every NPC kind: consorts, servants, ministers, kids, Hoàng thượng, Thái hậu; also the outburst sickness tkinh/okhoc), `sung · out` (j13), `tang` (jmort). jillcure `illRoot(p)` rides on `illDanger` (door card, status chip card, alarm card):
  «Gốc bệnh: lo âu kéo dài. Còn lo âu đến cực độ 3 tuần liền thì lại mắc, dù đã chữa khỏi. Lòng ngươi lúc này vẫn hoảng hốt: chữa khỏi rồi vẫn dễ tái phát. Dứt gốc: giữ lòng bình thản — trút lòng cho nguôi lo âu («Thức trắng đêm», «Cầu khấn khắp nơi», «Thắp hương cầu an»), hay làm việc vui cho tâm trạng lên.»
  (calm mood → «Lòng ngươi lúc này đã dịu: khỏi rồi thì không tái phát vì lo âu.»). The acts listed are her own R_ rows for that feeling that she can take now (`eaRootInfo`). Sủng / lãnh cung / tang have their own lines with BAL numbers.
- NPC versions: `illRootW` («do lo âu kéo dài») on the co-op friend health row (jhaohuu) and the night «why» reasons (j75).
- **Law 4**: new `BAL.illCure.miss {up:15,max:30}`, `BAL.illCure.root {sung:10}` (j13 now reads it instead of the typed 10); relapse weeks from `BAL.ea.ext.wk`, grief months from `BAL.mort.griefMo`. **Law 7**: words only, test asserts no %.

## Before / after (scan = dev/test/ill-root.test.js (A), every ILL × stage 1–3 × road, roll forced to MISS; SCAN_ONLY=1)
| road | LIVE 9b51ff5e | review/ill-root |
|---|---|---|
| her Truyền thái y (bạc) | 40/40 NOTHING | 39 «lần sau dễ hơn» + 1 mort «Sức +» |
| her Tự bốc thuốc (Sức) | 39/39 NOTHING | 39 «lần sau dễ hơn» |
| her Tĩnh dưỡng | 39/39 NOTHING | 39 «lần sau dễ hơn» |
| her Sang Thái y viện (Sức) | 40/40 NOTHING | 39 «lần sau dễ hơn» + 1 mort «Sức +» |
| her Cầu xin ngự y (Sủng) | 39/39 NOTHING | 39 «lần sau dễ hơn» |
| NPC consort ty / vien / rest | 117/117 NOTHING | 117 «lần sau dễ hơn» |
| repeated ty misses at nhẹ | never cured | cured on the 3rd miss |
| **total** | **315/315 NOTHING** | **0/315 NOTHING** |

Roots on the card: LIVE none → branch so · buon · ghen · sung · out · tang (+ NPC short form).

## Tests
- `node dev/test/ill-root.test.js <out>` (new): Fold 755x1000 + iPad 1180x820 — ALL PASS (law-3 scan, real eaWeek path lo âu → Chứng mất ngủ with root, card root/relapse/roads/miss lines, no %, calm-mood line, all root words, NPC eaExtNpc path, 0 page errors). Stills looked at: Fold card fits without scroll; iPad card scrolls (Kéo xuống) as before.
- `node dev/test/illness-cure.test.js` (existing) — ALL OK.
- kit-std-scan (hand,result) — PASS.
- Test hook added: `window.eaExtNpcT` (jemoact, beside the other test hooks).

## Notes for RV-212 (pre-existing, not changed)
- iPad row text shows the raw x «khỏi bệnh: khả năng cao» while the corner badge shows the ladder word (e.g. «Khó lường»); Fold shows the kit optLine «Thân thể +». chanceW vs ladder words predate this branch (illness-cure).
- The bribed-thái-y branch («Thang thuốc của thái y làm bệnh nặng thêm») is a rival's real frame (law 6), kept.
- j72 event «Dùng thử phương hương an thần của thái y» already eases Chứng mất ngủ; it is an event, not a road she picks, so the card does not list it.

## REVIEW r1 (RV-212, 30/11 ~00:50Z) — FAIL on 22e3298f
PRIORITY #1 CHECK: OD 29/11 ~23:05Z (L2867) | main j13 treat/illCards, jillcure illDanger, jemoact eaExtMe | review/* illness-cure (LIVE) | claims none.
KIT CHECK: reuses illness tier card (DOOR.card / ONE.tierRows), kit-thanh-bai THÀNH/BẠI rows (j63), kitOdds corner meter, chanceW side chances.
Ran myself: ill-root.test.js Fold 755x1000 + iPad 1180x820 ALL PASS (315/315 misses give something; root lines; NPC root; 0 page errors) · illness-cure.test.js ALL OK · save round-trip (ser → JSON → deser): S.ill {root:"so",tb:15} and NPC {root:"ghen",tb:30} kept. Code read in full: treat cap logic, jmort miss Sức+, BAL.illCure.miss/root (law 4 OK), eaRoot on every eaExtMe/eaExtNpc path.
Stills looked at: fold-1-matngu-root, ipad-2-matngu-rows.

FAIL (fix the whole family = all 5 treat roads + any other card that calls treat, e.g. jagacts3 «Xin chữa bệnh»):
1. LAW 3 still visible as broken on the card (the owner's exact complaint): on Fold every cure card's BẠI block reads «Tốn công» (j63 kit-thanh-bai empty-BẠI line «Tốn công, không được gì»), while the new miss gain is written inside THÀNH («khỏi bệnh: … , chưa khỏi thì lần chữa sau dễ khỏi hơn»). The miss gain belongs in the BẠI block (the fail branch's own row, as other rolled kit cards feed it) so BẠI reads e.g. «lần chữa sau dễ khỏi hơn» / «bệnh đỡ một bậc: <chanceW>» / mort «bớt đau (Sức +n)»; THÀNH = the cure only. Kit part only, no private row. Add a test assert: no treat card shows «Tốn công» in BẠI (Fold + iPad).
2. LAW 7 / one word per roll: the THÀNH row prints the act's OWN roll with the side-chance scale («khỏi bệnh: khả năng cao», chanceW) while the corner meter shows the ladder («Tùy duyên») — two different words for one roll on one card (Fold still, Truyền thái y / Cầu xin ngự y). KIT.md §odds: ladder for the act's own odds, chanceW only for side chances. These x lines were rewritten by this branch → drop the main-roll chanceW (the corner meter is the word) or print word(); keep chanceW only for treatStep.
Non-blocking notes (no FAIL): (a) MAIN rule 2 also names Thái y «phương hương an thần» as a root road; the j72 event exists — mention it in the «Dứt gốc» line if cheap. (b) Thái hậu mood illness goes via KIT_FACEFX api (S.thIll); eaRoot reads illOf(p) — confirm the root is kept there or say why not.
Re-review: ping RV-212 with the new sha; I rerun ill-root + illness-cure + kit-std-scan (hand,result) + look at Fold/iPad stills of the cure card.

## WORKER r2 (answer to REVIEW r1)
- Item 2 (law 7) FIXED: the cure cards (Truyền thái y · Tự bốc thuốc · Tĩnh dưỡng · Sang Thái y viện xin thuốc · Cầu xin ngự y) and jagacts3 «Xin chữa bệnh» now write `treatX(p)` = «thành: khỏi bệnh · hỏng: <miss gain>». The main roll has no chanceW word anymore (the corner meter is the only word); chanceW stays only on the side chance (treatStep, «bệnh đỡ một bậc: <word>»).
- Item 1 (law 3): the card's own kit line (optLine → kaBody, j63) now reads THÀNH «khỏi bệnh» · BẠI «lần chữa sau dễ khỏi hơn» (nặng+: «bệnh đỡ một bậc: <word>, không đỡ thì lần chữa sau dễ khỏi hơn»; mort: «thang thuốc giúp bớt đau, Sức +BAL.mort.life.cureSuc»). «Tốn công» is gone from every cure card line (test asserts it on Fold + iPad, plus no chanceW word in the rows).
- **KIT GAP (law 9, not patched by me):** the compact tier-row FACE of the illness card (jopic kitOptFinal ← jdoor doorHint / DOOR.rowHint ← jk2b kitHint) builds BẠI only from a «hỏng thì …» hint clause, and kitHint puts a Bại item there only when it is a marked LOSS (sign < 0), or any marked item on a prebuilt card (M.pre); a word-only gain on failure is dropped, and K-DOLA-HINT files «mỗi lần dò hụt, lần sau dễ hơn» as a Ghi chú note. So on the face the BẠI row is absent (no «Tốn công» either); the miss gain is visible on the full card behind «!». Needs the kit keeper: «a word-only gain on failure shows in the face's BẠI row (green)», or MAIN's call that the Ghi chú/full card is enough.
- Notes: «Dứt gốc» for Chứng mất ngủ adds «thái y có phương hương an thần thì nên nhận dùng» (the j72 event). Thái hậu: eaRoot now writes the root on S.thIll (KIT_FACEFX api keeps her illness there); test asserts it.
- Tests: dev/test/ill-root.test.js ALL PASS Fold + iPad; dev/test/illness-cure.test.js ALL OK.

## REVIEW r2 (RV-212, 30/11 ~01:20Z) — PASS (tier-row face item: waits kit K-HINT-BAI-GAIN)
PRIORITY #1 CHECK: OD 29/11 ~23:05Z (L2867) | main j13/jillcure/jemoact | review/* illness-cure (LIVE) | claims none.
KIT CHECK: reuses illness tier card (DOOR.card / ONE.tierRows), kaModelStr «thành: · hỏng:» → kit-thanh-bai THÀNH/BẠI rows (j63), kitOdds corner meter, chanceW only for the treatStep side chance. `REPORT_ONLY=1 ONLY=hand,result kit-std-scan` → KIT-STD-SCAN PASS (Fold + iPad hand; result scene not reached, as the worker said).
Ran myself on 7fb47cd4: ill-root.test.js ALL PASS Fold + iPad (incl. r2 asserts: optLine THÀNH «khỏi bệnh» · BẠI «lần chữa sau dễ khỏi hơn», no «Tốn công», no «khả năng» on the main roll, nặng/mort BẠI text, Thái hậu root on S.thIll) · illness-cure.test.js ALL OK. Save round-trip (r1) unchanged code path. Stills looked at: fold-1 / ipad-2 — the corner meter is the only odds word; no «Tốn công» on any face; «Dứt gốc» now names the an thần remedy.
r1 items: (1) law 3 — card line BẠI now carries the miss gain (full card); the compact tier-row FACE shows no BẠI row at all (shared kitHint drops a word-only gain on failure) → KIT REQUEST K-HINT-BAI-GAIN with the kit keeper; per MAIN 209 this item WAITS KIT, not a FAIL of this branch. (2) law 7 fixed. Notes (a)(b) done.
Laws: 3 ✔ (315/315 → 0 nothing; face line waits kit), 4 ✔ (BAL.illCure.miss/root), 6 ✔ (roots named), 7 ✔, 9 ✔ (no private part; gap filed), 11 ✔ (every road + jagacts3 + NPC + mort).
LAND sha = merge of 7fb47cd4 onto LIVE 396e7b30 (conflicts only index.html/sw.js → rebuilt with dev/site/build_site.sh; treatX + LIVE WHITE-VEIL code both in index.html; ill-root + illness-cure re-run ALL PASS on the rebuilt merge).
