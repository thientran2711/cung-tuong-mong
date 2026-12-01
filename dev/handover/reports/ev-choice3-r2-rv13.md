# RV-D-13 — DELTA review of review/ev-choice3-r2 21c711f6 (EV-CHOICE3-5) vs RV-D-10 FAIL #1 — verdict: **RV PASS 21c711f6**

PRIORITY #1 CHECK: OD law 3 (gain-and-loss: the result after the tap names exactly what changed) | main LIVE 482f9c25 (jev3 not on LIVE; j70thr is) | review/ev-choice3-r2 21c711f6 (prior FAIL reports: ev-choice3-r2-rv10.md, rv7, ev-choice3-rvd.md / RV-D-2) | claims: RV-D-10 archived, none other on this sha; EV-POP-CLAMP (Foreman D c4) owns the pre-existing j1/j67 label faults.
KIT CHECK: reuses kopt / kopinfo Tốn·Thành·Mất / kitPick plaques (KIT §98.1) / kpk-gob ✓ / oddsChip / kitStatFx labels (jstatfx, untouched). The branch adds no CSS, frame or chip. Checklist: dev/kit/KIT_CHECKLIST.md.
Reviewer RV-D-13 (session_01964izFpAyvBx4gv1cMGGqj) for FOREMAN D c4 session_01964izFdVJRm2vBKhDEMHT8. Branch NOT changed. Shots were kept in scratch outside the repo only (none in git, none on the CDN) and deleted afterwards.

## Branch shape
- 21c711f6 is an FF of LIVE 482f9c25: ahead 20, behind 0. 9 files, **0 file deletions** (`--diff-filter=D` empty). The 5 deleted lines in `--shortstat` are replaced lines: assemble.py list +jev3, j3 showModal hook, and in index.html the CTM_BI/BUILD lines plus the showModal line.
- Committed index.html = sources: every line over 40 chars of jev3 / j3 / j1 / jstatfx / j67 / jbal2 / jrest is found in index.html and in a fresh `assemble.py` dev/index.html (0 missing).
- jev3 delta since 872e6907: only `EV3_MUTE` / `ev3Mute` + the popNum wrap + 2 call sites (10 diff lines). The rest of 872e6907..21c711f6 is the LIVE merge.

## RV-D-10 #1 (after-tap labels, «Dò la» rich double / poor phantom): **FIXED**
Code: jev3.js:63–64 `ev3Mute(n,fn)` swallows only the act's own Bạc labels up to the n that jev3 covered, once, and then lets every other label fly. It is used on both covers: jev3.js:69 `ev3Name` (rich: the fx label is the one label) and jev3.js:47 `ev3Twin` cb path (twin: Bạc moves 0, so no Bạc label). Law 11 family: `ev3bac` has exactly one setter (jev3.js:111 «Dò la» getter = actBac("spy")), and both of its covers are muted. popNum is the only path: j8 spy `ap(a,{bac:-BAL.actBac.spy})` charges first, so the mute is spent on the price and later Bạc labels (if any) still fly.

