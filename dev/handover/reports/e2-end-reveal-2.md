# e2-end-reveal-2 — fix of RV-E2-84 FAIL item 1 (worker E2-END-REVEAL-2 session_01DgYSWmgKP4GdyDrgVbY6fm, opus, for FOREMAN E2 ROOT c4 session_01DgYSWkrVnn5ySqaAXyTKyL)
START_CTX ~3 % · depth 5 · branch **review/e2-end-reveal-2 c2ff7304** = review/e2-end-reveal-rv-e2 c005ef6a (keeps RV-E2-84's law-4 kicker fix) + 1 commit.
PRIORITY #1 CHECK: OD 02/12 ~13:35Z (ENDING REVEAL) + OD 03/12 ~03:05Z «LOOK OK K-END-REVEAL» + OD 03/12 ~03:15Z ONE SIZE TABLE | main LIVE 052e8a4f: BAL.endc (jbalge.js), jendcard endDirOf, j32 over() + deathChain | review/* e2-end-reveal 9687d62a → e2-end-reveal-rv-e2 c005ef6a (RV-E2-84 FAIL 1 item) | claims E2-END-REVEAL-2 = this seat.
KIT CHECK: kitEndReveal (K-END-REVEAL, KIT §91.8) used unchanged; no CSS, no size, no DOM, no new words.

## What changed
| file | change |
|---|---|
| dev/build/jendrevw.js | endRevArgs picks the line in this order: ① the LAST sentence of the ending's OWN text t (grand exit geF(e.t), rare exit, closure / home heads) that has ≥ BAL.endc.rev.minW words and is not the bare fate / title word — tags, the kc «(…)» tag and «(cơ may: …)» asides stripped first; ② the passage's legacy sentence when it names an earned title («…“X”…»); ③ a death: the card's own «Nguyên do» row (j32 deathChain, first unlabelled line = the row the card prints), else its own cause sentence t; ④ the passage opening (S.ecEp / S.lvEp); ⑤ t; ⑥ fate. Sentence split also cuts after `.”` (a quoted speech), else a line ran on to 297 chars. Header comment rewritten (canon overwrite). |
| dev/build/jbalge.js | BAL.endc.rev.minW = 4 (law 4: the threshold is a BAL key) |
| dev/test/e2-end-reveal.js | (1) no t="x" anywhere: each call site's REAL t — a literal as written; a template evaluated in the page (game globals real, the caller's own locals = a real NPC name); grand exit = geF(GE_DATA[b].e[i].t) like jge; rare exit = fill67(d.exit[3]); kcMarry t read with its h. Plain deaths through their REAL callers: die() ×3 · jpq pqDoom(S,"emp",<jpq's real txt>) · j30 «Tư thông bị phát giác» (its literal text) · j8 deathSentence(S,"Bị ban chết vì tư thông") (jroute's argument) · jkc kcElope(false,false) (Bỏ trốn, drowned). (2) line check rejects thin lines (< 2 real words or < 6 letters — «x» now FAILS). (3) NEW assert: no epilogue line shared by ≥3 endings with different titles, allow-list = plain deaths only (fam death + a grand/rare stay that dies later) + table. (4) (B) gains a 7th case «long»: the grand exit with the LONGEST own line, picked in the page. |
| index.html / sw.js | rebuilt (dev/site/build_site.sh) |

