# B-KIT-PERF — K-PERF-RECALC (kit CSS without costly :has) — report

PRIORITY #1 CHECK: OD 0 | ledger 0 | claims B-KIT-PERF (this seat) | main: jk3.js:543, jvfrz.js:58, jfigseal.js:96, j93.js:127/550 (no prior fix) | review/*: buoi-perf-kitreq 1100dc3b (request text, reused), buoi-perf-2 6525d653 (F tools reused: buoi-pixel-same, buoi-force-trace/table, cdn-cache — copied untracked, not committed) | claims none other.
KIT CHECK: reuses kit §106 kitCover (jvfrz), kit tab row k3CatTabs / kitTabStick (jk3), jlag2 renderAfter flush; no new UI part, no look change.
Session session_01N1tNP6Lc4Zdw7uiUoMWFHe · depth 3 · START_CTX ~3 %.

## Branch
`review/kit-perf-recalc-2` @ **c97b520d2** (origin/main 5b9b9830 ancestor ✓). Source commits 2699c5e1 + fdf83cfd (+ bad1a1bba jnhv line), tests c483477b, merges + rebuilds.
(`review/kit-perf-recalc` 68859902 is STALE: the restack could not be force-pushed from this seat, so it moved to the -2 branch.)
KEEPER OK: B-KIT-ROWS-4 on 68859902 (11:55Z); B-KIT-ROWS-5 on 908aee2f (byte-equal kit diff). The jnhv line (bad1a1bba) sent to B-KIT-ROWS-5 for OK.

## What changed (kit CSS / kit JS only, law 9 + law 11)
| # | before (LIVE) | after |
|---|---|---|
| 3 | jk3 `#panel *:has(+ .kcattabs),#panel *:has(+ .kinv){margin-bottom:0!important}` — sibling :has re-tested on every #panel insertion | `#panel .kpre-row` (same specificity); `kitPreRow()` (jk3) marks the previous element sibling of every #panel .kcattabs/.kinv: #panel MutationObserver + kitTabStick + kitInvFit + jlag2 raFlush start (render fits measure the same margins) |
| 1 | jvfrz `html.kcov #game>.kcov-u *, *::before, *::after {animation-play-state:paused}` — whole covered subtree (~23k matches) restyled at each veil on/off | KIT §106.4 `kcovAnim`: CSS-animation hosts of covered parts (getAnimations subtree) get `.kcov-a`; rule pauses `.kcov-u .kcov-a` + ::before/::after; an animation born under the veil (animationstart / later check) is set to time 0 = how the old rule held it (same loop phase after); marks cleared on uncover; no getAnimations → `html.kcov-all` keeps the old rule |
| 4 | 9 body-level :has rules: jfigseal:96, j93:127 ×2, j93:550, j87:618, jkrev:86, jrail:95 ×2, jnhv:326 (LIVE 6d7126ea) | KIT §106.5 `kitBodyHas()` + table `KIT_BODYHAS` (jvfrz): `body.kbh-<k>` while `document.body.querySelector(<same selector>)` matches; one body MutationObserver re-tests only on overlay-touching changes + flush at render end; specificity kept (class repeated, `:not(#kbh-x)` for an id) |
KIT.md: §106.4, §106.5, one line under the `#panel .kcattabs` rules (kpre-row, never a sibling :has).

## Same-kind :has scan (whole game, after the fix)
body/html-level: **0** (was 9). Sibling `:has(+/~)`: 4 left, NOT the cheap pattern (scoped, rare mutations): j93:469 `#rtoast:has(>.kmseal) …+.ksen`, jcui:73 `.kg82act:not(:has(~ .kg82act))`, jk4:853 `.pcname:has(~ .pcrk)`, jksize:800 `.opts:has(~.kscue.sib.on)`. Scoped container :has (not fixed, cheap scope): `#modal:has(.ktn-pop)`, `.dlg:has(.ktn-pop)`, `header.hud:has(#k3room…)`, `.k3body:has(.kmuc)`, `#ov:has(> #kg82)` (new on LIVE 5b9b9830), `.cards/.pcb/.opts/.rbtn:has(> button.ka)` family. ~121 `:has(` occurrences total; candidates for a later pass: the `:has(> button.ka)` grid family (j63/j79/jk3).

