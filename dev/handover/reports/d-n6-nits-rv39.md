# RV-D-39 — review/d-n6-nits 978b997e (follow-up of RV-D-38 PASS a8da9797) — VERDICT: PASS 44c15fd5

PRIORITY #1 CHECK: brief RV-D-39 | reports/d-n6-rows.md §FOLLOW-UP + d-n6-rows-rv38.md nits 1,2,3,5 | claims D-N6-ROWS | main 726c4b1c (LIVE, moved from ba9c62c8 during review).
KIT CHECK: reuses kitTabRowHTML / kitTabCur (kit sample only); no new UI part.

## Findings: none (PASS)
Diff a8da9797..978b997e = 9 files, +17/−11: jbal2 comment, jkitpage sample, jkpp dead key, KIT.md text, 5 tests.

| check | result |
|---|---|
| no behaviour change | Offline builds (`CTM_IMG_BASE="" bash dev/site/build_site.sh`) of a8da9797 vs 978b997e, `;`-split diff: only build stamp (CTM_BI/BUILD), jbal2 comment, the new KIT_SAMPLES.push, jkpp comment + `KPP.on` without "qt". Nothing else. |
| `KPP.on` "qt" is dead | `tab` can no longer be "qt": KG.ht.keys = kid·kvo·kin·hon (jht.js HTK), mkTab never makes a qt tab, old key mapped by HT_OLD / htOldKey (localStorage → hon); `kppOn` only reads the `tab` global. jroad8 `qt:{hide:1}` untouched. |
| tests not weakened | empty-shots: qt state dropped, hon state already there (same Hôn sự empty card). kit-pop-scroll / kit-wear-plaque: panel host loop qt→hon — still exactly-one-card check, hon card now holds the match cards, ran with the same pass bar. kk85-strip-scan: duplicate qt view removed (hon view kept). hoang-tu: ask check now taps a match face inside Hôn sự (`.pgrp` sep «kén rể/kén dâu») then the same `[data-ht=ask]` click → `ask: "ok"` (the old qt tab check is the same button). All 5 `node --check` OK. |
| kit sample | jkitpage «§28.13b · §31.11»: row 1 «Tất cả 5 · Trang sức 3 · Tác phẩm 2» (Lễ vật 0, Thư từ 0 not drawn), row 2 «Tất cả 6/6 · Giao thiệp 2/2 · Nghỉ ngơi 3/3» (Buôn bán 1 no tab). Fold 755x1000 + iPad 1180x820: 0 page errors, no horizontal overflow; looked at both element shots. |
| d-n6-rows.js | Fold **PASS 20/20**, iPad **PASS 20/20** (branch build) and **PASS 40/40** again on the merged build on LIVE 726c4b1c. |
| 5 changed tests | hoang-tu kids Fold: 0 errs, ask ok · empty-shots fold+ipadAir ran (hon state present) · kit-pop-scroll **PASS** · kit-wear-plaque **ALL PASS** · kk85-strip-scan **PASS**. |
| oldsave-r1 | **16 / 16** (old = a8da9797 build in .tmp/old.html → new; 755/1180/1366). |
| one-core-guard | **PASS** (fails 0, inline 2607 ≤ 3592) — also on the merged tree. |
| deletions | 0 vs LIVE main 726c4b1c. FF of LIVE: HEAD descends from 726c4b1c. Built files rebuilt on the merge. |
| owner laws | none touched (doc / test / dead key / kit sample); law 14 canon overwrite honoured (KIT §6.3d «kin / kvo / hon»). Nit 4 (wording «ở đầu dải này») deliberately left, per follow-up order. |

CDN was unreachable (no images) — offline build + routes aborted, as in the rv26 recipe. Shots in scratch only, none in git, no CDN review folder.

LANDER: fast-forward main to `review/d-n6-nits-rv39` 44c15fd5 (parent 726c4b1c LIVE at 02:2xZ). If main moved again, re-merge: the merge was clean except rebuilt built files.
