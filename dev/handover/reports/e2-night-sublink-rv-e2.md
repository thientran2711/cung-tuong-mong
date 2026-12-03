# RV-E2-83 — review of review/e2-night-sublink f7956187 → PASS review/e2-night-sublink-rv-e2 b9a7598f

depth 4 · START_CTX ~2 % · reviewer session_01DgYSWoDC32jcTbkNjVF9TC · FOREMAN E2 child 3 session_01DgYSWnuadnwTx7cVs3Lkd7 · 03/12 · size BIG (j8 / jagemp / jverdict + tests)

PRIORITY #1 CHECK: OD 29/11 ~20:22Z (whisper target picker) + OD 30/11 ~13:50Z ruling (B) (Nặng «Thì thầm bên gối» picks a rival she knows) + chain-audit CA-E1 (reports/chain-audit.md L63: Nặng names the default rival, one tap; «đổi người» link → picker) + START_CORE law 2 NO MULTI-STEP CHAINS | main LIVE 052e8a4f j8.js PEND.night2 | review/* e2-night-sublink f7956187 (base kit-flip-move-r11 d972805e, K-CARD-SUBLINK KIT §101.14) | claims RV-E2-83 = this session.
KIT CHECK: reuses K-CARD-SUBLINK (KIT §101.14 `{n, sub, subOf, go}` → `.khsub` link on the back of the turned card), the kit hand / plaque, the kit person picker (kgt cards + «Thôi»). No CSS, no new UI part in the delta (files: j8.js, jagemp.js, jverdict.js + tests). kit-std-scan REPORT_ONLY Fold + iPad: 23 rules, sum 0, KIT-STD-SCAN PASS.

## Branch
review/e2-night-sublink-rv-e2 = f7956187 + merge of LIVE origin/main 052e8a4f (author had merged a2299a71). Only index.html / sw.js conflicted (built) → rebuilt with dev/site/build_site.sh. Reviewer commit b9a7598f; descendant of LIVE 052e8a4f. No reviewer code fix needed.
Lands only with / after B card r11/r12 LIVE (LE-4 bundle). **SIZE: PENDING «SIZE OK <sha>» from B kit keeper** (no figure / frame size typed in this delta — not my call).

## Laws
| law | check | result |
|---|---|---|
| 1 two-way | her default = `pillowDef(S, n2Known())` = argmax `pillowScore` = `agSpite`; `pillowNpc` now picks with `mindPickBy(T, pillowScore)` (same score, jmind slip) — source read + run. Probe: made the 3rd known rival the most hated (relAdd −60): scores 8 / 27.33 / 8 / 11 / 0 → default = argmax = that rival ✓; night-flow 3c (slip off → pillowNpc target = pillowDef) PASS | PASS |
| 2 flat set / no chain | set = 3 cards Nhẹ · Vừa · Nặng; «Đổi người» is the subOf option (hidden `.kosub` in the hand, shown as `.khsub` on the turned Nặng card) — never a 4th card (story-spine-nighttap real DOM hand = 3 cards Fold + iPad); Nặng = ONE tap = whole result (3a taps 1); picker only through the link (3b); link only when she knows ≥ 2 | PASS |
| 3 before / after | face: «Tùy duyên · thành: <name> Sủng -10, <name> quý ngươi -5, có khi ngài sinh nghi <name>: Danh -3 · hỏng: bị lộ, <name> thù ngươi (quý ngươi -6), ngài chán ghét: Sủng -2, Danh -3» = BAL.tw.g.pillow {hit 10, rel 5, susp [35,3], relF 6, fail 2, danhF 3} ✓. After (one-tap thành, probe): «Gối đầu, ngươi thì thầm nói xấu Tần Vân Uyển Nhi: ngài nghe lọt tai, Vân Uyển Nhi Sủng -10, quý ngươi -5.» = real deltas (dSung −10, dRel −5) ✓; bị lộ road checked by 3a (sentence number = real aff / Danh change) | PASS |
| 4 one core | face numbers read BAL.tw.g.pillow; result numbers measured before/after pillowDo; no typed number | PASS |
| 6 real people | default from n2Known (rivals she really knows: kitKnown + kitKnownName); 0 known → no Nặng card; 1 known → card, no link | PASS |
| 7 wording | odds word «Tùy duyên», no % | PASS |
| 9 kit | K-CARD-SUBLINK exactly per §101.14 (`{n:"Đổi người", sub:"Đổi người", subOf:<Nặng index>, go}`); kit-card-sublink.js PASS Fold + iPad | PASS |
| 11 family | `night-sublink-scan.js` rerun: branch 7/7 (ksp, nfsum, ctnsum, prep, night1, amNight, nightScene — each names its default, face names her, link rides it, 3 cards) · LIVE 052e8a4f 0/7 (picker) | PASS |
| 12 devices | shots below, looked at each | PASS |

