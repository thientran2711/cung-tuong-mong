# REPORT E2-SUMMONS — review/e2-summons (worker session_01DgYSWkTfLvtcyqFuMozaUa, Foreman E2 root-c1 session_01DgYSWnTfenCcHiR8z79tmA)

depth 2 · START_CTX ~3 % (get_session used_tokens 0 → own estimate) · base LIVE 705128c6 (NOT on e2-home-guest — see B40).

PRIORITY #1 CHECK: OD — «sai người», «ghé chơi», «Chủ tin», «coi như từ chối» (notice-seq.md #7 = PARTLY: double reason only) | main 705128c6: jptime ptOrdTick (silent «Từ chối» at BAL.ptime.ansK = 2 khắc), jrcv RCVK.* (4 answers OD L1876), jev3 ev3Tier (EV-CHOICE3 fold engine, reused), jgreet gmReplies (4 replies) | review/*: invite-host-away 97f5dddc + visitor-fix-r10 37199041 = already IN main (git grep iwCoop / «Thỉnh an!» on origin/main); notice-order2(-r2) / notice-order-rv209 = dress-code loan cards (other matter); d-notice-fix = IN main; e2-home-guest 6cd685db = HER palace's guest announcement (Nhẹ Cáo bệnh / Vừa Mời trà / Nặng Giữ lại), does NOT touch the «Có người đến» reply set nor the maid road stage → B40 is added here, on LIVE (no file overlap: jhguest.js vs jsummon.js; both wrap showModal, independent) | d-chain-r2 5c501874 (HOLD) touches jrcv: my jrcv edits are 4 small hunks (2 map tags, 2 ok gates + 1 helper) | claims: none on B43/B40.
KIT CHECK: reuses the Q event card / kit act cards + plaques (Tốn/Được/Mất rows, odds chip), the EV-CHOICE3 tier fold (jev3 ev3Tier / ev3Fold at showModal), the kit frame ✕, kitNotice, the stage people rows (j2 rp / j95 srv rows), the focus-scene visitor figure. No new CSS / frame / chip / button. No KIT REQUEST.

## BEFORE → AFTER (table first)
| # | Thing (C play-test row) | BEFORE (LIVE 705128c6) | AFTER (review/e2-summons) |
|---|---|---|---|
| 1 | ★B43 an order / invitation / request to HER (every S.ordQ card: cnvOrd «Nghe lệnh», err «Việc chủ sai», rcvAsk all RCVK kinds, rcvHelp, rcvJudge, maidAccMe) | only a Tin báo line (+ the 信 panel row); after BAL.ptime.ansK = 2 khắc ptOrdTick ran «Từ chối» SILENTLY: «… quá hạn không đáp / không đến nghe lệnh: coi như từ chối» (+ «Ngươi thoái thác việc … sai»), Chủ tin −3 / −10 / −15 → 47 → 25, promotion blocked (B66) | the notice stays (non-blocking, as ruled); at the deadline the answer card is QUEUED as a pop-up (mustChoose, no ✕) with the line «<người> sai người sang: đến lúc phải trả lời.»; nothing is ever counted before HER tap. Scan: «Việc chủ sai» past due: before {card 0, Chủ tin −3}, after {card 1, Chủ tin 0} |
| 2 | ★B43 answers ≤ 3, one per tier (law 2) | 4 answers on every receiver card (hết lòng · qua loa · từ chối · mách lẻo / phá ngầm), «Việc chủ sai» 3 with two «yes» | ONE flat set: NHẸ Từ chối · VỪA Nhận lời (hết lòng; qua loa runs when she cannot pay its Sức — OD L2897, the variant is logged «Ngươi liệu theo cách: …») · NẶNG Mách lẻo. Two slot-1 answers that are NOT a «qua loa» keep their feature: «Hẹn để sau» (lập phe / mời vào phe) = NHẸ variant beside Từ chối (picked when she likes the asker); «Nhường bề trên» (duel from a higher one) = its own VỪA (Từ chối · Nhường bề trên · Nhận lời thách đấu). Raw option lists unchanged (saves, bots, co-op, NPC rcvPick read the same 4 slots — law 1: NPCs pick their own variant) |
| 3 | ★B43 «ghé chơi cung» to a maid | «Một vị Tần / Hoàng hậu / Thường tại … sai người sang ghé chơi cung ta» to a cung nữ (she has no palace) | RCVK.call ok: never to a maid nor to someone who lives in the visitor's palace (rcvResident) |
| 4 | ★B43 invitation to the palace she lives in | «mời sang cung chơi» from her own mistress / a palace-mate | RCVK.invite ok: !rcvResident(t,p) — her AND an NPC receiver (law 1, one gate) |
| 5 | same family (law 11) j21 placeWhere → NPW callMe | «X sang cung ngươi thăm hỏi (muốn hàn huyên)» to a maid | callMe.who = [] on the maid road (the visit goes to her mistress) |
| 6 | B40 «Có người đến» replies | 4 cards: Hỏi han / Khen tài nghệ / Chia sẻ bí mật (all «thiện cảm +») + «Khéo cáo lui» (no effect) | ONE talk button (its variant chosen at the tap: surest gain, then no «nắm thóp» risk, rotating among equals so results read differently) + the frame ✕; «Khéo cáo lui» (no effect, law 3) leaves. The provoke case (apHostOpts Nhịn / Đáp trả) unchanged |
| 7 | B40 visitor drawn (law 6b) | the maid road stage at «home» draws only the mistress (j95srvStage cap 1) → the visitor of the card is not on the stage | while the card is up the visitor is put FIRST in the place's people (srv row shape on the maid road, rp() otherwise; record S.where + seeLoc) → drawn beside her, never paged behind «+N»; the focus scene draws her full figure (looked, both devices) |

