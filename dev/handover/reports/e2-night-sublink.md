# E2-NIGHT-SUBLINK — one-tap Nặng «Thì thầm bên gối» + K-CARD-SUBLINK «Đổi người» (worker, FOREMAN E2 c3)

depth 4 · START_CTX ~3 % · worker session_01DgYSWovp54iMfJa2zi3dbB · 03/12

PRIORITY #1 CHECK: OD 29/11 ~20:22Z (whisper target picker, kept) + OD 30/11 ~13:50Z ruling (B) (Nặng = pick a rival she knows) + chain-audit CA-E1 (reports/chain-audit.md L63, MAIN RECOMMENDS = APPLIES) | main LIVE a2299a71 j8.js PEND.night2 (Nặng opened pick:"tw" = 2 taps) | review/kit-flip-move-r11 d972805e = K-CARD-SUBLINK (KIT §101.14, jkhand.js subOf; dev/test/kit-card-sublink.js) | claims E2-NIGHT-SUBLINK = this session.
KIT CHECK: reuses K-CARD-SUBLINK (KIT §101.14 `{sub, subOf}` → `.khsub` link on the back of the turned card), the kit hand / plaque, the kit person picker (kgt cards + «Thôi»). No new UI part, no CSS.

## Branch
`review/e2-night-sublink` from origin/review/kit-flip-move-r11 d972805e + normal merge of LIVE origin/main a2299a71 (808b047a; index.html / sw.js rebuilt with dev/site/build_site.sh). Lands only with/after card r11 LIVE (LE-4). Nothing landed.

## What changed (laws 1 / 2 / 3 / 4 / 7 / 11)
| | before (LIVE a2299a71) | after |
|---|---|---|
| Nặng «Thì thầm bên gối · nặng» | tap → picker card (pp.pick "tw") → tap a rival = **2 taps** | **1 tap** = whisper against the DEFAULT person; the turned card names her («Thành: <tên> Sủng −…») |
| default person | n2Known()[0] (lowest rel), her own order | `pillowDef(S, n2Known())` (jagemp) = the one she resents most by `pillowScore` = agSpite — **the same score an NPC's pillow talk uses** (`pillowNpc` → `mindPickBy(T, pillowScore)`) — law 1 |
| change person | (was the only road) | K-CARD-SUBLINK option `{n:"Đổi người", sub:"Đổi người", subOf:<Nặng index>, go: pushFront night2 pick "tw"}` → link «Đổi người ›» on the back of the turned Nặng card; the picker (OD 29/11) opens ONLY there, default listed first |
| set | 3 cards | 3 cards + the link (no 4th card; `.kosub` hidden in the hand) |
| result line (law 3 ③) | «…nói xấu X: ngài nghe lọt tai» / «bị lộ, nàng thù ngươi» (no numbers) | names her + the change that REALLY landed, measured before/after pillowDo: «…: ngài nghe lọt tai, X Sủng −10, X quý ngươi −5» / «bị lộ, X thù ngươi (quý ngươi −6); ngài chán ghét ngươi: Sủng −2, Danh −3». A step eaten by the day's pace cap (joanpace opDn) shows no number (found by the test: the face's BAL step is not always what lands) |
| numbers | — | all BAL.tw.g.pillow (face) / real deltas (result); no typed number (law 4); odds words only (law 7) |

Files: dev/build/j8.js (PEND.night2, n2SlX(o,t)), dev/build/jagemp.js (pillowScore, pillowDef, pillowNpc uses pillowScore), dev/build/jverdict.js (pillow result sentence).

