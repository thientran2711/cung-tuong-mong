# RV-E2-63 — review of review/e2-logsync-family a8b3c815 (E2-LOGSYNC-FAMILY)

Reviewer RV-E2-63 (opus) session_01DgYSWoC45ZNFUmwWXGhG16, depth 2, opened by FOREMAN E2 root-c1 session_01DgYSWnTfenCcHiR8z79tmA. START_CTX ~3 % (own estimate; get_session reads 0). Size BIG (log / numbers / save).

PRIORITY #1 CHECK: OD law 3 (result names exactly what changed, real numbers) | main dev/build/jlogsync.js (LIVE e3831aa9; origin review/log-sync / log-sync-r2 = its history) | review/* review/e2-logsync-family a8b3c815 (this unit); related review/e2-backlash-parity-rv-e2 d0fe9ee8 (spot fix 70b9e5cf reverts on merge, §4) | claims E2-LOGSYNC-FAMILY session_01DgYSWotsFG74yAX77Pz5sS (author, done) — no other reviewer.
KIT CHECK: reuses the existing Sổ ghi log line, result card rows and chips, Tuần lục person page (kitRelRows); no kit part added or changed — the marker is an invisible character, no CSS (dev/kit/KIT_CHECKLIST.md: no line touched; kit-std-scan not run: no UI part touched).

rv branch **review/e2-logsync-family-rv-e2** = a8b3c815 + merge LIVE e3831aa9 (20505aa7; CHANGE.txt union, built files rebuilt; LIVE delta adds no NPC stat token — grep of its + lines) + **reviewer fix 87e1cf5b** (§2) + test b3842e46 + CHANGE line b27f396c + merges LIVE 3edaeb16 (81332154) and 98fc3b0d (5fb2d302), built-only conflicts.

## 1. Laws
| law | result |
|---|---|
| 3 clear result | ✓ after the fix: Sổ ghi rewrites only her tokens; NPC tokens print their real ap change (owner test, bot, real taps); **found + fixed**: Tuần lục still read every marked NPC number as hers (§2). |
| 11 whole group | ✓ scan 361 literals → MARKED 92 · FACE 95 · HERS 76 · OPEN 98; I read all 98 OPEN: her own results, label-before-name («Danh ${NM(t)} -n», no token), children's Tài, absolute values («Sủng ${v.sung}», not a token), faces (jhtseek x:), inner literals already inside lwOf (jshelf 304) — no NPC token left unmarked in a log line. Second family = the CONSUMERS of the Sổ ghi text: jlogsync (author), log-sync-inpage (author), **Tuần lục j87 (missed → fixed)**, j87 prize-bracket drop (missed → fixed), jnotice ntRow (cosmetic only, label already odd on LIVE), j93 KM_BAR / j63 KA_STAT / jk2b (faces / arrow bars: no marked arrow token seen in bot, 0 marked text in faces). |
| 1 two-way | ✓ lwOf(p,…) for any p ≠ her; her own lines unchanged (lwOf(S,s) = s); co-op withSeat swaps S so a guest's own lines stay hers on the host. |
| 4 one core | ✓ no BAL key added; printed numbers = applied change or the BAL constant as before. |
| 2 / 7 / 9 | no button, no %, no UI part. |

