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
