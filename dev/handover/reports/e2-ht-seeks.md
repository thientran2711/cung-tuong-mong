# E2-HT-SEEKS — the Emperor comes because he misses her (review/e2-ht-seeks, stacked on N17 review/e-n17-empday-rv-e2 60ebad77; land with/after N17)

PRIORITY #1 CHECK: OD «đánh cờ» 5 / «đánh đàn» 7 / 27/11 ~00:26Z gap row + 30/11 ~18:10Z/~18:20Z/14:20Z/14:45Z | main: jgift KM_EMPACT (she asks from afar), j2 artActs Hiến nghệ, j24 empTeaCard (random tea: approach pool npwReg «empTea» jagwhy1:70 + agent day agReg emp:tea jagacts2:119), j7 empnight «Phô tài» | review/*: N17 e-n17-empday-rv-e2 60ebad77 (BAL.empSched, S.where.emp) · kit-talk-api 49f8efd9 / ev-talk-2 74d38f3e (two-box, NOT LIVE: my scene goes through jdlgs m.dlg = the path ev-talk-2 turns into the two-box) | claims: none before this one.
KIT CHECK: reuses the legacy event card Q.push({t,who,h,opts}) → kitPanel/kitModal (§8), option `.opt` through kitParse (fx = Tốn, «odds word · thành: … · bại: …»), tier said in the option title («… · nhẹ») per §6.2b ACT-MERGE, jdlgs scene (m.dlg → KIT §95 kitDialogue; two-box when ev-talk-2 lands), kitPlaceArt. Nothing drawn by me.

## 0. TABLE BEFORE → AFTER (posted before code, MAIN 213 order)
| # | Before (LIVE + N17) | After (HT-SEEKS) |
|---|---|---|
| 1 | empTeaCard (j24): random «Hoàng thượng ghé cung uống chén trà», no choice, flat Sủng +2 / Ân tình +2 | GONE (law 14). Same two doors (approach pool key `ap.empTea` kept so old queued cards load; agent day `emp:tea`) now build ONE card htsCard() |
| 2 | Who he visits: Sủng ≥ BAL.visit.tea.minSung 60, weight Sủng × memory | «Nhớ» weight = Sủng + tuần since he last saw her (empMet log) + her best of cầm/kỳ/thi/họa bậc, all BAL.htSeek (law 4); gate BAL.htSeek.min |
| 3 | Place: always her palace | her palace, OR (BAL.htSeek.fetch odds, when his N17 place is Ngự hoa viên / Ngự thư phòng) a eunuch fetches her there |
| 4 | No dialogue | 2 lines cổ ngữ (HT + her) on the jdlgs scene (OD 14:20Z / 14:45Z) |
| 5 | No choice | ONE set (law 2): Nhẹ «Hầu trà, nghe ngài kể» (sure, small Sủng/Ân) · Vừa «Cùng <đánh cờ/gảy đàn/vẽ tranh/họa thơ>» (odds from her art bậc; pool: ngài khen tài / ngài cầm tay chỉ nước) · Nặng «Khéo thắng / Khéo nhường» (auto-picks the variant best for her: bậc ≥ BAL.htSeek.win → khéo thắng (Danh), else khéo nhường (Ân tình); bại = ngài nhận ra, Sủng −) — Tốn/Được/Mất + odds word on each |
| 6 | Rivals: nothing | law 1: rivals ghen by tier (ghenAll); a jealous rival (ghen ≥ BAL.htSeek.cut.g) may CHEN NGANG → her gain × cut.k, named before (Mất) and after |
| 7 | NPC side: ap(t,{sung,an}) | same pool for NPC consorts (gain by their own art bậc) + a rival may cut in; two-way: when he seeks a rival at a public place she hears and gets ONE set (Mặc kệ · Ghé qua chen ngang) |
| 8 | — | STORY-SPINE hook: event `htseek` (window.dispatchEvent CustomEvent «ctm:htseek» {first, art, tier, ok, place}) + fn htsFirst() (true on her first seek) for D |