## 2. Reviewer fix 87e1cf5b — Tuần lục follows the owner marker (law 3 + 11)
j87 `WKE_TOK` reads «<Name> Danh -3» → that person. With the marker the LW stood between the name and the stat word, so the name no longer attached and the token went to **her** page (who «me»); a marked Sủng went to Hoàng thượng's «để tâm đến ta» row. Probe (wkeTokens, same lines both builds):
| line | LIVE e3831aa9 | a8b3c815 (author) | rv 87e1cf5b |
|---|---|---|---|
| «X Danh -3» | X | **ME** (regression) | X |
| «X vấp ngã … Danh -3.» | ME | ME | X (person the sentence is about) |
| «X: Sủng +2» | Hoàng thượng → her Sủng row | same | X |
| «Quý phi X đoạt giải (Sủng +2, Danh +2)» | HT / ME | HT / ME | X (bracket dropped again, r1 rule) |
| «X lén bán trâm, Bạc +10, Danh -3» | ME / ME | ME / ME | X |
wkBookData end to end: LIVE / author put «Danh -3», «Danh +3, Đức +2» of the NPC on HER page; rv puts them on the NPC's page with the numbers, her page empty. Fix: `⁣?` allowed after the optional name; a marked token → the named person or (wkBookData) the person the sentence is about, never «me» / the emperor's Sủng row; the prize-bracket lookahead reads the marker. dev/test/logsync-owner.test.js gained 9 «tl» cases: author build **FAIL 9/9** (all NPC numbers on her page), rv **PASS** (cases 29 · fail 0). CHANGE line names Tuần lục.

## 3. Tests (run by me)
- logsync-owner.test.js: rv **PASS 29/29** (20 author + 9 Tuần lục) · LIVE e3831aa9 **FAIL 9** (marker off) · page errors 0.
- Bot audit logsync-owner.js, NEW seed (sens 999, 6 × 100): lines 1233 · marked 19 · marked = real 18/19 · NPC rewrites 4 = all read: 2 marked festival lines folded twice by logChoice (shown = written, real), 2 her own lines (pmLadMonth «Bảng tài nghệ … Danh +1», only p===S prints; heuristic hit because NPCs got +1 the same tick) → **0 NPC token rewritten**; foreign 27 = her own net-zero claims (jtd thỉnh an Đức, jnet thiếu lễ — author §7, follow-up) — none an NPC's.
- U+2063 never seen as text: real taps (below) DOM scan: only inside result-card text nodes, 0 attributes (aria / title); no glyph in the Fold / iPad shots; scrollWidth = clientWidth (755 / 1180). Bot run DOM observer: 0 marked text nodes / attributes in faces. Regexes: j1 LW_RX has no lookbehind (Safari < 16.4); my j87 change adds none. Save: marker stored in S.logs (JSON-safe, 2 per line); old saves carry unmarked lines → jlogsync only reads the current window (LG reset on load), Tuần lục reads them as LIVE did. Co-op: state sync only, no text compare; host runs a guest's acts under withSeat (S = guest) so her tokens stay unmarked.

### Real taps (Fold 755x1000 + iPad 1180x820, scratch /home/user/wt/rv63-shots, looked at each)
Festival «Tiết Vạn thọ» (ffavDay), tap «Dâng lễ chúc thọ» with the mouse, then save → read the slot → reload → deser.
| device | Sổ ghi / card line | NPC real | her header = saved = reloaded |
|---|---|---|---|
| Fold | «… Một vị Quý phi: Sủng +1; Ngươi được khen lễ độ.» (card chip «Quý phi ???: Sủng +1 · Ta được khen lễ độ») | Sủng 74 → 75 | ✓ Sủng 20 · Danh 20 · Đức 35 · Bạc 6 · Sức 67 · Sắc 74 |
| iPad | «… Một vị Tần: Sủng +2; Ngươi được khen lễ độ.» | Sủng 50 → 52 | ✓ Sủng 20 · Danh 20 · Đức 40 · Bạc 80 · Sức 80 · Sắc 50 |
Odds words on the faces (Mong manh / Hiểm), no %, 0 page errors.

