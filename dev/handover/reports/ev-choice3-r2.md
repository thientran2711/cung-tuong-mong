# EV-CHOICE3-2 — fix RV-D-2 FAIL 1–4 on review/ev-choice3 (worker report, PARTIAL — rolled, handover below)

PRIORITY #1 CHECK: law 2 (★ START_CORE «a bạc road always has another road of matching tier») + OD L2897 («most useful to her») + law 3 | main d127a760 (merged in) | review/ev-choice3-rvd cee422ff (base) | reused: jstory twinN / twinC / twinSuc (the ONE bạc→Sức rule, BAL.bacTuan + BAL.altK.sucMax by tier) — no new twin rule | claims: none other.
KIT CHECK: no kit / layout change (data + rules); options stay the existing option objects the kit draws (kopt / kopinfo / kpk-gob ✓).
Branch **review/ev-choice3-r2** (base review/ev-choice3-rvd cee422ff + merge LIVE d127a760: assemble.py conflict = jnseq + jev3 kept, index.html rebuilt; sw.js not rebuilt — CDN host blocked here, lander rebuilds). Worker session_01964izKdZvbzrL9VXhCqWmo. Foreman D child 1 session_01964izC8mKHjvakAiCM5vDZ.

## What changed (dev/build/jev3.js only + tests)
1. **LAW 2 — no bạc-only tier (RV-D-2 #1, whole family).** `ev3Tier` (every hand tier set: j70 seen / aft / thr, cyrep, ttw, rg, selx, j68 hand groups + tea fold — the hand groups now go through ev3Tier too) checks its variant list: when EVERY variant costs Bạc it adds the jstory twin of each (`ev3Twin`: «…, không dùng bạc», the same act and result, the Bạc paid as Sức by twinC/twinSuc of THAT tier — exactly how twin6 builds a composed card's twin; the ch70/c6 spec is kept on each j70 way (`__s`) so the twin is the same c6 way with only the cost changed). A road whose own go charges the Bạc (`ev3bac`: thr «Dò la» pays actBac inside runAct spy, fx {} hid it) now counts as a Bạc road for the pick and for law 2; its twin keeps the real act (covers the act's own charge, pays Sức — no Bạc moves, the twinNpc model). j70 seen / aft / thr wrappers now also run when the card has ≤3 ways but a bạc way (aft «Tra xét đến cùng» alone in VỪA was locked at Bạc 0 on a 3-way card).
   Before → after (j70c-poison-004, Bạc 0): VỪA «Cho người chặn mưu» ⟨Chặn từ gốc (Bạc 30) / Dò tiếp (Bạc 15)⟩ locked → ⟨… + Chặn từ gốc, không dùng bạc (Sức 15) / Dò tiếp, không dùng bạc⟩, runs the Sức road. aft VỪA «Truy kẻ chủ mưu» ⟨Tra xét (Bạc 20)⟩ → + its Sức twin. thr VỪA «Xin Thái hậu che chở» (Bạc 20) → + «…, không dùng bạc» (Sức 11, real tap: runs, Bạc 0 spent). thr NẶNG «Ra đòn trước» ⟨Tố giác (proof) / Dò la (hidden Bạc)⟩ → + «Dò la …, không dùng bạc» (Sức 16, real tap: runs the spy, Bạc 0 spent).
2. **Re-pick at DRAW (RV-D-2 #2).** Every tier / fold button keeps its variants + pick on itself (`__ev3r`, non-enumerable: not saved, not copied); j3 showModal → `ev3Fold` → `ev3Repick` rebuilds each such button from her state at the moment the card is drawn (twin fold included — before, a twin card drawn a 2nd time kept its old pick too). The hand picks (j70 / cyrep / rg / selx / j68) are closures read at pick time; rg's family side moved inside its pick. `ev3Tier` never lets a hand pick hand her an unpayable road, nor a heavy bạc road while a payable non-bạc one stands: it falls to that road's twin, else ev3Best.
3. **FOREMAN D RULING (purse cap, OD L2897).** `BAL.ev3.purseCap = .5` (new key, law 4; the reviewer named «the BAL share cap used elsewhere» but no such purse-share key exists on LIVE — .5 is my value, Foreman may re-set it in BAL). `ev3Heavy`/`ev3Ok`: a bạc road whose Bạc > purseCap × her Bạc is never auto-picked while a payable road without Bạc stands in the same tier (j67 hồi ALT67/altOf67, twin6 folds, every hand tier); otherwise odds first, lighter purse share on a tie (usefulness = odds weighed against purse share). The face before the tap names the road that will run + its Tốn: named tiers put the variant name in x AND (new) in the kit's j67 line («thành: <variant>, …» — cyrep / ttw / story cards read j67 first, so before this the face of «Giữ thẻ bài trên khay» did not name «Báo sớm»).
4. **Real taps (RV-D-2 #4)** — new tool `dev/test/ev-choice3-tap2.js` (card BUILT at Bạc 99999, purse set, DRAWN via showModal, mouse tap at the button centre + kit ✓; Fold + iPad; checks: not locked at Bạc 0 unless locked rich too (proof need, law 6a), no Bạc spent poor, runs, face names the road, log names the variant). Fold results so far (single life; one run each, tap2.json in scratch):
   - **j70 aft** 6 taps, **j70thr** 6 taps (incl. the two Sức twins above), **cyrep** 6, **ttw** 6, **rg** (Tân quân, beat c2a) 1 tap rich (2nd tap: next beat card), **selx drama** 6 / **selx test** 6 (spoken answers; result = the selx flow moves on — measured by state change), **j68 sickServant** 1 (rich).
   - Bạc 0 lock: 0 bạc-locks; 1 need-lock (aft NẶNG «Tố giác» with no proof — locked at every purse, law 6a real evidence; not a purse lock).
   - **NOT done:** j7 hanging-tag hand — the opening edict movie (`.kmov.km-edict.km-skip.km-endon`) of the test life stays over the card and swallows the taps (40 skip taps did not clear it); maidQuarrel (needs 2 sid servants; fresh life has 1); iPad 1180x820 run of tap2 not done; per-card fresh life made casting random (reverted).

## Tests run (this branch, bf0c1c90 + build)
- one-core-guard: **PASS** (fails 0, inline 2662 ≤ 3592; BAL.ev3.purseCap the only new key).
- 0 file deletions vs origin/main.
- ev-choice3-scan (DLGS_FAM=j70 DLGS_STEP=10 PLAY=1, Fold): 13 cards ≤3, **78 taps, all run + name the variant, poor never took a Bạc road, 0 bạc-only tiers, 0 poor-locked** (new checks: «no bạc-only tier», «Bạc 0: every tier stays tappable, card built before the purse changed»).
- ev-choice3-scan EXTRA=1 DLGS_STEP=30 PLAY=1 (all families, Fold): **ALL PASS 7** — 90 units, 82 built, raw >3 = 31 → **>3 = 0**, **0 bạc-only tiers, 0 poor-locked**, PLAY **214 taps, 214 run + name the variant**, poor never took a Bạc road (0), rich never forced onto a Sức twin (0).
- NOT run yet: MUT=ev3off, old save 16/16, kit-std-scan, role-parity A/B, iPad tap2, quickcheck.

## Handover (rolled at the context ceiling; START_CTX ~5 % → ~55 %)
Next seat (from review/ev-choice3-r2 bf0c1c90 or later):
1. tap2 j7: hide/close the life-start edict movie before the tap (or cast after `kmov` ends; check whether `km-endon` is a real stuck overlay = a real bug to flag), then tap the hanging tags (mouse tap; the .opt centre hit-tests «body» while swinging — tap the visible tag box).
2. tap2 maidQuarrel: give the life 2 sid servants (fillStaff at rank ≥3 without a rank jump — a jump plays the promotion edict), or accept sickServant as the j68 hand card.
3. tap2 on iPad 1180x820 (`node dev/test/ev-choice3-tap2.js <out> fold,ipadAir`), and look at the shots (law 12).
4. Gates: MUT=ev3off EXTRA=1 (must FAIL), oldsave-r1 16/16, kit-std-scan REPORT_ONLY=1 ≤ LIVE, quickcheck, full scan EXTRA=1 PLAY=1 (0 >3, 0 bạc-only, 0 poor-locked).
5. Report line «SSK review/ev-choice3-r2 <sha>» in FOREMAN_D_STATUS.md + send_message to Foreman D child 1 session_01964izC8mKHjvakAiCM5vDZ.
Role-parity 25-cell FAIL is pre-existing on LIVE (RV-D-2 A/B) — unchanged by jev3.

---
# EV-CHOICE3-3 — handover steps 1–4 done + LIVE merged (worker report)

PRIORITY #1 CHECK: law 2 bạc-road rule + OD L2897 (purse cap, BAL.ev3.purseCap) + law 3 | main b8f2bd02 (merged in) | review/ev-choice3-r2 004800ee (base; code bf0c1c90), review/ev-choice3-rvd cee422ff, review/ev-choice3 5f95c72e | reused: jev3 ev3Tier naming (x / j67), game switches __e68off / EVCLD / __j95boff, dlgs-play STUB_CDN recipe | claims: EV-CHOICE3 = Foreman D (this lane).
KIT CHECK: no kit / CSS / layout change; options stay the kit option objects (kopt / kopinfo Tốn·Thành·Mất / kitPick plaques / kpk-gob ✓). kit-std-scan branch 6 = LIVE 6.
Worker session_01964izEnPobkH6w48NPvHLy (START_CTX ~5 %). Foreman D child 1 session_01964izC8mKHjvakAiCM5vDZ → child 2 session_01964izE1iDYgsDAn1wim9zG; applied + pushed by EV3-APPLY session_01964izDp3FJ4SZMXb9HdKCy (review/ev-choice3-r2 0507fa27, merged LIVE 541d6edc; hashes jev3 643f44bd, tap2 7f5abfb3 verified) (worker box: push 403).

## Code change (dev/build/jev3.js, 2 lines)
- **Hidden-outcome tiers name the road that runs (law 3, OD L2897).** Found by the real taps: Kỳ nguyệt sự (cyrep) NẶNG «Giữ thẻ bài trên khay» runs «Báo sớm, nói đã sạch kỳ», but its kit card is a KIT 28.6 hidden-outcome card whose «Thành» row reads `o.hint` — jev3 had put the variant name only in x / j67, so the face before the tap did not name the road. `ev3Tier` now puts the variant's name at the head of `o.hint` too (function or string hint), for every tier (whole family, same place as the j67 rule).
  Before: «Giữ thẻ bài trên khay · Tốn Đức 3 · Thành: thẻ bài vẫn trên khay …» → after: «Thành: Báo sớm, nói đã sạch kỳ: thẻ bài vẫn trên khay …».

## Real taps — dev/test/ev-choice3-tap2.js (RV-D-2 #4), Fold 755x1000 + iPad 1180x820
Tool changes (test only): j7 hand = tap the kitPick plaque (data-id = the button's place; the modal .opt under it is hidden), then its ✓; stage plaque ✓ found page-wide; waits for re-hung plaques; kit scenes ended by their ONE end button (.kmend); BÁO notices closed with «Đã hiểu» / ✕; staff filled at rank 3 WITHOUT a rank jump; j68 forced draw uses the game's own switches (__e68off = evGate one-optional-per-buổi pacing, EVCLD = daily big-event cap evcPaint) — both are pacing, not bugs; cyrep cast on her cycle's tuần (PEND.cyrep reads the module's own cycOn); j70thr casts a rival with a REAL plot record (j95b role «plot», law 6b; the __j95boff fallback was not needed); STUB_CDN=1 (offline box: 1×1 png + figFor stub); a below-fold button is scrolled into view (r.scrolled); proof-locked tiers (law 6a) reported apart; checks cover ONLY the cards asked.
Run: `STUB_CDN=1 STUB_CDN_PNG=<1x1 png> ONLY=<card> node dev/test/ev-choice3-tap2.js <out> fold,ipadAir` — one fresh life per card (one life for all cards gives cross-talk: the Tuyển tú flow keeps posting its own cards over the next card).
Final sweep (code = the head's code; merge adds LIVE only), one life per card, both devices, every tier × rich/poor: j70 aft ALL PASS 12 (NẶNG «Tố giác» need-locked at every purse = no proof, law 6a) · j70thr 12 · cyrep 12 (after the jev3 fix; before: face fail #2 rich/poor) · ttw 12 · rg (Tân quân) 12 · selx drama 12 · selx test 12 · j68 sickServant 12 · j68 maidQuarrel 12 · j7 (hanging tags) 12 — 120 real taps, all pass.
Every poor tap: no Bạc spent, the Sức twin «…, không dùng bạc» runs and the face names it before the tap (e.g. maidQuarrel NHẸ «Hòa giải, mỗi người một phần, không dùng bạc · Tùy duyên · Tốn Sức 6»; j7 «Nhờ <tâm phúc> lặng lẽ hỏi thợ kim hoàn …, không dùng bạc · Tốn Sức 10»); rich taps run the bạc road.
**Edict overlay (handover step 1):** `.kmov.km-edict.km-skip.km-endon` = the promotion edict the TEST itself queued (it raised S.rank to fill staff → kmSnap saw the rank change). Not stuck: a tap skips it and its «Đã hiểu» button ends it (2 taps). **No bug to flag.**
Shots looked at (law 12, scratch only; stub pictures show as red blocks offline): Fold + iPad j7 / maidQuarrel / sickServant / selx / cyrep — poor faces show the Sức road with Tốn Sức n before the tap.

## Gates
Pre-merge: MUT=ev3off EXTRA=1 → **FAILS as required** (35 cards back to 4–7 choices) · oldsave-r1 (LIVE 265b8b62 as old) **16/16** · kit-std-scan REPORT_ONLY SUBS=0 branch **6 = LIVE 6** (X06×4, X08×2) · full scan EXTRA=1 DLGS_STEP=30 PLAY=1 **ALL PASS 7** (90 units, 82 built, raw>3 31 → >3 = 0, 0 bạc-only tiers, 0 poor-locked, 214 taps all named, poor took Bạc 0, rich took Sức twin 0) · one-core-guard PASS.
**Merged LIVE**: 265b8b62 (assemble union jsrvsp + jev3) then **b8f2bd02** (index.html only) → FF-able to LIVE, **0 file deletions**, 9 files vs LIVE. sw.js not rebuilt (CDN host 403 here — lander rebuilds).
Post-merge (worker-local merge, same tree): one-core PASS · oldsave-r1 (LIVE b8f2bd02 as old) **16/16** · kit-std **6 = LIVE b8f2bd02 6** · full scan EXTRA=1 PLAY=1 **ALL PASS 7** (>3 = 0, 214 taps named, poor took Bạc 0) · MUT=ev3off **FAILS** (35).
quickcheck: **not runnable here** — step 1 (build_site.sh) fails at assets.py: picture CDN host 403 in this box (same as RV-D-2 / EV-CHOICE3-2); coregates.sh standalone timed out without the quickcheck env; its one-core part = PASS. Lander / reviewer with CDN access runs it.
Role-parity 25-cell FAIL = pre-existing on LIVE (RV-D-2 A/B), untouched.

## Notes for the reviewer (not fixed here)
1. Post-merge scan: «rich took a Sức twin 2» (pre-merge 0) — j67 ALT67 «Nhờ người quen lo liệu, không dùng bạc» picked at Bạc 99999 on rd:nc_tuc#7 and rd:st_the#arc (Sức 10 / 12). The scan has no FAIL check for it; worth a look (odds-first pick vs the ALT67 penalty).
2. Layout (law 10, kit — not jev3): the j68 / j7 pop cards with a big scene picture + 3 options need a scroll to reach the 3rd option on Fold AND iPad (offline stub pictures; real art size not checked here).
3. Push from the worker box = 403 (repo not attached; add_repo refused) → code sent by message; EV3-APPLY applied + pushed.

~92% xong / ~85% chơi được (EV-CHOICE3: every tier tapped for real on both devices; review pending)

## EV-CHOICE3-4 (worker session_01964izE6iLw7tdUW4BfF62M, 01/12) — RV-D-7 FAIL #1 fixed · head **872e6907**
PRIORITY #1 CHECK: law 3 + OD L2897 (BAL.ev3.purseCap, odds-first pick) | main da09b0f4 LIVE (brief said 2f27bb49; both merged) | review/ev-choice3-r2 0507fa27 (jev3 already had dl.ev3bac) | reports ev-choice3-r2.md + ev-choice3-r2-rv7.md | claims EV-CHOICE3 = Foreman D.
KIT CHECK: no kit / CSS / layout change; the face is the kit's own Tốn row reading fx (kopt / kopinfo Tốn·Thành·Mất, kitPick plaques, oddsChip).

### Fix (dev/build/jev3.js, law 3 + law 4 + law 11)
- `ev3Name` (every tier / fold button passes here = whole family): a road whose own go charges Bạc (`ev3bac`, no fx.bac) gets `fx.bac = −ev3bac` on its button, so the kit's Tốn row shows «Tốn Bạc n» and the poor-lock reads it; the «kèm: Bạc -n» piece leaves x (`ev3Strip`, never twice; the twin uses it too); its go hands the fx back before the act charges its own price → she pays ONCE, exactly n (n = the same `actBac("spy",S,v)`, law 4).
- j70thr «Dò la»: `ev3bac` is now a live getter (actBac read again at every re-pick at draw, ev3Repick).
- Family scan: only member with `ev3bac` = j70thr «Dò la» (RV-D-7 found the same); the new checks run on every tap of tap2 + scan PLAY.
Before → after (j70thr NẶNG «Ra đòn trước», rich, no proof): «Tốn không», tap −32 Bạc → «Có cơ · Ra đòn trước · Tốn Bạc 33 · Thành Dò la <rival>, Chứng cứ +», tap −33 Bạc (Fold); iPad «Tốn Bạc 29/30», tap −29/−30. Poor: Sức twin «Tốn Sức 20», Bạc 0 spent (unchanged).

### New check «Bạc spent ⇒ Bạc on the face, same n»
- dev/test/ev-choice3-tap2.js (every real tap, face = the button's text) and dev/test/ev-choice3-scan.js PLAY (face = the kit line dilLine + hint, NOT raw x: «kèm: Bạc -n» shows as «Bạc −−»). Scan EXTRA=1 now also builds the j70thr warning (unit `j70:thr`, real plot record, as tap2).
- On **0507fa27**: tap2 j70thr **FAILS** (Fold −32 face[], iPad −31 face[]); scan `DLGS_ONLY=j70:thr EXTRA=1 PLAY=1` **FAILS** (−29 hidden). On the fix: both **PASS**.

### Gates (offline box, STUB_CDN=1 + 1×1 png; Fold 755x1000 + iPad 1180x820)
- tap2, one fresh life per card, both devices: j70aft 8 · j70thr 12 · cyrep 12 · ttw 12 · rg 4 (no tiered rg beat on some lives) · selxTest 12 · sickServant 12 · maidQuarrel 12 · j7 12 ALL PASS; selxDrama Fold 6/6, iPad 1–3 «did not run» (= RV-D-7 note B, kitPick plaque ✓ timing; not jev3). «Bạc spent ⇒ Bạc on face» PASS on every card. j70thr post-merge ALL PASS 14.
- scan EXTRA=1 DLGS_STEP=30 PLAY=1 Fold, post-merge da09b0f4: **ALL PASS 8** (91 units, 83 built, >3 = 0, 220 taps all named, rich took a Sức twin 0, poor took Bạc 0, Bạc hidden 0). (Pre-merge runs had one «no card» cast on j68c-day-001: present on 0507fa27 too, 3 reps on the fix 18/18.)
- MUT=ev3off EXTRA=1: **FAILS** as required (814 cards >3).
- oldsave-r1 (LIVE da09b0f4 as old): **16/16**. one-core-guard **PASS**. kit-std REPORT_ONLY SUBS=0: branch **6 = LIVE da09b0f4 6** (X06×4, X08×2 tab:court).
- Merged LIVE 2f27bb49 then da09b0f4 (assemble.py union: LIVE list + jev3; index.html rebuilt offline; sw.js = LIVE, CDN 403 → lander rebuilds). FF of LIVE, **0 deletions**, 9 files vs LIVE. quickcheck step 1 not runnable here (CDN 403).

### Notes (not fixed here)
1. **KIT (Foreman B keeper), law 3:** a rival whose NAME holds a sign word (e.g. «Hứa Tĩnh Thù», «Tô Ngọc Thù») — the kit hint (jk2b kitHintSign / KIT_PH_NEG) reads «thù» as a loss, so the Thành row of «Dò la <name>» prints «chẳng được gì» (face then lacks the road name). Same x on 0507fa27 → pre-existing; tap2 «face names the road» misses only on such names. Ask: kitHintSign should mask person names (kitHintNamed) before the sign words.
2. selxDrama iPad plaque timing = RV-D-7 note B (watch item for Foreman B).

## EV-CHOICE3-5 (worker session_01964izE6iLw7tdUW4BfF62M, 01/12) — RV-D-10 FAIL #1 · head **21c711f6**
PRIORITY #1 CHECK: law 3 (after the tap) | main LIVE 482f9c25 (order said 46c4d082; LIVE had moved, merged the current one) | review/ev-choice3-r2 872e6907 | report ev-choice3-r2-rv10.md | claims EV-CHOICE3 = Foreman D.
KIT CHECK: no kit change; labels stay kitStatFx (jstatfx) untouched — jev3 mutes only its own covered charge.

### Fix (dev/build/jev3.js)
- `ev3Mute(n, fn)` + a jev3 wrap of `popNum`: while the act runs, its Bạc labels are swallowed up to the n jev3 covered, once; every other label of the act (thiện cảm, Tâm cơ …) flies. Used on both covers: `ev3Name` (rich road: the fx label is the one label) and `ev3Twin` cb path (Sức twin: Bạc moves 0, no Bạc label). Number = the same actBac (law 4).
- Before (872e6907) → after, j70thr NẶNG «Dò la», real taps, __bot=0: rich Bạc Δ−31, labels −62 → −31 (one label); poor twin Bạc Δ0 labels −31 / Sức −20 → Bạc none, Sức −20.

### New check «labels flown == real Δ (Bạc, Sức)», __bot=0 at the tap (every label the kit queues is recorded on KSF.q)
- tap2 (every real tap) and scan PLAY (ev3 tier / fold buttons; outside them mismatches are logged as `label-off-ev3`).
- On **872e6907**: tap2 j70thr FAILS Fold + iPad (rich −62/−31, poor phantom −31); scan `DLGS_ONLY=j70:thr EXTRA=1 PLAY=1` FAILS (rich −66/−33, poor −33/0). On the fix: tap2 j70thr **ALL PASS 16**, scan j70:thr **ALL PASS 9**.

### Gates (offline, STUB_CDN=1 + 1×1 png; Fold 755x1000 + iPad 1180x820), after merging LIVE 482f9c25
- tap2 one life per card, both devices: j70thr 12 · j70aft 8 · cyrep 12 · ttw 12 · rg 4 · selxTest 12 · sickServant 12 · maidQuarrel 12 · j7 12 **ALL PASS 16** each (labels == Δ on every tap); selxDrama Fold 6/6, iPad 1–2 «did not run» = RV-D-7 note B (plaque timing).
- scan EXTRA=1 DLGS_STEP=30 PLAY=1 Fold: 91 units, >3 = 0, 220 taps all named, poor took Bạc 0, Bạc hidden 0 — **1 FAIL on the new labels check: rd:rc-nc-o14#open** (see finding A). MUT=ev3off **FAILS** (36 >3). oldsave-r1 (LIVE 482f9c25 as old) **16/16**. one-core **PASS**. kit-std **6 = LIVE 482f9c25 6**. FF of LIVE, **0 deletions**, 9 files. sw.js = LIVE (CDN 403); quickcheck step 1 not runnable here.

### Findings for Foreman D (law 11 scan, NOT jev3's covered charge, NOT fixed here)
A. **j67 ALT67 Sức road «Nhờ người quen lo liệu, không dùng bạc»** (rd:rc-nc-o14#open, poor and rich): Sức Δ −14 but labels −28. **Pre-existing on LIVE**: with MUT=ev3off (no jev3 fold) the same button flies −28 for −14 (2/2). Lives in j67 / jstory (res67 / altOf67 path), random cast so not every scan. Needs its own order (j67 owner) — the strict scan check will stay red on it until then.
B. **core apply (j1) pops a rise BEFORE the clamp**: j7-035 «Mượn cây bút khác…» flies «Sức +5» at a full Sức bar (sucCap), Sức Δ 0. Whole-game law-3 family (every capped stat). Not an ev3 button; logged as label-off-ev3.
C. Kit note (unchanged): names with «thù» → kit hint «chẳng được gì» (Foreman B).
