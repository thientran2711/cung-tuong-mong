# RV-D-15 — BIG delta review of review/story-spine-b ff032be3 (STORY-SPINE-D, delta vs RV-D-11 FAIL 2)

PRIORITY #1 CHECK: OD law 2 (one flat Nhẹ·Vừa·Nặng) + law 3 + OD L2677–2678 (choices: Tốn exact; Được/Mất marks only via kitMk/BAL.mark.cut; exact numbers only in result card + Sổ ghi) | main LIVE 482f9c25 | review/story-spine-b ff032be3 (prior FAILs story-spine-b-rv8.md, story-spine-b-rv11.md), review/d-evid-door (jevdoor Minh oan, not jtruth PEND.vuoan — no duplicate) | claims RV-D-11 archived; fixer STORY-SPINE-D session_01964izCVBQ4XHRCgsqogPSa.
KIT CHECK: reuses the j67 kit event frame + Bàn bài hand (kitHand), kit option rows + kitParse/markTxt (THE ONE CHOICE FORMATTER, BAL.mark.cut), oddsChip, kitHudSlotAdd §32.1s2 («Việc tháng» chip), kitGoalDetail; checklist dev/kit/KIT_CHECKLIST.md. Nothing private drawn. kit-std-scan REPORT_ONLY Fold+iPad: **branch 16 (X06, X08) = LIVE 482f9c25 16 (X06, X08)** — not worse.

## VERDICT: PASS ff032be3 (fast-forward of LIVE 482f9c25). RV-D-11 items 1+2 fixed; RV-D-8 items 1–5 still fixed. Notes below are non-blocking.