## 4. Merge with review/e2-backlash-parity-rv-e2 d0fe9ee8 — author §6 proved
Scratch merge rv 87e1cf5b + d0fe9ee8 (scratch, not pushed): git conflicts only index.html / sw.js (rebuild). Without the lander line: logsync-owner **FAIL 1** (npc jroute rtNgBack: 70b9e5cf «nàng Sủng … và Danh …» relies on the removed word rule). With the line: **PASS 20/20** («Hoàng hậu X mang tội vu cáo phi tần: Sủng -10 · Danh -8 · …» = real −10 / −8), backlash-parity **PASS** (cases 9 · clean 0 · oiled 0), blood-parity **PASS** (60 · AFTER split 0).
LANDER LINE (dev/build/jroute.js rtNgBack, replaces the whole `const on=acc===S?…;const ln=…;` line):
```
 const ln=`${pre||""}${Nm(acc)} mang tội vu cáo phi tần: ${lwOf(acc,`${statTxt("sung",ds)} · ${statTxt("danh",dd)}`)}${dO?` · ${Nm(mom)} oán ${nm(acc)} ${balSg(dO)}`:""}${dG?` · ${Nm(acc)} oán ${nm(mom)} ${balSg(dG)}`:""}.`;/* E2-LOGSYNC-FAMILY: the accuser's numbers carry the owner marker (lwOf: her own line unchanged) */
```

## 5. Quickcheck
Quickcheck 81332154 vs LIVE 3edaeb16 (`quickcheck.sh --runs 3`, interleaved): **perf PASS** · open 2316 ms · **old save ok** (LIVE save loads + plays a buổi, 0 errors) · median new/live render 228/230 ms · tab 322/327 · buổi 1576/1531 · tasks>200 20/19. Core gates PASS incl. 90-button-crawl (GATE PASS, 0 sure faults), 30-webkit-syntax (0 hits), 31-webkit-boot, 50-coop-one-world, kit-std-scan 0 — except three, each A/B'd alone vs LIVE:
| gate | rv | LIVE alone | read |
|---|---|---|---|
| 92b-look-family | FAIL 1–2 | FAIL 1 (rerun; first run PASS) | the same «Tâm trạng · Ngươi» ✕-tap flake on both builds; no look panel touched |
| 95-next-dead | FIX-6 FAIL 4 | FIX-6 FAIL 4 | same count, pre-existing (RV-E2-58/59) |
| 96-noise-hygiene static | TEXT-HYGIENE FAIL 1 | FAIL 1 | j52.js:55 data-why leak from LIVE D-PLAY-A 62df2fe7; runtime hygiene PASS; noise-day advisory |
First quickcheck b27f396c vs e3831aa9: perf PASS (231/239 · 368/378 · 1495/1728 · 24/28), old save ok; its button crawl hit the 600 s hook cap (box busy) → re-run alone: **BUTTON CRAWL PASS · 106 taps · FAIL 0 · dead 0**.
Final sha 5fb2d302 = 81332154 + merge LIVE 98fc3b0d (jemo / jrank figure code only, built-only conflicts; no log builder): logsync-owner PASS 29/29, webkit-syntax 0 hits.

## 6. Not this unit (noted)
- Author §7: her own net-zero claims (jamove «ban Sủng +2», j85 / jtd thỉnh an Đức, jaudit thiếu lễ) — builders should print the real result; follow-up unit.
- jnotice ntRow (kỳ-ngộ rumour row) takes the clause before a stat as the chip owner («Bồi bổ,: Sức +5») on LIVE too; the marker adds only an invisible char to that label.
- Screen readers: U+2063 is a default-ignorable format char (not spoken by VoiceOver / TalkBack in normal reading); copy-paste keeps it (invisible).

## 7. Verdict
**PASS 5fb2d302** (review/e2-logsync-family-rv-e2; descendant of LIVE 98fc3b0d) — ★ LAND READY. Law 3 + 11 hold: the Sổ ghi rewrites only her tokens, every NPC number prints its real change, 0 NPC rewrites on a new seed; one reviewer fix (87e1cf5b: Tuần lục follows the marker) + its test. FOR LE-2 when review/e2-backlash-parity-rv-e2 lands with or after this: replace the rtNgBack `const on=…;const ln=…` line by the §4 lander line (70b9e5cf wording reverts to lwOf(acc,…)); proved on scratch merge (owner test 20/20, backlash-parity PASS, blood-parity PASS).
Scratch shots /home/user/wt/rv63-shots and scratch worktrees deleted with this verdict.
