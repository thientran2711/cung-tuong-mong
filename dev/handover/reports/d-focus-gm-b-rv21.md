# RV-D-21 — review/d-focus-gm-b dee63278 (one landing unit over 5c501874) — for FOREMAN D

PRIORITY #1 CHECK: OD law 2/3 + OD L2677–2678 (Tốn exact; Được/Mất marks) + OD 26/11 ~22:43Z («Thôi» cards removed; ✕ closes) + DELEGATE-NOMG (owner 25/11 ~04:12Z, «Tự ra tay» card stays) + law 9 + law 11 | main 59bfd421 (LIVE) | review/d-focus-gm-b dee63278 = review/d-focus-gm 2a6e063d (RV-D-20 FAIL 1) + D-FOCUS-GM-5, on review/d-chain-r2 5c501874 (RV-D-17 PASS) | claims: D-FOCUS-GM-5 row (archived). D rulings kept: evidence counts exact (real objects, law 6c); the 2nd card stays.
KIT CHECK: reuses kitFaceOf (jfocus), kitParse, kitLineRange (j19, K-TIER-RANGE), kitCancelIx / kit-x (KIT 32.10), jdf dfOneFace / dfActs; no kit file (jk* / j19 / j3) or CSS touched by the unit (diff checked). KIT_CHECKLIST lines touched: plaque rows (Tốn exact, one khắc, marks). kit-std below.

## VERDICT: FAIL 1 — review/d-focus-gm-b dee63278

Unit = 5c501874..dee63278 (9 commits, 18 files, +358/−32). Deleted files vs base: **0**. 5c501874 is an ancestor (lander restacks on LIVE after lc51-b).

### FAIL 1 — RV-D-20 F1 still open: multi-way tier-door plaque Tốn doubles ranges (law 3, one-khắc family). It is fixable on the D side, it was not fixed, and the plaque is worse than LIVE's
- Repro (my probe `/home/user/wt/rv21-probe/tier.js`, every tier door's plaque Tốn as dfActs draws it, 3 worlds; and the unit's own harness `node dev/test/d-focus-gm.js <url> 6`):
  - branch dee63278: **every** P5 «Dò la» door whose nhẹ tier holds ≥2 ways (4/4 in my worlds): plaque Tốn «**0 đến 2 khắc · Bạc 0 đến 40 · 1 đến 2 khắc · Bạc 0 đến 15**» (Sử Ngưng Hoa; same shape Nam Cung Chỉ Lan, Diệp Tịnh Nghi, Liêu Ninh Hương). Tiers: nhẹ «1 đến 2 khắc · Bạc 0 đến 15» (2–3 ways), vừa «2 khắc · Bạc 40», nặng «2 khắc». True face = «1 đến 2 khắc · Bạc 0 đến 40». The harness: **FAIL 1/184** «iPad Vu Ngân Chúc «Dò la» (tier door P5): plaque Tốn = the tiers' price range, nothing the tiers do not take».
  - LIVE 59bfd421 / base 5c501874: the same doors' plaque Tốn = «1 khắc» (dfOneFace does not exist there). Incomplete (hides Bạc, understates khắc), but it states nothing false. The unit's plaque adds a false «0 khắc» low end, two khắc pieces and two Bạc pieces — a regression this unit introduces (efcaf827 `jdf.js` dfOneFace `F.tonL=tl(d)` on the kline). Per the foreman's order it must not land waiting on a kit fix.
- Not a kit-only fault: the bad input is made in D code. `dev/build/jone.js:216` builds `RL` from each tier ROW's `x`; for a tier with ≥2 open ways that `x` is already a kitLineRange line (`jone.js:181–182`, «1 đến 2 khắc · Bạc 0 đến 15»), and kitLineRange0 (`j19.js:77–78`) reads only `N khắc` / `<stat> N`, so the range pieces go to `tonX` and that variant counts as paying 0. jone.js is in this unit's diff (d.mx), so it is D's file.
- **Proof the D-side fix works** (scratch build, not pushed): one line in `dev/build/jone.js:216`, a multi-way tier gives its member lines as variants:
  `const RL=[].concat(...(OK.length?OK:R.slice(0,1)).map(x=>{const F=(x.T||[]).filter(y=>!y.off&&String(y.x||"").trim());return F.length>1?F.map(y=>String(y.x)):[x.x]}));`
  → probe, 3 worlds: all 7 multi-way P5 doors «1 đến 2 khắc · Bạc 0 đến 52 / 0 đến 40 / 0 đến 48» (one khắc piece, true range), single-way doors unchanged («2 khắc · Bạc 0 đến 82»), maid ndo / xtri / dola unchanged, 0 page errors; harness on that build **ALL PASS 175/175**.
- Fix family (law 11): apply that line (or the equivalent) in jone; every consumer of `d.kline` then reads right (P5 / P6 plaques, maid ndo / dola / xtri, chest «Vu oan nàng»). The kit request K-TIER-RANGE-DUP can stay as hardening for B (kitLineRange0 reading «a đến b» pieces), but it does not block this unit. Gate: add to `d-focus-gm.js` (or plot-scan focus) a forced multi-way case so the check does not depend on the random world (today it hit in 1 of my 3 harness runs); mutation: put the row `x` back → FAIL.

