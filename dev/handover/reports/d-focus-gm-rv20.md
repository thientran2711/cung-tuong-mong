# RV-D-20 — review/d-focus-gm 2a6e063d (D-FOCUS-GM 1–4) — for FOREMAN D

PRIORITY #1 CHECK: OD law 2/3 + OD L2677–2678 (Tốn exact; STAT changes on Được/Mất = marks; conditions not results) + law 4 + law 9 + law 11 | main f6fbea44 (LIVE) | review/d-focus-gm 2a6e063d on review/d-chain-r2 5c501874 (RV-D-17 PASS) | claims D-FOCUS-GM rows. D ruling kept: evidence COUNTS in Mất stay exact (law 6c).
KIT CHECK: reuses kitFaceOf / kitParse / optLine, jone K-TIER-RANGE kline (kit kitLineRange, j19), j63 «Cần» row; no kit file (jk* / j19) or CSS touched by the unit (verified in the diff). KIT_CHECKLIST lines touched: plaque rows (marks, one khắc). kit-std below.

## VERDICT: FAIL 1 — review/d-focus-gm 2a6e063d

Unit = delta 5c501874..2a6e063d (6 commits, 17 files, +252/−31). Deleted files vs base: **0**. Ancestry: 5c501874 is an ancestor (lander restacks on LIVE after lc51-b, as ordered).

### FAIL 1 — law 3 (Tốn exact) + ONE-khắc family: a TIER-door plaque whose tier is itself a range shows a false «0 khắc» and a second Tốn range
- Repro (real tap, `node dev/test/d-focus-gm.js <url>`, Fold 755x1000, world «Hoa Linh Vận»): «Dò la» (tier door P5) lifted plaque Tốn = **«0 đến 2 khắc · Bạc 0 đến 62 · 1 đến 2 khắc · Bạc 0 đến 23»**. Its tier card: «Dò la · nhẹ» Tốn «1 đến 2 khắc, Bạc 0 đến 23» (that tier holds 2 ways), «Mua chuộc cung nữ · vừa» «2 khắc, Bạc 62», «Sai cung nữ thân tín lấy lòng · nặng» «2 khắc». True face = «1 đến 2 khắc · Bạc 0 đến 62». No tier takes 0 khắc; two khắc pieces on one plaque. The unit's own harness gate FAILS on it («plaque Tốn = the tiers' price range, nothing the tiers do not take»). Seen in 1 of 4 P5 tier plaques across my 6 runs (the other worlds have a 1-way nhẹ tier → «2 khắc · Bạc 0 đến 82», correct). This is the worker's open item (c-2) «not reproduced»; it is not on the out-of-scope list.
- Caused by this unit: efcaf827 `dev/build/jdf.js` dfOneFace `F.tonL=tl(d)` — a tier door's plaque Tốn now prints the jone `kline` Tốn (base printed the host's bare «1 khắc», which hid the Bạc). The kline comes from `dev/build/jone.js:216–217` (`RL` = each tier row's `x`; a multi-way tier's `x` is already a range line) → kit `kitLineRange0` (`dev/build/j19.js:77–78`) parses only `N khắc` / `<stat> N`; a range piece «1 đến 2 khắc» goes to `tonX` (printed as is) and that variant counts as paying no khắc → «0 đến 2».
- Fix family (D side, no kit edit): feed kitLineRange the variants it can read. In jone, for a tier with ≥2 open ways, pass that tier's member lines (one variant per way) instead of its range line (or pass both ends). Then the K-TIER-RANGE face is right for every consumer of `kline`: tier doors P5 / P6, maid ndo / dola / xtri, chest «Vu oan nàng» (voRange, single-way tiers today). Or, if B prefers, KIT REQUEST: kitLineRange0 reads «a đến b khắc» / «<stat> a đến b» as min/max of that variant. Gate: plot-scan or d-focus-gm-lines, every tier-door plaque: at most ONE khắc piece, no «0 đến» low end unless some tier really pays 0, no «đến» piece left in tonX. Mutation: put the range line back → FAIL.

## Claims checked (code + runs)
| claim | result |
|---|---|
| ONE door plaque Được/Mất = picked member line (`d.mx`), tier door = kline | OK — plot-scan focus base **FAIL 96** → branch **PASS**; harness: every ONE / tier door lifted face == expected |
| «Nhờ giúp đỡ» real outcome marks from BAL (helpAsk: BAL.ag.cx2.help.bac / ag.ev.one / help.fail / rcv.help.danh) | OK — lines gate (b) |
| unsigned oán/ghen falls signed → marks (jaudit pvOan, ally, Thỉnh an → BAL.talk.thinhGhen, j24 apSorry, j7) | OK — gate (a)/(d); one-core PASS (thinhGhen set once) |
| «Xin Hoàng hậu giáng» condition → Cần (j15 rvXRes) | OK — gate (e); my mutation rvXRes=identity → FAIL 2 |
| «Vu oan» talk option = the vo* act her tap runs (voKeyFor/voOpt; j25 keeps vk + shows tonX; runAct VO_OLD spends once) | OK — gate (f); my mutation vk="frame" → FAIL 14. Code read: if the band's vo* act is not ok the option is not pushed — the old frame tap would also return "" (runAct VO_OLD → voTierFor), so no live button is lost |
| ONE-door plaque Tốn = picked member's own Tốn + other ways' pieces (no host khắc) | OK — harness «own khắc = khắc taken» PASS on Fold + iPad; my mutation (own Tốn off) → FAIL 2 «1 khắc · 2 khắc» |

