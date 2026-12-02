# D-BIND-FIX — report (worker session_01964izFpd2GkKuNJWfNUuxb, 02/12)
PRIORITY #1 CHECK: brief source = LD-2 quickcheck review/ld2-bundle-14 66c23312 G1 one-core-bind FAIL 1 (j70.js:523 BAL.eff.j8.spyTam). git grep spyTam/spyFind/ACT.spy over the bundle: j8.js:183 A("spy") (reads spyTam), j17.js:87 / jaudit.js:111 (print it, PASS via link "spy" → j8.js:183), **jwhy.js:44-45 replaces ACT.spy.f** (typed `tamco:2`, miss `BAL.eff.jwhy.f`) → j8's f is dead code; the j17/jaudit faces bound to a dead rule. Reused: the test's own "previews: <fn>" link (no test whitelist), spSee (jstatpace dry run, already used by j7/j24/j78 faces).

**RV READY: review/d-bind-fix 037b70ae** (base review/ld2-bundle-14 66c23312; 1 commit, 14 files, code + test only, no index.html).

## What changed
| # | file | before | after |
|---|---|---|---|
| 1 | jwhy.js | live ACT.spy.f = anonymous arrow, `ap(a,{tamco:2})` typed, miss `relAdd(a,t,BAL.eff.jwhy.f)` | named `function spyActF` reads BAL.eff.j8.spyTam / BAL.eff.j8.f (the keys every face prints); `A0.f=spyActF` |
| 2 | jbaleff.js | `jwhy:{f:-8,…}` | `f` removed (no reader left; same value −8 as j8.f) |
| 3 | j70.js:523 | `/* previews: spyFind (runAct spy) */` | `/* previews: spyFind, spyActF (…) */` → one-core-bind «previews spyActF» |
| 4 | jaudit.js:111 | `bị lộ: ${pvRel(t,-8)}` typed | `pvRel(t,BAL.eff.j8.f)` |
| 5 | 13 Tâm cơ faces (law 3/11) | `Tâm cơ ${balSg(KEY)}` = raw +2 | `Tâm cơ ${balSg(spSee("tamco",KEY))}` = the stat-pace dry run |
| 6 | dev/test/one-core-bind.js | spSee(k,BAL…) hid the print (counted as a read) | spSee is a pass-through print; the spSee call is never an option boundary / link name → prints 1640 → 1704, still 0 mismatches |

Sites of #5: j17.js:87 (spy) :90 (ksab) :91 (kframe), j4.js:114, j70.js:523, j72.js:606, j76.js:125, jaudit.js:111 :114, jecon.js:214, jkc3.js:187, jkcco.js:88, jkcg.js:114 (scan: `grep -noE 'Tâm cơ \$\{balSg\(' dev/build/j*.js` → 13 before, 0 raw after).

Why #5: JS run showed the real tap gives **Tâm cơ +1** (jstatpace PACE-SPEED: abs.tamco share + slowdown; `ap(S,{tamco:2})` → +1 at tamco 36–45) while the face said +2 — law 3 face ≠ tap. Text wording unchanged; only the number is now the true one.

## Gates (on 037b70ae)
- one-core-bind: **{"prints":1704,"mismatches":0} PASS** (bundle 66c23312: 1640 / 1).
- one-core-guard PASS (fails 0, inline 2600 ≤ 3592) · one-core-text PASS · one-core-khac PASS · one-core-text-rule PASS · c6-cancel-scan 0.
- Mutations (each restored after): drop `spyActF` from the j70 previews comment → mismatches 1 (FAIL); jwhy rule reads `BAL.eff.j8.rumorDanh` instead of spyTam → mismatches 1; j24 spSee site prints a key its rule does not read (go_6 for loyalGo) → mismatches 1 (proves the new pass-through checks spSee prints).
- JS run, offline build (`CTM_IMG_BASE=""`, file://, network aborted), Fold 755x1000 + iPad 1180x820, real `runAct(S,v,"spy")` with aRoll forced win / lose:
  - Fold: face «Tâm cơ +1», «thiện cảm -8»; AOUT «chứng cứ +1, Tâm cơ +1»; win tap tamco **+1**; lose tap thiện cảm **−8**. pageerror 0.
  - iPad: same (+1 / −8), pageerror 0.
- Offline index.html / assets.json / sw.js not committed.

## Law 11 scan (same pattern)
- Acts whose original f is REPLACED (not wrapped) later: ACT.spy (jwhy, fixed), ACT.xinhh + ACT.trinhhh (jaudit; jcharge wraps trinhhh with f0). `one-core-bind --list` lines bound to a dead original (`act spy (j8.js:183)`, `act xinhh (j30.js:31)`, `act trinhhh (j78.js:150)`): only the spy family (j17:87, jaudit:111) — and those keys are now read by the live spyActF. 0 left.
- j70 thrOpts70 / def70 faces: all other BAL prints PASS with real links (bind --list).

## Findings for Foreman D (not fixed here, out of scope)
1. **j78.js:136 wrapper is dead**: j78 wraps ACT.spy.f (adds «Người của X bắt gặp kẻ rình rập: nàng quý ngươi −8, oán…» on the player's miss), but jwhy (later in order) replaces ACT.spy.f, so the wrapper never runs; the live miss log is only «bị phát hiện. (sai người đi)». Law 3 after-tap text weaker than designed. Fix idea: in jwhy wrap instead of replace, or move j78's wrapper after jwhy.
2. **«chứng cứ +1» on a success that finds nothing**: win tap can return «không tìm ra điều gì sai trái» (spyFind with no deed) while the face promises chứng cứ +1 — check law 3 with the jtruth owner.
3. Other raw stat-rise faces (Danh / Đức / Sủng typed in strings, not fx) may have the same pace gap; fx-objects are paced by j1 fmt already. A scan over `(Danh|Đức|Sủng) ${balSg(` without spSee would size it.

## r2 — RV-D-40 FAIL 1 fixed (f7e22667)
- j72.js:606 «Mời {B} sang chơi, dạy nàng phòng thân» fn: rule ap(X.B.o,{tamco}) paces on **B**; text now prints B's real rise: `b0` before ap → `balSg(Math.round(B.tamco-b0))` (no player-pace spSee).
- Recipient check of the other 12 spSee("tamco") sites: j4:114, j76:125, jkc3:187, jkcco:88, jkcg:114 → apply() = S; j17:87/90/91, jaudit:111/114, jecon:214, j70:523 → AOUT / act-card faces, rule ap(a,…) with a = the player on every printer (j15:48, j17 actLine, j25:21, j70:345, j79, jlooks). All S.
- Gates on f7e22667: one-core-bind {"prints":1703,"mismatches":0}; guard / text / khac / text-rule PASS; mutations (link, rule key, j24 spSee key) each mismatches 1.
- JS run (offline build, the shipped fn body), 200 random (B.tamco, S.tamco) states × Fold 755x1000 + iPad 1180x820: printed = B's real delta 200/200 each, pageerror 0.
