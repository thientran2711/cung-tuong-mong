# EVID-TRADE — buy · trade · sell evidence, both directions (worker EVID-TRADE, child of MAIN CHÍNH 213)

PRIORITY #1 CHECK: OD L2868 (evidence set) + law 1 (L33/L1534) + law 2 flat sets | main dev/build/j78.js (A("banphe") j78.js:154, j78buyer :143, uyhiep / trinhth / trinhhh / tieuhuy, J78NOSEND, ACTDOM), jcharge.js (per-charge store), jtruth.js (deedCap / evRoom), jdoor.js P12 «Mặc cả chứng cứ», jone.js P12 keep, jamove.js / jbaldf.js BAL.df.person (acts live face to face) | review/* none for buy / trade (review/evidence-truth* = the old truth work) | claims none.
KIT CHECK: reuses pbtn card rows (j15 rvGroups → jdf doorCardAll), the ONE door engine (jdoor DOOR.add / PEND «door», jone keep mode, KIT §7.1 tier in the title), jkpick plaque board, pushDil / PEND option card + jht HTFULL rows layout, kitParse / kitHint lines. No new CSS, no new frame. Checklist: dev/kit/KIT_CHECKLIST.md.

Owner words (30/11 ~06:35Z, verbatim): «coi lại mấy cái vấn đề liên quan tới bằng chứng á, tôi thấy là mấy cái NPC khác nó có trao đổi bằng chứng, dùng bằng chứng mua chuộc, kiểu như bán bằng chứng này nọ, bán bằng chứng của người khác chẳng hạn. Mà sao tôi không có cái option này? Tôi không có cái option đi mua bằng chứng, hoặc là tôi không có option trao đổi bằng chứng với người khác hay sao? Hay là dùng bằng chứng của mình để đổi lấy bằng chứng của họ, hay dùng bằng chứng của họ để đổi lấy bằng chứng của mình? Mấy cái này không có là sao?»

Branch: `review/evid-trade` (from main a2e40e749). Status: **RV READY**.

## STEP 1 — audit (main before this branch)

| Evidence act | NPC → NPC | NPC → her | her → NPC (UI) | Fault found |
|---|---|---|---|---|
| Bán cho phe khác (banphe) | yes (mindMenu band 1) | NPC sells proof ABOUT her to her foe: yes · NPC sells proof TO her: given to her **without asking, free** | yes: pop-up door «Mặc cả chứng cứ» (face to face, BAL.df.person) | the buyer **paid nothing**, the seller's bạc came from nowhere (law 4); a buyer at her cap took fewer pieces but the seller lost all → **pieces vanished** (law 6c) |
| Uy hiếp đòi bạc (uyhiep) | yes | yes | yes (same door) | — |
| Tố giác / Trình Hoàng hậu (accuse road) | yes | yes | yes («Tố cáo» door) | — |
| Trả chứng cứ lấy lòng (tieuhuy) | no (not in BANDS) | no | plaque on the Giao thiệp tab | (out of scope; unchanged) |
| **Mua chứng cứ** (buy proof someone holds) | **no** | **no** | **no** | missing for everyone |
| **Đổi chứng cứ** (trade proof for proof) | **no** | **no** | **no** | missing for everyone |
| Chuộc lại proof about herself | only when blackmailed | — | **no** | missing |

So the owner was right: what she saw NPCs do was «Bán cho phe khác» (the log «X bán N chứng cứ về Y cho Z»: Z «buys»), and nobody — she or an NPC — could buy or trade on purpose.

## STEP 2 — the fix (law 1: one act for her and every NPC)

New file `dev/build/jevtrade.js` (after jone.js). a = the doer, t = the person she deals WITH (the holder):

