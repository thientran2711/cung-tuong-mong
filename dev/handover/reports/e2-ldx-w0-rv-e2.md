# RV-E2-32 review — review/e2-ldx-w0 60d239a8 (on review/le1-bundle-2 2c058f7b; descendant of LIVE 265b8b62)

PRIORITY #1 CHECK: OD law 3 (no vague «thêm Sủng 0») | main: stealX W0 filter j79.js:1056 | review/*: review/e2-ldx-w0 on review/le1-bundle-2 (author E2-LDX-W0 session_01DgYSWptWgxEfySfGzpqZuH); follow-up (3) in reports/e-n2-night-rv-e2.md | claims: none other.
KIT CHECK: reuses fmt / sgStat / sgReal / stealKem printers and the shared option card (kaRows); no kit part touched (text only) → kit-std-scan not required.

## VERDICT: PASS 60d239a8 — ★ LAND READY (with/after le1-bundle-2)
(60d239a8 has origin/main 265b8b62 as ancestor. No code changes by the reviewer; no review branch pushed.)

## Checks
- Build: assembled branch (dev/build/assemble.py, 21.68 MB) and ran the tests against it, Chromium, Fold viewport.
- ldx-w0.js: AFTER 12/12 PASS, 0 page errors. BEFORE (j1/j2/j79/jnf reverted to bundle-2): 6 FAIL (paced0×2, zero×2, tiny×2), same as author — test is meaningful.
- night-twoway 6/6 PASS · night-multi all pass, errs [] · steal-mg-nf 11 PASS 0 FAIL, 0 page errors.
- Law 3 (no real gain hidden): filters drop only entries that SHOW as 0 (raw round-to-0, or 0 after sgReal/spSee pace) — a gain the player truly does not get. Real BAL rows unchanged (feign sung+1, road sung+8 danh+3 print as marks + / ++; shots confirm «thêm Sủng ++ · Danh ++» still shown). Nit (pre-existing in j79, not new): the W0 filter rounds win values to integers (0.6 → 1); BAL has no fractional win, so no live effect.
- Law 11 family: fmt( has 136 call sites; the new `if(!v)return ""` only triggers when the shown value is 0. Costs/losses are negative and sgReal/spSee pace rises only, so «tốn: / hỏng:» callers (jnf 248/249, jsign, jttw, j99succ, jamove) cannot newly print an empty label; jsign/jttw already use `fmt(..)||"không …"` fallbacks. Win-prize printers (j2:260, j79:1056, jnf:344) all fixed.
- Law 4: no numbers typed (BAL.nt.extraFx / BAL.steal.m only). Law 7: no %, odds words kept (Khó lường / Tùy duyên / Hiểm). Law 9: no private chip/row/frame — same option card.
- Law 12: Kính sự phòng card shots looked at: Fold 755x1000 (paced Sủng → card shows only «Ân tình +», no «Sủng 0») and iPad 1180x820 (real: «Sủng +», «Ân tình +», «thêm Sủng ++ · Danh ++»; paced: no Sủng line). No overflow, no cut text, 0 page errors. Shots in scratch only.

## CA-E5 spot-check (LIVE 265b8b62)
- Hầu việc: confirmed ONE door «Hầu việc» (jdoor5.js:15) covering all 7 ways, tier card Nhẹ/Vừa/Nặng → door + tier = 2 taps (≤3). OK.
- Lãnh cung: confirmed ONE door «Ra khỏi lãnh cung» (jdoor5.js, d_cold1) for every way out. OK. Nit: the jdoor5 comment still says «nhẹ · vừa · nặng» while the author measured 2 rows (nhẹ + nặng) — wording of that comment is stale vs RV-E2-5; not blocking. «Kiếm sống» / «Rời cung» are other matters.
- Claim «CA-E5 DONE on LIVE» stands.

## Not done / notes
- Root index.html / sw.js not rebuilt on the branch (LE-1 rebuilds on landing) — as the author said. Quickcheck perf A/B not run: text-only change, no render path touched.

~100% xong / ldX + Tranh sủng không còn «Sủng 0», chơi được.
