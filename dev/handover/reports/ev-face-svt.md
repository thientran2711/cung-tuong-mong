# EV-FACE-SVT — FOR FOREMAN D — review/ev-face-svt 86dd4501 (base LIVE 4af48caa, merged clean)

PRIORITY #1 CHECK: OD L2383 + L2395 (no-prewarn scope = the re-ask prompt only; option-card Được / Mất rows STAY), L2677 (choice stats as marks; Tốn exact) | main 4af48caa: jsvt svtEtq (oán + thiện cảm only — **no Đức anywhere in jsvt**), jcover deed hook (`ducAdd(cover.duc[tier])` on every deedAdd not in ownDuc) | review/*: **review/ev-face-rescan-c 4e9c963c** already prints the deed Đức on every «Hại người» ACT printer (actCSee / covDucSee, gate rcv-sab-face D) → reused, not redone (my first commit's j17 actLine piece dropped in 3c8f0e2a, else it would print twice); -b-rv31 8454390e / -b-rv31e 5579c62e (Dọa tố doaOdds / doaFailX, pvOan rounding); -e bccd3ecd (j70 twin Sức); review/d-data-cd: no remote branch | claims: FOREMAN_D_STATUS 18:56Z «In flight … EV-FACE-SVT».
KIT CHECK: reuses kitParse / kaRows rows (Tốn / Thành / Kèm / Bại), markTxt marks (kèm) and Tốn exact, pvOan / pvQuy (jaudit) previews, balSg; no kit part added or changed. dev/kit/KIT_CHECKLIST.md. kit-std-scan REPORT_ONLY Fold 755x1000 + iPad 1180x820: **branch PASS (all X01–X23 = 0) = LIVE PASS**.

## Root cause (the brief's premise corrected)
- The «Đức −2 vì mua chuộc / dọa người hầu của …» the fixer saw is **not jsvt svtEtq** and **not conditional on the master standing near**. It is the jcover deed hook: every `deedAdd(p,k)` (bribeServ / plantServ / threatServ wrappers in jtruth, newPlot70, illBuy, j22 flirt, jpet mangift, jtsb «Thu làm tai mắt», jmline beat, runAct DEEDW acts) takes `BAL.charge.cover.duc[tier]` (mc / uh / il / nhe = −2, tt nang = −8) on EVERY try (deedAdd runs before the roll).
- jsvt svtEtq («bất kính») applies only to the OPEN acts (svTalk «Hỏi chuyện», svtPeer on her cung-nữ road, svtAsk card) and moves the master's oán + thiện cảm (BAL.svt.greet), never Đức. Covert acts owe no greeting → never bất kính (code + comment agree).
- Dọa tố đối thực on the DEFAULT road (servant's own choice, jagacts3 threatServ wrapper → cnvBlackOpts) writes **no deed → no Đức**; only the tmRefuse road (p3Cnv off) writes «sthreat» (−2). The face follows that (covThreatT = the jagacts3 wrapper's own test).

## What changed (one source each; law 4)
- **jcover covDeedN(k)** = the hook's number (the hook now calls it); covDeedSee / covDeedX / covDeedT = the face piece, **clamped at her Đức** (Đức 1 → «Đức −1», Đức 0 → no piece = real 0); `own` adds a road's own Đức taken on the same try (j83 ducIllBuy). Names chosen not to clash with -c's covDucSee (whose value = DEEDW[k] ? covDeedN(k) : 0).
- **deedUndo gives back the Đức its hook took** (d.dc): an act that did not run (runAct "" / threatServ soft fail / illBuy no bạc) took Đức on LIVE.
- **illBuy, sent maid refuses** (stf2Ord refuse / excuse, «việc không thành», bạc returned): LIVE kept the «illbuy» deed + Đức −2 for a purchase that never happened (law 6a); now ILL_NO → the jtruth wrapper undoes it.
- **jsvt svtEtqN** = the ONE bất kính size; svtEtq applies it, **svtEtqX** prints «kèm: <chủ> đứng ngay đó, chưa chào là bất kính: <chủ> quý ta −n, <chủ> oán ta +n» only when it WILL apply (same place, not greeted this buổi, not same house / guest).
- **Dọa tố «Kèm X oán ta»** now carries its size: pvOan(s, BAL.relMS.threat) = the oanAdd of threatServ AND of cnvBlackOpts «obey» (both roads) — kit marks on the drawn row (RV-D-31 N2).