Whole-family scan `node dev/test/e2-summons-scan.js dev/index.html` — STATIC: 38 sender call sites → 18 receiver cards (every rcvAsk / rcvCard / helpAsk / rcvJudge / ptOrdAdd / cnvOrd site, file:line in the script output); LIVE (cards built for her in a consort life and a maid life):
| Road | Card | Answers before | Buttons after | Tiers | Must answer |
|---|---|---|---|---|---|
| consort | RCVK.ally | 4 | 3 | 0 1 2 | yes |
| consort | RCVK.facFound | 4 | 3 | 0 1 2 | yes |
| consort | RCVK.call | 4 | 3 | 0 1 2 | yes |
| consort | RCVK.mediate | 4 | 3 | 0 1 2 | yes |
| consort | RCVK.invite | 4 | 3 | 0 1 2 | yes |
| consort | RCVK.pmPlay | 2 | 2 | 0 1 | yes |
| consort | RCVK.pmDuel | 3 | 3 | 0 1 2 | yes |
| consort / maid | PEND.rcvHelp | 4 | 3 | 0 1 2 | yes |
| maid | RCVK.ally / facFound / mediate / invite | 4 | 3 | 0 1 2 | yes |
| maid | RCVK.call | 4 | — (gated: no visit to a maid) | | |
| maid | PEND.cnvOrd | 4 | 3 | 0 1 2 | yes |
| maid | err «Việc chủ sai» | 3 | 2 | 0 1 | yes |
RCVK facJoin / facInvite / blockf / illAlly / rougeBorrow / witBribe: not buildable in the scan lives (their own conditions) — same rs slots (rcvYesO/NoO/SabO) → same fold. rcvJudge (2) and maidAccMe (≤3) are already ≤ 3; they get the deadline card like every S.ordQ entry.

