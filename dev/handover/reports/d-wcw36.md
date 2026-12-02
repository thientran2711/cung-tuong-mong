# D-WCW-36 — word-clear-wit line 36 flake (door names «người ấy» / «cung nữ») — RV READY review/d-wcw36 33ccb6da
Worker D-N6-ROWS seat session_01964izEv5v8j9uLbTJUAiLj · Foreman D c3 session_01964izGXywbEv1B7cy8r3uq · base LIVE 3046dde8 + d-wcw d5617abc (cherry-picked: the test on LIVE is still the pre-ruling one).
PRIORITY #1 CHECK: foreman's line reused (law 6b | main word-clear-wit.js:36 | review/* none | claims none).

## Verdict: TEST STATE, not a game bug
Reproduced with a debug copy (who / stage entry / identity / name mask / door data printed at line 36):
| # | what LD-2 saw | root cause | game behaviour | fix (test only) |
|---|---|---|---|---|
| 1 | Fold: door «» / «người ấy», door card «Thân phận kiếp này» | the stub `covSaw=()=>["x"]` made EVERY person a witness; the pick took a role-only NPC (e.g. «Quản sự Tân Giả khố», `covWitId` null) | real `covSaw` (jcover:88) returns [] without a ledger identity → such a person can never be a witness, no door — correct | stub keeps the real guard: `(a,id)=>id&&id!=="emp"&&id!=="th"&&chWitP(id)?["x"]:[]` |
| 2 | Fold/iPad: door «Đối phó nhân chứng cung nữ», test expected the real name | another palace's cung nữ (kind npc, id `mu:<n>:<k>`) has no `.ref`, so the test's `named` (= `!ref \|\| k61Named(ref)`) was true; her identity is NOT named (`k61Named(covPerson(id))` false) and the screen masks the name to «cung nữ» | correct (name mask; law 6b: a real person, her name not yet learned) | `named` = the mask of the witness identity itself (fallback: the old ref rule) |
| 3 | Fold: door «… CẦN hết khắc buổi này», Tốn «(chưa làm được …)», then «Kỳ ngộ» | a boot card spent her khắc before the face was read | correct (no khắc → greyed door) | `used=0` (a fresh buổi) at the pick, before the face read, before the tap — state only |
| 4 | iPad: «Có khách tới thăm» over the pop-up; a pick away from home lost after a boot card | a late card covered / moved her | — | close a non-witness card before each look; find the same witness again at the picked place |
No assertion was changed or weakened (line 36 and every other check identical).

FYI (not changed, law 16 / unit is test-only): jcover `covWitName` decides «named» from `p.ref` like the old test; for a ref-less person it writes the real name into the door data and the k61 DOM mask hides it on screen. Visible result is correct today; a surface that skips the DOM mask could leak the name — for the kit keeper if wanted (mask by the witness identity, `k61Named(covPerson(covWitId(p)))`).

## Law 11 / 6b scan — `node dev/test/d-wcw36-scan.js <index.html> <lives>` (every person on every place: identity, witness name, door name)
| lives | people | role-only (no identity → never a witness, no door) | bad (generic / wrong name / door without identity) |
|---|---|---|---|
| 3 | 176 | 0 | 0 |
| 10 | 338 | 21 | **0** |

## Proof (offline build of LIVE 3046dde8 + this test)
| run | result |
|---|---|
| Fold 755x1000 ×12 | **35/35 ×12** |
| iPad 1180x820 ×5 | **35/35 ×5** |
| AWAY=1 (pick at another place, the rare path) Fold ×4 + iPad ×2 | 35/35 ×6 (vườn: Hoàng hậu, phi tần named and unnamed) |
| MUTATE=noname (door without the witness name) Fold + iPad | 34/35 FAIL ×2 (line 36) |
| before (LIVE test + d-wcw) Fold | 2 of 4 / 1 of 10 / 1 of 10 runs FAIL at line 36 or with «hết khắc» |
diff vs LIVE: dev/test/word-clear-wit.js (+ the d-wcw cherry-pick) and new dev/test/d-wcw36-scan.js; 0 lines in dev/build.

FOR FOREMAN D: RV READY review/d-wcw36 33ccb6da
