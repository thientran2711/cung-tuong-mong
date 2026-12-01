# RE-REVIEW RV-E2-38 — review/e2-ht-seeks 89a29cfc (author E2-HT-SEEKS-2, r2 fix of RV-E2-30 FAIL), Foreman E2 c5
RV-E2-38 = session_01DgYSWpYviESiFkVUxYPsdP, depth 6, START_CTX ~3 % (get_session reads 0; own estimate).
PRIORITY #1 CHECK: OD 30/11 ~18:10Z (HT seeks her) + ~18:50Z (tea spent for real, L2963) | RV-E2-30 FAIL reports/e2-ht-seeks-rv-e2.md items 1–5 | main LIVE 6a0ec351 at merge time (contains b8f2bd02; LIVE now 2f27bb49) | review/e2-home-guest 9858678e (jhguest.js 93–101 = the ONE tea helper), review/e2-ht-seeks-rv-e2 d885b94f | claims: E2-HT-SEEKS-2 only.
KIT CHECK: reuses the Q event card → dealt kit hand (§101) with kitParse Tốn / Thành / Bại / Kèm rows + odds chip, jdlgs §95 scene; no CSS / frame / chip in the diff. kit-std-scan (quickcheck hook 96): total 6 {"X06":4,"X08":2} = LIVE. Checklist dev/kit/KIT_CHECKLIST.md: no line touched.
Review size: BIG (rules / numbers / NPC / save). Merge: review/e2-ht-seeks 89a29cfc + LIVE 6a0ec351 → **review/e2-ht-seeks-rv2-e2 056b3087** (pushed; conflicts CHANGE.txt both lines kept, index.html / sw.js rebuilt). Base for the fixer.

## VERDICT: FAIL (1 blocking) — RV-E2-30 items 1–5 all fixed; the item-3 family is not finished in the same file

1. **BLOCKING — law 3 + law 11 (RV-E2-30 item 3 family) — her «Tin đồn trong cung» set (htsHearCard, jhtseek.js) still prints raw Sủng and its Vừa has no real gain.** Runtime probe (/home/user/wt/rv38-tools/hear.js, real `go()`, Emperor trait none / nồng nàn / lạnh lùng × Sủng 40 / 85):
   - «Ghé qua chen ngang · vừa» card: «thành: Sủng +2» → applied **0** in all 6 cases; the result line then prints **«Sủng 0»** (exactly what item 3 removed from her own card).
   - card «bại: … Sủng -3» → applied **-4** in all 6 cases (pace on losses) — shown ≠ applied (law 4/law 3).
   - the rival's Sủng is untouched by her cutting in (rival dS 0): her gain from this seek is applied in htsNpc BEFORE the rumour card, so the Vừa's real thành = Sức −3 and «<rival> thiện cảm −4» (a loss for her) — a **cost-only option** (law 3), and **not two-way** (law 1): when a rival cuts in on HER seek, her Sủng gain is cut × BAL.htSeek.cut.k; when she cuts in on the rival's, nothing is taken from the rival.
   - sg-card-scan does not see it (the card is pushed to Q, not a PEND builder; its result line is whitelisted «Sủng ${dS()}»).
   FIX: (a) print her Sủng on the card through htsSgP (sgStat, drop a 0-landing part) for thành and bại, and drop 0 parts from the result line (htsGot, as her own card); (b) give the Vừa a real result, two-way: on her thành the rival's Sủng gain from that seek is cut the same way (× BAL.htSeek.cut.k — pass the rival's gain s from htsNpc into htsHearCard, or hold the hear card before applying), shown before (Được: «<rival> chỉ còn Sủng +N») and named after with the measured change; numbers from BAL.htSeek (law 4); (c) add the hear card to ht-seeks.js (printed = applied, thành + bại, 0 parts never printed) — old build FAIL → new PASS.