## Before / after (law 11 — the family found by script: every caller of deedAdd / deedOnce / bribeServ / threatServ / plantServ / illBuy / newPlot70 / svtEtq with a player face)
| road (face printers) | deed (tier) | LIVE face | branch face | real Đức of the tap |
|---|---|---|---|---|
| Mua chuộc (j15 card, j10 list, jsgame serv card) | sbribe mc | none | tốn: Đức −2 | −2 every try (refused too) |
| Dọa tố đối thực, default road (j15, j10) | — (no deed) | none | none | 0 |
| Dọa tố đối thực, tmRefuse road | sthreat mc | none | tốn: Đức −2 | −2 |
| Cài người hầu (j10 PEND.plantsv) | sbribe mc | none | tốn: Đức −2 | −2 |
| Bày mưu: <route> (j70) | plot uh | none (the act's own strike Đức: -c) | kèm: Đức −2 | −2 at the tap |
| Lén mua đồ cấm (j83 ×2 faces) | illbuy il + ducIllBuy −3 | kèm: Đức −3 | kèm: Đức −5 | −5 |
| Lén mua, cung nữ từ chối | — | — | — | LIVE −2 (bug) → 0 |
| Liếc mắt đưa tình (j22) | flirt tt nang | none | kèm: Đức −8 | −8 |
| Nhận quà lén (jpet) | mangift tt nang | none | tốn: Đức −8 | −8 |
| Thu làm tai mắt (jtsb) | sbribe mc | none | tốn: Bạc …, Đức −2 | −2 |
| Bắt quỳ, vả miệng (jmline) | mlbeat uh | none | tốn: 2 khắc, Đức −2 | −2 |
| Hỏi chuyện, master near & not greeted (j15, j10) | svtEtq | none | kèm: … quý ta −6, oán ta +7 (marks) | thiện cảm −6, oán +5…+9 |
| Hỏi chuyện, greeted / master elsewhere | — | none | none | 0 |
| j42 cung-nữ «Trò chuyện» / «Biếu quà (nhỏ)» / «Nhờ dò tin» | svtEtq (svtPeer) | none | same kèm piece when it applies | same |
| Dọa tố «Kèm X oán ta» | — | no size | oán ta +12 (marks) | pvOan range |
| «Hại người» ACT acts (15 keys) | DEEDW | none | **-c actCSee** (not here) | — |

## Gates
- **NEW dev/test/deed-duc-face.js** (R2–R13, every road: face Đức in tốn / kèm = the whole S.duc change of the real function; R10 bất kính piece ⇔ real oán / thiện cảm change, numbers equal (oán: in range or same drawn band — pvOan's exact rounding is -b-rv31's fix); R11 clamp; R12 refusal). **Branch 86dd4501: Fold 3/3 + iPad 3/3 PASS** (3c8f0e2a: 8 Fold + 5 iPad runs, 2 early flakes fixed in the gate: R10 «far» now pins the master elsewhere; oán compared in the drawn band). **LIVE 66db13f1 FAIL 25, LIVE 4af48caa FAIL 15** (Fold + iPad).
- Own mutations: M1 no clamp → FAIL 2 (R11) · M2 Dọa tố default road shows Đức → FAIL 1 · M3 no deedUndo give-back → FAIL 1 (R12) · M4 bất kính piece always → FAIL 2 (R10).
- one-core-guard PASS (fails 0, inline 2607 ≤ 3592) · oldsave-r1 (LIVE 4af48caa save → branch, 3 sizes) **16 / 16** · kit-std-scan PASS = LIVE · 0 page errors · **0 deletions** (origin/main..86dd4501: 15 files +180 / −22).
- Offline builds only (CTM_IMG_BASE=""); index.html / sw.js / assets.json NOT committed.

## Overlaps (merge-tree, all token-level on the same one-line face strings)
- **-b-rv31 8454390e / -b-rv31e 5579c62e**: CONFLICT j10, j15, j70, jsgame. **-e bccd3ecd**: CONFLICT j70. **-c 4e9c963c**: CONFLICT j70, j83, jcover (+ KIT_REQUESTS.md = -c vs LIVE, not mine).
- Restack recipe (tested): `git merge <other>`, `git checkout --theirs <conflicted dev/build files>`, `python3 dev/tools/ev-face-svt-restack.py 86dd4501 <files>`, rebuild. Tried on 86dd4501 × 5579c62e → deed-duc-face Fold + iPad PASS, **tell-face PASS**; × 8454390e → deed-duc-face 6/6 PASS, tell-face PASS; × 4e9c963c → deed-duc-face PASS.
- **-c's gate rcv-sab-face D, row «plant»** then reports «win-only Đức»: it calls `runAct(S,v,"plant")` with NO item index → plantItem returns "" (the act does not run); on a win roll runAct still appends the sent-servant side line, so the deed is kept (−4), on a lose roll "" → my deedUndo gives the Đức back (0). On -c alone the hook's −4 is kept both ways (the LIVE bug). Real taps always pass the item (ix) → −4 every try = -c's actCSee face. Fix for the lander: that gate row passes an item index (`runAct(S,v,"plant",<ix of a non-hidden inv item>)`); (pre-existing, not changed: runAct's sent-servant confession runs even when A2.f returned "").

