# PREG-CARD — report (worker PREG-CARD for MAIN CHÍNH 210; reviewer RV-213)

PRIORITY #1 CHECK ('giấu thai'): OD 3 (30/11 ~01:20Z row) | ledger 0 | claims 0 | main: j75 pregCard (Giữ kín / Báo tin), j2:86 act «Báo tin có thai» (BAL.tw.g.ann), j8 pregLab/pregNT/pregTxt/pregTermM, jcycle cyHideCards, j8 belly at month 4, j78 secret, jthaiy, BAL.ghen.preg, j19 HUD chip c("preg") → HX | review/*: review/preg-due bdf3c0fb (base) | archive 0 → reused all of it, nothing rebuilt.
KIT CHECK: reuses the existing parts only — event card + option hand (kit lift plate, kaRows Tốn / Được / Mất / Kèm rows via kitParse «được: / mất: / kèm:» segments), act card (cardH), top-bar k3 cell (#k3tt [data-k3]) → j19 HUD chip, Ân sủng cell (k3Explain). No new part, no CSS.
START_CTX ~4 % (estimate). Base: review/preg-due bdf3c0fb merged with LIVE origin/main 98d3566b (merge 6b493a6e), then review/preg-due-rv3 3b6fbb38 (r3 PASS, MAIN 210 order) merged in (781648918b); index.html / sw.js = built files, rebuilt.

## Owner row (verbatim, law 15 — OD 30/11 ~01:20Z, MAIN CHÍNH 209 chat)
«Rồi á, cái việc mà giấu thai á, bây giờ tôi đang bị confused á, là tôi không biết giấu thai là mình được gì và mất gì. Cho nên nhiều khi chọn cái option giấu thai hay là báo với kính dự phòng cái vụ nghiệt sự, chả biết là nên báo thế nào luôn.»

## What changed
1. ONE card «Báo hay giấu thai» (j75 `pregCard`, registered generator — survives reload). Shown when the thái y finds the pregnancy, and again from:
   - the hidden chip «Giấu thai N/T tuần» (top-bar k3 cell → j19 HUD chip `preg`, j19 onclick → `pregAskCard()`),
   - the Ân sủng cell (jk3 `k3Explain("con")` → the preg chip while pregnant),
   only while it can still be hidden (`pregCanHide`: hidden, found, not fake, not in lãnh cung, month ≤ BAL.preT.hideM, not the servant road — j42 keeps its own hidden-pregnancy road «tháng x/3», untouched). Announced / past the window → the plain chip text as before.
   Body: «Còn N tuần (hết tháng thứ ba) thì bụng lộ, cả cung đều biết. Báo tin sớm thì được thưởng; giấu thì kẻ ác chưa biết mà nhắm vào thai.»
   Roads (every word = what the code does; the card is `showOut` so Được / Mất show before the tap, law 3):

   | road | Tốn | Được | Mất | Kèm (odds word) |
   |---|---|---|---|---|
   | Giấu thai | không | kẻ ác chưa biết để bỏ xạ hương hay tráo con (ACT.musk / catswap need `!t.hidden`) | lỡ phần thưởng báo tin (Sủng và Thái hậu quý ngươi); N tuần nữa bụng lộ thì phi tần vẫn ghen +BAL.ghen.preg (j8 pregMonthP) | kẻ tra sổ Kính sự phòng đoán ra: chanceW(BAL.cyc.npcRead) mỗi tháng (jcycle cyRead → musk opens for her via cyKnows); bị thấy ở Thái y viện: chanceW(BAL.thy.seenPreg) |
   | Báo tin cho Hoàng thượng | không | Sủng +BAL.tw.g.ann[0], Thái hậu quý ngươi +ann[1] (fx) | mọi phi tần ghen +ann[2]; kẻ ác biết (có thể bỏ xạ hương hay mua chuộc bà đỡ tráo con) | — |

   After the tap: «Ngươi giấu thai: còn N tuần bụng mới lộ, phi tần chưa ai biết.» / «Ngươi báo tin có thai; mọi phi tần ghen +6.» + the choice line's real «Sủng a → b, Thái hậu …» (j3 logChoice).
2. The Hành sự act «Báo tin có thai» (j2) reads the SAME road (`pregAnnRoad(1)`, act form «kèm:»), shown by `pregCanHide`.
3. LAW 4 (typed numbers → BAL): new `BAL.preT.hideM` = 3 (the 3-month window) used by j75 / j2 / j8 night log / j8 pregMonthP belly reveal (`preg===hideM+1`, was `===4`) / jcycle cyHideCards (`>hideM`, was `>3`); j75 announce `fx:{sung:6,th:5}` and the NPC announce in j8 night `{sung:6,th:5}` → BAL.tw.g.ann; jcycle musk-on-hidden `bac>=30` → BAL.actBac.musk; j22 «Hối lộ Kính sự phòng sửa sổ» `bac -80 / danh -5` → BAL.eff.j22.kspBac / kspDanh; «Uống thuốc phá thai» `bac -30` → BAL.eff.j22.abortBac; jkh `p.preg+1>=10` → `>pregTermM()` (the last typed term boundary, PREG-DUE r1 family).
4. Family (law 11 scan of every pregnancy decision card) — before / after:

   | card | before | after |
   |---|---|---|
   | j75 thái y card «Giữ kín, dặn thái y không nói» / «Báo tin cho Hoàng thượng» | lifted rows: Tốn không; Được «Sủng +, Bề trên» only on Báo; Giấu had NO Được / Mất (its x had no label) | the table above |
   | j2 act «Báo tin có thai» | Thành Sủng/Thái hậu, Kèm ghen | same + Kèm «kẻ ác biết … bỏ xạ hương hay mua chuộc bà đỡ tráo con» (one builder with the card) |
   | j22 «Uống thuốc phá thai» (tryst) | Thành «mất đứa bé, Sức −20» (no gain named) | Thành «hết cái thai lệch sổ Kính sự phòng (thôi bị tra sổ), mất đứa bé, Sức −20»; Bại / băng huyết odds unchanged |
   | j22 «Thú tội», «Hối lộ Kính sự phòng sửa sổ», «Báo sảy thai» (fake), j2 «Giả mang thai», jcycle «Sửa sổ nguyệt sự» / «Dặn ma ma báo ngày giả» / «Khai lùi ngày nguyệt sự» | already Thành / Bại / Kèm with odds | kept (BAL numbers only, above) |
   Act cards use the Thành / Bại / Kèm form (a «được: / mất:» label prints literally there), so only the event card uses «được: / mất:».

## No real effect in code — told to MAIN 210, NOT invented
- «Ngự y chăm thai» on announcing: nothing in code ties care (doctor / anthai / careOdds / khPgRisk) to hidden vs announced.
- «Tội khi quân» for hiding a REAL pregnancy: none (khi quân exists only for the FAKE pregnancy, j8 fpCatch / Báo sảy thai).
- «Giữ bí mật cha đứa bé» by hiding: none — the tryst checks (j22 kspCheck, pregMismatch, jcycle cyEvi) run whether hidden or not.
- A deadline to announce beyond the belly: the only window is hideM (announce bonus only while hidden ≤ hideM; month hideM+1 reveals with ghen and no bonus) — shown as «còn N tuần».

## Tests
- `node dev/test/preg-card.js dev/index.html [shotdir]` → PASS (Fold 755x1000 + iPad 1180x820, REAL TAPS): found card title + two roads; body weeks left (6 at month 2 thượng tuần); lift each road → Được / Mất / Kèm lines; pick «Giấu thai» → hidden + log; tap the top-bar chip «Giấu thai 4/27 tuần» → same card; pick «Báo tin» → not hidden, Sủng up, log «… ghen +6» + «Sủng a → b»; announced chip no longer opens it; Ân sủng cell opens it; hideM knob 2/3 moves the window AND the belly reveal; source: no typed numbers left on these cards, j2 act uses pregAnnRoad.
- `node dev/test/preg-due.js` → PASS (base PREG-DUE test, incl. the jkh term change).
- preg-card.js run 15× in a row: 15/15 PASS (setup reloads the page until a consort life: the origin is fixed per page load; queue cleared before each tap — random world events / intro notices otherwise sit in front).
- Test-harness note: one preg-due.js run (and early preg-card.js runs) hung inside the random-start loop `start()` ×N in one page; not reproducible on re-run (19 s PASS); preg-card.js no longer loops start().
- Overflow: lifted plate rows fit on Fold + iPad (khbc/khbi scrollHeight = clientHeight); the small hand card's 3 px (152 vs 149) is the same on the untouched base.
- Kit scan `REPORT_ONLY=1 node dev/test/kit-std-scan.js`: branch FAIL 24 (3 rules) = untouched base 6b493a6e FAIL 24 (3 rules) → nothing new.
- Stills looked at (outside git): fold-hide / ipad-hide / ipad-ann (lifted plates, rows fit after shortening).

## Notes for MAIN 210
- KIT 28.6 (event choices show cost only) vs law 3 (OD 30/11 01:24Z): this card sets `showOut`, as j99succ / jgift / jht do. The kit still writes numbers on event lines as «++» marks (Sủng ++, ghen ++) — kit behaviour, not changed here.
- The lifted plate on iPad 1180x820 has a fixed height (`.khbc` overflow hidden): long Được / Mất / Kèm lists get cut. Fitted here by short text; a KIT REQUEST for the kit keeper: the plate should grow with its rows.

## r2 — PREG-SEQ (owner bug OD 30/11 ~01:44Z, verbatim) + NOTICE-SEQ item #8 (MAIN 210 / MAIN 212 orders, done FIRST on this branch)
«Thậm chí mấy cái trình tự mà thông báo là có thai cũng rất là lộn xộn. Lúc thì nó hiện ra rằng là nó hiện cái bông hoa nó báo rằng là tôi có thai, đúng không? Rồi sau đó mấy ngày sau thấy y tới thì lại ghi rằng là báo rằng là sức khỏe bình thường, chưa thấy báo có thai. Mà mấy ngày sau nó lại báo rằng là tôi là thấy buồn nôn hay cái gì đó, rồi thấy y tới, rồi lúc đó mới báo có thai. Không hiểu nổi luôn á. Nó quá là lộn xộn.»
PRIORITY #1 CHECK ('trình tự có thai' / NOTICE-SEQ): OD 2 (L2885 bug, L2886 rule) | main: j93 kmDiff bloom on S.preg (root, notice-seq row 1), jthaiy routine/self verdicts, j22/jroute tryst lines | review/*: none | report dev/handover/reports/notice-seq.md rows 1 + 8.

ONE owner of the order (j75): `pregConceive` / `pregHush` (conception SILENT for her and every NPC) → `pregFind` (sign + thái y CONFIRM = the «Báo hay giấu thai» card + its log line, + the Kính sự phòng mismatch line for a tryst) → only then the bloom, the chip, the card. NPC news: `pregNews`.

| step / place | before | after |
|---|---|---|
| bloom «Có tin vui · Thái y bắt mạch» (j93 kmSnap) | on S.preg false→true = at conception | on «found» (S.preg && !S.pregUnk) = with the thái y confirm |
| her night conception (j8 night) | log «Thái y bắt mạch: ngươi đã có thai…» (hidden by a j75 filter) | no line; j75 pregHush (pregDisc = BAL.preT.discW + R(discR), was typed 3 + R(4)) |
| her tryst conception (j22, jroute) | at once «Mấy hôm sau ngươi biết mình có thai…» / «Ngươi có thai, mà sổ…»; chip at once; never a «Báo hay giấu thai» card | silent (pregConceive) → the thái y card later, with «Tính ngày, thai này không khớp đêm thị tẩm nào trong sổ Kính sự phòng.» |
| tryst / book cards (j22 deal: phá thai, Thú tội, Hối lộ sửa sổ; j22 kspCheck; jcycle Khai lùi, cover, cyRead «đoán ra ngươi có tin vui») | ran on S.pregMismatch from the conception day | wait for the confirm (!S.pregUnk) |
| thái y lies (bribed, jthaiy self/paid visit) | «Thái y nói chưa thấy hỉ mạch.» | «Thái y ấp úng nói chưa thấy hỉ mạch, mắt cứ lảng đi.» (the named sign); «Chưa có hỉ mạch» stays only when not pregnant |
| loss before the confirm (j8 month risk, j8 xạ hương taint, jkh causes, jweather slip) | «Ngươi động thai, sảy mất đứa bé» out of nowhere | «Thái y đến bắt mạch mới biết ngươi đã có thai. Ngươi động thai…» (pregLostPre) |
| NPC conception (j8 night) | tamco < 40 → announced at once, silently (+Sủng/Thái hậu typed 6/5) | always silent (hidden) |
| NPC announcement (jtwoway «announce» / «fakePreg», every path: j8 npcMonthly + the agent tick) | no line at all (twDo result dropped) | log «X báo tin có thai (Mang thai N/T tuần).» (pregNews) |
| NPC belly shows (j8 pregMonthP) | «X có thai đã lộ.» | «X có thai đã lộ (Mang thai N/T tuần).» |

Servant road (MAIN 212 ruling 30/11 ~03:59Z: keeps its own road, a maid has no thái y — law 6; same group rule — nothing shows the pregnancy before «Mấy hôm sau ngươi biết mình có thai»): ALREADY HOLDS, no code change — j42:586 writes that line in the same tryst result that sets S.srv.preg; the «Mang thai tháng x/3» row (j42:634), the abort card (j42:637) and the month-3 exposure (j42:601) all come after it; the j93 bloom / jsfx read S.preg (never S.srv.preg); gossip (jchat «preg») reads rivals' v.preg && !v.hidden, not her servant pregnancy. jsfx «wither» sound on a loss reads S.preg (fires on the named loss line, fine).

Tests r2: `node dev/test/preg-seq.js dev/index.html` PASS ×3 (Fold + iPad): night conception silent (no line, no chip, no bloom, no act/card), tryst silent + no tryst/book card, confirm card with the mismatch line + log, bloom «Có tin vui» + chip only after, tryst card after, loss before confirm names it, NPC conception silent, NPC announcement line; source: old lines gone, jtwoway announce/fakePreg write pregNews, «Chưa có hỉ mạch» guarded. preg-card.js PASS ×3, preg-due.js PASS, kit scan FAIL 24 (3 rules) = base 24. Law 2 (flat ≤3 buttons): the card has 2.