## RV-E2-30 ITEMS — checked at RUNTIME on 056b3087
| # | item | result |
|---|---|---|
| 1 | Hầu trà spends 1 REAL tea via the ONE shared helper | PASS — jhguest.js lines 5–13 = review/e2-home-guest 9858678e jhguest.js 93–101 **byte-identical** (cmp + sha256 f03ff391…); no second tea helper (hgTea* defined once; jstip.js teaHost hunk identical to HOME-GUEST's). Probe /home/user/wt/rv38-tools/probe.js: invS stacked 2× Quân Sơn + 1 Long Tĩnh → Tốn «1 hộp Trà Quân Sơn ngân châm», tap: stack 2→1, chest 3→2, log «hao 1 hộp … rương còn 2 món trà»; 1 Long Tĩnh → 1→0; only Trà mốc → «Hầu chuyện», mốc untouched; none → «Hầu chuyện, nghe ngài kể», Kèm «rương không còn trà ngon để pha», never blocked. Tea counted at the tap (test: 2nd tap on the same last tea finds none). Natural stock: monthly goods (BAL.stip.goods) give tea by rank, NPCs the same (jstip). NPC at her own palace: 1 Long Tĩnh → 0 left, line «nàng pha Trà Long Tĩnh mời ngài», Ân tình +4 (= mid.an 3 + tea 1). |
| 1b | grade → Ân tình from BAL.htSeek.tea (law 4) | PASS — Ân tình +5 Quân Sơn (lo.an 2 + 3), +3 Long Tĩnh (2 + 1), +2 none = card = applied |
| 2 | sg-card-scan 33 = LIVE 33 | PASS — branch FAIL 33, LIVE 6a0ec351 FAIL 33, the same mismatch rows (diff empty); htsCard 6 rows (kết quả + thẻ × 3 tiers × 4 traits) all printed = applied |
| 3 | zero-landing parts hidden (her card) | PASS — probe 36 states (Sủng 40/60/85/95 × Danh 30/70/95 × 3 tiers): no «Sủng/Danh/Ân tình 0» on any card or result line; Nhẹ's Sủng +2 lands 0 everywhere → hidden. **Same family left in htsHearCard → item 1 above.** |
| 4 | season-true garden line | PASS — Xuân hoa xuân / Hạ sen / Thu cúc / Đông mai (test 9); Fold scene shot «Ngự hoa viên hoa xuân đang nở…» in tháng ba |
| 5 | robot seeks/yr table | plausible — ~1 seek / yr at Sủng 40/60/85 beside 21–36 nights; formula miss = Sủng + 5·tuần + 6·bậc ≥ 60 makes Sủng 40 reachable; counts small (as the author says). Not re-run (bot read; numbers consistent with BAL.htSeek). |

## LAWS (E2-RV-COMMON)
| law | result |
|---|---|
| 2 one flat set ≤3 | PASS — Nhẹ «Hầu trà / Hầu chuyện, nghe ngài kể» · Vừa «Cùng ngài <chơi>» · Nặng «Khéo thắng / Khéo nhường»; hear set Mặc kệ · nhẹ / Ghé qua chen ngang · vừa; no nesting, no chain |
| 3 before / after | her card PASS; **hear card FAIL (item 1)** |
| 7 odds words | PASS — Tùy duyên / Có cơ via word(); no % |
| 9 kit | PASS — dealt kit hand, no private part; kit-std 6 = LIVE |
| 1 two-way | tea: NPC pours her own (PASS); cut-in: **asymmetric (item 1)** |
| 6c real objects | PASS — tea leaves the chest (inv or jstack stack), named, traceable as used up |
| 11 whole group | **FAIL — item 1** |
| 12 devices | ht-seeks.js 46/46 PASS Fold 755x1000 + iPad 1180x820 (real taps); shots looked at: Fold tea card Tốn «Sức 1 · 1 hộp trà Quân Sơn ngân châm», iPad no-tea «Hầu chuyện, nghe ngài kể · nhẹ» Tốn Sức 1, iPad fetch «Hoàng thượng cho đón» Cần Chính điện + HT line, Fold scene HT lit / her dimmed; 3 cards fit, no cut text |
| old build FAIL → new PASS | ht-seeks.js on LIVE 6a0ec351: FAIL (htsCard absent, test cannot start) → branch 46/46 PASS |
| old saves | quickcheck old save from LIVE loads + plays a buổi, 0 errors; ht-seeks (7) old queued ap.empTea card loads |

## QUICKCHECK 056b3087 vs LIVE 6a0ec351 (--runs 5, run alone)
QUICKCHECK.js PASS · open 2058 ms · old save ok · perf median of 5 (interleaved new/live): render 236/241, tab 470/497, buổi 1952/1905 ms, tasks>200 35/33.
Core gates: all PASS (webkit, odds-cap, coop-one-world, mk-layer, manifest, npc-purpose 419, dialog-fixed, dead-card, button-crawl 0 faults, look-dedupe, look-family, press-keep, q-softlock, kit-std 6, noise-hygiene, anchor) **except G4 95-next-dead FAIL 4 = pre-existing flake**: side by side over http (same server, alternating), part B «stale S.mg healed within 2000 ms» — LIVE PASS 2/5, branch PASS 3/5; from file both PASS 2/2. Timing gate, not this branch (no jdayq / S.mg change in the diff).

## LAND NOTE (for whoever lands after the fix)
Lands with/after N17 60ebad77 (jempday). HOME-GUEST (review/e2-home-guest 9858678e) lands second: jhguest.js add/add conflict → TAKE THEIRS (lines 93–101 identical to this file's helper — checked byte-for-byte today); jstip.js teaHost hunk identical → no-op; assemble: HOME-GUEST keeps jhguest.js at its own place (after jnseq) — one entry only, check the list has jhguest.js once.
Shots (scratch only, never git): /home/user/wt/rv38-shots/hts-{fold,ipad}-{tea,notea,home,fetch,scene}.png. Probes: /home/user/wt/rv38-tools/{probe,hear}.js. No CDN folder made.