## BUILT — review/e2-summons 059fc986 (on LIVE 705128c6)
- dev/build/jsummon.js (new, last in assemble.py after jev3): (1) ptOrdTick wrapper → smDue (ptOrdDrop + ptOrdMk + pushDil / Q.push, mustChoose, PT.landing so the cnvOrd pushDil wire does not re-queue it); (2) ev3Hand wrapper → smFold (rs-tagged receiver options → ev3Tier NHẸ/VỪA/NẶNG, mustChoose); (3b) NPW.reg.callMe.who = [] on the maid road; B40 gmReplies wrapper (one talk tier, «Khéo cáo lui» out) + showModal wrapper smVisitorIn. BAL.sm.on = the switch (the test's mutant).
- dev/build/jrcv.js: rcvResident(t,p) + RCVK.call.ok / RCVK.invite.ok gates; PEND.rcvAsk / rcvHelp keep the slot `rs:o.i` (+ filter(Boolean) for mediate's null slots).
- dev/build/j42.js cnvPend: `rs` from the option id (obey 0 · half 1 · refuse 2 · tell 3). dev/build/jptime.js ptErrCard: rs 0/1/2.
- dev/test/e2-summons.js, e2-summons-tap.js, e2-summons-scan.js (new); dev/test/receiver-choice.test.js + ptime.test.js: the 4 asserts that encoded the OLD rule (4 drawn answers; «unanswered past the deadline = Từ chối with its cost») now assert the new one (3 drawn; card queued, no cost). dev/site/CHANGE.txt line; site rebuilt.
- Numbers: none typed (law 4) — every cost / odds is the option's own; odds words from the kit (law 7).

## TESTS
- `node dev/test/e2-summons.js` ALL PASS (maid life: err + cnvOrd at the deadline → card queued, mustChoose, Chủ tin unchanged, no «coi như từ chối»; Từ chối costs Chủ tin only by her tap; every buildable receiver card ≤3 one per tier; gates her + NPC palace-mate; B40 one talk button; mutant BAL.sm.on=0 = old silent refusal).
- `node dev/test/e2-summons-tap.js` REAL TAPS ALL PASS ×3 runs, Fold 755x1000 + iPad 1180x820: an invitation = notice only → real «Sang buổi» taps → at the deadline the card is ON SCREEN (3 kit act cards Từ chối · Nhận lời, sang chơi · Mách lẻo, Tốn/Được/Mất rows, no ✕) → real tap «Từ chối» + ✓ → result «Lời mời sang chơi: Từ chối — Ngươi cáo bận, không sang cung X. Danh 2 → 3, Hoàng hậu → ta: thiện cảm −5 → −8.» (no «quá hạn») → B40 focus scene: the visitor's full figure drawn, ONE talk plaque + ✕, visitor first in her stage people. Shots looked (scratch, not committed): fold/ipad 1-summons-card, 2a-preview, 2-after-tap, 3-visitor.
- `node dev/test/e2-summons-scan.js dev/index.html` SCAN PASS (table above).
- receiver-choice.test.js: branch = LIVE minus 0 — the only FAILs are the 4 that FAIL on LIVE too (tyrob/laydo unclassified, gift NPC draws, rcv.kw one-core) + «Ngự giá … all seen» (random NPC draws, 179/180, untouched code).
- ptime.test.js: crashes the same way on LIVE 705128c6 («Cannot read properties of undefined (reading 'run')») — pre-existing; its deadline assert is updated for when it runs.
- visitor-scene.js PASS · greet-stranger.js FAIL 6 = LIVE FAIL 6 (same rows).
- quickcheck (bash dev/tools/quickcheck.sh on 059fc986, vs live 705128c6): build same ✓, gates + hooks 30–94 run; it hit my 25-min wrapper timeout at hook 96 (slow box). Hook FAILs: 90-button-crawl = its own 600 s budget (rc 143, killed); 92b-look-family FAIL 2 and 95-next-dead FIX-6 FAIL 4 — the SAME counts on LIVE 705128c6 (run here on the LIVE root build: LOOK-FAMILY FAIL 2, FIX-6 FAIL 4) → pre-existing, not this branch. Old save from the LIVE build: not reached by quickcheck's step 2 (timeout); the new code adds no saved field (S.ordQ / Q items as before; the fold runs at draw time; mustChoose is a draw-time flag) — reviewer please run quickcheck step 2 (node dev/tools/quickcheck.js) with a longer budget.
- KIT CHECK scan `REPORT_ONLY=1 node dev/test/kit-std-scan.js` Fold + iPad: LIVE PASS (0) · branch X08 ×1–2 = tab:court «Dạo này: Trong cung: Chương 1: Sơ nhập cung môn. Mới vào cung: …» truncated — the SAME row text is truncated on LIVE in the same life (shot looked), LIVE only has the per-person news «!» marker beside it in that run (it depends on which notices exist in the run; this branch draws nothing in Hậu cung) → not a UI change of this branch; page errors 0 both.
- ev-choice3 scan: not run (it serves the repo root; run by the reviewer on the built root — jev3 itself unchanged, only ev3Hand is wrapped for rs-tagged options).

## NOT DONE / NOTES
- Repro save S8B8-XNKG: fetching it was refused by this session's permission classifier (the cloud vault API); the repro was made instead with fresh cung nữ lives (Cung nữ tam đẳng, consort invitations / orders / Tần visits — the same cards as fold-B40 / fold-B43a, looked). A reviewer with access can load S8B8-XNKG and run the same e2-summons-tap steps.
- B66 (Mệnh truyện «Công lao 8/8 …» not naming the real blocks) is Foreman D's row; with B43 fixed Chủ tin no longer drains silently.
- The Tin báo panel (jnotice kitNoticeOpen) still shows ONE «go» button when several notices are unread (kit part, not touched — the 信 panel lists every order with its own button, and the deadline card now guarantees the choice).
