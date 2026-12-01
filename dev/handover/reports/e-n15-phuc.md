# E-N15-PHUC — N16 rare card-act list + N15 card deck phase 1
Worker session_018GAZkBJjb6NCxUyF4R7Ccb · depth 6 · START_CTX ~3 % (get_session reads 0; own estimate) → roll at ~43 %, ceiling 60 % · Foreman E ROOT c4 (session_018GAZkC3SNecYAY6XB4BRsW) · LIVE main a2e40e74.

PRIORITY #1 CHECK ('phúc duyên|phucduyen|lá bài|bộ bài'): OD 31 | ledger 2 | claims 8 | main 15 | review/* 0 (no review/*phuc* branch) | archive 9 → reuse dev/handover/reports/phucduyen-plan.md (plan, gate met). On main, «Phúc duyên» is only the cross-life currency (j52.js); no card deck exists.
KIT CHECK: reuses the HUD chip `c()` (j19 renderHud2), the event modal Q / showModal + `opts` (j3), kitChip / kitChips (j79), the odds word `word()` / `oddsCl` and the ACT odds path `odA` / `actCtx` / `runAct` (j9). No private card face. KIT REQUESTs are listed in §4.

OD rows read in full: L2740–L2763 (27/11 ~01:50Z → ~02:47Z) and the E-COMMON-3011 rows.
**Canon note (law 14):** the brief says «monthly shuffle/draw». The latest rows are ~02:25Z and ~02:32Z: a SEASON is 3 months, carry 10, draw 3. This build follows those rows. The season length is one BAL key (`BAL.cd.season`).
**Name:** plan §0 (the name clash with the «Phúc duyên» currency) has no ruling yet. Until MAIN rules, the screen says only «Bài», «Kho bài», «Bài mang theo», «Bài trên tay». The word «Phúc duyên» is not printed for cards, so no clash ships.
**Tuyệt:** plan §0.2 rec is applied. A HỘ MỆNH card never prints a sure win; it changes the road of the crisis (law 7 ceiling kept).

## 1. BEFORE → AFTER table (posted before code; MAIN 213 order)

| # | where | before (LIVE a2e40e74) | after (review/e-n15-phuc) |
|---|---|---|---|
| 1 | HUD chip row (renderHud2, j19) | no card chip | chip «Bài · N trên tay». One tap opens Kho bài, the same way the Quẻ chip opens its card |
| 2 | Kho bài (modal, kit Q card + kitChips rows) | none | Lists every card she owns: family (Công / Thủ / Thời cơ / Hộ mệnh / Ân tình), grade (Phàm / Lương / Thượng / Tuyệt), «Một lần» / «Thường trực», giver (a real person), the acts it helps and by how many bậc, and where it is now (trên tay / mang theo / trong kho). Options «Mang theo» / «Cất vào kho» set the carried 10. A change counts from the NEXT season draw, so the deck can only change at a season start (~02:25Z) |
| 3 | Season draw (monthTick, every `BAL.cd.season` = 3 months) | none | Her carried deck (≤10) is shuffled and 3 cards are drawn into her hand; every card has the same chance (~02:10Z). A result card «Rút bài đầu mùa» names the 3. At season end, unused cards and used «Thường trực» cards go back to the Kho bài. Used «Một lần» cards are gone, and Sổ ghi says why (~02:35Z) |
| 4 | Her act odds (every ACT through odA: Dò la, Vu oan, Hạ độc, Tố giác, Tung tin, Mua chuộc …) | lot + sent-servant + spy only | + one CÔNG / THỜI CƠ card in her hand that names the act: +1/+2/+3 bậc (Phàm/Lương/Thượng) × `BAL.odds.cut`, capped by `oddsCl`. Shown odds = rolled odds (the same `odA` path). The result line names the card. One card per act (`BAL.cd.perAct`). Each drawn card works once per season |
| 5 | An NPC's act ON HER | her defence = stats only | + one THỦ / ÂN TÌNH card in her hand that guards that act: the attacker's odds go down by the card's bậc. The result names the card («Lá “Bát bạc thử độc”: …») |
| 6 | Poison crisis (Hạ độc / Hạ độc dần / Tặng quà ăn có độc succeed on the holder) | she or the NPC drinks it | HỘ MỆNH «Có người đổi chén» (Tuyệt, Một lần): the poison is never drunk, and the poisoner leaves a trail (the target gets evidence `BAL.cd.hm.ev`). Works for NPC holders too (law 1) |
| 7 | Death sentence (deathSentence, j8) | the one-time early mercy, else death / phế vị | HỘ MỆNH «Miễn tử kim bài» (Tuyệt, Một lần, from Thái hậu / Hoàng thượng): the sentence becomes the existing mercy road (giáng one bậc + cấm túc, the same BAL.eff.j8 keys); the card is handed back (Sổ ghi) |
| 8 | Ban thưởng (bestow, j8) | an item | + a `BAL.cd.earn.bestow` chance of a card (grade by `BAL.cd.earnW`: higher grade = rarer), giver = Hoàng thượng. For her and NPCs (law 1) |
| 9 | Nợ ân ledger (q72DebtAdd, j72) | a number | Each favour an NPC owes her = one «Ân tình của <tên>» card (THỦ Thượng, Một lần). Using it repays one favour (the ledger goes −1). If the debtor dies or the debt is gone, the card fades, and Sổ ghi says why |
| 10 | Starter deck | none | Each identity gets 4–6 «by birth» cards, all with the same total strength (6 grade points; Phàm 1 · Lương 2 · Thượng 3), shaped by real strengths (tt court CÔNG / THỜI CƠ, weak THỦ · cn servant network · ch Thái hậu …). NPC consorts get the same 6 points, shaped by their own malice (law 1). Old saves get the starter at the first open or tick (save-safe) |
| 11 | Real-person check (law 6b) | — | A card whose giver cannot help now is dimmed for that use: Thái hậu cards need S.th ≥ `BAL.cd.real.th`; an Ân tình card needs the debtor alive and still owing |

