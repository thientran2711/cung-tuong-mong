# RV-D-30 — review of review/ev-face-rescan-c c3bbfd36 (EV-FACE-C-FIX = dcd35b48 + 27bc0c3d + c3bbfd36, off LIVE 269f21d2) — FOREMAN D

PRIORITY #1 CHECK: OD law 3 (Tốn exact, OD L2677–2690) / 4 / 6 / 9 / 11 / 12 / 16; OD grep «giật y phục|tyrob|ty.act|ownDuc|cover.duc» → only L2829 (Tốn = exact amount; no ruling on the tyrob Đức amount) | main: LIVE now **66db13f1** (was 269f21d2 at the order; c3bbfd36 × 66db13f1 merge-tree CLEAN) | review/ev-face-rescan-b 1cb0b0a4, review/ev-face-rescan-d b87bb1af (conflicts below) | reused: rv26 real-tap recipe (help-housemate-video setup), dev/test/rcv-sab-face.js (the unit's gate), one-core-guard, oldsave-r1, kit-std-scan | claims: FOREMAN_D_STATUS RV-D-30 row.
KIT CHECK: reuses kit o.kem → «kèm ngay:» → kaRows Kèm row (.kr-kem), plaque kitFaceOf (§98.20b Tốn·Được·Mất), kit card ✓ «Chọn» / «Chọn lá này», kit result card (KẾT QUẢ), j70 ch70 cards, jtamco road card (kit option card). No kit file in the diff (jk*/j19/j63/jfocus/jdoor untouched). kit-std-scan REPORT_ONLY Fold + iPad: branch KIT-STD-SCAN PASS = LIVE PASS, 0 page errors. dev/kit/KIT_CHECKLIST.md: no line touched.

## VERDICT: **FAIL 2**

## Real taps (law 12) — how
Offline builds (`CTM_IMG_BASE="" bash dev/site/build_site.sh`) of LIVE 269f21d2 and c3bbfd36 in sparse worktrees (index.html / sw.js / assets.json NOT committed). Playwright hasTouch, serviceWorkers:'block', `context.route(/^https?:/, abort)`, file://. help-housemate-video setup (start(), #kload/#klife + roulette removed, housemate staged), leftover overlays cleared by taps. Person opened with `popIdx=curPeople().findIndex(..)` (token bobs); every choice after = `touchscreen.tap` at the element centre (plaque → ✓ «Chọn»; kit hand card → ✓ «Chọn lá này»). Forcing: only rcvPick → «sab» for the help check. Scheme cards opened with the act's own handlers (`sgAsk({j:"act",v:id,k})`, `doAct(i,k)`, `doorFireAct(i,k)` = the Dư đồ tap), then real taps. Scratch: /home/user/wt/rv30-out/rt30.js + ph_*.js (not in git). Shots looked at: help card Fold + iPad, j70 «Bày mưu» / «ngay», result cards, sent-act card.

### The 3 RV-D-26 delta checks
| check | LIVE 269f21d2 | branch c3bbfd36 |
|---|---|---|
| (1) «Nhờ giúp đỡ · vừa» plaque → ✓ (forced sab) | Fold: Mất «không» · tap Danh −2 | Fold + iPad: **Mất «Quý nhân … có thể đem chuyện đi kể: Danh −−»**, never Được · tap Danh −2 (Fold 8→6, iPad 14→12) |
| (1b) Kèm row on the card printers | — | talk list (person view): «Nhờ giúp đỡ» / «Mượn son phấn» rows **Kèm** «… có thể đem chuyện đi kể: Danh −−»; j15 rvGroups «Kết giao» **Kèm** (page read) |
| (2) j70 «Tung tin đồn ngay, không đợi thời cơ» → ✓ | Tốn «không tốn bạc» · Đức −2 | **Tốn «Đức 2»** · tap Đức −2 (Fold 3/3 runs where she acts in person); every «Bày mưu: …» plan card Tốn «Đức 2» (+ «Bạc 20» on the paid route) |
| (2b) «Giao cho người làm» card (sgpick) | Tốn «không tốn bạc» | Tốn «Đức 2» (Fold + iPad); bribe «Bạc 88 · Đức 2» |
| (3) tyrob / laydo / laydol ACT faces | tyrob −2 face / −6 real; laydo none / −4 | page read of every ACT printer value: tyrob «Bạc -30 · Đức -4», laydo «Bạc -30 · Đức -4», laydol «Đức -4» (hook 0, ducSure −4); gate D 30 forced win = lose: −4 each. Real tap of tyrob: no reachable target in a fresh life (tyActOk) — not reached |