## Branch shape
ff032be3 = FF of LIVE 482f9c25: ahead 33, behind 0, **0 file deletions** (35 deleted lines are edits: jk4 K-HUD-SLOT2 rewrite already passed RV-D-8, one-line edits in assemble/j8/j67/jbaleff, built files). assemble.py = LIVE list + jssdat, jssdat-a, jssdat-b, jss (last). Freshly assembled dev/index.html is contained byte-for-byte in the committed root index.html (built files current; offline build, CDN manifest list = LIVE's).

## RV-D-11 delta
| # | item | verdict | evidence |
|---|---|---|---|
| 1 | enemy month Minh oan = ONE flat set ≤3 Nhẹ·Vừa·Nặng, cost/result rising, BAL numbers, OD L2677 face | **FIXED** | jss.js:270 `ssEmSet` (pp.ss only): Nhẹ «Nhận tội, xin khoan hồng» · Vừa = free proving roads pooled · Nặng = costly roads pooled, offered only with a better odds word. Hand Fold + iPad: 3 cards (2 when no better dear road). **Faces looked at (Fold host, iPad host, Fold/iPad direct)**: Tốn exact — «Danh 6» (BAL.eff.jtruth.danhGuilty), «không tốn gì», «Bạc 10» (BAL.eff.jtruth.bacFx); Thành/Được and Bại/Mất **marks only** («Danh ++, Sủng ++» / «Danh −−−, Sủng −−−»); **no raw number on any Được/Mất row** (the j67 line holds numbers, kitParse/markTxt renders marks = OD L2677 path, same as every LIVE choice). Odds word rises Vừa→Nặng (Mong manh → Khó lường). Law 4: `framedDG` moved to BAL.eff.j8 (j8 framed reads it); face numbers from BAL.truth/BAL.eff. After-tap result card names the exact change: cleared «Minh oan: … <framer> bị lộ là kẻ vu khống: Danh -15, Đức -8, bị phạt.» (+ hồi win applied, Danh 33→35, Sủng 8→10/11 = the face's paced values); guilty-light «Nhận tội: … Danh -6. Kẻ vu oan vẫn chưa lộ mặt.» (Danh 33→27 traced: one apply {danh:-6}). |
| 2 | «Việc tháng» chip odds in an enemy month | **FIXED** | jss.js:351 `ssChip`: when `A.ms.em` odds = `A.ms.emO` (the dealt Vừa member, set in ssEmSet) or none; value names «kẻ thù ra tay». Real Fold header line: «Việc tháng Buổi thỉnh an đầu tiên · kẻ thù ra tay · còn 3 tuần · Mong manh» = the card's Vừa chip (Mong manh); witness Vừa runs read «Khó lường» = its card. kitGoalDetail «Kế tiếp» (hint67 wrapper): «Kẻ thù ra tay: <framer> vu oan ngươi · Minh oan ở thẻ «Bị vu oan» · còn 3 tuần», never «Mệnh truyện». Never reads the hidden hồi. Odds words = word() → BAL.odds.cut (law 7). |

## Tests run here (offline build, CDN stubbed)
- `story-spine-fix.js`: **d7dbc492 FAIL enemy** (5 cards, tsw «-,-,-,-,-», no gain/loss parts) · **ff032be3 PASS 4/4** (onecore, selection, enemy, night), 0 page errors.
- **Mutation proof** (built ff032be3 html mutated): A `ssEmSet` result not applied (`if(0)d.o=L`) → **FAIL enemy**; B `ssChip` ignores em (`if(0){`) → **FAIL enemy** (chipOk false ×2). Both checks bite.
- Robot `runss.sh` 4 shards × 3 lives, 12 months, sens bot, vua + `ss-sum.js`: 13 lives · 49 opened · 45 done · **Lỡ dịp 0** · enemy moves 3 → **2 resolved by Minh oan** («minh oan: hỏng», sens bot), 1 opened in month 12 (the stop) · **0 gaps** · no mission before selection PASS (9 ban hoa lives, 0 missions) · chains 0 · cost-only 0 · **bad sets 0 incl. 2 Minh oan sets**. «every daily kind» FAIL dem/muu/an/thai = rare in a bot year (RV-D-8/11: not a defect; ways PASS). (Note: pass `story_[0-9].json` to ss-sum — the `story_*.json` glob also eats `*.ext.json` and miscounts.)
- `story-spine-oldsave.js 482f9c25` (old = LIVE root): **PASS**. `story-spine-ways.js`: **PASS 13** (WARN di as before), 0 page errors.
- one-core-guard / -text / -khac / -bind / -text-rule: **all PASS**.
- kit-std-scan: 16 = LIVE 16.
- **REAL taps, HOST mode (rot.js iframe), Fold 755x1000 + iPad 1180x820** (scratch script, not committed): Vừa (dice forced) → «minh oan: thành» (Fold); Nặng Thái y → «minh oan: thành» (iPad, emtap); Nhẹ → «minh oan: hỏng» on **both** devices; 3 tier cards, enlarged card shows Tốn / Thành / Mất + odds chip; no horizontal overflow; 0 page errors; chip after = «Việc tháng: chờ tháng sau». Looked at fold-1/2, ipadAir-1/2/3 (3×).
- `story-spine-emtap.js` (worker's test): **iPad PASS, Fold FAIL here ×3** — a harness flake, not the game: on Fold the bot/QUICK path leaves the «Luân hồi»/«Ngày 1» intro covers over the card (Q = «Thân phận kiếp này», «Nhập cung»), so the locator never finds the tier card; my own host script (6 s wait + intro tap) taps the same Fold card fine. Worker may harden it (wait out «Ngày 1» like `uncover`), not blocking.

## RV-D-8 items 1–5 (still fixed)
1 enemy move needs a real framer + card (fix ENEMY motive 0 → no em; motive 1 → card) ✔ · 2 no mission before selection (fix SELECTION + robot 9 ban hoa 0 missions) ✔ · 3 night Nặng = card member, Tốn paid (fix NIGHT) ✔ · 4 BAL.arc.carry no typed number (fix ONECORE + one-core gates) ✔ · 5 assemble = LIVE ∪ spine modules ✔.

## 18 laws touched
1 two-way: framer is a real consort, exposure punishes her (BAL.truth fDanh/fDuc) ✔ · 2 one flat set ≤3, no tiers in tiers, one tap = whole result ✔ · 3 before Tốn/Được/Mất + odds, after exact numbers ✔ (notes a, b) · 4 BAL only (framedDG moved) ✔ · 6 real framer with motive, defence can fail ✔ · 7 odds words BAL.odds.cut ✔ · 9 kit only ✔ · 11 family: the non-spine PEND.vuoan card is listed for Foreman D's law-2 fold (not changed here, per RV-D-11) ✔ · 12 Fold + iPad ✔ · 13 PRIORITY line ✔.

## Notes (non-blocking)
a. **Framer clause on the Thành row**: the face writes the framer's loss in brackets «(Danh nàng -15 và Đức nàng -8)»; the kit reader drops bracketed numbers, so iPad reads «nàng ta <framer> bị lộ và bị phạt, Danh ++» — the «Danh ++» (her hồi win) sits right after the framer's clause and the hồi's Sủng gain is not shown there (Fold drops the clause and shows «Danh ++, Sủng ++»). Clearer: write the target clause in the kit B-RV-2 grammar without brackets («nàng <framer>: Danh −15, Đức −8» → target marks) so her own gain stays its own part. Kit-reader family (B), not this branch's defect.
b. At kit clarity lv 0 (low Tâm cơ) the hint shows only the first loss («Bại: Danh −», Sủng loss not shown) — kitHintLevel design, whole game; for B/MAIN if the owner wants every loss at lv 0.
c. Nặng's Thành/Mất = Vừa's (same proving result); only cost and odds word rise. Matches RV-D-11's pooled design; the dominated-road filter keeps it honest.
d. Shots scratch only (/home/user/wt/rv15-t, rv15-shots; deleted with this verdict), none in git, no CDN review folder used.

~94% xong / ~83% chơi được
