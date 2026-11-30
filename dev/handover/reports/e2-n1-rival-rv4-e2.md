# RV-E2-33 — re-review of review/e2-n1-rival c3602f7f (E2-N1-RIVAL-5; RE-REVIEW of RV-E2-24 FAIL)

PRIORITY #1 CHECK: brief line present (OD law 3 gain-and-loss OD 18/11 ~09:20Z, 30/11 ~01:24Z | main jaudit provoke line, fGain | review/e2-n1-rival c3602f7f, base e2-n1-rival-rv3-e2 d267d211; kit dep review/kit-tier-rows-r6 216dce77 + KIT REQUEST «ta ta» at END of FOREMAN_B_STATUS | claims RV-E2-24 FAIL archived). Reviewer grep: LIVE origin/main = **265b8b62**; r6 216dce77 is NOT on main; B's land stack carries it as **review/kit-tier-rows-rvb3b d6e1c180** (= r6 + LIVE merges, LB-1 bundle, not yet LIVE); no newer kit-tier-rows branch and no kNwMk fix pushed yet (FOREMAN_B_STATUS ~20:45Z KIT REQUEST still open).
KIT CHECK: reuses kit line grammar (kitParse thành/kèm labels, «(…)» piece → Ghi chú row, j63 kaRows), kitLineRange, kitFaceOf, kitPick plaques. Diff = data only (dev/build/j25.js optLine kx, jaudit.js provoke line, jtperc.js tpWhyW + note) + tests; no CSS / frame / new part (law 9 OK). kit-std-scan (quickcheck gate): total 6 (baseline 28) {X06 4, X08 2} = same as author.
Reviewer: RV-E2-33 session_01DgYSWphjYJSbzXnLAdxQC3 (opus, BIG), depth 5, START_CTX ≈ 4 %. Not the author.
Reading: START_CORE ★18 laws, START_WORKER, START_REVIEWER, E2-RV-COMMON, RV-E2-24 report (e2-n1-rival-rv3-e2.md), author report § r5 fix.

## Verdict: **PASS 5b85a21a** — this unit is clean. **★ LAND READY (with/after the FIXED kit-tier-rows: r6 216dce77 / rvb3b d6e1c180 PLUS the kNwMk «nàng ta» fix that clears «ta ta»)**
Rv branch: **review/e2-n1-rival-rv4-e2 5b85a21a** = c3602f7f + merge LIVE 265b8b62 (conflicts: CHANGE.txt union, index.html / sw.js rebuilt with build_site.sh). origin/main ancestor ✓.
LAND CONDITION (FAIL 2 = kit dependency, not this unit): landing this unit alone gives the right content but split sets on screen (O1 129 / 137, law 2 kit part); landing it with the CURRENT kit (rvb3b d6e1c180 ⊃ r6) gives the right order (O1 0) but **«Danh nàng ta ta −−» on 83 (Fold) / 101 (iPad) plaques** — r6's kNwMk wrap (kit) + VP wording, NOT this unit's code (this branch alone: TT 0; LIVE: TT 0). So: land only together with / after a kit-tier-rows build that carries the KIT REQUEST kNwMk «nàng ta» fix; re-run `ORDER=1 node dev/test/e2-n1-rival-face.js` on that stack — it must read O1 0 AND TT 0 (this unit's TT check is the guard).
Also for MAIN/B: rvb3b d6e1c180 is first in B's LB-1 land order; its kNwMk split of «nàng ta» may show «ta ta» on other plaque faces even without this unit — B should check before that lands.

## RV-E2-24 FAIL 1 — FIXED at source (verified)
Source read: jaudit.js provoke line = `thành: <fmt(w)>, nàng ta ghen +N · kèm: <pvRel(−rel)>`, risk "" (BAL.talk.provoke, law 4); jtperc gate puts the reason on `a.note` through `tpWhyW` (oán N → «oán nàng», ghen N → «lòng ghen», ghét (thiện cảm N) → «ghét nàng», động cơ N → «có động cơ», any «(…digits…)» dropped); j25 optLine adds `· (note)` = one Ghi chú piece on every path. Checked: motiveOK's other reasons (khác phe, tính xảo quyệt, lòng đang bức bối, j95except «bị khống chế …», «vâng lệnh chủ phe …», «nghe tin đồn (…) nên hiểu lầm») are words; no other talk / deck option carries `.note` (grep: the other `note:` fields are dialog / item-detail / card-frame objects, not optLine input).
Rendered, lifted «Làm nhục · vừa» (Khiêu khích in the tier, locked «chưa có cớ»), shots looked at — Fold 755×1000 + iPad 1180×820 (scratch, deleted):
ĐƯỢC «nàng ta chuộng giản dị: quý ta + · Danh +, nàng ghen ++ · nàng ta quỳ phạt: Sức −−, đi lại chậm một tuần» · MẤT «thiện cảm −−−, nàng oán ta ++ · chỉ uổng công · không mất gì khác · thiện cảm −−(−) · oán ta ++». Her own cost only under Mất; no «cớ: … N». Open «Làm nhục · vừa» (Phạt quỳ only): ĐƯỢC the target's punishment, MẤT her regard / grudge cost + «Tốn công». (Was: ĐƯỢC «Danh +, thiện cảm −−, oán ta ++, nàng ta ghen ++, cớ: ghen 31».)

## Law 11 — family scan, re-run AND widened (every already-green «thành» in the game)
Reviewer script (scratch; act-audit LIB): hooks the kit's kitParse (every kit line parsed anywhere during the sweep: talk options of every person, every flat-tier MEMBER line (as is + unlocked copy), the Hành sự deck, every surface card, dialogs), reads the kit rows (.kr-thanh / .kr-duoc) and flags any NON-red chip holding her own loss (thiện cảm −, oán ta|ngươi +, her ghen +, quý ta|ngươi −; a named target's «nàng ghen +» is the deed), plus raw «cớ: … N» and «ta ta»; scenarios dau / toi / cao / con / hau / hh × every place × every person pop-up; Fold 755×1000. Detector validated on LIVE + base (it finds the known fault).
| build | kit lines read | cards | talk + member lines | own loss in green Thành/Được (distinct) | raw «cớ: … N» | «ta ta» |
|---|---|---|---|---|---|---|
| LIVE 265b8b62 | 66 671 | 1 044 | 1 618 | **2** (rival Khiêu khích) | **28** (rival Khiêu khích + the Hoàng hậu Khiêu khích card «Kèm cớ: ghen 31») | 0 |
| base d267d211 | 90 132 | 1 374 | 2 286 | **2** | 0 (this sweep) | 0 |
| **rv4 5b85a21a** | 66 563 | 1 091 | 1 819 | **0** | **0** | **0** |
→ the fix closes the whole family, including the Hoàng hậu Khiêu khích card's raw «cớ» (same jtperc gate). No other green «thành» in the game holds her own loss.

