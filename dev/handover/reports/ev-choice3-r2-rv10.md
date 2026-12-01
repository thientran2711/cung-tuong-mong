# RV-D-10 — DELTA review of review/ev-choice3-r2 872e6907 (EV-CHOICE3-4) vs RV-D-7 FAIL #1 — verdict: **RV FAIL** (1 item)

PRIORITY #1 CHECK: law 3 (Tốn before / exact result after) + OD L2897 (auto-pick, BAL.ev3.purseCap) | main LIVE da09b0f4 | review/ev-choice3-r2 872e6907 (FF of da09b0f4: ahead 16, behind 0, 9 files, 0 deletions; built index.html carries the fix: ev3Strip / ev3pay found) | prior: reports/ev-choice3-r2-rv7.md (RV-D-7 FAIL #1), reports/ev-choice3-rvd.md (RV-D-2 #1–#4), reports/ev-choice3-r2.md (EV-CHOICE3-4 block) | claims: EV-CHOICE3 lane = Foreman D → RV-D-10.
KIT CHECK: reuses kopt / kopinfo Tốn·Thành·Mất / kitPick plaques (KIT §98.1) / kpk-gob ✓ / oddsChip / kitStatFx labels (jstatfx); the branch adds no CSS, frame or chip. Checklist: dev/kit/KIT_CHECKLIST.md.
Reviewer RV-D-10 (FOREMAN D c3 session_01964izCigzrahTncg7N5cvD). Branch NOT changed. Shots: scratch only (none in git, none on the CDN), deleted.

## Verdict: RV FAIL

