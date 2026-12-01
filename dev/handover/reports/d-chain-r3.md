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

---
# D-CHAIN-4 — continue RV-D-5 fix on review/d-chain-r2 (Foreman D; worker session_01964izCJ6QA9bH8ykUPXHrb, successor of D-CHAIN-3)

PRIORITY #1 CHECK: OD 30/11 ~08:05Z (law 2 NO MULTI-STEP CHAINS) + OD L2732/L2733 + law 3 | main LIVE 541d6edc merged (then 2f27bb49 / da09b0f4: see §5) | review/d-chain-r2 85fe305a (D-CHAIN-3) → this | reports d-chain-r2-rvd.md (RV-D-5 FAIL), d-chain-r3.md §4 | claims D-CHAIN-3 → D-CHAIN-4.
KIT CHECK: reuses the kit option card / hint face (kitHideOut reads the option's own `ton`), kit result card «Bắt đầu bày mưu»; no new kit part, no CSS. One KIT REQUEST filed: K-HINT-ROAD (FOR FOREMAN B keeper).
START_CTX ≈ 3 %.

Branch **review/d-chain-r2** (commits after 85fe305a): f5c03c8f merge LIVE 541d6edc · bf8884d0 fix · d2b5b208 scan · 8d1e892d kèm-ngay + rebuild · eea9a056 take-route bạc with no servant. Built offline (assets.py 403).

## 1. What was really wrong (found with real taps, not only §4 of d-chain-r3)
| # | fault (law 3: face ≠ what the tap runs) | where | fix |
|---|---|---|---|
| a | **door / place pop-up tap ran the ACT NOW, not the plot the face showed** (real tap: face «Bày mưu … · Tốn 1 khắc · Đức 2» → «Hạ độc: … phát giác … Đức −14»). The j70 one-tap hook sat on `doAct` only; the door card («Hãm hại» → Hạ độc) and the place pop-up run members by `talk(oi)` (talk khắc + act-now `a.c` + act-now odds roll) | j2 talk / jdoor doorPick | j70.js: `talk` wrapper — an OWN70 act member whose frozen pick is a plot runs `j70Auto` (its khắc c.kh, its price), marks the visit talk used |
| b | same path opened the «Thời cơ» mini-game card for a plot face | jsgame talkOpts wrapper (q.j="place") | skip the place game when `j70Pick(v,k).plot` (same rule as sgCan) |
| c | door card hint face Tốn kept khắc/Sức/Bạc only (KIT_COSTRE) — Đức (and Danh / Sủng / Tâm cơ) the tap takes dropped («Tốn: Bạc 20» / «không») | jk2b kitHideOut keeps an option's own `ton`; door rows had none | jdoor.js `DOOR.tonOf(x)` = the row line's own Tốn → `row.ton` on every J2 door row (rowsJ2) and the basic door path (merged with its khắc) — data fed to the kit, kit untouched |
| d | plot face Tốn had no khắc | j70FaceLine | Tốn leads with `c.kh` (the khắc the tap spends) |
| e | sent-servant pieces on a plot face («Chủ tin với X +++», «X được sai đi bị bắt thì khai ra ngươi», «có khi bị đánh chết») — from jaudit's actLineRaw wrapper (outer to j70) | jaudit.js §3 | skip when `J70F.plot` |
| f | act-now «kèm ngay» (jtoil look reaction «Được ngay: nàng chuộng giản dị: quý ta +») on a plot face; it is applied only in the act-now member run | j25 optLine kx | j70 optLine wrapper redraws a plot face without `kem` |
| g | take-route note «– người ấy không nhận thì không mất bạc» was filed by kitParse under **Bại** as a green «failure gain» | j70FaceLine | reworded «– người ấy chịu nhận mới phải trả» (stays in Kèm) |
| h | take route (r.acc tsv) with NO servant of the target to approach: face Tốn «Bạc 60», tap paid nothing (newPlot70 pays only when a servant takes it) | j70PayK | no servant → no bạc on the face |

## 2. KIT REQUEST K-HINT-ROAD (law 9, not patched) — appended to dev/kit/KIT_REQUESTS.md on the branch
kitHintPhrase (jk2b) at hint lv0 reads the plot ROAD piece by keyword as her stat: «thuốc / bệnh / ốm» → «Thân thể −» (route «thêm vị lạ vào thuốc ngậm trị ho», moment «chờ lúc nàng đang đau ốm»), «bạc» → «Bạc −». Ask: a piece starting «Bày mưu » keeps its words (story()). **The rest lands without it**: Tốn, route, tap and result card are right; only the drawn hint row hides the road name for those routes (the test checks the drawn road only when the row shows «Bày mưu»).

## 3. Tests (Fold 755x1000 + iPad 1180x820)
- **dev/test/d-chain.js `plottap`** (new, real mouse taps on the door «Hãm hại» card, `DC_ONLY=plottap`): drawn «Hạ độc» row → tap → S deltas (khắc via `used`, Bạc, Sức, Đức) == visible Tốn (a refused take route: no Bạc); started plot route == the row line's road (+ the drawn row's, when shown); no sent-servant / «Được ngay» piece. **5ac8c29f: FAIL 4/6** (Tốn «không», no plot started, «Chủ tin với …» on face). **Branch: PASS.**
- Mutations: MA (talk wrapper off) → plottap FAIL 4/6; MB (`row.ton` off) → plottap Tốn FAIL 2/6 (Đức dropped).
- d-chain full: 24/24 ALL PASS ×2 on 8d1e892d (run 3 had one harness watchdog stall at iPad page load, box memory). Final build: eea9a056 d-chain ALL PASS 24/24 ×2, plot-scan SCAN PASS (both paths).
- **d-chain-plot-scan.js** (law 11, 10 j70 own-plot acts × 4 targets × 4): now runs BOTH paths (`SCAN_VIA=auto,talk`), checks khắc too; a talk tap that starts no plot = route ≠ face. **5ac8c29f talk path: SCAN FAIL 67** (poison 16 / rumor 16 ran the act now, re-rolls 35). **Branch: SCAN PASS 0** (both paths).
- one-core guard / bind / khac / text / text-rule: PASS. kit-std REPORT_ONLY Fold+iPad: **16 = LIVE 541d6edc 16**. dialog-fixed: 2 FAIL (#80 ×2) = LIVE same 2. quickcheck.js (offline: quickcheck.sh build step needs the CDN, 403): **PASS · open 2402 ms · old save ok** · perf 1 run new/live render 381/329, tab 626/556, buổi 2904/2235, tasks>200 68/62 (single run, noisy).
- role-parity (branch): 1 FAIL «no NEW gap» = cx3:hire N-ONLY cells (t3–t7, hh) + up P-ONLY cx3:sta… — hire/staff, not touched by this delta (no act added/removed; the talk wrapper only changes which road an OWN70 member runs). The LIVE-side run was killed by a container restart before it finished → **side-by-side still to do** (reviewer).
- 0 deletions vs main except inherited dev/test/kit-wear-row.js.

## 4. NPC side (law 1)
NPC plots already pick once and pay in newPlot70 (same tsv rule: no servant → no bạc); the talk path is hers only. No change needed.

## 5. LIVE merge — BLOCKED (for Foreman D / LD-1)
Merged LIVE 541d6edc (FF ok). LIVE then moved to 2f27bb49 (B lb1-8) and da09b0f4: `git merge 2f27bb49` conflicts in 12 files (assemble.py, jdf, jfocus, jkhand, jkpcard, jkpick ×2, jrcv, KIT.md, KIT_REQUESTS.md, CHANGE.txt, role-parity-exempt.json, index.html) — all from **lc51-b** (LC51-B unit / act-card3, carried by d-chain-r2's base) vs B's lb1-8 kit parts (e.g. jkhand §101.10a placement vs K-FACE-HAND khton lift; jfocus accuse proof row vs `ways` note row; jdf `src/proof` vs `ways`). These are kit-part semantic merges (B keeper / LD-1 restack of lc51-b onto lb1-8), not D-CHAIN code. Merge aborted; branch stays on 541d6edc. My delta (j70 / jaudit / jdoor / jsgame / tests) does not touch those files and re-applies cleanly once lc51-b is restacked.

## HANDOVER
Worktree /home/user/wt/dchain4 (review/d-chain-r2, server :8790), LIVE copy /home/user/wt/dchain4base (541d6edc, :8791). Logs /home/user/wt/dchain4-out (mutA/mutB/base-*.log). Open: §5 merge (needs lc51-b on lb1-8), role-parity side-by-side, K-HINT-ROAD (B).
