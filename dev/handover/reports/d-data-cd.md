# D-DATA-CD — two D-data units from EV-FACE-C-FIX (FOREMAN D c6, 01/12 18:11Z)

PRIORITY #1 CHECK ('wdFrame|slap\.duc|tatDucTxt|D-DATA-CD'): OD 0 | ledger 0 | claims 0 | main 15 | review/* 1 | archive 0 — main hits = the code itself (jface tat / j92 wdFrame / jwd92b); review/* 1 = review/ev-face-rescan-c c3bbfd36 (EV-FACE-C-FIX, in flight as EV-FACE-C-FIX-2): it changes **j92.js:306 (the wdFrame line: Đức → BAL.eff.j92.ducWdFrame)**, jcover actCSee/ducSure, jdf.js:80, j6/j15/j70 printers. Nothing on -b/-d/-e/ld1-bundle-9 touches jface/jslap/j92. Rule read: START_CORE 18 laws, START_WORKER, OD 26/11 ~21:55Z/~22:02Z (Tốn exact, Được/Mất marks only).
KIT CHECK: reuses the existing act face (ACT.c → fmt → kit Tốn row; AOUT lines → kit Được/Mất/Kèm rows; kit marks table BAL.mark) — no new part, no custom chip/row.

## Branch
**review/d-data-cd b8ab0c2a** (from LIVE origin/main 66db13f1; 3 files +78/−2, 0 deletions): jface.js + 2 new gates. Unit (c) DONE. Unit (d) HELD (overlap, see below) — gate committed, one-token patch below.

