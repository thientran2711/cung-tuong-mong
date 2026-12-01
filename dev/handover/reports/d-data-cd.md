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
