# e2-end-reveal — the kit ending reveal wired to EVERY ending (worker E2-END-REVEAL, for FOREMAN E2 ROOT c3 session_01DgYSWnuadnwTx7cVs3Lkd7)
START_CTX ~3 % · depth 4 · branch **review/e2-end-reveal 9687d62a** = review/kit-end-reveal-rv16b 104cfe09 + LIVE 32d2c3f5 (merge 39df0ea2) + LIVE 052e8a4f F bundle 3b (merge 9687d62a; LIVE moved during my quickcheck); index.html/sw.js conflicts → rebuilt with dev/site/build_site.sh, source auto-merged. Commits: code 6df5aa18 + cb0d1a33 (webkit fix) · test 82d47ff2 + 0fec1467.
PRIORITY #1 CHECK: OD 02/12 ~13:35Z (ENDING REVEAL) + OD 03/12 ~03:05Z «LOOK OK K-END-REVEAL» + OD 03/12 ~03:15Z ONE SIZE TABLE + OD 21/11 ~04:00Z + OD 01/12 21:20Z END-DIR-ART | main LIVE 32d2c3f5: BAL.endc (jbalge.js), jendcard endDirOf / S.endDir, img/end-bg-*.webp | review/* kit-end-reveal-rv16b 104cfe09 (kitEndReveal, RV-16 PASS) | claims E2-END-REVEAL = this seat (CLAIMS 03/12 04:05Z).
KIT CHECK: reuses kitEndReveal (K-END-REVEAL, KIT §91.8) UNCHANGED (law 9), the §91 end card «Một kiếp nhìn lại» (j32 over()), the kit death ink (j93 kitInk) — NO new kit part, NO CSS, NO size typed.

## What changed
| file | change |
|---|---|
| dev/build/jendrevw.js (NEW, assembled LAST, after jrebirth = outermost over() wrapper) | wraps over() ONCE: on the call that ends the life (was alive → now dead; never in a co-op stand-in life CW.ctx / quiet) it calls `kitEndReveal({dir, title, line})` on top of the end card j32 queued (the kit hides the card while it plays; tap → the card) |
| dev/build/jbalge.js | `BAL.endc.rev.kick` = the kicker words {ge «Đại kết cục» · live «Kết cục» · dead «Mệnh tận»} — the same words the end card already prints; ONE table, no word typed at a call site |
| dev/build/assemble.py | + jendrevw.js after jrebirth.js |
| dev/test/e2-end-reveal.js (NEW) | coverage + real screen + old saves (below) |

Mapping (ONE table, law 4): direction = `S.endDir` from jendcard `endDirOf` (the endc mapping LIVE since endcard-2/3) → picture = the kit's chain over `BAL.endc.dir[dir]`: `.next` (C END-DIR-ART, used the moment it is on the CDN index) → `.bg` (LIVE img/end-bg-*.webp) → `.art`. Title = `«<kick> · <S.kend>»` (S.kend = jend endName, the card's own title). Line = ONE sentence of the passage the card prints: its legacy sentence when it NAMES a title she earned («Sử sách chép ngươi là “…”»), else its first sentence (the direction's opening, or jleave's «what came after»); a plain death with no passage → the first sentence of the card text t; never empty. (First try used the legacy sentence always → a Nữ đế got «Sử cung chép tên ngươi chỉ một dòng…»; changed.)

## Call sites — before → after (law 11; `node dev/test/e2-end-reveal.js --skip-b [--url BEFORE.html]`)
153 call sites of over() / die() / kcEndDo / kc2End / kcEnd / succEnd in dev/build (list: `--sites`) — every one ends in over(), so ONE wrapper covers all; no per-site code.
| family | endings | BEFORE (kit base 104cfe09) reveal ok | AFTER reveal ok |
|---|---|---|---|
| grand (GE_CAT; exit → own direction, stay → later death) | 176 | 0 | 176 |
| rare (RARE97: 47 road + bd_/pt_ + «_11») | 103 | 0 | 103 |
| closure (code-built over() heads + 13 SUCC_END + spec heads incl. theo-ht, lãnh cung for life, biệt cung) | 48 | 0 | 48 |
| home road (kcEndDo / kcMarry / kcEnd / kc2End) | 17 | 0 | 17 |
| plain deaths | 5 | 0 | 5 |
Per ending checked: reveal called EXACTLY once; dir = S.endDir ∈ BAL.endc.dir; title «kick · name» both non-empty; «Mệnh tận» iff the card is a death card, «Đại kết cục» on every grand exit; line non-empty, no % / tag / {placeholder}; a second over() on the dead life reveals nothing. Directions (after): tu 224 · roi 52 · theo 33 · quyen 26 · giu 12 · ht 2.
Co-op: each seat's own life ends through its own over() → its own reveal; a stand-in life computed for the other seat (jcoopthin withSeat: CW.ctx, quiet) never shows one. NPC lives have no end screen (no reveal needed).

