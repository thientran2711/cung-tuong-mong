# BANHOA-KEEP5 — Ban hoa at buổi 1 recheck (29/11 ~03:10Z)

PRIORITY #1 CHECK: OD 28/11 ~19:25Z «Giữ 4, chỉnh số lại đi» (OWNER_DECISIONS L2819: keep 4 of 12; kept-rates near LIVE cautious ~.45 / speed ~.40 / greedy ~.65 / perfect ~.95; answer cards stay BARE) | base review/lr4-unitG3 31eb85de | robot records review/flight2-s25 c491a796.

**Verdict: NO FIX NEEDED.** G3 plays as the owner ruled. The s25 "play-stopper" = the designed contest outcome for a bowing bot + a harness gap (robot reads button chips only).

## 1. KEEP4 retune is in the build
- `git merge-base --is-ancestor edcf8a5f` → TRUE for G2 0d7c87e6 and G3 31eb85de.
- `python3 dev/build/assemble.py` on G3 → dev/index.html byte-identical to the committed one (git diff empty); built page has `npcMini:{base:2` and `mini:3,dd:1.5,hx:1.5`.
- Only writer of BAL.selx: dev/build/jbal2.js:810 (no shadowing).
- G2 vs G3: zero diff in jselx / jselxday / jselxd / jselxsc / jentry / jkc2 / jbal2.

## 2. Why Ban hoa at buổi 1
Day 2 «Điện tuyển» (jselxday selxContestRun): 12 girls ranked on the 3 tests, top 4 kept; she outside the top 4 → selxBanHoa → over("Ban hoa") = life ends (OD 24/11 ~05:40Z). The cautious bot bows («Cúi đầu chờ xét» = mark of her own art level) and takes first answers.

`node dev/measure/selx-banhoa.js 40` on G3:

| profile | n | kept | told (pick) | told (late) |
|---|---|---|---|---|
| cautious | 40 | .45 | .42 | .49 |
| speed | 40 | .45 | .44 | .39 |
| greedy | 40 | .60 | .60 | .61 |
| perfect | 40 | 1.00 | .98 | .99 |

True ≈ told (law 7 OK); rates = the OD 28/11 target. A cautious life is ban hoa ~55% → s25 G2 2 FAIL / 2 PASS fits. Seeds are not like-for-like across builds (same seed rolls a different origin per build; robot note).

## 3. "No odds words on any card" — not true on G3
The hall card «Điện tuyển» body reads «Cơ ngươi được giữ, nếu dâng tài nghệ đúng sức mình: <word>» (selxHallOdds → oddsChip(word(p))). 5 lives checked: Khó lường, Khó lường, Vững, Có cơ, Mong manh. Its only button is «Quỳ xuống thỉnh an», and the realtap robot records button chips only → "ods empty". Thái hậu / Hoàng hậu answer cards are bare by OD 28/11. Harness gap, not a game fault.

## 4. Open
"0 Ban hoa at buổi 1" would contradict OD 28/11 (~.45 for a bow) → owner's word needed; MAIN 197 accepted: ruling stands, no fix.
