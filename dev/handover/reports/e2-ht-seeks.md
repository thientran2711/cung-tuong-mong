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