- **Mua chứng cứ** (`muachung`): a pays t, per piece, the ONE evidence price `BAL.evtrade.price` = `BAL.eff.j78.bacBanphe` (the same price «Bán cho phe khác» sells at). What: proof t holds **about a herself first** (chuộc lại → burnt), else the proof on the person a hates most that a can still hold. Odds: holder's regard for a, minus her grudge on a when it is proof on a, plus her grudge on the subject (`BAL.evtrade.buy`). **Real risk (law 6a)**: the holder refuses; a refusing holder may sell the pieces to the subject instead (subject pays, learns who tried: oán +).
- **Đổi chứng cứ** (`doichung`): piece for piece. a gives t **t's own proof first** («dùng bằng chứng của họ»), else proof on the one t hates most; a takes t's proof on **a herself first** («đổi lấy bằng chứng của mình»), else on the one a hates most. Refusal may leak to the person the offered proof is about (oán +).
- **Bán cho phe khác** fixed: the buyer must be able to pay and hold; she pays from her own bạc; only what she can hold is sold (no vanishing). When the buyer is HER, the NPC **asks her first**.
- **ONE move** `etMove(from,to,x,n)`: pieces move holder → holder with their charge (jcharge store), a piece handed back to its own subject is burnt; her record book (j78 evdSync) follows with «Mua của / Đổi với …» as the source.
- **NPC → her**: an NPC who wants her proof (buy / trade) or sells her proof puts the deal to her as a choice card `PEND.etOffer` (saved with the game; rows layout so every row reads its Tốn / Được): «Bán cho nàng / Không bán», «Đổi / Không đổi», «Mua / Không mua». She is the holder, so she decides — as an NPC holder decides by its odds.
- **NPC ↔ NPC**: an NPC's turn (npcAct) may become an evidence deal (`BAL.evtrade.npc.p`), only with someone she knows (j61 npcKnows, law 6b); results go through runAct (deeds, odds, Tai mắt line).
- **Where she taps (law 2, one flat set per matter)**: face to face (BAL.df.person + `muachung`, `doichung`), Mưu kế tab of the pop-up:
  - new door **«Đổi chác chứng cứ»** (P15, keep mode): **Đổi chứng cứ · nhẹ** · **Mua chứng cứ · vừa** (+ Thôi). Đổi = the non-bạc road, Mua = the bạc road of the same result.
  - door **«Mặc cả chứng cứ»** (P12) gets its tiers: **Bán cho phe khác · nhẹ** · **Uy hiếp đòi bạc · nặng**.
  - Every row: odds word + Tốn (khắc, Bạc / Chứng cứ −n) + Được (named person, real count) + Bại before; the log line after names who, how many pieces, about whom, how much bạc.
- Law 11 group fixes found on the way:
  1. `jdf.js doorLineOf`: the kit TỐN row prints prices without a minus; read back into a door row the door hint took every price as a GAIN («Tố giác: Chứng cứ +», «Đẩy xuống hồ sen: Đức +», «Mua chứng cứ: Bạc +»). New `doorTonSg` puts the sign back for the hint only (the TỐN row still prints no minus). door-row-hint.js: bad rows 93 → 81, same 12 pre-existing distinct items, none new.
  2. `jaudit.js` act-card «sai người đi … bị bắt» preview used a typed no-send list; now reads the ONE list `ACT_NOSEND` (banphe / trinhth / tieuhuy / the new acts are done in person or by letter — the preview said a servant would go).

Numbers: `BAL.evtrade` (law 4). Files: `jevtrade.js` (new), `assemble.py` (+1 module), `jbaldf.js` (person list +2), `jdf.js` (doorTonSg), `jaudit.js` (no-send list), `dev/test/evid-trade.test.js` (new).

## Tests

- `node dev/test/evid-trade.test.js` → **ALL PASS** (22 checks): her buy-back (paid exactly, burnt), her trade (her proof on v ↔ v's proof on z), NPC↔NPC buy / refusal / mutual trade, NPC→her offer (saved, answer moves pieces + bạc), NPC sells to her, «Bán cho phe khác» buyer pays, cap respected, npcAct deal, doors + tiers, DOOR.ofKey two-way, hint sign.
- Role parity (`dev/test/role-parity.test.js`): see the line below (before = main without this branch, after = this branch).
- Kit scan `REPORT_ONLY=1 node dev/test/kit-std-scan.js` Fold 755x1000 + iPad 1180x820: see the line below.
- Device look (Playwright, real taps through the stage): Fold + iPad, pop-up board Mưu kế tab shows «Mặc cả chứng cứ» and «Đổi chác chứng cứ»; the door opens the flat set «Đổi chứng cứ · nhẹ / Mua chứng cứ · vừa / Thôi»; no horizontal scroll; 0 page errors.

## Open / for others

- KIT REQUEST (law 9, Foreman B, same family as FOREMAN_B_STATUS L739 «plaque face must print Được + Mất + odds»): (a) a lifted door-row plaque shows only its name (no odds / Tốn / Được) — same for every keep-mode door (P11, P12, P15); (b) an option card face cannot print a non-stat price: «Bán cho nàng» shows «Tốn không» although she gives Chứng cứ −n (`ton:` only takes BAL stats); (c) the kit hint has no label for «proof ABOUT HER taken back» — it reads «lấy lại 2 chứng cứ về ngươi» as «Chứng cứ +».
- Đổi: whose proof she GIVES is named in the result line after the tap; before the tap the Tốn row says «Chứng cứ −n» (the kit hint misreads «Chứng cứ về X −n» as a gain — part of (c)).
- «Trả chứng cứ lấy lòng» stays as it is (split-merge B2 decision); not touched.