## Before → after (law 11, whole group: all endings; `node dev/test/e2-end-reveal.js --skip-b --rows [--url BEFORE.html]`, same new harness both sides)
| | BEFORE c005ef6a | AFTER c2ff7304 |
|---|---|---|
| endings checked | 351 (349 + 2 new real-caller deaths) | 351 |
| reveal exactly once | 351/351 | 351/351 |
| lines shared by ≥3 endings with different titles | **8 lines / 87 rows** (RV-E2-84's run: 99 rows — the passage sentences are drawn at random) | **0 / 0** |
| … outside the plain-death allow-list | 8 / 87 | **0 / 0** |
| distinct lines | 262 / 351 | **345 / 351** |
| line length median / max (chars) | 106 / 141 | 105 / 227 (after the `.”` split fix; Fold 3 lines, iPad 2, above the button — (B) «long» PASS) |
Examples after: dtq_bien_1 «Đại kết cục · Nữ tướng Nhạn Môn» → «Mùa xuân năm ấy giặc không qua được ải, và lính Nhạn Môn hát về một nữ tướng biết tên từng người trong họ.» · tt_co_1 «Nữ đế hiền minh» → «…họ chỉ nhớ một nữ đế biết thương dân.» · a grand stay that dies → «Sử sách chép ngươi là “Thanh thiên hậu cung”…» · Bệnh nặng → «Sức cạn dần mà không chữa.» (the card's Nguyên do row) · Trúng độc → «Kẻ ra tay chưa rõ.» · Khó sinh → its cause row · Bỏ trốn (drowned) → «Người ta vớt được chiếc khăn của nàng ở bến.» · Nữ phu tử → «Lớp học của nàng ở ngõ Tây có ba mươi đứa con gái nhà nghèo.»
Notes: (a) some closure rows in the harness print the stub NPC name where the caller's own local (e.g. `${how}`, `${pre}`, `${S.bac}`-like locals) is unknown; in play those are real values — the rule (last sentence that says something) is the same. (b) Where an ending's own text ends on a consequence sentence (jcardv / jroute escape: «Nhà ngươi không kịp dời đi: cha bị cách chức…»; jpq Ban chết: the clan sentence), that is the line — it is that ending's own last sentence, no new words.

## Runs
- e2-end-reveal A+B+C vs LIVE 052e8a4f on c2ff7304: **all pass** (A 351/351 + shared-line assert PASS; B Fold 755x1000 + iPad 1180x820 × 7 cases (giu · quyen · roi · theo · ht · tu · long) PASS, page errors 0; C old saves: LIVE end-card save → no replay, LIVE in-play save → ONE reveal PASS).
- quickcheck --runs 3 on c2ff7304 vs LIVE 052e8a4f: play part **PASS** — open 2288 ms · old save ok · perf median new/live render 303/292 ms, tab 488/454, buổi 2669/4857, tasks>200 50/50. kit-std-scan ran (hook 96). Core gates: **FAIL only G4 92b-look-family** — 1 panel on Fold: «Tâm trạng · Ngươi» ✕ tap, cover-wait 6004 ms then ✕ gone (no life ends there; over()/jendrevw never runs). A/B re-run of dev/test/look-family-scan.js: c2ff7304 **LOOK-FAMILY PASS**, LIVE 052e8a4f **LOOK-FAMILY FAIL 1** (Fold «Tâm trạng · Hoàng thượng» ✕) → a mood-panel ✕ flake that LIVE has too, not from this unit.
- dupfn (built index.html, duplicate top-level `function` names): 198 = LIVE 198, same set (my scan; RV-E2-84 counted 218 with its own tool) — endRevArgs stays inside the IIFE.
- webkit-syntax: no regex lookbehind added (the new split uses a char class + lookahead only).
- Shots (looked at every one; not in git, not uploaded — E has no Cloudflare key): /home/user/wt/e2er2-shots/{755x1000,1180x820}-{giu,quyen,roi,theo,ht,tu,long}-{1-reveal,2-card}.png + sheet-755x1000.png / sheet-1180x820.png. Painting fills under the top bar, kicker + gold title whole (Fold «Cùng người du ngoạn thiên hạ» 2 lines), the line (incl. the longest, 3 lines on Fold) sits above «Một kiếp nhìn lại», button clear; tu mourning tone with its cause row line.
- SIZE: no size typed in the delta → **PENDING B kit keeper «SIZE OK <sha>»**.
- DISK HAZARD: dev/tools/rt-serve-build.sh does not exist on this base — nothing to change.

## Open (not mine)
RV-E2-84 author-call 1 (death = ink + reveal, 2 scenes) stays a KIT REQUEST question for MAIN/B; call 2 (thin plain-death line) is folded into this fix (cause row).