No action button is added, removed or replaced (~02:40Z). Every number is a `BAL.cd` key (law 4). Odds stay words (law 7).

Phase 2 is NOT in this build (~02:45Z): trade, cards found on the road, the 40 road signature cards, rare card-acts.

## 2. N16 — rare action-buttons that could become cards (for sếp to pick; NOTHING built from it)
Source: a LIVE a2e40e74 code sweep (file:line below; the main refs were spot-checked). The tests come from the ~02:45Z row: (a) the act needs a rare chance or a secret door in real life; (b) it is off the core rank path; (c) robot change < ~5 % on Hoàng hậu / Nữ đế / throne. (c) has NOT been run: it needs F's harness after the pick.
**What «card-act» would mean** (a rec, still under the ~02:40Z rule): the button stays, with its gate, for everyone. Holding the card opens that door once WITHOUT its rare gate (or adds bậc on it). It never takes the act from a non-holder.

| # | button (as printed) | today's door (gate) | result in code | why rare | rec |
|---|---|---|---|---|---|
| 1 | Nghĩ cách trốn khỏi cung (jroute.js:131) | «Lối riêng» deck, only after `rtOpen` (jroute.js:48): a weary reason (jroute.js:39-46) or a lover's promise; off on the cung nữ / khuê các roads | opens the escape road `T.tc` (jroute.js:132) | gated by mood / life state | ★ |
| 2 | Làm giả yêu bài xuất cung (jroute.js:146) | escape prep, after #1 | `P.pass=1`; a fail adds heat | needs #1 | |
| 3 | Xin thuốc giả chết (jroute.js:149) | escape prep: a trusted thái y, or a thái y lover at stage ≥3 | `P.drug=1`, which enables #5 | narrow need | ★ |
| 4 | Lẫn vào đoàn cung nữ xuất cung (jroute.js:153) | escape night, month 12 only, needs the dress + the yêu bài | `rtFled` (jroute.js:166): the life ends «Trốn khỏi cung»; caught = death sentence / lãnh cung | once a year, base odds 12 | |
| 5 | Giả chết thoát cung (jroute.js:154) | escape night, drug + letter home | same as #4; caught = overdose can kill | two prep steps | |
| 6 | Nhân lúc hỏa hoạn (jroute.js:155) | escape night, only in a palace-fire month (`RTC.fire`, jroute.js:267) | same as #4 | very rare month | ★ |
| 7 | Trốn khỏi lãnh cung trong đêm (jroute.js:157) | only in lãnh cung, guard bribed, at night | same as #4 | lãnh cung only | |
| 8 | Nhờ Thái hậu nói giúp (jroute.js:184) — nearest to «Mượn tay Thái hậu» | Lối riêng «Rời cung hợp lệ», Thái hậu thân, once a life | `H.plead=1`: odds + on xuất gia / ban hôn / về quê; a fail lowers Thái hậu | once a life | ★ |
| 9 | Xin ban hôn cho {Vương gia} (jroute.js:187) | a vương gia with tình ý ≥50, rank ≤ Quý nhân, ≤2 nights, no child | the life ends «Được ban hôn»; a fail = Sủng −, he is banned | many gates | |
| 10 | Đêm riêng với {người} (jroute.js:94) | Tư tình stage ≥3, night, a trusted watcher, a safe spot | `rtNightOk`: Sức +, tình ý +; may conceive by the true father | deep road | |
| 11 | Sai người đổi bát nước / Lén bỏ phèn vào bát (jroute.js:327/329) — nearest to «Tráo thuốc» | only when a rival accuses her child and the blood test is pending | decides the blood-test result (`PEND.rtNg`) | needs an accusation | ★ |
| 12 | Mật tấu với Hoàng thượng (jreignend.js:199) — the owner's «Mật tấu riêng» | only inside the «Sớ phế lập» crisis | `road(S,k,c,-1)`: the deposing house loses evidence and turns hostile | reign crisis only | ★ (as a card it could open a private audience outside the crisis) |
| 13 | Bày tiệc lớn (j71.js:132) | festival-host event, festival months | odds roll: Danh / Sủng / guests' thiện cảm + or Danh − | festival only | |
| 14 | Thử bằng kim bạc / Nhờ {cung nữ} nếm trước (jpoison.js:98/99) | the poisoned-gift pop-up | finds the poison, evidence on the giver; a failed taste poisons the maid | rare gift event | ★ (overlaps the THỦ card «Bát bạc thử độc» of phase 1) |
| 15 | ✦ Cải trang nam nhi, theo quân ra Nhạn Môn (jkc.js:497) | khuê các, dtq, chapter 3, high Sức + `kcRare` | rare ending `kcR4` | once a life, one origin | |

