# F-REDTESTS review — F-RV14 (reviewer of FOREMAN F c4, session_01UV1SzkXiQwAdopKBzr5qQK)
depth 5 · START_CTX ~6 % of 1M · reviewed review/f-redtests f185d6da (FF of LIVE 918e1419) → review/f-redtests-rv 4754f24f
PRIORITY #1 CHECK: source reports/b-kit-pk.md SEAT 2 §C (MAIN 220 order 21:40Z) | main dev/test/balance-core.js, dev/site/assets.py ALWAYS, dev/build/jseason.js ssCeil, jil.js ilStock | review/* boot-life-family-2 (test helper, not used), f-origin (BAL.start.o, landed) | claims F-RV14 = this seat.
KIT CHECK: no UI file touched (diff = jseason.js 1 line, assets.py rule, 3 tests, built index.html / sw.js / assets.json) — no frame, chip or row changed; kit-std-scan not applicable.

## VERDICT: PASS 4754f24f (review/f-redtests-rv; FF of LIVE 918e1419 = f185d6da + reviewer test fix 4754f24f, test only, build unchanged)

## 1 balance-core (test reads BAL.start.o)
| check | result |
|---|---|
| branch test on branch build | PASS 39/39, 0 page errors, 3 reruns all green |
| own mutation A: j2 `tamco:origRoll(B0.tamco)+14` | rc 1, 9/9 origin rows red |
| own mutation B: j2 `suc:B0.suc-5` (Sức, newly checked) | rc 1, 9/9 red |
| FOUND: line «NPC start = LIVE rstats … sac>=40 && tai>=30» in the same file | STALE (f-origin moved NPCs to the same table, j8 rstats npcOrigRow − lift). Flaky: 40 starts → 4 red on branch, 1 red on LIVE; the LIVE run of the new test file went red on it (Tài 25). Law 11 (same family, same file). |
| reviewer fix 4754f24f (test only) | NPC check reads npcOrigRow(v) / BAL.start.npc.def minus BAL.start.npc.lift: 600 NPCs 0 outside the row; mutation rstats `sac … -30` → red; balance-core 3/3 runs green |

## 2 assets.py: emo-anim/<set>-act- out of core
| check | LIVE | branch |
|---|---|---|
| assets.json core | 2067 files | 1185 files 50.9 MB |
| files whose group changed | — | exactly 882, all core→lazy, all `img/kit/emo-anim/<set>-act-*` (14 sets × 63: bg bt cc cl cy emp hh nn pt qu tg tt tv ty; th- was already lazy) |
| other families excluded from core | — | none (whole-file diff of assets.json: no other group change, same 33 925 files) |
| shared seals gian / gian-out / gian-back / khoc, still seals img/kit/emo-<set>act-* | core | core (unchanged) |
| emoanim-lazy.js Fold 755x1000 + iPad 1180x820 (own run, HOST, SW on, CDN live) | — | ALL PASS: 945 clips / 15 sets, 0 core; online 90/90 per device; 0 HTTP errors; offline played clips 90/90 from SW; never-played offline 0/45 (= LIVE th- rule) |
| «Tải hết» | — | jload oaBase walks every MAN.files row (lazy included, sorted last) — still fetches the set clips |
| fallback when a clip is missing | — | jemoseal kesPartsState: «wait» → probes then leans; «no» (offline, never played) → no lean, the still seal stays (code read) |
| on-screen lean UI check (own harness) | — | NOT COMPLETED: a fresh start stops on the Luân hồi origin screen, injected seals stayed blocked; covered by the game-path probe test above. seal-lean-video.js is stale on LIVE too (null .hidden at line 15). |
| first-run / old save | — | first-run: core no longer waits for 380 MB; set clips are on-use only (lean probes before playing) — nothing that a screen needs at first paint lives in the family |

## 3 save leak: jseason ssCeil pieces → ilStock
Code read: ilStock(e,1,p) = ilEnd (marks used, IL_USED.add(iu) → the census no longer parks a «net» record) + S.il.stock[kind(.uses)] += 1 (counted stock, one number per kind — save stays small). No RNG draw. Law 6c: the piece the ceiling turns into silver is now a real counted piece in the Nội vụ phủ store, traceable; before it vanished from the chest (LIVE census parked it as «net»).
| run (r10e-save-size, seeded bot, plain start) | LIVE | branch |
|---|---|---|
| new life, 1 year: used-up consumables in the store | 0 → 15 (aldau net 5+5…) | 0 → 0 (two runs) |
| LIVE year-2 save, 1 more year | 15 → 27 | loads, 15 → 0 (old stuck net records cleaned) |
| S.il.stock after 1 year | aldau only (71 / 2) | aldau + tea (trahop 29, tragoi 43), yensao 8, thanbac 7, silk, lx cosmetics — the pieces that used to vanish now counted |
| save chars/yr | +507 k | +489 k |
Same-seed numbers: the harness is not deterministic across builds (ser() length already differs at turn 0: 72 675 vs 71 933, before any ssCeil), so the year-end stats differ by run, not by this change; the change itself draws no RNG. ilStockTake now finds more counted stock for later issues (real goods reused, as designed by RV-187).
inv-stack: FAIL 9/27 on BOTH LIVE 918e1419 and branch, identical failing lines → pre-existing, not this branch.
UI-tour: no store frame is touched (S.il.stock is not drawn in any frame; grep of `.stock` UI readers) — no tour needed.

## Laws touched
4 one core: test reads BAL (PASS). 6c real objects: improved (PASS). 11 whole group: assets rule by family pattern (PASS); balance-core NPC line was the same stale family → fixed by reviewer. 16: perf budget D15 left untouched (correct; perf still OVER 84 MB > 62 → FOREMAN decision as the worker wrote).

## Quick check (alone, final sha)
`bash dev/tools/quickcheck.sh` alone on 4754f24f vs live 918e1419: build = committed (not NOT BUILT) · open 2540 ms · old LIVE save loads + plays a buổi, 0 errors · perf median new/live render 290/287 ms, tab 446/417, buổi 1946/1955, tasks>200ms 25/30 · browser part QUICKCHECK PASS. CORE GATES: only G4 96-noise-hygiene = TEXT-HYGIENE new 1 «j52.js:55 data-why» — IDENTICAL on LIVE 918e1419 (known LIVE fault, not this branch); NOISE-DAY advisory (0 days measured, non-blocking). Total 2223 s.
No CDN review folder used; scratch shots deleted.