## Tests (reviewer runs, branch b9a7598f vs LIVE 052e8a4f, same box)
| test | branch | LIVE |
|---|---|---|
| night-flow.js (new) | 17/17 PASS | FAIL 3 / 3a / 3b / 3c (mutant bites), rest PASS |
| night-sublink-scan.js | SCAN PASS 7/7 | SCAN FAIL 0/7 |
| whisper-tgt.js | FAIL card · picker · thoiBack · sonCard (both devices) | **identical 4 FAIL keys** (both devices) — stale test, not caused here (author claim proved) |
| kit-card-sublink.js (Fold + iPad) | PASS | — |
| story-spine-fix.js | PASS 4/4 | — |
| story-spine-nighttap.js (Fold + iPad) | PASS (hand = 3 cards) | — |
| kit-std-scan REPORT_ONLY (Fold + iPad) | 0 on all 23 rules, PASS | — |
| dupfn gate (built index.html, duplicate top-level function names) | 215 | 215 — same set, no new clash; pillowScore / pillowDef absent on LIVE |
| quickcheck.sh --runs 5 (interleaved new/live) | perf PASS: render 258/294 ms, tab 420/392, buổi 1359/2103, tasks>200 33/37 · open 2250 ms · **old save ok** · hooks 90-button-crawl and 93-press-keep did NOT fail in this run | — |
| quickcheck core gate G1 one-core-guard | FAIL: `jktalk.js: KIT_TALK is a private numeric rule table typed outside BAL` | jktalk.js does not exist on LIVE; it comes from the B card r11 base (3d65e30c WIP r11 TWO-BOX), untouched by this unit (`git log kit-flip-move-r11..HEAD -- jktalk.js` empty) → **B kit keeper item, not this unit**; must be fixed in card r12 before LE-4 lands |

Test integrity: code (034beb32, e2f0003f) and tests (aa7c3642, f873733e, 117c9bb4, 9927ccb6, 3a9267d2, f7956187) are separate commits. Old §3 assertions all kept (has3, taps===2, screens[1].pid night2, aff down, Danh down, one night) on the «Đổi người» road; `names()` / story-spine-fix only skip the subOf link (the law-2 «not a card» rule), nothing weakened. Old save: 3d (pending pick «tw» card) PASS; deserQ rebuilds every queued night card from pid + pp, so a saved set card gets the new set.

## Shots (scratch only, E has no Cloudflare key — not uploaded)
/tmp/claude-0/-home-user-cung-tuong-mong/049c8d04-d203-5e3d-a0e8-69f21156d9c3/scratchpad/shots/{fold,ipad}-{1-night-screen, 2-nang-turned-link, 2b-nang-one-tap-result, 2c-link-rival-picker, 3-result, 4-hidden-pregnant, 5-nhe-result}.png (night-flow-shot.js). Looked at each: 1 = 3 cards, nothing cut; 2 = turned Nặng card «Thì thầm bên gối · nặng», Tùy duyên, «Đổi người ›» under the odds, Thành names «Quý phi <tên>», ✓ on the edge, no gap / cut (Fold + iPad); 2b / 3 = night-end picture «Đêm mặn nồng»; 2c = kit portrait picker, default centred, ‹ › and ✕, name tag readable.

## Advisory (not FAIL, pre-existing kit face rendering, same on LIVE)
A1. The kit face turns «có khi ngài sinh nghi <tên>: Danh -3» into the row «thiện cảm --, Danh -- khi thành» without the person's name, so a player may read the Danh loss as hers. Kit face parser (B kit keeper), whole family — not this unit's text.
A2. whisper-tgt.js is stale since E2-NIGHT-FLOW (4 FAIL on LIVE too): retire or overwrite to the night-flow canon (follow-up for FOREMAN E2).

## Verdict
**PASS review/e2-night-sublink-rv-e2 b9a7598f** (descendant of LIVE 052e8a4f). Landing conditions: B card r11/r12 LIVE first (LE-4); SIZE OK from B kit keeper PENDING; the base's G1 KIT_TALK one-core fail fixed by the B kit keeper in r12. No LAND READY line written (E lands via LE-4).