## Findings
1. **Law 3 (Tốn exact) + law 11 — the jtamco road card, the LAST (paying) face of a priced scheme act, drops the sure Đức.** `doorFireAct(i,"laydo")` (Dư đồ tap) → road card «Làm như thường / Hao tâm cơ, tự mình sắp đặt / Thuê người làm thay»: Tốn «Bạc 61» / «Tâm cơ 3 · Bạc 61» / «Bạc 91» — no Đức. Real tap iPad 1180x820 «Làm như thường» (sent: target elsewhere, landed after «Sang buổi»): **Bạc −61, Đức −4** (report d: [Bạc −61, Đức −4, Hoàng hậu quý ngươi −4]). Fold: same card, same Tốn. LIVE identical (pre-existing), but it is exactly this unit's family (RV-D-26 F2 «the paying face», F3 «every ACT printer's Tốn = the tap»; this unit's claim «every printer»). Source: dev/build/jtamco.js PEND.roadpick `ton:pr` / `ton:Object.assign({tamco:-c.tc},pr)` / `ton:{bac:-(…)}` — no actCSee. Family = every ACT with `__c0` (priced) and a sure Đức: page list **bribe −2, block −2, lygian −2, slowpoison −8, laydo −4** (sg / j70 «ngay» paths fall back to doAct → road card when the act is priced). Fix: add `(actCSee(k,{})||{}).duc` to each road's ton (display only, one place); gate D adds the roadpick printer (all 3 roads) for every DEEDW / ducSure act.
2. **Law 11 — gate C does not test the real Kết giao printers; a removed piece passes.** My mutation (built page): (a) j15 `+(ok&&a.kem?" · kèm ngay: "+a.kem:"")` removed, (b) tyrob/tyrobl taken out of cover.ownDuc, (c) j70 «ngay» back to `A.c` → **RESULT FAIL 2** — only (c) caught (D rumor / block «ngay»). (a) passes because rcv-sab-face.js L53 builds the ally/blockf text itself (`kitParse(["tốn: 1 khắc",a.x,a.kem?"kèm ngay: "+a.kem:""])`) instead of reading j6 rvButtons / j15 rvGroups, and L54 checks rvGroups only `if(/đem chuyện đi kể/.test(h))` — when the piece is missing the check is skipped. Fix: read the real printers (j6 rvButtons html + j15 rvGroups) for every ally/blockf-ok target and FAIL when the piece is absent or not on Kèm. (b) passes too (face −6 = tap −6, a consistent double take): INFO — add one assertion «real Đức of tyrob = BAL.ty.act.duc» so the double take cannot come back silently.

## What passes
- Gate rcv-sab-face.js: LIVE 269f21d2 **RESULT FAIL 67** (A 16, B 5, C 10, D 36; seed-dependent, worker saw 78) → branch **RESULT PASS** (95 ok), 0 page errors.
- **Law 16 (tyrob double take):** LIVE jcover L25 already states the rule «deeds whose road already takes Đức … the hook never takes it twice»; tyrob was missing from cover.ownDuc (a scan gap), BAL.ty.act.duc −4 is unchanged, no OD ruling on −6 → restoring −4 is a bug fix, not a rule change. NPCs' tyrob also −6 → −4 (law 1 consistent). laydo/laydol AOUT drop «Đức» from THÀNH because it now sits in Tốn (sure, every tap) — correct row. giahoa −4 THÀNH mark via BAL.eff.j92.ducWdFrame (law 4; the typed −4 gone).
- **K-PLAQUE-KEM interim (Lesson 5):** acceptable — the piece IS a loss (Danh −) and «có thể» flags the chance; LIVE printed «Mất không» (false). Not worse than LIVE. Add to K-PLAQUE-KEM: the plaque already bins any o.kem into red Mất — Fold run showed «…: Danh −−, nàng ta chuộng giản dị: quý ta +» (jtoil toilRival kem, a GAIN, in Mất); pre-existing on LIVE whenever toil fires, same kit request.
- **Worker OPEN (b) «ngay» ran nothing — reproduced (Fold, 2 of ~10 runs): NOT a bug of this unit, not lost.** When the target is not with her, the act is a SENT act (j9 actSent → jptime S.away: «Cung nữ … đã đi tung tin đồn …, về khắc 2»); the card says KẾT QUẢ «Người ấy: chưa rõ — người được sai về sẽ báo · Ghi chú: ta không được gì, cũng không mất gì». After «Sang buổi» the maid lands: report d [Danh −3, **Đức −2**, …] = the face's Tốn «Đức 2». The «ta không được gì, cũng không mất gì» note on a pending sent act is LIVE text (jverdict L58–63 + jkitsel L186) — misleading after-tap wording (law 3 after), INFO for a next unit, not this one. A second variant (laydo, 1 run): the sent act came back with an empty report and no change — the jtamco veto path (act's own gate failed on landing, road refunded); LIVE behaviour, INFO.
- one-core-guard PASS (fails 0; inline 2606 ≤ 3592). oldsave-r1 (LIVE 269f21d2 build in .tmp/old.html → branch, 755x1000 / 1180x820 / 1366x1024) **RESULT 16 / 16**. kit-std-scan REPORT_ONLY Fold + iPad: branch PASS = LIVE PASS (≤ LIVE). 0 file deletions (diff vs 269f21d2: 24 files +146 / −35). No custom chip / row (law 9). Numbers from BAL (law 4): rcv.help.danh, cover.duc, ty.act.duc, LO.act.duc, eff.j92.ducWdFrame.
- Wording (law 7 / VANPHONG): no %; marks «−−» on faces, exact numbers on the result card («Mất Danh −2»).