**1. LAW 3 «after: the result names exactly what changed» — j70thr «Lời cảnh báo» NẶNG «Ra đòn trước / Dò la»: the stat labels that fly after the tap are wrong, rich AND poor.**
The face is now right (RV-D-7 #1 face half FIXED, see below), but the label that tells her what she paid is not:
- **Rich (new in this fix):** `ev3Name` puts `fx.bac = −n` on the button → j3 `apply(fx)` pops «Bạc −n»; its go refunds n and the act (runAct spy → jecon ap) charges its own price → popNum «Bạc −n» AGAIN. Both pops come from src "apply", so kitStatFx's dedup (skips only a repeat from a *different* src) lets both fly. She sees **«Bạc −27» «Bạc −27»** while the purse falls 27 once. LIVE (no fx) flew one label.
- **Poor Sức twin (in the branch since EV-CHOICE3-2, not on LIVE; RV-D-7 could not see it):** `ev3Twin` cb path adds n to the purse, the act charges n (pops «Bạc −n»), the purse is restored → Bạc moves 0, but **«Sức −20» then «Bạc −33»** fly, on a button whose face reads «Tốn Sức 20 … không dùng bạc».
- Real taps (gob ✓ by mouse), labels counted with a MutationObserver on `.ksfl`, `__bot=0` at the tap as for a real player (bot mode mutes every label via screenOff — this is why tap2 / scan never saw it), 3 runs × Fold 755x1000 + iPad 1180x820:

| run | device | purse | face | purse Δ | labels that flew |
|---|---|---|---|---|---|
| 1 | Fold | rich | Tốn Bạc 27 | Bạc −27 | Bạc −27, **Bạc −27**, thiện cảm −8 |
| 1 | Fold | poor | Tốn Sức 16, không dùng bạc | Bạc 0, Sức −16 | Sức −16, **Bạc −27**, Tâm cơ +1 |
| 1 | iPad | rich | Tốn Bạc 30 | Bạc −30 | Bạc −30, **Bạc −30**, thiện cảm −8 |
| 1 | iPad | poor | Tốn Sức 20, không dùng bạc | Bạc 0, Sức −20 | Sức −20, **Bạc −30** |
| 2 | Fold | rich / poor | Tốn Bạc 31 / Sức 20 | −31 / 0 | Bạc −31 ×2 / Sức −20 + **Bạc −31** |
| 2 | iPad | rich / poor | Tốn Bạc 33 / Sức 20 | −33 / 0 | Bạc −33 ×2 / Sức −20 + **Bạc −33** |

- **Law 11 family scan (every jev3 / ev3 road that charges a resource, face vs tap vs labels):** all tap2 cards × 3 tiers × rich/poor × both devices (j70aft, j70thr, cyrep, ttw, selxDrama, selxTest, sickServant, maidQuarrel, j7; rg = «no tiered rg beat» this life). Every fx-paid road flies exactly one label = its real change (e.g. j70thr VỪA «Bạc −20», ttw VỪA «Bạc −50» / poor «Sức −18», j70aft «Bạc −20» / «Sức −15»). **Only members: the `ev3bac` road = j70thr «Dò la» (rich: double; poor twin: phantom).** `ev3bac` has no other user in jev3 (grep).
- **Fix asked (whole family):** a price the road's own go charges and that jev3 covers (the `ev3Name` refund and the `ev3Twin` cb cover) must not fly a second / phantom label: exactly one «Bạc −n» on the rich road, none on the twin. The number stays the one actBac value (law 4); a kit change in jstatfx is not needed if jev3 mutes only its own covered charge. Add to tap2 + scan PLAY: at the tap set `__bot=0` (or read the queued kitStatFx items) and check **labels flown == real Δ of each stat** (catches both halves).

## RV-D-7 #1 (the face): FIXED
- Unmodified `STUB_CDN=1 ONLY=j70thr node dev/test/ev-choice3-tap2.js` Fold + iPad: **ALL PASS 14**. Rich NẶNG face «Vững · Ra đòn trước · Tốn Bạc 29 · Thành Dò la <rival>, Chứng cứ +» → tap Bạc −29 (Fold); iPad «Có cơ … Tốn Bạc 33» → −33; later runs 27 / 30 / 31 / 33 = tap each time. The face number is read live (getter, re-picked at draw). Poor: Sức twin «Tốn Sức 16/20 … không dùng bạc», Bạc 0 spent. New check «Bạc spent ⇒ Bạc n on face» runs on every tap ✓.
- Purse moves once (dBac = −n exactly): apply(fx) −n, go +n, act −n; the act's own veto refund (jecon) also nets 0 ✓.

## RV-D-2 #1–#4: still FIXED
- #1 law-2 bạc-only tiers: scan PLAY poor took a Bạc road 0; tap2 poor taps run the Sức twin at Bạc 0 (j70thr VỪA/NẶNG, j70aft, ttw) ✓.
- #2 pick at DRAW: tap2 builds every card at Bạc 99999 and draws at Bạc 0 → 0 locked tiers ✓.
- #3 purse cap: BAL.ev3.purseCap = .5 unchanged, no typed number ✓.
- #4 robot coverage: tap2 covers the same cards ✓.

## Gates re-run by RV-D-10 (offline box, STUB_CDN=1 + 1×1 png)
- tap2 unmodified: j70thr ALL PASS 14; j70aft · cyrep · ttw · selxTest · sickServant · maidQuarrel · j7 (one shared life) ALL PASS 26, both devices.
- ev-choice3-scan EXTRA=1 DLGS_STEP=30 PLAY=1 Fold: **ALL PASS 8** — 220 PLAY taps all named, rich took a Sức twin 1 (= RV-D-7 note 1: ALT67 road had better odds, metric not rule), poor took Bạc 0, Bạc hidden 0.
- MUT=ev3off EXTRA=1: **FAILS** as required (36 cards >3, exit 1).
- oldsave-r1 (LIVE da09b0f4 build as the old save): **RESULT 16/16**.
- one-core-guard: **PASS** (fails 0, inline 2662 ≤ 3592).
- kit-std-scan REPORT_ONLY=1 SUBS=0 Fold + iPad: **6** (X06×4, X08×2), page errors 0 = the LIVE 6 the worker and RV-D-7 measured (same rules; LIVE not re-run).
- quickcheck step 1 (build_site.sh) not runnable here (CDN 403), same as worker / RV-D-7.

## Known notes — blocking?
- **Note B (selxDrama iPad plaque ✓ timing, kitPick §98.1):** NOT blocking. Test timing on a swinging plaque; Fold 6/6; watch item for Foreman B (keeper) + tap2 should wait for the plaque to rest.
- **Kit note (rival name with «thù» → kitHintSign reads a loss, Thành «chẳng được gì»):** NOT blocking this branch. Same on 0507fa27 and in the kit on LIVE; KIT REQUEST to Foreman B: kitHintSign should mask person names (kitHintNamed) before the sign words.
- Seen in the sweep (not this branch's code, watch): selxDrama iPad rich tier 1 flew «Hoàng hậu → ta: thiện cảm +4» twice in one run; not reproduced on Fold.

## Laws touched
1 ✓ (twinNpc untouched) · 2 ✓ (≤3 flat, Sức road always beside a bạc road) · **3 ✗ item 1 (after-tap labels)**, before-tap face ✓ · 4 ✓ (one actBac value, BAL.ev3 only) · 6a ✓ · 7 ✓ (odds words, no %) · 9 ✓ (kit parts only) · 11 ✓ scan done, family = 1 road (2 halves) · 12 ✓ both devices, looked at.

## Handover
Worker fixes item 1 (both halves + the «labels == Δ» check, failing on 872e6907), SSK → re-review = item 1 + gates only.
