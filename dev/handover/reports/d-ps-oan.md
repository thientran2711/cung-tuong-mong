# D-PS-oan — flight play-stopper hunt, Foreman D area «oán» (28/11)
Seat: D-PS-oan session_01964izBpSk9ESQNqimAGDiD (opus) for FOREMAN D c1 session_01964izEjgq1QpDxptm42Ftm. Brief: dev/handover/briefs/d-playstop-hunt.md. START_CTX ≈ 4 % (used_tokens read 0; estimate) → roll at ≈ 29 %, ceiling 60 %.

PRIORITY #1 CHECK: OD flight plan 28/11 18:10Z/18:25Z/18:27Z | main LIVE b9ec6aa2 (jcover.js:85 unguarded Sức-0 death; tuantang-warn-r2 law-11 scan red 1) | review/* none on jcover/kietSave (tuantang-warn*, tmk-warn*, punish-* checked) | claims: CLAIMS row D-PS-oan; B-PLAYSTOP-PUNISH (cấm túc/lãnh cung/leave/death roads) overlaps on lãnh cung — left to that seat.
KIT CHECK: no UI change (one guard in a rule line; kit parts untouched).

## Branch
**review/d-ps-oan 51f9f3da** (on LIVE b9ec6aa2, ancestor TRUE, 3 files: dev/build/jcover.js · index.html (same one-line change, CTM_BI kept) · dev/test/d-ps-oan-sweep.js new).

## Play-stopper found and fixed (1)
| # | where | fault | fix |
|---|---|---|---|
| 1 | jcover.js covKill — a rival «sai người thủ tiêu» the witness (her) | her life ended at once when the blow took Sức to 0 — NO warning (law «no life ending with no warning»); every other Sức-0 death has «Sắp kiệt sức» first (tuantang-warn r2 Q3) | same guard as the family: `S.suc<=0&&!(typeof kietSave==="function"&&kietSave())` → first time: «Sắp kiệt sức» card + floor Sức, she lives («thoát chết trong gang tấc»); the next Sức-0 after the warning kills (law 6) |

LAW 11 (whole family) — scan `python3 dev/test/kiet-scan.py dev/build` (Sức-0 death sites of her and NPCs):
| | Sức-0 death sites | unguarded |
|---|---|---|
| before (LIVE b9ec6aa2) | 17 | 1 (jcover.js:85) — `tuantang-warn-r2.js` FAIL «law-11 scan … 1» |
| after (51f9f3da) | 17 | 0 — tuantang-warn-r2 38/38, page errors 0 |
Other her-death lines in the area checked by hand: jpoison pgEffect «hacdinh» (only via PEND.pgin, a choice card whose «Nhận ngay» shows its odds word = warned), j8 A("poison") on her (Sức blow only; the death goes through j3:198 guarded), j4:109 «Mưu phản cùng cha» (road chapter, chosen). `scan-sure-death.py` TOTAL 0; `ending-scan.js` 41 callers, untyped 0.

## Sweep (what I covered) — `node dev/test/d-ps-oan-sweep.js dev/index.html [devs=…] [roll=fail]`
Every palace-intrigue card of the EV registry (j7 + jrcp, 33 cards: doll poisongift guardrumour ghost pact eunuch empnight minister jealousprince flood newgirl princefever foreignwed maidhostage doctorblack comet phoenix doanngo trungcuu vulan dongchi thbirthday caning condemnedmaid coldvisit taster letterhome fire rvframe rvquarrel rvmusk rvbribe rcpMama) built by the game's own pp() + PEND builder, shown with pushDil, EVERY option taken by REAL taps (realtap.js choose / plaques), then every follow-up drained like a player (cut-scenes .kmov, dialogue stage .kstalk → thẻ gỗ, result card «Tiếp ▸», Tuần lục ✕, screen veil wait). Checks per option: page error · dead/covered button · dialog with no tappable button · «Sang buổi» disabled with nothing on screen · life ending without an odds/death word on the option. Pass 2 `roll=fail` forces every odds roll to fail = the punish branches (Cấm túc / Bị giáng phẩm / phạt nặng / tử tội paths).
| screen | device | runs (card × option) | result |
|---|---|---|---|
| 25 cards normal | Fold 755x1000 | 64 | ALL PASS · page errors 0 · dead 0 · stuck 0 · deaths 0 |
| 25 cards normal | iPad 1180x820 | 61 | ALL PASS · 0 / 0 / 0 / 0 |
| 25 cards roll=fail (punish tiers) | Fold | 60 | ALL PASS |
| 25 cards roll=fail | iPad | 60 | ALL PASS |
| 8 actor-at-place cards (doll pact maidhostage taster rvframe rvquarrel rvmusk rvbribe, j95b off = setup) normal + fail | Fold + iPad | 4 × 25 | ALL PASS |
| C1 covKill on her at Sức 3 | Fold + iPad | — | «Sắp kiệt sức» first, alive (MUTATE=nowarn → FAIL, the check bites) |
| existing gates on LIVE: ob-oan (24), oan-pace (33), punish-tier, punish-reason, poison-road (35), rival-hauthay (11), tmk-warn (17) | Fold/iPad as each test | — | ALL PASS |
Not stoppers (by design, logged as such): an option locked on that state (shown with its reason), a card withdrawn by the game before showing (queue empty, «Sang buổi» on), 4 cards whose gate is closed in a fresh year-4 life (guardrumour, jealousprince, princefever, foreignwed — not «oán» cards). 25 random lives × all 33 gates (ok() → pp() → builder): 0 errors.
TEST SETUP ONLY (no game change): entry roulette / boot title / evGate pacing off; a card's actor handed over when no NPC had a motive.

## Not done / handed on
- coop-e2e cannot run here (ctm-coop worker host 403 through the proxy); the fix is in the solo death line of covKill (co-op runs the same function; no sync field touched).
- Lãnh cung entry/exit warnings = B-PLAYSTOP-PUNISH's road; robot-digest asks there («why you were deposed» line, Lãnh cung goal) are parking-lot design, not stoppers.
- CDN pictures 403 here (not a stopper per brief).

SẴN SÀNG KIỂM review/d-ps-oan 51f9f3da
