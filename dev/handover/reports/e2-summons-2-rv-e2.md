# REVIEW RV-E2-65 — review/e2-summons-2 51866f02 (E2-SUMMONS-2 FIX r2 of RV-E2-60 FAIL)

Reviewer RV-E2-65 session_01DgYSWmHyieVrvWPMoq8c1B (opus) · for FOREMAN E2 root-c2 session_01DgYSWmRAJq5PysHVQ2MewD · START_CTX ~5 % (est.). Not the author.
Size: BIG (time / deadline / receiver rules).

PRIORITY #1 CHECK: OD L1916 (unanswered past deadline = từ chối with cost) + L1876 («mách lẻo» Nặng) + L2897 (merged button keeps variants) | main LIVE 3edaeb16 → now 98fc3b0d: jptime.js ptOrdAdd/ptOrdTick 384–405 (ansK, L1916 road), jerr.js 71/77 | review/*: e2-summons-2 51866f02 (author), e2-summons-rv-e2 219d236b (RV-E2-60 FAIL base), e2-home-guest-rv5-e2 6fd75dda (B40 overlap, merge-checked) | claims: E2-SUMMONS-2 session_01DgYSWnujJUmBRoaUztTLq5 DONE RV READY. Author report has its PRIORITY #1 line (FIX r2).
KIT CHECK: reuses Q event card + kit act cards (Tốn/Được/Mất), kit ✕ (j3 kitCancelIx, «Để sau»), ev3Tier (jev3), 信/tin kit panels (ptPanel / errPanel), focus-scene plaque, log class kpt. No new CSS / chip / frame. kit-std-scan REPORT_ONLY (Fold + iPad): KIT-STD-SCAN PASS, page errors 0.

rv branch: **review/e2-summons-2-rv-e2 78852cbb** = 51866f02 + reviewer fix 900fae07 + merge LIVE 98fc3b0d (only index.html / sw.js conflicted, rebuilt). Descendant of origin/main 98fc3b0d.

## VERDICT: PASS 78852cbb ★ LAND READY

### Reviewer fix (small, on the rv branch)
- Law 4 / FOREMAN ruling «one BAL value»: jsummon tick had a typed `o.due=now+1`. Now `BAL.ptime.seeK:1` in jbal2.js beside `ansK` (with its comment) and jsummon reads `now+BAL.ptime.seeK`. Robot seed 11 runs this path (moved 1) → still SILENT 0, twice 0.

## RV-E2-60 FAIL 1–5 re-checked
| # | Item | Result |
|---|---|---|
| 1 | OD L1916 kept | PASS — order arrives as a notice (tap test: «notice only, no pop-up yet»); at her next act end (first ptTick after spend / nextBuoi) the card shows ONCE, not forced, with kit ✕ «Để sau» + line «Trả lời trước khắc 3; để quá hạn là coi như Từ chối (được: giữ buổi cho mình, Danh +1 · mất: hai bên quý nhau −3)»; ✕ keeps the notice + its tin-panel answer button; at deadline = «Từ chối» with its own fx/go + ONE line «Quá hạn không đáp «Lời mời sang chơi» của Phương Hoán Khê: coi như Từ chối — Danh 2 → 3, Hoàng hậu → ta: thiện cảm -5 → -8.», no second card |
| 2 | «quá hạn» words | PASS — ptLateTxt one helper (jptime panel facts + button line, jerr 71 + 77); qh-scan 34 hits, ORDER family 6 all route the cost, FAIL 0; jptime 388 old line runs only with BAL.sm.on=0 (mutant) |
| 3 | no silent vanish | PASS — robot maid lives 6 tuần, seeds 1,2,3,4 + my own 7, 11: SILENT 0, forced 0, twice 0 on all; seed 11 «gone 1» = one line «Việc … không còn nữa: việc ấy chỉ trong buổi chủ sai, buổi ấy đã qua. Không tính là từ chối, không mất gì.» |
| 4 | B40 fixed label | PASS — ONE button «Hầu chuyện» (Fold + iPad focus scene), face = variant; result «Khen tài nghệ nàng: … Nàng quý ngươi +2 …» + «Ngươi liệu theo cách: …» (L2897) |
| 5 | real card shots | PASS — my own shots (scratch, looked at): fold/ipad 1-summons-card = card «VIỆC Lời mời sang chơi» + ✕, asker, deadline+cost line, 3 kit act cards Từ chối · Nhận lời, sang chơi · Mách lẻo (no boot cover); fold/ipad 3-visitor = Hoàng hậu full figure, ONE plaque «Hầu chuyện» + ✕ |