## Lander note (j70 / jsgame conflicts)
- c3bbfd36 × LIVE 66db13f1: **clean**.
- × review/ev-face-rescan-b 1cb0b0a4: **1 conflict, j70.js «Bày mưu: …» plan card** — keep -b's line, put this unit's `const dS=…` line before it and wrap -b's c: `c:Object.assign(<-b's c>, dS?{duc:dS}:{})`.
- × review/ev-face-rescan-d b87bb1af: **4 conflicts, all the same idea — -d prints `actCAt(k,S,v)` (her price vs v, jecon), this unit `actCSee(k,A.c)` (+ Đức). Compose them: `actCSee(k, actCAt(k,S,v))`.** j70 «ngay» (twinNow70 neighbour, L330): `const AC=(typeof actCSee==="function"?actCSee(k,actCAt(k,S,v)):actCAt(k,S,v))||{}` and use AC in k / x / sgLine as this unit does; j70 plan card (L342): as for -b (dS line + Object.assign on -d's c); j70 huydung button (L598): `fmt(actCSee("huydung",actCAt("huydung",S,v)))`; jsgame J.cost / J.line (L243): `fmt(actCSee(k,actCAt(k,S,v)))||"không tốn bạc"`. -b × -d also conflict on j70 (their own business). Re-run rcv-sab-face + scheme-bac-face after the merge.

Shots: scratch only (/home/user/wt/rv30-out, not in git, no CDN review folder used).

## HANDOVER (RV-D-30 rollover — ctx near START+40 %; the EV-FACE-C-FIX-2 delta goes to a fresh reviewer)
- Real-tap harness (rebuild from this recipe; scratch only): build LIVE + delta offline in sparse worktrees; Playwright hasTouch, serviceWorkers:'block', `ctx.route(/^https?:/,abort)`, file://; help-housemate-video setup (stage one housemate, remove #kload/#klife/.kroul). Person view: `popIdx=curPeople().findIndex(x=>x.ref===m);renderStage()`. Plaque: tap `[aria-label^="Nhờ giúp đỡ"]` → read `kitFaceOf` → tap `[aria-label="Chọn"]`. Kit hand cards: `button.opt` (text starts with the odds word) → ✓ `[aria-label^="Chọn"]` («Chọn lá này»). Scheme: `sgAsk({j:"act",v:v.id,k},sgTitle(k))` inside `DQ.user++`; «Bày mưu» = `doAct(i,k)` on a NON-housemate (sameHouse blocks j70Wants); road card = `doorFireAct(i,"laydo")`, needs S.bac ≥ price (don't push staff: Nội vụ phủ notice steals the modal). Delegation needs a trusted servant (`S.staff.push(mkServ("maid"))`, loyal 80). Sent acts: S.away → tap `button.main` «Sang buổi»/«Chờ tin» until back, then read `a.rep.d`.
- Delta must show: (1) road card (all 3 roads) Tốn = Bạc/Tâm cơ + the sure Đức, real tap laydo «Làm như thường» Tốn «Bạc n · Đức 4» = Bạc −n, Đức −4 (Fold + iPad); family bribe/block/lygian/slowpoison/laydo; (2) gate C reads the real j6 rvButtons + j15 rvGroups for Kết giao/blockf and FAILS when the piece is absent; tyrob real Đức = BAL.ty.act.duc asserted; re-run my mutation (j15 kem print removed, tyrob/tyrobl out of ownDuc, j70 ngay AC→A.c) → all three caught; + a roadpick mutation. Re-run rcv-sab-face LIVE FAIL / delta PASS, one-core-guard, oldsave-r1 (.tmp/old.html = LIVE build), kit-std-scan ≤ LIVE, 0 deletions, merge-tree vs LIVE 66db13f1 + -b + -d (lander composes actCSee(k, actCAt(k,S,v))).

---
# EV-FACE-C-FIX-2 (worker session_01964izBj7n3KLChkQT61W1W, FOREMAN D) — review/ev-face-rescan-c **4e9c963c** (= c3bbfd36 + 1; merges clean onto LIVE 66db13f1)
PRIORITY #1 CHECK: OD law 3 (Tốn exact) / 4 / 9 / 11 / 12; OD + CLAIMS + FOREMAN_D_STATUS grep «roadpick» → only RV-D-30 rows | main 66db13f1: jtamco PEND.roadpick unchanged since 269f21d2, no actCSee | review/ev-face-rescan-b / -d / -e: jtamco + jcover untouched (diff vs c3bbfd36 = only this unit's jcover lines) | reused: jcover actCSee (one place), the kit Tốn row input `ton` (KIT §28.6i / j17 dilTon, display only), rv26/rv30 real-tap recipe, rcv-sab-face.js (extended, same file), one-core-guard, oldsave-r1, kit-std-scan | claims: CLAIMS row EV-FACE-C-FIX-2.
KIT CHECK: reuses the kit option card's `ton` field (kit Tốn row, KIT §28.6i) + kit result card; dev/kit/KIT_CHECKLIST.md: no line touched; no kit file in the diff. kit-std-scan REPORT_ONLY Fold + iPad: branch **KIT-STD-SCAN PASS = LIVE 66db13f1 PASS**, 0 page errors.
LUẬT KIT TRƯỚC: «[OD:L491] LUẬT KIT TRƯỚC (KIT-FIRST RULE, restated, priority #1): EVERY place showing info (chips, stat rows, relations, cards…) across the game must come from the standard kit. Workers must NOT write/draw their own style. No kit yet → worker stops, reports to the coordinator → build the shared kit component, record it on the kit page (KIT.md + kit sample page) → only then workers use it.» — no new part needed (the road card already has the kit Tốn input `ton`).

## (1) Road card Tốn — whole family (law 3 / 11)
Fix (jtamco PEND.roadpick, one place): `dS = actCSee(k, A0.c).duc` (the act's own c.duc + the jcover hook Đức + the act's ducSure) → added to the `ton` of all three roads (display only; every road runs doAct → runAct, so the Đức is paid on each). Scan (page, every priced act `__c0`; family is wider than the RV list — poison / huydung / rash carry their OWN c.duc, which the road card never printed either):
| act (priced) | sure Đức (win = lose) | LIVE 66db13f1 road Tốn (thường · tâm cơ · thuê) | branch 4e9c963c |
|---|---|---|---|
| poison | −10 | Bạc 41 · Tâm cơ 2+Bạc 41 · Bạc 61 | + Đức 10 on all 3 |
| bribe (pay-on-success) | −2 | (empty) · Tâm cơ 4 · Bạc 40 | Đức 2 · Tâm cơ 4+Đức 2 · Bạc 40+Đức 2 |
| block (pay-on-success) | −2 | (empty) · Tâm cơ 4 · Bạc 40 | same as bribe |
| lygian | −2 | Bạc n, no Đức | + Đức 2 ×3 |
| slowpoison | −8 | no Đức | + Đức 8 ×3 |
| huydung | −8 | no Đức | + Đức 8 ×3 |
| rash | −4 | no Đức | + Đức 4 ×3 |
| laydo | −4 | no Đức | + Đức 4 ×3 |
| musk −8 / catswap −10 (own c.duc) | — | not reachable in a fresh life | same code path (actCSee(k,a.c)) |
| spy, xinhh (no deed) · giahoa (Đức win-only → THÀNH) | 0 | — | unchanged (correct) |

## (2) Gate rcv-sab-face.js
- **C** now reads the REAL printers: j6 `rvButtons(v,i)` drawn by `kitFix` (as renderStage) and j15 `rvGroups(v,i)` (pbtn → kitParse); every ok ally (j6 + j15) / blockf (j15) button must carry the piece on the Kèm row; a missing button or piece = FAIL; at least one face read per printer. (j6 gives no act buttons for a person not met yet — j61 k61Named — skipped there, correct.)
- **D** + roadpick: for every priced deed act, each road's Tốn Đức vs that road's real tap (runAct with her road ECON_HER, as econRoadGo sets it; forced win = forced lose) — 24 rows (8 acts × 3). + «tyrob real Đức = BAL.ty.act.duc» (win and lose) and «tyrob reached».
- Results: **LIVE 66db13f1 RESULT FAIL 101** (A 15, B 5, C 10, D 62 incl. roadpick 24 + tyrob −6 ≠ −4, source 9) → **branch RESULT PASS** (135–138 ok, 4 runs).
- **Mutations** (built page): (a) j15 `kèm ngay: a.kem` print removed → **FAIL 3** (C j15 rvGroups «absent»); (b) tyrob/tyrobl out of cover.ownDuc → **FAIL 3** (tyrob real −6 ≠ BAL −4, tyrobl); (c) j70 «ngay» AC → A.c → **FAIL 2** (rumor / block ngay); (d) roadpick dO removed → **FAIL 24**. All four caught.
- INFO (not this unit): **Tát** (tat, ownDuc, Đức = BAL.slap.duc[tier picked in the slap game], face «Đức ngươi giảm theo độ nặng») is reached by gate D in some seeds only → it flaked 1 of 4 runs. Printed as `INFO … KNOWN OPEN` (named, not hidden) — the «tier faces of Tát» item EV-FACE-C-FIX already handed to the next unit.

## Real taps (law 12) — offline build (CTM_IMG_BASE=""), serviceWorkers block, CDN aborted, file://; #kload/#klife/.kroul removed; road card opened with `doorFireAct(i,"laydo")` (the Dư đồ tap); the «Ngày 1» day-title card closed by a real tap (it sits over the modal); then `touchscreen.tap` on the road card (one tap picks); sent act → real taps on «Sang buổi»/«Chờ tin» until the maid is back. Scratch /home/user/wt/efc2-out (rt.js, shots looked at; not in git / CDN).
| device | road | card Tốn | tap (before → after landing) |
|---|---|---|---|
| Fold 755x1000 | Làm như thường | Bạc 61 · Đức 4 | Bạc −61, Đức −4 ✓ |
| Fold | Thuê người làm thay | Bạc 91 · Đức 4 | Bạc −91, Đức −4 ✓ |
| iPad 1180x820 | Làm như thường | Bạc 65 · Đức 4 | Bạc −65, Đức −4 ✓ |
| iPad | Hao tâm cơ, tự mình sắp đặt | Tâm cơ 3 · Bạc 61 · Đức 4 | Tâm cơ −3, Bạc −61, Đức −4 ✓ (2 runs; a 3rd run = the LIVE veto path RV-D-30 noted: act did not run on landing, Bạc/Đức 0, Tâm cơ −3 kept — INFO, LIVE behaviour) |
| LIVE Fold | Làm như thường | Bạc 59 (no Đức) | Bạc −59, **Đức −4** (the RV-D-30 fault) |

## Other gates
one-core-guard **PASS** (fails 0, inline 2606 ≤ 3592). oldsave-r1 (LIVE 66db13f1 build → branch, 755x1000 / 1180x820 / 1366x1024) **RESULT 16 / 16**. kit-std-scan ≤ LIVE (both PASS). **0 file deletions** (vs 269f21d2); delta c3bbfd36..4e9c963c: 3 files +30 / −7. index.html / sw.js / assets.json NOT committed. merge-tree vs LIVE 66db13f1: **CLEAN**; vs -b (1cb0b0a4) and -d (b87bb1af): the same j70 / jsgame conflicts as RV-D-30's lander note (this delta adds none — jtamco untouched there).
## KIT_REQUESTS K-PLAQUE-KEM
Added the toil case: the plaque bins any o.kem under red Mất, gains too («nàng ta chuộng giản dị: quý ta +», jtoil toilRival) — same ask, tone per piece.
## Left as ordered
OPEN (b) (sent «ngay» / «ta không được gì, cũng không mất gì» on a pending sent act) — LIVE mechanism, not this unit.

## EV-FACE-C-FIX-2 addendum — merge-tree 4e9c963c × review/ev-face-rescan-e bccd3ecd (FOREMAN D FYI 18:17Z)
`git merge-tree` 4e9c963c × bccd3ecd: **4 conflict hunks** (j70 ×3, jsgame ×1), as predicted; nothing else conflicts (jtamco / jcover / the gate merge clean). Resolved in a local merge commit (68c29b17, NOT pushed — push rights are -c only) with RV-D-28's rule `actCSee(k, actCAt(k,S,v))`:
1. j70 «<act> ngay, không đợi thời cơ» (L330): -c's line kept, `const AC=(typeof actCSee==="function"?actCSee(k,actCAt(k,S,v)):actCAt(k,S,v))||{}` — her price against v (-e) + the sure Đức (-c); k row / x / sgLine all read AC (scripted check: the two sides differed only at those spots).
2. j70 «Bày mưu: …» route card (L342): -e's card kept whole (incl. its «Bạc -P / Sức -s khi ra tay» strike piece and the twin), -c's `const dS=((actCSee(M.k,actCAt(M.k,S,v)))||{}).duc` line put before it and `c:Object.assign(<-e's c>, dS?{duc:dS}:{})`.
3. j70 huydung button (L598): -e's line, `fmt(actCSee("huydung",actCAt("huydung",S,v)))`.
4. jsgame sgJob J.cost / J.line (L243): -e's line, `fmt(actCSee(k,actCAt(k,S,v)))||"không tốn bạc"` (both).
Gates on the merge (offline build): **rcv-sab-face RESULT PASS** (132 ok; roadpick 24 rows ok; Tát INFO known open) · **scheme-bac-face RESULT PASS** (rows 458, wrong 0, taps 96; surfaces j6 7 · j9 36 · sgpick 144 · sgJob.cost/line 72/72 · j70 route 82 · j70 ngay 45). The lander can redo the 4 hunks exactly as above.

---
# RV-D-32 — delta review of review/ev-face-rescan-c **4e9c963c** (EV-FACE-C-FIX-2) vs RV-D-30 FAIL 2 — FOREMAN D
PRIORITY #1 CHECK: OD law 3 / 4 / 9 / 11 / 12 (roadpick Tốn exact; no OD ruling on the road card or the tyrob amount — RV-D-30 L16 note stands) | main = LIVE **4af48caa** (bundle-9; was 66db13f1 at the order); jtamco PEND.roadpick unchanged on LIVE, no actCSee | review/*: ld1-bundle-11 b9999702 (-d+-e bccd3ecd + d-play-b), ev-face-rescan-b-rv31e 5579c62e, ev-face-rescan-e bccd3ecd; review/d-data-cd NOT pushed yet (D-DATA-CD session in flight) | reused: RV-D-30 HANDOVER recipe, rv26 preload-skip (CTM_IMG_BASE="" build, CDN aborted, serviceWorkers block), dev/test/rcv-sab-face.js, scheme-bac-face.js, one-core-guard, oldsave-r1, kit-std-scan | claims: FOREMAN_D_STATUS RV-D-32 row (18:32Z).
KIT CHECK: reuses the kit option card `ton` field (kit Tốn row, KIT §28.6i / §13.16), kit result card, kit hand card ✓ «Chọn lá này», j70 ch70 cards; no kit file in the delta; dev/kit/KIT_CHECKLIST.md: no line touched. `REPORT_ONLY=1 kit-std-scan` Fold 755x1000 + iPad 1180x820: LIVE 4af48caa **PASS** (0 findings, 0 page errors) = branch 4e9c963c **PASS** = merge aa1f478b **PASS**.

## VERDICT: **PASS 4e9c963c** — lander takes **review/ev-face-rescan-c-rv32 aa1f478b** (= ld1-bundle-11 b9999702 + 4e9c963c, 4 hunks resolved; FF of LIVE 4af48caa, 0 deletions)

## (1) Road card Tốn incl. Đức — whole family by script (law 1 / 11)
Script (page, offline build) over EVERY `ACT[k].__c0` (the only acts doAct sends to PEND.roadpick, jtamco L81): actCSee Đức vs the real tap (ECON_HER road, forced win / lose) vs the road `ton.duc` of all 3 roads.
| act (__c0) | actCSee Đức | real win / lose | road Tốn Đức (thường · tâm cơ · thuê) branch | LIVE |
|---|---|---|---|---|
| poison | −10 | −10 / −10 | −10 ×3 | 0 ×3 |
| bribe · block · lygian | −2 | −2 / −2 | −2 ×3 | 0 ×3 |
| slowpoison · huydung | −8 | −8 / −8 | −8 ×3 | 0 ×3 |
| rash · laydo | −4 | −4 / −4 | −4 ×3 | 0 ×3 |
| musk −8 · catswap −10 | = c.duc | not reachable in a fresh life | same code line | — |
| spy · xinhh | 0 | 0 | 0 (correct) | 0 |
| giahoa | 0 | −4 / 0 (win-only → THÀNH mark) | 0 (correct: not sure) | 0 |
13 priced acts = the fixer's 8 + musk/catswap (same path) + 3 with no sure Đức → **list complete**.
**Real taps** (offline builds, hasTouch, `ctx.route(/^https?:/,abort)`, file://, #kload/#klife/.kroul removed; road card opened by the Dư đồ tap `doorFireAct(i,k)`; the «Ngày 1» day-title card #kdaytc that sits over the modal closed by a real tap; j70 «… ngay» / sgpick «Tự ra tay» → ✓ by real taps; sent acts → «Sang buổi» taps until landing):
| build · device | act · road | card Tốn | tap |
|---|---|---|---|
| merge Fold | laydo · Làm như thường | Bạc 60 · Đức 4 | Bạc −60, Đức −4 ✓ (+3 sent-act landings: −61/−4, −61/−4, −56/−4) |
| merge Fold | laydo · Thuê người | Bạc 93 · Đức 4 | −93 / −4 ✓ |
| merge Fold | laydo · Hao tâm cơ | Tâm cơ 3 · Bạc 66 · Đức 4 | −3 / −66 / −4 ✓ |
| merge Fold | rash · Làm như thường | Bạc 33 · Đức 4 | −33 / −4 ✓ |
| merge Fold | huydung (j70 «Hủy dung ngay» Tốn «Đức 8 · Bạc 61» → ✓) · Thuê người | Bạc 91 · Đức 8 | −91 / −8 ✓ |
| merge iPad | laydo · thường / thuê / tâm cơ | Bạc 63·Đức 4 / Bạc 96·Đức 4 / Tâm cơ 3·Bạc 66·Đức 4 | −63/−4, −96/−4, −3/−66/−4 ✓ |
| merge iPad | rash · thường; huydung · thuê | Bạc 31·Đức 4; Bạc 90·Đức 8 | −31/−4; −90/−8 ✓ |
| branch Fold + iPad | laydo thuê; huydung thuê | Bạc 96·Đức 4; Bạc 93/96·Đức 8 | exact ✓ |
| LIVE 4af48caa Fold | laydo · thường | Bạc 63 / 66 (no Đức) | Bạc −63/−66, **Đức −4** (the RV-D-30 fault, reproduced) |
Shots looked at: road card Fold + iPad (3 roads, Tốn row Bạc · Đức, odds words). bribe/lygian/poison «Tự ra tay» start the 3-round mini-game (not driven by taps here); their sgpick cards print «Bạc n · Đức 2/10» (seen) and their road rows are covered by gate D roadpick.
INFO (not this unit, LIVE behaviour): some sent laydo / tâm-cơ runs come back with the act vetoed on landing (Tâm cơ −3 kept, Bạc/Đức 0) — RV-D-30's veto note; the card then over-states, as for Bạc. INFO: bribe/block sgpick «Tự ra tay» prints Bạc in Tốn while the road card «Làm như thường» puts the pay-on-success Bạc on THÀNH — LIVE wording split, D-data next unit.

## (2) Gate rcv-sab-face — on branch, merge AND LIVE
- LIVE 4af48caa (gate copied in, untracked): **RESULT FAIL 103** (A 15, B 5, C 10, D incl. roadpick 24, tyrob −6 ≠ BAL −4 ×2, …). Branch 4e9c963c **RESULT PASS** (134 ok, page errors 0). Merge aa1f478b **RESULT PASS** (138 ok).
- C reads the real printers: j6 `rvButtons` through `kitFix`, j15 `rvGroups` (pbtn); missing button / piece = FAIL «absent»; «C real printer … read» asserts ≥1 face per printer. Checked in source: no self-built text left (old L53 gone).
- Mutations on the BUILT merge page (6; all caught): (a) j15 «kèm ngay: a.kem» print removed → **FAIL 3** (C j15 absent); (b) tyrob/tyrobl out of cover.ownDuc → **FAIL 2** (tyrob real −6 ≠ BAL −4, tyrobl); (c) j70 «ngay» AC → `actCAt(k,S,v)` (the -e side alone) → **FAIL 2** (rumor / block ngay); (d) roadpick `dO={}` → **FAIL 24**; **mine** (e) only the «Hao tâm cơ» road drops the Đức (`pr`→`pr0`) → **FAIL 8** (one per act, that road only); **mine** (f) merge plan card `dS` not assigned → **FAIL 25** (j70 «Bày mưu: …» rows).
- Gate weakness (INFO, not blocking): roadpick «shown» reads `o.ton.duc` (the data the kit renders), not the drawn card; the real taps above close that gap for this unit.
- **Tát «INFO … KNOWN OPEN»:** the skip is keyed `x.k==="tat"` only (cannot hide another act). Forced reach (60-start seed search): LIVE 4af48caa = branch = merge — tat face prints no Đức number («Đức ngươi giảm theo độ nặng»), real −2 (slap tier; one merge run −2/0 by tier), `tat` already in LIVE ownDuc, the unit touches no tat/slap line (diff grep). → no regression hidden. The INFO line should be turned into a real check by D-DATA-CD (review/d-data-cd, not pushed yet) when it lands the tier faces.

## Other gates
one-core-guard **PASS** both (fails 0; inline 2606 ≤ 3592). oldsave-r1 (LIVE 4af48caa build → .tmp/old.html) branch **16/16**, merge **16/16**. scheme-bac-face on merge **RESULT PASS** (rows 409, wrong 0, taps 96). kit-std-scan PASS = LIVE (above). **0 deletions**: branch vs merge-base 269f21d2 (25 files +171/−37), merge vs bundle-11 (0 D). Law 7: no %; odds words; law 4: Đức from actCSee/BAL (cover.duc, ducSure, own c.duc); law 9: only the kit `ton` input.

## Merge for the lander — review/ev-face-rescan-c-rv32 **aa1f478b** (pushed)
`git merge` 4e9c963c onto ld1-bundle-11 b9999702 → 4 code hunks + 1 doc hunk, resolved by RV-D-28's rule:
1. j70 «<act> ngay, không đợi thời cơ»: -c line with `const AC=(typeof actCSee==="function"?actCSee(k,actCAt(k,S,v)):actCAt(k,S,v))||{}` (scripted diff: the two sides differed only at the AC spots).
2. j70 «Bày mưu: …» route card: -e card kept whole (incl. «Bạc -P / Sức -s khi ra tay» strike piece) + -c line `const dS=…actCSee(M.k,actCAt(M.k,S,v))….duc` before it, `c:Object.assign(<-e c>, dS?{duc:dS}:{})`.
3. j70 huydung button: `fmt(actCSee("huydung",actCAt("huydung",S,v)))`.
4. jsgame sgJob J.cost / J.line: `fmt(actCSee(k,actCAt(k,S,v)))||"không tốn bạc"` (both).
5. dev/kit/KIT_REQUESTS.md: keep both sections (K-RANGE-NOTE-KEM then K-PLAQUE-KEM).
Committed built files (index.html / sw.js / assets.json) = bundle-11's → **lander rebuilds**; all gates above ran on the offline rebuild of exactly this source. aa1f478b is a descendant of LIVE 4af48caa (FF).
**If -b-rv31e 5579c62e lands first / together:** merge-tree aa1f478b × 5579c62e = **1 hunk, j70 «Bày mưu» route card** — keep aa1f478b's `dS` line + `Object.assign(…, dS?{duc:dS}:{})` AND append -b's `.concat(r.acc==="tsv"&&typeof tellMarks==="function"?[R70(\`người ấy có thể không nhận mà kể với chủ: …\`)]:[])` tell piece at the end of `k`. Re-run rcv-sab-face + scheme-bac-face after.
INFO for a later unit (law 3 consistency, not a fault of this merge): on the route card the deed Đức sits in Tốn while the act's Bạc sits in Kèm «khi ra tay» — both are paid at the strike; RV-D-28 ordered this composition; the foreman may want one place. Cosmetic: the j70 «ngay» Tốn prints «Đức 8 · Bạc 61» (key order) while the road card prints «Bạc · Đức».

Scratch only: /home/user/wt/rv32-out (rt.js, fam.js, tat.js, mut.py, shots; not in git, no CDN review folder used).