**Real taps, own probe (independent of the worker's queue hook):** tap2 copy + MutationObserver on drawn `.ksfl` labels, `__bot=0`, mouse tap on the tier, then kit ✓; waits for the KSF queue to drain; j70thr Fold 755x1000 + iPad 1180x820; 2 probe runs + the unmodified tap2 = 3 lives per device:

| run | device | purse | face (before) | real Δ | labels DRAWN on screen |
|---|---|---|---|---|---|
| tap2 | Fold | rich / poor | Tốn Bạc 28 / Tốn Sức 20 «không dùng bạc» | Bạc −28 / Sức −20, Bạc 0 | Bạc −28, Hoàng hậu thiện cảm −3 / Sức −20, Tâm cơ +1 (queued) |
| tap2 | iPad | rich / poor | Tốn Bạc 32 / Tốn Sức 20 | Bạc −32 / Sức −20 | Bạc −32 … / Sức −20 (queued) |
| pr1 | Fold | rich / poor | Tốn Bạc 31 / Sức 20 | Bạc −31 / Sức −20 | **Bạc −31**, Hoàng hậu → ta: thiện cảm −3 / **Sức −20** |
| pr1 | iPad | rich / poor | Tốn Bạc 31 / Sức 20 | Bạc −31 / Sức −20 | **Bạc −31**, Tâm cơ +1 / **Sức −20**, Tâm cơ +1 |
| pr2 | Fold | rich / poor | Tốn Bạc 29 / Sức 20 | Bạc −29 / Sức −20 | **Bạc −29**, Hoàng hậu → ta: thiện cảm −8 / **Sức −20**, Tâm cơ +1 |
| pr2 | iPad | rich / poor | Tốn Bạc 31 / Sức 20 | Bạc −31 / Sức −20 | **Bạc −31**, Tâm cơ +1 / **Sức −20**, Tâm cơ +1 |

Every other j70thr tier also drew exactly its change: «Tránh mặt» Danh −1, «Xin Thái hậu che chở» Bạc −20 / twin Sức −15 (+ Thái hậu thiện cảm −3 where it fell). No double label, no phantom Bạc, no pending queue left. Looked at 3× per device (face → label in flight → after): Fold rich «Bạc −29» chip over the HUD, purse 99999→99970, one label; Fold poor «Sức −20», Sức 80→60, Bạc 0, no Bạc chip; iPad rich «Bạc −31» one chip; iPad poor «Sức −20», Bạc stays 0.

**New check «labels flown == real Δ» with `__bot=0`:**
- 872e6907 + the 21c711f6 tap2 / scan: tap2 j70thr **FAILED 2** — Fold «rich Bạc Δ−29 lab−58 | poor Bạc Δ0 lab−29», iPad «rich Δ−33 lab−66 | poor Δ0 lab−33». Scan `DLGS_ONLY=j70:thr EXTRA=1 PLAY=1` **FAILED 1** (rich −62/−31, poor −31/0), exit 1. ✓ must-FAIL
- 21c711f6: tap2 j70thr **ALL PASS 16** (×3 lives). ✓
- **Mutation proof** (copy of 21c711f6 with the wrap test `EV3_MUTE>0` → `EV3_MUTE<0`, i.e. ev3Mute dead): tap2 j70thr **FAILED 3**, labels check red on both devices (Fold rich Δ−32 lab−64, poor phantom −32; iPad Δ−29 lab−58, poor phantom −29). The third fail («face names the road», NHẸ «Nhờ Tần Diêu Lạc Y để ý giúp») is the kit's name mask, see note 2; it is not a mute effect.

## Gates (offline box, STUB_CDN=1 + 1×1 png)
- **tap2 every card** (one shared life, Fold + iPad): the labels==Δ check passes on both devices. That run had 4 red lines (face-names on sickServant / maidQuarrel / j7, iPad j7#0 poor locked, selxDrama iPad «did not run»). The tapped face was a *different* card from the one built (e.g. «Trò chuyện với Quý phi …», another j7 composed card, «Bạc 0 → 99999» test purse lines in the log), so this is harness desync in the shared life, not the branch. **Per card, fresh life** (as the worker ran it): maidQuarrel **ALL PASS 16**, j7 **ALL PASS 16** (incl. the poor-lock check), j70thr ALL PASS 16 ×3. selxDrama 15/16: iPad #1 poor «did not run» = RV-D-7 note B (plaque timing). sickServant 15/16: see note 1 (pre-existing core clamp).
- **scan EXTRA=1 DLGS_STEP=30 PLAY=1 Fold:** 91 units, raw >3 = 31, **>3 = 0**, 220 PLAY taps all named, a poor purse never took a Bạc road (0), Bạc hidden 0, poor-locked 0. pass 8, **FAIL 1 = rd:rc-nc-o14#open** (j67 ALT67, the known pre-existing item). Not made worse: re-run 2× with the fold and 2× with `MUT=ev3off` (no jev3 fold): the same button shows face «Tốn Sức 20», real Sức Δ −14, labels −28 in both modes (one off-run Δ −20 / lab −20). It is identical with or without jev3.
- **MUT=ev3off EXTRA=1 DLGS_STEP=30:** **FAILS** as required (>3 choices 36, exit 1).
- **oldsave-r1** (LIVE 482f9c25 index.html as the old save): **RESULT 16 / 16**.
- **one-core-guard:** **PASS** (fails 0, inline 2623 ≤ 3592, BAL keys 930).
- **kit-std-scan** REPORT_ONLY=1 SUBS=0 Fold + iPad: branch **6** (X06×4, X08×2) = **LIVE 482f9c25 6** measured on this box (fresh assemble), same findings line by line, page errors 0. ✓ ≤ LIVE
- quickcheck step 1 / sw.js rebuild: not runnable (CDN 403), same as the worker.

## Earlier items still fixed
- RV-D-2 #1 (no bạc-only tier, law 2): scan poor took a Bạc road 0; poor twins run at Bạc 0 (j70thr VỪA/NẶNG). #2 (re-pick at draw): tap2 builds at Bạc 99999 and draws at 0, with 0 locks per card. #3 `BAL.ev3.purseCap=.5` unchanged (jev3.js:19). #4 robot coverage: tap2 covers the same cards. ✓
- RV-D-7 #1 (face shows the hidden Bạc): «Bạc spent ⇒ Bạc on the face, same n» passes every run (face Tốn Bạc 28/29/31/32 = tap). ✓
- RV-D-10 #1: fixed (above). ✓

## Notes (NOT blocking this unit)
1. **sickServant «Bắt làm tiếp» «Sức +2» at a full Sức bar (Δ 0, Fold)** — core apply pops before the sucCap clamp = EV-CHOICE3-5 finding B, j1, pre-existing. The label comes from src "apply" with fx {} (no jev3 cover). It belongs to **EV-POP-CLAMP**. The tap2 labels check will stay red on it whenever her Sức is full.
2. **j70thr NHẸ «Nhờ <Tần> để ý giúp» (j70.js:469, LIVE code):** the kit face masks the person as «một vị Tần», and its Mất line reads «Một vị Tần thiện cảm -ba» (rich) / «thiện cảm không» (poor). The «-ba» digit-to-word with a sign is odd wording, and «Mất … không» is a loss of nothing (law 3 / law 7 polish). This is kit + j70 on LIVE, not this branch → **Foreman B (kit) watch item**, next to the RV-D-10 «thù» kit note. tap2's face-names check should accept the kit's masked person («một vị <title>»).
3. **j67 ALT67 (rd:rc-nc-o14#open):** besides labels −28 for Δ −14, the **face also differs**: «Tốn Sức 20» for a real −14. Hand this whole road to EV-POP-CLAMP (face + label + Δ must be one number). Pre-existing, and identical with MUT=ev3off.
4. selxDrama iPad plaque timing = RV-D-7 note B (watch, Foreman B keeper).
5. The full-life tap2 run desyncs after LIVE 482f9c25 (staff «Nội vụ phủ định lại kẻ hầu» notices + person cards over the built card). Per-card lives are the reliable mode; the worker's report already says «one life per card».

## Laws touched
1 ✓ (no twin/NPC change) · 2 ✓ (>3 = 0, ≤3 flat, a Sức road beside every bạc road) · **3 ✓ after-tap labels = real Δ (RV-D-10 #1 fixed)**, before-tap face ✓ · 4 ✓ (same actBac number, no new number, one-core PASS) · 6a ✓ (need-locks unchanged) · 7 ✓ (odds words Hiểm / Khó lường / Tùy duyên / Có cơ / Vững on faces, no %) · 9 ✓ (no kit change; jstatfx untouched) · 11 ✓ (family = the one ev3bac road, both covers muted) · 12 ✓ (Fold 755x1000 + iPad 1180x820, looked at 3× each).

## Verdict
**RV PASS 21c711f6** (FF of LIVE 482f9c25, 0 deletions) — the coordinator may fast-forward main to 21c711f6. sw.js is the LIVE one (CDN 403 here): the lander rebuilds the site (build_site.sh) on a box with CDN access.