## Pictures — which directions still wait for C END-DIR-ART
| dir | shown now (loads, px wide) | C END-DIR-ART (BAL.endc.dir.next) on the CDN index |
|---|---|---|
| giu | img/end-bg-grand.webp (1536) | no — waits for img/end-dir-giu.webp |
| quyen | img/end-bg-throne.webp (1536) | no — waits for img/end-dir-quyen.webp |
| roi | img/end-bg-leave.webp (1536) | no — waits for img/end-dir-roi.webp |
| theo | img/end-bg-rare.webp (1536) | no — waits for img/end-dir-theo.webp |
| ht | img/end-bg-fate.webp (1536) | no — waits for img/end-dir-ht.webp |
| tu | img/end-bg-death.webp (1536) | no — waits for img/end-dir-tu.webp |
All 6 wait for C. No code change needed when C lands: the kit picks `.next` as soon as the file is on the CDN index (KIT_CDNHAVE).

## SIZE (owner 03/12 ~03:15Z)
No figure / frame / font size typed anywhere in this unit (jendrevw.js has no CSS and no number; sizes are the kit part's). The kit size guard (kit-size-guard in quickcheck core) does NOT exist on this base (no such file in dev/test, dev/tools, coregates.sh) → not run; nothing in this diff for it to measure (no figure). **PENDING: B kit keeper «SIZE OK <sha>»** before landing.

## Tests
- all three parts re-run on 9687d62a (merge of LIVE 052e8a4f): **E2-END-REVEAL all pass (72 checks)**.
- e2-end-reveal (A) coverage: **349/349 PASS**, page errors 0 (BEFORE 0/349).
- e2-end-reveal (B) real screen, Fold 755x1000 + iPad 1180x820, 6 directions (giu Thái phi · quyen Tân đế đăng cơ · roi Xuất cung · theo Được ban hôn · ht Cùng người du ngoạn thiên hạ · tu death): **ALL PASS** — reveal opens over the queued card (card hidden), dir = S.endDir, painting loaded + covers the area under the top bar, gold title + line whole/inside/above the button, REAL tap on the button → «Một kiếp nhìn lại» visible; page errors 0.
- e2-end-reveal (C) old saves vs LIVE 052e8a4f: **PASS** — a LIVE save on an open end card reloads on its card with NO reveal replay; a LIVE in-play save → ends (Thái phi) → ONE reveal (giữ phận); page errors 0.
- quickcheck --runs 3 vs LIVE 32d2c3f5: **QUICKCHECK FAIL — none from this unit** (3 runs; last = 9687d62a vs LIVE 052e8a4f, 2493 s):
  - run 1 (82d47ff2): **G4 30-webkit-syntax FAIL = MINE** (regex lookbehind in jendrevw sentence split → Safari < 16.4 parse error) → FIXED cb0d1a33 (lookahead only); gate re-run: 0 hits.
  - run 2 (cb0d1a33): G1 «frozen list grew 2331 → 3592» = LIVE moved to 052e8a4f (F onecore-4 shrank the baseline) while my branch still held the old one → merged LIVE (9687d62a); one-core-guard now 2331 = 2331 PASS.
  - run 3 (9687d62a): play part: open 2678 ms · old save ok · perf median new/live render 381/331, tab 504/587, buổi 2749/2383, tasks>200 58/82. FAILs: perf longTaskMaxMs 5558 > 5000 (LIVE itself 5167 > 5000 on the same box) + day longTasks200 73 > 72 (LIVE median 82) = box noise; G4 50-coop-one-world seed 3 «merged vs host differs: S.court.tq» (a week merge, no life ends there → over() / jendrevw never runs; seed 7 PASS); G4 90-button-crawl 1 dead button «Cất đồ, ra Tiền sảnh» on the Dưỡng Tú viện selection screen (no ending; known flake class in endcard-3). Per-gate A/B on LIVE not run.
  - KIT-STD-SCAN (inside quickcheck, g4-96-kit-std-scan, Fold + iPad): **PASS — total 0 (baseline 28)**.

## Shots (looked at every one; not in git — /home/user/wt/e2rev-shots/, 24 PNG + 4 sheets)
Fold + iPad × 6 directions × (reveal final frame, summary card). Self-check: painting fills the whole area under the top bar on both devices, no gap; gold titles whole (Fold «Cùng người du ngoạn thiên hạ» wraps to 2 balanced lines, iPad 1 line), kicker above, one line under the rule, button «Một kiếp nhìn lại» clear of the text; mourning tone (tu) desaturated with silver title. Summary card under it = the LIVE endcard-3 card (some still show «Kéo xuống» = the known K-END-FIT kit dependency, not this unit).

## For FOREMAN E2 (no STOP, decisions not mine)
1. Death path = TWO scenes: the kit death ink (j93 kitInk, KIT §91, its own button) THEN the reveal, then the card (2 taps). Both are kit parts, sequenced by the kit queue; I did not change either (law 9). If MAIN wants one scene on a death (reveal only), that is a kit call → KIT REQUEST to B (drop kitInk when kitEndReveal follows).
2. A plain death's line is the card's own cause sentence (e.g. «Bệnh nặng.») — short; a richer death epilogue would be new words (VANPHONG pool) → MAIN call.
3. UI-tour: E has no Cloudflare key → not uploaded. MAIN / C-LOOK-1 can shoot: `node dev/test/e2-end-reveal.js --skip-a --shots OUT` on branch review/e2-end-reveal 9687d62a.
DISK HAZARD: dev/tools/rt-serve-build.sh does not exist on this base — nothing to change.
