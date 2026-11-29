# WHISPER-TGT — pillow talk picks its target (owner 29/11 ~20:22Z, OD L2843-2844)

PRIORITY #1 CHECK: OD L2843 (this task, MAIN REC applied) + two-way row 24 «pillow slander» (jtwoway BAL.tw.g.pillow, jagemp pillowDo / pillowNpc) | main: j8.js night2 (auto target = lowest rel, NO knowledge test), jagemp.js pillowO/pillowDo/pillowNpc (NPC side already exists → reused, law 1), jkring.js §104.2 wiring A (every person-picker frame → vòng người, reused), jopic kgt portraits, ACTS «act-thi-tham-noi-xau-h» own picture (already on CDN) | review/*: no whisper / pillow-target branch (grep whisp|pillow|tgt|night* over 3441 review heads) | claims: none.
KIT CHECK: reuses the person-picker option (`kgt` / `kgp` cards + «Thôi» = kit ✕, as PEND.evpick / itarget / plantsv), kitRing wiring A (vòng người, BAL.kring device cap), kitPick plaque «Chọn» (word chip), kitOdds ladder words, kitOptPic own act picture. No new chip / row / frame.

## Root cause of the owner's shot
`PEND.night2` took `liveRivals(false).sort(rel)[0]` — the rival she likes least, **whether or not she knows her**. A stranger's name is masked by j61 (rank only, faded «Tần») and her portrait is the unknown silhouette → jopic gave the card a face slot with no painting. Reproduced at b27055c1 on iPad 1180x820 (card «Thì thầm nói xấu Quý nhân», empty picture).

## What changed
| file | change |
|---|---|
| j8.js night2 | `n2Known()` = live rivals she knows by face AND name (j61 `kitKnown` + `kitKnownName`, ONE knowledge record; `knows()` only if j61 absent), sorted by rel. Card «Thì thầm nói xấu…» (only when someone is known) shows the default target's odds word + «chọn người: X hay N người khác ngươi biết»; tap → night2 again with `pp.pick:"tw"` = one `kgt` card per known rival, each with ITS odds word, + «Thôi» (back to the talk, nothing paid). The night (nightFx) is paid once, on the final pick. 2+ sons → «Xin cho con…» → `pp.pick:"son"` (`kgp` cards); 1 son → «Xin cho <tên>» as before. The picker IS night2, so jnight stamp, jlogsync order, co-op NAF_NT, night music / scene all keep working. |
| jagemp.js pillowO(a,s,t) | odds now also − target's Sủng / o[4] (he believes less against his favourite) + speaker's Tâm cơ / o[5]; pillowNpc passes its target → same rule both sides (law 1). |
| jtwoway.js | BAL.tw.g.pillow.o = [30,2,3,10,**6,5**] + comment (law 4). |
| jkring.js wiring A (kit, all person pickers) | (a) a NIGHT frame (cls «night») opens the ring on its own night picture (kitEvBanner → ev-night2-*), not the place by day; (b) «Chọn» plaque carries the card's odds word (first KIT_ODDS word in the card) — before, every person-picker ring showed «Chọn» with no word. |
| picture | the card now gets its own painting act-thi-tham-noi-xau-h (already on CDN; it was hidden by the stranger's face slot). No art request needed. |

## Law 11 — whole family (scan: `python3 dev/test/person-card-scan.py [--auto]`, 74 person-named option titles in dev/build)
| card (pillow talk / audience naming ONE person) | before | after |
|---|---|---|
| j8 night2 «Thì thầm nói xấu X» | AUTO: least-liked rival, may be a stranger (masked name, no picture) | picker of known rivals, odds per target, own painting |
| j8 night2 «Xin cho <con>» | AUTO: mySons()[0] | 1 son: as before; 2+ sons: «Xin cho con…» picker |
| j8 night2 «Xin tha cho cung nữ bị phạt» | names no person | unchanged (no target to pick) |
| j8 «Tiến cử <cung nữ của ta> hầu thay» | her own maid (only one) | unchanged |
| NPC pillow slander (j75 → pillowNpc) | own target (spite), odds without target | same pillowO with target (law 1) |
| j2:190/193 Thái y viện «Xin thuốc cho <con>» (bạc) / «Cầu xin ngự y cho <con>» (Sủng) (MAIN 206 rec, follow-up) | AUTO: weakest child | 1 child: as before; 2+ in need: «… cho con…» → PEND.kidmedpick (j8; kgp cards, weakest first, «Thôi»), cost paid on the pick (fx), the khắc on the act tap as before |
| j42:214 «Mang quà sang cung X» | an NPC's own route (her goals) | left as is (MAIN 206) |
Audience (yết kiến) has no person-naming card (j41/j77 only «Xin yết kiến»).

## Tests
- `node dev/test/whisper-tgt.js file://…/dev/index.html <out> 755x1000,1180x820` → ALL PASS both devices (only-known list, stranger never offered, odds words no %, picker + portraits, Thôi pays nothing and returns, pick pays the night once and hits THAT rival, odds lower against a high-Sủng target, NPC same rule, sons picker + son pick, Thái y viện child picker (both roads, weakest first, cost on pick), ring on night picture, no page errors).
- Looked at stills (scratch, not in git): night2 Fold + iPad (4 cards, whisper card painted, odds chip «Tùy duyên»), ring Fold + iPad on the bedchamber picture with real names/portraits.
- kit-std-scan (`REPORT_ONLY=1`, full mode incl. sub-tabs, Fold + iPad): FAIL 16 = X06 12 + X08 4, ALL on tab:court (bare «Mong manh» on button.kbtn.kppb + its small line; «Trong cung: Chương 1…» value cut) = the pre-existing items named in dev/test/kit-std-baseline.json (LIVE 0562e15f); 0 findings from this branch; page errors 0.

## RV-198 §18 FAIL (506be917) → fixed
1. Odds word on the «Chọn» plaque: by the kit rule (owner 27/11 ~01:35Z, jkpick header) a resting plaque shows its name only; her tap LIFTS it and the line (odds word, cost) shows. Checked: lifted, the word chip is on screen on Fold + iPad. New test `plaqueOddsOnScreen` (bounding box inside the viewport, visible, ladder word).
2. Plaque picture: kitRing wiring A `ringPic` (whole family, every person-picker ring) = the frame's act picture (Q item `rpic`; pushDil / pushFront now carry it) → the frame's event picture if it is on the CDN → that person's own portrait. Never the empty .kfoc-ph square. night2 whisper → act-thi-tham-noi-xau-h, sons → act-dan-con-thinh-an, Thái y viện → act-chua-benh-con. Test `plaquePic`.
3. Site built (dev/site/build_site.sh) and committed.
