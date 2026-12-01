# E2-BLOOD-PARITY — one gate for the foe-forced blood test (law 1 two-way + law 4 one core)

Seat E2-BLOOD-PARITY (opus worker of FOREMAN E2 root-c1 session_01DgYSWnTfenCcHiR8z79tmA). Worker session_01DgYSWmYycbEAX6gWJRjAJt, depth 2. START_CTX ~4 % (own estimate; get_session reads 0).
Branch **review/e2-blood-parity** from review/e2-roll-pct-rv-e2 f2ad8513 (+ LIVE cda4109c).

PRIORITY #1 CHECK: OD L192 (minigame), L1401 (nghiệm máu nhận thân, two-way), L1409 (lệch sổ → blood test, two-way), L2965 (rarity after play) | main jroute.js rtNpcMonth :296 / rtNgNpcAuto :390 / rtMonth frame wrapper :410-411, jkh.js khWorld :127-139 | review/* review/e2-roll-pct-rv-e2 f2ad8513 (ngAuto one key, base), review/e2-n16-cards-u2-rv3-e2 e699bf6b (#13 đổi bát door = follows the test event, no own gate) | claims none on gate parity.
KIT CHECK: no UI part touched (background monthly rule + one log line's wording that already exists in khNgNpc).

## 0. TABLE BEFORE CODE (sent to Foreman E2 before coding)
### 0.1 Whole-group scan (law 11): every road that sets / holds a paternity blood test
| # | road | her child | NPC child | split? |
|---|---|---|---|---|
| A | **foe forces the test (monthly auto)** jroute rtMonth wrapper :411 / rtNpcMonth :296 + rtNgNpcAuto :390 | age ≥2; foe = any rival (Hoàng hậu incl.) Xảo quyệt AND **danger band ≥2 vs her**; motive gate «accuse»; tf child needs a foe; oil: innocent child roll(frameOil 70), tf child rtNgOil (35 if Xảo quyệt); accuser named (acc = foe → backlash when blood mixes) | age **≥3**; foe = non-queen rival Xảo quyệt AND **aff ≤ ghét**; motive gate «**frame**»; **tf child tested with NO foe**; oil roll(**npcOil 40**) any child; accuser **not passed** (acc null → no backlash, cv2 #13 accuser door never opens) | **YES — this unit** |
| B | lệch sổ (khWorld jkh :127-139) | one loop over moms=[her]+rivals: same khMotive + chOK + rtGateT accuse + accP; oil rtNgOil(acc) | same loop, same gate; oil rtNgOil(acc) | no |
| C | she demands a test on an NPC child (rtNgNpcCards / jkh «ngl_» card) | — | age ≥1, tt evidence ≥ need (or kidRumor / lệch sổ) | mirror = road B (lệch sổ) + road D for her; an NPC holding tt evidence on her does not demand a test outside B/D → **noted for foreman (a new road, feature freeze), not fixed** |
| D | witness of her affair reports (rtReport :122) | tf child, witness = real NPC | NPC affairs are exposed by their own roads (no tf-witness report) | trigger is her affair being seen; noted, not a gate split of this test |
| E | she asks for the test herself (:265) | self | NPC self-request: none | player-only choice; noted |
| F | N16 #13 «Đổi bát» door (e699bf6b jcardv2 cv2NgDoor) | opens for mother + accuser of a test that is SET | same, via rtNgNpcRes wrapper (X.acc) | no own gate; but **road A NPC passes acc=null → the NPC accuser's door can never open** → fixed by passing the foe as acc |
| G | jrd_dtq :589 «Xin ngài cho Thái y nghiệm máu» | a blood stain, not paternity | — | not in family |

### 0.2 Road A before → after (ONE function `rtNgFoe(m,k)`, ONE BAL key set `BAL.ngh.foe`, used by both sides)
| part | her before | NPC before | after (both) | why |
|---|---|---|---|---|
| age | ≥2 | ≥3 | ≥ `BAL.ngh.foe.age` = 2 | her side = LIVE value she plays (same choice as ngAuto: NPC moves to her numbers) |
| who may accuse | liveRivals(true) | liveRivals(false) (no Hoàng hậu) | liveRivals(true) minus the mother | the Hoàng hậu can accuse her, so she can accuse a consort |
| trait | Xảo quyệt | Xảo quyệt | Xảo quyệt (`BAL.ngh.foe.rx`) — NOT widened (foreman ruling) | |
| hostility | bandVT(f, her) ≥ 2 | aff(f,mother) ≤ netTh(f,"ghét") | bandVT(f, mother) ≥ `BAL.ngh.foe.band` = 2 | ONE measure: danger(v,t) = max(oán, −aff·affK, ghen if t = her) exists for every target; band 2 = BANDS «nặng» = the band that holds «accuse»/«frame»; «aff ≤ ghét» is one input of it |
| motive gate | rtGate(f,"accuse") | rtGateT(f,v,"frame") | rtGateT(f, mother, "accuse") | the act is the demand; same kind as road B |
| tf child | needs a foe | **no foe needed** | needs a foe both sides | law 6b real people: a test is demanded by a named, living accuser (her side LIVE rule); NPC tf children were 0 in 40 idle lives (e2-roll-pct §2), so the narrowing is ~0 in practice |
| roll | ngAuto tf 2 / ok .6 | same | same (unchanged) | |
| oil | innocent: frameOil 70; tf: rtNgOil | npcOil 40 any child | innocent: roll(`BAL.route.frameOil` 70); tf: rtNgOil(foe) — both | her value; `npcOil` key removed (one core) — **foreman: say stop if you want 40 kept instead** |
| accuser passed | acc = foe (backlash when blood mixes) | acc = null | acc = foe both (rtNgNpcRes backlash + cv2 accuser door) | law 1: the foe who loses pays on both sides |
| log line | — | «Nghe nói … bị tâu xin…» / «Tai mắt báo … nhỏ dầu» | names the accuser like khNgNpc («X tâu xin nghiệm máu … ; máu hòa, X mang tội vu cáo») | law 6b named person; same text as road B |