## Tests (0 page errors in every run)
- e2-n1-rival-face.js on rv4: **ALL PASS** — Fold 518 plaques / iPad 514; G0 0, **G1 0, TT 0, R1 0**, F1–F5 0 (O1 129/137, P1 132/127 report-only = kit).
- Kit probe (scratch, not pushed) = rv4 + review/kit-tier-rows-rvb3b d6e1c180 (⊃ r6 216dce77; only CHANGE / index.html / sw.js conflicted), `ORDER=1`: **O1 0, P1 0, G0 0, G1 0, R1 0, F1–F5 0, TT 83 (Fold 480 plaques) / 101 (iPad 476)** → FAIL on TT only, every hit = target-loss chip «Danh / Sức nàng ta ta −…» (Làm nhục · nặng, Hạ uy thế · nhẹ, Hãm hại · nhẹ / nặng …). Shots: «Làm nhục · nhẹ | · vừa | · nặng» side by side on both devices (law 2 order fixed by the kit); face text «Danh nàng ta ta −−» confirms the author's KIT REQUEST.
- e2-n1-rival.js: **ALL PASS** — 262 flat · 144 real taps · 144 named · 25 faces changed · NPC grouped 171.
- door-onetap.js ×3: run 1 FAIL 2 («ONE tap ran nothing: P13r» Ban thưởng; «Kinh hồng vũ» never picked), runs 2 + 3 **PASS** (members 94, never picked 2 dominated / 0). Random-life flake in jone doors this diff does not touch (P13r / hs-tainghe); RV-E2-24 and the author saw PASS. INFO for MAIN.
- quickcheck.sh (vs LIVE 265b8b62): **CORE GATES PASS** (one-core-guard · rules-one-source · kit-conform · coop-one-world · 18 hooks; kit-std-scan 6 vs baseline 28) · open 2 126 ms · **old save LIVE → new ok** · perf median of 3 FAIL buổi 3 752/1 584 — the two slow new runs left 1 and 2 cards after the buổi (3 752, 4 305 ms; the 0-card run 1 407). Re-run quickcheck.js alone, `--runs 5`, interleaved vs LIVE: **QUICKCHECK PASS** · old save ok · render 256/252 · tab 473/458 · buổi 1 680/1 601 · tasks>200 30/31; the only slow run (4 091) again = 2 cards left. → no regression from this diff (her card text only); INFO: MAIN's land quickcheck ×5 should watch «buổi with cards left».

## Laws touched
| law | result |
|---|---|
| 1 two-way | NPC path unchanged (provoke line + reason note are her face only); NPC grouped 171 |
| 2 one flat set | flat sets ≤3, no nested tiers (F1 0); on-screen adjacency = kit (O1 0 with rvb3b) |
| 3 gain-and-loss | FIXED: Được = the deed / target's loss; her own cost under Mất / Kèm (G1 0, widened scan 0); reason in words (R1 0) |
| 4 one core | numbers from BAL.talk.provoke via pvRel / fmt; nothing typed |
| 6 real people | reason words name real feelings only; no invented person |
| 7 wording | no %, no raw number on the face; odds words from the kit (F5 0); «cớ: lòng ghen / oán nàng / ghét nàng» = VANPHONG-style words |
| 9 kit | no UI part in the diff |
| 11 whole group | widened scan above: 0 across the game |
| 12 devices | Fold 755×1000 + iPad 1180×820 shots looked at (scratch, deleted); no overflow, 0 page errors |
INFO (not this unit): without the kit, the lifted locked plaque on Fold is narrow (~150 px) and its rows wrap a lot (kit face width, r6 area); Mất repeats «thiện cảm −−− … thiện cảm −−» because the tier range is the union of Phạt quỳ + Khiêu khích (law 2 L2897 «each said once» reads the two as different pieces) — consider a merge of same-stat pieces in kitLineRange (kit, B).
