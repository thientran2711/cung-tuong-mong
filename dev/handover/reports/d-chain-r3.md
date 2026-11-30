# D-CHAIN-3 — fix RV-D-5 FAIL on review/d-chain-r2 (Foreman D; worker session_01964izGC2teijU4or6EyXL8) — PARTIAL, ROLLED OVER

PRIORITY #1 CHECK: OD 30/11 ~08:05Z (law 2 NO MULTI-STEP CHAINS) + OD L2732/L2733 (one button many real results) + law 3 | main b8f2bd02 LIVE (j70c.js ladder70 :37) | review/d-chain-r2 5ac8c29f (base) | reports d-chain-r2-rvd.md (RV-D-5 FAIL), d-chain-r2.md | claims D-CHAIN-2 → D-CHAIN-3.
KIT CHECK: no new kit part, no CSS. Data fed to the existing kit option card / result card only. One KIT REQUEST below (K-HINT-ROAD).
START_CTX ≈ 3 %; rolled over at ~58 % (ceiling 60 %).

Branch **review/d-chain-r2 85fe305a** (= 5ac8c29f + 1 commit, FF). Files: dev/build/j70.js · dev/build/jcover.js · dev/build/jts.js · index.html (rebuilt offline; assets.py 403) · dev/test/d-chain-plot-scan.js (new).
NOT yet done: LIVE b8f2bd02 merge, d-chain.js real-tap case, gates (see HANDOVER).

## 1. Root causes found (code, with proof)
| # | fault | where | proof |
|---|---|---|---|
| a | face text / odds from ladder roll 1, price + go from ladder roll 2 (mkP j70start re-rolls), matched by tier | j70.js j70Pick0 | probe: face «pha độc vào chung sâm…», plot started «Thêm vị lạ vào thuốc ngậm trị ho» |
| b | every draw re-rolls (ladder70 Math.random), J70PC kept only the last hidden read | j70Pick(v,k) without cache on the face | doorCardAll vs actLineRaw 2 s apart: two different routes |
| c | harm Đức −2 charged, never on the face | jtruth newPlot70 → deedAdd «plot» → jcover deedAdd hook → ducAdd(BAL.charge.cover.duc[covTier]) | Đức setter stack trace |
| d | «tốn: …, không» | fmt joins with « · » (ends the «tốn:» label) / empty fmt | raw line |
| e | Kèm road words lost on the face | door card face = kit HINT (jdoor doorHint → kitHint, cut = 2 «nhưng» pieces; jk2b kitHintPhrase reads a no-number piece containing thuốc / bệnh / ốm / Thái y as «Thân thể −» at hint level 0) | probe: «Kèm: Thân thể −, chờ ngày hội đông người» |
| f | «Bắt đầu bày mưu» card: «chỉ khi người ấy nhận» + «Đã tốn Bạc −40» | (a) + card printed fx, not what was paid | RV-D-5 iPad |
| g | `spend(2)` typed khắc in the route card go (law 4) while the act row's need shows harmK(v,k) | j70.js PEND.j70start card | code |