## Key points checked
| point | result |
|---|---|
| (1) F1 tier range dup | **FAIL** above (D-side fixable, not done; worse than LIVE) |
| (2) «Thôi» kept as data = the kit ✕ | OK. `j3.js:94` kitCancelIx finds the no-fx close option and the kit hangs the ✕ on it; no kit file touched. thoi-live-scan on the branch: **PROBED 183 · WITH CLOSE CARD 0** (183 in my env vs the worker's 369; 0 either way). Shots Fold + iPad «Dò la»: two cards «Tự ra tay: Nghe ngóng» / «Giao cho người làm», no «Thôi» card, ✕ in the title, lifted card Tốn «Bạc 15» exact, Thành / Mất marks («thiện cảm −− · oán ta ++»). The harness drives the ✕ (mutation kitCancelIx → −1 FAIL is the worker's; the ✕ is present in every b-run) |
| (3) (e) dfNoHint | OK. `DF_HINT` drops only pieces starting «Bày mưu » / «ra tay ngay chỉ » from the plaque Mất (the j70FaceLine Kèm road); real outcomes stay. lines base 5c501874 **FAIL 158** (hint-in-Mất etc.) → branch **PASS**; my mutation dfNoHint → identity: **LINES FAIL 133**. Hint not lost from the game: the road stays on the act card's Kèm row (person card); the focus plaque shows no road until B's K-PLAQUE-NOTE (note row) — correct route, not a blocker |
| (4) gates | table below |

## Gates (my runs, offline build CTM_IMG_BASE="", images blocked; servers :8931 branch / :8932 base / :8933 LIVE)
| gate | base 5c501874 | dee63278 |
|---|---|---|
| d-focus-gm-lines.js | **LINES FAIL 158** | **LINES PASS** (bad 0, page errors 0) |
| mutation dfNoHint → identity | – | LINES FAIL 133 |
| d-focus-gm-b.js real taps Fold 755x1000 + iPad 1180x820 | – | **ALL PASS 132/132** (alone); 137/138 when run beside the lines scan (1 Fold «Tung tin đồn (nơi chốn)» card did not lift = load flake, the same class RV-D-20 saw) |
| d-focus-gm.js real taps | – | run 1 hung (renderer 100 % CPU, no output 21 min, killed — the hang class the worker also saw once); run 2 ALL PASS 100/100 (no multi-way P5 in that world); run 3 **FAIL 1/184 = FAIL 1** |
| same harness on my jone-fix build | – | ALL PASS 175/175 |
| plot-scan SCAN_VIA=auto,talk,focus | – | **SCAN PASS**, page errors 0 |
| plottap (DC_ONLY=plottap d-chain.js) | – | **D-CHAIN ALL PASS 18/18** |
| one-core-guard | – | **PASS** (fails 0) |
| kit-std REPORT_ONLY SUBS=0 Fold+iPad | FAIL 6 (2 rules) | FAIL 6 (2 rules) = base |
| thoi-live-scan | – | PROBED 183 · WITH CLOSE CARD 0 |
| deleted files vs base | – | 0 |
| quickcheck | not run (offline, CDN 403) | – |

Shots (offline; /home/user/wt/rv21-shots, not in git, no CDN folder), looked 3×: Fold + iPad 2nd card «Dò la» (above); Fold + iPad lifted «Hãm hại» plaque: Tốn «2 khắc · Đức 3» / «2 khắc · Đức 4 · Ngáng chân: Đức 4» (one khắc), Được real harm text, Mất «nàng ta biết là ta, oán ta · Đức −−» marks, odds «Rất vững». Seen, not this unit: «Lấy của» plaque Tốn cut (K-PLAQUE-TONCUT, B); Fold «Đức −\n−» mark wraps (kit nit).

## Laws touched
2: no new chain or tier-in-tier; the 2nd card stays (DELEGATE-NOMG). · 3: FAIL 1 (false «0 khắc» + doubled Tốn on multi-way tier plaques); (e) Mất now real outcomes only. · 4: no number typed; one-core PASS. · 6c: evidence counts exact = D ruling; the kit marks them (K-EVID-EXACT, B, not worsened by this diff). · 7: odds in words. · 9: no kit part made; 4 KIT REQUESTs filed (correct route). · 11: family scans present (lines, plot-scan focus, thoi-live-scan, two harnesses). · 12: Fold + iPad.

## Notes (not blocking)
1. The committed `index.html` at dee63278 is STALE (last built at efcaf827: `dfNoHint` 0 hits; rebuilt page 5). The lander must rebuild; never fast-forward that file as is.
2. The tier check in d-focus-gm.js depends on the random world (multi-way nhẹ in 1 of 3 runs) — force one case (gate in FAIL 1).

## Fix order for the successor
FAIL 1 only: the jone.js:216 line above (D side) + forced gate + mutation. Re-run: d-focus-gm.js ×2 serial both devices, lines, plot-scan focus, plottap. Everything else stays.

Cleanup: worktrees /home/user/wt/rv21 (branch, built), rv21b (base), rv21l (LIVE), rv21f (scratch fix + mutation, never pushed); outputs /home/user/wt/rv21-out; probe /home/user/wt/rv21-probe; build helper /home/user/wt/rv21-build.sh <wt>. Nothing pushed to any code branch.