## 1. DONE — review/e2-ht-seeks 2aa7b4be (on N17 60ebad77; LAND WITH/AFTER N17)
Files: NEW dev/build/jhtseek.js (the feature) + dev/test/ht-seeks.js; j24.js (AP_MK.empTea → htsCard, empTeaCard deleted), jagacts2.js (emp:tea gate/pick = htsOk / htsMiss × empMemF, at = htsPl(t).at, run → htsCard / htsNpc), jagwhy1.js (npwReg «empTea» who/why = htsOk / htsMiss), jbal2.js (BAL.htSeek; BAL.visit.tea DELETED — law 14), assemble.py (+jhtseek.js last), sg-card-scan.js (DF entry → htsCard; VER allow rows for the 2 measured-delta result lines), CHANGE.txt line, index.html + sw.js rebuilt.
- Weight (law 4): miss = wS·Sủng + wG·min(tuần unseen, gapCap) + wA·best bậc of kỳ/cầm/thi/họa; 0 under minSung (35), gone, out, confined; seeks at miss ≥ min (60). «tuần unseen» = his empMet log (every meeting kind) or the last seek stamp p.htsW; never met = since the start of her life.
- Place: once per tuần per person (p.htsPl): fetch % → Ngự hoa viên (cờ / đàn) or Cần Chính điện = key thu (thơ / họa; this build's name for his study), else her palace. The day plan's `at` = that place (N17: his real day goes there).
- Card (her): `must:1` like j7 empnight (he is at her door, never held by the pacing gate), `mustChoose`, `dlg` = the jdlgs scene (2 lines: HT + her, cổ ngữ; 2 lines built directly in the dlgsResolve output shape because BAL.dlgs.min is 3 and the owner wants 1–2 lines, OD 14:20Z). Two-box: automatic once ev-talk-2 / kit-talk-api land (they convert m.dlg); LIVE today = the one-box §95 scene (shot below).
- Set: Nhẹ «Hầu trà, nghe ngài kể» (Sức −1, sure: Sủng +2, Ân tình +2, ghen +2) · Vừa «Cùng ngài <đánh cờ / gảy đàn / họa thơ / vẽ tranh>» (Sức −3, odds mid.o + 1.5×BAL.art.odds[bậc]; thành pool: bậc ≥ 3 «ngài khen tài» Danh, else «ngài cầm tay chỉ thêm» Ân tình; bại Sủng −2) · Nặng «Khéo thắng / Khéo nhường để ngài nhớ mãi» (Sức −6, odds hi.o + 2×; auto-variant best for her; thành Sủng +7 + Danh / Ân tình, ngài nhớ twice (empMet); bại «ngài nhận ra ngươi cố ý», Sủng −4). Result line = the MEASURED change (stat pace / his nature bend the raw number: e.g. at Sủng 50 rank 2 a +4 lands as +1 — the line says +1).
- Law 1: rival with ghen ≥ 55 → x shows «<tên> có thể chen ngang (thì Sủng chỉ +N)»; on the tap odds p + .3×ghen (≤ 40) → her Sủng gain × .5, log names the rival, the rival's thiện cảm −4. NPC seek = same pool by HER bậc (vừa / nặng by bậc), a rival can cut in on her too; at a public place she HEARS (40 %) → «Tin đồn trong cung» set: Mặc kệ · nhẹ (Đức +1) · Ghé qua chen ngang · vừa (Sức −3, odds 45 base: Sủng +2, the rival thiện cảm −4 / bại Sủng −3, the rival oán).

## 2. STORY-SPINE HOOK (pass to FOREMAN D)
- Event: `window.addEventListener("ctm:htseek", e => …)` — fired after EACH of her seeks resolves; `e.detail = {first, who:"me", art:"ky|cam|thi|hoa", tier:"nhe|vua|nang", ok, at:"<place key>"}`. `first === true` exactly once per life (S.htsN counts her seeks).
- Fn: `htsFirst()` → true until her first seek happened (gate a «lần đầu Hoàng thượng tìm đến» beat); `htsMiss(S)` / `htsOk(S)` = how much he misses her now (a chapter can say «ngài đã bắt đầu nhớ ngươi» when htsOk(S) turns true).
- Only a FEW firsts (owner ~18:20Z): this hook serves ONE beat (first time he seeks her); no ladder.

## 3. TESTS (Fold 755x1000 + iPad 1180x820)
| test | result |
|---|---|
| dev/test/ht-seeks.js (gone card, weight = BAL, both doors, ONE set, 5 REAL TAPS thành/bại per tier with result named = applied, cut-in, NPC + hear set, story hook, pick follows weight, old save + carried ap.empTea card) | 34/34 PASS ×3 runs |
| sg-card-scan.js (law 4 shown = applied) | FAIL 36 vs base N17 FAIL 37 (−1: the old flat tea literal gone; 0 new; my 2 result lines are measured deltas) |
| kit-std-scan REPORT_ONLY SUBS=0 Fold+iPad | 6 (2 rules) = base 6 |
| opts-asg-remake.js (carried visitor cards) | only pregFind FAIL = same on base |
| act-audit / find-ability path.js | not run: HT-SEEKS adds no door / button (an incoming card on the existing empTea doors); the card's set is checked by ht-seeks.js |
Shots (scratch only, CDN upload refused: no Cloudflare key on this box): /home/user/wt/hts-shots/hts-{fold,ipad}-{home,fetch,scene}.png — looked at: Fold home card = «Hoàng thượng đến», 1 quote line, 3 dealt cards Hầu trà · nhẹ / Cùng ngài đánh cờ · vừa (Có cơ) / Khéo nhường… · nặng (Tùy duyên), Tốn Sức 1/3/6; iPad fetch = «Hoàng thượng cho đón», eunuch line + HT line, 3 cards fit; Fold scene = HT left lit, her right, line in the kit box. Reviewer: re-shoot with `SHOTS=<dir> node dev/test/ht-seeks.js`.

## 4. NOT DONE / NOTES
- The two-box look depends on kit-talk-api / ev-talk-2 landing (not mine; LOOK GATE theirs).
- HOME-GUEST (E2 sibling, announced visitors) may add a «tiếp / không tiếp» notice for visitors; the Emperor's seek is `must` (one cannot refuse the Emperor at the door) — HOME-GUEST should exempt this card (title «Hoàng thượng đến» / «Hoàng thượng cho đón», key ap.empTea / emp:tea).
- Handover: none needed (finished at ~20 % ctx).

## r2 fix — E2-HT-SEEKS-2 (session_01DgYSWqFXF8CHHxuJKgHMan), RV-E2-30 FAIL → review/e2-ht-seeks 89a29cfc7
PRIORITY #1 CHECK: OD 30/11 ~18:10Z (HT seeks her) + ~18:50Z (tea spends REAL tea, verbatim L2963) | main 265b8b62: jstip stipTeaIx (the jstip visit option's tea), jsgmark SUNG-MARK (sgSee/sgStat), jpm kpmSeason/SEASON | review/*: e2-home-guest cd9078e0 jhguest hgTeaUse + BAL.stip.teaHost (the ONE tea helper, FOREMAN E2 order 20:39Z: reuse byte-identical); f-item-use 51430372 has NO helper (only reuses stipTeaIx) | claims: RV-E2-30 FAIL (archived), HOME-GUEST-2 archived.
KIT CHECK: reuses the Q event card → dealt kit hand (§101) with kitParse Tốn / Thành / Bại / Kèm rows + odds chip; nothing new drawn. kit-std-scan in quickcheck = 6 (= LIVE).
Base: review/e2-ht-seeks-rv-e2 d885b94f + merge of LIVE 265b8b62 (188b7458; conflict = assemble list → LIVE list + jempday/jhtseek after jsrvroad; built files rebuilt) → fix 56c33491 → helper sync 89a29cfc7. Still lands with/after N17 60ebad77.

| # | RV-E2-30 item | fix |
|---|---|---|
| 1 BLOCKING | Nhẹ serves tea but no tea leaves her chest (law 6c, OD ~18:50Z) | Nhẹ «Hầu trà, nghe ngài kể» takes 1 REAL tea via HOME-GUEST's `hgTeaUse(p)` (best grade first: Quân Sơn, then Long Tĩnh; Trà mốc never served). Before: card Tốn «Sức 1 · 1 hộp trà Quân Sơn ngân châm» (shot). After: «ngươi pha Trà … (hao 1 hộp …, rương còn N món trà)». Grade → result: extra Ân tình BAL.htSeek.tea {tragoi 1, trahop 3} (law 4). No tea → the SAME button becomes «Hầu chuyện, nghe ngài kể» (Ân tình base, Kèm «rương không còn trà ngon để pha»), never blocked. NPC (law 1): when he seeks a consort at HER palace she pours from HER own chest (hgTeaUse(v)), grade adds Ân tình, named in the NPC line («nàng pha Trà … mời ngài»). |
| — ONE helper | never two tea rules (law 11) | HOME-GUEST-2 first agreed to a shared block of mine, then was archived without pushing; FOREMAN E2 ordered «reuse hgTeaUse byte-identical (same name/file/signature)». So review/e2-ht-seeks carries `dev/build/jhguest.js` = a header + HOME-GUEST's helper block BYTE-IDENTICAL (HG_TEA, hgTeaK, hgTeaIx, hgTeaVal, hgTeaLeft, hgTeaUse, hgTeaNm). After RV-E2-34 (tap-time stock, jstack stacks) E2-HOME-GUEST-3 took my proposed bodies for hgTeaK/hgTeaIx/hgTeaLeft verbatim; final = review/e2-home-guest 8a4e900d jhguest.js lines 93–101, copied and diff-checked in 89a29cfc7, and `jhguest.js` sits in assemble at HOME-GUEST's own place (after jnseq). jstip.js carries HOME-GUEST's BAL.stip.teaHost change verbatim (same hunk). LAND NOTE: when HOME-GUEST lands second, jhguest.js add/add conflict → TAKE THEIRS (their file contains these lines unchanged); jstip.js hunk identical → no-op. Tap-time: the card previews with hgTeaK, the tap re-spends with hgTeaUse — no tea left at the tap → plain talk, nothing phantom (test: 2 cards on 1 last tea). Stacked tea (p.invS) counts and is spent (test). |
| 2 BLOCKING | sg-card-scan LIVE 33 → branch 34 (htsCard DF row printed 7 / applied 0) | The DF row now PLAYS each tier (thành, no cut-in) under the 4 trait sets: «kết quả» rows = her Sổ ghi line vs applied Sủng; «thẻ» rows = the card's «thành:» number as written (sgStat/sgTxt; the kit hand draws its +/++ marks from it) vs applied Sủng (its own log lines taken back). All 6 rows match (e.g. nặng 1/1 every trait; 0-landing parts print nothing). **Totals: LIVE 265b8b62 FAIL 33 · branch 56c33491 FAIL 33** (same rows; htsCard 0 mismatches). |
| 3 small | «Sủng 0» / «Danh 0» shown; cut-in «Sủng chỉ +N» raw | Card: each Sủng / Danh piece is the peeked real change (sgReal / spSee) and is dropped when it lands 0; the result line prints the MEASURED change of Sủng / Danh / Ân tình and drops 0 parts. Cut-in preview «(thì chỉ còn <sgStat>)», shown only when it is not 0. |
| 4 small | «Ngự hoa viên hoa đang nở» every season | season-true: Xuân «hoa xuân đang nở» · Hạ «sen trong hồ đang nở» · Thu «cúc đã vàng» · Đông «mai vừa hé nụ» (SEASON[month]); test (9). |
| 5 small | seeks/year vs old tea visits | robot table below. |

### 5. Seeks per year (robot dev/measure/hts-rate-bot.js: real day walk stepping every buổi, 10 lives × 12 months, her Sủng HELD at the level, rank ≥ 2, seeded)
| her Sủng | LIVE 265b8b62 old tea visits / yr | branch HT-SEEKS seeks / yr | NPC seeks per consort-year LIVE → branch | her nights / yr LIVE → branch |
|---|---|---|---|---|
| 40 | 0 (gate Sủng 60) | 0.6 | 0.38 → 0.37 | 23 → 21.2 |
| 60 | 1.3 | 0.4 | 0.26 → 0.33 | 32 → 31.3 |
| 85 | 1.6 | 1.0 | 0.26 → 0.33 | 39.1 → 35.6 |
Reading: about ONE seek a year at any Sủng (old: 0 below Sủng 60, 1–2 above) — the card cannot crowd the tranh sủng core (31–36 nights a year beside ~1 seek). It now also reaches a low-Sủng consort he misses (art / long unseen), which the old gate never did. Only the agent-day door fires in this walk (approach pool 0 on both builds). Nights differ within seed noise (10 lives; a death on LIVE 60/85). Counts are small (4–16 events per cell): read as the order of size.

### Tests (Fold 755x1000 + iPad 1180x820)
| test | result |
|---|---|
| dev/test/ht-seeks.js (+ (8) tea: Tốn before + named after, 1 real tea spent, best grade first, Quân Sơn > Long Tĩnh, no tea / Trà mốc only → «Hầu chuyện» nothing spent, NPC pours own tea; (9) season-true line; tier checks: a 0-landing Sủng printed nowhere) | 46/46 PASS on 89a29cfc7 (+ stacked tea counts + is spent; 2nd tap on the same last tea finds none); 44/44 ×3 on 56c33491 |
| sg-card-scan.js | branch FAIL 33 = LIVE 265b8b62 FAIL 33 (htsCard rows all match) |
| button-crawl (fast, Fold) | quickcheck run 1: 1 fault «Cung nhân» header chip clipped on a fresh life's home; re-run side by side over http: LIVE PASS 0 · branch PASS 0 → flake (random life header) |
| quickcheck vs LIVE 265b8b62 | 89a29cfc7: QUICKCHECK PASS · open 2341 ms · old save ok · perf median of 3 new/live: render 266/292, tab 483/450, buổi 1733/1945 ms, tasks>200 42/38 · core gates PASS (kit-std 6 = base, button crawl PASS, look-family PASS, q-softlock, next-dead, npc-purpose, coop-one-world). 56c33491: same PASS (render 265/227, tab 584/555, buổi 3750/3109, tasks 42/42). sg-card-scan on 89a29cfc7: FAIL 33 = LIVE 33. |
Shots (scratch only, never git): /home/user/wt/hts2-shots/hts-{fold,ipad}-{tea,notea,home,fetch,scene}.png — looked at: Fold tea = dealt hand «Hầu trà, nghe ngài kể · nhẹ» Tốn «Sức 1 · 1 hộp trà Quân Sơn ngân châm», Vừa Tùy duyên Tốn Sức 3, Nặng Tùy duyên Tốn Sức 6, 3 cards fit; iPad no tea = «Hầu chuyện, nghe ngài kể · nhẹ» Tốn Sức 1 only, 3 cards fit; Fold garden scene line «Ngự hoa viên hoa xuân đang nở…» in tháng ba. Reviewer: `SHOTS=<dir> node dev/test/ht-seeks.js`.
Handover: none needed (finished in one session).

NOTE: LIVE moved to b8f2bd02 after these runs (FOREMAN E2 c5 22:50Z); the branch is merged on 265b8b62 — the reviewer merges the newer LIVE.

## r3 fix — E2-HT-SEEKS-3 (session_01DgYSWna5cFSYxuMRJABz1t), RV-E2-38 FAIL → review/e2-ht-seeks 05e33b4f
PRIORITY #1 CHECK: OD 30/11 ~18:10Z (HT seeks her) + TASKS_OPEN OWNER SPLIT E/E2 | RV-E2-30 + RV-E2-38 reports (read in full) | main LIVE 6a0ec351 merged in rv base 056b3087 (LIVE now 2f27bb49) | review/e2-ht-seeks 89a29cfc, review/e2-ht-seeks-rv2-e2 056b3087 (base), review/e2-home-guest (jhguest.js 93–101 = the ONE tea helper, NOT touched) | claims: E2-HT-SEEKS-2 archived, RV-E2-38 FAIL.
KIT CHECK: reuses the Q event card → dealt kit hand (§101) with kitParse Tốn / Thành / Bại rows + odds chip; no CSS / frame / chip / markup added (jhtseek.js diff is logic + log text only).
Base: reset to review/e2-ht-seeks-rv2-e2 056b3087 (= 89a29cfc + LIVE 6a0ec351). Commits: 91a7825d (fix) + 05e33b4f (kit grammar «hỏng:», rival cut in «Sủng nàng −N», cutter-gain mirror dropped). Files: dev/build/jhtseek.js, dev/build/jbal2.js (comment only on BAL.htSeek.cut.me — no number changed), dev/test/ht-seeks.js, dev/test/sg-card-scan.js, dev/site/CHANGE.txt, index.html + sw.js rebuilt. jhguest.js untouched (byte-identical to HOME-GUEST lines 93–101, cmp below).

### The fix (RV-E2-38 item 1 a/b/c)
- (a) her rumour card prints every part through the real-change peek and drops 0 parts: her Sủng thành / bại = htsSgP (sgStat → sg() + stat pace; a fall never more than she has); result line = MEASURED changes via htsGot (0 parts dropped). «Sủng 0» can no longer print.
- (b) two-way + real result: htsNpc measures the Sủng the rival REALLY got (g); her thành cuts it the SAME way a rival's cut-in cuts hers (kept = max(1, round(g × BAL.htSeek.cut.k)), htsHearCut) → card before: «Sủng của <tên> chỉ còn +kept (mất L)»; after: «Sủng của <tên> −L» (measured). The rumour set is only queued when L ≥ 1 (a rival with nothing to cut → no cost-only Vừa). Written in the kit's grammar «Sủng nàng −L (<tên> chỉ còn +k)» (jk2b KK56: another consort's drop = HER gain), so the card face reads it as a gain for her.
- (c) tests: ht-seeks.js (10) rumour table (54 states: 3 traits × her Sủng 40/85 × rival Sủng 30/60/95 × Mặc kệ / Vừa thành / Vừa hỏng), kit face check, (11) one REAL tap on «Ghé qua chen ngang · vừa» (+ lift shot); sg-card-scan DF rows «htsHearCard vừa · kết quả / thẻ».
- (d) found on the shot (law 3 «Mất before», law 11): the kit hand model (jk2b kitOptModel) reads the labels «hỏng / mất», NOT «bại» → every «· bại: …» part of the HT-SEEKS cards (her Vừa, her Nặng, the rumour) folded into the Thành row and the card face had NO Bại/Mất row (shot before: Tốn + Thành only). Fixed for the 3 HT-SEEKS cards by writing «hỏng:» (shot after: Tốn · Thành · Mất «ngài phật ý»). Same «bại:» on LIVE in j7 ×2, jagacts3, jsgame (not my files) → KIT REQUEST K-HINT-BAI (FOREMAN_B_STATUS 01/12 ~03:10Z).
- NOT built (kit gap, KIT REQUEST K-HINT-RIVAL-SUNG): the card face has no label for ANOTHER consort's Sủng — the rival's cut shows inside her «Sủng +» (uniq merge) and a rival's Sủng GAIN would read as hers. So I did not add a «cutter gains Sủng» mirror (I tried it in 91a7825d, dropped in 05e33b4f). The two-way asked by RV-E2-38 holds: her cut-in cuts the rival's gain × cut.k exactly as a rival's cut-in cuts hers; the one remaining asymmetry (she gets BAL.htSeek.cut.me.sung for cutting in, a cutter on her seek gets none) waits for that label — FOREMAN E2 to decide.

### LAW 11 scan — every printed delta in the HT-SEEKS family (jhtseek.js htsCard / htsNpc / htsHearCard + the doors j24 AP_MK.empTea, jagacts2 emp:tea, jagwhy1 npwReg empTea) vs the function that applies it
Scan = dev/test/ht-seeks.js (10)–(12) + /home/user/wt/hts3-tools/hear2.js (36 states: Emperor trait none / nồng nàn / lạnh lùng × her Sủng 40 / 85 × rival Sủng 30 / 60 / 90 × thành / hỏng / Mặc kệ) + source read of every number in the 3 cards.
| # | card · part | printed by → applied by | before (rv base 056b3087) | after (r3) |
|---|---|---|---|---|
| 1 | rumour Vừa · thành her Sủng | raw `balSg(C.me.sung)` → apply (sg + pace) | «Sủng +2», lands 0 at Sủng 85 (all traits) / lạnh lùng 40; result «Sủng 0» | htsSgP = landed (+1 / dropped); result measured, 0 dropped |
| 2 | rumour Vừa · bại her Sủng | raw −3 → apply(sg) | «Sủng −3», nồng nàn lands −4 | htsSgP(−3) = −4 nồng nàn / −3 else = applied |
| 3 | rumour Vừa · thành rival Sủng | — (nothing applied) | rival keeps all her gain (dV 0): cost-only, not two-way | «Sủng nàng −L (X chỉ còn +k)» = ap(t, −L), named after «Sủng của X −L» measured; set queued only when L ≥ 1 |
| 4 | rumour Vừa · thành «X thiện cảm −4» | raw −4 → relAdd → affAdd (ghét step / daily cap / pace) | printed −4, landed −2…0 when capped | affPreview(t, S, −4) = measured aff(t,S) change; 0 → dropped |
| 5 | rumour Vừa · bại «X oán ngươi» | word → oanAdd | after: no number | after: measured oanGot «X oán ngươi +N» |
| 6 | rumour Mặc kệ «Đức +1» | raw in x, fx {duc} → apply (pace) | raw +1 (lands 0 near the Đức ceiling) | spSee peek; applied in go() and measured; 0 → «ngươi giữ mình, không dây vào» |
| 7 | her card Nhẹ/Vừa/Nặng Ân tình | raw `Ân tình +n` → ap1 clamps S.an ≤ 100 | over-prints at Ân tình ≥ 98 | htsAnP = min(n, 100 − Ân tình), 0 dropped |
| 8 | her card bại Sủng | htsSgP → apply(sg) | = applied except Sủng < lose (floor 0) | floor-0 clamp in htsSgP |
| 9 | her card cut-in «thì chỉ còn …» | sgStat(c) → apply(gk) | PASS (r2) | unchanged |
| 9b | her card Vừa / Nặng + rumour «bại: …» on the card FACE | kitOptModel label regex | folded into Thành: no Mất row on the face | «hỏng:» → own Mất row (kit check in test + shot) |
| 10 | her card thành Sủng / Danh, Tốn Sức, tea, ghen | htsSgP / htsDnP / fmt / hgTeaK / ghenN → apply / spSee / hgTeaUse / ghenAll | PASS (r2) | unchanged |
| 11 | htsNpc line, doors j24 / jagacts2 / jagwhy1 | names only, no number | — | — |

### Tests (Fold 755x1000 + iPad 1180x820)
| test | result |
|---|---|
| dev/test/ht-seeks.js | **56/56 PASS** on 05e33b4f (real taps; new: (10) rumour 36 states × 2 devices printed = applied, rival cut × k named after, no set without a cut; kit face reads Mất row + rival cut as her gain; (11) real tap «Ghé qua chen ngang · vừa» card = result = applied) |
| old build → new | the same ht-seeks.js on rv base 056b3087: **48/56 — 8 FAIL** (rumour «Sủng +2» applied 1/0, rival dV 0, no Hỏng row on the face, real tap rival 0) → 05e33b4f 56/56 |
| sg-card-scan.js | branch 05e33b4f **FAIL 33 = LIVE 6a0ec351 FAIL 33** (same rows); new DF rows «htsHearCard vừa · kết quả / thẻ» match under all 4 trait sets |
| quickcheck --runs 5 vs LIVE 6a0ec351 | QUICKCHECK PASS · open 2087 ms · old save ok · perf median of 5 new/live: render 234/246, tab 422/448, buổi 1232/1650 ms, tasks>200 23/28. Core gates: all PASS (button-crawl 0 faults, kit-std 6 = LIVE, dead-card, q-softlock, next-dead, npc-purpose 419, coop-one-world, noise-hygiene, anchor) except **G4 92b LOOK-FAMILY FAIL 1** = iPad «Tâm trạng · Hoàng thượng» ✕ tap not registered — the flake RV-E2-30 measured on LIVE too; side by side (index.html from disk, alternating): LIVE 6a0ec351 FAIL 1 · FAIL 1, branch FAIL 2 · FAIL 1 — the ✕-tap timing row on «Tâm trạng ·» look-up panels on both builds (jhtseek has no look-up panel); not this branch. (Run 1 of quickcheck also had a button-crawl crawler crash at its 600 s budget — «page closed», 0 fault rows; run 2 PASS.) |
| tea helper | jhguest.js lines 5–13 = review/e2-home-guest e274c883 jhguest.js 93–101 byte-identical (diff empty); jhguest.js not in the r3 diff |
Shots (scratch only, never git): /home/user/wt/hts3-shots/hts-{fold,ipad}-{hear,hear-lift,tea,notea,home,fetch,scene}.png — looked at: hear = rumour set dealt (Mặc kệ · nhẹ «Tốn không», Ghé qua chen ngang · vừa Tùy duyên «Tốn Sức 3»), 2 cards fit both devices; hear-lift BEFORE (91a7825d) = Tốn + Thành «Sủng +» only, NO Mất row; AFTER (05e33b4f) = Tốn «Sức 3» · Thành «Sủng +» · Mất «ngài phật ý» on Fold + iPad (low Tâm cơ → the kit shows one mark per row; the rival's cut merges into «Sủng +» → KIT REQUEST K-HINT-RIVAL-SUNG). No CDN folder made.
LAND NOTE: unchanged from RV-E2-38 (with/after N17 60ebad77; HOME-GUEST second → jhguest.js TAKE THEIRS). LIVE moved to da09b0f4 after the rv base — the reviewer merges the newer LIVE.
Handover: none needed (finished in one session).
