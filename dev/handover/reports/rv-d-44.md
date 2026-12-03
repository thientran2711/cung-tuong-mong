# RV-D-44 — review of review/d-spy-empty 93424ee5 (base LIVE 052e8a4f)
Reviewer RV-D-44 (session_01964izDvJH5qgYYnR3TzcEp) · Foreman D c5 session_01964izEhtBciGHUWyQGiF6W · 03/12.
PRIORITY #1 CHECK: OD none new (parked RV-D-40 §37) | main 052e8a4f j78.js:136 dead ACT.spy.f wrapper (jwhy.js:45 A0.f=spyActF, assemble order j78 < jwhy) | review/* svtouch-spylearn* (B, other topic) | claims: D-SPY-EMPTY seat only.
KIT CHECK: text only — reuses existing rows/chips/AOUT/G70/pbtn lines; no frame, kit part, CSS or size touched (diff = 15 dev/build/*.js text/logic lines + 2 test files). kit-std-scan not run (no UI change).
START_CTX ≈ 3 %.

## VERDICT
**FAIL 93424ee5** (player-visible code comments, item 1 below) → **fixed by the reviewer: PASS review/d-spy-empty-rv44 89b80e93** (= 93424ee5 + 1 small commit, descends LIVE 052e8a4f). Land 89b80e93, not 93424ee5.

### 1. FAIL found (law 3 / law 7 wording, VANPHONG): code comments printed to the player
The worker wrote `/* D-SPY-EMPTY … */` INSIDE the template literal in 4 lines, so the player saw the comment text. Runtime (branch build, Fold):
- AOUT.spy (j17:87) → «chứng cứ +1 nếu tìm ra/* D-SPY-EMPTY law 3 / 6a: spyFind adds it only when she did a wrong */, Tâm cơ +1»
- jaudit:111 «spy» preview → «… nếu tìm ra/* D-SPY-EMPTY */, Tâm cơ +1»
- jecon:214 AOUT.spyk → «nắm thêm một chứng cứ nếu tìm ra/* D-SPY-EMPTY */, Tâm cơ 0»
- jagknow:264 «Nghe ngóng cho chủ» → «… nếu nàng từng làm điều sai/* D-SPY-EMPTY: srvTellNow adds it only under the deed cap */, Chủ tin +5 …»
Neither the worker's scan nor spy-empty.js caught it (they test the gain words, not the rest of the line).
**Fix (89b80e93):** the 4 comments moved outside the closing backtick (text otherwise byte-identical); spy-empty-scan.py now flags such a line as `LEAK` (FAIL).
Whole family (law 11): a JS lexer scan for `/*` inside any template literal over all dev/build/j*.js — branch 93424ee5 = LIVE + exactly these 4 new hits; 89b80e93 = LIVE (0 new). Scan mutation proof: the new scan on the 93424ee5 files → 5 LEAK rows (j17, jagknow, jaudit, jecon ×2); on 89b80e93 → 0.
After fix (runtime): AOUT.spy «chứng cứ +1 nếu tìm ra, Tâm cơ +1»; spyk «nắm thêm một chứng cứ nếu tìm ra, Tâm cơ 0»; jaudit «chứng cứ +1 nếu tìm ra, Tâm cơ +1»; knSrv «… chủ nắm 1 chứng cứ nếu nàng từng làm điều sai, Chủ tin +5 · công lao +1».

### 2. Checks (a)–(i), checked independently
- (a) law 3: j14 search now prints evA's real return (nE; nothing when 0); j10 friend-tale line only when nf>0 with nf; j22 note only when nP>0. All other «GATED» after-rows print a constant gated on a truthy evA — every such constant is 1 in BAL (j9.evOverhear, j10.evServMonth_2, jecon.evF, jwhy.evSpyMaidRun, jtruth.evN, jstip.evN, j92.evWdFrame_2 = 1), so printed = added. 13 previews carry «nếu tìm ra / nếu nàng (chủ) từng làm điều sai» — honest (spyFind / j78maidSpy / srvTellNow / evA add only under a real deed). Lost Dò la (player) now names the measured change: «(Người của Quý phi X bắt gặp kẻ rình rập: nàng quý ngươi -8, oán ngươi +4.)» / «… oán ngươi không đổi» (affGot/oanGot around the one relAdd). PASS.
- (b) law 6a: no evidence text without an add; GUILTY control still names «thêm một chứng cứ» when 1 was added. PASS.
- (c) law 1: NPC→NPC / NPC→player spy roads run the same spyActF/spyFind/spyk/SOC.spy as the player (jtwoway:98 SOC.spy → runAct spyk); NPC lost branch keeps the same relAdd(a,t,BAL.eff.j8.f), only the player-facing sentence differs (the NPC line never had numbers; same as the old wrapper, which was a===S only). PASS.
- (d) law 4: jhouse typed 5 → BAL.eff.j78.j78maidFail (=5, the value j78maidFail really adds via oanAdd); no BAL file changed; one-core-guard PASS (inlineNow 2331 = baseline, fails 0). PASS.
- (e) j78:136 wrapper truly dead on LIVE: only wrapper of ACT.spy.f; jwhy (assemble later) sets A0.f=spyActF; nothing re-wraps after. Runtime proof on the LIVE build: lost Dò la prints «… bị phát hiện. (sai người đi)» with no wrapper line. The wrapper only appended text (no state change), so no effect lost; spyActF calls relAdd once in each branch (no double apply), same magnitude BAL.eff.j8.f. PASS.
- (f) law 11: worker scan run myself → rows 51 · FAIL 0 (branch). Extra grep of spy/dò la/nghe lén/tai mắt evidence texts found no other unguarded line beyond the scan's rows; found the comment leak family instead (item 1).
- (g) dev/test/spy-empty.js (file:// load, Fold 755x1000): 93424ee5 PASS ×3; 89b80e93 PASS ×3; LIVE 052e8a4f FAIL 3 (lost Dò la names no change; search «chứng cứ +2, added 0») = mutation proof. one-core-guard PASS. Page errors 0 on Fold 755x1000 + iPad 1180x820 (branch and LIVE). Core gates: see §3.
- (h) no UI/kit/size change: diff has no CSS, frame, kit or size line; only words inside existing rows (a few words longer). PASS.
- (i) VANPHONG: «nếu tìm ra», «nếu nàng từng làm điều sai», «nếu chủ từng làm điều sai», «oán ngươi không đổi» — cổ trang, no %. PASS after item 1.
Note: the test's «seeded» Math.random still gives a different court per run (the init script is overwritten or seeded too late); harmless to the verdict (PASS every run), noted for the test owner.

### 3. Core gates (coregates.sh on 89b80e93 build, LIVE 052e8a4f)
`bash dev/tools/coregates.sh <89b80e93 build> 052e8a4f` (offline build CTM_IMG_BASE="", 1634 s): G1 one-core-guard PASS (inlineNow 2331 = baseline) · G2 rules-one-source PASS (bad [], old save ok) · G3 kit-conform: floats none (not in fails) · G4 hooks PASS except 3, all NOT from this branch: 70-manifest-guard = network (agent proxy 403, no host access from this box); 80-dialog-fixed 2 FAIL (#80 event picture, images offline) = the SAME 2 FAIL on the LIVE 052e8a4f build run the same way; 94-q-softlock = the test crashes on file:// on BOTH LIVE and branch (needs the gate's own server; a local server was refused by the permission classifier here). G4 button-crawl PASS (0 faults), coop-one-world PASS, dead-card ok · G5 n/a.
quickcheck.sh full run not done (step 1 needs a committed build; landers rebuild — same as every D unit). Equal to LIVE on every gate that ran; the landing quickcheck covers manifest-guard + q-softlock with network/server.

### 4. Follow-ups (not in this unit, not blocking)
- jaudit «spy» miss preview `pvRel` says «oán ta +5» while the real lost Dò la often gives +4 or «không đổi» (oán pacing) — law 3 preview-vs-result; for the oán-pace owner (also noted by the worker).
- AOUT.spyk prints «Tâm cơ 0» when spSee gives 0 (pre-existing, LIVE same) — a zero gain should not be listed (law 3).
- jopic.js:585 kit sample row still types «thiện cảm +6» / «thiện cảm -5» (kit sample page, pre-existing).
- jdress.js:62 regex no longer matches the spyPick row (worker's note; UI-size unit).
Shots: scratch only, none in git/CDN.
