# F-G4-HYG report (worker, depth 5, START_CTX ~19%)
PRIORITY #1 CHECK: claims 96-noise-hygiene 8 hits (old qc reports) | main j52.js:55 + jselxd «ta ta» | review/* none | claims F-G4-HYG (this).

RV READY review/f-g4-hyg 21d21f40 (FF of LIVE 4cece446; 2 commits: 4e38aa1f gate, 21d21f40 text + rebuilt).

## (a) j52.js:55 data-why — the GATE was wrong, game line untouched
Static scanner read the attribute NAME `data-why` (nested template fragment `disabled data-why="…"`) as English leak («why» has w). Not a player-visible leak; D-PLAY-A Cần row kept.
Fix dev/test/text-hygiene.js statics: strip HTML attribute names before `="`; the quoted VALUE is still scanned.
Mutation proof (temp build dir): data-why value with «undefined», «thiện cảm thiện cảm», «50%» → leak / dup / pct all still FAIL (3 faults). Static on LIVE sources: new 1 → 0 (frozen list unchanged, 283 frozen).

## (b) runtime faults the real-tap robot saw on LIVE (3, not 1)
| line | LIVE | now |
| «Ta thấy nàng ta ta lục rương…» (yard seed) | dup «ta ta» ×2 | 0 |
| chip «…dâng lễ lớn cầu con ở Phụng Tiên điện: 3 tháng tới dễ có thai hơn nhiều» 96>90 | long | 0 |
Cause 1: data said «nàng ta»; the screen wording pass (j84) adds «ta» → «nàng ta ta». Fixed at source: «Ta thấy chính nàng lục rương lúc chiều.» in dev/handover/content/selscene/days.md + regenerated jselxd.js (gen_selxd.py, identical output).
Cause 2: jgthai.js:111 NPC branch; dropped «lớn» and «nhiều» (86 letters ≤ 90; same meaning).
LAW 11 family: scan of every literal «ta ta» in dev/build/*.js = 0 (only 2 comments); raw «nàng ta» in data is the normal form, only this one line collided with the pass; vp-doubled PASS. data-why family: 1 site (j52.js:55).

## Gate result
96-noise-hygiene.sh on branch: TEXT-HYGIENE static PASS, VP-DOUBLED PASS, NOISE-SAMPLER-PURE 9/9, runtime PASS (faults 0, NEW 0). Caveat: this run's robot saw only 165 distinct lines (first LIVE run 1368), noise-day ADVISORY FAIL «0 full days» (robot ended early; advisory, same on LIVE) — runtime evidence is thinner than the LIVE run, the 3 known lines are fixed at source. Full quickcheck not run by me (F-QC2 owns qc).