## Gates (my runs, offline build, CTM_IMG_BASE="", images blocked)
| gate | base 5c501874 | 2a6e063d |
|---|---|---|
| d-focus-gm-lines.js | **LINES FAIL 48** | **LINES PASS** ×2 (bad 0, page errors 0); REPORT no-mark set ⊆ base (nothing new) |
| mutations (mine, on the built page) | – | rvXRes id → FAIL 2 · Vu oan old frame → FAIL 14 · pvOan unsigned → FAIL 17 · dfOneFace off → plot-scan FAIL 96 · own Tốn off → harness FAIL 2 · j7 typed «thêm 10» → LINES PASS (not covered by any gate; the fix is correct by reading, note 3) |
| plot-scan SCAN_VIA=auto,talk,focus | focus FAIL 96 | **SCAN PASS** |
| plottap (DC_ONLY=plottap d-chain.js) | – | **D-CHAIN ALL PASS 17/17** |
| one-core-guard | – | **PASS** (fails 0) |
| kit-std SUBS=0 REPORT_ONLY Fold+iPad | 6 (2 rules: court X06 ×4, X08 ×2) | 6, the same findings ≤ base |
| d-focus-gm.js real taps Fold 755x1000 + iPad 1180x820 | – | serial ×3: **ALL PASS 72/72 · 74/74 · 80/80**; 3 runs side by side (4 browsers at once): 77/79, 65/66, 70/72 |
| quickcheck | not run (offline, CDN 403) | – |

Flake vs fault (the worker's 76/77 «Khiêu khích» iPad lift): **flake**. iPad «Khiêu khích» lifts and passes in all my runs. The fails in my side-by-side runs were (i) a plaque that did not lift on the tap / a ✓ that ran nothing (took 0 khắc, ONE.last null), (ii) iPad home-maid «no cur», (iii) a day card («Kính sự phòng») under the ✓. All three happen only under the load of 4 parallel browsers, never in the 3 serial runs. This is harness timing. The one real FAIL in those runs is FAIL 1 above.

Shots (offline, images blocked; /home/user/wt/rv20-shots, not in git), looked 3×: Fold «Hãm hại» lifted: Tốn «2 khắc · Đức 3» (one khắc), Được the real harm text, Mất «nàng ta biết là ta, oán ta · Đức −−», odds «Rất vững», marks only. iPad «Hãm hại»: Tốn «2 khắc · Đức 2 · Hạ độc: Đức 10 · Hạ độc: Bạc 20 · Ngáng chân: Đức 4» (other ways' prices shown, one khắc), Mất marks. Out of scope, not caused by this unit: «Lấy của» Tốn cut («(chưa làm đư…») on both devices (kit, d-focus-gm-b).

## Laws touched
2: no new chain or tier-in-tier added; Dò la/Ly gián 2nd card is out of scope (d-focus-gm-b). · 3: fixed for every claim except FAIL 1. · 4: thinhGhen in BAL; «Nhờ giúp đỡ» reads BAL; one-core PASS. · 6c: evidence counts stay exact (D ruling). · 7: odds in words. · 9: no kit part made; K-PCARD-DOORFACE filed for B in KIT_REQUESTS.md (correct route). · 11: family scans present (lines: every talk line × 26 people + every act card; plot-scan focus; harness). · 12: Fold + iPad.

## Notes (not blocking)
1. The committed `index.html` at 2a6e063d is STALE: it was built at efcaf827 and lacks the e9305cd1 / 2a6e063d code (`voRange` 0 hits; the rebuilt page has 4). The lander must rebuild (already the plan). Never fast-forward that file as it is.
2. `jevdoor.js:96` comment names `voFace`, but no such function exists (nit).
3. The j7 «các con khỏe» line is signed from BAL (correct), but no gate reads it (my mutation passes all gates). Add it to a family scan if j7 options are choice faces.

## Fix order for the successor
FAIL 1 only (jone kline variants, or the KIT REQUEST route), + a gate and a mutation. Re-run: lines, plot-scan focus, harness serial ×2 both devices. Everything else stays as it is.

Cleanup: worktrees /home/user/wt/rv20 (branch, built), /home/user/wt/rv20b (base); outputs /home/user/wt/rv20-out; offline build helper /home/user/wt/rv20-build.sh <wt>. Nothing pushed to any code branch. No CDN review folder used.
