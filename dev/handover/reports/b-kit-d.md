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

## JOB 5 — K-LIFT-TOP (FOREMAN D 01/12 12:41Z, D-FOCUS-GM-6: Fold lifted «Dò la» plaque top above the frame)
Cause: jkpick `conf` raised a lifted plaque that ran past the band by its whole excess, no floor (and a greyed act returned before any fit). Fix: `liftFrame` (top floor = clipping frame top; too tall → max-height + scroll inside; greyed acts, flow hosts, late growth via ResizeObserver). KIT.md §98.20b K-LIFT-TOP.
| scan | before | after |
|---|---|---|
| `TALL=1 node dev/test/kit-plaque-toncut.js <url> 6` on review/d-focus-gm-b 833e1d42 (tall faces, every tab, real taps) | FAIL 10/10 (tops −796…+57 px, frame top cut 131–984 px) | 11/12 (Fold+iPad all inside the frame; 1 = d-focus-gm-b's own face sub-line 7 px over, not on LIVE jfocus) |
| `node dev/test/kit-plaque-toncut.js <url> 6` on LIVE base | (job 4) | ALL PASS 12/12 |
| kit-pick, kit-plaque-confirm, kit-plaque-face, kit-wear-plaque (LIVE gates) | PASS | PASS |
| kit-std-scan Fold+iPad | 0 | 0 |
Shots: img/_review/kit-d-focus/lifttop-before-fold.png (d-focus-gm-b: plaque top above the frame) · lifttop-after-fold.png / lifttop-after-ipad.png (same build + this jkpick: name, Tốn at top, rows scroll inside).

## QC-3 FAIL on 47806a11 → fix
(1) one-core-khac: the §53d kit page sample glued «${hk+1} khắc» → now prints BAL.time.cost.talk / .harm only (one-core-khac PASS 0). (2) next-dead: PASS on LIVE 2d997dfd AND on the branch (twice) → flake. Branch merged with LIVE 2d997dfd. ResizeObserver: starts from the plaque's full scrollHeight (no extra conf on the first callback); conf runs only on lift / drop / a real height change. Re-run on the merged build: kit-evid-exact 89/89, kit-tier-range-dup 272/272, kit-plaque-toncut 12/12, one-core-guard PASS.

## Perf (FOREMAN B 14:54Z ask: profile + interleaved A/B ≥7+7 vs LIVE 2d997dfd)
- Per-call profile, 6 buổi iPad (wrapped globals): markTxt ≈ 2.2–3.3 k calls ≈ 7–14 ms on BOTH builds; kitLineRange / kitFaceOf / kitHint / kitEvN / kitPlaqueBreak 0 calls in a buổi (they run on a face / plaque paint only); liftFrame runs only on lift / drop / a real height change (ResizeObserver per lifted plaque, disconnected on drop).
- `node dev/measure/kit-d-focus-ab7.js <LIVE> <branch>` (7+7 interleaved, same seed per pair, CPU x4): wall median LIVE 8808 ms vs branch 8518 ms; TaskDuration median LIVE 10743 ms vs branch 10669 ms → no regression (QC-3's +36 % buổi was random-life noise; dev/measure/buoi-replay-ab.js needs the built site #krotf, not runnable on a dev/ tree here).

## JOBS 6–8 (FOREMAN B 15:42Z; D KIT REQUESTS K-HINT-WINLOSS, K-TON-REL-2, K-HINT-NGAY) — branch review/kit-hint-winloss on the union review/kit-d-road-union-rv9 ec454906
PRIORITY #1 CHECK: KIT_REQUESTS on review/ev-face-rescan 2e5931c1 + review/ev-face-rescan-rv23 be480ae9 (3 OPEN rows) | main jk2b kitHint ~L398, jopic kitOptFinal hint branch, j63 kaRows tốn cont rule, jdoor doorHint | union ec454906 (my kit-d-focus + B-RV-9 road reader) | claims: none other.
KIT CHECK: reuses kitHint / kitHintSign / kitHintPhrase / kitNamedW / kitMk (jk2b), kitOptFinal rows + kaRows block a «Được ngay» (.kr-duoc.kb-a), K-WIN-PAY «khi thành» wording, ARTS (one list), BAL.mark.cut.
| job | fix (one reader each) |
|---|---|
| 6 K-HINT-WINLOSS (a) | kitHint: a loss inside «thành:» on a rolled card → «khi thành: …» clause → jopic: red «X khi thành» piece in the Thành row |
| 6 (b) | kitHintSign: a piece that moves 0 → sign 0 (gone); jdoor doorHint fallback drops a 0 piece too |
| 6 (c) | KIT_ART_RE from j1 ARTS (Cầm, Kỳ, Thi, Họa, Vũ, Y thuật) → T-table + mark group BAL.mark.cut.big.art 2 |
| 6 (d) | a clause «chàng …» → kitNamedW (his words, marks), never her «Tài +» |
| 6 extra | K-EVID-EXACT reads a named proof «chứng cứ Lý Nhu +1» (face «Chứng cứ +1») |
| 7 K-TON-REL-2 | j63 kaRows: a liking price after a stat in the same «tốn:» stays in Tốn (was Kèm marks) |
| 8 K-HINT-NGAY | kitHint: «được ngay:» on a rolled card → own clause → jopic «Được ngay» row (Tốn · Được ngay · Thành · Bại); sure card unchanged |
Scan `node dev/test/kit-hint-winloss.js <url>` (AOUT + talk + door members + every road option + request samples + real card faces; Fold + iPad; F1–F6 + F2h): LIVE 2d997dfd FAIL 861/861 (every family bites = mutation check) → branch ALL PASS 783–867 (random lives).
Regression gates LIVE → branch: door-row-hint PASS → PASS ×3 (after the jdoor 0-piece fix; before it 2/3 BAD «Danh 0»); kit-hint-road PASS → PASS; kit-hint-road-nghi FAIL 66360 → PASS (union); kit-kem-row PASS → PASS; kit-win-pay PASS → PASS; kit-tier-rows PASS → PASS (one assertion rewritten in place for K-EVID-EXACT: the holder phrase keeps its count — canon overwrite of the D ruling); kit-faces-opts FAIL 34/36 = LIVE (same), kit-opt-kem FAIL = LIVE (same), kit-face-r3 FAIL = LIVE (same) → pre-existing, not touched. kit-std-scan PASS, one-core-guard PASS, one-core-khac PASS.
Shots: img/_review/kit-hint-winloss/hw-{before,after}-{tungtin,offbac,tonrel}-{fold,ipad}.png (looked: «thiện cảm − khi thành» red in Thành; «Được ngay Bạc ++» own row; Tốn «Danh 2 · Thái hậu → ta: thiện cảm 3», no Kèm).

## HANDOVER (B-KIT-D, depth 6, START_CTX ~3 %, now ≈ 40 % — roll line 43 %)
State 01/12 ~17:45Z:
- review/kit-d-focus 35d453c4 / dc228e90 (jobs 1–5): keeper 13 OK jobs 1–4 (bdbffedb); job 5 K-LIFT-TOP keeper 14 OK pending; QC-3 re-run pending (G1 one-core-khac fixed, G4 next-dead flake, perf A/B 7+7 no regression). B-RV-9 folded it into review/kit-d-road-union-rv9 ec454906 (one road reader). Lands via that union.
- review/kit-hint-winloss 112ac6ad (jobs 6–8, on ec454906): keeper 14 OK + B-QC-3 quickcheck asked 17:40Z. Next: on both OKs → send «★ KIT READY FOR FOREMAN D» (FOREMAN_D_STATUS line; FOREMAN D c5 is cross-account, no send_message) + RV READY to B-RV-9 session_01N1tNP5ZmHyApzA9Y3vaRYq with the gate list above and the perf numbers.
- Worktrees: /home/user/wt/kith (review/kit-hint-winloss), /home/user/wt/kitd (review/kit-d-focus), /home/user/wt/kitd0 (LIVE build), /home/user/wt/kitdm (D branch scratch, dev/index-dk.html untracked), /home/user/wt/kitd-ho (handover branch). Servers: srv.py (charset utf-8) on 8731 kitd, 8732 kitd0, 8733 kitdm, 8734 kith (scripts in /home/user/wt/kitd-shots).
- Scans owned: dev/test/kit-evid-exact.js, kit-tier-range-dup.js, kit-plaque-toncut.js (TALL=1 mode), kit-hint-winloss.js; dev/measure/kit-d-focus-ab7.js.
- Pre-existing FAILs equal on LIVE (not mine): kit-faces-opts 34/36, kit-opt-kem (Sủng shown ≠ applied), kit-face-r3.