## 2. What changed (85fe305a)
- **ONE pick per draw** (j70.js): PEND.j70start cards keep their own ladder entry `c.j70x`, odds `c.o1`, khắc `c.kh`; j70Pick0 reads ONLY those cards (no 2nd ladder). The pick is frozen in J70PC per (her, target, act, sig = tuần · Bạc · Sức · Đức · own plots · free slot) and served to every reader (face: door rows, Phi tần card, pop-up, sgCan; tap: j70Auto). The pick ignores an open card in the queue (j70WantsP), so a face drawn under the door card = the pick the tap runs. j70Auto deletes the entry after the tap.
- **Face Tốn** = route price (card fx, or the Bạc a target's servant takes at once) + harm Đức (`covDucOf("plot")`, new ONE reader in jcover.js next to the hook, law 4); pieces joined «, ». A Bạc paid only when the deed lands (payW: win / bribe / block) = red Thành piece → kit Tốn «Bạc N (khi thành)» (KA_PAY_WIN).
- **Face Kèm** = 2 pieces (the 2 the kit hint keeps), no «, »/«; » inside: «Bày mưu <route>: chuẩn bị N tuần chờ <thời cơ> [– người ấy không nhận thì không mất bạc]» · «ra tay ngay chỉ <word> – <người> sinh nghi thì khó thành hơn – sa xuống Mong manh thì đành bỏ mưu».
- On a plot face the act-now add-ons rvGroups appends (ducWarnTxt «Đức a → b» of the act, ptHarmX sent-servant wait) are left out.
- **Tap** spends `c.kh` (= harmK(v,k), the khắc the act row shows); the «Bắt đầu bày mưu» card prints the REAL S deltas (before → after: khắc, Bạc, Sức, Đức); the road text says «Bạc −N trả khi mưu thành» only for payW routes (never «chỉ khi người ấy nhận» next to a paid Bạc).
- **RV-D-5 #2** (jts.js tsOptHelp locked): Được = «bề trên che chở: kẻ muốn hại ngươi phải dè chừng» (PEND.tshelp's words); road names + their reasons in the need. Family scan of every tsOpt locked face in jts.js (lines 218 mend, 243 help, 256 guard, 312 gifts): only 243 had road names in Được → fixed.
- NPC side (law 1): NPC plots already pick once (pickRoute70 wrapper → ONE ladder70 call → route stored on p.r); the harm Đức hook is the same for NPCs. No change needed.

## 3. Family scan (law 11) — dev/test/d-chain-plot-scan.js (10 j70 own-plot acts × 4 targets × 4, Fold viewport)
BEFORE 5ac8c29f — SCAN FAIL 176:
| act | draws | plot faces | face re-rolled | route ≠ face | S Δ ≠ Tốn | card ≠ Δ |
|---|---|---|---|---|---|---|
| poison (Hạ độc) | 16 | 16 | 16 | 14 | 16 | 11 |
| rumor (Tung tin đồn) | 16 | 16 | 11 | 6 | 16 | 16 |
| block (Rút thẻ bài) | 16 | 16 | 0 | 0 | 16 | 7 |
| huydung (Hủy dung) | 16 | 16 | 15 | 5 | 16 | 11 |
| musk · catswap · kpoison · pond · kframe · ksab | 16 each | 0 | 0 | 0 | 0 | 0 |
AFTER 85fe305a — SCAN PASS 0: poison 16 plot faces / rumor 16 / block 16 / huydung 16 / pond 4 → re-rolled 0 · route ≠ face 0 · S Δ ≠ Tốn 0 · card ≠ Δ 0; page errors 0.
(musk / catswap / kpoison / kframe / ksab: no plot face in this world — needs a pregnant target / a child; the code path is the same.)

## 4. Still OPEN (for the successor)
1. **Door card face (hint) Tốn row** (Fold + iPad real door «Hãm hại»): the drawn row showed «Tốn: Bạc 20» / «Tốn: không» while the option line says «tốn: 2 khắc, Bạc -40, Đức -2» — the door face is repainted by jone.js `parts()` (~line 297: rawTon from the «tốn:» words, then kitParse) and the hint card; find why khắc + Đức drop and the Bạc differs (probe: /tmp scratch probe4c/4d.js — open door: S.visit={k:S.place,people:[{kind:'rival',ref:v,name:v.name}],...}; popIdx=0; doorOpen(pp,'P7'); showModal()). Also the option line carries sent-servant pieces from another wrapper («Chủ tin với X +++», «X được sai đi bị bắt thì khai ra ngươi …») that are not the plot's — find that wrapper (not ptHarmX) and skip it on a plot face like ptHarmX.
2. **KIT REQUEST K-HINT-ROAD** (file in dev/kit/KIT_REQUESTS.md — not filed yet): jk2b kitHintPhrase reads a no-number Kèm piece containing thuốc / bệnh / ốm (row `[/thuốc|bệnh|ốm/i,()=>"Thân thể","w"]`) as «Thân thể −» at hint level 0 → the plot road «Bày mưu thêm vị lạ vào thuốc ngậm trị ho …» shows as «Thân thể −». Ask: a plot-road piece («Bày mưu …») keeps its own words (story()), like KIT_RUNNER_DIE / «kẻ hầu khác».
3. **d-chain.js «plot» real-tap case** (brief item 3): Fold 755x1000 + iPad 1180x820 — open door «Hãm hại» for a target whose Hạ độc pick is a plot, read the drawn row, mouse-tap it, assert S deltas (Bạc / Sức / Đức / khắc via `used`) == visible Tốn and the started plot route == the row's road; must FAIL on 5ac8c29f, PASS after. The scan above already proves the data path (FAIL 176 → PASS).
4. Merge LIVE b8f2bd02 (FF), rebuild offline, gates: d-chain ×2, mutations, one-core, kit-std ≤ base 16, dialog-fixed (2 = base), oldsave/quickcheck, role-parity (no new cells), 0 deletions.

## HANDOVER
Worktree /home/user/wt/dchain3 (review/d-chain-r2 85fe305a, server :8777), base /home/user/wt/dchain3base (5ac8c29f, :8778). Build: `python3 dev/build/assemble.py && bash dev/site/build_site.sh` (assets.py 403 = OK). Scan: `node dev/test/d-chain-plot-scan.js http://127.0.0.1:8777/index.html 4`.

SSK review/d-chain-r2 85fe305a (PARTIAL — items §4 open)
~70% xong / ~60% chơi được
