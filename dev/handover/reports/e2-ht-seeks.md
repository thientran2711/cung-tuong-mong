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