## Real taps
- rv26 preload-skip recipe (file:// page, hasTouch, SW blocked, http aborted, overlays removed), Fold + iPad: the drawn j10 Cung nhân rows (VP.fix) read «Mua chuộc · thành: Bạc −30 · Mong manh · tốn: Đức −2» and «Hỏi chuyện» with no bất kính piece (master elsewhere). The DOM click on «Mua chuộc» opens the jsgame serv card; a finger tap through to the result is blocked offline by the new-life «Luân hồi» picker on a fresh page (and the «Hại người» pane does not hang offline, LIVE same, RV-D-31 N3) — **said plainly: no finger tap to the result card**. The tap equality is proven by the gate, which runs the same handler functions (bribeServ / threatServ / plantServ / newPlot70 / illBuy / manCards go / tsbPetGift go / mlHitDo / svTalk). Scratch only, deleted.

## Laws touched
law 1: the same hook / svtEtq for her and every NPC (unchanged) ✓ · law 3: every deed-writing face = the tap's Đức; bất kính piece when it applies ✓ · law 4: covDeedN / svtEtqN one source, BAL.charge.cover / BAL.svt.greet ✓ · law 6: no Đức for an act that did not happen; no deed for a refused purchase ✓ · law 7: no %, kit marks ✓ · law 9: kit rows only ✓ · law 11: family scan + table ✓ · OD L2395: Được / Mất rows, no re-ask ✓.

## Seen, not changed (for the foreman)
- S1 tyrob / tyrobl take the hook −2 every try AND their own −4 on success (not in cover.ownDuc) — -c puts them in ownDuc with ducSure (Đức once).
- S2 hidepreg (kq vua −4) and cylie / cyfake / cyforge deeds are written LATER (at discovery / month), not at a tap: no face to carry them; jcoopworld briberRes writes «sbribe» for her when the friend's servant answers (co-op).
- S3 runAct's sent-servant confession side roll runs even when the act returned "" (see -c gate note).
- S4 Dọa tố on the default road writes no «sthreat» deed (no evidence cap for it) — the master's tell / jcharge «mc» road may want it (law 6a); not changed.

## RV-D-35 (reviewer for FOREMAN D) — review/ev-face-svt 86dd4501 — **FAIL 2** (+1 FOR MAIN, notes)
PRIORITY #1 CHECK: OD L2383 / L2384 / L2394 (no-prewarn = the re-ask prompt only; Được / Mất / Kèm rows stay; L2384 text «consequences show after (e.g. bất kính)»), L2677 (Tốn exact, Được / Mất marks) | main 4af48caa: jcover deed hook (ducAdd cover.duc[tier], every deedAdd not in ownDuc), jtruth deedUndo (no Đức back), j83 illBuy (maid refusal returns before ducIllBuy, bạc refunded) | review/*: -c 4e9c963c actCSee / covDucSee + covWitOpts (witness faces), -b-rv31e 5579c62e, -e bccd3ecd, -c-rv32 aa1f478b (FOREMAN_D_STATUS) | claims: FOREMAN_D_STATUS «EV-FACE-SVT in flight».
KIT CHECK: reuses kitParse / kaRows rows, markTxt (kèm = marks, tốn = exact), pvOan / pvQuy, balSg; no kit part added (dev/kit/KIT_CHECKLIST.md). kit-std-scan REPORT_ONLY Fold + iPad: branch PASS = LIVE PASS.

### Gates (rebuilt offline, CTM_IMG_BASE="")
- deed-duc-face: branch Fold PASS, iPad PASS · LIVE 4af48caa Fold **FAIL 15** (gate copied onto LIVE).
- My mutations (built page): M-a jpet «Nhận» face without covDeedT → FAIL 1 (R8) · M-b covDeedSee drops `own` → FAIL 1 (R6) · M-c ILL_NO=1 removed → FAIL 1 (R12). All caught.
- one-core-guard PASS (fails 0, inline 2607 ≤ 3592; LIVE same) · oldsave-r1 (LIVE build → branch, 3 sizes) **16 / 16** · kit-std-scan PASS ≤ LIVE · 0 page errors · 0 deletions (15 files +180 / −22).

### The two mechanics changes (law 16 check) — both OK, real LIVE bugs
- (a) deedUndo gives back the hook's Đức: the cover rule is «Đức on every deed written»; when the wrapper removes the deed because the act did not run, LIVE kept the Đức with **no deed in the ledger**. Probe on LIVE 4af48caa (fresh life): bribeServ / threatServ / plantServ returning "" → Đức −2, deeds +0; runAct(S,v,"plant") with no item, lose roll → Đức −4, deeds +0; NPC illBuy thaiy / cho / ally with 0 bạc → NPC Đức −2, deeds +0. Branch: all 0. Not a balance change: the Đức follows the deed it belongs to. OK.
- (b) illBuy refused by the maid: LIVE refunds the bạc, says «việc không thành» and returns BEFORE the road's own ducIllBuy — yet the wrapper kept the deed «lén mua <món>» (a purchase that never happened = false evidence, law 6a) and the hook −2. Branch removes both. OK.

### FAIL items
1. **Law 11 / 3 / 6 — «Xin đồ cấm của đồng minh» (j83 illAsk «ally», j83.js:273) is a missed family member.** illBuy(S,"ally",k,v) goes through the same jtruth illbuy wrapper: deed «lén mua …» + hook **Đức −2 on every try** (probe, LIVE 8/8 and branch 8/8 taps), and the face prints no Đức. It also keeps the deed + Đức when the ally answers «khéo từ chối, không đưa đồ cấm cho ngươi» (nothing obtained) — the same case as the maid refusal you fixed with ILL_NO. Fix: put the deed Đức on that face (covDeedX / tốn), and decide the refusal the same way as (b) (or, if asking is the wrong, the deed text must not say «lén mua»); add a gate row (ally gives / refuses).
2. **OD L2677 «tốn gì vẫn ghi rõ» — the SURE deed Đức sits in «kèm» on 4 faces, so the kit draws it as marks.** j22 «Liếc mắt đưa tình» (kèm: Đức −8 → drawn «Đức −−−»), j70 «Bày mưu» (kèm: Đức −2), j83 illAsk ×2 (kèm: Đức −5 → drawn «Đức −−»; kitParse probe). The tap takes it every time (your own jcover comment: «so it stands in the tốn row»; -c actCSee puts the same deed Đức in Tốn; your other 6 roads use tốn → drawn exact «Đức 2»). Move these to tốn (exact; illbuy = own + hook sum), and make the gate assert the DRAWN row (kitParse: Tốn), not only the raw string.

### FOR MAIN (question, not a FAIL)
- The new «kèm: <chủ> đứng ngay đó, chưa chào là bất kính: … quý ta −, … oán ta +» on «Hỏi chuyện» / j42 is a pre-tap bất kính line. Owner ~08:40Z (L2394) allows «được mất rồi kèm dòng gợi ý»; but the canon row L2384 still says «Consequences of a choice show after it (e.g. bất kính)» and L2386 «No pre-warning: effects show only after». MAIN to confirm the Kèm piece is wanted (law 3) — if not, drop svtEtqX from the faces (svtEtqN one-source stays).

### Notes for the foreman / lander
- N1 restack: `git merge origin/review/ev-face-rescan-b-rv31e` → conflicts j10 / j15 / j70 / jsgame → `git checkout --theirs` + `python3 dev/tools/ev-face-svt-restack.py 86dd4501 <files>` → RESTACK OK; pushed **review/ev-face-svt-rv35 e778897d** (= 86dd4501 + 5579c62e; diff vs 5579c62e = exactly the 15 files +180 / −22). Rebuilt: deed-duc-face Fold PASS + iPad PASS, tell-face PASS, one-core PASS. (Carries FAIL 1–2: the fix must be restacked again.)
- N2 -c rcv-sab-face D «plant» row: confirmed — the gate calls `runAct(S,v,k)` with no item (lines 35 / 65); LIVE probe above: no-item plant on a lose roll = Đức −4 with 0 deeds (the LIVE bug this branch fixes). After both land the row must pass an item index.
- N3 law 4 after -c lands: -c covDucSee(k) and this covDeedN(k) compute the same number → make covDucSee = DEEDW[k] ? covDeedN(k) : 0. -c covWitOpts (witness Nhẹ / Vừa / Nặng) reads covB().duc directly, unclamped (Đức 0 → face «Đức −2», real 0) → covDeedX there.
- Real taps: on a fresh offline life the Cung nhân pager lists no other-palace servant (PG.staff 0–40: no «Mua chuộc» button), so **no finger tap to the result card** (said plainly); faces checked via the real handler functions in deed-duc-face + kitParse drawn rows (Fold 755x1000, iPad 1180x820). Shots: scratch only, deleted.

## EV-FACE-SVT-FIX (worker for FOREMAN D) — review/ev-face-svt-r2 7bfa2b28 — SẴN SÀNG KIỂM
PRIORITY #1 CHECK: OD L2677 (Tốn exact, Được / Mất marks), L2383 / L2395 (option rows stay), L2384 / L2394 (bất kính Kèm = FOR MAIN, untouched) | main e3831aa9 (LIVE; 4af48caa + LB-1): no covDeedN / actCSee; jtruth illbuy wrapper writes the deed at the ask for every road incl. «ally» | review/*: review/ev-face-svt-rv35 e778897d (the unit, RV-D-35 FAIL 2), review/ld1-bundle-12 1ed6136f (= -b-rv31e + -c-rv32 + d-data-cd-rv33; the base), review/ld1-bundle-12b 9a6f188c (12 restacked on LIVE e3831aa9 — **this branch merges onto it clean**, git merge-tree exit 0) | claims: FOREMAN_D_STATUS RV-D-35 FAIL 2 → this fixer; no other claim on ev-face-svt.
KIT CHECK: reuses kitParse / kaRows rows, the kit option field `ton` (KIT §13.16, display-only Tốn, read by dilLine), markTxt marks, covDeedSee / covDeedX (the unit's own one-source pieces); no kit part added or changed. dev/kit/KIT_CHECKLIST.md. kit-std-scan REPORT_ONLY Fold 755x1000 + iPad 1180x820: **branch PASS = LIVE PASS** (0 findings each).

### Base
`git worktree … origin/review/ld1-bundle-12` (bundle-12b did not exist yet; it is 12 + LIVE e3831aa9 only and merges clean) → `git merge origin/review/ev-face-svt-rv35` → conflicts j70 / j83 / jcover → **`git checkout --ours`** (bundle-12 already holds -b + -c; `--theirs` as RV-D-35 did on -b-only would drop -c's actCSee / covDucSee / j70 dS) → `python3 dev/tools/ev-face-svt-restack.py e778897d dev/build/j70.js dev/build/j83.js dev/build/jcover.js` → diff vs bundle-12 = the unit's 15 files +180 / −22 (cc235393). Note for landers: the restack tool is for 86dd4501 / e778897d only; this branch needs none.

### Fixes
1. **F1 «Xin đồ cấm của đồng minh» (law 11 / 3 / 6a).** The ally road no longer writes its deed at the ask: jtruth's illbuy wrapper passes «ally» straight through, and **jrcv rcvIllGive** (the one place the item changes hands: «Đưa» and «Nhường lại») writes the asker's «lén mua <món>» deed → the jcover hook takes its Đức. «khéo từ chối» / «đem chuyện đi kể» = nothing obtained = no deed, no Đức (same rule as the maid refusal). Same for every asker (law 1): an NPC asking her gets the deed only when she hands it over (LIVE: at the ask, before she answered). Face (j83 illAsk ally): the deed Đức is an OUTCOME of «đưa» → «…, nàng nắm 1 chứng cứ của ngươi, Đức −−» (kit marks, covDeedX clamped).
2. **F2 sure deed Đức in Tốn, exact (OD L2677).** j83 illAsk maid / thaiy / chợ đen dialog options: `ton:{duc: covDeedSee("illbuy", ducIllBuy)}` (kit §13.16, display only) → drawn «TỐN Bạc 190 · Đức 5»; j83 illWayLine (door rows): «tốn: 1 khắc, Bạc −90 đến −190, Đức −5». **j70 «Bày mưu»**: Tốn = the «plot» deed (newPlot70 at the tap) + -c's strike Đức dS, one sum clamped, in `c.ton`. **Found while doing it — a -c mechanics bug on bundle-12:** -c had put dS into the card's `c` = the option `fx`, which chooseM APPLIES at the pick: poison plan pick = Đức −12 (−10 dS + −2 plot) and the strike takes its −10 again later (rumor −4 + −2 later, kpoison −22 …). Now the pick takes only the plot deed's −2 (= LIVE / unit behaviour); dS stays face-only. **j22 «Liếc mắt đưa tình»: NOT a sure cost** — checked by a real roll (runOpt): win Đức −8 + 1 deed, lose Đức 0 + 0 deeds (the deed and the witness are written in `go` = success only). So per L2677 it stays marks, but it moves from the either-way Kèm (after Bại) to the **Kèm under Thành**: «Thành tình ý ++ · Kèm Đức −−−, có thể bị người thấy… · Bại Tốn công, không được gì» (RV-D-35 F2's «takes it every time» is corrected here for flirt).
3. **N3 / -c follow-ups.** covDucSee(k) = `DEEDW[k] ? covDeedN(k) : 0` (law 4, one source). covWitOpts (row x) **and** covHint (door card) read covDeedX / covDeedT("wthreat" / "wbribe" / "wkill") = the hook's number, clamped at her Đức (0 → no piece) — the card hint had the same unclamped number (law 11). **N2** rcv-sab-face D: the plant act runs with a real chest item index (runAct 4th arg, chest restored) in rows D, roadpick and B; plant now reads face −4 = real −4.
Kept: (a) deedUndo gives the hook's Đức back, (b) maid refusal writes no deed. Not touched: the bất kính Kèm piece on Hỏi chuyện / j42 (FOR MAIN, canon L2384 vs L2394).

### Before / after — the whole illbuy / illAsk family (law 11; scan: `python3 dev/tools/illbuy-family-scan.py` = 20 sites)
| site | face (before the tap) LIVE / bundle-12 | face branch (drawn) | real Đức of the tap LIVE → branch |
|---|---|---|---|
| j83 illAsk ally (her) | no Đức | Được «đưa: …, Đức −−» (marks) | −2 on EVERY try incl. refusal / mách → −2 only on Đưa / Nhường lại, 0 on refusal / mách |
| jrcv illAlly, NPC asks her (PEND.rcvAsk) | — | — | NPC deed + −2 at the ask → only when she hands it over |
| jagacts4 p4IllCard ally (NPC ↔ NPC) | — (NPC) | — | same as above (law 1) |
| j83 illAsk maid / thaiy / chợ đen (dialog) | kèm «Đức −3» (12) / «Đức −5» (unit) drawn «Đức −−» | **Tốn «Đức 5»** exact | −5 (refused maid: 0, unit fix kept) |
| j83 illWayLine (Mua đồ door rows) | kèm «Đức −5» | **tốn «…, Đức −5»** | −5 |
| jptime «buy» / «npcBuy» (walk lands) | no face (result of the order) | — | ILL_NO refusal = 0 (unit) |
| j70 «Bày mưu: …» | Tốn = dS only (12), plot −2 in kèm as marks | **Tốn = plot + dS** (rumor «Đức 4», poison «Đức 12») | pick −12 + strike −10 again (12, poison) → pick −2, strike −10 |
| j22 flirt | kèm after Bại «Đức −−−» | Kèm under Thành «Đức −−−» | −8 on success, 0 on fail (unchanged) |
| jcover witness nhẹ / nặng at Đức 1 / 0 | «Đức −2 / −8» | «Đức −1» / none | −1 / 0 (hook clamp) |

### Gates (built offline, CTM_IMG_BASE="")
- **deed-duc-face** (extended: drawn Tốn rows of every sure road = real Δ and no Đức marks outside Tốn; R5 real pick chooseM = plot deed only + drawn Tốn = pick + strike (win = lose); R6b illAsk dialog; R7b flirt runOpt win / lose + Kèm-under-Thành; R14 ally 4 answers; R14c NPC asks her via the real illBuy road; R15 witness rows + card at Đức 60 / 1 / 0 vs real covWitDo): **branch Fold PASS + iPad PASS** · LIVE e3831aa9 **FAIL 32** (Fold + iPad) · bundle-12 1ed6136f **FAIL 33** (Fold + iPad).
- **rcv-sab-face** (plant item + j70 PICK rows): **branch Fold PASS + iPad PASS** · bundle-12 **FAIL 17** (the j70 PICK double Đức) · LIVE FAIL 129.
- **tell-face** Fold + iPad PASS · **scheme-bac-face** Fold + iPad PASS · **one-core-guard** PASS (fails 0, inline 2605 ≤ 3592) · **oldsave-r1** (LIVE e3831aa9 build → branch, 3 sizes) **16 / 16** · **kit-std-scan** PASS = LIVE · page errors 0 · **0 deletions** (bundle-12..7bfa2b28: 18 files +262 / −35, no file removed).
- Own mutations (rebuilt each): M1 ally deed back at the ask → deed-duc FAIL 5 · M2 no deed on hand-over → FAIL 3 · M3 dS back in fx → deed-duc FAIL 2 + rcv-sab FAIL 46 · M4 illAsk `ton` dropped → FAIL 1 · M5 witness unclamped → FAIL 2 · M6 flirt Kèm either-way → FAIL 1 · M7 covDucSee own number → deed-duc FAIL 2 + rcv-sab FAIL 89. All caught.

### Real taps — said plainly
Offline file page, Fold 755x1000 + iPad 1180x820: the REAL «Hối lộ người ở Thái y viện» modal (illAsk) option button reads «Vững · TỐN Bạc 190 · Đức 5 · THÀNH có Hạc đỉnh hồng · có ngay · BẠI …»; its DOM click (real handler) took Đức −5 and wrote 1 «illbuy» deed. After that result card the offline page leaves the modal hidden (no visible .opt), so **the ally / Bày mưu / flirt / witness faces were checked through the real handlers only** (illAsk + chooseM, PEND.j70start + chooseM, manCards + runOpt, rcvAsk / PEND.rcvAsk, covWitOpts / covHint + covWitDo) plus kitParse / dilLine / optLine drawn rows — no finger tap to their result cards.

### Seen, not changed (for the foreman / MAIN)
- S5 actCSee (every «Hại người» ACT Tốn) prints the hook Đức unclamped (Đức 0 → face «Đức 2», real 0) — same class as N3's witness clamp; -c's printer, many faces → its own unit if wanted (covDucSee could return covDeedSee-style clamp; gate rcv-sab-face D runs at Đức 60 so it would not see it).
- S6 covWitOpts keeps its deed Đức of nhẹ / nặng (taken win or lose) in «kèm» (TMK-WARN-4 design, reviewed RV-186), not Tốn — by L2677 it is a sure cost; not moved (brief: clamp only) → FOR FOREMAN.
- S7 flirt's witness line was drawn under the either-way Kèm on LIVE although it is written on success only; now under Thành with the Đức (law 3).
- S8 the -c j70 dS double charge (fixed here) is live on bundle-12 / 12b only, not on LIVE e3831aa9.

## RV-D-35 delta (review/ev-face-svt-r2 7bfa2b28, EV-FACE-SVT-FIX) — **FAIL 1** (+ follow-ups)
PRIORITY #1 CHECK: OD L2677 (Tốn exact, Được / Mất marks), L2394 (Kèm rows stay) | main e3831aa9 | review/*: ld1-bundle-12b 9a6f188c (bundle-12 1ed6136f on LIVE e3831aa9), -c-rv32 aa1f478b, my e778897d | claims: FOREMAN_D_STATUS EV-FACE-SVT-FIX SSK.
KIT CHECK: reuses kitParse rows, markTxt (kèm marks / tốn exact), kit §13.16 `ton` (display-only Tốn), covDeedX / covDeedT; no kit part added. kit-std-scan REPORT_ONLY Fold + iPad: lander 0 = LIVE 0 (PASS).

### Base
r2 sits on bundle-12 1ed6136f (LIVE 4af48caa), not on 12b / LIVE e3831aa9. I merged origin/review/ld1-bundle-12b into it (clean) → **review/ev-face-svt-r2-rv35 6ce4de78** (7483117b merge + my gate de-flake), FF of LIVE e3831aa9 and of 12b 9a6f188c. All runs below are on that tree (offline build; built files not committed).

### Checklist
- (0) **j70 «Bày mưu» double take (the -c-rv32 bug inside 12b): fixed.** deed-duc-face R5 on **12b 9a6f188c: FAIL** («the real PICK (chooseM) takes … −4 = covDeedN plot −2», drawn Tốn −2 ≠ pick −4 + strike −2); lander PASS (pick = plot −2 only, strike pays the rest; the drawn Tốn = the sum, through kit `ton`, display only). My mutation M1 (dS put back in the route card's c) → FAIL 2 (R5 ×2). Real tap: run through the real pick handler chooseM on Fold 755x1000 and iPad 1180x820 (gate); **no finger tap on the j70 card this round** (said plainly; it goes into the next delta with the F1 fix).
- (1) F1 «Xin đồng minh», deed + Đức only when the item is handed over: «Đưa» / «Nhường lại» → deed + Đức −2; «khéo từ chối» → nothing (same rule as the maid refusal, OK by law 6a). **But see FAIL 1** for «đem chuyện đi kể».
- (2) Tốn exact on the drawn row: j83 illAsk (R6 / R6b drawn Tốn «Đức 5») and j70 (R5) PASS. **Flirt: I withdraw that half of my old FAIL 2** — manFlirt has only `go` (success) and no fail branch, so the deed + Đức come only on a win → an outcome → Kèm marks under Thành is right (R7b).
- (3) covDucSee = DEEDW[k] ? covDeedN(k) : 0 ✓ · witness door covWitOpts + covHint clamped (R15 at Đức 60 / 1 / 0 = real) ✓ · rcv-sab-face plant row with an item index ✓ (RESULT PASS).
- (4) Gates on the lander: deed-duc-face **Fold 2/2 + iPad 2/2 PASS** after my de-flake (iPad run 1 before it: FAIL 2 = gate flakes: R14 counted the separate «il» possession deed the handed item writes → «deeds 2» with Đức right; R15 `/Đức/` matched a «Đức phi» name in the hint. Both fixed in 6ce4de78) · **LIVE e3831aa9 FAIL 32 · 12b FAIL 33** · mutations M1 (R5) FAIL 2, M2 (rcvIllGive writes no deed) FAIL 3 · rcv-sab-face PASS · tell-face PASS · scheme-bac-face PASS · tat-duc-face PASS · one-core PASS (fails 0, inline 2605 ≤ 3592) · oldsave-r1 (LIVE e3831aa9 build → lander) **16 / 16** · kit-std 0 = LIVE · 0 file deletions.

### FAIL 1 — law 3 / 6a: «đem chuyện đi kể» now promises evidence that never lands
The ally's «tell» answer (jrcv RCVK.illAlly rcvSabO) gives the third person evidence on the asker: `evA(q,p,BAL.ag.ev.one)` and the line says «… đi kể với Hoàng hậu (nắm 1 chứng cứ)». The evidence is capped by the asker's deeds; with no deed written on that answer, evA returns **0**. Probe (forced answer 3, 6 asks): **lander: deeds +0, evA asked 1 → got 0** (4/4 with a receiver) · **LIVE e3831aa9: deeds +1, got 1**. So the result line names a chứng cứ that does not exist (law 3 «after: names exactly what changed»; law 6a «proof must truly exist»), and the real two-way evidence of the LIVE game is gone (a regression). The ask itself IS a real wrong once someone tells it. Fix (worker / foreman choose): on the «đem chuyện đi kể» answer write a deed for the ASK (text «xin đồ cấm của <người>», not «lén mua»), so the evidence lands; its hook Đức (if any) shows as an outcome mark on that answer; gate row R14 «kể» = evidence landed > 0 and the deed text. Same function serves the NPC road (R14c, her as receiver): check it there too.

### Worker notes S5 / S6 (asked: regression or follow-up)
- S5 actCSee unclamped at Đức 0 (from -c): LIVE printed no deed Đức on ACT faces at all, so not a regression → follow-up (one-line clamp via covDeedSee; recommended in the same fixer since the clamp exists).
- S6 witness nhẹ / nặng sure Đức in «kèm»: LIVE had the same «kèm: Đức −2» → not a regression → follow-up (by OD L2677 a sure cost belongs in Tốn exact; nhẹ and nặng write the deed on every try).

### For the lander
Next delta should start from **review/ev-face-svt-r2-rv35 6ce4de78** (already on 12b / LIVE e3831aa9). Scratch only; no shots in git.

## EV-FACE-SVT-FIX-2 (worker for FOREMAN D) — review/ev-face-svt-r3 4a5d7b6f — SẴN SÀNG KIỂM
PRIORITY #1 CHECK: OD L2677 (Tốn exact; Được / Mất marks), L2384 / L2394 (bất kính Kèm untouched, FOR MAIN) | main e3831aa9: jrcv illAlly «kể» writes the deed at the ask (jtruth wrapper, every answer) | review/*: review/ev-face-svt-r2-rv35 6ce4de78 (base = FF of LIVE e3831aa9 + ld1-bundle-12b; j70 double-Đức fix kept) | claims: FOREMAN_D_STATUS EV-FACE-SVT-FIX → this fixer.
KIT CHECK: reuses kitParse rows, rcvSabAdd «kèm ngay» piece (one optional extra argument), markTxt marks, covDeedX (clamped); no kit part added or changed (dev/kit/KIT_CHECKLIST.md). kit-std-scan REPORT_ONLY Fold 755x1000 + iPad 1180x820: branch X01–X23 total 0 = LIVE e3831aa9 total 0 (PASS).

### Base
`git worktree add … -b review/ev-face-svt-r3 origin/review/ev-face-svt-r2-rv35` (6ce4de78). One commit on top: 4 files, +30 / −14, 0 deletions.

### Fixes
1. **FAIL 1 (law 3 / 6a) — «đem chuyện đi kể» on «Xin đồ cấm» (jrcv RCVK.illAlly rcvSabO).** That answer now writes the asker's deed **«xin đồ cấm của <holder>»** (the illbuy kind: same weight and cover tier, so the jcover hook takes its Đức) **before** evA, so the deed cap lets the told chứng cứ land. New helpers in jrcv: `rcvIllAskDeed(p,t)` (the deed) and `rcvIllAskX(p,t)` (the face piece). The same function serves her as asker, an NPC asking her (R14c) and NPC ↔ NPC (law 1). «Đưa» / «Nhường lại» (deed «lén mua …» + Đức, rcvIllGive) and «khéo từ chối» (nothing) are unchanged.
   - Face (her j83 illAsk ally row): the either-way piece now reads «kèm ngay: <holder> có thể đem chuyện đi kể: Danh −2, Hoàng hậu nắm 1 chứng cứ của ngươi, Đức −−» (kit marks, covDeedX clamped at her Đức; `rcvSabX` / `rcvSabAdd` take an optional `ex` arg, every other RCVK caller unchanged).
   - Result line (after the tap): names what changed — «… đi kể với Hoàng hậu (nắm 1 chứng cứ); ngươi Đức −2, ngươi mang tiếng: Danh −2.». The «(nắm N chứng cứ)» is now the REAL evA return (no piece when it lands 0).
   - Family (law 11): every RCVK «kể» answer (rcvSabO, 12 sites) checked; **illAlly is the only one that promises chứng cứ**, the others promise Danh only (already real).
2. **S5 (one line, jcover actCSee).** The deed Đức added to every «Hại người» ACT face is clamped at her Đức like covDeedSee (Đức 0 → no piece, Đức 1 → −1) = the real ducAdd take. Callers (j6 / j9 / j15 / j25 / j70 / jdf / jsgame / jtamco) unchanged.
3. **S6 not changed** (witness nhẹ / nặng sure Đức in «kèm», LIVE same) → follow-up for the foreman, as RV-D-35 noted.

### Gates (built offline, CTM_IMG_BASE=""; index.html / sw.js / assets.json NOT committed)
- **deed-duc-face** (extended): R14 «kể» = ask deed 1 with text «xin đồ cấm» (not «lén mua») + Đức Δ = covDeedSee + evidence room deedCap +≥1 + the told one's chứng cứ > 0; R14 face names the «kể» chứng cứ + Đức marks; R14c (NPC asks her, she answers «kể» through PEND.rcvAsk) = the NPC's ask deed + room + chứng cứ > 0; R16 actCSee at Đức 0 / 1 / 60 = real take over every DEEDW act (17). **Branch Fold PASS + iPad PASS** (2 Fold + 2 iPad runs) · **7bfa2b28 FAIL 4** (R14 «kể» deed 0 / room 0, R14 face, R14c, R16 34 rows).
  - Note: on the gate's busy test life the evidence alone can land on room left by earlier deeds (7bfa2b28 then shows +1 with 0 deeds), so the gate also asserts the ROOM the tap opens (deedCap +1) — that is what fails on 7bfa2b28.
- Own mutations (rebuilt each): M1 no ask deed on «kể» → FAIL 2 (R14, R14c) · M2 actCSee clamp removed → FAIL 1 (R16, 34 rows). Both caught.
- **rcv-sab-face** Fold PASS + iPad PASS · **tell-face** Fold + iPad PASS · **scheme-bac-face** Fold + iPad PASS · **tat-duc-face** Fold + iPad PASS · petsniff-cost-face: not on this tree (it lives on review/d-data-d) · **one-core-guard** PASS (fails 0, inline 2605 ≤ 3592) · **oldsave-r1** (LIVE e3831aa9 build → branch, 3 sizes) **16 / 16** · **kit-std-scan** 0 = LIVE 0 · page errors 0 · **0 deletions**.
- iPad runs of rcv-sab-face / scheme-bac-face: the gate files pin 755x1000, run through a temp copy with the viewport set to 1180x820 (deleted, not committed).

### Real taps — said plainly
Finger tap (`touchscreen.tap`, hasTouch, file:// offline page, SW blocked, http aborted) of the **j70 «Bày mưu» route card**, then the ✓ «Chọn lá này»: **Fold 755x1000** «Bày mưu: nhờ bà bán hoa truyền chuyện» (drawn Tốn «Đức 4» = plot 2 + strike 2) → pick Đức 60 → 58 (−2), plot deeds +1; **iPad 1180x820** «Bày mưu: dán thơ nặc danh» (Tốn «Bạc 20 · Đức 4») → KẾT QUẢ «Bạc −20 · Đức −2», plot deeds +1. **Pick = plot −2 only** on both. The «Xin đồ cấm» «kể» answer was checked through the real handlers (illAsk + chooseM with rcvPick → answer 4; PEND.rcvAsk o[3].go for the NPC road), not by a finger tap. Shots scratch only, deleted.

### Laws touched
law 1 (one rcvSabO path for her and NPCs) ✓ · law 3 (face before: chứng cứ + Đức marks; after: real Đức + real chứng cứ named) ✓ · law 4 (covDeedN / covDeedX one source) ✓ · law 6a (the told chứng cứ exists: the ask deed is the real wrong) ✓ · law 7 (no %, marks) ✓ · law 9 (kit rows, no custom part) ✓ · law 11 (rcvSabO family scan; actCSee every printer via one function) ✓.

## RV-D-35 delta 2 (review/ev-face-svt-r3 4a5d7b6f, EV-FACE-SVT-FIX-2) — **PASS de5d60e6**
PRIORITY #1 CHECK: OD L2677 (Tốn exact, Được / Mất marks), L2384 / L2394 | main **3edaeb16** (moved past e3831aa9: LB-1 lb1-28 kit-d-road-union-rv9) | review/*: ev-face-svt-r3 4a5d7b6f on my 6ce4de78, ld1-bundle-12b 9a6f188c | claims: EV-FACE-SVT-FIX-2 SSK.
KIT CHECK: reuses kitParse rows, markTxt marks, kit §13.16 `ton`, rcvSabAdd «kèm ngay» piece, covDeedX; no kit part added. kit-std-scan REPORT_ONLY Fold + iPad: lander 0 = LIVE 3edaeb16 0 (PASS).

### Lander
LIVE moved to 3edaeb16, so I merged it into r3: one conflict, dev/build/jdf.js dfActs line = -c actCSee Tốn (12b) vs LIVE K-PLAQUE-NOTE `road:F.road` → both kept (not this worker's code); built files taken from LIVE (lander rebuilds). **review/ev-face-svt-r3-rv35 de5d60e6** = FF of LIVE 3edaeb16 (contains 12b 9a6f188c + my 6ce4de78 + r3 4a5d7b6f). All runs below on that tree, offline build.

### Checklist
- **Ally «kể»**: rcvSabO writes the asker's deed «xin đồ cấm của <holder>» (illbuy kind) BEFORE evA → the told evidence lands; the result line prints the REAL evA return and «ngươi Đức −2». Her road (R14) ✓ · NPC→her (R14c) ✓ · **NPC↔NPC** (my probe, 4 asks with answer «kể» forced): asker deed «illbuy: xin đồ cấm của …», NPC Đức −2, evA got 1, line «… đi kể với Hoàng hậu …» ✓.
- **Face of «kể»: marks are right.** She does not pick «kể»: the holder picks among Đưa / Nhường / từ chối / kể (rcvPick), so from her side the deed Đức is an outcome of one answer, not a sure cost → kèm-ngay piece with kit marks («Đức −−», clamped), OK by OD L2677. Đưa / Nhường (deed + −2) and «khéo từ chối» (nothing) unchanged vs my OK.
- **S5 actCSee clamp**: face = real take at Đức 0 / 1 / 60 for 17 acts (R16, bad 0); my mutation (clamp removed) → R16 FAIL (bad 34).
- **j70 finger tap (mine)**: hasTouch, SW blocked, off-host http aborted; «Luân hồi» picker closed by a finger tap on «Bỏ qua», chapter toast waited out, start70 card via the game's own showModal; `touchscreen.tap` on the «Bày mưu:» card → enlarged card «Tốn Đức 4» (plot 2 + strike 2) → tap «Chọn». **Fold 755x1000** «tung tin qua thái giám»: Đức 60 → 58, plot deeds +1, KẾT QUẢ «MẤT Đức −2». **iPad 1180x820** «nhờ bà bán hoa truyền chuyện»: Đức 60 → 58, plot +1, KẾT QUẢ «MẤT Đức −2» (looked at the shot: result card, chip «Đức −2», no cut text). Pick = plot −2 only on both. Scratch only, deleted.
- **Gates** (lander): deed-duc-face **Fold 2/2 + iPad 2/2 PASS** · previous **6ce4de78 FAIL 4** (R14 «kể» deed 0 / room +0, R14 face, R14c, R16) · **LIVE 3edaeb16 FAIL 35** · my mutations M1 (rcvIllAskDeed removed) FAIL 2, M2 (actCSee clamp removed) FAIL 1 · rcv-sab-face PASS · tell-face PASS · scheme-bac-face PASS · tat-duc-face PASS · LIVE's new kit gates on the merged jdf: kit-evid-exact 93/93, kit-tier-range-dup 545/545, kit-plaque-toncut 8/8, kit-tier-rows PASS, kit-hint-road-nghi PASS · one-core PASS (fails 0) · oldsave-r1 (LIVE 3edaeb16 build → lander) **16 / 16** · kit-std 0 = LIVE · 0 file deletions.
- Follow-up still open (not a regression vs LIVE): S6 witness nhẹ / nặng sure Đức in «kèm» (OD L2677 → Tốn exact).

**RV-D-35: PASS de5d60e6** (review/ev-face-svt-r3-rv35, FF of LIVE 3edaeb16; lander rebuilds the built files).