## Proof
| check | LIVE | new |
|---|---|---|
| kit-perf-recalc-eq.js (new test: class marks == old :has selectors at every step + rAF bursts; running anim under veil has .kcov-a) | — | PASS 4933 checks, 0 mismatches (Fold+iPad, 3 turns, 68859902); c97b520d2: PASS 3183 checks, 0 mismatches, 0 page errors (2 turns) |
| kit-frame-same.js (new test: frozen frames, panel + stage boxes, tabs act/inv/rel/fac/art/kid/staff, Fold 755x1000 + iPad 1180x820) | LIVE→LIVE 71/71 equal | LIVE→new **53/53 byte-equal** (a Chromium crash on tab inv in some runs: skipped frames only) |
| buoi-pixel-same (F tool, 3 synchronous turns) | LIVE→LIVE PASS | FAIL on timing only: diffs = idle-sway phase, timed notice toasts, NPC count. CONTROL: LIVE + one empty MutationObserver (no look change) gives the SAME 40125-px diffs → the tool is timing-chaotic for any perf change; frame test above is the look proof |
| veil-freeze.js Fold+iPad (9 veils) | PASS | PASS |
| kit-std-scan REPORT_ONLY Fold+iPad | FAIL 16 (2 rules) | FAIL 16 (2 rules) = LIVE |
| quickcheck.sh --runs 5 (908aee2f vs LIVE 1a63f5e8, iPad CPU 4x interleaved) | — | perf PASS: median new/live render 246/288, tab 504/612, **buổi 1587/1890 ms**, tasks>200ms 28/41; core gates FAIL only G4 92b-look-family = pre-existing flake (look-family-scan on LIVE 1a63f5e8: 2/2 runs FAIL 1 mood panel, same kind) |

## RecalcStyle per buổi, iPad CPU 4x, traced (buoi-force-trace --turns 6 --lives 4, same save; L1/L2 cards matched 2/2)
| life | forced recalcs old / new | elements restyled old / new | forced style ms (6 turns) old → new |
|---|---|---|---|
| L1 | 677 / 706 | 47674 / 29038 | 3425 → 2374 (−31 %) |
| L2 | 650 / 642 | 47812 / 24018 | 3594 → 2078 (−42 %) |
| L3 | 758 / 740 | 50800 / 28084 | 4128 → 2701 (−35 %) |
| L0 (cards 3/2, unmatched) | 724 / 665 | 48739 / 25164 | 4417 → 2049 |
Per buổi ≈ 570–690 ms → 345–450 ms: **≈ −150…−250 ms / buổi on iPad (traced)**, at/above F's estimate (130–250 ms for #3+#1+#4). Unforced frame recalc ms 114–126 → 18–39.

## Risk (weighed)
- #4 classes flip in a microtask, not inside the same task as :has did: JS that reads an overlay rule's computed visibility in the SAME task as the mount sees it one tick later — can happen · small (visibility only, no layout) · mitigated by the render-end flush; caught by kit-perf-recalc-eq + kit-frame-same. 
- #1 an animation born under a veil runs ≤1 frame before its time-0 reset — rare · small · caught by veil-freeze + eq.
- Verdict: gain is larger — ~30–40 % less style time per buổi on iPad, no look change in any frozen frame.

## Handover (if a successor is needed)
Worktree /home/user/wt/kperf (branch review/kit-perf-recalc-2), scratch tools untracked there (dev/measure/buoi-force-*.js, lib/cdn-cache.js, dev/test/buoi-pixel-same.js, mksave.js — from review/buoi-perf-2). Save used: scratchpad save1.json (made by LIVE 7914b64d, seeded 12345, 2 buổi). Next: reviewer B-RV-2.
