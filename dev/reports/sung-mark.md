# SUNG-MARK — every Sủng mark shows the REAL change (review/sung-mark)

Worker SUNG-MARK (session_018GAZk8rt2eA7D1JZeUkV56), coordinator MAIN 212, reviewer RV-217. Base: LIVE origin/main a2e40e74 (restacked from 14ff770d; first build review/sung-mark d3d125f5).

PRIORITY #1 CHECK ('spSee'): OD 0 | ledger 0 | claims 0 | main 113 | review/* 0 · ('sủng'): OD 130 | ledger 5 | claims 1 | main 1061 | review/* 0 (no review branch on Sủng marks; the gap was named by EVENT-CULL-2 dev/reports/event-cull.md NOTES (a) on review/event-cull). Reused: jstatpace spG / spSee (the ONE pace, BAL.stp), j1 sg / sgStat / sgOf / sgRange / sgTxt (the SG-CARD printers, already read by kitParse, kitOptModel, actLineRaw), kit hint marks kitMk (read from the drawn number). No new kit part, no CSS, no player-visible wording of its own.
(prio1.sh lives on the handover branch and needs a handover worktree; the same greps were run by hand on the handover files + origin/main + `git ls-remote origin refs/heads/review/*`.)

## The bug (law 3, law 4)
The stat pace (jstatpace spG, BAL.stp) cuts every Sủng rise near the next rank bar; apply / ap / spAdd land that cut number. But the printers drew the RAW number:
- `sgStat` / `sgOf` / `sgRange` = sg() only (trait), no pace → every «Sủng +N» in results, logs, previews built with them.
- `sgTxt` (every kit card, hint marks, act lines) = sg() only → literal «thành: Sủng +8» stayed +8 → the hint mark read «+++».
- `fmt` (fx previews) already paced Sủng by its own side branch (so fx-only cards were right), `jky` had a second private copy of that branch.
- someone else's Sủng (`sgOf(npc, …)`, literal «<Tên> Sủng +N») = raw, while ap / spAdd pace it on her (law 1).
Example (Sủng 40, lowest rank, bar ~23): raw +8 → lands +1; the card said «Sủng +8» / «+++».

## The fix (one core, law 4)
- **dev/build/jsgmark.js** (new, LAST module in assemble.py): `sgSee(v,p)` = the Sủng change v really makes for p.
  BEFORE the tap: her = sg() then `spSee("sung", …)` (the same spG apply runs, her carry, peek = no write); an NPC = `spG("sung", p, …, peek)` (the pace ap / spAdd run on her).
  AFTER the tap: the outermost apply / ap / spAdd measure what really landed (`SG_LAND`); a printer asked for the same raw number in that moment prints the landed change. The record clears when the next card or the board is drawn (showModal / render) and at the end of the task.
