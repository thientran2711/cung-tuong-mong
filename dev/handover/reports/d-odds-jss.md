# D-ODDS-JSS — typed odds word(50) in jss ssSamples (MAIN 221 order 13:15Z, E2 12:57Z) — RV READY review/d-odds-jss b11912fa
Worker D-N6-ROWS seat session_01964izEv5v8j9uLbTJUAiLj · Foreman D session_01964izEBBEiLqcspmSL7Gvg · base LIVE origin/main 6c72039e.
PRIORITY #1 CHECK: Foreman D's check (MAIN_STATUS 221 + E2 12:57Z; jss.js:367 the only literal) reused; KIT_ODDS (j0) = the existing 7-word ladder; no new BAL key needed.
KIT CHECK: reuses kitHudSlotAdd samples (KIT §32.1s2) + oddsChip; no drawing change.

## Change (dev/build/jss.js only)
`ssSamples()` (slot-WIDTH samples of the «Việc tháng» HUD chip) printed `word(50)` twice → now `OW` = the longest word of `KIT_ODDS` (the 7 BAL.odds.cut bands; today «Mong manh», same 9 letters as the old «Tùy duyên»), so the slot is sized for any real odds word and no odds number is typed (laws 4 / 7). No behaviour change for rolls or shown odds.

## Law 11 static scan — `\b(word|chanceW|chanceLvl|chanceLo|kitOdds|oddsChip|oddsW|word_)\(<digits>\)` over player dev/build/j*.js (kit sample pages excluded as in f-odds-typed)
| | LIVE 6c72039e | branch |
|---|---|---|
| code hits | 1 (jss.js:367 `word(50)` ×2) | **0** |
| comment hits (excluded by the test, unchanged) | j4.js:18 + j24.js:91 `chanceW(15)` in comments | same |

## Gates (on b11912fa)
- f-odds-typed Fold + iPad: **PASS** (STATIC typed odds left: 0; LIVE FAILS this static check).
- webkit-syntax (G4 30): 543 modules · parse-level hits **0**.
- story-spine-chipstate (Fold + iPad): **PASS** (slot in frame, odds «Khó lường» shown, tap ok) · story-spine-emtap: **PASS** (pick=vừa).
- psync-header (assemble first): branch run1 1 FAIL (B34 iPad `stage` names the provisional mistress), run2 + run3 **ALL PASS**; LIVE 2/2 PASS → B34 iPad is flaky (random life), not this change (jss sample text only).
- kit-std-scan REPORT_ONLY Fold + iPad: X01–X23 all 0, PASS.
No index.html committed (LD rebuilds).

FOR FOREMAN D: RV READY review/d-odds-jss b11912fa