## Foreman edge ruling (+1 khắc)
- One BAL value: was typed `+1` → fixed (BAL.ptime.seeK). 
- Law 1 symmetry: NPC receivers never hold an S.ordQ deadline — they answer on the spot via rcvPick over the same raw slots, so no NPC answer is ever charged unseen either; the grace only makes HER side match (she sees the card once before a lapse). Symmetric in effect. PASS.

## witBribe receiver slots (law 11)
jcover RCVK.witBribe now i:0 «Nhận bạc, im lặng» (VỪA) · i:2 «Từ chối» (NHẸ); jrcv maps o.i → rs, so it folds like every other receiver card and has the same deadline road (Từ chối = still a witness + the briber's thiện cảm). Only her as witness reaches this card (ok: covSaw(p,"me")); NPC witnesses keep covNpcTurn (same numbers). e2-summons «+ witBribe probe» and scan: 18 cards ≤3, one per tier. PASS.

## Home-guest merge (0 doubles)
Test tree = rv branch + review/e2-home-guest-rv5-e2 6fd75dda (not on main yet; only built files conflicted, rebuilt; assemble order jhguest 493 < jsummon 498 kept): home-guest.js PASS (Fold + iPad, natural 200 steps: **double 0**, unannounced 0), home-guest-rv57-probe fold seed 3 nat 200: doubles 0, forcedHg 0, errs 0; e2-summons Fold ALL PASS. Lander: keep jsummon after jhguest.

## Laws
| Law | Result |
|---|---|
| 1 two-way | PASS (above; rcvResident one gate her + NPC) |
| 2 one flat set | PASS (≤3, one per tier, «Hầu chuyện» one fixed name, variants kept) |
| 3 before/after | PASS (card line Tốn/Được/Mất + deadline cost; result lines name real before → after) |
| 4 BAL | PASS after reviewer fix (seeK) |
| 6 real people/objects | PASS (visitor on her stage; lapsed order names why) |
| 7 words | PASS (no %; kit odds words) |
| 9 kit | PASS (no private part; kit-std-scan PASS) |
| 11 whole group | PASS (qh-scan, receiver scan, witBribe) |
| 12 devices | PASS (Fold 755x1000 + iPad 1180x820 shots looked at) |
| 16 | PASS (L1916 kept) |

## Tests on the rv branch (51866f02+seeK, then 78852cbb for quickcheck)
- e2-summons.js Fold + iPad ALL PASS · e2-summons-scan.js SCAN PASS · e2-summons-qh-scan.py SCAN PASS · e2-summons-tap.js Fold + iPad ALL PASS · e2-summons-life.js seeds 1,2,3,4,7,11 × 6 tuần ALL PASS.
- quickcheck.js vs LIVE 98fc3b0d (78852cbb): QUICKCHECK PASS · open 2005 ms · **old save ok** · perf median of 3 new/live render 220/244, tab 415/360, buổi 1587/1658, tasks>200 30/24.
- kit-std-scan REPORT_ONLY: PASS, page errors 0.
- Save S8B8-XNKG not loaded (vault refusal, as before); fresh lives used.

## Notes (not this branch)
- tab median 415/360 on one median-of-3 run (render and buổi faster); the lander's interleaved A/B qc decides.
