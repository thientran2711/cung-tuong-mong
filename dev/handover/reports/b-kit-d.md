# B-KIT-D — 4 kit requests from FOREMAN D (D-FOCUS-GM-5, 01/12 10:57Z)
depth 6 · START_CTX ~3 % (1M window) · branch review/kit-d-focus on LIVE cda4109c · worker of FOREMAN B c5 (session_01N1tNP6fxPWb61EJebcVq4x)

PRIORITY #1 CHECK: OD L2677–2678 (marks for stats) + D ruling 01/12 (counts exact) | main j19 kitLineRange0:71, jk2b T-table :339–342 + markTxt :310, jfocus kitFaceOf :46 + faceHTML :38, jkpick widen :182 | review/d-focus-gm-b jdf dfNoHint (data side, kept) | claims: CLAIMS «B-KIT-D … review/kit-d-focus», keeper 13 on kit-flip-move (asked 11:45Z, no file overlap known; no reply yet).
KIT CHECK: reuses kitLineRange, kitHintPhrase/kitMk/markTxt, kitFaceOf/faceHTML (§98.20b rows kr-ton/duoc/mat/note), kitPick widen (kpk-wrap), kit page §53b pattern. kit-std-scan REPORT_ONLY Fold+iPad: X01–X12 all 0, PASS. one-core-guard PASS.

## Changes (kit only)
| request | file | change |
|---|---|---|
| K-TIER-RANGE-DUP | j19 kitLineRange0 | a Tốn piece that is already a range («a đến b khắc», «Bạc a đến b») is read as low–high keyed by UNIT → one range per unit; «không» Tốn piece = no price |
| K-EVID-EXACT | jk2b markTxt + T-table + kitEvN | «chứng cứ +N» keeps N on the face rows (markTxt) and in the hint («Chứng cứ +N»); «nàng nắm N chứng cứ» → «nàng nắm N chứng cứ về ta» |
| K-PLAQUE-NOTE | jfocus kitFaceOf/faceHTML, jkpcard actOf, jdf (2 lines), jdfv dfData | KIT_FACE_ROAD pieces leave Mất → o.road → one «Ghi chú» row on the plaque |
| K-PLAQUE-TONCUT | jkpick widen + kitPlaqueBreak + CSS .kpk-brk | after the last-resort wrap, only a piece longer than the line may break inside (was one nowrap span → «(chưa làm đư» cut) |
| samples / docs | jkitpage §53d, KIT.md (3 entries) | all four parts drawn by the real kit functions |

## Before / after (scan scripts, both devices Fold 755x1000 + iPad 1180x820)
| scan | LIVE cda4109c | review/kit-d-focus |
|---|---|---|
| `node dev/test/kit-evid-exact.js <url>` (AOUT + talk options + door member lines, hint + face-row readers) | FAIL 64/74 counts lost | ALL PASS 81/81 |
| `node dev/test/kit-tier-range-dup.js <url>` (every tier/door face line) | FAIL 16/577 (P5 «Dò la» «0 đến 2 khắc, Bạc 0 đến 50, 1 đến 2 khắc, Bạc 0 đến 19, không») | ALL PASS 535/535 |
| `node dev/test/kit-plaque-toncut.js <url> 6` (real taps, long Tốn with condition note on every act) | FAIL 11/12 CUT (small 295>121 Fold, 295>169 iPad) | ALL PASS 12/12 |
| kit page §53d plaque face + road (static) | — | road in Ghi chú, Mất = «oán ta ++» only, 0 clipped elements |
Shots (CDN): img/_review/kit-d-focus/ toncut-before-{fold,ipad}.png, toncut-after-{fold,ipad}.png, kitpage-53d-{fold,ipad}.png.

## Notes for FOREMAN D
- Data side: jdf now copies `road` from kitFaceOf at its two face reads on LIVE (lines 67, 80); your branch wraps them in dfNoHint — on restack keep `A.road=F.road` / `road:F.road` (trivial conflict). dfNoHint stays harmless (Mất no longer holds those pieces).
- Your harness d-focus-gm.js reads the plaque through dfNoHint; it still works. Its Hãm hại plaque will now show a Ghi chú row.
- Face plaques never cut (grid rows wrap); only the one-line «odds · Tốn» lifted plaque cut — fixed.
- Built root index.html not rebuilt (lander rebuilds).