**Not in code as a player act** (they would be NEW acts, so law 18 parking lot): «Mượn tay Thái hậu» (nearest #8), «Tráo thuốc ở Thái y viện» (only an NPC road, jnroadm.js:32; nearest #11 / #3), «Gặp người thân ngoài cung» (only arc steps: j67.js:746-747 cn_than, j67.js:252 letters).
**Left out:**
- Giả mang thai (j2.js:58) is an everyday deck card.
- The succession choices Buông rèm / Nữ đế (j99succ.js:79-80) are the throne path (test b).
- The 47 ✦ Cơ duyên hiếm climaxes (j97.js) are already a rare once-per-arc system; card-ifying them doubles it.
- Catswap (j8.js:197) sits inside the everyday Hại hoàng tự door.

**My rec for sếp:** the 7 ★ rows (1, 3, 6, 8, 11, 12, 14). They are the rare doors with the clearest real-life «chance» feel, and none touches the rank path. #14 overlaps a phase-1 THỦ card, so sếp may drop it.

## 3. Build + tests (WIP, stopped by Foreman E STOP ORDER 30/11 ~05:46Z)
Branch **review/e-n15-phuc 93325180** (from LIVE main a2e40e74). This is source only: the root index.html is not rebuilt; the merger runs dev/site/build_site.sh.
- NEW dev/build/jcard.js (appended last in the assemble.py list). What it does:
  - `BAL.cd` holds every number; `CDC` is the catalogue of 15 cards; `CD_START` holds the 9 identity starters and `CD_NPC` the 2 NPC starters, 6 grade points each.
  - `cdOf` builds a deck lazily, so old saves load and old lives get their starter.
  - `cdBonus` lives inside `odA`: her CÔNG / THỜI CƠ cards add bậc, and the target's THỦ / ÂN TÌNH cards remove bậc. The same function serves the player and NPCs (law 1).
  - The `runAct` wrapper spends the cards that changed a roll and names them in the result.
  - HỘ MỆNH: `Có người đổi chén` hooks Hạ độc / Hạ độc dần through an `aRoll` veto, and the act goes down its own exposed road. `Miễn tử kim bài` hooks `deathSentence` and turns it into the mercy road, using the same BAL.eff.j8 keys.
  - Other hooks: `bestow` (earn chance), `q72DebtAdd` (Ân tình cards follow the nợ ân ledger, and fade when the debt is gone), `monthTick` (season draw every 3 months).
  - Kho bài is a kit Q modal with kitChips rows and Mang theo / Cất options.
- j19.js: HUD chip «Bài · N trên tay» (the existing `c()` chip); one tap opens Kho bài.
- NEW dev/test/card-deck.test.js → **ALL OK**. It covers: all starters = 6 points; first hand; every card's acts exist; Vu oan odds 11 → 37 with «Tai mắt trong cung nàng»; an NPC's Vu oan against her 42 → 16 with «Thái hậu đang thương»; the Thái hậu card dims at low S.th; Một lần gone / Thường trực back at season; đổi chén saves the NPC holder; kim bài keeps her alive; ban thưởng card; Ân tình 2 owed → 2 cards → fade; Kho bài + HUD chip; old save without S.cd loads; save/load round trip. 0 page errors.
- dev/test/shown-odds.test.js (I touched odA): exit 0, «1/12 shown==rolled; page errors 0». NOT compared with main's own count yet.
- NOT DONE (stopped):
  - The 36-month real play run that counts the cards NPCs play on her. I killed it at the stop order. In a direct call, NPC «Hạ độc» on her through runAct returned "" (the econ road wrapper), so the NPC→her path in real play still has to be proven.
  - Shots at Fold 755×1000 + iPad 1180×820 (script ready in my scratch).
  - act-audit / find-ability re-run.
  - The KIT / ART request lines (below, not yet written to the B / C STATUS files).

## 4. KIT REQUESTs (to write at END of FOREMAN_B_STATUS) / ART REQUEST (FOREMAN_C_STATUS)
- KIT REQUEST card face: the «thẻ lụa» look, a grade frame tone ngà · bạc · vàng · ngọc, a family mark, and the tag Một lần / Thường trực.
- KIT REQUEST season-draw hand on kitHand (no flip).
- KIT REQUEST stage-left icon slot for Kho bài. The HUD chip stands in until then.
- KIT REQUEST Kho bài grid + 10-slot carry picker.
- KIT REQUEST act chip «Bài: <tên> · Có cơ → Vững» on act / option faces. Today only the odds word moves.
- ART REQUEST (Foreman C): the Kho bài icon; card grade frames if the kit face needs art.

## HANDOVER
- Done: N16 list (§2, FOR MAIN 213 line in MAIN_STATUS); before→after table (§1); deck phase 1 code + unit test, pushed review/e-n15-phuc 93325180.
- Left, in order:
  1. Prove the NPC→her card path in real play: run a 36-month loop counting kwside «Lá «…» của ngươi» lines. If 0, hook the econ road path in the poison f0 wrapper («if(!a||a===S||ECON_RB)»).
  2. Compare the shown-odds count with main.
  3. Fold + iPad shots of the chip, Kho bài and the draw card.
  4. Write the KIT / ART request lines.
  5. RV READY.
- Open rulings for MAIN: the on-screen name (plan §0.1; the screen says «Bài» for now) and «Tuyệt» (applied as a road change, not a sure win).

## E2 successor (E2-N15-PHUC-2, child of FOREMAN E2 session_01DgYSWnN256CtZ3tqnKQQ9j, 30/11)
START_CTX ~5 % (own estimate) → roll at ~45 %, ceiling 60 %. LIVE main 93b74df9.
PRIORITY #1 CHECK ('phúc duyên|kho bài|e-n15'): OD 11 | ledger 2 | claims 8 | main 15 | review/* 1 (review/e-n15-phuc 93325180) | archive 0 → continued that branch + this report; Kho bài icon art and kit request already existed (FOREMAN_C_STATUS L375 C3-KHOBAI img/ui-khobai.webp LOOK PASS; KIT_REQUESTS L173) → reused, nothing redrawn / re-requested.
KIT CHECK: reuses the stage-left rail (jrail kitStageRail.add — same row as Lịch tháng / Mục tiêu chương), the Ân sủng column row k3r (jk3 k3AsRows), the HUD chip c() (j19), the kit Q modal + opts, kitChips. No private part.

### Done (branch review/e-n15-phuc 6bf3be36)
1. Merged LIVE 93b74df9 (one conflict: j19 HUD line — main's pregnancy chip line kept, cdChip re-inserted).
2. **NPC→her path proven + fixed.** On LIVE, NPCs do NOT attack her through ACT/runAct in the month loop: a 12-month count gave 0 runAct calls; their pressure runs as **NPC road chapters** (jnroad nrPlay, odA on an abstract base). New hook in jcard.js: a chapter against a holder (her, or an NPC — law 1) is a scheme; the holder's strongest real THỦ / ÂN TÌNH card guarding one of `BAL.cd.road` = [frame, accuse, rumor, expose] lowers the chapter odds by its bậc on the same odA path, is spent (Sổ ghi), and the chapter news line names it: «Lá «Thái hậu đang thương» của ngươi: mưu của Cố Linh Vận khó thành hơn 2 bậc.» The ACT path (runAct: jtruth npcFrame, jtsb, mindRun …) keeps the phase-1 guard.
   NEW dev/test/card-npc-play.js (36 months of endTurn's NPC parts: rivalsTurn each tuần + monthTick; 2 NPCs forced to keep her as road rival because a fresh life has nobody cold to her): **13 cards spent on her side, 13 result lines naming her card, NPC-on-NPC 7, page errors 0** (exit 0).
3. **Find-ability on the LIVE layout.** The hud2 chip «Bài» existed in the DOM but was NOT visible (the stage shows hud2 chips only through the Ân sủng column / grouped status). Now: (a) stage-left rail icon «Kho bài» (img/ui-khobai.webp, C3-KHOBAI art) → 1 tap opens the Kho bài; (b) row «Bài trên tay · N lá» in the Ân sủng column (jk3.js k3AsRows, one line; tap → k3Explain → the chip → Kho bài); (c) KH_GRP «Thời gian» group. Servant road / lãnh cung: no deck, no icon, no row.
4. card-deck.test.js made robust on LIVE (LIVE odds now carry a small random jitter, roll() caps at BAL.odds.hi, some targets sit on a floor): same-seed odds pairs, Math.random stub for the forced earn, floor-safe rival pick + a direct cdBonus check when a LIVE clamp hides the bậc; + rail item + Ân sủng row checks. **ALL OK ×6 runs.**

### Tests (Fold 755x1000 + iPad 1180x820)
- card-deck.test.js ALL OK (6/6 runs). card-npc-play.js exit 0 (above).
- shown-odds.test.js: branch 0/10, 1/12, 0/10 vs LIVE main 0/11 ×3 — same noroll/plant profile, not from the cards.
- kit-std-scan (REPORT_ONLY): branch X06 12 · X08 4 = LIVE main X06 12 · X08 4 (no new finding).
- Shots (scratch /home/user/wt/phuc2-shots, not committed), looked at: stage with rail icon + «Bài trên tay 3 lá» row (both devices; rail img loaded 256 px; row visible top 555 / 492 px); rail tap → «Kho bài» (Fold: 4 cards + 5 kit option cards; iPad: 2-column rows, panel scrolls at 5 cards); «Rút bài đầu mùa» (iPad: her figure + 3 cards with family/grade/nature chips). 0 page errors, no horizontal overflow.
- act-audit / find-ability path.js: not run — no action door added, removed or changed (row 1–11 of the table); the only new taps are the rail icon and the Ân sủng row (1 tap from home).

### Left / open
- KIT (one line at END of FOREMAN_B_STATUS, pointing to KIT_REQUESTS L173 — not a new request): the card face (thẻ lụa, ngà/bạc/vàng/ngọc tones) for the Kho bài / draw card; until then kit chips rows. The option cards print «Tốn không» (kit default for a free option).
- NAME (no ruling): screen says only «Bài / Kho bài / Bài trên tay»; question sent to E2 as one line.
- Phase 2 (trade, found cards, 40 signature cards, N16 card-acts) not started — waits for sếp's pick of the N16 list.

## E2 successor 3 (E2-N15-PHUC-3, child of FOREMAN E2 session_01DgYSWnN256CtZ3tqnKQQ9j, 30/11) — RV-E2-8 FAIL 1..11
START_CTX ~4 % (own estimate) → roll at ~44 %, ceiling 60 %. LIVE main e4d1082a (merged first: one conflict, assemble.py list = main's + jbalcd.js + jcard.js).
PRIORITY #1 CHECK ('phúc duyên|kho bài|e-n15'): OD 11 | ledger 2 | claims 8 | main 15 | review/* review/e-n15-phuc 6bf3be36 + RV built copy review/e-n15-phuc-rv-e2 1c5c7f64 | archive 0 → continued this branch; OD L2740–L2763 read verbatim; RV report dev/handover/reports/e-n15-phuc-rv-e2.md read in full.
KIT CHECK: kitRows (card rows, crisis head, Kho bài head), the kit option rows (dilLine / kaRows: the card cost as the item-cost form «Lá “…” -1», like «Kim bạc thử độc -1»), the kit close entry «Đóng» (kitCancelIx → the frame ✕), kitStageRail, k3r row, hud2 chip c(). No private part.

### Before → after (per RV item)
| # | RV item | before (6bf3be36) | after |
|---|---|---|---|
| 1 | one core | BAL.cd typed inside jcard.js (th:40, malice:50, flag th:1) | NEW dev/build/jbalcd.js holds every BAL.cd number (listed before jcard.js in assemble.py); the Thái hậu flag is `gate:"th"`; CD_NPC (malice split) removed. one-core-guard **PASS** |
| 2 | spend on every road | spent only inside the runAct wrapper | ONE spend scope `cdScope`: EVERY ACT[k].f is wrapped (cdWrapF), + j8 plantHereGo and jpoison pgGive (the two roads that roll outside ACT[k].f). A card that changed the odds of the act's own roll is spent whatever ran it (runAct, jaccw her accusation window, j83 wkPoison, a direct ACT call); display reads (actOdds, pgOdds on her pick card) never spend. Static scan in card-deck.test.js: every `ACTX=actCtx(` site of the assembled modules is in a table (j9 actOdds display · j9 runAct · jaccw · j8 plantHereGo); a new site FAILS the test |
| 3 | đổi chén on every poison road; shown = rolled | poison + slowpoison only; veto = sure death sentence for the poisoner while the face said Mong manh | Roads: ACT poison, slowpoison, pgift (pgOdds + pgGive), j83 wkPoison (runs ACT.poison.f), her food gift (jpoison pgin → cdPgHit, one 2-line edit). **NPC holder**: she uses it at once (law 1), so the poisoner's odds on the same odA path are × (100 − BAL.cd.hm.save.poison) / 100 — the face shows exactly what the roll uses; a miss is the act's OWN failed road. **Her as holder**: the crisis card (item 5). t_bac (Bát bạc thử độc) and c_thuoc now name pgift. The invented key BAL.cd.hm.ev is gone (no such road; the trail is the act's own failed road) |
| 4 | HỘ MỆNH never sure | đổi chén 100 %, kim bài 100 % | a roll: BAL.cd.hm.save = {poison:80, death:75} through oddsCl (≤ BAL.odds.hi 95), shown as its word (Vững) on the option. Brief law 7 applied; OD ~02:15Z «Tuyệt = sure success» is NOT what is built (E2 brief + plan §0.2 «never a sure win»): if MAIN wants the ~02:15Z reading, it is one BAL key |
| 5 | crisis option, free mercy first | auto-spent; kim bài spent even under the free first-year mercy | `cdHmAsk`: for her = ONE extra option in the crisis card («Tội chết»: «Dâng Miễn tử kim bài xin tha» Vững · Tốn Lá «Miễn tử kim bài» -1 · Thành được tha mạng · Kèm giáng một bậc, cấm túc 3 tháng · Bại chịu tội như phán / «Cam chịu tội»; «Chén có độc»: «Sai người đổi chén» / «Cứ dùng như thường»). Nothing is spent or drunk before she answers; an NPC's poison act on her waits for her answer (the act then runs whole: kept → as it would; used + saved → its success roll fails = its own failed road). The free first-year mercy (j8 rule) runs first and the card stays. An NPC holder uses the card herself; it can fail |
| 6 | law 3 before | only the odds word moved | every act face that prints ACT[k].x gets the kit Tốn value: Một lần → «Tốn Lá “…” -1» (red, Tốn row); Thường trực → «Kèm Lá “…” dùng hết mùa này» (seen on the iPad shot: «Tung tin đồn · Có cơ · Tốn Lá «Lời gièm đúng lúc» -1») |
| 7 | Ân tình fades on enemy | debt only | the debtor (q72Debtors wrapper .o) who is her enemy by the game's one test (hostility ≥ her own netTh "host", jcycle foes) → the card fades, Sổ ghi «người ấy đã thành kẻ thù của ngươi»; cdReal checks it too |
| 8 | kit | private <p>+chips+<small> rows; «Đóng kho bài» card; green «Được: thôi mang theo»; Lệnh bài tile | (a) «Đóng» = the kit close entry → the frame ✕, no close-only card (kitCancelIx; test); (b) every card = one kitRows table: Lá bài · Loại · Bậc · Tính · Ở đâu · Giúp · Từ (+ the kit «!» Ghi chú when the giver cannot help now), Kho bài head = kitRows too; (c) the tile came from jitev's noun finder reading «kim bài» as the item Lệnh bài → card frames carry `item:{}` (no item); (d) carry options: «Mang theo» = Được xáo vào bài rút từ mùa sau; «Cất vào kho» = Được chừa một chỗ mang theo · Kèm không được rút từ mùa sau. «Tốn không» on free options is the kit default (left) |
| 9 | robot ±10 % | not run | see §Robot below |
| 10 | NPC decks by identity; NPC Thái hậu gate | by malice; NPC t_tho always real | NPC deck = CD_START of her own identity: v.clan → BAL.cd.npcDeck (Tể tướng=tt, Đại tướng quân=dtq, Hộ bộ=muoi, Hàn lâm=thd, Lễ bộ=common), a hòa thân land → nc; «Thái hậu đang thương» needs the holder's own Thái hậu favour (S.th / v.th ≥ BAL.cd.real.th) for NPCs too |
| 11 | perf | buổi +50 % | cdOf returns an existing deck at once (no roster scan); the road hook no longer calls nrRival a 2nd time (it drew the RNG and set the rival before the chapter did — that also changed the game path) — it reads the rival the road already set (v.nr.c). A/B below |

### Tests (branch acb75e80 source; dev/index.html + built root for perf/shots, not committed — source-only branch as before)
- card-deck.test.js **ALL OK** ×4 runs (static road scan + 60-odd checks incl. jaccw road spend, plantHereGo spend, đổi chén fold < whole odds and > 0, her crisis card: nothing spent before the answer / used → gone / kept → kept, free mercy keeps kim bài, kim bài option odds 75 < 100, NPC kim bài, NPC identity decks 9/9, NPC Thái hậu gate, Ân tình enemy fade, Kho bài kit rows + ✕ entry, old save).
- card-npc-play.js (36 real months): her side 11 cards spent, 11 result lines naming her card, page errors 0; **HỘ MỆNH crises on her: 0 in 36 months** (LIVE NPCs do not poison her or get her sentenced through these roads in that span — counted, as RV 3a asked); NPC-on-NPC 0 (was 13: NPC «Thái hậu đang thương» now needs real Thái hậu favour, item 10).
- one-core-guard PASS. shown-odds.test.js: branch 0/12 «noroll plant-here» vs LIVE e4d1082a 0/15 — same profile as main (not from the cards).
- PERF A/B (quickcheck.js, iPad CPU×4, 5+5 alternating, vs LIVE e4d1082a built index.html): run 1 render 304/305 · tab 734/651 · **buổi 2406/2413** · tasks 56/62 — one new tú nữ day life had 102 long tasks (> day ceiling 72); run 2 **QUICKCHECK PASS**: render 342/343 · tab 614/702 · **buổi 2582/2754** · tasks 52/61, day lives 5/5 tasks [53,31,52,31,60] (all ≤ 72) → run 1's 102 was noise.
- Shots (scratch, not committed), Fold 755x1000 + iPad 1180x820, HOST mode, looked at: Kho bài = kitRows rows in line on both (no column split, no item tile), ✕ on the frame; «Tội chết» crisis card (Vững · Tốn Lá «Miễn tử kim bài» -1); act face with «Tốn Lá «Lời gièm đúng lúc» -1»; no horizontal overflow, 0 page errors.

### Round 2 (RV-E2-8 interim §ROUND 2, items 12–13) — review/e-n15-phuc 24c45bfb (merged LIVE 7914b64d; assemble.py conflict = main's list + jbalcd.js, jcard.js at the end)
| # | before | after |
|---|---|---|
| 12 | nrPlay hook played only the DEFENDER's road card → NPC CÔNG cards inert (36 mo: NPC spent 0) | same hook (law 11): the chapter ACTOR's strongest real CÔNG card whose acts touch BAL.cd.road raises the chapter odds by its bậc on the same odA path (actor + defender fold into one shift), is spent («đẩy một hồi mưu»), and the chapter line names it «Lá «…» của <tên>: mưu của <tên> dễ thành hơn N bậc». card-npc-play now counts NPC CÔNG plays and exits 1 if 0 on her or 0 NPC↔NPC: **36 mo: NPC CÔNG on her 2 · NPC↔NPC 8 · NPC cards spent 10 · her side 9 · page errors 0** |
| 13 | cdHelps «Vững, không chắc chắn» | odds word only (`word(cdHmOdds(..))`); grep «không chắc chắn» in jcard = 0 |
Checks on 24c45bfb: one-core-guard PASS; card-deck.test ALL OK; card-npc-play exit 0.
Robot (item 9): the branch arm was restarted on 24c45bfb (item 12 changes NPC scheme odds, so the acb75e80 arm no longer measures the branch); LIVE arm (e4d1082a dev page, no deck) keeps running. Table follows when both arms end (run_par 4 h cap).

### Robot (item 9) — run_par sens, inpage6.js, 2 pages/arm, seeds 11/12/13; an7.py; branch dev page vs LIVE e4d1082a dev page (no deck)
Three runs were cut (harness 2 h cap ×2, container reclaim once); every finished life is banked, nothing dropped.
| arm | lives | «Bị ban hoa, xuất cung» <2 wk | entered palace | HH (all) | HH of entered | HH median years | other early deaths |
|---|---|---|---|---|---|---|---|
| LIVE (no deck) | 25 | 10 | 15 | 5 (20 %) | 33 % | 3.7 (n=5) | childbirth 3, 2 event deaths |
| branch 24c45bfb | 19 | 8 | 11 | 7 (37 %) | 64 % | 5.1 (n=7) | childbirth 1 |
| branch pooled (24c45bfb + acb75e80) | 38 | 19 | 19 | 11 (29 %) | 58 % | 4.5 (n=11) | childbirth 3, illness 1 |
Judgment, honest: **±10 % NOT proven either way.** With 11–19 palace lives per arm the 95 % band on an HH rate is about ±25 points, so the gap (branch higher HH of entered, slower median) is inside noise; the selection exit (identical cause and rate in both arms, before any card plays) dominates both. Direction to watch: the branch trends toward MORE HH (her CÔNG/THỜI CƠ cards raise her own acts) — if RV wants the gate closed, it needs ~150+ palace lives per arm (≈ 10+ h at this bot speed on 4 cores) or a faster bot that skips the selection exit. No crash, 0 bad lives in either arm.

## E2-N15-PHUC-4 (balance fixer, opus, session_01DgYSWkYSagxPSyDJLGLpgo, child of FOREMAN E2 c2 session_01DgYSWkxEpTVy9PNXxGbd75) — RV-E2-8 item 9 only
START_CTX ~6 % (own estimate) → roll at ~46 %, ceiling 60 %.
PRIORITY #1 CHECK: OD L2742/L2744/L2746/L2750/L2755/L2763 (robot ±10 % rows) read verbatim | RV report §ROUND 4 (item 9 only; code items closed) | harness reused: dev/measure/run_par.js + inpage6.js (the PHUC-3 harness), an7.py fates | claims: this seat only.
Restack: review/e-n15-phuc merged LIVE 5b9b9830 → 5cc46c02 (assemble.py = main's list incl. new jnhv.js / jtalkset.js + jbalcd.js, jcard.js at the end; jpoison pgin = the card hit hook + main's one-fact-per-line «Phát hiện có độc» line). On 5cc46c02: card-deck.test ALL OK; card-npc-play exit 0 (36 mo: her side 11 · NPC CÔNG on her 6 · NPC↔NPC 15 · page errors 0).
Robot design (why it differs from PHUC-3's run): PHUC-3 ran whole lives (≈20 page-min each) → 11–19 palace lives in hours. Now: NEW dev/measure/inpage6pd.js = inpage6.js + inpage6pd.add.js: (1) stop at Hoàng hậu (`__hhStop`, inpage6's own switch) — the HH time is the measure; (2) a life cap of 8 game years (fate CAP = neither HH nor dead in 8 y); (3) «ever sent to lãnh cung» (S.coldTurn seen) on every record. Same file, same seeds (run_par seed 1, 2 pages/arm), both arms in parallel (4 cores: 2 pages per arm). Selection exit («Bị ban hoa» < 4 tháng) excluded from palace lives, as RV (a) asked. Identity = inpage6's own cycle of the 8 noble origins (tt dtq muoi cn nc td ch thd; cung nữ / servant road has no deck). Analyzer: NEW dev/measure/an_pd4.py (HH rate + 95 % Wilson band, HH median years, lãnh cung rate, death-before-HH rate, per-identity table).
Started 15:36Z (LIVE = main 5b9b9830 dev page, no deck · branch = 5cc46c02 dev page).

### E2-N15-PHUC-4 — RESULT (RV-E2-8 item 9) on review/e-n15-phuc a7e94447 (= 5cc46c02 game code + robot tools)
Runs 15:36Z → 22:46Z, two batches per arm (run_par seed 1 then seed 2; the 4 h cap of run_par ended batch 1), 2 pages per arm in parallel, 0 bad lives (no TIMEOUT / CRASH), 0 page errors. Out files kept in scratch (not committed); re-run: `node dev/measure/run_par.js file://<repo>/dev/index.html sens 400 out.json inpage6pd.js 2 <seed>` then `python3 dev/measure/an_pd4.py live1.json+live2.json br1.json+br2.json`.
**Measure** (RV (a)–(c)): palace lives = every life minus the selection exit («Bị ban hoa» in the tú nữ weeks); a life ends at Hoàng hậu (HH), at death / end of reign, or at the 8-year cap.

| per arm | LIVE 5b9b9830 (no deck) | branch a7e94447 (deck) | Δ |
|---|---|---|---|
| lives run / selection exit / **palace lives** | 138 / 68 / **70** | 124 / 64 / **60** | — |
| **Hoàng hậu rate** (of palace lives, 95 % band) | **63 %** (44/70; 51–73) | **60 %** (36/60; 47–71) | −2.9 pts = **−5 % relative** (Fisher p 0.86) |
| **median time to HH** (game years) | **4.97** | **5.08** | **+2 %** |
| **lãnh cung rate** (ever sent there) | 1.4 % (1/70) | 6.7 % (4/60) | +5.2 pts (counts 1 vs 4, Fisher p 0.18 — not significant; direction to watch) |
| **death rate** before HH (real deaths) | 12.9 % (9/70: childbirth 7, illness 2) | 13.3 % (8/60: childbirth 8) | +0.4 pts (p 1.0) |
| reign ended before HH (Thái phi / xuất gia) | 12 | 12 | 0 |
| 8-year cap (neither) | 5 | 4 | — |

**Per identity** (palace n · HH % · HH median yrs) — the harness CAN pick identity (inpage6 cycles the 8 noble origins; the servant road cnv has no deck, 1 slipped-in cnv life in the branch arm):
| identity | LIVE | branch |
|---|---|---|
| ch | 6 · 50 % · 6.19 | 4 · 75 % · 5.58 |
| cn | 12 · 42 % · 4.47 | 7 · 43 % · 5.03 |
| dtq | 7 · 71 % · 5.00 | 5 · 60 % · 6.03 |
| muoi | 6 · 67 % · 4.76 | 8 · 75 % · 6.44 |
| nc | 16 · 75 % · 5.07 | 15 · 73 % · 4.53 |
| td | 7 · 71 % · 3.89 | 6 · 50 % · 4.33 |
| thd | 10 · 60 % · 6.03 | 8 · 50 % · 5.36 |
| tt | 6 · 67 % · 3.67 | 6 · 50 % · 6.53 |
| spread | HH 42–75 % · 3.67–6.19 y | HH 43–75 % · 4.33–6.53 y |
Honest read: with 4–16 palace lives per identity, the per-identity cells are noise (95 % band ≈ ±30 pts); the branch spread is the same width as LIVE's own spread (LIVE itself is NOT within ±10 % across identities — pre-existing, not from the deck). Proving the ~02:20Z (3) «every identity within ±10 % of the others» needs ~60 palace lives PER identity (≈ 8× this run) — flagged for Foreman/MAIN, not claimed.

**Verdict item 9:** time to Hoàng hậu +2 % and HH rate −5 % relative → **inside ±10 % of LIVE**; death rate unchanged; lãnh cung 1 → 4 shown to sếp (small counts, not significant). **No BAL.cd tuning done** (law 4: nothing to tune — jbalcd.js unchanged, the before/after table for sếp = the table above, «before» = LIVE).

**Tests on the final sha a7e94447** (game code = 5cc46c02; dev/index.html + built root for perf, not committed): card-deck.test **ALL OK**; card-npc-play exit 0 (36 mo: her side 10 · NPC CÔNG on her 2 · NPC↔NPC 8 · page errors 0); one-core-guard PASS. QUICKCHECK (quickcheck.js, iPad CPU×4, vs LIVE 5b9b9830 built index.html) ×3: run 1 **PASS** (render 275/245 · tab 446/490 · buổi 1463/1601 · tasks 33/26); run 2 FAIL on the worst single task only (2959 vs live 1357 ms; render 211/231 · tab 495/490 · buổi 1476/1622 · tasks 28/26) — LIVE's own worst task was 2862 ms in run 1 and 2573 in run 3, so this gate is noise-bound; run 3 **PASS** (render 273/248 · tab 513/565 · buổi 2291/1853 · tasks 34/32). 2 of 3 PASS, medians at parity.

## FIX r5 — E2-N15-PHUC-5 (fixer, opus, session_01DgYSWo9otbm3aBNTZ2eMkD, depth 8, START_CTX ~3 %) — RV-E2-39 items 1 + 2
PRIORITY #1 CHECK: OD N15 rows L2740–L2763 | main LIVE f6fbea44 (N15 not live) | review/* review/e-n15-phuc a7e94447 → rv base review/e-n15-phuc-rv-e2-r4 2efe0717 (RV-E2-39), review/e2-n16-cards carries it | claims RV-E2-39 (FAIL, archived), no other fixer. No existing memo for cd* on main/review (git grep CDM/cdMemo = 0).
KIT CHECK: no UI touched (perf memo + test only); kit-std-scan not re-run (no markup change).
**Branch review/e-n15-phuc 05098b7f** = 2efe0717 + merge LIVE f6fbea44 (25db0b9c; one conflict assemble.py = main's list + jbalcd.js, jcard.js at the end; index.html/sw.js rebuilt) + the memo commit (built).

### Item 1 — perf tab: memo per render pass (jcard.js)
- `CDM` = a Map that exists ONLY while a render part runs (renderHUD / renderStage / renderPanel wrapped; nested parts share the outer pass). Inside it `cdHand` and `cdPick` are memoised per holder (+ act + side). `cdMemoOff()` clears it on EVERY deck change: cdTok (new card / starter / earn), cdSpend, cdDraw, the Ân tình fade in cdAnSync. Nothing is rolled inside a render part and the roll (runAct / cdScope / odA outside render) never reads the memo → shown == applied, one engine. No BAL change.
- Calls opening **Phi tần** (dev page, iPad 1180x820, same seeded life): cdPick 233 (wrapper) → **75 real picks**, hand scans ~237 → **6**, cdOf 242 → **11**; other tabs 2 hand scans.
- card-deck.test **ALL OK** + 5 new checks (memo off outside a render part; 40 acts' odds inside the window == outside; 40 reads → 2 hand scans; a spend inside the window clears the memo; render() leaves it off). 1 run in 5 showed a pre-existing flake «her poison odds on a đổi chén holder 7 → 7» (a read OUTSIDE any render pass, at the odds floor + LIVE jitter) — FOR E2: that check should allow p0 ≤ lo + jitter.
- card-npc-play 36 mo: exit 0 · her side 12 · NPC cards 7 · lines naming her card 12 · NPC CÔNG on her 2 · NPC↔NPC 5 · page errors 0.
- Profiling finding (CPU profile, iPad CPU×4): the cd* code is ~7 ms of odA per 16 tab clicks; an in-page A/B on ONE life (cards on vs cdOf→null, 6×) gave per-tab medians within noise (go 450/441, court 562/518, rel 281/248, kid 260/270 ms). On the fresh LIVE f6fbea44 merge BEFORE the memo, quickcheck perf already PASSED: tab **350/380** (5+5). So RV-E2-39's +110 ms came mostly from the older base 541d6edc / box state, not the deck; the memo still removes the ~240 redundant scans.
- **Perf A/B after the memo, idle box, `node dev/tools/quickcheck.js <wt> <LIVE f6fbea44 index.html> --runs 5`, iPad CPU×4, alternating, 3×5 — ALL PASS:**
  | run | render new/live | **tab new/live** (gate = live + max(120, 30 %)) | buổi new/live | tasks>200 | gate |
  |---|---|---|---|---|---|
  | ab1 | 219/251 | **388/349** (≤ 469) | 1660/1456 | 24/22 | PASS |
  | ab2 | 229/209 | **375/384** (≤ 504) | 1360/1437 | 21/19 | PASS |
  | ab3 | 230/241 | **403/335** (≤ 455) | 1538/1798 | 20/22 | PASS |
  Per-run tab ms, new: 370 373 403 439 366 · 362 431 375 424 374 · 310 413 414 353 403; live: 349 383 333 430 349 · 409 452 384 376 364 · 335 349 316 362 335. Old LIVE save loads + plays a buổi on the branch every run (open ~2.1 s, 0 errors).

### Item 2 — hook 96 text runtime, both builds, same seeds (fold:sens:11, ipad:sens:21), served over http
- With the hook's default file:// URL the branch lanes ran from file:// (broken img paths) and LIVE from the rt-serve http build → not comparable; re-ran both over http.
- **LIVE f6fbea44**: RUNTIME 2162 lines · NEW 6 incl. **long «73>70» [resrow] «Thường tại Vu Lạc Tuyết: Sủng +4 (30 → 34), thiện cảm −10 (3), oán +7 (7)»** + long tinbao/chip + «))» bracket lines (TEXT-HYGIENE FAIL 6 on LIVE).
- **Branch 05098b7f** (25-min cap so the lanes pass the tú nữ days; the starter-deck draw shifts the RNG, both branch seeds first ended at the selection «Ban hoa»): RUNTIME 2210 lines · NEW 1 = **long «73>70» [resrow] «Thường tại Phùng Tố Nga: Sủng −6 (22 → 16), thiện cảm −3 (−5), oán +3 (3)»** (+ 3 known long tinbao).
- → the [resrow] NPC-response line family is **pre-existing on LIVE** (same builder, same 73 chars, no card words) — not from this branch. FOR E2/MAIN: text-hygiene owner.
- Robot note: one «two-tap hand» flag (selection day 3 «Trò chuyện với …», Đông sở) on the branch; LIVE's iPad lane shows the same TWOTAP family → known, pre-existing.

### Other
- shown-odds.test: 1/12 on the branch, **1/9 on LIVE**, 0/12 on the pre-memo merge — the same pond / rash / thathu rows fail on LIVE (the harness takes a fixed-odds roll as «rolled») → pre-existing, FOR MAIN.
- RV-E2-8 items 1–8, 10–13 kept (card-deck ALL OK, card-npc-play OK); robot item 9 untouched; BAL untouched; Lãnh cung WATCH left for sếp.
- dev/test/rt-serve-build.sh `--deepen=300` patched locally to `--depth=30` (NOT committed).
- Handover-branch accident (mine): a shallow rebase put conflict markers into 13 status/report files in cc309793a; the next commit restores those 13 files to a5ee3e968 exactly (no one else's line lost) + these lines.