## Unit (c) — «Tát» tier face had no Đức number
Root: `ACT.tat.c={}` while its f takes `BAL.slap.duc[sev]` on every tap (nhẹ −2 / vừa −4 / nặng −7) and a dodged slap still −2 (jslap «tát hụt»). Its own family (BAL.df.inPerson slap-bar acts Hắt nước / Hắt trà / Quạt mực) puts the sure Đức in `c:{duc}`; Tát was the one outlier.
Fix (jface.js only): `c:{duc:BAL.slap.duc[1]}` = the Đức EVERY tap takes (Tốn exact, law 3/4; face only — f unchanged, so the real totals are unchanged); `tatDucTxt()` (BAL.slap.duc) = the vừa / nặng extra as a Mất/Kèm piece (kit marks «vừa −−, nặng −−−»); x getter uses it instead of «Đức ngươi giảm theo độ nặng»; AOUT.tat dodge line drops «Đức −2» (now in Tốn, not printed twice). Every printer reads ACT.c (j6, j15, jone costX plaque, jdf ton) → no printer edited, no overlap with -c (with -c's actCSee: tat is ownDuc, no ducSure → Đức printed once).

Family scan (gate tat-duc-face, Fold 755x1000; iPad 1180x820 same verdicts):
| act | real Đức nhẹ/vừa/nặng/né | sure | Tốn LIVE | Tốn branch | plaque Tốn LIVE → branch |
|---|---|---|---|---|---|
| Tát (tat) | −2/−4/−7/−2 | −2 | — (FAIL) | Đức 2 | «2 khắc» → «2 khắc · Đức 2» |
| Phạt quỳ | −1 | −1 | Đức 1 | Đức 1 | (shared vừa tier, «Đức 0 đến 1») |
| Hắt nước | −2 ×4 | −2 | Đức 2 | Đức 2 | — |
| Hắt trà | −3 ×4 | −3 | Đức 3 | Đức 3 | — |
| Quạt mực | −4 ×4 | −4 | Đức 4 | Đức 4 | — |
Only Tát was wrong. Extra-Đức mark on the Tát plaque: LIVE only inside the dodge line → branch its own Kèm piece.

Real taps (preload-skip recipe: offline build, every http(s) aborted; staged known lower-rank rival at home, popIdx; tap plaque «Làm nhục · nhẹ» → ✓ Chọn):
- LIVE Fold: plaque Tốn «2 khắc», Mất «… nàng ta né được: Đức −−…»; tap Đức 60→58 (−2) ×2 → face ≠ real.
- Branch Fold: Tốn «2 khắc · Đức 2», Kèm «tay càng nặng Đức ta càng giảm: vừa −−, nặng −−−», Bại «né được: thiện cảm −−, oán ta ++»; tap Đức 60→56 (vừa) = 2 + vừa extra.
- Branch iPad: same rows; taps −2 (nhẹ) and −4 (vừa). LIVE iPad taps −4 ×3 with no Đức in Tốn.
- INFO (not this unit, LIVE = branch): on iPad 1180 the enlarged plaque is narrow (≈100 px text column) and its lower rows run under the frame edge — kit plaque layout, same on LIVE.

## Unit (d) — j92 wdFrame types «Bạc −40» by hand
Real chain (measured): face Tốn = actBac("giahoa",a,t) = econSchemePrice = BAL.actBac.giahoa × econSchemeMul (e.g. 40…90 by target); the tap = jecon wrapper pays (price − base) + wdFrame `ap(a,{bac:-40})` pays the base. With BAL.actBac.giahoa = 40 the totals match by luck; the base is a typed copy of BAL.actBac.giahoa (law 4). NPC plants (jwd92b → wdFrame straight) pay that typed 40 too.
Gate wdframe-bac-face (move the one number to 40 / 55 / 25 as a boot with that BAL would; her f over 8 targets + NPC wdFrame over 4): **LIVE RESULT FAIL 16** (e.g. base 55: face 124 / real 109; NPC 55 / real 40). **Branch + patch RESULT PASS** (all 36 taps face = real). The LIVE build is the mutation (typed 40 back = FAIL 16).
**HELD — overlap:** the fix is a token on **j92.js:306**, the same line review/ev-face-rescan-c rewrites (`ducAdd(a,-4,…)` → `BAL.eff.j92.ducWdFrame`). Per brief I did not edit that line. The patch (applies to LIVE's line AND to -c's line — it only touches the prefix):
```
sed -i '306s/function wdFrame(a,t){ap(a,{bac:-40});/function wdFrame(a,t){ap(a,{bac:-BAL.actBac.giahoa}\/* D-DATA-CD (law 4): the base of the giahoa price (jecon pays the part above it), read from BAL — was a typed −40 *\/);/' dev/build/j92.js
```
Resolution plan (foreman picks): **(1, recommended)** EV-FACE-C-FIX-2 adds this one token on its own line 306 (same file, same line, it already owns it) and runs `node dev/test/wdframe-bac-face.js <its build>` (gate is on review/d-data-cd; cherry-pick the test file or read it from here) → one land, no conflict; **(2)** land -c first, then a D-DATA-CD follow-up commit on review/d-data-cd rebased on LIVE applies the sed + gate PASS.
Family scan (j92 / jwd92b / jwdinv hand-typed stat payments, `(ap|punPlus|ducAdd)(x,{stat:-N` regex):
| line | typed | what | status |
|---|---|---|---|
| j92:306 | bac −40 | giahoa base (her + NPC) | unit (d) — HELD, patch above |
| j92:306 | duc −4 (×2) | giahoa Đức | -c already → BAL.eff.j92.ducWdFrame |
| j92:401 | sung −6 | an NPC loses her own ngự tứ (no face; her path uses BAL.eff.j92.sungWdNtMonth) | out of unit (no face); listed for the one-core lane |

## Gates (branch b8ab0c2a, built offline)
- New gate (c) `dev/test/tat-duc-face.js`: LIVE **FAIL 2** (Fold) / **FAIL 2** (iPad) → branch **PASS** Fold + iPad. Mutations on the branch build: `ACT.tat.c={}` → FAIL 2; extra-Đức piece removed (`tatDucTxt` → no Đức) → FAIL 1.
- New gate (d) `dev/test/wdframe-bac-face.js`: LIVE FAIL 16 → branch+patch PASS (branch alone = LIVE for this unit until the patch lands).
- one-core-guard: PASS (fails 0; inline 2607 ≤ 3592).
- oldsave-r1 (LIVE 66db13f1 build in .tmp/old.html → branch dev/index.html, 3 sizes): RESULT 16 / 16.
- kit-std-scan REPORT_ONLY Fold + iPad: LIVE PASS (23 rules, all 0) = branch PASS (23 rules, all 0) → ≤ LIVE.
- 0 file deletions; `git merge-tree` vs review/ev-face-rescan-b/-c/-d/-e: clean.
- No offline index.html committed (root index.html / assets.json / sw.js restored before commit).
Shots: scratch only (not in git).

## RV-D-33 (reviewer for FOREMAN D, 01/12) — VERDICT: PASS 474bfcfd (unit (c); unit (d) HELD by design, not judged)
PRIORITY #1 CHECK: OD «Tốn exact, Được/Mất marks only» = OD 26/11 ~21:55Z/~22:02Z (OD L2677) | main 4af48caa: jface.js tat `c:{}` (LIVE) — the act itself, nothing else names tatDucTxt / slap.duc in a face | review/* : review/ev-face-rescan-c(-rv32 aa1f478b) touches j92:306 + jcover/jdf/j6/j15/j70, NOT jface.js; review/ld1-bundle-11 2c5f8105 does not touch jface.js | claims: D-DATA-CD only.
KIT CHECK: reuses the act face (ACT.c → fmt → kit Tốn row; AOUT lines → kit Được/Mất/Kèm rows with BAL.mark marks; kit plaque post). No new part, no custom chip/row (dev/kit/KIT_CHECKLIST.md lines touched: none new).
Rules read: START_CORE (18 laws), START_WORKER, START_REVIEWER, OD L2677 (Tốn exact / Được-Mất marks).

**Lander takes: review/d-data-cd-rv33 474bfcfd** = b8ab0c2a + merge of LIVE 4af48caa (07af4e5a) + RV-D-33 gate fix. FF of LIVE (LIVE is ancestor), 3 files +82/−2, 0 deletions.

Checks (built offline, `CTM_IMG_BASE=""`, every http(s) aborted):
| check | LIVE 4af48caa | branch (merged on LIVE) |
|---|---|---|
| tat-duc-face Fold 755x1000 | FAIL 2–3 (Tát Tốn «2 khắc», no Đức) ×4 runs | PASS ×11 runs |
| tat-duc-face iPad 1180x820 | FAIL 2 | PASS ×3 |
| tat-duc-face on branch + -c lander rv32 aa1f478b | — | PASS Fold + iPad, Tốn «2 khắc·Đức 2» (Đức printed ONCE with -c actCSee) |
| my mutations on branch | — | `ACT.tat.c={}` FAIL 2 · `c={duc:BAL.slap.duc[2]}` (wrong sure) FAIL 2 · tatDucTxt without Đức FAIL 1 (C) · BAL.slap.duc[1]=−3 with c from BAL → PASS (face follows BAL, law 4) |
| real taps «Làm nhục · nhẹ» → ✓ Chọn | Fold −2,−2; iPad −7,−2; Tốn «2 khắc» (face ≠ real) | Fold −2,−2; iPad −2,−4; Tốn «2 khắc · Đức 2», Mất «… tay càng nặng Đức ta càng giảm: vừa −−, nặng −−−, nàng ta né được: thiện cảm −−, oán ta ++» |
| locked Tát (same rank) plaque | marks only | marks only (no raw number from the new x text) |
| one-core-guard | — | PASS (fails 0, inline 2607 ≤ 3592) |
| oldsave-r1 (LIVE dev/index in .tmp/old.html) | — | RESULT 16 / 16 |
| kit-std-scan REPORT_ONLY Fold+iPad | PASS, X01–X23 all 0 | PASS, X01–X23 all 0 (= LIVE) |
| deletions | — | 0 |
| merge-tree b8ab0c2a and 474bfcfd vs LIVE / ld1-bundle-11 2c5f8105 / ev-face-rescan-c 4e9c963c / -c-rv32 aa1f478b | — | all clean (INFO: 474bfcfd vs raw -c 4e9c963c conflicts in dev/kit/KIT_REQUESTS.md only because LIVE 4af48caa itself conflicts with raw -c there; the lander -c-rv32 is clean) |

Laws: law 3/6/11 — face = real on every tier (nhẹ −2 = Tốn; vừa −4 / nặng −7 = Tốn 2 + Kèm/Mất mark −− / −−−) and on the dodge (−2 = Tốn; dodge line no longer doubles Đức) ✓. OD L2677 — Tốn exact «Đức 2», extra only as marks ✓. Law 4 — c, tatDucTxt, AOUT read BAL.slap.duc / missRel; no typed number ✓. Law 7 / VANPHONG — «tay càng nặng Đức ta càng giảm: vừa −−, nặng −−−», no %, odds word «Rất vững» ✓. Law 9 KIT-FIRST — no new part ✓. Side readers of ACT.c.duc checked: covOwnDuc (tat already in BAL cover.ownDuc → no double take), ducWarnTxt (now warns correctly), ducDeedList (Tát now listed −2, correct), cardCost/canPay (deck cards only, not ACT) — no side effect.
Law 1/11 — my own family scan (different method from the worker's: every act in BAL.df.person ∪ inPerson ∪ LK_ACT = 25 acts, f run at tier 1..3 × Math.random low/high so win AND fail branches run, real Đức vs fmt(c)): LIVE 1 real mismatch = Tát; branch 0 real mismatches. Scan artefacts only: pond/kframe/ksab (no child staged → f returns actNone before paying; with a child they pay exactly c.duc, j8:209/214/217), tieuhuy (Đức is a GAIN +1/+2, belongs to Được not Tốn). Nothing else in the family is wrong.

RV-D-33 fix on the branch (gate only): tat-duc-face gave a FALSE FAIL 1 on the branch ~1/8 runs — the shared «Làm nhục · vừa» plaque sometimes carries only talk acts (Phạt quỳ off it when fxAuth fails), and the gate pinned that plaque's «1 khắc» on Phạt quỳ. Now B/C are judged only when the plaque carries the act's own AOUT win words; Tát must still be read on its own plaque (else FAIL). After the fix: 11/11 branch runs PASS, LIVE still FAIL.

Unit (d) HELD (by design, overlaps -c j92:306): `dev/test/wdframe-bac-face.js` is a standalone script, wired into NO runner (git grep: only its own file) → INFO only, not in the PASS set. INFO run on 474bfcfd: RESULT FAIL 16 (expected until the one-token patch lands; at today's BAL.actBac.giahoa=40 face = real, the fail is only under a moved BAL). Not failed for being held.

INFO items — family verdict:
1. iPad 1180 enlarged plaque cut (lower rows under the frame edge; Fold too, the Mất row runs under the bottom bar) — kit plaque layout, LIVE identical (shots compared) → NOT this unit's family (kit, Foreman B / kit keeper).
2. j92:401 NPC `sung −6` typed, no face — law 4 one-core, a different family (j92 NPC stat payments, unit (d) / one-core lane) → NOT this unit's family (this unit = in-person act Tốn faces).
3. «thiện cảm 0» zero piece on dodge / vừa lines (LIVE same) — kit K-HINT-WINLOSS («a 0 piece = no piece», KIT READY b93a382a) → not this unit.
4. Note for law 2 (pre-existing, not this unit): the slap tier is a draw inside the «nhẹ» door plaque (jdf:90 slapTierOf / slapNpcTier), so a «Làm nhục · nhẹ» tap can land vừa/nặng; the new Kèm mark now tells it honestly. Whether the door tier should bound the slap tier is a design question for the foreman, not a fault of this unit.
Shots: scratch only (not in git, not on CDN).

## D-DATA-D
PRIORITY #1 CHECK: OD 3 hits «giá họa/giahoa» (none about the base price) | main origin/main 4af48caa j92:306 still `ap(a,{bac:-40})`; act c: already `-BAL.actBac.giahoa` (j92:356) | review/* review/d-data-cd b8ab0c2a (gate + patch, HELD), review/ev-face-rescan-c-rv32 aa1f478b (owns j92:306 Đức token); no review/d-data-d before | claims none for D-DATA-D (FOREMAN_D_STATUS 19:11Z opened this session).
KIT CHECK: no UI touched (one data token); kit-std-scan REPORT_ONLY run below.
**review/d-data-d dfd25a49** (on review/ev-face-rescan-c-rv32 aa1f478b = ld1-bundle-11 + -c, RV-D-32 PASS; 2 files +26/−1, 0 deletions):
- j92.js:306 `wdFrame`: `ap(a,{bac:-40})` → `ap(a,{bac:-BAL.actBac.giahoa})` (the sed from §Unit (d), applied verbatim on -c's line; -c's `BAL.eff.j92.ducWdFrame` untouched).
- dev/test/wdframe-bac-face.js cherry-picked from review/d-data-cd b8ab0c2a (gate file only, unchanged).

Gates (offline builds, CTM_IMG_BASE=""):
| gate | LIVE 4af48caa | branch dfd25a49 |
|---|---|---|
| wdframe-bac-face | **FAIL 16** (base 55: face 124 / real 109 …; base 25: face 56 / real 71 …) | **PASS** (all taps face = real) |
| one-core-guard | — | PASS (fails 0; inline 2605 ≤ 3592) |
| oldsave-r1 (old = LIVE build) | — | 16 / 16 |
| kit-std-scan REPORT_ONLY Fold+iPad | PASS | PASS (= LIVE) |
| rcv-sab-face | — | PASS |
Mutation: the LIVE build is the mutation (typed 40 back = FAIL 16). No offline index.html / assets.json / sw.js committed.

Law 1 family scan (`(ap|punPlus|ducAdd)(x,{stat:-N` over j92.js, jwd92b.js, jwdinv.js after the fix):
| line | typed | wd frame? | face? | status |
|---|---|---|---|---|
| j92:306 | bac −40 | yes (giahoa) | yes (Tốn) | FIXED → BAL.actBac.giahoa |
| j92:401 | sung −6 (punPlus, NPC loses own ngự tứ and is told on) | no (wdNtLost NPC branch) | no (news line prints no number) | NOTED, not changed: her twin path uses BAL.eff.j92.sungWdNtMonth = −10 (j92:398/408), so NPC −6 vs her −10 is a two-way (law 1) + one-core (law 4) gap; changing it changes NPC mechanics → foreman / law 16 call |
No other hand-typed stat payment in the wd files. Outside the wd family (INFO for the one-core lane, not touched): j28:112 sung −2, j54:103/104/106/117/129, j71:95 bac −20, j8:348 sung −20, jbal2:69 bac −20, jpet:90–92.

## RV-D-36 (review of review/d-data-d dfd25a49, base review/ev-face-rescan-c-rv32 aa1f478b)
PRIORITY #1 CHECK: OD «giá họa/giahoa» 3 hits, none on the base price | main origin/main e3831aa9 j92:306 still `ap(a,{bac:-40})` | review/* review/d-data-cd b8ab0c2a (gate source), review/ev-face-rescan-c-rv32 aa1f478b (base, -c Đức token kept), review/ld1-bundle-12 1ed6136f (contains aa1f478b); no other branch touches wdFrame or jpet petWrapAct cost | claims: FOREMAN_D_STATUS, RV-D-36 = this session.
KIT CHECK: no UI touched (a data token + a test file). kit-std-scan REPORT_ONLY SUBS=0 Fold+iPad: branch 0 on all 23 rules = LIVE e3831aa9 0.
Builds: offline (CTM_IMG_BASE="") branch dfd25a49 + LIVE e3831aa9; every http(s) aborted.

**VERDICT: FAIL 1** — the unit's own line is right; one same-kind sibling (law 11 / law 3+4) was left as INFO.

What PASSES (checked myself):
| check | LIVE e3831aa9 | branch dfd25a49 |
|---|---|---|
| wdframe-bac-face (gate) | FAIL 16 | PASS (24 taps, her + NPC, base 40/55/25) |
| my mutation: wdFrame pays `round(BAL.actBac.giahoa*1.1)` | — | gate FAIL 24 (caught) |
| one-core-guard | PASS inline 2607 | PASS fails 0, inline 2605 ≤ 3592 |
| oldsave-r1 (old = LIVE build) | — | 16 / 16 |
| kit-std-scan REPORT_ONLY Fold+iPad | 0 ×23 rules | 0 ×23 rules (= LIVE) |
| rcv-sab-face | — | PASS ×2 alone (one run under 4 parallel browsers gave FAIL 3 «blockf card row absent» — load flake, not giahoa; rerun alone PASS twice) |
| diff | — | 2 files +26/−1 (the one replaced line), 0 removals |
| merge-tree onto review/ld1-bundle-12 1ed6136f | — | clean (tree c76b74ce), base aa1f478b already in ld1-12 |

Law 6/11 «face = real cost in every state» for giahoa (analysis + probes): jecon's wrapper pays `econSchemePrice − c0` (c0 = `-BAL.actBac.giahoa`, copied at load; my grep: BAL.actBac is never written at runtime), wdFrame now pays `BAL.actBac.giahoa` → total = econSchemePrice exactly; the rank / guard multiplier (econSchemeMul) and her frozen card price (jtamco ECON_PRFZ) live only in the jecon part, so they stay exact; the road's Tâm cơ / hire are paid separately by econRoadPay; the j95c motive veto refunds the jecon part and wdFrame is never reached (base unpaid) → 0 for nothing. Own probes (scratch, not committed):
- her REAL road card (PEND.roadpick option → go() → econRoadGo → doAct → runAct; a sent servant's deed landed with ptTick): every tap whose act ran to the end matched — 7/7 (Làm như thường 82/88 incl. sent-servant landing, Hao tâm cơ 84/90, Thuê người 118/122/122 = price + hire). Taps that did not finish in the harness (doAct gate for targets beyond the first 3, deed not landed) charged 0 or only the hire — never a wrong amount. DOM-level: the handler driven is the real card option `go()` (no offline-hang plaque involved, so no Fold/iPad real-tap needed).
- NPC (law 1) through ACT.giahoa.f with the road forced: plain 40/44/48/52 and hire 60/64/68/82 = econSchemePrice (+hire) — 6/6 PASS on branch.
- INFO (pre-existing, not this unit): the jwd92b monthly plant calls wdFrame directly, so that NPC pays only the base 40 while her (and the NPC ACT path) pay the target-priced price; its ok() checks bạc ≥ the priced amount. Two-way gap of the price multiplier, no face involved — for the foreman's one-core / two-way queue.

FAIL 1 (law 11 «fix the whole group» + law 3 face exact + law 4) — jpet.js:91, the SAME kind as j92:306 (a target-priced scheme whose pay path types its base by hand), left as INFO in §D-DATA-D:
`petWrapAct("slowpoison",a=>{…ap(a,{bac:-40})})` — when her pet sniffs the food (petSniff), the jpet wrapper (loads after jecon: assemble index jecon 171, jpet 195 → it is the OUTER wrapper) returns before jecon's f, so only the typed 40 is paid. Probe (branch, petSniff forced, ACT.slowpoison.f(S,t)): face actBac("slowpoison",S,t) 94 / 78 / 68 / 62 / 62 → real 40 / 40 / 40 / 40 / 40 (5/5 mismatch). If BAL.actBac.slowpoison moves, even the base drifts.
Fix: let the cost get the target (`A0.f=function(a,t){…if(m){cost(a,t);return m}…}`) and pay `ap(a,{bac:-actBac("slowpoison",a,t)})` (the face price, frozen price included); same file family, law 4 only (values equal today): jpet:90 `{duc:-10}` → `{duc:-BAL.actDuc.poison}` (probe: poison face 10 = real 10), jpet:92 `{duc:-20}` → `{duc:BAL.eff.j8.kpoisonCost}`. Extend wdframe-bac-face (or a sibling gate) with the sniffed slowpoison: her + NPC, real == actBac face, and BAL.actBac.slowpoison moved 40/55/25. Rescan with a pattern that catches any `ap(x,{stat:-<literal>})` inside an ACT f / wrapper of a priced act (my scan: wd files clean except j92:401; jpet:90–92 are the only act-pay wrappers with literals; j14:85 / j42:310 / j54 / j71 / jts:380 are not act prices — INFO, as §D-DATA-D lists).

j92:401 facts (confirmed, not in this unit): NPC branch of wdNtLost pays `punPlus(p,{sung:-6},…)` typed, while her twin path (j92:398 hidden-loss caught) pays `BAL.eff.j92.sungWdNtMonth` = −10 (jbaleff:56) → law 1 + law 4 gap, a mechanics change for the foreman (law 16).

## D-DATA-D-FIX (RV-D-36 FAIL 1 — jpet sniffed-scheme pay path; worker session_01964izDnun1tMBb3tziGgcs)
PRIORITY #1 CHECK: OD — no hit on «petWrapAct / đánh hơi» pay | main origin/main e3831aa9 jpet.js:90–92 typed `{duc:-10}` / `{bac:-40}` / `{duc:-20}` (same as base) | review/* review/d-data-d dfd25a49 (this unit's base), no other branch touches petWrapAct / jpet:89–92 | claims: none before this row (CLAIMS row added now); FOREMAN_D_STATUS 19:45Z opened this seat.
KIT CHECK: no UI touched (a pay line + a test + a scan). kit-std-scan REPORT_ONLY SUBS=0 Fold+iPad: branch 0 on all 23 rules = LIVE e3831aa9 0 (diff of the per-rule table: identical).

**review/d-data-d bd7300aa** (on dfd25a49; 3 files +86/−4 — the 4 replaced jpet lines, no file / function removed):
- jpet.js:89 `petWrapAct`: the cost gets the target — `if(m){cost(a,t);return m}`.
- jpet.js:91 «Hạ độc dần»: `ap(a,{bac:-40})` → `ap(a,{bac:-actBac("slowpoison",a,t)})` (= jecon econSchemePrice: base × rank/guard mul; her frozen price lives in the same price).
- jpet.js:90 «Hạ độc» — **a second gap of the same kind found by the scan**: poison carries a bạc price too (jbal2:121 thạch tín `c.bac=-BAL.poisonBac`, which jecon then prices by target); the sniff path paid **0 bạc** (face 40/31/26 …). Now `ap(a,{bac:-actBac("poison",a,t),duc:-BAL.actDuc.poison})`.
- jpet.js:92 «Hạ độc con nàng»: `{duc:-20}` → `{duc:BAL.eff.j8.kpoisonCost}` (law 4; values equal today).

Law 11 family scan — `python3 dev/measure/act-wrap-cost-scan.py` (every ACT f-wrapper in dev/build, function / arrow form, its load order vs jecon, typed `ap|punPlus|ducAdd(x,{stat:-N})` in the wrapper line + 3 lines, + any `*Wrap*("k",…)` helper caller). Before → after:
| wrapper | order | short-circuits f0? | typed pay before | after |
|---|---|---|---|---|
| jpet:90 poison (petWrapAct) | outer | yes (sniff) | Đức −10 typed, bạc 0 (face has thạch tín bạc) | bạc actBac + Đức BAL.actDuc.poison |
| jpet:91 slowpoison | outer | yes | bạc −40 typed | bạc actBac (face) |
| jpet:92 kpoison | outer | yes | Đức −20 typed | BAL.eff.j8.kpoisonCost |
| jaccw:98 accuse deferral, jcharge:224/235/295, jdress:100, jwd92b:23/25 (cooldown → "") | outer / inner | yes | none (accuse/xx/vp/frame pay nothing on the skip; accuse pays via econPayWin) | — |
| jwhy:45 spy (replaces f) | outer | — | none (already `actBac("spy",a,t)`) | — |
| jaudit:269/273, jshelf:309, jpres:136, jslap:131, jdh:164, jkharm:68, jworld2:311, j11, j51, j53, j70, j78, j85, jface (pass-through) | — | no | none | — |
Scan after the fix: TYPED-IN-WRAPPER 0 for the jpet helpers (the scan counts the jpet:89 window as the 3 helper lines below it — same 3 lines).

NEW gate `dev/test/petsniff-cost-face.js` (sibling of wdframe-bac-face; petSniff forced, offline build, http(s) aborted):
(A) ACT.f taps, her (S → 5 rivals) + NPC (rival → her + 2 rivals), BAL moved 3 ways per act as a boot would (BAL.actBac.slowpoison 40/55/25; BAL.actDuc.poison 10/14/6 + BAL.poisonBac 20/30/10, jecon __c0 and jbal2's load copy of c.duc follow; BAL.eff.j8.kpoisonCost −20/−28/−12): real bạc == actBac(k,a,t), real Đức == −c.duc; an NPC's hire / Tâm cơ road (jtamco econRoadPay) is measured and set apart (10 rows paid a road: 10/20, act part still = face).
(B) runAct taps by her, face = the card printer `actCSee(k, actCAt(k,a,t))` (incl. the jtruth/jcover deed-hook Đức 8 on slowpoison, paid at runAct level outside the wrapper): real bạc + Đức == face. Taps whose act never reached f in the harness are listed as INFO and need ≥2 run per act.
| gate | LIVE e3831aa9 | branch bd7300aa |
|---|---|---|
| petsniff-cost-face (84 taps) | **FAIL 72** (slowpoison 28/28, poison 28/28, kpoison 16/28 at moved BAL) | **PASS** ×3 runs |
| mutation: jpet slowpoison pays `BAL.actBac.slowpoison` (base only), in the built page | — | **FAIL 24** (slowpoison 24/27) |
| wdframe-bac-face | (FAIL 16 per §RV-D-36) | PASS |
| one-core-guard | — | PASS fails 0, inline 2602 ≤ 3592 |
| oldsave-r1 (old = LIVE build in .tmp/old.html) | — | 16 ok / 0 FAIL |
| kit-std-scan REPORT_ONLY SUBS=0 Fold+iPad | 0 ×23 | 0 ×23 (= LIVE) |
| rcv-sab-face (run alone) | — | PASS, page errors 0 |
Real card (DOM, Fold 755×1000 + iPad 1180×820, preload-skip recipe of ev-face-rescan-c-rv26 §HANDOVER): `sgAsk({j:"act",v,k:"slowpoison"})` plaque «Việc khó xử» shows «Tự ra tay: Thời cơ — Tốn Bạc 82 · Đức 8» (Fold, Hoàng hậu target) / «Bạc 94 · Đức 8» (iPad) = actCSee(actCAt) = what gate (B) proves the sniffed tap takes. The ✓ on «Thời cơ» defers the deed (no pay lands in the harness), so the pay itself is proven at runAct (B). Shots scratch only.
Not committed: offline index.html / assets.json / sw.js (restored before commit).

INFO (pre-existing, not changed; foreman queue):
- poison with Hạc đỉnh hồng in the chest: jbal2:123 skips the 20 thạch tín bạc, but the face (jecon c.bac getter) still shows the full price → the un-sniffed tap pays face − BAL.poisonBac. The sniffed tap now pays the face. A face rule for «has Hạc đỉnh hồng» is a design call (items-never-free rule, ITEMS_EARNED #15).
- jbal2:121 `P.c=Object.assign({},P.c,…)` flattens poison's `get duc()` to the load value (a runtime BAL change no longer reaches the face; a boot does). Law 4 note only.
- Left as ordered (FOR MAIN): jwd92b NPC monthly plant (base only), j92:401 NPC sung −6.

## RV-D-36 delta (review of review/d-data-d bd7300aa = D-DATA-D-FIX on dfd25a49)
PRIORITY #1 CHECK: OD no hit on petWrapAct / sniffed pay | main origin/main e3831aa9 jpet:90–92 typed (act-wrap-cost-scan on LIVE: TYPED-IN-WRAPPER 4) | review/* review/d-data-d only; review/ld1-bundle-12b 9a6f188c holds aa1f478b + d-data-cd (wdframe-bac-face.js already there) | claims D-DATA-D-FIX DONE (FOREMAN_D_STATUS c7).
KIT CHECK: no UI touched. kit-std-scan REPORT_ONLY SUBS=0 Fold+iPad: branch 0 ×23 rules = LIVE.

**VERDICT: PASS — lander sha review/d-data-d-rv36 46f2d6ba** (= review/ld1-bundle-12b 9a6f188c + merge of review/d-data-d bd7300aa, clean, FF from 12b; source only: 4 files +87/−5 (the 5 replaced lines j92:306 + jpet:89–92), 0 files / functions removed; LD-1 rebuilds index.html/sw.js + CHANGE line as usual).

| check | LIVE e3831aa9 | branch bd7300aa | merged 46f2d6ba (built offline) |
|---|---|---|---|
| petsniff-cost-face | FAIL 70 | PASS | PASS |
| my mutation A: sniffed poison Đức typed `-10` | — | FAIL 16 | — |
| my mutation B: sniffed kpoison Đức typed `-20` | — | FAIL 16 | — |
| act-wrap-cost-scan.py (rerun) | TYPED-IN-WRAPPER 4 (jpet:89–92) | 0 | — |
| my famscan (literal stat pays, j92/jwd*/jpet) | — | only j92:401 (known, FOR MAIN) | — |
| wdframe-bac-face | FAIL 16 | PASS | PASS |
| one-core-guard | inline 2607 | PASS, inline 2602 ≤ 3592 | PASS |
| oldsave-r1 (old = LIVE build) | — | 16 / 16 | — |
| kit-std-scan REPORT_ONLY | 0 ×23 | 0 ×23 | — |
| rcv-sab-face (alone) | — | PASS | — |
| merge-tree onto ld1-bundle-12b 9a6f188c | — | clean | — |

Law 11 vs law 16 (scope widening): sniffed «Hạ độc» now pays bạc `actBac("poison",a,t)` (was 0) — this is law 11/3, NOT a mechanic change: the card face already shows that bạc (jbal2 thạch tín price, priced by jecon), and the un-sniffed tap already pays it. My probe on the branch, same targets: un-sniffed poison bạc 42/36/33/31 = face, sniffed 45/39/36/31 = face (Đức 10 both) — sniffed and un-sniffed now pay the same face. «Hạ độc con nàng» → BAL.eff.j8.kpoisonCost and poison Đức → BAL.actDuc.poison are law 4 only (same values today).
Own probes: sniffed slowpoison face 88/68/62/56/56 = real (was 94/78/68/62 → 40 at dfd25a49). Card = tap, Fold 755×1000 + iPad 1180×820: the real card builder `mkP("sgpick",{j:"act",v,k})` (the «Tự ra tay: Thời cơ» option text, which prints fmt(actCSee(actCAt))) vs the sniffed ACT.f bạc: slowpoison 82/70 + 76/56, poison 41/35 + 38/28 — 8/8 card = actCSee = real. The painted plaque was not tapped (day-1 overlays cover it in the offline harness; the ✓ defers the deed — the worker's DOM shots «Tốn Bạc 82 · Đức 8» / «94 · Đức 8» stand); the option object is the one the plaque renders.
INFO (worker's, agreed, not this unit): poison with Hạc đỉnh hồng — un-sniffed pays face − BAL.poisonBac while the face shows the full price (now the sniffed tap pays the face); jbal2:121 flattens poison's Đức getter. FOR MAIN (unchanged): jwd92b monthly plant pays base only; j92:401 NPC sung −6 vs her −10.