- **j1**: `sgReal(v,p)` → sgSee; `sgStat`, `sgOf` (NPC too), `sgRange`, `sgTxt` (both ends of a range) and `fmt` all print through it (fmt's private side branch removed). The no-break-space mark stays: a drawn number is never re-drawn by sgTxt (and a number equal to its own pace is a fixed point).
- **jky**: its private copy → `sgStat` (one printer).
- **j54 / j71** (married daughters at the feast): printed «Sủng +<count>» while ap(S,{sung:1}) each landed paced → now the measured change (`sgFix(after − before)`), omitted when nothing landed.
- **jroute** «Làm việc cho nàng»: «<Tên> Sủng +N» raw → `sgOf(v, …)`; **j7** comet / cane «<Tên> Sủng −N» → `sgOf` (falls: as applied; one printer).

## Law 11 — the whole family (dev/measure/sung-mark-scan.py)
Every place in dev/build/j*.js that prints a Sủng number, and how it reaches the player now:

| kind | sites | how it shows the REAL change |
|---|---|---|
| PRINTER (sgStat / sgOf / sgRange / sgFix) | 137 | sgReal → sgSee (pace before, landed after) |
| CARDTXT literal «Sủng ±N» in option / act / door text | 108 | sgTxt → sgReal (her rise; every kit card, hint mark, door face — kitParse / kitOptModel / actLineRaw) |
| NPCTXT literal «nàng / <Tên> Sủng ±N» | 3 | all falls (shown = applied); the one rise (jroute) and j7 → sgOf |
| MEASURED («a → b», after − before) | 7 | printed as measured (Sổ ghi, logChoice snapReal, jledger gain, jpdist, fade) |
| VALUE (a level / need, not a change) | 29 | unchanged |

`python3 dev/measure/sung-mark-scan.py` → NPC literal RISES left: **0** (exit 0); `--list` prints every site.
fx previews (`fmt`) and the result card (logChoice = snapReal, real diff) were already real; they now share the one printer.

## Before / after (dev/test/sung-mark.js --table; same life, same Hoàng thượng trait; LIVE 14ff770d vs this branch)
Columns: raw = BAL number; landed = what apply / ap really added; fmt / sgStat / card text (sgTxt) / hint mark / result after the tap; NPC = the same for a consort (ap).

BEFORE (LIVE):
| Sủng | rank | raw | landed | fmt | sgStat | card | mark | after | NPC landed | NPC shown | NPC after |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 10 | 0 | +8 | +5 | 5 | 8 | 8 | +++ | 8 | +5 | 8 | 8 |
| 10 | 0 | +15 | +7 | 7 | 15 | 15 | +++ | 15 | +7 | 15 | 15 |
| 30 | 0 | +4 | +1 | 1 | 4 | 4 | ++ | 4 | +1 | 4 | 4 |
| 30 | 0 | +8 | +1 | 1 | 8 | 8 | +++ | 8 | +1 | 8 | 8 |
| 40 | 0 | +8 | +1 | 1 | 8 | 8 | +++ | 8 | +1 | 8 | 8 |
| 60 | 3 | +8 | +1 | 1 | 8 | 8 | +++ | 8 | +1 | 8 | 8 |
| 90 | 6 | +15 | +1 | 1 | 15 | 15 | +++ | 15 | +1 | 15 | 15 |

AFTER (review/sung-mark):
| Sủng | rank | raw | landed | fmt | sgStat | card | mark | after | NPC landed | NPC shown | NPC after |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 10 | 0 | +8 | +6 | 6 | 6 | 6 | ++ | 6 | +5 | 5 | 5 |
| 10 | 0 | +15 | +7 | 7 | 7 | 7 | ++ | 7 | +7 | 7 | 7 |
| 30 | 0 | +4 | +1 | 1 | 1 | 1 | + | 1 | +1 | 1 | 1 |
| 30 | 0 | +8 | +1 | 1 | 1 | 1 | + | 1 | +1 | 1 | 1 |
| 40 | 0 | +8 | +1 | 1 | 1 | 1 | + | 1 | +1 | 1 | 1 |
| 60 | 3 | +8 | +1 | 1 | 1 | 1 | + | 1 | +1 | 1 | 1 |
| 90 | 6 | +15 | +1 | 1 | 1 | 1 | + | 1 | +1 | 1 | 1 |
(«landed» differs between the two runs at Sủng 10 only because each run draws its own Hoàng thượng trait, ×1.3 nồng nàn; inside each run shown = landed.) Full 28-row grid: `node dev/test/sung-mark.js <index.html> --table`.

## Tests
| test | result |
|---|---|
| dev/test/sung-mark.js dev/index.html (28 states × her + NPC, before / after the tap) | PASS (LIVE: fails every paced row) |
| dev/test/sung-mark-shots.js (REAL taps, Fold 755x1000 + iPad 1180x820; fx road and go road; act card «Được Sủng +», tap lands +1, Sổ ghi says +1) | ALL PASS 10, 0 page errors |
| dev/measure/sung-mark-scan.py | NPC literal rises left 0 |
| dev/test/stat-pace.js (LIVE / new) | 0 FAIL / 0 FAIL |
| dev/test/night-multi.js (LIVE / new) | 0 FAIL / 0 FAIL |
| dev/test/sg-card-scan.js (runtime walk, 281 dialogs, every trait) | LIVE: 5 SG rows shown ≠ applied (empTeaCard 2/0, kmEmpAct ky 4/0, walk 2/0, visAfter 3/0, festival win 8/1) → new: **0** |
| sg-card-scan UNIT + static CHECK rows | 12 UNIT («kit card draws marks, not numbers», optLine / dilLine / «real j7 card NaN») + 9 CHECK (jledger measured, jtoil, jst14, jpromob, jamove, j67) are the SAME on LIVE (stale expectations of that test, not this branch); 2 UNIT expectations updated to the new rule (sgOf NPC = her paced rise, law 1; sgRule {sg:} = sg + pace) |

Shots (outside git): iPad act card «Hầu đàn — Tốn không · Được Sủng +» (LIVE: «Sủng +++»).

## Notes for MAIN (not changed, law 16)
(a) At a very high Sủng a small rise can really land 0 this tap (the fraction is carried in S.spc and adds up later): the card now says «Sủng 0» with no mark — true for this tap. If the owner prefers a word for «lên rất chậm» there, that is a wording ruling (VANPHONG), not done here.
(b) The danh-hiệu Sủng bonus (jdh addGains gSung, a random share) is still not in any preview (by design of review/title-sys-r1: a roll in a preview made the number jump); the result after the tap includes it (measured).
