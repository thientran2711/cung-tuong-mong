# BIG REVIEW — review/d-ps-oan 51f9f3da (D-PS-oan, play-stopper: covKill killed her with no warning)
Reviewer: session_01964izFDWuUDRiqjdJuapAy (opus) for FOREMAN D c2 session_01964izGXrzuwvuQ8y8m8TGv · brief briefs/d-ps-oan-rv.md · 28/11 ~23:40Z. START_CTX ≈ 4 % (own estimate).

PRIORITY #1 CHECK: OD flight plan 28/11 18:05Z/18:25Z (play-stopper «life ending with no warning») | main LIVE c2ac3711 → 7bf48fc5 during review (jcover.js:85 unguarded on LIVE; tuantang-warn-r2 law-11 red 1) | review/* : kietSave guard family already on main (jsign.js:55, j3:198, j14:56, j42 ×8, jkc:359, jkc2:270) — the fix reuses it | claims D-PS-oan row (hunter session_01964izBpSk9ESQNqimAGDiD).
KIT CHECK: reuses the existing «Sắp kiệt sức» card (jsign PEND.kiet → Q item, kit option rows, oddsChip words) — no UI change; kit-std-scan (coregates G4 96) total 6, baseline 28.

## Verdict
**PASS 29b8b570 (FF from LIVE 7bf48fc5)** — review/d-ps-oan-rv = 51f9f3da + LIVE c2ac3711 + rv test commit 3cf9300c + LIVE 7bf48fc5 (clean merges, no conflict). Root index.html = a fresh build of the sources (only CTM_BI / BUILD id differ). Lander: rebuild index.html/sw.js (CDN host 403 here: build_site.sh stops at assets.py).

## Claim checks
| check | result |
|---|---|
| the guard is the SAME shared one | YES — `S.suc<=0&&!(typeof kietSave==="function"&&kietSave())`, word for word the guard of the other 16 sites; kietSave = window.kietSave in jsign.js (no private copy) |
| law 11 family scan | `kiet-scan.py`: 17 Sức-0 death sites; tuantang-warn-r2 law-11 line **unguarded 1 on LIVE → 0** on the merge; tuantang-warn-r2 FAIL on LIVE (rc 1) → 38/38 PASS, page errors 0 |
| law 4 one core | one-core-guard PASS (no new inline number; hit = BAL covB().wit.nang.hit, floor = BAL.kiet.floor) |
| law 7 wording | card text «Ta ngã quỵ, tưởng đã không qua khỏi; may còn chút hơi tàn … Sức còn 1», options with odds words Tùy duyên / Có cơ, no % (seen on Fold + iPad); result line «ngươi thoát chết trong gang tấc. Sức -30.» |
| law 6a the end stays real | 2nd covKill Sức-0 after the warning → dead (my check + new sweep C1b, Fold + iPad) |
| old save | S.kiet deleted before the blow → created on first use, she lives, card shows (Fold + iPad); quickcheck part 2 old save from LIVE loads + plays a buổi, errors 0 |
| co-op | coop-e2e cannot run (ctm-coop worker host 403). covKill runs in the shared rival-act road (no sync field touched); coregates coop-one-world (seeds 3 + 7) PASS on the merge, same as LIVE |
| sweep honest | `d-ps-oan-sweep.js` C1 **FAILs on the LIVE build** (dead:true, no card) and with MUTATE=nowarn; PASSes on the merge. Gap found: no check that the second Sức-0 still kills → rv added **C1b** + MUTATE=nokill (makes C1b FAIL) — commit 3cf9300c, test only |

## Gates (merge; Fold 755x1000 + iPad 1180x820 where browser)
| gate | merge | LIVE |
|---|---|---|
| one-core-guard | PASS | — |
| kiet-scan / tuantang-warn-r2 | unguarded 0 · 38/38 | unguarded 1 · FAIL |
| d-ps-oan-sweep (33 cards × every option, real taps) | ALL PASS Fold + iPad, 163 option runs ok, page errors 0 (roll=fail pass not re-run; hunter ran it) | C1 FAIL |
| ob-oan | ALL PASS 27 | |
| oan-pace | ALL PASS 33 | |
| punish-tier (browser) | ALL PASS Fold + iPad, page errors 0 | |
| punish-tier-scan.py | FAIL 1 j99succ.js:115 raw_cold | same FAIL (pre-existing) |
| poison-road | 35/35 | |
| undef-scan | FAIL 1 (BLG) | same (pre-existing) |
| coregates G1–G4 | G1 PASS · G3 kit-conform MISSING 340 (kveil loader stays: CDN 403) · dialog-fixed 2 · look-dedupe 6 · q-softlock 8 · next-dead 4 · press-keep · manifest-guard (CDN 403) | identical on LIVE (look-dedupe 6, q-softlock 8, next-dead 4, dialog-fixed 2, MISSING 341) → environment / pre-existing, none from this branch |
| time-spill-guard | pass line | |
| quickcheck part 2 | **PASS** (open 2225 ms, old save ok, perf render 303/263, tab 542/508, buổi 1670/1565, tasks>200 27/26) | part 1 «built» blocked by CDN 403 → checked by hand: BUILT_SAME |

## Shots (scratch, not in git; looked at 3×)
fold-kiet-0..2, ipad-kiet-0..2 — the «Sắp kiệt sức» card after covKill: full card, 4 roads + «Để sau», odds words, nothing cut, no horizontal overflow. Card pictures blank = CDN 403 here (not a fault).

## Laws touched
1 two-way: NPC witnesses keep their own road (covKill consort/servant/maid branches unchanged; NPC Sức-0 has kietNpcSave in j14/j42) — OK · 3 gain-and-loss: card roads unchanged — OK · 4 OK · 6a OK (second blow kills) · 7 OK · 9 kit: no new part — OK · 11 whole family 0 unguarded — OK · 12 both devices — OK.

## Nits (not blocking)
- The result line keeps «Sức -30» while Sức shows 1 after the floor — true (the blow was 30), fine.