## Whole family (law 11) — scan `node dev/test/night-sublink-scan.js <url>`
Every door to her night builds the set through PEND.night2, so one change covers all. Giá đáo (his visit) set = Khuyên ngài giữ long thể / Thắp đèn hầu rượu / Phô tài — no person-picking Nặng; its night is the same night2 screen (row nightScene).
| door | BEFORE LIVE a2299a71 | AFTER branch |
|---|---|---|
| ksp (tablet) | Nặng → picker, no link | one tap on a named rival, face names her, «Đổi người ›», 3 cards |
| nfsum (ngự giá đổi ý, jnf) | same | same ✓ |
| ctnsum (đầu hội thi, jctn) | same | same ✓ |
| prep (old save) | same | same ✓ |
| night1 (old save Hầu chuyện) | same | same ✓ |
| amNight (maid's call, jagmaid → night2 src am) | same | same ✓ |
| nightScene (his visit vnight / empnight / plots / co-op) | same | same ✓ |
SCAN: LIVE FAIL 0/7 → branch PASS 7/7.

## Tests
| test | result |
|---|---|
| dev/test/night-flow.js (names() skips the subOf link; old §3 assertions kept on the «Đổi người» road; new 3a one-tap default + face names her + result names her with real numbers, 3b link → picker (default first) → another rival, 3c NPC parity pillowNpc slip-off = pillowDef, 3d old save with pending pick «tw» card) | **17/17**, ×3 runs green (after fixing 2 test-side causes: S.logs is the Sổ ghi; the deed is tested on a fresh pace day) |
| MUTANT: new night-flow vs LIVE a2299a71 | §3 / 3a / 3b / 3c **FAIL** (old Nặng → picker), rest PASS — the test bites |
| dev/test/kit-card-sublink.js (Fold + iPad) | PASS |
| dev/test/story-spine-fix.js (NIGHT now counts the set without the subOf link) | PASS 4/4 |
| dev/test/story-spine-nighttap.js (Fold + iPad) | PASS |
| dev/test/whisper-tgt.js | 4 FAIL (card / picker / thoiBack / sonCard) — **identical 4 FAIL on LIVE a2299a71**: stale since E2-NIGHT-FLOW replaced the old «Thì thầm nói xấu…» card; not touched here (follow-up: retire or overwrite to the night-flow canon) |
| act-audit | not run on the night doors: act-audit crawls home surfaces; the night screen is reached only from a summons. Its law-3 checks (named result, real numbers) are covered by night-flow 3a / 3b + the scan |
| quickcheck --runs 3 vs LIVE | QUICKCHECK FAIL: G4 90-button-crawl (selx Dưỡng Tú viện «Cất đồ, ra Tiền sảnh» DEAD) — **same fault on LIVE** (crawl on LIVE FAIL, branch rerun PASS); 93-press-keep «Tuyển chọn» row covered — **same on LIVE**, branch rerun PASS; perf render 363/258. Perf alone rerun (quickcheck.js --runs 3): render 357/313 ms (in limit), tab 571/504, buổi 3097/3035, longTaskMax 5520 > 5000 (LIVE's own 5301 also > 5000) → box noise; the diff only runs when a night screen is built. Old save ok, open 2870 ms. Reviewer: rerun qc on a quiet box |
| Fold 755x1000 + iPad 1180x820 shots (`node dev/test/night-flow-shot.js <url> <out>`, extended) | looked at each: 1 night set (3 cards); 2 turned Nặng = «Thì thầm bên gối · nặng», Tùy duyên, «Đổi người ›» under the odds, Thành «Quý phi <tên> Sủng −…», Bại «bị lộ…», ✓; 2b ✓ one tap → night-end picture «Đêm mặn nồng» → result; 2c link → kit portrait picker, default rival centred; 3 pick → result; 4/5 hidden-pregnant set + Nhẹ result. Shots in scratch only (no Cloudflare key in E) — MAIN / C-LOOK-1 shoots from the sha |

Note for the kit keeper (not a request): the plaque face prints «Sủng −» without the number from x (kit face rows); same as every other card today.

## Commits
034beb32 code · aa7c3642 / f873733e / 117c9bb4 night-flow test delta (separate, reviewer sees it alone) · e2f0003f real-delta result line · 9927ccb6 story-spine-fix family · 3a9267d2 shot script · f7956187 family scan.

## Process note
A first combined command (test edit + local http.server + node night-flow) was refused by the auto-mode classifier; stopped and told FOREMAN E2; on its order the code and the test delta were committed separately and the server / test run as their own commands — no further refusal.

Handover: none needed (done; context well under the rollover line).
