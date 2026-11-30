# PROGRESS night-twoway (NIGHT-TWOWAY, worker of MAIN 213) — law 1 two-way at the night

PRIORITY #1 CHECK: OD L1479 (night rule FINAL: Tranh sủng / Chặn ngự giá only in the card-flip choice, 10 s, no Sức/khắc) + L1392 (ledger: played tối = her first night) + L33/L1534 (law 1) | main jnf.js showChoice/resolveAll, jledger.js ldSettle/contest, j2.js:70–74 (parked cards), j75.js steal, j79.js:1043 stealX | review/* none | claims E-N2-NIGHT (HT/KSP rows untouched)
KIT CHECK: reuses the jnf flip-choice dialog (Q card, kit option cards, ✕ = Thôi, kitCoopClock §69 chip), kitLine toast; no new UI part.

## Owner bug (30/11 ~06:20Z, verbatim in the brief)
When SHE is flipped NPCs can Chặn ngự giá / Tranh sủng her and she gets «Giữ chân»; when ANOTHER consort is flipped she never gets the choice.

## Root cause (reproduced on LIVE a2e40e74 / build 2eaa98e3)
- The played-tối choice itself is fine: with an NPC pinned to the played tối she gets Tranh sủng / Chặn ngự giá on live (real taps, Fold).
- But the 10-night ledger (jledger, OD:L1392) makes the played tối HER night whenever she has one, so she is almost always the defender.
- The ledger's OTHER nights (the 10-night tray she sees) are contested at the week's settle by the NPCs only (ldSettle → contest → stealPassNF):
  NPCs could take HER extra nights and each other's; she could take none of theirs. Bot probe on live, 40 tuần: 222 NPC ledger nights, 0 offered to her.

## Fix
- jnf.js: after her played-tối choice (held / kept / sat out — never after her own attack, never in co-op), she gets the SAME 10-second card
  (pid `nfld`, `attOpts` shared with the played tối: Tranh sủng · Chặn ngự giá · ✕ Thôi; one flat set, law 2) for the tuần's first NPC night she can
  serve. Clock = BAL.steal.choice.ms, timeout = Thôi; the clock holds while a flip scene (the THỊ TẨM seal) covers the card.
- Before (law 3): odds word (stealShown, the same as the played tối) + «thành: Hoàng thượng sang cung ngươi đêm ấy: Sủng +1 (word), Ân tình +1 (word)
  · thêm <mode win> · có thai: <word> · kèm: <holder's toll>» = what a won ledger night really gives (BAL.nt.extraFx, BAL.steal.m[mode].win, conceiveCh × concF)
  + «hỏng: <mode loss>». After: «Ngày N: …» true line (stealWin / stealFail, real numbers); a won night is written hers in the book → ldSettle gives the
  extra-night line, gains, conception roll, night record.
- jledger.js: `ldMineDay` (first «pick» NPC night, not played, not custom, not her or the holder's cycle day, her tray weight > 0), `ldContestMe`
  (that night's ONE batch now: her try + the NPCs' own tries, marked `e.c` so ldSettle never contests it twice).
- jnf.js stealPassNF: `opt.me` = her try joins the NPC batch (same nfOdds, one roll, same tie rule). jsmg.js: her ledger try plays the same steal
  mini-game first (NPC tries of that night already roll theirs, nfCtxUp). j11.js: `nfld` in KIT_NODANGER_PIDS (as `nfch`).
- Numbers: all BAL (steal.*, nt.*); none typed.

## Law 11 table — every night counter-act, both directions
| night | act | before | after |
|---|---|---|---|
| played tối | NPC → her (Tranh sủng / Chặn ngự giá) | yes | yes |
| played tối | her Giữ chân | yes | yes |
| played tối | her → NPC | yes (only when an NPC holds it, i.e. rarely) | yes |
| played tối | NPC holder Giữ chân (BAL.steal.keep.npcP) | yes | yes |
| played tối | NPC → NPC | yes | yes |
| ledger night | NPC → her extra night | yes | yes |
| ledger night | her → NPC night | **NO** | **yes** (one 10-s card a tuần, the first NPC night she can serve) |
| ledger night | NPC → NPC | yes | yes |
| ledger night | Giữ chân (anyone) | no (nobody) | no (nobody) — symmetric, unchanged |
| parked co-op / servant / home routes | live cards (j2 deal) | both ways | unchanged |
Open (for the coordinator): she gets ONE ledger try a tuần while each NPC may try every ledger night (stealWant p); co-op rooms: the ledger card is off
(ledger nights are settled per seat via the relay) — the played tối stays two-way there.

## Tests
- NEW dev/test/night-twoway.js (local build): 6/6 PASS (card + before text; win → book + extra-night record; failed Chặn ngự giá → its loss; Thôi; no card after her own attack; one batch with the NPCs).
- ledger.js PASS, night-multi PASS, steal-mg-nf PASS.
- night-final 2/4/7/9, night-softlock 6, night-end (crash at :26) FAIL identically on a baseline build of unchanged main sources served the same way (and 4/7 + softlock 6 on LIVE) — pre-existing, not this change.
- Real taps (local build, Playwright, scratch shots only): Fold 755x1000 + iPad 1180x820 — «Sang ngày mới» → scene → ✕ on her Giữ chân card → THỊ TẨM seal → the `nfld` card («Đêm mồng 5, thẻ bài của <Quý phi> được lật… Còn 9 giây») → Tranh sủng → ✓ → «Ngày 5: Ngươi sai người báo đau tim, Hoàng thượng sang cung ngươi thay vì …» (won 1). No tap 11.5 s → Thôi, her summons follows. No horizontal overflow, no page errors.
- Note: the option detail shows the GỢI Ý hint as on the played-tối card (existing kit behaviour of the night choice); the numbers line is the card's `x`.
