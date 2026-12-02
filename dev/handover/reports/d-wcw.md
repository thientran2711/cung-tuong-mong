# D-WCW — word-clear-wit witness cases per MAIN 221 ruling (19:55Z) — RV READY review/d-wcw d5617abc
Worker D-N6-ROWS seat session_01964izEv5v8j9uLbTJUAiLj · Foreman D child 3 session_01964izGXywbEv1B7cy8r3uq · base LIVE origin/main 3046dde8.
PRIORITY #1 CHECK: foreman's line reused (OD L2677 + MAIN 213 WORD-CLEAR + MAIN 221 RULING | main dev/test/word-clear-wit.js + lib/witwait.js | review/word-clear + review/d-s6-witness-rv37 landed | claims none).
RULING (verbatim): «a SURE loss paid before the roll (witness nhẹ wthreat / nặng wkill Đức) sits in the Tốn row exact (D-S6 2f1eb1b7 stands); an OUTCOME loss stays in Ghi chú «mất». D updates word-clear-wit's 4 witness cases (test-only unit).»

## Change (dev/test/word-clear-wit.js only; 0 lines in dev/build; witwait.js untouched)
| case | before (LIVE test) | after |
|---|---|---|
| face Tốn nhẹ | `Nhẹ Đe dọa bịt miệng: <k> khắc, Sức <suc>` | `… Sức <suc>, Đức <dN>` (dN = abs(covDeedSee("wthreat")), the game's BAL reader, never typed; must be > 0) |
| face Tốn nặng | `Nặng Thủ tiêu nhân chứng: <k> khắc` | `… <k> khắc, Đức <dK>` (dK = abs(covDeedSee("wkill"))) |
| face Ghi chú Nhẹ | needs «mất … Đức» | «được …; hỏng thì …» + odds, and NO «mất … Đức» (sure Đức not repeated) |
| face Ghi chú Nặng | needs «mất … Đức» | same as Nhẹ |
| face Ghi chú Vừa (wbribe, outcome) | needs «mất … Đức» | unchanged: still needs «mất … Đức» |
Every other case / assertion unchanged. diff: 1 file, +8 −4 (the 4 replaced assertion lines; no case removed — the old lines contradicted the ruling, so they are replaced in place, law 14).

## Proof
| build | Fold 755x1000 | iPad 1180x820 |
|---|---|---|
| LIVE 3046dde8 + OLD test | 31/35 FAIL (the 4 witness cases) | — |
| LIVE 3046dde8 + NEW test (branch) | **35/35 PASS** | **35/35 PASS** |
| M1 scratch: jcover.js as before D-S6 (Đức back in Ghi chú «mất») | 31/35 FAIL (Tốn nhẹ, Tốn nặng, Ghi chú nhẹ, Ghi chú nặng) | — |
| M2 scratch: Đức dropped from Tốn (covDeedT «tốn:» + covWitTon → 0) | — | 33/35 FAIL (Tốn nhẹ, Tốn nặng) |
Scratch builds offline, not committed; jcover.js restored (git status clean but the test file).

FOR FOREMAN D: RV READY review/d-wcw d5617abc
