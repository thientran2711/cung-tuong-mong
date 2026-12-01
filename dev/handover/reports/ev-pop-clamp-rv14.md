# RV-D-14 — review of review/ev-pop-clamp **1427cecc** (EV-POP-CLAMP) · verdict **PASS 1427cecc**
Reviewer RV-D-14 (opus), for FOREMAN D session_01964izFdVJRm2vBKhDEMHT8, 01/12. Review only: no fixes, nothing pushed to main, no PR.
PRIORITY #1 CHECK: OD law 3 (after-tap result names exactly what changed) + law 4 one core | main 482f9c25 dev/build/j1.js `apply` (core apply) | review/* review/ev-pop-clamp 1427cecc only (new unit, no earlier review) | claims EV-POP-CLAMP row (session_01964izE6iLw7tdUW4BfF62M).
KIT CHECK: reuses kitStatFx (KIT §57.1, jstatfx) + kfNumbers result card — no kit, CSS or markup change (dev/kit/KIT_CHECKLIST.md: no checklist line touched). kit-std REPORT_ONLY SUBS=0: branch **6 = LIVE 6** (same 2 rules).

## What the branch is
- FF of LIVE: 482f9c25 is an ancestor of 1427cecc (ahead 1, behind 0). 3 files: dev/build/j1.js (3+/3−), dev/test/pop-clamp-scan.js (new, 74+), index.html (5+/5−). **0 deleted lines outside the 3 replaced j1 lines and the 5 rebuilt index lines; no file deleted.**
- index.html: rebuilt here from the branch sources (assemble.py + the build_site.sh index step) → **byte-identical** to the committed file. sw.js = LIVE (CDN 403, lander rebuilds — as the worker said).

## Code read (j1.js `apply`, the one source)
`b0[k]` = the stat before (first time each key is met), the stat logic is untouched (same loop, same sg / spG / clamps), then every queued pop flies `at(k) − b0[k]` and a 0 flies nothing. `at()` only reads (S[k], S.maid.loyal; the `mat` getter is a pure count, and jagknow strips `mat` before core apply, so no double pop). No new number, no BAL read (law 4: nothing computed for show except the real difference). Every caller (ap67, chooseM fx, go, the j11 coin wrapper) goes through it.

## Stat results unchanged (only labels) — checked
| check | LIVE 482f9c25 | branch 1427cecc |
|---|---|---|
| Seeded A/B, same loaded life (ser→deser), 400 random multi-key apply() steps incl. sung (traits/pace), maid Lòng, th/hh, Bạc floor, edges at 0/100, and a sucCap drop to 60 for steps 200–399 | state after every step | **identical to LIVE (all 400 snapshots byte-equal)** |
| same run: label ≠ real Δ | 227 | 7 (see note N1, same on LIVE) |
| same run: a label flown where the stat did not move | 151 | **0** |
| pop-clamp-scan core sweep (53 cases × Fold + iPad): applied Δ column | — | equal to LIVE in every case (one sung «plain +5» row differs between runs only because each run rolls its own life: lanhlung trait 0.7×; the seeded A/B above rules it out) |
| scan mouse taps: applied Δ | Sức +3 · Bạc −25 · mixed −6/−5/+3 | **same** |

## Labels (law 3) — rises past the cap AND drops past the floor
- `STUB_CDN=1 node dev/test/pop-clamp-scan.js` branch: **ALL PASS 7** (static 8 sites all checked; core 53/53 Fold + 53/53 iPad, incl. past cap +10 → +2, past floor −10 → −3, at cap / at floor → nothing, Bạc 3 −10 → −3, maid Lòng; mouse taps 3/3 both devices; 0 page errors).
- Same scan on the LIVE build: **FAILED 4** (core 34 wrong per device, taps «Sức past cap» +12 for +3 and «Bạc past 0» −40 for −25). `MUT=prepop` on the branch: **FAILED 4** (34 + 2 taps per device). The scan bites.
- Δ = 0 → no label (no zero pop, no double pop): 0 in the 400-step A/B, «at cap / at floor» rows fly nothing.

