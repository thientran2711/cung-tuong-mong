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