## Real taps — Fold portrait 755x1000 + iPad landscape 1180x820 (shots looked at 3×, scratch only, deleted)
| card | device | before | LIVE labels | branch labels | real Δ / result card |
|---|---|---|---|---|---|
| j67 ALT67 rd:rc-nc-o14#open «Nhờ người quen lo liệu, không dùng bạc» (Tốn Sức 20) — mouse tap | Fold (roll won) | Sức 14 | Sức −20, Sức +6, Danh +2 | **Sức −14, Sức +6, Danh +2** | Sức −8 net (14→6), Danh +2; card «Được Danh +2 · Mất Sức −8» |
| same | iPad (roll lost) | Sức 14 | Sức −20, Danh −2 | **Sức −14, Danh −2** | Sức −14 (→0/100), Danh −2; card «Mất Danh −2 · Sức −14» |
| j7-035 «Mượn cây bút khác…» (Sức +) at a full bar | Fold + iPad | Sức 100/100 | **Sức +5** | **nothing** | 0 |

On LIVE this road's twin flies −20 (the worker's −28 was measured on ev-choice3-r2 + this j1; same class). j7-035: the j7c card opens in the kit ring (person ring band covers the hand until the person is tapped), which my harness did not drive; the option was taken through `chooseM(i)` — the exact handler a tap calls — on the real built card, same result on both devices. Labels sit in the top bar, readable, nothing cut, no overflow, 0 page errors.

## Gates
- oldsave-r1 (LIVE 482f9c25 assembled as .tmp/old.html): **16/16** ok.
- one-core-guard: **PASS** (fails 0, inline 2623 ≤ baseline 3592).
- kit-std-scan REPORT_ONLY SUBS=0: **6 = LIVE 6**.
- quickcheck: `dev/tools/quickcheck.js` run directly on the built root vs the LIVE index (the .sh build step needs the CDN, 403 here): **QUICKCHECK PASS** · open 2272 ms · old save ok · perf median of 3 new/live: render 280/236 ms, tab 465/411 ms, buổi 2021/2649 ms, tasks>200 ms 32/23 (inside perfgate; the change is a few reads per apply — run-to-run noise).

## 18 laws (the ones the work touches)
- 3 gain-and-loss + clear result: **improved** — after the tap the flying number is the real change (ALT67 −14, full bar → nothing). PASS.
- 4 one core: no new number or second value; one-core-guard PASS. PASS.
- 9 kit first / KIT CHECK: no UI part made or changed; kit-std = LIVE. PASS.
- 11 whole group: one source fixed (core apply); static family scan closes the 8 label sites and FAILS on a new unchecked caller; I also grepped every KSF.q / feedback path (j11 coin wrapper = real Bạc rise; others carry no stat number). PASS.
- 12 two devices: Fold 755x1000 + iPad 1180x820, looked 3×. PASS.
- 7 wording: no player text added. 1, 2, 5, 6, 8, 10, 13–18: not touched (13: PRIORITY #1 CHECK present in brief and report).

## Notes (not FAIL items)
- **N1 (pre-existing, same on LIVE):** when sucCap has DROPPED below Sức (age: `khOf` falls with `khAge`; only khHit calls khFit), the next apply of ANY stat clamps Sức silently (A/B: Sức 100 → 60 on an apply without `suc`, no label). The drop is the body's age, not the tap, so a label under the tap's result would also mislead; if wanted, the home is a «Sức giảm vì tuổi» line at the month tick (khFit on age), not core apply. For FOREMAN D to file or park.
- **N2 (law 3 BEFORE the tap, face, not this branch):** ALT67 face says «Tốn Sức 20» while she holds 14 and pays 14. Same lane as finding F (thd_sach#7 «Bạc −» without number) — ev-choice3 / kit hint.
- Known, out of scope (filed): K-LABEL-NET (two-step change → net card label), thd_sach#7 face.
- The scan's «over sucCap» row is weak in a young life (sucCap 100 → start 100, so it tests a plain −3); the A/B above covers the real over-cap clamp.

## Repro
Worktrees /home/user/wt/rv14 (1427cecc) and /home/user/wt/rv14-live (482f9c25), sparse. 1×1 png stub; `STUB_CDN=1 STUB_CDN_PNG=<png> node dev/test/pop-clamp-scan.js <out>` (branch; copy the scan into the LIVE tree for LIVE; `MUT=prepop` for the mutant). A/B probe and the tap driver (a scratch copy of dlgs-play.js with a TAPRX/PRESET tap stage) lived in scratch only, not pushed.

~ctx ≈ 55 % at the end; no handover needed (review finished).
